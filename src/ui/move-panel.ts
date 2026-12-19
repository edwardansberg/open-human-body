// The Move mode in the interface: the switch's panel with one slider for each
// pair of movements, the list of the parts that are marked, and the legend
// that stays on screen. It draws what the app hands it and holds no state of
// the model.
import { HOW_WORDS, type AnimationMuscle } from '../content/animations';
import type { Mark } from '../content/movements';
import { displayName } from '../model/catalog';
import type { Selection } from '../model/types';
import { byId, h } from './dom';

/** The kinds of marked parts, as the legend and the list name them. A sign as well as a colour tells them apart. */
/** Shown while the page is held: before a joint's first turn, and when a layer arrives in a body that is bent. */
export const WORKING = 'Working: the points of the body are sorted to their joints. The first move of a joint takes a few seconds; the page answers again when it is done.';

export const MARK_LABELS: Record<Mark, { sign: string; label: string; meaning: string }> = {
  works: { sign: '▲', label: 'Works', meaning: 'a muscle that makes this movement: it shortens and pulls' },
  helps: { sign: '△', label: 'Helps', meaning: 'a muscle that the textbook names as a helper in this movement' },
  'gives way': { sign: '▽', label: 'Gives way', meaning: 'a muscle that makes the opposite movement: it is lengthened' },
  tight: { sign: '●', label: 'Ligament tight', meaning: 'a ligament that is stretched at the end of this movement' },
  tightens: { sign: '●', label: 'Ligament tightening', meaning: 'a ligament that this movement stretches; it is tight at the end' },
  slack: { sign: '○', label: 'Ligament slack', meaning: 'a ligament that is loose at the end of this movement' },
  slackens: { sign: '○', label: 'Ligament slackening', meaning: 'a ligament that this movement loosens; it is slack at the end' },
  differs: { sign: '◆', label: '1918 and today differ', meaning: 'the textbook of 1918 says one thing, textbooks of today another' },
  'takes up': { sign: '◄', label: 'Takes up or stores', meaning: 'the text has this part take something up or store it here' },
  'gives out': { sign: '►', label: 'Gives out', meaning: 'the text has this part give something out here' },
};

/** The mark of a process's row in the list: a text of today that differs comes before a mark of the process's own. */
const markOfRow = (row: { today?: unknown; mark?: ProcessMarkName }): ProcessMarkName => (row.today ? 'differs' : (row.mark ?? 'works'));

/** Move's one line at its top: the three ways in. */
export const MOVE_LEAD = 'Choose a joint, drag a limb in the view, or play a movement.';

/** How Move works, in full: folded under the line above. */
export const HOW_MOVE_WORKS = 'Choose a joint and move a slider, or drag an arm, a leg, the fingers, the thumb, the toes, the head or the lower jaw in the view. "Show" beside a slider brings its joint near and turns the view to where the movement is seen; the button stands out where a movement of the slider could not be seen from where you look. Nothing else moves the view. Drag beside the body to turn the view, as before; fly mode works too.';

/** Said under the sliders while a "Show" is ringed: what the ring means, also where no tooltip opens. */
export const RING_NOTE = 'A ringed "Show": that movement is hard to see from where you look. Show turns the view to it.';

/** The names of the folds that are not a process's own. */
export const FOLD_TITLES = { help: 'How Move works', measured: 'Where this joint turns', roles: 'Where the roles and ranges come from' } as const;

const SHOW_TITLE = 'Bring this joint near and turn the view to the front or to the side, where this movement is seen.';

export interface MoveSlider {
  jointId: string;
  jointName: string;
  axis: string;
  /** The pair's two movements by their terms: "Flexion and extension". */
  title: string;
  /** Plain names of the two movements: "Straighten the elbow", "Bend the elbow". */
  back: string;
  forth: string;
  /** Degrees: `min` is the end of the back movement, a negative number or zero. */
  min: number;
  max: number;
  value: number;
  /** How the joint's point and axes were found on this model. */
  measured: string;
  /** For a pair that the joint makes only while it stands so, the turn of the bent knee: the condition, and how far the slider goes now. */
  note?: string;
}

export interface MoveRow {
  name: string;
  mark: Mark;
  /** "main" or "assists", for a muscle that works. */
  share?: string;
  does: string;
  source: string;
  today?: string;
  /** Longer or shorter than at rest in this drawing: 0.1 is ten per cent longer. Null if not measured. */
  change: number | null;
  /** Getting longer (positive) or shorter (negative) with the last step of the joint; null if not measured. */
  trend: number | null;
  parts: number[];
  /** For a row that the textbook gives a condition: the condition, and whether it is met as the body stands. */
  condition?: string;
  /** The condition is not met: the part is not marked in the view. */
  unmet?: boolean;
  /** For a row of a joint that is held while another moves: the movement whose mark the view shows on this part, if not its own. */
  drawnFor?: string;
}

/** The marks that a process's row can carry. */
export type ProcessMarkName = 'works' | 'takes up' | 'gives out' | 'differs';

/** One row of muscles that work at this place of a stride: of a leg, an arm or the trunk. */
export interface StrideRow {
  name: string;
  does: string;
  how?: AnimationMuscle['how'];
  note?: string;
  source: string;
  parts: number[];
  /** A process's row that the file names in words alone: its parts are not marked in the view. */
  unmarked?: boolean;
  /** A process's row: the mark that it carries. Left out, a part at work. */
  mark?: ProcessMarkName;
  /** A process's row where the text of today does not say what the row's text says: what it says, and where. */
  today?: { says: string; source: string };
}

