// The app: connects the catalog, the body model, the 3D view, the camera
// navigation and the interface, and offers the same actions as an API on
// `window.ohb` for scripts, tests and AI agents.
import { ANIMATIONS, type Animation, type AnimationMuscle } from './content/animations';
import { FREE_NERVES } from './content/free-nerves';
import { MOVEMENTS, NOT_YET, marksFor, marksOfAll, nearEndOf, plainName, reachOf, type JointMovements, type Mark, type MovementPair, type Standing, fitted } from './content/movements';
import { PLACES, type PlaceDefinition } from './content/places';
import { PROCESSES, type Process } from './content/processes';
import { displayName, loadCatalog, type Bounds, type Catalog } from './model/catalog';
import { across, draggedAxis, endAfter, lookFrom, reachFrom, showHelps, sideways, sweptBox } from './model/look';
import { PreparedChanges } from './model/changes';
import { hasHandle, NO_HANDLE, type Joint, type JointsFile } from './model/movement';
import { curveValues, markOf, marksOf, roundPhaseAt, rowsAt, takingPart } from './model/process';
import { arcLift, beyondTracks, beyondWords, floatAt, floatsOf, fromRest, groundWords, headingsOf, LEADING_SIDE, legendShare, listedAt, onGround, OTHER_SIDE, pelvisAt, phaseAt, poseAt, sortTracks, wrap, type ListedRow } from './model/stride';
import { hipCentre, pelvisMoves, pelvisTurn, turnedHeight, type PelvisAngles } from './model/pelvis';
import type { Selection, Vec3 } from './model/types';
import { WORKING, type MoveView, type StrideView } from './ui/move-panel';
import { Ui, type UiActions, type UiState } from './ui/ui';
import { decodeState, encodeState, type UrlState } from './url-state';
import { BodyModel, PROCESS_COLOURS, type PoseBuffers, type ProcessLook } from './viewer/body-model';
import { Mover, type ColumnCard } from './viewer/mover';
import { Navigation, type NavigationMode, type View } from './viewer/navigation';
import { Viewer, webglAvailable } from './viewer/viewer';

/**
 * A movement that crosses fewer pixels than this from rest to its end is not
 * seen: then "Show" beside its slider stands out. Set by eye: the shoulder
 * that is lowered by two centimetres crosses 2 pixels with the whole body in
 * a window 380 pixels wide, and 15 when the view has come near.
 */
const SEEN_PIXELS = 10;
/** Nor is a movement of which less than this part lies across the screen: the rest runs towards the viewer or away. */
const SEEN_ACROSS = 0.6;

/** Layers shown on a first visit. */
const DEFAULT_LAYERS = ['skeleton', 'muscles', 'nervous', 'vessels', 'organs'];

/** What is kept of whatever plays, a predefined movement or a process: where its round stands and how it is played. */
interface Played {
  id: string;
  /** How long one round takes at the speed of life, in seconds: a stride, a breath. */
  seconds: number;
  /** Per cent of the round; of a stride, that of the leading leg. */
  at: number;
  playing: boolean;
  /** 1 is the speed of life. */
  speed: number;
  /** The clock at the last step of the play, in milliseconds. */
  clock: number;
  /** The rows that are marked now, as a key: the marks are set anew only when it changes. */
  marked: string;
  /** Poses made since the play began, and when it began: poses a second, for checks. */
  poses: number;
  since: number;
  /** Poses a second over the last two seconds of the play; null until two seconds have been played. */
  rate: number | null;
}

/** A predefined movement that is chosen: a stride of the joints. */
interface PlayedMovement extends Played {
  animation: Animation;
  process?: undefined;
  tracks: ReturnType<typeof sortTracks>;
  /** The bones of the feet, and how low the lowest of them lies at rest: the body is lifted so that the lower foot stands on the floor. */
  feet: number[];
  restLowest: number;
  /** The middle point between the hip joints, about which the pelvis turns the whole body (src/model/pelvis.ts). */
  centre: Vec3;
  /** The pelvis's angles at this place, and its turn of the whole body; null where it does not turn it. */
  pelvis: PelvisAngles;
  turn: number[] | null;
  lift: number;
  /** How high the lowest point of each foot lies above the floor, in metres, by the side of the body. */
  clearance: Record<string, number>;
  /** The floats of the stride, where no foot is on the ground, each with the body's lift at the leaving and at the landing. */
  floats: { from: number; liftFrom: number; liftTo: number }[];
}

/** A process that is chosen: a round in which named parts take part. */
interface PlayedProcess extends Played {
  process: Process;
  animation?: undefined;
  /** The parts that are drawn solid through the whole round: those under `takesPart` that are not said to be see-through. */
  solid: Set<number>;
  /** How the process is drawn beyond its marks: the see-through parts that take part, the fainter look, the colours of its own. */
  look: ProcessLook;
  /** The file's changes made ready for the parts that are loaded, and for which loaded layers: made anew when a layer arrives. Null before the first pose, and for a process that moves nothing. */
  changes: PreparedChanges | null;
  changesFor: string;
  /** The points of the parts that the changes move. */
  moved: PoseBuffers[];
  /** How long making the changes ready took the last time, in milliseconds. */
  preparedMs: number;
}

export class App {
  selection: Selection | null = null;

  private readonly model: BodyModel;
  private readonly viewer: Viewer;
  private readonly navigation: Navigation;
  private readonly ui: Ui;
  /** True while see-through mode is on because a selection asked for it. */
  private autoGhost = false;
  private uiQueued = false;
  /** Work that holds the page is waiting for the sign that says so to be drawn. */
  private working = false;
  private readonly heldWork: (() => void)[] = [];
  private readonly heldTurns = new Map<string, { jointId: string; axis: string; degrees: number }>();
  private urlTimer = 0;
  private hoverPosition: { x: number; y: number } | null = null;
  /** The Move mode: off, or on with the joints loaded once. */
  private moveOn = false;
  private moveStatus: MoveView['status'] = 'off';
  private moveError = '';
  private mover: Mover | null = null;
  /** Degrees of every joint that was moved: key "joint axis". */
  private readonly jointDegrees = new Map<string, number>();
  /** The movement that is being made, for the marks and the list. */
  private activeMove: { joint: Joint; movements: JointMovements; pair: MovementPair; direction: 'forth' | 'back'; degrees: number } | null = null;
  /** By how much each marked part got longer with the last step of a joint, in metres. */
  private readonly trend = new Map<number, number>();
  private readyLayers = '';
  /** The predefined movement or the process that is chosen: where its round stands and whether it plays. Null while the joints are moved by hand. */
  private stride: PlayedMovement | PlayedProcess | null = null;
  /** The model's parts by their full names, for a process's file: made when the first process is chosen. */
  private partsByName: Map<string, number> | null = null;
  private readonly strideParts = new Map<AnimationMuscle, Map<string, number[]>>();

