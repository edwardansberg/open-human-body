// The app: connects the catalog, the body model, the 3D view, the camera
// navigation and the interface, and offers the same actions as an API on
// `window.ohb` for scripts, tests and AI agents.
import { PLACES, type PlaceDefinition } from './content/places';
import { displayName, loadCatalog, type Bounds, type Catalog } from './model/catalog';
import type { Selection } from './model/types';
import { Ui, type UiActions, type UiState } from './ui/ui';
import { decodeState, encodeState, type UrlState } from './url-state';
import { BodyModel } from './viewer/body-model';
import { Navigation, type NavigationMode, type View } from './viewer/navigation';
import { Viewer, webglAvailable } from './viewer/viewer';

/** Layers shown on a first visit. */
const DEFAULT_LAYERS = ['skeleton', 'muscles', 'nervous', 'vessels', 'organs'];

export class App {
  selection: Selection | null = null;

  private readonly model: BodyModel;
  private readonly viewer: Viewer;
  private readonly navigation: Navigation;
  private readonly ui: Ui;
  /** True while see-through mode is on because a selection asked for it. */
  private autoGhost = false;
  private uiQueued = false;
  private urlTimer = 0;
  private hoverPosition: { x: number; y: number } | null = null;

  private constructor(
    readonly catalog: Catalog,
    dataUrl: string,
    canvas: HTMLCanvasElement,
  ) {
    this.model = new BodyModel(catalog, dataUrl);
    this.viewer = new Viewer(canvas, this.model, catalog.bodyBounds());
    this.navigation = new Navigation(this.viewer.camera, canvas, {
      surfaceAt: (x, y) => this.viewer.surfaceAt(x, y),
      distanceAhead: () => this.viewer.distanceAhead(),
      onTap: (x, y) => this.tap(x, y, false),
      onDoubleTap: (x, y) => this.tap(x, y, true),
      onHover: (x, y) => {
        this.hoverPosition = { x, y };
      },
      onHoverEnd: () => {
        this.hoverPosition = null;
        this.model.setHovered(null);
        this.ui.showHover(null);
      },
      onChange: () => {
        this.viewer.invalidate();
        this.queueUi();
        this.queueUrl();
      },
    });
    this.ui = new Ui(catalog, this.actions(), PLACES, __APP_VERSION__);
    this.model.onChange = () => {
      this.viewer.invalidate();
      this.queueUi();
    };
    this.viewer.onFrame = (dt) => {
      this.updateHover();
      return this.navigation.update(dt);
    };
    canvas.addEventListener('keydown', (event) => this.shortcut(event));
    document.addEventListener('keydown', (event) => {
      if (event.key === '/' && !(event.target instanceof HTMLInputElement)) {
        event.preventDefault();
        this.ui.focusSearch();
      }
    });
  }

  /** Starts the app on the static page. Shows an error on the page if it cannot. */
  static async start(): Promise<App | null> {
    const canvas = document.getElementById('view') as HTMLCanvasElement;
    const overlay = (message: string | null, retry?: () => void) => {
      document.getElementById('overlay')!.hidden = message === null;
      document.getElementById('overlay-text')!.textContent = message ?? '';
      const button = document.getElementById('overlay-retry') as HTMLButtonElement;
      button.hidden = !retry;
      button.onclick = retry ?? null;
    };
    if (!webglAvailable()) {
      overlay('This browser cannot draw 3D graphics (WebGL is switched off or not supported). Try a current version of Firefox, Chrome, Edge or Safari.');
      return null;
    }
    overlay('Loading the list of body parts …');
    const dataUrl = new URL('data/', document.baseURI).href;
    let catalog: Catalog;
    try {
      catalog = await loadCatalog(dataUrl);
    } catch (error) {
      const reason = error instanceof Error ? error.message : String(error);
      overlay(`The body model could not be loaded. ${reason}`, () => location.reload());
      return null;
    }
    overlay(null);
    const app = new App(catalog, dataUrl, canvas);
    app.restore(decodeState(location.hash));
    return app;
  }

  // ---- actions -------------------------------------------------------------

  setLayerVisible(id: string, visible: boolean): Promise<void> {
    const done = this.model.setLayerVisible(id, visible);
    this.queueUrl();
    return done;
  }

  setLayerOpacity(id: string, opacity: number): void {
    this.model.setLayerOpacity(id, opacity);
    this.queueUrl();
  }