/** The predefined movement or the process that is chosen, as the panel draws it. */
export interface StrideView {
  id: string;
  name: string;
  about: string;
  /** Per cent of the stride of the right leg. */
  at: number;
  playing: boolean;
  /** 1 is the speed of life. */
  speed: number;
  /** Seconds that one stride takes at the speed of life. */
  seconds: number;
  /** While it plays: poses drawn a second on this machine; null when paused or not yet known. */
  rate: number | null;
  /** What one round is called: "stride" for a movement; for a process the word of its file, "breath". */
  word: string;
  /** A process: the named part of the round that the body is in, and the rows that hold there. Null for a movement, which has `legs`. */
  body: { phase: string; rows: StrideRow[] } | null;
  /** A process: the marks that its file uses, for the legend. Empty for a movement. */
  marks: ProcessMarkName[];
  /** A process: the colours of its own, for the legend, each as the page draws it. Empty for a movement. */
  colours: { name: string; colour: string }[];
  /** A process: the parts that its text names, by the names of its file; and why some of them are drawn see-through. Empty for a movement. */
  takesPart: { name: string; parts: number[]; seeThrough: string | null; source: string }[];
  /** A process: whether its file moves any part. False where the parts are only marked in their turn. */
  moves: boolean;
  /** A process: one line for each change of its file, what the drawing does, with its origin, and the file's other lines on how it is drawn. Empty for a movement. */
  drawn: { says: string; source: string }[];
  /** A process: what its button "Go to …" frames, "the chest". Null for a movement. */
  frame: string | null;
  /** A process whose played time is not life's: life's time in words. Null otherwise. */
  life: string | null;
  /** Whether the movement has times in which no foot is on the ground. */
  floats: boolean;
  /** The right leg first: the named part of the stride it is in, and the rows that work there. */
  legs: { side: string; phase: string; rows: StrideRow[] }[];
  /** After the legs, for a movement whose file has rows of them: "Right arm", "Left arm", "Trunk", "Trunk, right side", "Trunk, left side", each with the rows that work now. Empty for a process. */
  groups: { heading: string; rows: StrideRow[] }[];
  /** For a movement that leaves the ground: which foot is on the ground now, in words; null for one that never does. */
  ground: string | null;
  /** One line for each track that goes further than the model's joint does; empty for a movement that stays within the joints' limits. */
  beyond: string[];
  notShown: string[];
  sources: string[];
}

const SPEEDS: [number, string][] = [
  [1, 'As in life'],
  [0.5, 'Half speed'],
  [0.25, 'A quarter'],
];

export interface MoveView {
  on: boolean;
  status: 'off' | 'loading' | 'ready' | 'error';
  /** The app is sorting the points of the body to a joint, or bending a layer that has just arrived: the page is held until it is done. */
  working: boolean;
  error: string;
  sliders: MoveSlider[];
  /** The joint that was moved last, by slider or by a drag in the view; null at rest. */
  movedJoint: string | null;
  /** The movement that is being made, with its marked parts; null at rest. */
  active: { name: string; term: string; rows: MoveRow[]; notMarked: string[]; rolesSource: string; rangeSource: string } | null;
  /** The other joints that are away from rest, the one turned last first: each with the movement that leads to its pose and its marked parts. */
  also: { name: string; term: string; rows: MoveRow[] }[];
  /** Joints the mode does not have yet. */
  notYet: { planned: string[]; later: string[] };
  /** The predefined movements that can be chosen. */
  animations: { id: string; name: string }[];
  /** The processes that can be chosen. */
  processes: { id: string; name: string }[];
  /** The one that is chosen; null while the joints are moved by hand. */
  stride: StrideView | null;
}

export interface MoveActions {
  setMoveMode(on: boolean): void;
  /** A slider was moved by hand: turns the joint. The view stays as it is. */
  setJointAngle(jointId: string, axis: string, degrees: number): void;
  /** Turns the view to where a movement of a joint is seen. */
  showMovement(jointId: string, axis: string): void;
  /** Whether a movement of this slider could not be seen as the view stands, and would be seen after "Show". */
  showHelps(jointId: string, axis: string): boolean;
  restJoints(): void;
  select(selection: Selection | null, focus: boolean): void;
  /** Chooses a predefined movement, or leaves it with null. */
  chooseAnimation(id: string | null): void;
  /** The slider over the stride was moved by hand: per cent. */
  setStride(percent: number): void;
  playStride(on: boolean): void;
  setStrideSpeed(speed: number): void;
  /** Turns the view to the whole body from its side or from the front. */
  showStride(from: 'side' | 'front'): void;
  /** Turns the view to what the chosen process names as its frame. */
  showFrame(): void;
}

export class MovePanel {
  private readonly button = byId<HTMLButtonElement>('btn-move');
  private readonly section = byId('move-section');
  private readonly statusLine = byId('move-status');
  private readonly sliderList = byId('move-sliders');
  private readonly jointSelect = byId<HTMLSelectElement>('move-joint');
  private readonly jointLabel = byId('move-joint-label');
  private readonly strideBox = byId('move-stride');
  private strideKey = 'not drawn yet';
  private strideRowsKey = '';
  private strideParts: { play: HTMLButtonElement; input: HTMLInputElement; output: HTMLElement; rate: HTMLElement; speed: HTMLSelectElement; legs: HTMLElement[]; ground: HTMLElement | null } | null = null;
  /** Whether the Move section was shown at the last drawing: when it comes up, the panel is scrolled to it. */
  private shown = false;
  /** The joint whose sliders are shown. */
  private chosen = '';
  /** The joint that was moved last and where it stood, as the app said it: a drag in the view brings its sliders up. */
  private movedKey = '';
  private jointsKey = '';
  private readonly restButton = byId<HTMLButtonElement>('btn-rest');
  private readonly activeBox = byId('move-active');
  private readonly announce = byId('move-announce');
  private readonly notYet = byId('move-not-yet');
  private readonly legend = byId('move-legend');
  private slidersKey = '';
  private activeKey = 'not drawn yet';
  private readonly inputs = new Map<string, { input: HTMLInputElement; value: HTMLElement; note: HTMLElement; show: HTMLElement; tick: HTMLElement }>();
  /** Move's short line and the fold under it; they stand aside while a movement or a process is chosen. */
  private lead!: HTMLElement;
  private help!: HTMLElement;
  /** The line under the sliders that says what a ringed "Show" means; shown while one is ringed. */
  private ringNote!: HTMLElement;
  /** Where the focus goes when the chooser is drawn anew: "play" after a movement is chosen, a movement's id after it is left. */
  private focusNext: string | null = null;

  constructor(
    private readonly actions: MoveActions,
    private readonly colors: Record<Mark, { color: string }>,
  ) {
    this.button.addEventListener('click', () => actions.setMoveMode(this.button.getAttribute('aria-pressed') !== 'true'));
    this.restButton.addEventListener('click', () => actions.restJoints());
    this.jointSelect.addEventListener('change', () => {
      this.chosen = this.jointSelect.value;
      this.slidersKey = '';
      this.renderSliders(this.lastSliders);
    });
    this.renderLegend(null);
    this.lead = h('p', { class: 'move-lead' }, MOVE_LEAD);
    this.help = this.fold(`move|${FOLD_TITLES.help}`, FOLD_TITLES.help, [h('p', {}, HOW_MOVE_WORKS)], 'move-help');
    this.statusLine.after(this.lead, this.help);
    this.ringNote = h('p', { class: 'move-ring-note', hidden: true }, RING_NOTE);
    this.sliderList.after(this.ringNote);
  }

