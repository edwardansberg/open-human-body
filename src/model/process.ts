// A round of a process: which named part of the round the body is in, which
// rows hold, where each curve stands, and the rules that a process file has
// to keep. Pure functions over a process file; nothing here knows the 3D
// view. src/content/processes.ts describes the file.
import type { AnimationPhase } from '../content/animations';
import type { Process, ProcessChange, ProcessCurve, ProcessDirection, ProcessKey, ProcessRow } from '../content/processes';
import { curveThrough, inStretch } from './stride';

const valueOf = (key: ProcessKey): number => key.value;

/** Where a curve stands at a place in the round. The numbers at the keys are the source's; the curve between them is this app's. */
export function curveValue(curve: ProcessCurve, at: number): number {
  return curveThrough(curve.keys, at, valueOf);
}

/** Every curve of a process at a place in the round, by the curve's id. */
export function curveValues(process: Process, at: number): Record<string, number> {
  return Object.fromEntries(process.curves.map((curve) => [curve.id, curveValue(curve, at)]));
}

/** The named part of the round that a place lies in. */
export function roundPhaseAt(process: Process, at: number): AnimationPhase | undefined {
  return process.phases.find((phase) => inStretch(at, phase.from, phase.to));
}

/** The rows that hold at a place in the round, in the order of the file. */
export function rowsAt(process: Process, at: number): ProcessRow[] {
  return process.rows.filter((row) => row.active.some((stretch) => inStretch(at, stretch.from, stretch.to)));
}

/** The directions of the body in the model's own measure: x to the body's left, y up, z to the front. */
export const DIRECTIONS: Record<ProcessDirection, readonly [number, number, number]> = {
  up: [0, 1, 0],
  down: [0, -1, 0],
  forward: [0, 0, 1],
  backward: [0, 0, -1],
  left: [1, 0, 0],
  right: [-1, 0, 0],
};

/** The parts that a change moves. */
export function movedBy(change: ProcessChange): string[] {
  return change.parts;
}

/** The parts that a change looks at and does not move: those it follows, those that hold it, those at which it is hinged. */
export function ledBy(change: ProcessChange): string[] {
  return change.kind === 'follow' ? change.after : change.kind === 'shift' ? (change.held?.by ?? []) : change.kind === 'turn' ? change.hinge.by : [];
}

/** The mark that a row carries: "1918 and today differ" before one of the process's own two, and a part at work where the row names neither. */
export const markOf = (row: ProcessRow): 'works' | 'takes up' | 'gives out' | 'differs' => (row.today ? 'differs' : (row.mark ?? 'works'));

/**
 * The marks that a process's file uses, for the legend, in a fixed order: a part at work, a part that takes up or
 * stores, a part that gives out, and a row where the text of 1918 and the text of today differ. A row that marks
 * nothing still brings its mark of the process's own, or the mark of the two texts, into the legend: the list shows it.
 */
export function marksOf(process: Process): ('works' | 'takes up' | 'gives out' | 'differs')[] {
  const drawn = (row: ProcessRow) => row.marks !== false && row.parts.length > 0;
  const used = new Set(process.rows.filter((row) => drawn(row) || markOf(row) !== 'works').map(markOf));
  return (['works', 'takes up', 'gives out', 'differs'] as const).filter((mark) => used.has(mark));
}

/** The names of the parts under `takesPart`, all of them or only those drawn solid. */
export function takingPart(process: Process, only?: 'solid' | 'see-through'): string[] {
  return process.takesPart.flatMap((entry) => (only === undefined || (only === 'solid') === (entry.seeThrough === undefined) ? entry.parts : []));
}

/** The parts that a change moves without their standing under `takesPart`: the change's own line has to name them. */
export function movedAlong(process: Process): string[] {
  const named = new Set(takingPart(process));
  return [...new Set(process.changes.flatMap((change) => movedBy(change).filter((name) => !named.has(name))))];
}