  /**
   * Selects a part or a set, or clears the selection with null.
   * @param focus fly the camera to the selection
   * @param reveal make everything else see-through, so that a selection
   *   that lies inside the body can be seen
   */
  select(selection: Selection | null, focus = false, reveal = false): void {
    this.selection = selection;
    if (selection) {
      const parts = this.catalog.partsOf(selection);
      // Selecting from the search must show the thing, also when its layer
      // or group is switched off.
      for (const layer of this.catalog.layersOf(selection)) {
        if (!this.model.layerState(layer).visible) void this.model.setLayerVisible(layer, true);
      }
      for (const index of parts) {
        const group = this.catalog.parts[index]!.group;
        if (!this.model.isGroupVisible(group)) this.model.setGroupVisible(group, true);
      }
      // ... and when "Hide" or "Show only this" had removed it.
      this.model.unhide(parts);
      this.model.setSelected(parts);
      if (reveal && !this.model.isGhost()) {
        this.model.setGhost(true);
        this.autoGhost = true;
      }
      if (focus) this.focusSelection();
    } else {
      this.model.setSelected([]);
      // See-through mode that the user switched on stays on.
      if (this.autoGhost) this.model.setGhost(false);
      this.autoGhost = false;
    }
    this.queueUi();
    this.queueUrl();
  }

  /** Selects by FMA id, for example "FMA24474". Returns false for an unknown id. */
  selectById(id: string, focus = true, reveal = focus): boolean {
    const selection = this.catalog.find(id);
    if (!selection) return false;
    this.select(selection, focus, reveal);
    return true;
  }

  focusSelection(): void {
    if (!this.selection) return;
    const bounds = this.catalog.boundsOf(this.catalog.partsOf(this.selection));
    this.navigation.flyTo(this.navigation.viewOfBox(bounds.min, bounds.max, 0.55));
  }

  hideSelection(): void {
    if (!this.selection) return;
    this.model.hideParts(this.catalog.partsOf(this.selection));
    this.select(null);
  }

  isolateSelection(): void {
    if (!this.selection) return;
    this.model.isolate(this.catalog.partsOf(this.selection));
  }

  showAll(): void {
    this.model.showAll();
  }

  setMode(mode: NavigationMode): void {
    this.navigation.setMode(mode);
    this.queueUi();
    this.queueUrl();
  }

  setGhost(ghost: boolean): void {
    this.autoGhost = false;
    this.model.setGhost(ghost);
    this.queueUrl();
  }

  resetView(): void {
    this.navigation.setMode('orbit');
    this.navigation.flyTo(this.viewOfPlace(PLACES[0]!));
    this.queueUi();
  }

  /** Opens a place from src/content/places.ts. Returns false for an unknown id. */
  goToPlace(id: string): boolean {
    const place = PLACES.find((p) => p.id === id);
    if (!place) return false;
    const known = (layer: string) => this.catalog.layers.some((l) => l.id === layer);
    for (const layer of place.layers.filter(known)) {
      if (!this.model.layerState(layer).visible) void this.setLayerVisible(layer, true);
    }
    for (const layer of (place.hide ?? []).filter(known)) {
      if (this.model.layerState(layer).visible) void this.setLayerVisible(layer, false);
    }
    if (place.select) this.selectById(place.select, false, true);
    else this.select(null);
    this.navigation.setMode(place.mode);
    this.navigation.flyTo(this.viewOfPlace(place), 1.4);
    this.queueUi();
    this.queueUrl();
    return true;
  }

  /** The bounding box of a part or a set, in metres, or null for an unknown id. */
  boundsOf(id: string): Bounds | null {
    const selection = this.catalog.find(id);
    return selection ? this.catalog.boundsOf(this.catalog.partsOf(selection)) : null;
  }

  private viewOfPlace(place: PlaceDefinition): View {
    if (place.view) return place.view;
    const fit = place.fit!;
    return this.navigation.viewOfBox(fit.min, fit.max, 0.85, fit.direction);
  }

  getView(): View {
    return this.navigation.getView();
  }

  setView(view: View): void {
    this.navigation.setView(view);
    this.queueUrl();
  }

  /** A plain snapshot of the state, for scripts and tests. */
  state() {
    return {
      layers: this.model.layerStatesList().map((l) => ({ ...l })),
      selection: this.selection ? { id: this.catalog.idOf(this.selection), name: this.catalog.nameOf(this.selection), type: this.selection.type } : null,
      mode: this.navigation.mode,
      ghost: this.model.isGhost(),
      hiddenParts: this.model.hiddenCount(),
      isolating: this.model.isIsolating(),
      view: this.getView(),
      flying: this.navigation.isFlying(),
      visibleMeshes: this.model.visibleMeshes().length,
      frames: this.viewer.frameCount(),
    };
  }

  /**
   * Resolves when no visible layer is loading and no flight is under way.
   * A layer that failed to load stays failed; `state()` shows its status.
   */
  async whenLoaded(): Promise<void> {
    const waiting = this.model.layerStatesList().filter((l) => l.visible && l.status !== 'error');
    await Promise.all(waiting.map((l) => this.model.loadLayer(l.id)));
    while (this.navigation.isFlying()) await new Promise((resolve) => setTimeout(resolve, 50));
  }

  /** The part under a screen position, as the view would pick it. */
  partAt(clientX: number, clientY: number): { id: string; name: string } | null {
    const hit = this.viewer.pick(clientX, clientY);
    if (!hit) return null;
    const part = this.catalog.parts[hit.partIndex]!;
    return { id: part.id, name: part.name };
  }

  // ---- internals -----------------------------------------------------------