  /** A fold whose line names what it holds. One that was opened stays open when its part is drawn anew: it is kept by its key. */
  private fold(key: string, title: Node | string, content: (Node | string)[], kind = ''): HTMLDetailsElement {
    const details = h('details', { class: `move-fold${kind ? ` ${kind}` : ''}`, open: this.unfolded.has(key) }, h('summary', { 'data-fold': key }, title), ...content);
    details.addEventListener('toggle', () => (details.open ? this.unfolded.add(key) : this.unfolded.delete(key)));
    return details;
  }

  /** Whether the focus is lost to the page or still in the chooser's box: only then is it moved for the user. */
  private focusIsFree(): boolean {
    const focused = document.activeElement;
    return !focused || focused === document.body || this.strideBox.contains(focused);
  }

  /** Puts a part's new children in its box. A fold's line that held the focus hands it to the same fold, drawn anew. */
  private redraw(box: HTMLElement, ...children: (Node | string)[]): void {
    const focused = document.activeElement;
    const key = focused instanceof HTMLElement && box.contains(focused) ? focused.dataset.fold : undefined;
    box.replaceChildren(...children);
    if (key) [...box.querySelectorAll<HTMLElement>('summary[data-fold]')].find((line) => line.dataset.fold === key)?.focus({ preventScroll: true });
  }

  private legendKey = 'not drawn yet';
  /** The folds that have been opened, by their key: a process's id or "move", and the fold's title. */
  private readonly unfolded = new Set<string>();
  /** A process's rows, drawn anew when a row begins or ends, and its folds, built once for the process: a fold that is clicked or holds the focus is not replaced while the round plays. */
  private roundRows: HTMLElement | null = null;
  /** A movement's rows, drawn anew when a muscle begins or ends its work; its "About …" stands before them and is built once. */
  private strideRowsBox: HTMLElement | null = null;
  private strideRowsFor = '';
  /** A joint's rows, drawn anew at every step; the fold of where the roles come from stands after them and is built when its words change. */
  private activeRows: HTMLElement | null = null;
  private rolesText = '';
  private roundFolds: HTMLElement | null = null;
  private roundFoldsFor = '';

  /**
   * The legend in the view: the marks of a moved joint, or, while a process is chosen, only the marks that its file
   * uses. A process has no helpers, no ligaments and nothing that gives way.
   */
  private renderLegend(process: { word: string; marks: ProcessMarkName[]; colours: { name: string; colour: string }[]; moves: boolean } | null): void {
    const key = process ? `${process.word}|${process.marks.join(',')}|${process.colours.map((c) => `${c.name}=${c.colour}`).join(',')}|${process.moves}` : '';
    if (key === this.legendKey) return;
    this.legendKey = key;
    const entries: [Mark, string, string][] = process
      ? process.marks.map((mark): [Mark, string, string] =>
          mark === 'works' ? ['works', `Works in this part of the ${process.word}`, 'works'] : [mark, MARK_LABELS[mark].label, mark === 'differs' ? MARK_LABELS[mark].label : MARK_LABELS[mark].label.toLowerCase()],
        )
      : [
          ['works', 'Works: makes the movement', 'works'],
          ['helps', 'Helps: named as a helper', 'helps'],
          ['gives way', 'Gives way: is lengthened', 'gives way'],
          ['tight', 'Ligament tightens; tight at the end', 'ligament tight'],
          ['slack', 'Ligament slackens; slack at the end', 'ligament slack'],
          ['differs', '1918 and today differ', '1918 and today differ'],
        ];
    this.legend.replaceChildren(
      h('strong', {}, process ? `In one ${process.word}` : 'While you move a joint'),
      h(
        'ul',
        {},
        // A process's own colours first: a filled square in the colour, and the name that its file gives it.
        ...(process?.colours ?? []).map((entry) =>
          h('li', { title: 'a colour of this process: see "How it is drawn"' }, h('span', { class: 'mark-sign', style: `color:${entry.colour}` }, '■'), h('span', {}, ` ${entry.name}`)),
        ),
        ...entries.map(([mark, text, short]) =>
          // The short words are for a narrow window, where the legend is one strip.
          h(
            'li',
            { title: mark === 'works' && process ? 'the text names this part as at work here' : MARK_LABELS[mark].meaning },
            h('span', { class: 'mark-sign', style: `color:${this.colors[mark].color}` }, MARK_LABELS[mark].sign),
            h('span', { class: 'legend-long' }, ` ${text}`),
            h('span', { class: 'legend-short' }, ` ${short}`),
          ),
        ),
      ),
      h(
        'small',
        {},
        !process
          ? 'Roles: from a textbook. The bending is a drawing, not a simulation.'
          : process.moves
            ? 'Which part works when: from a text. How the parts move is a drawing, not a simulation.'
            : 'Which part works, and in which order: from a text. Nothing moves; where a row begins and ends is said with its source.',
      ),
    );
  }

