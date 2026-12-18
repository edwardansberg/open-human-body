// The interface around the 3D view: layer list, search, places, the panel
// for the selection, the toolbar and the status line. It draws state that
// the app hands it and reports what the user asks for; it holds no state of
// the model itself.
import { displayName, type Catalog } from '../model/catalog';
import type { SearchHit } from '../model/search';
import type { Selection } from '../model/types';
import type { LayerState } from '../viewer/body-model';
import type { NavigationMode } from '../viewer/navigation';
import { MARK_COLORS } from '../viewer/body-model';
import { byId, h } from './dom';
import { MovePanel, type MoveView } from './move-panel';

export interface Place {
  id: string;
  name: string;
  about: string;
}

/** What the user can ask for. The app implements these. */
export interface UiActions {
  setLayerVisible(id: string, visible: boolean): void;
  setLayerOpacity(id: string, opacity: number): void;
  setGroupVisible(group: string, visible: boolean): void;
  retryLayer(id: string): void;
  select(selection: Selection | null, focus: boolean): void;
  focusSelection(): void;
  hideSelection(): void;
  isolateSelection(): void;
  showAll(): void;
  setMode(mode: NavigationMode): void;
  setGhost(ghost: boolean): void;
  resetView(): void;
  goToPlace(id: string): void;
  setMoveMode(on: boolean): void;
  setJointAngle(jointId: string, axis: string, degrees: number): void;
  showMovement(jointId: string, axis: string): void;
  showHelps(jointId: string, axis: string): boolean;
  restJoints(): void;
  chooseAnimation(id: string | null): void;
  setStride(percent: number): void;
  playStride(on: boolean): void;
  setStrideSpeed(speed: number): void;
  showStride(from: 'side' | 'front'): void;
  showFrame(): void;
}

/** A snapshot of what the interface shows. */
export interface UiState {
  layers: LayerState[];
  groupVisible: Record<string, boolean>;
  selection: Selection | null;
  mode: NavigationMode;
  ghost: boolean;
  hiddenCount: number;
  isolating: boolean;
  status: string;
  move: MoveView;
}

export class Ui {
  private readonly expanded = new Set<string>();
  private results: SearchHit[] = [];
  private activeResult = -1;
  private lastSelectionKey = 'not drawn yet';
  private lastLayerKey = '';

  private readonly searchInput = byId<HTMLInputElement>('search-input');
  private readonly searchList = byId<HTMLUListElement>('search-results');
  private readonly layerList = byId<HTMLUListElement>('layer-list');
  private readonly info = byId('info');
  private readonly hoverLabel = byId('hover-label');
  private readonly statusText = byId('status-text');
  private readonly flyButton = byId<HTMLButtonElement>('btn-fly');
  private readonly ghostButton = byId<HTMLButtonElement>('btn-ghost');
  private readonly showAllButton = byId<HTMLButtonElement>('btn-show-all');
  private readonly movePanel: MovePanel;

  constructor(
    private readonly catalog: Catalog,
    private readonly actions: UiActions,
    places: readonly Place[],
    version: string,
  ) {
    this.bindToolbar();
    this.bindSearch();
    this.movePanel = new MovePanel(actions, MARK_COLORS);
    const placeList = byId('place-list');
    for (const place of places) {
      placeList.append(
        h('li', {}, h('button', { type: 'button', onclick: () => this.goToPlace(place.id) }, place.name, h('small', {}, place.about))),
      );
    }
    byId('about-version').textContent = version;
    // Every source of the model, with its licence: in the status line in
    // short, in the About dialog in full.
    const sources = Object.values(catalog.index.sources);
    const credit = byId('credit');
    credit.append('Model data: ');
    sources.forEach((source, i) => {
      if (i > 0) credit.append('; ');
      credit.append(h('a', { href: source.url, target: '_blank', rel: 'noopener' }, source.name.split(',')[0]!), ` (${source.licence})`);
    });
    byId('about-data').replaceChildren(
      ...sources.map((source) =>
        h(
          'li',
          {},
          h('a', { href: source.url, target: '_blank', rel: 'noopener' }, `${source.name} ${source.release}`.trim()),
          `. ${source.attribution}. `,
          h('a', { href: source.licenceUrl, target: '_blank', rel: 'noopener' }, `Licence: ${source.licence}`),
          `. ${source.note}`,
        ),
      ),
    );
  }