const isText = (value: unknown): value is string => typeof value === 'string';
/** How many sentences a text has: its ends are a full stop, a question mark or an exclamation mark before a space or the text's end. */
export const sentencesOf = (text: string): number => text.split(/[.!?]+["”)]?(?:\s+|$)/).filter((part) => part.trim().length > 0).length;
const isNumber = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value);
const isList = (value: unknown): value is unknown[] => Array.isArray(value);

/**
 * What is wrong with a process file: nothing for a file that keeps every rule. A file is cast to its type and not
 * checked by the compiler, so the rules look at the kinds of the values too. `parts` are the model's parts by name
 * and layer; `layers` the model's layers.
 */
export function processFaults(process: Process, parts: readonly { name: string; layer: string }[], layers: readonly string[]): string[] {
  const faults: string[] = [];
  const fault = (text: string) => void faults.push(text);
  const p = process as unknown as Record<string, unknown>;
  for (const field of ['id', 'name', 'about']) if (!isText(p[field])) fault(`"${field}" is no text`);
  for (const field of ['phases', 'takesPart', 'rows', 'curves', 'changes', 'layers', 'notShown']) if (!isList(p[field])) fault(`"${field}" is no list`);
  for (const field of ['sources', 'round', 'frame']) if (typeof p[field] !== 'object' || p[field] === null || isList(p[field])) fault(`"${field}" is missing`);
  if (faults.length > 0) return faults;

  if (!/^[a-z]+(-[a-z]+)*$/.test(process.id)) fault(`the id "${process.id}" is not small letters, with hyphens between words`);
  if (process.name.length <= 3) fault('the name is too short');
  if (process.about.length <= 40) fault('"about" says what is played and from what, in more than 40 letters');
  else if (sentencesOf(process.about) > 2) fault('"about" has more than two sentences');

  // The sources, and how a number or a row names one of them.
  const known = new Set(['builder']);
  for (const [key, text] of Object.entries(process.sources)) {
    if (key === 'builder') fault('the key "builder" is not listed under the sources: it means "set by the builder"');
    else if (!/^[a-z]+$/.test(key)) fault(`the source key "${key}" is not one word of small letters`);
    if (!isText(text) || text.length <= 60) fault(`the source "${key}" is not named in full: author, title, year and where it is read`);
    known.add(key);
  }
  const cited = (source: unknown, where: string, text = false): void => {
    const match = isText(source) ? /^([a-z]+): (.+)$/.exec(source) : null;
    if (!match) return fault(`${where}: the source is not a key of the sources, a colon and a place`);
    if (!known.has(match[1]!)) return fault(`${where}: the source "${match[1]}" is not in the file's list`);
    if (match[2]!.length <= 10) fault(`${where}: after the key, the source says where in the text or why, in more than ten letters`);
    if (text && match[1] === 'builder') fault(`${where}: needs a text; "set by the builder" cannot carry it`);
  };

  // The model's parts by their names.
  const count = new Map<string, number>();
  const layerOf = new Map<string, string>();
  for (const part of parts) {
    count.set(part.name, (count.get(part.name) ?? 0) + 1);
    layerOf.set(part.name, part.layer);
  }
  const switchedOn = new Set(process.layers);
  const found = (names: unknown, where: string, needsOne = true): string[] => {
    if (!isList(names) || !names.every(isText)) {
      fault(`${where}: the parts are no list of names`);
      return [];
    }
    if (needsOne && names.length === 0) fault(`${where}: names no part`);
    if (new Set(names).size !== names.length) fault(`${where}: names a part twice`);
    for (const name of names) {
      const times = count.get(name) ?? 0;
      if (times === 0) fault(`${where}: the model has no part "${name}"`);
      else if (times > 1) fault(`${where}: the model has ${times} parts named "${name}"`);
      else if (!switchedOn.has(layerOf.get(name)!)) fault(`${where}: "${name}" lies in the layer "${layerOf.get(name)}", which "layers" does not switch on`);
    }
    return names;
  };

  // The round.
  const round = process.round;
  if (!isText(round.word) || !/^[a-z]{3,}$/.test(round.word)) fault('the round\'s word is one word of small letters: "breath"');
  if (!isNumber(round.seconds) || round.seconds <= 0.2 || round.seconds > 60) fault('the round is played in more than 0.2 and at most 60 seconds');
  cited(round.source, 'the round\'s time');
  if (round.life !== undefined && (!isText(round.life) || round.life.length <= 20)) fault('the round\'s "life" says life\'s time in words, in more than 20 letters');

  // The named parts of the round: every half per cent lies in exactly one.
  const phaseIds = new Set<string>();
  for (const phase of process.phases) {
    const where = `the part of the round "${phase.id}"`;
    if (!isText(phase.id) || !/^[a-z]+(-[a-z]+)*$/.test(phase.id)) fault(`${where}: its id is not small letters`);
    if (phaseIds.has(phase.id)) fault(`${where}: its id stands twice`);
    phaseIds.add(phase.id);
    if (!isText(phase.name) || phase.name.length <= 5) fault(`${where}: its name is too short`);
    if (!isNumber(phase.from) || !isNumber(phase.to) || phase.from < 0 || phase.from >= 100 || phase.to <= 0 || phase.to > 100 || phase.from === phase.to) fault(`${where}: runs from a per cent in 0 to under 100 up to another in over 0 to 100`);
    cited(phase.source, where);
  }
  for (let step = 0; step < 200; step++) {
    const inside = process.phases.filter((phase) => inStretch(step / 2, phase.from, phase.to)).length;
    if (inside !== 1) {
      fault(`${step / 2} per cent of the round lies in ${inside} named parts of it, not in one`);
      break;
    }
  }

  // The parts that take part.
  if (process.takesPart.length === 0) fault('"takesPart" names no part: a process needs the parts that its text names');
  const taking = new Set<string>();
  const entryNames = new Set<string>();
  for (const entry of process.takesPart) {
    const where = `takes part, "${entry.name}"`;
    if (!isText(entry.name) || entry.name.length <= 2) fault(`${where}: its name is too short`);
    if (entryNames.has(entry.name)) fault(`${where}: the name stands twice`);
    entryNames.add(entry.name);
    for (const name of found(entry.parts, where)) {
      if (taking.has(name)) fault(`${where}: "${name}" stands under "takesPart" twice`);
      taking.add(name);
    }
    if (entry.seeThrough !== undefined && (!isText(entry.seeThrough) || entry.seeThrough.length <= 20)) fault(`${where}: "seeThrough" says why the parts are not drawn solid, in more than 20 letters`);
    cited(entry.source, where, true);
  }

  // The rows.
  if (process.rows.length === 0) fault('"rows" is empty: a process names at least one part that works, with its text');
  const rowNames = new Set<string>();
  for (const row of process.rows) {
    const where = `the row "${row.name}"`;
    if (!isText(row.name) || row.name.length <= 2) fault(`${where}: its name is too short`);
    if (rowNames.has(row.name)) fault(`${where}: the name stands twice`);
    rowNames.add(row.name);
    for (const name of found(row.parts, where, false)) if (!taking.has(name)) fault(`${where}: "${name}" does not stand under "takesPart"`);
    if (!isList(row.active) || row.active.length === 0) fault(`${where}: holds in no stretch of the round`);
    else {
      for (const stretch of row.active) {
        if (!isNumber(stretch.from) || !isNumber(stretch.to) || stretch.from < 0 || stretch.from >= 100 || stretch.to <= 0 || stretch.to > 100 || stretch.from === stretch.to) fault(`${where}: a stretch runs from a per cent in 0 to under 100 up to another in over 0 to 100`);
      }
    }
    if (!isText(row.does) || row.does.length <= 20) fault(`${where}: "does" says what the part does there, in more than 20 letters`);
    if (row.marks !== undefined && row.marks !== false) fault(`${where}: "marks" is left out or false`);
    if (row.mark !== undefined && row.mark !== 'takes up' && row.mark !== 'gives out') fault(`${where}: "mark" is left out, "takes up" or "gives out"`);
    if (row.mark !== undefined && row.today !== undefined) fault(`${where}: has a mark of its own and the mark of the two texts: one row, one mark`);
    if (row.note !== undefined && (!isText(row.note) || row.note.length <= 10)) fault(`${where}: its note is too short`);
    // A learner reads the note in the panel: the weighing of the texts stands in the notes on the texts.
    else if (row.note !== undefined && sentencesOf(row.note) > 3) fault(`${where}: its note has more than three sentences`);
    if (row.today !== undefined) {
      if (!isText(row.today.says) || row.today.says.length <= 20) fault(`${where}: "today" says what the text of today says, in more than 20 letters`);
      cited(row.today.source, `${where}, the text of today`, true);
    }
    if ((row.marks === false || (isList(row.parts) && row.parts.length === 0)) && row.note === undefined) fault(`${where}: marks nothing, and its note has to say why`);
    cited(row.source, where, true);
  }

  // The curves.
  const curveIds = new Set<string>();
  for (const curve of process.curves) {
    const where = `the curve "${curve.id}"`;
    if (!isText(curve.id) || !/^[a-z]+$/.test(curve.id)) fault(`${where}: its id is not one word of small letters`);
    if (curveIds.has(curve.id)) fault(`${where}: its id stands twice`);
    curveIds.add(curve.id);
    if (!isText(curve.says) || curve.says.length <= 20) fault(`${where}: "says" names what the number is, in more than 20 letters`);
    if (!isList(curve.keys) || curve.keys.length < 2) {
      fault(`${where}: needs at least two keys`);
      continue;
    }
    curve.keys.forEach((key, n) => {
      if (!isNumber(key.at) || key.at < 0 || key.at >= 100) fault(`${where}: a key stands at a per cent from 0 up to but not 100`);
      if (n > 0 && isNumber(key.at) && key.at <= curve.keys[n - 1]!.at) fault(`${where}: its keys do not stand in rising order`);
      if (!isNumber(key.value)) fault(`${where}: the key at ${key.at} has no number`);
      cited(key.source, `${where}, the key at ${key.at}`);
    });
  }

  // The changes.
  const used = new Set<string>();
  /** The parts that a change before has shrunk: two shrinkings of one part would add their ways, not their shares. */
  const shrunk = new Set<string>();
  /** The parts that a change before has turned: a shrinking draws each point along its way at rest, and would pull a turned part aslant. */
  const turnedBefore = new Set<string>();
  process.changes.forEach((change, n) => {
    const where = `change ${n + 1}`;
    if (change.kind !== 'shift' && change.kind !== 'follow' && change.kind !== 'shrink' && change.kind !== 'turn') return fault(`${where}: its kind is "shift", "follow", "shrink" or "turn"`);
    if (change.kind === 'turn' && (typeof change.hinge !== 'object' || change.hinge === null)) return fault(`${where}: a turn needs its hinge`);
    const moved = found(change.parts, where);
    if (!isText(change.says) || change.says.length <= 40) fault(`${where}: "says" tells the panel what the drawing does here, in more than 40 letters`);
    // A part that is moved without standing under "takesPart" is named nowhere else in the panel.
    else for (const name of moved) if (!taking.has(name) && !change.says.toLowerCase().includes(name.toLowerCase())) fault(`${where}: moves "${name}", which does not stand under "takesPart", and "says" does not name it`);
    const led = found(ledBy(change), `${where}, the parts it goes by`, change.kind === 'follow' || change.kind === 'turn');
    for (const name of led) if (moved.includes(name)) fault(`${where}: "${name}" is moved by the change and leads it`);
    // What leads a change has to be moved before it.
    process.changes.slice(n + 1).forEach((later, m) => {
      const both = isList(later.parts) ? later.parts.filter((name) => led.includes(name)) : [];
      if (both.length > 0) fault(`${where}: goes by "${both[0]}", which change ${n + m + 2} moves only afterwards`);
    });
    if (change.kind === 'shift') {
      if (!curveIds.has(change.curve)) fault(`${where}: there is no curve "${change.curve}"`);
      used.add(change.curve);
      if (!(change.direction in DIRECTIONS)) fault(`${where}: its direction is one of ${Object.keys(DIRECTIONS).join(', ')}`);
      if (!isNumber(change.millimetres) || change.millimetres <= 0 || change.millimetres > 300) fault(`${where}: goes more than 0 and at most 300 millimetres`);
      if (change.held) {
        if (!isNumber(change.held.from) || !isNumber(change.held.to) || change.held.from < 0 || change.held.to <= change.held.from || change.held.to > 500) fault(`${where}: is held from a distance of 0 or more up to a larger one of at most 500 millimetres`);
        cited(change.held.source, `${where}, how it is held`);
      }
    } else if (change.kind === 'turn') {
      if (!curveIds.has(change.curve)) fault(`${where}: there is no curve "${change.curve}"`);
      used.add(change.curve);
      if (!(change.about in DIRECTIONS)) fault(`${where}: the line it turns about runs in one of ${Object.keys(DIRECTIONS).join(', ')}`);
      if (!(change.far in DIRECTIONS)) fault(`${where}: its far end sets out toward one of ${Object.keys(DIRECTIONS).join(', ')}`);
      // A point cannot set out along the line that it turns about.
      else if (change.about in DIRECTIONS && DIRECTIONS[change.about].every((v, k) => Math.abs(v) === Math.abs(DIRECTIONS[change.far][k]!))) fault(`${where}: its far end cannot set out along the line that it turns about`);
      if (!isNumber(change.hinge.within) || change.hinge.within <= 0 || change.hinge.within > 50) fault(`${where}: is hinged where it lies within more than 0 and at most 50 millimetres of the parts named`);
      cited(change.hinge.source, `${where}, where it is hinged`);
      const turned = new Set<string>();
      if (!isList(change.each) || change.each.length === 0) fault(`${where}: "each" gives no angle`);
      else {
        for (const group of change.each) {
          if (!isNumber(group.degrees) || group.degrees <= 0 || group.degrees > 90) fault(`${where}: turns by more than 0 and at most 90 degrees`);
          for (const name of isList(group.parts) ? group.parts : []) {
            if (turned.has(name)) fault(`${where}: "${name}" has two angles: one part, one angle`);
            turned.add(name);
            if (!moved.includes(name)) fault(`${where}: "${name}" has an angle and does not stand under the change's parts`);
          }
        }
        for (const name of moved) if (!turned.has(name)) fault(`${where}: "${name}" has no angle under "each"`);
      }
      // A hinge is found where its parts lie at rest, and the turned part does not go with them: so they stand still.
      for (const name of led) {
        const mover = process.changes.findIndex((other) => isList(other.parts) && other.parts.includes(name));
        if (mover >= 0) fault(`${where}: is hinged at "${name}", which change ${mover + 1} moves: a part is hinged at parts that stand still`);
      }
      for (const name of moved) turnedBefore.add(name);
    } else if (change.kind === 'shrink') {
      const curve = process.curves.find((c) => c.id === change.curve);
      if (!curve) fault(`${where}: there is no curve "${change.curve}"`);
      // A part cannot give up its whole volume, and a part that grows beyond the model's is not a shrinking.
      else if (isList(curve.keys) && curve.keys.some((key) => !isNumber(key.value) || key.value < 0 || key.value >= 1)) fault(`${where}: the keys of its curve "${change.curve}" lie from 0 up to but not 1: the share of its volume that a part has given up`);
      used.add(change.curve);
      for (const name of isList(change.parts) ? change.parts : []) {
        if (shrunk.has(name)) fault(`${where}: "${name}" is shrunk by a change before this one already: one part, one shrinking`);
        if (turnedBefore.has(name)) fault(`${where}: "${name}" is turned by a change before this one: a turned part is not shrunk`);
        shrunk.add(name);
      }
    } else {
      if (change.whole !== undefined && change.whole !== true) fault(`${where}: "whole" is left out or true`);
      if (change.reach) {
        if (change.whole) fault(`${where}: a piece that goes as a whole has no reach`);
        if (!isNumber(change.reach.from) || !isNumber(change.reach.to) || change.reach.from < 0 || change.reach.to <= change.reach.from || change.reach.to > 500) fault(`${where}: reaches from a distance of 0 or more up to a larger one of at most 500 millimetres`);
        cited(change.reach.source, `${where}, how far it reaches`);
      }
    }
    cited(change.source, where);
  });
  for (const id of curveIds) if (!used.has(id)) fault(`the curve "${id}" drives no change`);

  // The colours of the process's own, and the fainter look of what takes no part.
  const coloured = new Set<string>();
  const colourNames = new Set<string>();
  for (const entry of process.colours ?? []) {
    const where = `colour, "${entry.name}"`;
    if (!isText(entry.name) || entry.name.length <= 2) fault(`${where}: its name is too short`);
    if (colourNames.has(entry.name)) fault(`${where}: the name stands twice`);
    colourNames.add(entry.name);
    if (entry.colour !== 'blue' && entry.colour !== 'red') fault(`${where}: its colour is "blue" or "red"`);
    if (!isList(entry.parts) || entry.parts.length === 0) fault(`${where}: names no part`);
    for (const name of found(entry.parts, where)) {
      if (!taking.has(name)) fault(`${where}: "${name}" does not stand under "takesPart"`);
      if (coloured.has(name)) fault(`${where}: "${name}" has a colour already: one part, one colour`);
      coloured.add(name);
    }
    if (!isText(entry.says) || entry.says.length <= 20) fault(`${where}: "says" tells what the colour stands for, in more than 20 letters`);
    cited(entry.source, where);
  }
  for (const entry of process.drawing ?? []) {
    if (!isText(entry.says) || entry.says.length <= 20) fault('a line under "drawing" is too short');
    cited(entry.source, `how it is drawn, "${isText(entry.says) ? entry.says.slice(0, 30) : ''}"`);
  }
  if (process.faint !== undefined) {
    if (!isText(process.faint.says) || process.faint.says.length <= 20) fault('"faint" says why what takes no part is drawn fainter, in more than 20 letters');
    cited(process.faint.source, 'the fainter look');
  }

  // The layers, the frame, and what is not shown.
  for (const layer of process.layers) if (!layers.includes(layer)) fault(`the model has no layer "${layer}"`);
  if (!isText(process.frame.name) || process.frame.name.length <= 2) fault('the frame has no name: "the chest"');
  found(process.frame.parts, 'the frame');
  for (const entry of process.notShown) {
    if (!isText(entry.says) || entry.says.length <= 20) fault('a line under "notShown" is too short');
    cited(entry.source, `not shown, "${isText(entry.says) ? entry.says.slice(0, 30) : ''}"`);
  }
  // One part, one mark at a time: two rows that mark the same part at the same place carry the same mark. Looked for
  // where a row begins: two stretches that share a place share the beginning of one of them.
  if (faults.length === 0) {
    const clashes = new Set<string>();
    for (const place of new Set(process.rows.flatMap((row) => row.active.map((stretch) => stretch.from)))) {
      const seen = new Map<string, string>();
      for (const row of rowsAt(process, place)) {
        if (row.marks === false) continue;
        for (const name of row.parts) {
          const other = seen.get(name);
          if (other !== undefined && other !== markOf(row)) clashes.add(`the part "${name}" is marked "${other}" and "${markOf(row)}" at one place of the round: one part, one mark`);
          seen.set(name, markOf(row));
        }
      }
    }
    for (const clash of clashes) fault(clash);
    // A colour of the process and a mark of the process are too near each other to be told apart in one view.
    if ((process.colours?.length ?? 0) > 0 && process.rows.some((row) => row.mark !== undefined)) fault('has colours of its own and a row with a mark of its own: a process has the one or the other');
  }
  return faults;
}