  render(view: MoveView): void {
    this.button.setAttribute('aria-pressed', String(view.on));
    this.section.hidden = !view.on;
    // A process whose file marks nothing and colours nothing has no legend: an empty box would lie over the view.
    this.legend.hidden = !view.on || (view.stride?.body !== undefined && view.stride.body !== null && view.stride.marks.length === 0 && view.stride.colours.length === 0);
    document.body.classList.toggle('working', view.working);
    // On a narrow window the chooser and the sliders stand under the view while the mode is on (styles.css).
    byId('app').classList.toggle('move-on', view.on);
    // The section stands first in its panel; a panel scrolled down to the places would hide it, so it is brought up.
    // After the class above: on a narrow window the panel is shown only by it, and a hidden panel keeps its scroll.
    if (view.on && !this.shown) {
      const panel = this.section.parentElement;
      if (panel) panel.scrollTop = 0;
    }
    this.shown = view.on;
    if (!view.on) return;
    this.statusLine.classList.toggle('move-working', view.working);
    // The live line stays in the page and is empty while all is ready, so that a screen reader hears "Working" when it comes.
    const status = view.working ? WORKING : view.status === 'loading' ? 'Loading the joints …' : view.status === 'error' ? `The joints could not be loaded. ${view.error}` : '';
    if (this.statusLine.textContent !== status) this.statusLine.textContent = status;
    // The short line and how Move works are about the joints: they stand aside while a movement or a process is chosen.
    this.lead.hidden = view.status !== 'ready' || view.stride !== null;
    this.help.hidden = this.lead.hidden;
    // The chooser follows the joint that moves, also when it is moved in the view; it stays where the user put it while nothing moves.
    const movedKey = view.movedJoint ? `${view.movedJoint}:${view.sliders.filter((s) => s.jointId === view.movedJoint).map((s) => s.value).join(',')}` : '';
    if (movedKey !== this.movedKey) {
      this.movedKey = movedKey;
      if (view.movedJoint && view.movedJoint !== this.chosen) {
        this.chosen = view.movedJoint;
        this.jointSelect.value = this.chosen;
        this.slidersKey = '';
      }
    }
    this.renderLegend(view.stride?.body ? { word: view.stride.word, marks: view.stride.marks, colours: view.stride.colours, moves: view.stride.moves } : null);
    this.renderStride(view);
    // While a predefined movement is chosen its stride sets the joints: their chooser and sliders give way to it.
    const chosen = view.stride !== null;
    this.jointLabel.hidden = chosen;
    this.sliderList.hidden = chosen;
    this.renderSliders(view.sliders);
    if (chosen) this.jointSelect.hidden = true;
    this.restButton.hidden = view.status !== 'ready' || chosen;
    // At rest the button cannot be pressed; a focus that stood on it goes on to the joint's chooser, not to the page.
    const restFocused = document.activeElement === this.restButton;
    this.restButton.disabled = view.sliders.every((s) => s.value === 0);
    if (restFocused && (this.restButton.disabled || this.restButton.hidden)) this.jointSelect.focus();
    if (view.stride) this.renderStrideRows(view.stride);
    else {
      this.strideRowsKey = '';
      this.renderActive(view.active, view.also);
    }
    this.notYet.textContent =
      view.status === 'ready'
        ? `${view.notYet.planned.length > 0 ? `Not built yet: ${view.notYet.planned.join(', ')}. ` : ''}Cannot be moved here: ${view.notYet.later.join(', ')}.`
        : '';
  }

  private lastSliders: MoveSlider[] = [];
  private measuredText: string | undefined;

  /** The predefined movements: a button for each while none is chosen; the controls of the chosen one. */
  private renderStride(view: MoveView): void {
    const stride = view.stride;
    const key = view.status !== 'ready' ? '' : stride ? `chosen ${stride.id}` : `list ${[...view.animations, ...view.processes].map((a) => a.id).join(',')}`;
    if (key !== this.strideKey) {
      this.strideKey = key;
      this.strideParts = null;
      if (key === '') this.strideBox.replaceChildren();
      else if (!stride) {
        // Each kind under its own small heading, which names the group for a screen reader; the buttons in two even columns.
        const group = (id: string, label: string, buttons: HTMLElement[]) =>
          h('div', { class: 'stride-choose', role: 'group', 'aria-labelledby': id }, h('h3', { class: 'stride-label', id }, label), h('div', { class: 'stride-options' }, ...buttons));
        const choose = (id: string) => () => {
          // The chooser gives its place to the movement's controls: the focus goes on to its "Play".
          this.focusNext = 'play';
          this.actions.chooseAnimation(id);
        };
        this.strideBox.replaceChildren(
          group('move-movements-label', 'Movements', view.animations.map((a) => h('button', { type: 'button', 'data-id': a.id, title: `Play ${a.name.toLowerCase()} on the body and see which muscles work when`, onclick: choose(a.id) }, a.name))),
          // The second group, while there is a process to choose.
          ...(view.processes.length > 0
            ? [group('move-processes-label', 'Processes', view.processes.map((p) => h('button', { type: 'button', 'data-id': p.id, title: `Play ${p.name.toLowerCase()} on the body and see which parts take part`, onclick: choose(p.id) }, p.name)))]
            : []),
        );
        // After "Leave" the focus comes back to the button of the movement that was left, unless it has gone elsewhere.
        if (this.focusNext !== null && this.focusNext !== 'play' && this.focusIsFree()) [...this.strideBox.querySelectorAll<HTMLElement>('button[data-id]')].find((b) => b.dataset.id === this.focusNext)?.focus();
        this.focusNext = null;
      } else {
        const play = h('button', { type: 'button', class: 'stride-play', onclick: () => this.actions.playStride(play.getAttribute('aria-pressed') !== 'true') }, 'Play') as HTMLButtonElement;
        // A round that is not played in life's time does not call its first speed "As in life".
        const speed = h('select', { 'aria-label': 'Speed', title: 'Speed of the play' }, ...SPEEDS.map(([value, label]) => h('option', { value: String(value) }, stride.life !== null && value === 1 ? 'As played' : label))) as HTMLSelectElement;
        speed.addEventListener('change', () => this.actions.setStrideSpeed(Number(speed.value)));
        const output = h('output', { for: 'move-stride-at' }, '');
        const input = h('input', { id: 'move-stride-at', type: 'range', min: '0', max: '100', step: '0.5', value: '0' }) as HTMLInputElement;
        input.addEventListener('input', () => this.actions.setStride(Number(input.value)));
        // One line for each leg of a movement; one line for the body in a process.
        const legs = (stride.body ? [stride.body] : stride.legs).map(() => h('p', { class: 'stride-leg' }));
        const word = stride.word;
        const rate = h('span', { class: 'stride-rate', title: `How many poses of the ${word} this machine draws in a second. The ${word} takes its true time on any machine; a slow one shows fewer poses of it.` }, '');
        // Said in words as well: on a small window the gap between the feet and the floor is three pixels at the most.
        const ground = stride.ground === null ? null : h('p', { class: 'stride-leg stride-ground', title: 'Which foot is on the ground at this place of the stride' });
        this.strideParts = { play, input, output, rate, speed, legs, ground };
        // The name, "Play" and the speed on one line; the slider; one line of buttons. A process's "Go to …" names
        // where it is seen by its own words: the view does not move by itself.
        this.strideBox.replaceChildren(
          h('div', { class: 'stride-head' }, h('strong', {}, stride.name), play, speed),
          h('div', { class: 'stride-at' }, h('label', { for: 'move-stride-at' }, `${word.charAt(0).toUpperCase()}${word.slice(1)} `, output), rate),
          input,
          // The buttons stand above the lines of the phases, whose length changes as the stride plays: below them, a
          // button moved under the finger (goal 14's reader).
          h(
            'div',
            { class: 'stride-buttons' },
            ...(stride.frame !== null
              ? [h('button', { type: 'button', title: `Turn the view to ${stride.frame}, from the front`, onclick: () => this.actions.showFrame() }, `Go to ${stride.frame}`)]
              : [
                  h('button', { type: 'button', title: 'Turn the view to the whole body from its right side', onclick: () => this.actions.showStride('side') }, 'From the side'),
                  h('button', { type: 'button', title: 'Turn the view to the whole body from the front', onclick: () => this.actions.showStride('front') }, 'From the front'),
                ]),
            h(
              'button',
              {
                type: 'button',
                title: 'Put the body back to rest and move the joints by hand again',
                onclick: () => {
                  this.focusNext = stride.id;
                  this.actions.chooseAnimation(null);
                },
              },
              'Leave',
            ),
          ),
          ...legs,
          ...(ground ? [ground] : []),
        );
        if (this.focusNext === 'play' && this.focusIsFree()) play.focus();
        this.focusNext = null;
      }
    }
    const parts = this.strideParts;
    if (!stride || !parts) return;
    parts.play.setAttribute('aria-pressed', String(stride.playing));
    const playText = stride.playing ? 'Pause' : 'Play';
    if (parts.play.textContent !== playText) parts.play.textContent = playText;
    if (Number(parts.speed.value) !== stride.speed) parts.speed.value = String(stride.speed);
    const at = Math.round(stride.at * 2) / 2;
    // The slider is not set while a hand holds it at this value: a set value would take it out of the hand.
    if (Number(parts.input.value) !== at) parts.input.value = String(at);
    const percent = `${Math.round(stride.at)} %`;
    if (parts.output.textContent !== percent) parts.output.textContent = percent;
    const rate = stride.rate === null ? '' : `${stride.rate} ${stride.rate === 1 ? 'pose' : 'poses'} a second`;
    if (parts.rate.textContent !== rate) parts.rate.textContent = rate;
    if (stride.body) {
      // A process: one line, the named part of the round and its plain words.
      const [term, ...rest] = stride.body.phase.split(': ');
      parts.input.setAttribute('aria-valuetext', `${Math.round(stride.at)} per cent of the ${stride.word}; ${(term ?? '').toLowerCase()}`);
      const line = parts.legs[0]!;
      if (line.dataset.text !== stride.body.phase) {
        line.dataset.text = stride.body.phase;
        line.title = stride.body.phase;
        line.replaceChildren(h('strong', {}, term ?? ''), h('span', { class: 'stride-plain' }, rest.length > 0 ? `: ${rest.join(': ')}` : ''));
      }
      return;
    }
    parts.input.setAttribute('aria-valuetext', `${Math.round(stride.at)} per cent of the stride; ${stride.legs.map((leg) => `${leg.side} leg: ${leg.phase.split(':')[0]!.toLowerCase()}`).join('; ')}${stride.ground ? `; ${stride.ground.toLowerCase()}` : ''}`);
    if (parts.ground && parts.ground.textContent !== (stride.ground ?? '')) parts.ground.textContent = stride.ground ?? '';
    stride.legs.forEach((leg, n) => {
      const line = parts.legs[n]!;
      const [term, ...rest] = leg.phase.split(': ');
      const text = `${leg.side} leg|${term}|${rest.join(': ')}`;
      if (line.dataset.text === text) return;
      line.dataset.text = text;
      line.title = leg.phase;
      line.replaceChildren(h('span', { class: 'stride-side' }, `${leg.side.charAt(0).toUpperCase()}${leg.side.slice(1)} leg: `), h('strong', {}, (term ?? '').toLowerCase()), h('span', { class: 'stride-plain' }, rest.length > 0 ? `: ${rest.join(': ')}` : ''));
    });
  }