  private constructor(
    readonly catalog: Catalog,
    private readonly dataUrl: string,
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
      grab: (x, y) => this.grabLimb(x, y),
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
      const moved = this.navigation.update(dt);
      return this.stepStride() || moved;
    };
    // What is seen of a movement depends on the size of the view: "Show" beside a slider is judged anew.
    window.addEventListener('resize', () => this.queueUi());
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
      // is switched off. A group that is switched off stays off: the model
      // shows the selected parts of it, and no more, while they are selected.
      for (const layer of this.catalog.layersOf(selection)) {
        if (!this.model.layerState(layer).visible) void this.model.setLayerVisible(layer, true);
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
    // Where the parts are now: a moved limb is not where the index has it.
    const parts = this.catalog.partsOf(this.selection);
    const moved = this.mover && !this.mover.atRest() ? this.mover.boundsNow(parts) : null;
    const own = moved ?? this.catalog.boundsOf(parts);
    // As the body's place in the room puts them: lifted, and turned by the pelvis.
    const bounds = this.viewer.roomBox(own.min, own.max);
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

  // ---- Move mode ------------------------------------------------------------

  /** What the mover gives the graphics card for the spine's bend: the body model takes the column and each part's levels. */
  private columnCard(): ColumnCard {
    return { column: (step) => this.model.setColumn(step), levels: (index, levels) => this.model.setColumnLevels(index, levels) };
  }

  /**
   * Whether the graphics card makes the spine's bend, as it does from the start, or the main processor, as before
   * version 0.12.0. For a check that the two draw the same picture; the app never switches it itself.
   */
  setColumnOnCard(on: boolean): void {
    if (!this.mover || this.mover.onCard() === on) return;
    this.model.setColumn(null);
    this.mover.setCard(on ? this.columnCard() : null);
    this.viewer.invalidate();
  }

  /**
   * Switches the Move mode on or off. On: loads the joints the first time
   * and shows bones and muscles, which are what moves and what is marked.
   * Off: puts every joint back to rest.
   */
  async setMoveMode(on: boolean, layers = true): Promise<void> {
    this.moveOn = on;
    this.moveLayersOwed = on && !layers;
    if (!on) {
      this.restJoints();
      this.moveStatus = 'off';
      this.queueUi();
      return;
    }
    this.moveStatus = this.mover ? 'ready' : 'loading';
    this.queueUi();
    if (!this.mover) {
      // One load, however often the switch is pressed while it runs.
      this.moverLoading ??= (async () => {
        const response = await fetch(`${this.dataUrl}${this.catalog.index.movement.file}?v=${this.catalog.index.revision}`);
        if (!response.ok) throw new Error(`The server answered ${response.status}.`);
        const mover = new Mover(this.catalog, this.model, (await response.json()) as JointsFile);
        mover.setCard(this.columnCard());
        return mover;
      })();
      try {
        this.mover ??= await this.moverLoading;
      } catch (error) {
        this.moverLoading = null;
        this.moveError = error instanceof Error ? error.message : String(error);
      }
      // Switched off while the joints were on their way: stay off.
      if (!this.moveOn) return;
      this.moveStatus = this.mover ? 'ready' : 'error';
      if (!this.mover) {
        this.queueUi();
        return;
      }
    }
    for (const layer of layers ? ['skeleton', 'muscles'] : []) {
      if (!this.model.layerState(layer).visible) void this.setLayerVisible(layer, true);
    }
    this.queueUi();
    this.queueUrl();
  }

  /** The pairs of movements that a joint has, with their limits as they count in this model. */
  private movementsOf(jointId: string): JointMovements | undefined {
    const known = this.fittedMovements.get(jointId);
    if (known) return known;
    const table = MOVEMENTS.find((m) => jointId === m.joint || jointId.endsWith(`-${m.joint}`));
    const joint = this.mover?.joint(jointId);
    if (!table || !joint) return table;
    const movements = fitted(table, joint.bentAtRest);
    this.fittedMovements.set(jointId, movements);
    return movements;
  }
  private readonly fittedMovements = new Map<string, JointMovements>();
  private moverLoading: Promise<Mover> | null = null;
  /** The Move mode was switched on by a process, without the bones and the muscles: the next movement switches them on. */
  private moveLayersOwed = false;

  /** How far a pair of a joint goes as the joint stands: the turn of the knee goes only as far as the knee is bent. */
  private reach(jointId: string, pair: MovementPair): { forth: number; back: number } {
    return reachOf(pair, (axis) => this.jointDegrees.get(`${jointId} ${axis}`) ?? 0);
  }

  /**
   * Turns a joint. Degrees count from the rest position: positive is the
   * pair's first movement (bending), negative its opposite. The value is
   * held within the typical range, and within what the joint can make as it
   * stands.
   */
  setJointAngle(jointId: string, axis: string, degrees: number): void {
    const joint = this.mover?.joint(jointId);
    const movements = this.movementsOf(jointId);
    const pair = movements?.pairs.find((p) => p.axis === axis);
    if (!this.mover || !joint || !movements || !pair) throw new Error(`The Move mode has no joint "${jointId}" with "${axis}", or it is not switched on.`);
    if (!Number.isFinite(degrees)) throw new Error(`"${degrees}" is not a number of degrees.`);
    if (this.stride?.process) throw new Error(`The process "${this.stride.id}" is chosen, and the joints stay at rest while it plays. Leave it first: chooseAnimation(null).`);
    if (this.stride) throw new Error(`The movement "${this.stride.id}" is chosen and sets the joints. Leave it first: chooseAnimation(null).`);
    const reach = this.reach(jointId, pair);
    const held = Math.min(reach.forth, Math.max(-reach.back, degrees));
    const key = `${jointId} ${axis}`;
    const before = this.jointDegrees.get(key) ?? 0;
    if (held === before) return;
    // Taken out and put in again, so that the list stays in the order in which the joints were turned last.
    this.jointDegrees.delete(key);
    if (held !== 0) this.jointDegrees.set(key, held);
    const direction = held > before ? 'forth' : 'back';
    // The lengths of the parts that will be marked, before and after the step: is each getting longer or shorter?
    const marked = marksFor(pair, direction, joint.side, this.catalog.parts).flatMap((row) => row.parts);
    const lengths = new Map(marked.map((index) => [index, this.mover!.lengthNow(index)]));
    this.mover.setAngle(jointId, axis, (held * Math.PI) / 180);
    // A pair that needs this axis goes only as far as the joint now stands around it: it is taken back with it,
    // and keeps its place in the order of the turns.
    for (const other of movements.pairs) {
      if (other.needs?.axis !== axis) continue;
      const otherKey = `${jointId} ${other.axis}`;
      const stands = this.jointDegrees.get(otherKey) ?? 0;
      const within = this.reach(jointId, other);
      const kept = Math.min(within.forth, Math.max(-within.back, stands));
      if (kept === stands) continue;
      if (kept === 0) this.jointDegrees.delete(otherKey);
      else this.jointDegrees.set(otherKey, kept);
      this.mover.setAngle(jointId, other.axis, (kept * Math.PI) / 180);
    }
    this.trend.clear();
    for (const [index, earlier] of lengths) {
      const now = this.mover.lengthNow(index);
      if (earlier !== null && now !== null) this.trend.set(index, now - earlier);
    }
    // At rest nothing is made and nothing is marked. A joint that has come back to rest while another is
    // still turned is not marked either: the first place goes to the one that was turned last before it.
    // Every other joint that is away from rest is marked as well, after it (heldMoves).
    this.activeMove = held !== 0 ? { joint, movements, pair, direction, degrees: held } : this.lastTurned();
    this.applyMarks();
    this.queueUi();
    this.queueUrl();
  }

  /** The movement of the joint that was turned last and is still turned, as a link would restore it; null at rest. */
  private lastTurned(): typeof this.activeMove {
    const last = [...this.jointDegrees].pop();
    if (!last) return null;
    const [key, degrees] = last;
    const [jointId, ...axis] = key.split(' ');
    const joint = this.mover?.joint(jointId!);
    const movements = this.movementsOf(jointId!);
    const pair = movements?.pairs.find((p) => p.axis === axis.join(' '));
    return joint && movements && pair ? { joint, movements, pair, direction: degrees > 0 ? 'forth' : 'back', degrees } : null;
  }

  /** Where the joints of one side of the body stand, for the rows that hold only "when the fingers are bent". */
  private standing(side: string): Standing {
    return (joint, axis) => this.jointDegrees.get(`${side === 'both' ? '' : `${side}-`}${joint} ${axis}`) ?? 0;
  }

  /** The movements that are away from rest, as the marks need them. */
  private heldForMarks() {
    return this.heldMoves().map((h) => ({ pair: h.pair, direction: h.direction, side: h.joint.side, degrees: h.degrees, standing: this.standing(h.joint.side), reach: this.reach(h.joint.id, h.pair) }));
  }

  /**
   * Every movement that is away from rest, in the order in which the marks
   * count: the one that is being made, then the others, the one turned last
   * first. A joint that is held in a pose is marked for the movement that
   * leads from rest to that pose.
   */
  private heldMoves(): NonNullable<typeof this.activeMove>[] {
    const active = this.activeMove;
    if (!active) return [];
    const held = [active];
    for (const [key, degrees] of [...this.jointDegrees].reverse()) {
      const [jointId, ...words] = key.split(' ');
      const axis = words.join(' ');
      if (jointId === active.joint.id && axis === active.pair.axis) continue;
      const joint = this.mover?.joint(jointId!);
      const movements = this.movementsOf(jointId!);
      const pair = movements?.pairs.find((p) => p.axis === axis);
      if (joint && movements && pair) held.push({ joint, movements, pair, direction: degrees > 0 ? 'forth' : 'back', degrees });
    }
    return held;
  }

  /**
   * In the Move mode a drag that starts on a limb turns the joint that the
   * grabbed part hangs on: the pointer goes around the joint as it is seen
   * on the screen, and the joint turns with it. A ball joint turns around
   * the axis that points most nearly at the viewer: seen from the side the
   * arm goes forwards and back, seen from the front it goes sideways. A
   * hinge that is seen along its limb's swing, like the elbow from the
   * front, has no circle on the screen to follow: there, pulling the limb up
   * the screen bends the joint and pushing it down straightens it.
   */
  /**
   * A turn asked for on the screen, by slider or by a drag. A joint's first
   * turn sorts every point of its parts to a bone and can hold the page for
   * seconds: then the sign is drawn first and the turn is made after it,
   * to the last value asked for meanwhile.
   */
  private turnOnScreen(jointId: string, axis: string, degrees: number): void {
    if (!this.mover || (!this.working && !this.mover.firstTurn(jointId))) {
      this.setJointAngle(jointId, axis, degrees);
      return;
    }
    const first = this.heldTurns.size === 0;
    this.heldTurns.set(`${jointId} ${axis}`, { jointId, axis, degrees });
    if (!first) return;
    this.afterSign(() => {
      const turns = [...this.heldTurns.values()];
      this.heldTurns.clear();
      for (const turn of turns) this.setJointAngle(turn.jointId, turn.axis, turn.degrees);
    });
  }

  /** Does work that may hold the page for seconds, after a frame that shows the sign "Working" has been drawn. */
  private afterSign(work: () => void): void {
    this.heldWork.push(work);
    if (this.working) return;
    this.working = true;
    this.queueUi();
    // The frame that draws the sign comes first; a timer set in a frame runs after that frame is on the screen.
    requestAnimationFrame(() =>
      window.setTimeout(() => {
        try {
          for (let next = this.heldWork.shift(); next; next = this.heldWork.shift()) next();
        } finally {
          this.heldWork.length = 0;
          this.working = false;
          this.queueUi();
        }
      }, 0),
    );
  }

  private grabLimb(clientX: number, clientY: number): ((x: number, y: number) => void) | null {
    const mover = this.mover;
    // While a predefined movement is chosen, its stride sets the joints: a drag turns the view.
    if (!this.moveOn || !mover || this.stride) return null;
    const hit = this.viewer.pick(clientX, clientY);
    const joint = hit ? mover.jointAt(hit.partIndex, hit.vertex, [hit.point.x, hit.point.y, hit.point.z]) : null;
    const pairs = joint ? (this.movementsOf(joint.id)?.pairs ?? []) : [];
    if (!joint || pairs.length === 0) return null;
    const camera = this.viewer.camera;
    const rect = (document.getElementById('view') as HTMLElement).getBoundingClientRect();
    const eye = camera.position;
    const towardsViewer = (axis: string) => {
      const place = mover.placeOf(joint, axis);
      const toEye = [eye.x - place.point[0], eye.y - place.point[1], eye.z - place.point[2]];
      const length = Math.hypot(...toEye) || 1;
      return (place.axis[0] * toEye[0]! + place.axis[1] * toEye[1]! + place.axis[2] * toEye[2]!) / length;
    };
    // Not the turning of the limb around itself: that has its slider.
    const axis = draggedAxis(joint, pairs.map((p) => p.axis), towardsViewer);
    const pair = pairs.find((p) => p.axis === axis)!;
    const towards = towardsViewer(pair.axis);
    const facing = towards >= 0 ? 1 : -1;
    const onScreen = () => {
      const place = mover.placeOf(joint, pair.axis);
      const p = camera.position.clone().set(place.point[0], place.point[1], place.point[2]).project(camera);
      // Behind the viewer a point comes out mirrored: no handle there.
      return p.z > 1 ? null : { x: rect.left + ((p.x + 1) / 2) * rect.width, y: rect.top + ((1 - p.y) / 2) * rect.height };
    };
    const start = onScreen();
    if (!start) return null;
    // The angle is kept unrounded while the drag lasts, so that many small steps add up.
    let wanted = this.jointDegrees.get(`${joint.id} ${pair.axis}`) ?? 0;
    const turnBy = (degrees: number) => {
      wanted = Math.min(pair.forth.limit, Math.max(-pair.back.limit, wanted + degrees));
      this.turnOnScreen(joint.id, pair.axis, Math.round(wanted * 10) / 10);
    };
    // Seen from the side of two of its axes at once, as the collarbone from the side of the body, a joint has two
    // movements that both lie across the screen: the shoulder goes up and down, and forwards and back. The grabbed
    // place follows the pointer in both.
    const edgeOn = pairs.filter((p) => hasHandle(joint, p.axis) && Math.abs(towardsViewer(p.axis)) < 0.3);
    if (edgeOn.length === 2 && hit) {
      const project = (p: readonly number[]) => {
        const q = camera.position.clone().set(p[0]!, p[1]!, p[2]!).project(camera);
        return q.z > 1 ? null : { x: ((q.x + 1) / 2) * rect.width, y: ((1 - q.y) / 2) * rect.height };
      };
      let grabbed: [number, number, number] = [hit.point.x, hit.point.y, hit.point.z];
      const wanted = new Map(edgeOn.map((p) => [p.axis, this.jointDegrees.get(`${joint.id} ${p.axis}`) ?? 0]));
      let last = { x: clientX, y: clientY };
      return (x, y) => {
        const dx = x - last.x;
        const dy = y - last.y;
        last = { x, y };
        for (const p of edgeOn) {
          const place = mover.placeOf(joint, p.axis);
          // What hangs on the far end of the collarbone goes where that end goes; anything else turns around the joint.
          const from = joint.slides?.axes.includes(p.axis) ? joint.slides.end : grabbed;
          const arm = from.map((v, i) => v - place.point[i]!) as [number, number, number];
          const step = endAfter(place.point, place.axis, arm, 1).map((v, i) => v - from[i]!);
          const a = project(grabbed);
          const b = project(grabbed.map((v, i) => v + step[i]!));
          if (!a || !b) continue;
          // Pixels that the grabbed place crosses for one degree; a movement that crosses none is left alone.
          const sx = b.x - a.x;
          const sy = b.y - a.y;
          const before = wanted.get(p.axis)!;
          const now = Math.min(p.forth.limit, Math.max(-p.back.limit, before + (dx * sx + dy * sy) / (sx * sx + sy * sy + 0.01)));
          wanted.set(p.axis, now);
          grabbed = grabbed.map((v, i) => v + step[i]! * (now - before)) as [number, number, number];
          this.turnOnScreen(joint.id, p.axis, Math.round(now * 10) / 10);
        }
      };
    }
    if (Math.abs(towards) < 0.3) {
      // Seen along the swing: up the screen bends. Pulling the grabbed place up to the height of the joint is a right angle.
      const radius = Math.max(40, Math.hypot(clientX - start.x, clientY - start.y));
      let lastY = clientY;
      return (_x, y) => {
        turnBy(((lastY - y) / radius) * 90);
        lastY = y;
      };
    }
    let last = Math.atan2(clientY - start.y, clientX - start.x);
    return (x, y) => {
      const centre = onScreen();
      if (!centre) return;
      const now = Math.atan2(y - centre.y, x - centre.x);
      let delta = now - last;
      if (delta > Math.PI) delta -= 2 * Math.PI;
      if (delta < -Math.PI) delta += 2 * Math.PI;
      last = now;
      // On the screen, y grows downwards: a turn that looks anticlockwise makes the angle smaller.
      turnBy((-facing * delta * 180) / Math.PI);
    };
  }

  /**
   * The view in which a movement of a joint is seen: the joint and the whole
   * way of what it moves, from the end of one movement of the pair to the
   * end of the other, fill the window (`sweptBox`), and the camera stands in
   * front of the body or at the joint's side, where more of the movement
   * lies across the screen (`lookFrom`). The view comes as near as the
   * smaller of the two movements needs to cross twice SEEN_PIXELS, and no
   * nearer: the lowered shoulder goes down by two centimetres, and in a
   * small window that takes a view of the collarbones alone, in a large one
   * the chest and the head stay in it. The turning of a limb around itself
   * is seen from any side: for it the view keeps its direction and only
   * comes near.
   */
  private viewOfMovement(joint: Joint, pair: MovementPair): View {
    const mover = this.mover!;
    const place = mover.placeOf(joint, pair.axis);
    const { along } = mover.alongOf(joint);
    const reach = reachFrom(joint, mover.joints, this.catalog.bodyBounds().max[1]);
    const arm = along.map((v) => v * reach) as [number, number, number];
    const twist = NO_HANDLE.test(pair.axis);
    // On a narrow window the legend lies over the lower edge of the view, from side to side: the movement is put
    // into what is left above it.
    const canvas = (document.getElementById('view') as HTMLElement).getBoundingClientRect();
    const legend = (document.getElementById('move-legend') as HTMLElement).getBoundingClientRect();
    const covered = legend.width > canvas.width * 0.7 && canvas.height > 0 ? Math.min(0.5, Math.max(0, canvas.bottom - legend.top) / canvas.height) : 0;
    // How far the far end goes in the smaller of the two movements, in metres; of a limb that turns around itself, a place on its surface.
    const outwards = twist ? Math.max(0.04, reach / 4) : Math.hypot(...arm.map((v, i) => v - place.axis[i]! * (arm[0] * place.axis[0] + arm[1] * place.axis[1] + arm[2] * place.axis[2])));
    const ways = [pair.forth.limit, pair.back.limit].filter((limit) => limit > 0).map((limit) => 2 * outwards * Math.sin((Math.min(limit, twist ? 90 : 180) * Math.PI) / 360));
    const smallest = ways.length > 0 ? Math.min(...ways) : 0;
    // Half the side of the least box: such that this way crosses twice SEEN_PIXELS, between a hand's breadth and the reach of the joint.
    const nearest = joint.leads ? 0.06 : 0.07;
    const room = Math.min(canvas.width, canvas.height * (1 - covered));
    const least = Math.max(nearest, Math.min(Math.max(nearest, reach), (0.7 * room * smallest) / (4 * SEEN_PIXELS)));
    const box = sweptBox(place.point, place.axis, arm, pair.back.limit, pair.forth.limit, twist, least);
    const view = this.navigation.viewOfBox(box.min, box.max, 0.7 * (1 - covered), twist ? undefined : lookFrom(place.axis, along, joint.side));
    if (covered === 0) return view;
    // The camera goes down by half of what is covered, so that the box stands in the middle of the rest.
    const sight = view.target.map((v, i) => v - view.position[i]!);
    const far = Math.hypot(sight[0]!, sight[1]!, sight[2]!) || 1;
    const up = sideways(sight as [number, number, number], [0, 1, 0]);
    const down = covered * far * Math.tan((this.viewer.camera.fov * Math.PI) / 360);
    return { position: view.position.map((v, i) => v - up[i]! * down) as View['position'], target: view.target.map((v, i) => v - up[i]! * down) as View['target'] };
  }

  /**
   * What a person sees of a movement as the view stands, when the joint goes
   * from rest to the end of that movement: how many pixels the far end of
   * what the joint moves travels on the screen, and which part of its way
   * lies across the screen. A small movement in a small window gives a few
   * pixels; one that runs towards the viewer a small part. Either way nobody
   * sees that it was made. With another `camera`: what would be seen from
   * there.
   */
  private seenOf(joint: Joint, pair: MovementPair, direction: 'forth' | 'back', camera = this.viewer.camera): { pixels: number; across: number } {
    const mover = this.mover!;
    const within = this.reach(joint.id, pair);
    const twist = NO_HANDLE.test(pair.axis);
    // Of a limb that turns around itself, a quarter turn at most: beyond it the place that is watched comes back.
    const limit = Math.max(twist ? -90 : -360, Math.min(twist ? 90 : 360, direction === 'forth' ? within.forth : -within.back));
    if (limit === 0) return { pixels: Infinity, across: 1 };
    const rect = (document.getElementById('view') as HTMLElement).getBoundingClientRect();
    const place = mover.placeOf(joint, pair.axis);
    const { along } = mover.alongOf(joint);
    const reach = reachFrom(joint, mover.joints, this.catalog.bodyBounds().max[1]);
    // A turn of the limb around itself moves no point of its axis: there the measure is a place beside the axis, on
    // the viewer's side, as far out as the foot stands from the shin or the shoulder from the spine. It is seen from
    // any side, so it is never a reason to turn the view, only to come near.
    const eye = camera.position;
    const sight = [place.point[0] - eye.x, place.point[1] - eye.y, place.point[2] - eye.z];
    const beside = twist ? sideways(place.axis, sight.map((v) => -v)) : [0, 0, 0];
    const out = Math.max(0.04, reach / 4);
    const arm = along.map((v, i) => v * reach + beside[i]! * out) as [number, number, number];
    // The camera may have been moved since the last picture was drawn: where it stands now counts.
    camera.updateMatrixWorld();
    const onScreen =(p: readonly number[]) => {
      const q = camera.position.clone().set(p[0]!, p[1]!, p[2]!).project(camera);
      return q.z > 1 ? null : { x: (q.x * rect.width) / 2, y: (q.y * rect.height) / 2 };
    };
    const start = place.point.map((v, i) => v + arm[i]!);
    const end = endAfter(place.point, place.axis, arm, limit);
    const from = onScreen(start);
    const to = onScreen(end);
    return { pixels: from && to ? Math.hypot(to.x - from.x, to.y - from.y) : 0, across: twist ? 1 : across([end[0] - start[0]!, end[1] - start[1]!, end[2] - start[2]!], sight) };
  }

  /** Turns the view to where a movement of a joint is seen, and brings the joint near. */
  showMovement(jointId: string, axis: string): void {
    const joint = this.mover?.joint(jointId);
    const pair = this.movementsOf(jointId)?.pairs.find((p) => p.axis === axis);
    if (!this.mover || !joint || !pair) throw new Error(`The Move mode has no joint "${jointId}" with "${axis}", or it is not switched on.`);
    const view = this.viewOfMovement(joint, pair);
    const now = this.navigation.getView();
    const apart = (a: readonly number[], b: readonly number[]) => Math.hypot(a[0]! - b[0]!, a[1]! - b[1]!, a[2]! - b[2]!);
    // There already: no flight for nothing.
    if (apart(view.position, now.position) < 0.02 && apart(view.target, now.target) < 0.02) return;
    this.navigation.flyTo(view, 0.7);
  }

  /**
   * Whether "Show" beside a slider would help as the view stands: one of the
   * slider's two movements would cross fewer than SEEN_PIXELS of the screen
   * from rest to its end, or less than SEEN_ACROSS of it would lie across
   * the screen, and in the view that "Show" goes to it would be seen. A
   * person who lowers the shoulder with the whole body in a small window, or
   * draws it forwards while looking from the front, sees nothing happen:
   * there the button stands out. The view itself is moved by nothing but
   * the person's hand, "Show" and "Reset view".
   */
  showHelps(jointId: string, axis: string): boolean {
    const joint = this.mover?.joint(jointId);
    const pair = this.movementsOf(jointId)?.pairs.find((p) => p.axis === axis);
    if (!joint || !pair) return false;
    const directions = ['forth', 'back'] as const;
    const seenFrom = (camera = this.viewer.camera) =>
      directions.map((direction) => {
        const seen = this.seenOf(joint, pair, direction, camera);
        return seen.pixels >= SEEN_PIXELS && seen.across >= SEEN_ACROSS;
      });
    const now = seenFrom();
    if (now.every(Boolean)) return false;
    const view = this.viewOfMovement(joint, pair);
    const there = this.viewer.camera.clone();
    there.position.set(...view.position);
    there.lookAt(...view.target);
    there.updateMatrixWorld(true);
    return showHelps(now, seenFrom(there));
  }

  // ---- Predefined movements ---------------------------------------------------

  /**
   * Chooses a predefined movement or a process, or leaves it with null. Choosing switches
   * the Move mode on, puts every joint to rest and sets the body to the
   * start of the stride, or to the per cent given, paused. The view is not
   * moved. Resolves when the body stands in that pose.
   */
  async chooseAnimation(id: string | null, at = 0): Promise<void> {
    if (id === null) {
      this.restJoints();
      return;
    }
    const animation = ANIMATIONS.find((a) => a.id === id);
    const process = animation ? undefined : PROCESSES.find((p) => p.id === id);
    if (!animation && !process) throw new Error(`There is no movement "${id}". Known: ${[...ANIMATIONS, ...PROCESSES].map((a) => a.id).join(', ')}.`);
    // A process switches on the layers of its own file, and not the bones and muscles that a moved joint needs.
    // A movement chosen after it switches those two on, once, as the Move mode's own switch would have.
    if (!this.moveOn || !this.mover) await this.setMoveMode(true, !process);
    else if (animation && this.moveLayersOwed) {
      this.moveLayersOwed = false;
      for (const layer of ['skeleton', 'muscles']) if (!this.model.layerState(layer).visible) void this.setLayerVisible(layer, true);
    }
    const mover = this.mover;
    if (!mover) throw new Error(`The joints could not be loaded. ${this.moveError}`);
    this.restJoints();
    // The nerves that would hang free in the air are not drawn while the skin is off (src/content/free-nerves.ts).
    this.model.setLeftOut(new Set(FREE_NERVES.flatMap((id) => { const found = this.catalog.find(id); return found?.type === 'part' ? [found.index] : []; })));
    if (!animation) return this.startProcess(process!, at);
    // The bones of the feet: everything of the skeleton that lies under the ankles at rest. Each gets its points now,
    // so that a foot that is never bent can be read through the pelvis's turn.
    const feet = this.catalog.parts.flatMap((part, index) => (part.group === 'bone' && part.max[1] < 0.09 ? [index] : []));
    for (const index of feet) this.model.poseBuffers(index);
    const hip = (side: string) => mover.joint(`${side}-hip`)?.point ?? [0, 0, 0];
    this.stride = {
      id: animation.id,
      seconds: animation.strideSeconds.value,
      animation,
      tracks: sortTracks(animation, (jointId, axis) => mover.joint(jointId)?.axes[axis] !== undefined),
      at: Number.isFinite(at) ? Math.min(100, Math.max(0, at)) : 0,
      playing: false,
      speed: 1,
      clock: 0,
      marked: 'none yet',
      poses: 0,
      since: 0,
      rate: null,
      feet,
      restLowest: Math.min(...feet.map((index) => this.catalog.parts[index]!.min[1])),
      centre: hipCentre(hip(LEADING_SIDE), hip(OTHER_SIDE)),
      pelvis: pelvisAt({}, 0),
      turn: null,
      lift: 0,
      clearance: {},
      floats: [],
    };
    this.viewer.setFloor(true);
    // The first pose sorts every point of the legs to a bone: the sign first.
    // The promise holds until the body stands in that pose, so that a script may step and read at once after it.
    const posed = new Promise<void>((resolve) =>
      this.afterSign(() => {
        try {
          this.measureFloats();
          this.poseStride();
        } finally {
          resolve();
        }
      }),
    );
    this.queueUi();
    this.queueUrl();
    await posed;
  }

  /**
   * Chooses a process: switches on the layers that its file names, draws solid the parts that take part and that
   * the file does not call see-through, every other part see-through, and sets the round to its start, or to the
   * per cent given, paused. The view is not moved.
   */
  private async startProcess(process: Process, at: number): Promise<void> {
    for (const layer of process.layers) {
      if (!this.model.layerState(layer).visible) void this.setLayerVisible(layer, true);
    }
    this.stride = {
      id: process.id,
      seconds: process.round.seconds,
      process,
      solid: new Set(this.partsNamed(takingPart(process, 'solid'))),
      look: {
        seeThrough: new Set(this.partsNamed(takingPart(process, 'see-through'))),
        faint: process.faint !== undefined,
        colours: new Map((process.colours ?? []).flatMap((entry) => this.partsNamed(entry.parts).map((index) => [index, entry.colour] as const))),
      },
      changes: null,
      changesFor: '',
      moved: [],
      preparedMs: 0,
      at: Number.isFinite(at) ? Math.min(100, Math.max(0, at)) : 0,
      playing: false,
      speed: 1,
      clock: 0,
      marked: 'none yet',
      poses: 0,
      since: 0,
      rate: null,
    };
    const posed = new Promise<void>((resolve) =>
      this.afterSign(() => {
        try {
          this.poseStride();
        } finally {
          resolve();
        }
      }),
    );
    this.queueUi();
    this.queueUrl();
    await posed;
  }

  /** The model's parts for the names of a process's file. A name that the model does not have is passed over: the file's test holds every name to the model. */
  private partsNamed(names: readonly string[]): number[] {
    if (!this.partsByName) {
      this.partsByName = new Map();
      this.catalog.parts.forEach((part, index) => this.partsByName!.set(part.name, index));
    }
    return names.flatMap((name) => this.partsByName!.get(name) ?? []);
  }

  /** Sets the body to a place in a process's round: the marks, when a row begins or ends its work, over the parts that take part. */
  private poseRound(stride: PlayedProcess): void {
    const rows = rowsAt(stride.process, stride.at).filter((row) => row.marks !== false);
    const key = rows.map((row) => row.name).join('|');
    if (key !== stride.marked) {
      stride.marked = key;
      const marks = new Map<number, Mark>();
      for (const row of rows) for (const index of this.partsNamed(row.parts)) marks.set(index, markOf(row));
      this.model.setMarks(marks, stride.solid, stride.look);
    }
    if (stride.process.changes.length > 0) {
      // The changes are made ready once for the parts that are there, and anew when a layer has arrived: finding
      // each point's neighbours is the long part of a process's first pose.
      const loaded = this.loadedLayers();
      if (!stride.changes || stride.changesFor !== loaded) {
        stride.changes?.rest();
        for (const buffers of stride.moved) buffers.changed();
        const points = new Map<string, PoseBuffers>();
        const began = performance.now();
        stride.changes = new PreparedChanges(stride.process.changes, (name) => {
          const [index] = this.partsNamed([name]);
          const buffers = index === undefined ? null : this.model.poseBuffers(index);
          if (buffers) points.set(name, buffers);
          return buffers;
        });
        stride.changesFor = loaded;
        stride.preparedMs = Math.round(performance.now() - began);
        stride.moved = stride.changes.movedParts().map((name) => points.get(name)!);
      }
      stride.changes.pose(curveValues(stride.process, stride.at));
      for (const buffers of stride.moved) buffers.changed();
    }
    stride.poses++;
    this.viewer.invalidate();
  }

  /** The layers whose parts are loaded, as one word: a change of it says that parts have arrived. */
  private loadedLayers(): string {
    return this.model
      .layerStatesList()
      .filter((l) => l.status === 'ready')
      .map((l) => l.id)
      .join(' ');
  }

  /** Sets the place in the stride by hand, in per cent of the stride of the right leg, and stops the play. */
  setStride(percent: number): void {
    const stride = this.stride;
    if (!stride) throw new Error('No movement is chosen: chooseAnimation("walking") first.');
    if (!Number.isFinite(percent)) throw new Error(`"${percent}" is not a per cent of the stride.`);
    stride.playing = false;
    stride.at = Math.min(100, Math.max(0, percent));
    if (this.working) this.afterSign(() => this.poseStride());
    else this.poseStride();
    this.queueUi();
    this.queueUrl();
  }

  /** Plays the chosen movement, or pauses it where it stands. */
  playStride(on: boolean): void {
    const stride = this.stride;
    if (!stride) throw new Error('No movement is chosen: chooseAnimation("walking") first.');
    stride.playing = on;
    stride.clock = performance.now();
    stride.poses = 0;
    stride.since = stride.clock;
    stride.rate = null;
    this.viewer.invalidate();
    this.queueUi();
    this.queueUrl();
  }

  /** The speed of the play: 1 is the speed of life, 0.5 half of it. */
  setStrideSpeed(speed: number): void {
    const stride = this.stride;
    if (!stride) throw new Error('No movement is chosen: chooseAnimation("walking") first.');
    if (!(speed > 0 && speed <= 4)) throw new Error(`"${speed}" is not a speed: 1 is the speed of life, 0.5 half of it.`);
    stride.speed = speed;
    this.queueUi();
  }

  /** Turns the view to the whole body from its right side or from the front, on a click. Nothing else moves the view while a movement is chosen. */
  showStride(from: 'side' | 'front'): void {
    const body = this.catalog.bodyBounds();
    // The legs swing about so far before and behind the body.
    const reach = 0.4;
    const fill = 0.92;
    // The legend lies at the foot of the view: across it on a narrow window, in its left corner on a wide one. Where
    // it would lie over the feet, the box is drawn out downwards by as much, so that the feet and the floor stand
    // above it; where it would not, the body keeps its size, and an end of the floor may lie under the legend.
    const canvas = document.getElementById('view') as HTMLElement;
    const legend = document.getElementById('move-legend');
    const frame = (below: number): View => this.navigation.viewOfBox([body.min[0], -below, body.min[2] - reach], [body.max[0], body.max[1], body.max[2] + reach], fill, from === 'side' ? [-1, 0, 0] : [0, 0, 1]);
    // How far to the left the feet come when nothing is taken off, seen from there. From the side: the lower corners
    // of the body's box, drawn out a little further than the view's own box, so that a toe at the end of its swing is
    // inside. From the front the legs do not swing sideways: as wide as the parts that lie wholly below the ankles.
    const swing = reach + 0.05;
    const low = this.catalog.boundsOf(this.catalog.parts.flatMap((part, index) => (part.max[1] < 0.15 ? [index] : [])));
    const across = from === 'side' ? [body.min[0], body.max[0]] : [low.min[0], low.max[0]];
    const plain = frame(0);
    const probe = this.viewer.camera.clone();
    probe.position.set(...plain.position);
    probe.lookAt(...plain.target);
    probe.updateMatrixWorld();
    const feet = Math.min(...across.flatMap((x) => [body.min[2] - swing, body.max[2] + swing].map((z) => ((probe.position.clone().set(x, 0, z).project(probe).x + 1) / 2) * canvas.clientWidth)));
    const lies = legend && !legend.hidden ? { width: legend.offsetWidth, height: legend.offsetHeight, right: legend.getBoundingClientRect().right - canvas.getBoundingClientRect().left } : null;
    const covered = legendShare(from, lies, { width: canvas.clientWidth, height: canvas.clientHeight }, feet);
    const share = Math.max(0, (covered - (1 - fill) / 2) / fill);
    this.navigation.flyTo(share > 0 ? frame((body.max[1] * share) / (1 - share)) : plain, 0.7);
  }

  /** Turns the view to what the chosen process names as its frame, seen from the front, on a click. Nothing else moves the view while a process is chosen. */
  showFrame(): void {
    const process = this.stride?.process;
    if (!process) throw new Error('No process is chosen.');
    const box = this.catalog.boundsOf(this.partsNamed(process.frame.parts));
    const fill = 0.8;
    // Where the legend lies across the foot of the view, or as a box in its corner under the framed parts, the box
    // of the frame is drawn out downwards by as much, as for a stride, so that the framed parts stand above it.
    const canvas = document.getElementById('view') as HTMLElement;
    const legend = document.getElementById('move-legend');
    const frame = (below: number): View => this.navigation.viewOfBox([box.min[0], box.min[1] - below, box.min[2]], box.max, fill, [0, 0, 1]);
    const plain = frame(0);
    const probe = this.viewer.camera.clone();
    probe.position.set(...plain.position);
    probe.lookAt(...plain.target);
    probe.updateMatrixWorld();
    // How far from the view's left edge the framed parts come at their lower end, when nothing is taken off.
    const left = Math.min(...[box.min[0], box.max[0]].flatMap((x) => [box.min[2], box.max[2]].map((z) => ((probe.position.clone().set(x, box.min[1], z).project(probe).x + 1) / 2) * canvas.clientWidth)));
    const lies = legend && !legend.hidden ? { width: legend.offsetWidth, height: legend.offsetHeight, right: legend.getBoundingClientRect().right - canvas.getBoundingClientRect().left } : null;
    const covered = legendShare('front', lies, { width: canvas.clientWidth, height: canvas.clientHeight }, left);
    const share = Math.max(0, (covered - (1 - fill) / 2) / fill);
    this.navigation.flyTo(share > 0 ? frame(((box.max[1] - box.min[1]) * share) / (1 - share)) : plain, 0.7);
  }

  /** One step of the play, at every frame: the stride goes on by the clock, not by the frames, so a slow machine shows fewer poses of the same stride. */
  private stepStride(): boolean {
    const stride = this.stride;
    if (!stride || !stride.playing || this.working) return false;
    const now = performance.now();
    // Half a second at most: after the page was held or hidden, the stride goes on from where it stood.
    const passed = Math.min(500, now - stride.clock) / 1000;
    stride.clock = now;
    stride.at = wrap(stride.at + (passed * stride.speed * 100) / stride.seconds);
    this.poseStride();
    if (now - stride.since >= 2000) {
      stride.rate = (stride.poses * 1000) / (now - stride.since);
      stride.poses = 0;
      stride.since = now;
    }
    this.queueUi();
    return true;
  }

  /** The model's parts that a listed row marks: on its side, or on both sides for a row of the trunk that works on both at once. */
  private partsOfListed(listed: ListedRow): number[] {
    return listed.sides.flatMap((side) => this.partsOfRow(listed.row, side));
  }

  /** The model's parts that a row of muscles names, on one side of the body. */
  private partsOfRow(row: AnimationMuscle, side: string): number[] {
    // Kept by the row itself, not by its name: two movements may each have a row of one name with other parts.
    let sides = this.strideParts.get(row);
    if (!sides) {
      sides = new Map();
      this.strideParts.set(row, sides);
    }
    let found = sides.get(side);
    if (!found) {
      const wanted = new Set(row.parts);
      found = this.catalog.parts.flatMap((part, index) => (part.side === side && wanted.has(plainName(part.name)) ? [index] : []));
      sides.set(side, found);
    }
    return found;
  }

  /**
   * Bends every joint to a place in the stride and measures the feet: how low the lowest bone of each foot lies, by
   * the side of the body, and by how much the body has to be lifted so that the lower foot stands on the floor.
   */
  private bendStride(stride: PlayedMovement, at: number): { carried: number; low: Record<string, number>; pelvis: PelvisAngles; turn: number[] | null } {
    const mover = this.mover!;
    mover.setAngles(
      poseAt(stride.tracks, at).map(({ jointId, axis, degrees }) => {
        return { jointId, axis, angle: (fromRest(degrees, mover.joint(jointId)?.bentAtRest, axis) * Math.PI) / 180 };
      }),
    );
    // The pelvis turns the whole body about the hips; the feet are read as the turn puts them.
    const pelvis = pelvisAt(stride.tracks, at);
    const turn = pelvisMoves(pelvis) ? pelvisTurn(pelvis, stride.centre) : null;
    const height = (x: number, y: number, z: number) => (turn ? turnedHeight(turn, x, y, z) : y);
    // The floor: the whole body is lifted or lowered, as one piece, so that the lowest bone of the lower foot lies as
    // high as the feet's lowest bone lies at rest. This is the app's own reckoning, not a number of a source.
    const low: Record<string, number> = {};
    for (const index of stride.feet) {
      const part = this.catalog.parts[index]!;
      const side = part.side ?? '';
      const points = this.model.posed(index)?.positions;
      let lowest = Infinity;
      if (points) for (let i = 0; i < points.length; i += 3) lowest = Math.min(lowest, height(points[i]!, points[i + 1]!, points[i + 2]!));
      // A bone that is not loaded yet lies where it lies at rest: its box's lowest corner as the turn puts it.
      // Left out, the body sank until the lifted foot met the floor.
      else for (const x of [part.min[0], part.max[0]]) for (const y of [part.min[1], part.max[1]]) for (const z of [part.min[2], part.max[2]]) lowest = Math.min(lowest, height(x, y, z));
      if (lowest < (low[side] ?? Infinity)) low[side] = lowest;
    }
    const lowest = Math.min(...Object.values(low));
    return { carried: Number.isFinite(lowest) ? stride.restLowest - lowest : 0, low, pelvis, turn };
  }

  /**
   * For a movement that leaves the ground: the body's lift where each float begins and where it ends, measured once
   * when the movement is chosen. Between the two the body follows the arc of a free fall.
   */
  private measureFloats(): void {
    const stride = this.stride;
    if (!stride || !stride.animation || !this.mover) return;
    stride.floats = floatsOf(stride.animation).map((float) => ({
      from: float.from,
      liftFrom: this.bendStride(stride, float.from).carried,
      liftTo: this.bendStride(stride, float.to).carried,
    }));
  }

  /** Sets the body to the place in the stride: every joint in one call, the marks when a muscle begins or ends its work, and the floor under the lower foot, or under the body's arc while no foot is on the ground. */
  private poseStride(): void {
    const stride = this.stride;
    const mover = this.mover;
    if (!stride || !mover) return;
    if (!stride.animation) return this.poseRound(stride);
    const { carried, low, pelvis, turn } = this.bendStride(stride, stride.at);
    stride.pelvis = pelvis;
    stride.turn = turn;
    const working = listedAt(stride.animation, stride.at);
    const key = working.map(({ label }) => label).join('|');
    if (key !== stride.marked) {
      stride.marked = key;
      const marks = new Map<number, Mark>();
      for (const listed of working) for (const index of this.partsOfListed(listed)) marks.set(index, 'works');
      this.model.setMarks(marks);
    }
    // While a foot is on the ground the floor carries the lower foot. In a float nothing carries the body: it follows
    // the arc of a free fall from its lift at the leaving to its lift at the landing, in the float's true time.
    // No foot is drawn under the floor: where the arc would put one there, the foot's own height wins.
    let lift = carried;
    const floating = floatAt(stride.animation, stride.at);
    const measured = floating && stride.floats.find((f) => f.from === floating.float.from);
    if (floating && measured) {
      const seconds = (floating.float.length / 100) * stride.seconds;
      lift = Math.max(carried, arcLift(measured.liftFrom, measured.liftTo, floating.share, seconds));
    }
    stride.lift = lift;
    // The height, in the body's own measure, that lies on the floor.
    const floor = stride.restLowest - lift;
    stride.clearance = Object.fromEntries(Object.entries(low).map(([side, y]) => [side, Math.round((y - floor) * 10000) / 10000]));
    this.viewer.setBodyPlace(stride.lift, stride.turn);
    stride.poses++;
    this.viewer.invalidate();
  }

  private strideView(): StrideView | null {
    const stride = this.stride;
    if (!stride) return null;
    if (!stride.animation) return this.roundView(stride);
    const { animation } = stride;
    const listed = listedAt(animation, stride.at);
    const rowsUnder = (heading: string) =>
      listed
        .filter((entry) => entry.heading === heading)
        .map((entry) => ({ name: entry.row.name, does: entry.row.does, how: entry.row.how, note: entry.row.note, source: entry.row.source, parts: this.partsOfListed(entry) }));
    return {
      id: animation.id,
      name: animation.name,
      about: animation.about,
      at: stride.at,
      playing: stride.playing,
      speed: stride.speed,
      seconds: animation.strideSeconds.value,
      rate: stride.playing && stride.rate !== null ? Math.round(stride.rate) : null,
      word: 'stride',
      body: null,
      marks: [],
      colours: [],
      takesPart: [],
      moves: true,
      drawn: [],
      frame: null,
      life: null,
      legs: [LEADING_SIDE, OTHER_SIDE].map((side) => ({
        side,
        phase: phaseAt(animation, stride.at, side)?.name ?? '',
        rows: rowsUnder(`${side.charAt(0).toUpperCase()}${side.slice(1)} leg`),
      })),
      // The arms and the trunk, for a movement whose file has rows of them; each heading stands, with or without a row at work.
      groups: headingsOf(animation)
        .filter((heading) => !heading.endsWith(' leg'))
        .map((heading) => ({ heading, rows: rowsUnder(heading) })),
      ground: animation.ground ? groundWords(onGround(animation, stride.at)) : null,
      // By the file, not by what was measured: a movement opened by a link is drawn before its feet are there.
      floats: floatsOf(animation).length > 0,
      beyond: beyondWords(stride.tracks, animation),
      notShown: [...stride.tracks.notShown.map((n) => n.says), ...animation.notShown.map((n) => n.says)],
      sources: [
        ...Object.entries(animation.sources).map(([key, text]) => `${key}: ${text}.`),
        `Time of a stride: ${animation.strideSeconds.source}.`,
        ...(animation.ground
          ? [
              `When a foot is on the ground: ${animation.ground.source}.`,
              'While no foot is on the ground: the body follows the arc of a free fall, from the height at which the one foot left to the height at which the other lands. That is this app\'s reckoning, not a measure.',
            ]
          : []),
      ],
    };
  }

  /** A chosen process as the panel draws it. */
  private roundView(stride: PlayedProcess): StrideView {
    const { process } = stride;
    return {
      id: process.id,
      name: process.name,
      about: process.about,
      at: stride.at,
      playing: stride.playing,
      speed: stride.speed,
      seconds: process.round.seconds,
      rate: stride.playing && stride.rate !== null ? Math.round(stride.rate) : null,
      word: process.round.word,
      body: {
        phase: roundPhaseAt(process, stride.at)?.name ?? '',
        rows: rowsAt(process, stride.at).map((row) => ({
          name: row.name,
          does: row.does,
          note: row.note,
          source: row.source,
          parts: this.partsNamed(row.parts),
          unmarked: row.marks === false || row.parts.length === 0,
          mark: markOf(row),
          today: row.today ? { says: row.today.says, source: row.today.source } : undefined,
        })),
      },
      marks: marksOf(process),
      colours: (process.colours ?? []).map((entry) => ({ name: entry.name, colour: PROCESS_COLOURS[entry.colour] })),
      takesPart: process.takesPart.map((entry) => ({ name: entry.name, parts: this.partsNamed(entry.parts), seeThrough: entry.seeThrough ?? null, source: entry.source })),
      moves: process.changes.length > 0,
      drawn: process.changes.map((change) => ({
        says: change.says,
        source:
          change.kind === 'shift'
            ? change.held
              ? `${change.source}. Where it is held: ${change.held.source}`
              : change.source
            : change.kind === 'follow' && change.reach
              ? `${change.source}. How far it reaches: ${change.reach.source}`
              : change.kind === 'turn'
                ? `${change.source}. Where it is hinged: ${change.hinge.source}`
                : change.source,
      })).concat(process.drawing ?? [], (process.colours ?? []).map((entry) => ({ says: entry.says, source: entry.source })), process.faint ? [process.faint] : []),
      frame: process.frame.name,
      life: process.round.life ?? null,
      floats: false,
      legs: [],
      groups: [],
      ground: null,
      beyond: [],
      notShown: process.notShown.map((n) => n.says),
      sources: [
        ...Object.entries(process.sources).map(([key, text]) => `${key}: ${text}.`),
        `Time of a ${process.round.word}: ${process.round.source}.`,
        ...process.curves.map((curve) => `${curve.says} ${[...new Set(curve.keys.map((key) => key.source))].join('; ')}.`),
      ],
    };
  }

  /** Puts every joint back to its rest position, and leaves a predefined movement. */
  restJoints(): void {
    if (this.stride) {
      // A process puts the parts that it moved back where they lie at rest.
      if (this.stride.process) {
        this.stride.changes?.rest();
        for (const buffers of this.stride.moved) buffers.changed();
      }
      this.stride = null;
      this.model.setLeftOut(null);
      this.viewer.setFloor(false);
      this.viewer.setBodyPlace(0, null);
    }
    this.mover?.rest();
    this.jointDegrees.clear();
    this.trend.clear();
    this.activeMove = null;
    this.model.setMarks(null);
    this.queueUi();
    this.queueUrl();
  }

  private applyMarks(): void {
    const held = this.heldMoves();
    if (held.length === 0) return this.model.setMarks(null);
    this.model.setMarks(marksOfAll(this.heldForMarks(), this.catalog.parts).marks);
  }

  private moveView(): MoveView {
    // In the order of the table: the arm from the shoulder outwards, then the leg, each side, then the jaw.
    const order = (id: string) => MOVEMENTS.findIndex((m) => id === m.joint || id.endsWith(`-${m.joint}`)) + (id.startsWith('right-') ? 100 : id.startsWith('left-') ? 0 : 200);
    const joints = [...(this.mover?.joints ?? [])].sort((a, b) => order(a.id) - order(b.id));
    // While a predefined movement is chosen the sliders of the joints are not offered: its stride sets them.
    const sliders = (this.stride ? [] : joints).flatMap((joint) =>
      (this.movementsOf(joint.id)?.pairs ?? []).map((pair) => {
        const reach = this.reach(joint.id, pair);
        return {
          jointId: joint.id,
          jointName: joint.name,
          axis: pair.axis,
          title: `${pair.forth.id.charAt(0).toUpperCase()}${pair.forth.id.slice(1)} and ${pair.back.id}`,
          back: pair.back.name,
          forth: pair.forth.name,
          min: -reach.back,
          max: reach.forth,
          measured: joint.measured,
          value: this.jointDegrees.get(`${joint.id} ${pair.axis}`) ?? 0,
          // A pair with a condition says so under its slider, and how far it goes as the joint stands.
          ...(pair.needs ? { note: `This slider moves only ${pair.needs.says}. As the joint stands now: up to ${reach.back}° for "${pair.back.name}" and up to ${reach.forth}° for "${pair.forth.name}".` } : {}),
        };
      }),
    );
    const active = this.activeMove;
    const made = active ? (active.direction === 'forth' ? active.pair.forth : active.pair.back) : null;
    const held = this.heldMoves();
    const nameOf = (h: (typeof held)[number]) => {
      const movement = h.direction === 'forth' ? h.pair.forth : h.pair.back;
      return h.joint.side === 'both' ? movement.name : `${movement.name}: ${h.joint.side} side`;
    };
    const { owner } = marksOfAll(this.heldForMarks(), this.catalog.parts);
    // A row that the textbook gives a condition: is it met as the body stands?
    // An unmet row marks nothing; another movement may still mark its part, and then the row must not say "not marked".
    const waits = (row: { when?: { says: string } }, unmet: boolean | undefined, drawnElsewhere: boolean) =>
      row.when
        ? unmet
          ? `The textbook names it only ${row.when.says}. That is not so now, and ${drawnElsewhere ? 'this row does not mark it' : 'it is not marked'}.`
          : `The textbook names it only ${row.when.says}. That is so now.`
        : undefined;
    /** The movement of the list whose role the view shows a row's part with, if it is not the row's own: `own` is the row's place in `held`. */
    const drawnIn = (parts: readonly number[], own: number, unmet: boolean | undefined) => {
      const first = parts.map((index) => owner.get(index)).find((o) => o !== undefined && (unmet || o !== own));
      return first === undefined ? undefined : nameOf(held[first]!);
    };
    return {
      on: this.moveOn,
      status: this.moveStatus,
      working: this.working,
      error: this.moveError,
      sliders,
      movedJoint: active?.joint.id ?? null,
      active:
        active && made
          ? {
              name: active.joint.side === 'both' ? made.name : `${made.name}: ${active.joint.side} side`,
              term: made.term,
              rows: marksFor(active.pair, active.direction, active.joint.side, this.catalog.parts, nearEndOf(active.pair, active.direction, active.degrees, this.reach(active.joint.id, active.pair)), this.standing(active.joint.side)).map(({ row, mark, parts, unmet }) => {
                const changes = parts.map((index) => this.mover!.lengthChange(index)).filter((c): c is number => c !== null);
                const steps = parts.map((index) => this.trend.get(index)).filter((c): c is number => c !== undefined);
                const drawnFor = unmet ? drawnIn(parts, 0, unmet) : undefined;
                return {
                  name: row.name,
                  mark,
                  share: row.share,
                  does: row.does,
                  source: row.source,
                  today: row.today?.differs ? `${row.today.says} (${row.today.source})` : undefined,
                  change: changes.length > 0 ? changes.reduce((sum, c) => sum + c, 0) / changes.length : null,
                  trend: steps.length > 0 ? steps.reduce((sum, c) => sum + c, 0) : null,
                  parts,
                  condition: waits(row, unmet, drawnFor !== undefined),
                  unmet,
                  drawnFor,
                };
              }),
              notMarked: made.notMarked,
              rolesSource: active.movements.sources.roles,
              rangeSource: `${active.movements.sources.ranges} (${made.limitSource})`,
            }
          : null,
      // The other joints that are away from rest, each with its own rows: the list says whose role a part has.
      also: held.slice(1).map((h, n) => {
        const movement = h.direction === 'forth' ? h.pair.forth : h.pair.back;
        return {
          name: nameOf(h),
          term: movement.term,
          rows: marksFor(h.pair, h.direction, h.joint.side, this.catalog.parts, nearEndOf(h.pair, h.direction, h.degrees, this.reach(h.joint.id, h.pair)), this.standing(h.joint.side)).map(({ row, mark, parts, unmet }) => {
            // A part that has a role in a movement further up is drawn with that role; the part of a row whose
            // condition is not met may be drawn for any other movement.
            const drawnFor = drawnIn(parts, n + 1, unmet);
            return {
              name: row.name,
              mark,
              share: row.share,
              does: row.does,
              source: row.source,
              today: row.today?.differs ? `${row.today.says} (${row.today.source})` : undefined,
              change: null,
              trend: null,
              parts,
              condition: waits(row, unmet, drawnFor !== undefined),
              unmet,
              drawnFor,
            };
          }),
        };
      }),
      notYet: NOT_YET,
      animations: ANIMATIONS.map((a) => ({ id: a.id, name: a.name })),
      processes: PROCESSES.map((p) => ({ id: p.id, name: p.name })),
      stride: this.strideView(),
    };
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
      move: {
        on: this.moveOn,
        status: this.moveStatus,
        joints: Object.fromEntries([...this.jointDegrees].map(([key, degrees]) => [key, degrees])),
        movement: this.activeMove ? (this.activeMove.direction === 'forth' ? this.activeMove.pair.forth.id : this.activeMove.pair.back.id) : null,
        // Every joint that is away from rest, in the order in which the marks count: "left-elbow flexion".
        marked: this.heldMoves().map((h) => `${h.joint.id} ${h.direction === 'forth' ? h.pair.forth.id : h.pair.back.id}`),
      },
      // The predefined movement that is chosen; null while the joints are moved by hand.
      stride: !this.stride
        ? null
        : !this.stride.animation
          ? this.roundState(this.stride)
          : {
            id: this.stride.animation.id,
            at: this.stride.at,
            playing: this.stride.playing,
            speed: this.stride.speed,
            // The named part of the stride that each leg is in, by its id.
            phases: Object.fromEntries([LEADING_SIDE, OTHER_SIDE].map((side) => [side, phaseAt(this.stride!.animation!, this.stride!.at, side)?.id ?? null])),
            // The rows that are marked: "right quadriceps, as the weight comes on".
            // A row of an arm or of the trunk by its heading: "Right arm: deltoid", "Trunk: erector spinae".
            working: listedAt(this.stride.animation, this.stride.at).map(({ label }) => label),
            // The angle of every joint that the file moves, at this place: in degrees from the standing body, as the file counts.
            pose: poseAt(this.stride.tracks, this.stride.at).map(({ jointId, axis, degrees }) => ({ joint: jointId, axis, degrees: Math.round(degrees * 10) / 10 })),
            // The parts that are marked, by their names.
            marked: listedAt(this.stride.animation, this.stride.at).flatMap((listed) => this.partsOfListed(listed).map((index) => this.catalog.parts[index]!.name)),
            // The pelvis's turn of the whole body, in degrees: tilt (the front down), list (the right side down) and
            // rotation (the right side forward); all 0 for a movement without a pelvis track.
            pelvis: Object.fromEntries(Object.entries(this.stride.pelvis).map(([axis, degrees]) => [axis, Math.round(degrees * 10) / 10])),
            // By how much the body is lifted so that the lower foot stands on the floor, in metres; below zero it is lowered.
            lift: this.stride.lift,
            // How high the lowest point of each foot is above the floor, in metres: 0 for the foot that stands.
            clearance: this.stride.clearance,
            // The tracks that go further than the model's joint does, as the file says it: "hip flexion back 3.5".
            beyond: beyondTracks(this.stride.tracks, this.stride.animation).map((track) => `${track.joint} ${track.axis} ${track.beyond!.direction} ${track.beyond!.degrees}`),
            // The sides whose foot is on the ground, as the file says it: both where the file says nothing, none in a float.
            onGround: onGround(this.stride.animation, this.stride.at),
            // Poses a second over the last two seconds of the play, as they were drawn; null until two seconds have been played.
            posesPerSecond: this.stride.rate,
          },
    };
  }