  // ---- drawing -------------------------------------------------------------

  render(state: UiState): void {
    this.renderLayers(state);
    this.renderInfo(state);
    this.flyButton.setAttribute('aria-pressed', String(state.mode === 'fly'));
    this.ghostButton.setAttribute('aria-pressed', String(state.ghost));
    const hiddenSomething = state.hiddenCount > 0 || state.isolating;
    this.showAllButton.hidden = !hiddenSomething;
    this.showAllButton.textContent = state.isolating
      ? 'Show everything again'
      : `Show ${state.hiddenCount} hidden ${state.hiddenCount === 1 ? 'part' : 'parts'}`;
    this.statusText.textContent = state.status;
    this.movePanel.render(state.move);
  }

  showHover(name: string | null, x = 0, y = 0): void {
    this.hoverLabel.hidden = name === null;
    if (name === null) return;
    this.hoverLabel.textContent = displayName(name);
    this.hoverLabel.style.left = `${x}px`;
    this.hoverLabel.style.top = `${y}px`;
  }

  focusSearch(): void {
    this.searchInput.focus();
    this.searchInput.select();
  }

  private renderLayers(state: UiState): void {
    // Rebuild only when something shown changed, so that a slider that is
    // being dragged is not replaced under the pointer.
    const key = JSON.stringify([
      state.layers.map((l) => [l.status, l.visible, l.error]),
      state.groupVisible,
      [...this.expanded],
    ]);
    if (key === this.lastLayerKey) {
      // Only a download moved on: change the text in place. Replacing the
      // list would swallow a click that is under way on one of its controls.
      for (const layer of state.layers) {
        if (layer.status !== 'loading') continue;
        const note = document.getElementById(`layer-note-${layer.id}`);
        if (note) note.textContent = `loading ${Math.round(layer.progress * 100)} %`;
      }
      return;
    }
    this.lastLayerKey = key;
    const focused = document.activeElement instanceof HTMLElement ? document.activeElement.id : '';
    this.layerList.replaceChildren(...state.layers.map((layer) => this.layerItem(layer, state)));
    if (focused && focused.startsWith('layer-')) document.getElementById(focused)?.focus();
  }

  private layerItem(layer: LayerState, state: UiState): HTMLElement {
    const info = this.catalog.layers.find((l) => l.id === layer.id)!;
    const open = this.expanded.has(layer.id);
    const groups = Object.entries(this.catalog.index.groups).filter(([, g]) => g.layer === layer.id);
    let note: HTMLElement | null = null;
    if (layer.status === 'loading') {
      note = h('span', { class: 'layer-note', id: `layer-note-${layer.id}` }, `loading ${Math.round(layer.progress * 100)} %`);
    } else if (layer.status === 'error') {
      note = h(
        'span',
        { class: 'layer-note error' },
        'did not load ',
        h('button', { type: 'button', onclick: () => this.actions.retryLayer(layer.id) }, 'Try again'),
      );
    } else {
      note = h('span', { class: 'layer-note' }, `${info.parts}`);
    }
    return h(
      'li',
      { class: 'layer' },
      h(
        'div',
        { class: 'layer-head' },
        h(
          'label',
          {},
          h('input', {
            type: 'checkbox',
            id: `layer-check-${layer.id}`,
            checked: layer.visible,
            onchange: (event: Event) => this.actions.setLayerVisible(layer.id, (event.target as HTMLInputElement).checked),
          }),
          info.name,
        ),
        note,
        h(
          'button',
          {
            type: 'button',
            class: 'layer-expand',
            id: `layer-expand-${layer.id}`,
            'aria-expanded': String(open),
            'aria-label': `${open ? 'Hide' : 'Show'} options for ${info.name}`,
            onclick: () => {
              if (open) this.expanded.delete(layer.id);
              else this.expanded.add(layer.id);
              this.lastLayerKey = '';
              this.renderLayers(state);
            },
          },
          open ? '▾' : '▸',
        ),
      ),
      open &&
        h(
          'div',
          { class: 'layer-body' },
          h(
            'label',
            { class: 'opacity-row' },
            'See-through',
            h('input', {
              type: 'range',
              id: `layer-opacity-${layer.id}`,
              min: '0.05',
              max: '1',
              step: '0.05',
              value: String(layer.opacity),
              'aria-label': `Opacity of ${info.name}`,
              oninput: (event: Event) => this.actions.setLayerOpacity(layer.id, Number((event.target as HTMLInputElement).value)),
            }),
            'Solid',
          ),
          groups.length > 1 &&
            h(
              'ul',
              { class: 'group-list' },
              ...groups.map(([id, group]) =>
                h(
                  'li',
                  {},
                  h(
                    'label',
                    {},
                    h('input', {
                      type: 'checkbox',
                      id: `layer-group-${id}`,
                      checked: state.groupVisible[id] ?? true,
                      onchange: (event: Event) => this.actions.setGroupVisible(id, (event.target as HTMLInputElement).checked),
                    }),
                    h('span', { class: 'swatch', style: `background:${group.color}` }),
                    group.name,
                  ),
                ),
              ),
            ),
        ),
    );
  }