  /** What a movement or a process is, in a few lines: folded under "About walking", "About a deep breath". Built once for each choice, outside the rows that are drawn anew while it plays, so that a click on it is never lost. */
  private aboutFold(stride: StrideView): HTMLElement {
    return this.fold(`${stride.id}|about`, `About ${stride.name.charAt(0).toLowerCase()}${stride.name.slice(1)}`, [h('p', {}, stride.about)], 'stride-about');
  }

  /** The muscles that work at this place of the stride, leg by leg, and what the model does not show. Drawn anew only when a muscle begins or ends its work. */
  private renderStrideRows(stride: StrideView): void {
    if (stride.body) return this.renderRoundRows(stride, stride.body);
    const key = `${stride.id}|${[...stride.legs.map((leg) => ({ heading: leg.phase, rows: leg.rows })), ...stride.groups].map((group) => `${group.heading}:${group.rows.map((r) => r.name).join(',')}`).join('|')}`;
    if (key === this.strideRowsKey) return;
    this.strideRowsKey = key;
    this.activeKey = 'a stride is drawn';
    if (this.announce.textContent !== stride.name) this.announce.textContent = stride.name;
    // "perry: Stance, Midstance" reads "Perry: Stance, Midstance"; "builder: " reads "Set by the builder: ".
    const keys = new Set(stride.sources.map((text) => text.split(': ')[0]!));
    const cite = (source: string) =>
      source.replace(/\b([a-z]+): /g, (whole, name: string) => (name === 'builder' ? 'Set by the builder: ' : keys.has(name) ? `${name.charAt(0).toUpperCase()}${name.slice(1)}: ` : whole));
    const rowList = (rows: StrideRow[]) =>
      h(
    'ul',
    { class: 'move-rows' },
    ...rows.map((row) =>
      h(
        'li',
        { class: 'mark-works' },
        h(
          'button',
          {
            type: 'button',
            title: 'Select this part',
            onclick: () => {
              if (row.parts.length > 0) this.actions.select({ type: 'part', index: row.parts[0]! }, false);
            },
          },
          h('span', { class: 'mark-sign' }, MARK_LABELS.works.sign),
          ` ${displayName(row.name)}`,
        ),
        h('span', { class: 'move-kind' }, row.how ? `${HOW_WORDS[row.how].charAt(0).toUpperCase()}${HOW_WORDS[row.how].slice(1)}` : 'Works'),
        h('p', {}, `${row.does.charAt(0).toUpperCase()}${row.does.slice(1)}.`),
        row.note ? h('p', { class: 'move-note' }, row.note) : '',
        h('small', {}, cite(row.source)),
      ),
    ),
  );
    if (this.strideRowsFor !== stride.id || !this.strideRowsBox?.isConnected) {
      this.strideRowsBox = h('div', { class: 'move-round' });
      this.strideRowsFor = stride.id;
      this.activeBox.replaceChildren(this.aboutFold(stride), this.strideRowsBox);
    }
    this.redraw(
      this.strideRowsBox,
      ...stride.legs.flatMap((leg) => [
        h('h3', {}, `${leg.side.charAt(0).toUpperCase()}${leg.side.slice(1)} leg: ${leg.phase.split(':')[0]!.toLowerCase()}`),
        h('p', { class: 'move-term' }, leg.phase.split(': ').slice(1).join(': ')),
        leg.rows.length === 0 ? h('p', { class: 'move-note' }, 'No muscle of this leg is named for this part of the stride.') : rowList(leg.rows),
      ]),
      ...stride.groups.flatMap((group) => [
        h('h3', {}, group.heading),
        group.rows.length === 0 ? h('p', { class: 'move-note' }, `No muscle ${group.heading.startsWith('Trunk') ? 'of the trunk' : 'of this arm'} is named for this part of the stride.`) : rowList(group.rows),
      ]),
      ...(stride.beyond.length > 0 ? [h('h3', {}, 'Further than the sliders go'), h('ul', { class: 'stride-not-shown stride-beyond' }, ...stride.beyond.map((text) => h('li', {}, text)))] : []),
      h('h3', {}, 'Not shown'),
      h('ul', { class: 'stride-not-shown' }, ...stride.notShown.map((text) => h('li', {}, text))),
      h(
        'p',
        { class: 'move-note' },
        `Which muscle works when, and the angles at the moments of the stride that the file names: from the sources below, each by the place that it names there. The curve between those moments, the lift of the body that keeps the lower foot on the floor${stride.floats ? ' and carries the body through the air while no foot is on the ground' : ''}, and everything marked "set by the builder" are this app's. One stride takes ${stride.seconds} seconds at the speed of life. The bending is a drawing, not a simulation.`,
      ),
      ...stride.sources.map((text) => h('p', { class: 'move-note stride-source' }, cite(text))),
    );
  }