  /** `state().stride` for a process. It has `round` where a movement's has `pose`: by that a script tells the two apart. */
  private roundState(stride: PlayedProcess) {
    const { process } = stride;
    const rows = rowsAt(process, stride.at);
    return {
      id: process.id,
      at: stride.at,
      playing: stride.playing,
      speed: stride.speed,
      // What one round is called: "breath".
      round: process.round.word,
      // The named part of the round, by its id.
      phase: roundPhaseAt(process, stride.at)?.id ?? null,
      // The rows that hold, by their names; and the names of the parts that are marked for them.
      working: rows.map((row) => row.name),
      // Those of them where the text of 1918 and the text of today differ.
      differs: rows.filter((row) => row.today).map((row) => row.name),
      // Those of them that carry one of the process's two marks of its own.
      takesUp: rows.filter((row) => markOf(row) === 'takes up').map((row) => row.name),
      givesOut: rows.filter((row) => markOf(row) === 'gives out').map((row) => row.name),
      marked: rows.filter((row) => row.marks !== false).flatMap((row) => this.partsNamed(row.parts).map((index) => this.catalog.parts[index]!.name)),
      // The parts that the file names as taking part, and those of them that are drawn see-through.
      takesPart: takingPart(process),
      seeThrough: takingPart(process, 'see-through'),
      // Where each curve of the file stands at this place.
      curves: Object.fromEntries(Object.entries(curveValues(process, stride.at)).map(([id, value]) => [id, Math.round(value * 10000) / 10000])),
      // How far the point of each moved part that has gone farthest lies from its place at rest, in millimetres, by the part's name.
      moved: stride.changes?.farthest() ?? {},
      // The parts of the file's changes that are not loaded and so are left out, by their names.
      waiting: stride.changes?.missing ?? [],
      // How long it took to make the changes ready for the loaded parts, before the first pose, in milliseconds.
      preparedMs: stride.preparedMs,
      posesPerSecond: stride.rate,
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
    if (state.move) {
      // A link with a moved body: switch the mode on, then turn each joint; an unknown joint is passed over.
      const wanted = state.move;
      // With a process in the link, the mode leaves the layers as the link has them: the process switches on its own.
      void this.setMoveMode(true, !PROCESSES.some((p) => p.id === state.stride?.id)).then(() => {
        if (state.stride) return;
        // Twice: a turn that needs another turn of its joint, the bent knee's, can be made only after that one,
        // wherever it stands in the link. A turn that is made already is passed over.
        for (let pass = 0; pass < 2; pass++) {
          for (const [key, degrees] of Object.entries(wanted)) {
            const split = key.indexOf(' ');
            try {
              this.setJointAngle(key.slice(0, split), key.slice(split + 1), degrees);
            } catch {
              // not a joint of this model
            }
          }
        }
      });
    }
    if (state.stride) {
      // A link with a paused stride: an unknown movement is passed over.
      const wanted = state.stride;
      void this.chooseAnimation(wanted.id, wanted.at).catch(() => undefined);
    }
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
      setMoveMode: (on) => void this.setMoveMode(on),
      // A slider turns the joint and nothing else: the view stays where the person put it.
      setJointAngle: (jointId, axis, degrees) => this.turnOnScreen(jointId, axis, degrees),
      showMovement: (jointId, axis) => this.showMovement(jointId, axis),
      showHelps: (jointId, axis) => this.showHelps(jointId, axis),
      restJoints: () => this.restJoints(),
      chooseAnimation: (id) => void this.chooseAnimation(id),
      setStride: (percent) => this.setStride(percent),
      playStride: (on) => this.playStride(on),
      setStrideSpeed: (speed) => this.setStrideSpeed(speed),
      showStride: (from) => this.showStride(from),
      showFrame: () => this.showFrame(),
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
      case 'KeyM':
        void this.setMoveMode(!this.moveOn);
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
    if (this.working) return WORKING;
    const states = this.model.layerStatesList();
    const loading = states.filter((l) => l.visible && l.status === 'loading');
    if (loading.length > 0) {
      const names = loading.map((l) => this.catalog.layers.find((x) => x.id === l.id)!.name.toLowerCase());
      return `Loading ${names.join(', ')} …`;
    }
    const failed = states.filter((l) => l.status === 'error');
    if (failed.length > 0) return 'A layer did not load. Check the connection and choose “Try again” in the layer list.';
    if (this.selection) return `Selected: ${displayName(this.catalog.nameOf(this.selection))}`;
    if (this.moveOn) return 'Move mode: drag a limb or the head, or choose a joint and use its sliders. Drag beside the body to turn the view.';
    return this.navigation.mode === 'fly'
      ? 'Fly mode: drag to look around, W A S D Q E to fly, scroll to move.'
      : window.matchMedia('(pointer: coarse)').matches
        ? 'Drag to turn, pinch to move closer, tap a part to select it.'
        : 'Drag to turn, scroll to move closer, click a part to select it.';
  }

  private queueUi(): void {
    if (this.uiQueued) return;
    this.uiQueued = true;
    requestAnimationFrame(() => {
      this.uiQueued = false;
      // A layer that has just loaded is still at rest: bend it like the others.
      const ready = this.loadedLayers();
      if (ready !== this.readyLayers) {
        this.readyLayers = ready;
        this.mover?.partsArrived();
        // Bending a whole layer that has just arrived can take seconds: the sign first.
        // A chosen movement measured its feet on the bones that were there: with the new ones it measures again,
        // the floats too, or a stride opened by a link would keep the lift of a body whose feet had not arrived.
        if (this.mover && (this.stride || !this.mover.atRest())) {
          this.afterSign(() => {
            this.mover?.refresh();
            if (this.stride) {
              this.measureFloats();
              this.poseStride();
            }
          });
        }
      }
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
        move: this.moveView(),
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
        move: this.moveOn ? Object.fromEntries(this.jointDegrees) : undefined,
        stride: this.stride ? { id: this.stride.id, at: this.stride.at } : undefined,
      });
      history.replaceState(null, '', `#${hash}`);
    }, 500);
  }
}