  private renderInfo(state: UiState): void {
    const selection = state.selection;
    const key = selection ? `${selection.type}:${selection.index}` : '';
    if (key === this.lastSelectionKey) return;
    this.lastSelectionKey = key;
    // A selection made or cleared elsewhere leaves no old query in the field, unless the field is in use.
    if (document.activeElement !== this.searchInput) this.searchInput.value = '';
    if (!selection) {
      this.info.replaceChildren(
        h('h2', {}, 'Selection'),
        h('p', { class: 'info-empty' }, 'Nothing is selected. Click a part in the view, or search for one by name.'),
      );
      return;
    }
    const { catalog, actions } = this;
    const partIndices = catalog.partsOf(selection);
    const bounds = catalog.boundsOf(partIndices);
    const size = bounds.max.map((v, k) => Math.round((v - bounds.min[k]!) * 1000));
    const facts: [string, string][] = [];
    if (selection.type === 'part') {
      const part = catalog.parts[selection.index]!;
      const group = catalog.index.groups[part.group]!;
      facts.push(['Layer', catalog.layers.find((l) => l.id === part.layer)!.name]);
      facts.push(['Group', group.name]);
      if (part.kind) facts.push(['Kind', displayName(part.kind)]);
      if (part.side) facts.push(['Side', displayName(part.side)]);
    } else {
      facts.push(['Parts', String(partIndices.length)]);
      facts.push(['Layers', catalog.layersOf(selection).map((id) => catalog.layers.find((l) => l.id === id)!.name).join(', ')]);
    }
    facts.push(['Size', `${size[0]} × ${size[1]} × ${size[2]} mm`]);
    const sourceIds = [...new Set(partIndices.map((i) => catalog.parts[i]!.source))];
    facts.push([
      sourceIds.length === 1 ? 'Source' : 'Sources',
      sourceIds
        .map((id) => {
          const source = catalog.index.sources[id]!;
          return `${`${source.name} ${source.release}`.trim()} (${source.licence})`;
        })
        .join('; '),
    ]);
    facts.push(['Id', catalog.idOf(selection)]);
    const schematicCount = partIndices.filter((i) => catalog.parts[i]!.schematic).length;
    const schematicNote =
      schematicCount === 0
        ? null
        : h(
            'p',
            { class: 'note schematic' },
            h('strong', {}, 'Schematic. '),
            schematicCount === partIndices.length
              ? 'Drawn by hand from textbook anatomy: a typical shape and place, not measured from a body.'
              : `${schematicCount} of these parts are drawn by hand from textbook anatomy, not measured from a body.`,
          );

    const members =
      selection.type === 'set'
        ? h(
            'ul',
            { class: 'member-list', 'aria-label': 'Parts of this set' },
            ...partIndices.slice(0, 200).map((index) =>
              h(
                'li',
                {},
                h(
                  'button',
                  { type: 'button', onclick: () => actions.select({ type: 'part', index }, true) },
                  displayName(catalog.parts[index]!.name),
                ),
              ),
            ),
          )
        : null;

    const children: (HTMLElement | null | false)[] = [
      h('h2', {}, selection.type === 'part' ? 'Selected part' : 'Selected set'),
      h('h3', { class: 'info-name' }, displayName(catalog.nameOf(selection))),
      h('dl', { class: 'facts' }, ...facts.flatMap(([term, value]) => [h('dt', {}, term), h('dd', {}, value)])),
      schematicNote,
      h(
        'div',
        { class: 'actions' },
        h('button', { type: 'button', onclick: () => actions.focusSelection() }, 'Go to'),
        h('button', { type: 'button', onclick: () => actions.isolateSelection() }, 'Show only this'),
        h('button', { type: 'button', onclick: () => actions.hideSelection() }, 'Hide'),
        h('button', { type: 'button', onclick: () => actions.select(null, false) }, 'Clear'),
      ),
      members && h('h2', {}, 'Parts'),
      members,
      partIndices.length > 200 && h('p', { class: 'note' }, `The first 200 of ${partIndices.length} parts are listed.`),
    ];
    this.info.replaceChildren(...children.filter((child): child is HTMLElement => child instanceof HTMLElement));
  }