  /** A process: the rows that hold at this place of the round, the parts that take part, how it is drawn and what is not shown. Drawn anew only when a row begins or ends. */
  private renderRoundRows(stride: StrideView, body: NonNullable<StrideView['body']>): void {
    const key = `${stride.id}|${body.phase}:${body.rows.map((r) => r.name).join(',')}`;
    if (key === this.strideRowsKey) return;
    this.strideRowsKey = key;
    this.activeKey = 'a stride is drawn';
    if (this.announce.textContent !== stride.name) this.announce.textContent = stride.name;
    // A key is shown as its source writes the name, where the two are one word: "statpearls" reads "StatPearls".
    const keys = new Map(
      stride.sources.map((text) => {
        const [key, ...rest] = text.split(': ');
        const first = rest.join(': ').split(/[\s,]/)[0] ?? '';
        return [key!, first.toLowerCase() === key ? first : `${key!.charAt(0).toUpperCase()}${key!.slice(1)}`];
      }),
    );
    const cite = (source: string) => source.replace(/\b([a-z]+): /g, (whole, name: string) => (name === 'builder' ? 'Set by the builder: ' : keys.has(name) ? `${keys.get(name)}: ` : whole));
    const sentence = (text: string) => `${text.charAt(0).toUpperCase()}${text.slice(1)}${/[.!?]$/.test(text) ? '' : '.'}`;
    const select = (parts: number[]) => () => {
      if (parts.length > 0) this.actions.select({ type: 'part', index: parts[0]! }, false);
    };
    // A process's long sections stand folded until they are opened; what was opened stays open when the rows are drawn anew.
    const fold = (title: string, ...content: (Node | string)[]) => this.fold(`${stride.id}|${title}`, h('h3', {}, title), content);
    const [term, ...plain] = body.phase.split(': ');
    if (this.roundFoldsFor !== stride.id || !this.roundRows?.isConnected || !this.roundFolds?.isConnected) {
      this.roundRows = h('div', { class: 'move-round' });
      this.roundFolds = h('div', { class: 'move-round' }, ...this.roundFoldsOf(stride, fold, cite, sentence, select));
      this.roundFoldsFor = stride.id;
      this.activeBox.replaceChildren(this.aboutFold(stride), this.roundRows, this.roundFolds);
    }
    this.redraw(
      this.roundRows,
      h('h3', {}, term ?? ''),
      h('p', { class: 'move-term' }, plain.join(': ')),
      body.rows.length === 0
        ? h('p', { class: 'move-note' }, `No part is named as working in this part of the ${stride.word}.`)
        : h(
            'ul',
            { class: 'move-rows' },
            ...body.rows.map((row) =>
              h(
                'li',
                { class: markOfRow(row) !== 'works' ? `mark-${markOfRow(row).replace(' ', '-')}` : row.unmarked ? '' : 'mark-works' },
                h(
                  'button',
                  { type: 'button', title: 'Select this part', onclick: select(row.parts) },
                  ...(markOfRow(row) !== 'works' || !row.unmarked ? [h('span', { class: 'mark-sign' }, MARK_LABELS[markOfRow(row)].sign), ' '] : []),
                  displayName(row.name),
                ),
                h('span', { class: 'move-kind' }, markOfRow(row) !== 'works' ? `${MARK_LABELS[markOfRow(row)].label}${row.unmarked ? '; not marked' : ''}` : row.unmarked ? 'Named, not marked' : 'Works'),
                h('p', {}, sentence(row.does)),
                row.today ? h('p', { class: 'move-today' }, `${sentence(row.today.says)} (${cite(row.today.source)})`) : '',
                row.note ? h('p', { class: 'move-note' }, row.note) : '',
                h('small', {}, cite(row.source)),
              ),
            ),
          ),
    );
  }