  private restore(state: UrlState): void {
    const known = new Set(this.catalog.layers.map((l) => l.id));
    const layers = (state.layers ?? DEFAULT_LAYERS).filter((id) => known.has(id));
    for (const [id, opacity] of Object.entries(state.opacity ?? {})) {
      if (known.has(id)) this.model.setLayerOpacity(id, opacity);
    }
    for (const id of layers) void this.model.setLayerVisible(id, true);
    this.navigation.setView(state.view ?? this.viewOfPlace(PLACES[0]!));
    if (state.mode) this.navigation.setMode(state.mode);
    if (state.select) this.selectById(state.select, !state.view, false);
    if (state.ghost) this.model.setGhost(true);
    this.queueUi();
  }

  private actions(): UiActions {
    return {
      setLayerVisible: (id, visible) => void this.setLayerVisible(id, visible),
      setLayerOpacity: (id, opacity) => this.setLayerOpacity(id, opacity),
      setGroupVisible: (group, visible) => this.model.setGroupVisible(group, visible),
      retryLayer: (id) => void this.model.loadLayer(id),
      select: (selection, focus) => this.select(selection, focus, focus),
      focusSelection: () => this.focusSelection(),
      hideSelection: () => this.hideSelection(),
      isolateSelection: () => this.isolateSelection(),
      showAll: () => this.showAll(),
      setMode: (mode) => this.setMode(mode),
      setGhost: (ghost) => this.setGhost(ghost),
      resetView: () => this.resetView(),
      goToPlace: (id) => {
        this.goToPlace(id);
      },
    };
  }

  private tap(x: number, y: number, focus: boolean): void {
    const hit = this.viewer.pick(x, y);
    this.select(hit ? { type: 'part', index: hit.partIndex } : null, focus && hit !== null);
  }

  private updateHover(): void {
    const position = this.hoverPosition;
    if (!position) return;
    this.hoverPosition = null;
    const hit = this.viewer.pick(position.x, position.y);
    this.model.setHovered(hit ? hit.partIndex : null);
    const rect = (document.getElementById('view') as HTMLElement).getBoundingClientRect();
    this.ui.showHover(hit ? this.catalog.parts[hit.partIndex]!.name : null, position.x - rect.left, position.y - rect.top);
  }

  private shortcut(event: KeyboardEvent): void {
    if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;
    switch (event.code) {
      case 'KeyR':
        this.resetView();
        break;
      case 'KeyF':
        this.setMode(this.navigation.mode === 'fly' ? 'orbit' : 'fly');
        break;
      case 'KeyG':
        this.setGhost(!this.model.isGhost());
        break;
      case 'KeyH':
        this.hideSelection();
        break;
      case 'KeyI':
        this.isolateSelection();
        break;
      case 'Escape':
        this.select(null);
        break;
    }
  }

  private statusLine(): string {
    const states = this.model.layerStatesList();
    const loading = states.filter((l) => l.visible && l.status === 'loading');
    if (loading.length > 0) {
      const names = loading.map((l) => this.catalog.layers.find((x) => x.id === l.id)!.name.toLowerCase());
      return `Loading ${names.join(', ')} …`;
    }
    const failed = states.filter((l) => l.status === 'error');
    if (failed.length > 0) return 'A layer did not load. Check the connection and choose “Try again” in the layer list.';
    if (this.selection) return `Selected: ${displayName(this.catalog.nameOf(this.selection))}`;
    return this.navigation.mode === 'fly'
      ? 'Fly mode: drag to look around, W A S D Q E to fly, scroll to move.'
      : 'Drag to turn, scroll to move closer, click a part to select it.';
  }

  private queueUi(): void {
    if (this.uiQueued) return;
    this.uiQueued = true;
    requestAnimationFrame(() => {
      this.uiQueued = false;
      const groupVisible: Record<string, boolean> = {};
      for (const id of Object.keys(this.catalog.index.groups)) groupVisible[id] = this.model.isGroupVisible(id);
      const state: UiState = {
        layers: this.model.layerStatesList(),
        groupVisible,
        selection: this.selection,
        mode: this.navigation.mode,
        ghost: this.model.isGhost(),
        hiddenCount: this.model.hiddenCount(),
        isolating: this.model.isIsolating(),
        status: this.statusLine(),
      };
      this.ui.render(state);
    });
  }

  /** Writes the shareable state to the address bar, half a second after the last change. */
  private queueUrl(): void {
    window.clearTimeout(this.urlTimer);
    this.urlTimer = window.setTimeout(() => {
      const states = this.model.layerStatesList();
      const hash = encodeState({
        layers: states.filter((l) => l.visible).map((l) => l.id),
        opacity: Object.fromEntries(states.map((l) => [l.id, l.opacity])),
        select: this.selection ? this.catalog.idOf(this.selection) : undefined,
        view: this.getView(),
        mode: this.navigation.mode,
        ghost: this.model.isGhost(),
      });
      history.replaceState(null, '', `#${hash}`);
    }, 500);
  }
}