  // ---- toolbar -------------------------------------------------------------

  private bindToolbar(): void {
    const { actions } = this;
    byId('btn-reset').addEventListener('click', () => actions.resetView());
    this.flyButton.addEventListener('click', () =>
      actions.setMode(this.flyButton.getAttribute('aria-pressed') === 'true' ? 'orbit' : 'fly'),
    );
    this.ghostButton.addEventListener('click', () => actions.setGhost(this.ghostButton.getAttribute('aria-pressed') !== 'true'));
    this.showAllButton.addEventListener('click', () => actions.showAll());
    byId('btn-help').addEventListener('click', () => openAtTop(byId<HTMLDialogElement>('help-dialog')));
    byId('btn-about').addEventListener('click', () => openAtTop(byId<HTMLDialogElement>('about-dialog')));
    for (const id of ['help-dialog', 'about-dialog']) closesOnShade(byId<HTMLDialogElement>(id));
    const panels = byId('btn-panels');
    panels.addEventListener('click', () => {
      const open = byId('app').classList.toggle('panels-open');
      panels.setAttribute('aria-pressed', String(open));
    });
  }

  /** A place is chosen. On a narrow window the drawer that holds the places closes, so that the place is seen. */
  private goToPlace(id: string): void {
    this.actions.goToPlace(id);
    const app = byId('app');
    if (app.classList.contains('panels-open') && window.matchMedia('(max-width: 900px)').matches) {
      app.classList.remove('panels-open');
      byId('btn-panels').setAttribute('aria-pressed', 'false');
    }
  }

  // ---- search --------------------------------------------------------------