  /** The folded sections of a process's panel: the parts that take part, how it is drawn, what is not shown, the sources. They are the same at every place of the round. */
  private roundFoldsOf(
    stride: StrideView,
    fold: (title: string, ...content: (Node | string)[]) => HTMLElement,
    cite: (source: string) => string,
    sentence: (text: string) => string,
    select: (parts: number[]) => () => void,
  ): HTMLElement[] {
    return [
      fold(
        'Takes part',
        h(
        'ul',
        { class: 'move-rows' },
        ...stride.takesPart.map((entry) =>
          h(
            'li',
            {},
            h('button', { type: 'button', title: 'Select the first of these parts', onclick: select(entry.parts) }, displayName(entry.name)),
            h('span', { class: 'move-kind' }, entry.seeThrough === null ? 'Drawn solid' : 'Drawn see-through'),
            entry.seeThrough === null ? '' : h('p', { class: 'move-note' }, entry.seeThrough),
            h('small', {}, cite(entry.source)),
          ),
        ),
        ),
      ),
      ...(stride.drawn.length > 0
        ? [fold('How it is drawn', h('ul', { class: 'stride-not-shown stride-drawn' }, ...stride.drawn.map((change) => h('li', {}, sentence(change.says), ' ', h('small', {}, cite(change.source))))))]
        : []),
      fold('Not shown', h('ul', { class: 'stride-not-shown' }, ...stride.notShown.map((text) => h('li', {}, text)))),
      fold(
        'Sources',
        h(
        'p',
        { class: 'move-note' },
        `${
          stride.moves
            ? `Which part works when, and the numbers at the moments of the ${stride.word} that the file names: from the sources below, each by the place that it names there. The curve between those moments, the way the parts are moved to follow it, and everything marked "set by the builder" are this app's.`
            : `Which part works, in which order, and the numbers in the rows' words: from the sources below, each by the place that it names there. Where a row begins and ends in the ${stride.word}, and everything marked "set by the builder", are this app's.`
        } ${
          stride.life === null ? `One ${stride.word} takes ${stride.seconds} seconds at the speed of life.` : `One ${stride.word} is played in ${stride.seconds} seconds. In life: ${stride.life}`
        } ${stride.moves ? 'The movement is a drawing, not a simulation.' : 'Nothing moves: the parts are marked in their turn.'}`,
        ),
        ...stride.sources.map((text) => h('p', { class: 'move-note stride-source' }, cite(text))),
      ),
    ];
  }

  /** One joint at a time: the chooser lists them all, the sliders are those of the chosen one. */
  private renderSliders(all: MoveSlider[]): void {
    this.lastSliders = all;
    const names = new Map(all.map((s) => [s.jointId, s.jointName]));
    const moved = new Set(all.filter((s) => s.value !== 0).map((s) => s.jointId));
    const jointsKey = [...names].map(([id]) => `${id}${moved.has(id) ? '*' : ''}`).join('|');
    if (jointsKey !== this.jointsKey) {
      this.jointsKey = jointsKey;
      if (!names.has(this.chosen)) this.chosen = names.keys().next().value ?? '';
      this.jointSelect.replaceChildren(
        ...[...names].map(([id, name]) => h('option', { value: id, selected: id === this.chosen }, `${displayName(name)}${moved.has(id) ? ' (moved)' : ''}`)),
      );
      this.jointSelect.value = this.chosen;
    }
    this.jointSelect.hidden = names.size === 0;
    const sliders = all.filter((s) => s.jointId === this.chosen);
    // The ends of a slider are not in the key: the turn of the knee goes further the more the knee is bent, and a
    // list that is built anew would take the bending slider out of the hand that drags it. The ends are set below.
    const key = sliders.map((s) => `${s.jointId} ${s.axis}`).join('|');
    if (key !== this.slidersKey) {
      this.slidersKey = key;
      this.measuredText = undefined;
      this.inputs.clear();
      this.sliderList.replaceChildren(
        ...sliders.map((slider) => {
          // An id holds no space: aria-describedby reads a list of ids, and "lateral flexion" would be two of them.
          const id = `move-${slider.jointId}-${slider.axis}`.replace(/[^\w-]/g, '-');
          const value = h('output', { for: id }, '');
          const input = h('input', {
            id,
            type: 'range',
            min: String(slider.min),
            max: String(slider.max),
            step: '1',
            value: String(slider.value),
            'aria-describedby': `${id}-ends`,
          }) as HTMLInputElement;
          input.addEventListener('input', () => this.actions.setJointAngle(slider.jointId, slider.axis, Number(input.value)));
          const note = h('p', { class: 'move-note', hidden: !slider.note }, slider.note ?? '');
          const show = h(
            'button',
            {
              type: 'button',
              class: 'move-show',
              title: SHOW_TITLE,
              'aria-label': `Show in the view: ${slider.title}`,
              onclick: () => this.actions.showMovement(slider.jointId, slider.axis),
            },
            'Show',
          );
          // A small mark under the track where the joint is at rest; its place is set with the ends, below.
          const tick = h('span', { class: 'rest-tick', 'aria-hidden': 'true' });
          this.inputs.set(`${slider.jointId} ${slider.axis}`, { input, value, note, show, tick });
          // One card: the title and its value; the track with "Show" beside it; the two ends, each arrow kept with its last word.
          return h(
            'li',
            { class: 'move-card' },
            h('div', { class: 'move-slider-head' }, h('label', { for: id }, slider.title, ' ', value)),
            h('div', { class: 'move-track-row' }, h('div', { class: 'move-track' }, input, tick), show),
            h('span', { class: 'move-ends', id: `${id}-ends` }, h('span', {}, `◀\u00a0${slider.back}`), h('span', {}, `${slider.forth}\u00a0▶`)),
            note,
          );
        }),
      );
    }
    let ringed = false;
    for (const slider of sliders) {
      const known = this.inputs.get(`${slider.jointId} ${slider.axis}`);
      if (!known) continue;
      // The ends first: a value beyond them would be cut.
      if (known.input.min !== String(slider.min)) known.input.min = String(slider.min);
      if (known.input.max !== String(slider.max)) known.input.max = String(slider.max);
      // Rest lies at this share of the track, between the thumb's two end places (a thumb 16 pixels wide).
      const share = slider.min < 0 && slider.max > 0 ? -slider.min / (slider.max - slider.min) : null;
      known.tick.hidden = share === null;
      if (share !== null) known.tick.style.left = `calc(8px + (100% - 16px) * ${share.toFixed(4)})`;
      if (known.note.textContent !== (slider.note ?? '')) known.note.textContent = slider.note ?? '';
      if (Number(known.input.value) !== slider.value) known.input.value = String(slider.value);
      known.value.textContent = slider.value === 0 ? 'at rest' : `${Math.abs(Math.round(slider.value))}°`;
      // A screen reader hears the movement and not a bare number with a sign.
      known.input.setAttribute('aria-valuetext', slider.value === 0 ? 'at rest' : `${Math.abs(Math.round(slider.value))} degrees: ${slider.value > 0 ? slider.forth : slider.back}`);
      // The button stands out where it would help; nothing moves, and no text changes its place.
      const helps = this.actions.showHelps(slider.jointId, slider.axis);
      ringed ||= helps;
      if (known.show.classList.contains('move-show-helps') !== helps) {
        known.show.classList.toggle('move-show-helps', helps);
        known.show.title = helps ? `From where you look now, a movement of this slider is hard to see. ${SHOW_TITLE}` : SHOW_TITLE;
      }
    }
    this.ringNote.hidden = !ringed || this.sliderList.hidden;
    const measured = sliders[0]?.measured;
    if (measured !== this.measuredText) {
      this.measuredText = measured;
      this.sliderList.querySelector('.move-measured')?.remove();
      if (measured)
        this.sliderList.append(
          h('li', { class: 'move-measured' }, this.fold(`${this.chosen}|${FOLD_TITLES.measured}`, FOLD_TITLES.measured, [h('p', {}, `Where this joint turns is measured on this model: ${measured}.`)], 'move-measured-fold')),
        );
    }
  }

  private renderActive(active: MoveView['active'], also: MoveView['also']): void {
    const key = active
      ? `${active.name}|${active.rows.map((r) => `${r.name}:${r.mark}:${r.change === null ? '' : Math.round(r.change * 100)}:${Math.sign(r.trend ?? 0)}`).join(',')}|${active.rows.map((r) => (r.unmet ? 'w' : '')).join('')}|${also.map((a) => `${a.name}:${a.rows.map((r) => `${r.mark}${r.unmet ? 'w' : ''}${r.drawnFor ?? ''}`).join(',')}`).join(';')}`
      : '';
    if (key === this.activeKey) return;
    this.activeKey = key;
    // The list is redrawn at every step; only the name of the movement is said aloud, when it changes.
    if ((active?.name ?? '') !== this.announce.textContent) this.announce.textContent = active?.name ?? '';
    if (!active) {
      this.rolesText = '';
      this.redraw(this.activeBox, h('p', { class: 'move-hint' }, 'At rest nothing is marked. Move a joint to see which muscles work, which give way and which ligaments tighten.'));
      return;
    }
    // What the drawing shows of a muscle: whether it is getting shorter or
    // longer as the joint moves this way, and where it stands against rest.
    // Where the drawing runs against the role, the line says why.
    const changeText = (row: MoveRow) => {
      // Under a fifth of a millimetre a step is rounding, not a length.
      if (row.change === null || row.trend === null || Math.abs(row.trend) < 0.0002) return '';
      const percent = Math.round(row.change * 100);
      const against = percent === 0 ? 'as long as at rest' : `${Math.abs(percent)} % ${percent < 0 ? 'shorter' : 'longer'} than at rest`;
      const shortening = row.trend < 0;
      const expected = row.mark === 'gives way' ? !shortening : shortening;
      return (
        ` In this drawing it is getting ${shortening ? 'shorter' : 'longer'}; it is now ${against}.` +
        (expected ? '' : ' That runs against its role. The drawing turns every point around a pin, and it draws a muscle between trunk and limb as a straight band that does not wrap around the bones: its lengths are not those of a body.')
      );
    };
    const rowsOf = (rows: MoveRow[]) =>
      h(
        'ul',
        { class: 'move-rows' },
        ...rows.map((row) =>
          h(
            'li',
            { class: `mark-${row.mark.replace(' ', '-')}${row.unmet ? ' row-unmet' : ''}` },
            h(
              'button',
              {
                type: 'button',
                title: 'Select this part',
                onclick: () => {
                  if (row.parts.length > 0) this.actions.select({ type: 'part', index: row.parts[0]! }, false);
                },
              },
              h('span', { class: 'mark-sign' }, MARK_LABELS[row.mark].sign),
              ` ${displayName(row.name)}`,
            ),
            h('span', { class: 'move-kind' }, `${MARK_LABELS[row.mark].label}${row.share === 'assists' && row.mark !== 'helps' ? ', as a helper' : ''}`),
            h('p', {}, `${row.does.charAt(0).toUpperCase()}${row.does.slice(1)}.${!row.unmet && (row.mark === 'works' || row.mark === 'helps' || row.mark === 'gives way') ? changeText(row) : ''}`),
            row.today ? h('p', { class: 'move-today' }, row.today) : '',
            row.condition ? h('p', { class: 'move-note' }, row.condition) : '',
            row.drawnFor ? h('p', { class: 'move-note' }, `The view shows this part with its role in "${row.drawnFor}".`) : '',
            h('small', {}, row.source),
          ),
        ),
      );
    // The method is the detail, folded after the rows, which are the task and stay open. It is built again only when
    // its words change, so that a click on it is not lost while a slider is dragged.
    const rolesText = `Which muscles work and which ligaments tighten: from the textbook, ${active.rolesSource}. The textbook speaks of ligaments at the end of a movement; "tightening" and "slackening" on the way there is this app's reading. "Gives way" is this app's rule: the muscles that make the opposite movement. How far the joint goes: typical values, ${active.rangeSource}. Lengths "in this drawing" are measured on the bent model, not on a body.`;
    if (rolesText !== this.rolesText || !this.activeRows?.isConnected) {
      this.rolesText = rolesText;
      this.activeRows = h('div', { class: 'move-round' });
      this.activeBox.replaceChildren(this.activeRows, this.fold(`move|${FOLD_TITLES.roles}`, FOLD_TITLES.roles, [h('p', {}, rolesText)], 'move-rules'));
    }
    this.redraw(
      this.activeRows,
      h('h3', {}, active.name),
      h('p', { class: 'move-term' }, active.term),
      rowsOf(active.rows),
      ...active.notMarked.map((text) => h('p', { class: 'move-note' }, text)),
      // Every other joint that is away from rest is marked too, each under its own heading.
      ...(also.length > 0
        ? [
            h(
              'p',
              { class: 'move-note' },
              'Other joints are away from rest and are marked as well. Each is marked for the movement that leads from rest to where it stands; a part with a role in two movements is drawn with the one higher up in this list.',
            ),
            ...also.flatMap((other) => [h('h3', { class: 'move-also' }, `Held: ${other.name}`), h('p', { class: 'move-term' }, other.term), rowsOf(other.rows)]),
          ]
        : []),
    );
  }
}