  private bindSearch(): void {
    const input = this.searchInput;
    input.addEventListener('input', () => this.updateResults());
    input.addEventListener('focus', () => this.updateResults());
    // Leaving the field, also with Tab, closes the list. A press on the list
    // must not take the focus away before its click arrives.
    input.addEventListener('blur', () => this.closeResults());
    this.searchList.addEventListener('mousedown', (event) => event.preventDefault());
    input.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        if (this.results.length === 0) this.updateResults();
        const count = this.results.length;
        if (count === 0) return;
        // From "none active", down goes to the first and up to the last.
        if (event.key === 'ArrowDown') this.activeResult = (this.activeResult + 1) % count;
        else this.activeResult = (this.activeResult <= 0 ? count : this.activeResult) - 1;
        this.markActiveResult();
      } else if (event.key === 'Enter') {
        const hit = this.results[Math.max(0, this.activeResult)];
        if (hit) this.choose(hit);
      } else if (event.key === 'Escape') {
        this.closeResults();
      }
    });
    document.addEventListener('pointerdown', (event) => {
      if (!(event.target as HTMLElement).closest('.search')) this.closeResults();
    });
  }

  private updateResults(): void {
    const text = this.searchInput.value.trim();
    if (text.length === 0) {
      this.closeResults();
      return;
    }
    this.results = this.catalog.search(text, 40);
    this.activeResult = -1;
    const items = this.results.map((hit, i) => {
      const selection: Selection = { type: hit.type, index: hit.index };
      const partIndices = this.catalog.partsOf(selection);
      const group = this.catalog.index.groups[this.catalog.parts[partIndices[0]!]!.group]!;
      const schematic = partIndices.every((i) => this.catalog.parts[i]!.schematic) ? ', schematic' : '';
      const note =
        (hit.type === 'set' ? `${partIndices.length} parts` : this.catalog.layers.find((l) => l.id === group.layer)!.name) + schematic;
      return h(
        'li',
        {
          role: 'option',
          id: `search-result-${i}`,
          'aria-selected': 'false',
          onclick: () => this.choose(hit),
        },
        h('span', { class: 'swatch', style: `background:${group.color}` }),
        // Found under another name: say which, and what it is in this model.
        h(
          'span',
          { class: 'hit-name' },
          hit.alias
            ? `${displayName(hit.alias.name)}: ${hit.alias.inside ? 'part of' : 'here called'} ${this.catalog.nameOf(selection)}`
            : displayName(this.catalog.nameOf(selection)),
        ),
        h('span', { class: 'hit-note' }, note),
      );
    });
    // What the model does not have: said so, with the reason, after what it has.
    const missing = this.catalog.notDrawn(text, items.length > 0).map((n) =>
      h('li', { class: 'empty not-drawn', role: 'option', 'aria-disabled': 'true' }, h('span', { class: 'hit-name' }, `${displayName(n.name)}: not in this model`), h('span', { class: 'hit-reason' }, `${n.reason.charAt(0).toUpperCase()}${n.reason.slice(1)}.`)),
    );
    this.searchList.replaceChildren(
      ...items,
      ...missing,
      ...(items.length + missing.length > 0 ? [] : [h('li', { class: 'empty', role: 'option', 'aria-disabled': 'true' }, `No part is called “${text}”.`)]),
    );
    this.searchList.hidden = false;
    this.searchInput.setAttribute('aria-expanded', 'true');
  }

  private markActiveResult(): void {
    [...this.searchList.children].forEach((item, i) => {
      item.setAttribute('aria-selected', String(i === this.activeResult));
      if (i === this.activeResult) item.scrollIntoView({ block: 'nearest' });
    });
    if (this.activeResult >= 0) this.searchInput.setAttribute('aria-activedescendant', `search-result-${this.activeResult}`);
  }

  private choose(hit: SearchHit): void {
    this.closeResults();
    // The query has done its work; an old one left in the field would read as the name of what is shown next.
    this.searchInput.value = '';
    // Hand the keyboard to the view, so that the camera keys work at once.
    byId('view').focus({ preventScroll: true });
    this.actions.select({ type: hit.type, index: hit.index }, true);
  }

  private closeResults(): void {
    this.results = [];
    this.activeResult = -1;
    this.searchList.hidden = true;
    this.searchInput.setAttribute('aria-expanded', 'false');
    this.searchInput.removeAttribute('aria-activedescendant');
  }
}

/** Opens a dialog with its beginning in view: its heading takes the focus, not a button at its end. */
function openAtTop(dialog: HTMLDialogElement): void {
  dialog.showModal();
  dialog.scrollTop = 0;
}

/** A click on the shade around a dialog closes it: a phone has no Escape key. The shade's click is the dialog's own. */
function closesOnShade(dialog: HTMLDialogElement): void {
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    const inside = event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
    if (!inside) dialog.close();
  });
}
