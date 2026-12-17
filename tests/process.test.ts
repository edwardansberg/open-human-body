import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ANIMATIONS, type AnimationKey } from '../src/content/animations';
import { PROCESSES, type Process } from '../src/content/processes';
import { curveValue, curveValues, DIRECTIONS, ledBy, markOf, marksOf, movedAlong, processFaults, roundPhaseAt, rowsAt, sentencesOf, takingPart } from '../src/model/process';
import { curveAt } from '../src/model/stride';
import type { ModelIndex } from '../src/model/types';
import { decodeState, encodeState } from '../src/url-state';
import madeUpFile from './fixtures/made-up-process.json';

const index = JSON.parse(readFileSync(join(__dirname, '..', 'public', 'data', 'index.json'), 'utf8')) as ModelIndex;
const layers = index.layers.map((layer) => layer.id);
const madeUp = madeUpFile as Process;
/** A copy of the made-up file with one thing changed. */
const changed = (change: (process: Process) => void): Process => {
  const copy = JSON.parse(JSON.stringify(madeUp)) as Process;
  change(copy);
  return copy;
};
const faults = (process: Process) => processFaults(process, index.parts, layers);

describe('a curve of a process', () => {
  it('runs through its keys as a movement\'s track runs through its own', () => {
    const numbers: [number, number][] = [
      [0, 0],
      [12, 7.5],
      [40, 30],
      [62, 8],
      [85, -3],
    ];
    const keys = numbers.map(([at, value]) => ({ at, value, source: 'builder: a test of the curve' }));
    const degrees: AnimationKey[] = numbers.map(([at, value]) => ({ at, degrees: value, source: 'builder: a test of the curve' }));
    for (let step = 0; step <= 200; step++) {
      expect(curveValue({ id: 'c', says: '', keys }, step / 2)).toBe(curveAt(degrees, step / 2));
    }
  });

  it('stands at its keys, never goes beyond two neighbours, and closes over the end of the round', () => {
    const curve = madeUp.curves[0]!;
    expect(curveValue(curve, 0)).toBe(0);
    expect(curveValue(curve, 40)).toBe(1);
    expect(curveValue(curve, 100)).toBe(0);
    let before = 0;
    for (let step = 1; step <= 80; step++) {
      const value = curveValue(curve, step / 2);
      expect(value).toBeGreaterThanOrEqual(before);
      expect(value).toBeLessThanOrEqual(1);
      before = value;
    }
    for (let step = 81; step <= 200; step++) {
      const value = curveValue(curve, step / 2);
      expect(value).toBeLessThanOrEqual(before);
      expect(value).toBeGreaterThanOrEqual(0);
      before = value;
    }
    expect(curveValues(madeUp, 40)).toEqual({ depth: 1 });
  });
});

describe('a place in the round', () => {
  it('lies in one named part of it', () => {
    expect(roundPhaseAt(madeUp, 0)?.id).toBe('down');
    expect(roundPhaseAt(madeUp, 39.5)?.id).toBe('down');
    expect(roundPhaseAt(madeUp, 40)?.id).toBe('back');
    expect(roundPhaseAt(madeUp, 99.5)?.id).toBe('back');
    expect(roundPhaseAt(madeUp, 100)?.id).toBe('down');
  });

  it('has the rows that hold there, also those of a stretch that runs over the end', () => {
    expect(rowsAt(madeUp, 5).map((row) => row.name)).toEqual(['The sheet', 'The lowest ribs']);
    expect(rowsAt(madeUp, 20).map((row) => row.name)).toEqual(['The sheet']);
    expect(rowsAt(madeUp, 50)).toEqual([]);
    expect(rowsAt(madeUp, 95).map((row) => row.name)).toEqual(['The lowest ribs']);
  });
});

describe('what a file names', () => {
  it('is told apart: the parts that take part, solid or see-through, and those that are only moved along', () => {
    expect(takingPart(madeUp)).toEqual(['diaphragm', 'inferior lobe of left lung', 'inferior lobe of right lung', 'left twelfth rib', 'right twelfth rib']);
    expect(takingPart(madeUp, 'solid')).toEqual(['diaphragm', 'inferior lobe of left lung', 'inferior lobe of right lung']);
    expect(takingPart(madeUp, 'see-through')).toEqual(['left twelfth rib', 'right twelfth rib']);
    expect(movedAlong(madeUp)).toEqual(['stomach']);
    expect(ledBy(madeUp.changes[0]!)).toEqual(['left twelfth rib', 'right twelfth rib']);
    expect(ledBy(madeUp.changes[1]!)).toEqual(['diaphragm', 'left twelfth rib', 'right twelfth rib']);
  });

  it('has six directions, each one step long', () => {
    for (const [x, y, z] of Object.values(DIRECTIONS)) expect(Math.hypot(x, y, z)).toBe(1);
    expect(DIRECTIONS.down).toEqual([0, -1, 0]);
    expect(DIRECTIONS.left[0]).toBeGreaterThan(0);
    expect(DIRECTIONS.forward[2]).toBeGreaterThan(0);
  });
});

describe('the rules of a process file', () => {
  it('are kept by the made-up file', () => {
    expect(faults(madeUp)).toEqual([]);
  });

  // Each line breaks one rule; the fault that is found has to say so.
  const broken: [string, (process: Process) => void, RegExp][] = [
    ['an id with a capital', (p) => void (p.id = 'Made-up'), /the id/],
    ['a short "about"', (p) => void (p.about = 'Too short.'), /"about"/],
    ['a source under the key "builder"', (p) => void (p.sources.builder = 'x'.repeat(80)), /"builder" is not listed/],
    ['a source that is not named in full', (p) => void (p.sources.nobody = 'Nobody 1900'), /not named in full/],
    ['a round that takes too long', (p) => void (p.round.seconds = 61), /at most 60 seconds/],
    ['a round whose time is a word', (p) => void ((p.round as unknown as { seconds: string }).seconds = '4'), /at most 60 seconds/],
    ['a round whose word has a capital', (p) => void (p.round.word = 'Round'), /round's word/],
    ['a time without its place in the text', (p) => void (p.round.source = 'nobody: p. 1'), /more than ten letters/],
    ['a source that is not in the list', (p) => void (p.round.source = 'somebody: the first chapter of it'), /not in the file's list/],
    ['a gap between the named parts of the round', (p) => void (p.phases[0]!.to = 30), /30 per cent of the round lies in 0/],
    ['two named parts of the round over one place', (p) => void (p.phases[1]!.from = 30), /30 per cent of the round lies in 2/],
    ['no part that takes part', (p) => void (p.takesPart = []), /"takesPart" names no part/],
    ['a part that the model does not have', (p) => void (p.takesPart[0]!.parts = ['diafragm']), /the model has no part "diafragm"/],
    ['a part without its side', (p) => void (p.takesPart[1]!.parts = ['inferior lobe of lung']), /the model has no part "inferior lobe of lung"/],
    ['a part that takes part twice', (p) => void p.takesPart[1]!.parts.push('diaphragm'), /stands under "takesPart" twice/],
    ['a part that takes part by the builder\'s word', (p) => void (p.takesPart[0]!.source = 'builder: the builder thinks that it takes part'), /needs a text/],
    ['a part in a layer that is not switched on', (p) => void (p.layers = ['skeleton', 'muscles']), /which "layers" does not switch on/],
    ['a layer that the model does not have', (p) => void p.layers.push('aura'), /no layer "aura"/],
    ['a row whose part does not take part', (p) => void (p.rows[0]!.parts = ['stomach']), /does not stand under "takesPart"/],
    ['a row by the builder\'s word', (p) => void (p.rows[0]!.source = 'builder: the builder thinks that it works'), /needs a text/],
    ['a row that holds nowhere', (p) => void (p.rows[0]!.active = []), /holds in no stretch/],
    ['a row with a stretch of no length', (p) => void (p.rows[0]!.active = [{ from: 20, to: 20 }]), /a stretch runs/],
    ['a row that marks nothing and does not say why', (p) => void delete p.rows[1]!.note, /its note has to say why/],
    ['two rows of one name', (p) => void (p.rows[1]!.name = 'The sheet'), /the name stands twice/],
    ['a curve with one key', (p) => void (p.curves[0]!.keys = [p.curves[0]!.keys[0]!]), /at least two keys/],
    ['a curve whose keys stand in falling order', (p) => void p.curves[0]!.keys.reverse(), /rising order/],
    ['a key whose number is a word', (p) => void ((p.curves[0]!.keys[1] as unknown as { value: string }).value = '1'), /has no number/],
    ['a key without its origin', (p) => void (p.curves[0]!.keys[1]!.source = 'the fourth chapter'), /a key of the sources, a colon and a place/],
    ['a curve that drives no change', (p) => void p.curves.push({ id: 'idle', says: 'A number that nothing follows, for the test.', keys: p.curves[0]!.keys }), /the curve "idle" drives no change/],
    ['a change by a curve that is not there', (p) => void ((p.changes[0] as { curve: string }).curve = 'height'), /no curve "height"/],
    ['a change of a kind that is not there', (p) => void ((p.changes[0] as unknown as { kind: string }).kind = 'swell'), /its kind is/],
    ['a change in a direction that is not there', (p) => void ((p.changes[0] as unknown as { direction: string }).direction = 'inward'), /its direction is one of/],
    ['a change that goes no way', (p) => void ((p.changes[0] as { millimetres: number }).millimetres = 0), /more than 0 and at most 300/],
    ['a change without its line for the panel', (p) => void ((p.changes[2] as { says: string }).says = 'Moves.'), /"says" tells the panel/],
    ['a change whose number has no origin', (p) => void (p.changes[0]!.source = ''), /change 1: the source/],
    ['a change held in a band of no width', (p) => void ((p.changes[0] as { held: { from: number; to: number } }).held.to = 4), /is held from/],
    ['a change that follows a part that is moved only later', (p) => void p.changes.reverse(), /which change 3 moves only afterwards/],
    ['a change that moves a part which the panel names nowhere', (p) => void ((p.changes[2] as { says: string }).says = 'What lies under the sheet is carried down with it as one piece.'), /moves "stomach", which does not stand under "takesPart"/],
    ['a piece that goes as a whole by a word that is not true', (p) => void ((p.changes[2] as unknown as { whole: boolean }).whole = false), /"whole" is left out or true/],
    ['a piece that goes as a whole and has a reach', (p) => void ((p.changes[2] as unknown as { reach: object }).reach = { from: 0, to: 20, source: 'builder: set for the test of the rule' }), /a piece that goes as a whole has no reach/],
    ['a reach of no width', (p) => { delete (p.changes[2] as { whole?: boolean }).whole; (p.changes[2] as unknown as { reach: object }).reach = { from: 20, to: 20, source: 'builder: set for the test of the rule' }; }, /reaches from a distance/],
    ['a reach without its origin', (p) => { delete (p.changes[2] as { whole?: boolean }).whole; (p.changes[2] as unknown as { reach: object }).reach = { from: 0, to: 20, source: 'somewhere' }; }, /how far it reaches/],
    ['a change that follows itself', (p) => void ((p.changes[2] as { after: string[] }).after = ['stomach']), /is moved by the change and leads it/],
    ['a frame of no parts', (p) => void (p.frame.parts = []), /the frame: names no part/],
    ['a line under "notShown" without its origin', (p) => void (p.notShown[0]!.source = 'made up'), /not shown/],
    ['a field that is missing', (p) => void delete (p as unknown as { changes?: unknown }).changes, /"changes" is no list/],
  ];
  for (const [what, change, says] of broken) {
    it(`find ${what}`, () => {
      const found = faults(changed(change));
      expect(found.join('\n')).toMatch(says);
    });
  }

  it('let a process stand in which nothing moves', () => {
    expect(
      faults(
        changed((p) => {
          p.curves = [];
          p.changes = [];
        }),
      ),
    ).toEqual([]);
  });

  it('hold a row\'s note to three sentences, and the text of today on a row to a text', () => {
    expect(sentencesOf('One. Two, and more; three? Four!')).toBe(3);
    expect(sentencesOf('Named in words (and not marked). The ribs stand still.')).toBe(2);
    const row = (change: (row: Process['rows'][number]) => void) => faults(changed((p) => void change(p.rows[0]!)));
    expect(row((r) => void (r.note = 'One sentence here. A second one. And a third.'))).toEqual([]);
    expect(row((r) => void (r.note = 'One sentence here. A second one. And a third. A fourth is too many.')).join('\n')).toMatch(/more than three sentences/);
    const key = Object.keys(madeUp.sources)[0]!;
    expect(row((r) => void (r.today = { says: 'The text of today says another thing of it.', source: `${key}: the chapter on the part` }))).toEqual([]);
    expect(row((r) => void (r.today = { says: 'Short.', source: `${key}: the chapter on the part` })).join('\n')).toMatch(/"today" says/);
    expect(row((r) => void (r.today = { says: 'The text of today says another thing of it.', source: 'builder: because it seems so to me' })).join('\n')).toMatch(/needs a text/);
  });

  it('hold a part that shrinks to a curve that gives up less than the whole', () => {
    const shrinking = (value: number, curve = 'depth') =>
      faults(
        changed((p) => {
          p.curves[0]!.keys[1]!.value = value;
          p.changes.push({ kind: 'shrink', curve, parts: ['spleen'], says: 'The spleen grows smaller about its middle and comes back; made up, and the spleen is named here.', source: 'builder: made up for the tests, as the rest of this file' });
        }),
      );
    expect(shrinking(0.64)).toEqual([]);
    expect(shrinking(1).join('\n')).toMatch(/lie from 0 up to but not 1/);
    expect(shrinking(0.5, 'breadth').join('\n')).toMatch(/there is no curve "breadth"/);
    expect(shrinking(-0.1).join('\n')).toMatch(/lie from 0 up to but not 1/);
    // One part, one shrinking: a second one would add its way to the first and could turn the part inside out.
    const twice = faults(
      changed((p) => {
        for (const says of ['The spleen grows smaller about its middle and comes back; made up.', 'The spleen grows smaller a second time; made up, to be refused.'])
          p.changes.push({ kind: 'shrink', curve: 'depth', parts: ['spleen'], says, source: 'builder: made up for the tests, as the rest of this file' });
      }),
    );
    expect(twice.join('\n')).toMatch(/"spleen" is shrunk by a change before this one already/);
  });

  it('hold a part that turns to a hinge, a line, a far end and one angle for each part', () => {
    type Turn = Extract<Process['changes'][number], { kind: 'turn' }>;
    const turning = (change: (turn: Turn) => void, before = false) =>
      faults(
        changed((p) => {
          const turn: Turn = {
            kind: 'turn',
            curve: 'depth',
            parts: ['left eleventh rib', 'right eleventh rib'],
            hinge: { by: ['twelfth thoracic vertebra'], within: 3, source: 'builder: made up for the tests, as the rest of this file' },
            about: 'left',
            far: 'up',
            each: [{ parts: ['left eleventh rib', 'right eleventh rib'], degrees: 10 }],
            says: 'The left eleventh rib and the right eleventh rib turn about their ends at the spine; made up for the tests.',
            source: 'builder: made up for the tests, as the rest of this file',
          };
          change(turn);
          if (before) p.changes.unshift(turn);
          else p.changes.push(turn);
        }),
      );
    expect(turning(() => undefined)).toEqual([]);
    expect(turning((turn) => void (turn.curve = 'breadth')).join('\n')).toMatch(/there is no curve "breadth"/);
    expect(turning((turn) => void ((turn.about as string) = 'sideways')).join('\n')).toMatch(/the line it turns about runs in one of/);
    expect(turning((turn) => void ((turn.far as string) = 'outward')).join('\n')).toMatch(/its far end sets out toward one of/);
    // "left" and "right" name the same line: a point cannot set out along it.
    expect(turning((turn) => void (turn.far = 'right')).join('\n')).toMatch(/cannot set out along the line/);
    expect(turning((turn) => void (turn.hinge.within = 0)).join('\n')).toMatch(/is hinged where it lies within/);
    expect(turning((turn) => void (turn.hinge.source = 'nowhere')).join('\n')).toMatch(/where it is hinged/);
    expect(turning((turn) => void (turn.hinge.by = [])).join('\n')).toMatch(/names no part/);
    expect(turning((turn) => void (turn.hinge.by = ['left eleventh rib'])).join('\n')).toMatch(/is moved by the change and leads it/);
    expect(turning((turn) => void ((turn as unknown as { hinge?: unknown }).hinge = undefined)).join('\n')).toMatch(/a turn needs its hinge/);
    expect(turning((turn) => void (turn.each = [])).join('\n')).toMatch(/"each" gives no angle/);
    expect(turning((turn) => void (turn.each[0]!.degrees = 0)).join('\n')).toMatch(/turns by more than 0 and at most 90 degrees/);
    expect(turning((turn) => void (turn.each[0]!.degrees = 120)).join('\n')).toMatch(/turns by more than 0 and at most 90 degrees/);
    expect(turning((turn) => void (turn.each = [{ parts: ['left eleventh rib'], degrees: 10 }])).join('\n')).toMatch(/"right eleventh rib" has no angle under "each"/);
    expect(turning((turn) => void turn.each.push({ parts: ['left eleventh rib'], degrees: 5 })).join('\n')).toMatch(/has two angles: one part, one angle/);
    expect(turning((turn) => void turn.each.push({ parts: ['spleen'], degrees: 5 })).join('\n')).toMatch(/"spleen" has an angle and does not stand under the change's parts/);
    expect(turning((turn) => void (turn.says = 'The ribs turn about their ends at the spine, and no part is named here.')).join('\n')).toMatch(/"says" does not name it/);
    // A part that holds an earlier change cannot be turned after it: here the sheet's holders, the twelfth ribs, are turned too late.
    expect(turning((turn) => void ((turn.parts = ['left twelfth rib']), (turn.each = [{ parts: ['left twelfth rib'], degrees: 10 }]))).join('\n')).toMatch(/which change 4 moves only afterwards/);
    expect(turning((turn) => void ((turn.parts = ['left twelfth rib']), (turn.each = [{ parts: ['left twelfth rib'], degrees: 10 }])), true)).toEqual([]);
    // What a turn is hinged at stands still: the hinge is found at rest, and the part would not go with it. The fixture moves the diaphragm.
    for (const before of [false, true]) {
      expect(turning((turn) => void (turn.hinge.by = ['diaphragm']), before).join('\n')).toMatch(/is hinged at "diaphragm", which change \d moves: a part is hinged at parts that stand still/);
    }
    // A turned part is not shrunk afterwards: the shrinking draws each point along its way at rest.
    const says = 'The left eleventh rib is shrunk after its turn; made up for the tests.';
    const shrunkAfter = faults(
      changed((p) => {
        p.changes.push({
          kind: 'turn',
          curve: 'depth',
          parts: ['left eleventh rib'],
          hinge: { by: ['twelfth thoracic vertebra'], within: 3, source: 'builder: made up for the tests, as the rest of this file' },
          about: 'left',
          far: 'up',
          each: [{ parts: ['left eleventh rib'], degrees: 10 }],
          says,
          source: 'builder: made up for the tests, as the rest of this file',
        });
        p.changes.push({ kind: 'shrink', curve: 'depth', parts: ['left eleventh rib'], says, source: 'builder: made up for the tests, as the rest of this file' });
      }),
    );
    expect(shrunkAfter.join('\n')).toMatch(/"left eleventh rib" is turned by a change before this one: a turned part is not shrunk/);
  });

  it('hold a colour of the process\'s own to parts that take part, one colour to a part, and the fainter look to a reason', () => {
    const coloured = (change: (entry: NonNullable<Process['colours']>[number]) => void, twice = false) =>
      faults(
        changed((p) => {
          const entry = { name: 'Made up', colour: 'blue' as 'blue' | 'red', parts: [p.takesPart[0]!.parts[0]!], says: 'A colour made up for the tests, and it stands for nothing.', source: 'builder: made up for the tests' };
          change(entry);
          p.colours = twice ? [entry, { ...entry, name: 'Made up again', colour: 'red' }] : [entry];
        }),
      );
    expect(coloured(() => undefined)).toEqual([]);
    expect(coloured((entry) => void ((entry.colour as string) = 'green')).join('\n')).toMatch(/its colour is "blue" or "red"/);
    expect(coloured((entry) => void (entry.parts = ['spleen'])).join('\n')).toMatch(/"spleen" does not stand under "takesPart"/);
    expect(coloured((entry) => void (entry.says = 'Blue.')).join('\n')).toMatch(/tells what the colour stands for/);
    expect(coloured((entry) => void (entry.source = 'nobody: nowhere')).length).toBeGreaterThan(0);
    expect(coloured(() => undefined, true).join('\n')).toMatch(/has a colour already: one part, one colour/);
    const faint = (says: string, source: string) => faults(changed((p) => void (p.faint = { says, source })));
    expect(faint('Everything that takes no part is drawn fainter, as a test.', 'builder: made up for the tests')).toEqual([]);
    expect(faint('Fainter.', 'builder: made up for the tests').join('\n')).toMatch(/"faint" says why/);
    expect(faint('Everything that takes no part is drawn fainter, as a test.', 'nobody: nowhere').length).toBeGreaterThan(0);
    // Further lines for "How it is drawn": each with its words and its origin. And "about" in two sentences at most.
    const drawing = (says: string, source: string) => faults(changed((p) => void (p.drawing = [{ says, source }])));
    expect(drawing('Only the muscles of the arms and the legs are marked, as a test.', 'builder: made up for the tests')).toEqual([]);
    expect(drawing('Too short.', 'builder: made up for the tests').join('\n')).toMatch(/a line under "drawing" is too short/);
    expect(drawing('Only the muscles of the arms and the legs are marked, as a test.', 'nobody: nowhere').length).toBeGreaterThan(0);
    expect(faults(changed((p) => void (p.about = 'One sentence that says what is played and from what text. A second one. A third is one too many.'))).join('\n')).toMatch(/"about" has more than two sentences/);
    // A row's mark of the process's own: one of two words, never beside the mark of the two texts, and one part has one mark at a time.
    const marked = (change: (p: Process) => void) => faults(changed(change));
    expect(marked((p) => void (p.rows[0]!.mark = 'takes up'))).toEqual([]);
    expect(marksOf(changed((p) => void (p.rows[0]!.mark = 'gives out')))).toContain('gives out');
    expect(marked((p) => void ((p.rows[0]!.mark as string) = 'burns')).join('\n')).toMatch(/"mark" is left out, "takes up" or "gives out"/);
    expect(marked((p) => void ((p.rows[0]!.mark = 'takes up'), (p.rows[0]!.today = { says: 'A text of today, made up, says another thing of the sheet.', source: 'nobody: the chapter on the sheet' }))).join('\n')).toMatch(/one row, one mark/);
    const twoRows = (second: 'takes up' | 'gives out' | undefined, from: number) =>
      marked((p) => {
        p.rows[0]!.mark = 'takes up';
        p.rows.push({ ...p.rows[0]!, name: 'The sheet, again', active: [{ from, to: from + 20 }], mark: second });
        if (second === undefined) delete p.rows[p.rows.length - 1]!.mark;
      });
    expect(twoRows('takes up', 20)).toEqual([]);
    expect(twoRows('gives out', 60)).toEqual([]);
    expect(twoRows('gives out', 20).join('\n')).toMatch(/the part "diaphragm" is marked "takes up" and "gives out" at one place of the round: one part, one mark/);
    expect(twoRows(undefined, 20).join('\n')).toMatch(/one part, one mark/);
    // A row that marks nothing clashes with none; a row with a text of today clashes with a row at work; a stretch over the round's end is seen; and so is one that begins off the half per cents.
    const beside = (change: (row: Process['rows'][number]) => void) =>
      marked((p) => {
        const row = { ...p.rows[0]!, name: 'The sheet, again', active: [{ from: 20, to: 40 }] };
        change(row);
        p.rows.push(row);
      });
    expect(beside((row) => void ((row.mark = 'gives out'), (row.marks = false), (row.note = 'Named in words only, as a test of the rule.')))).toEqual([]);
    expect(beside((row) => void (row.today = { says: 'A text of today, made up, says another thing of the sheet.', source: 'nobody: the chapter on the sheet' })).join('\n')).toMatch(/is marked "works" and "differs"|is marked "differs" and "works"/);
    expect(beside((row) => void ((row.mark = 'gives out'), (row.active = [{ from: 90, to: 10 }]))).join('\n')).toMatch(/one part, one mark/);
    expect(beside((row) => void ((row.mark = 'gives out'), (row.active = [{ from: 39.7, to: 39.9 }]))).join('\n')).toMatch(/one part, one mark/);
    // Marks of its own or colours of its own, not both.
    expect(
      marked((p) => {
        p.rows[0]!.mark = 'takes up';
        p.colours = [{ name: 'Made up', colour: 'blue', parts: [p.takesPart[0]!.parts[0]!], says: 'A colour made up for the tests, and it stands for nothing.', source: 'builder: made up for the tests' }];
      }).join('\n'),
    ).toMatch(/a process has the one or the other/);
  });

  it('let a round be played in another time than life\'s, if its file says life\'s time in words', () => {
    expect(faults(changed((p) => void (p.round.life = 'In life this takes about four hours.')))).toEqual([]);
    expect(faults(changed((p) => void (p.round.life = 'Hours.'))).join('\n')).toMatch(/"life" says life's time/);
  });
});

describe('the files of the processes', () => {
  it('have ids of their own, also against the predefined movements: one key of a link opens either', () => {
    const ids = [...ANIMATIONS, ...PROCESSES].map((file) => file.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  for (const process of PROCESSES) {
    it(`${process.id} keeps every rule`, () => {
      expect(faults(process)).toEqual([]);
    });
  }

  // Criterion P12: the example of the guide is a file that keeps every rule.
  it('are what the guide\'s example is: read from the page, it keeps every rule', () => {
    const guide = readFileSync(join(__dirname, '..', 'docs', 'dev', 'add-a-process.md'), 'utf8');
    const blocks = [...guide.matchAll(/```json\r?\n([\s\S]*?)```/g)].map((match) => match[1]!);
    expect(blocks.length).toBe(1);
    const example = JSON.parse(blocks[0]!) as Process;
    expect(faults(example)).toEqual([]);
    expect([...ANIMATIONS, ...PROCESSES].map((file) => file.id)).not.toContain(example.id);
    // It shows each thing the page explains: a group drawn see-through, a row that marks nothing, a text of today, a held shift, a follow.
    expect(example.takesPart.some((entry) => entry.seeThrough)).toBe(true);
    expect(example.rows.some((row) => row.marks === false && row.today)).toBe(true);
    expect(example.changes.map((change) => change.kind)).toEqual(['shift', 'follow']);
    expect(example.changes[0]!.kind === 'shift' && example.changes[0]!.held).toBeTruthy();
  });

  it('are opened by the link\'s key of the movements', () => {
    expect(encodeState({ stride: { id: 'made-up', at: 35 } })).toBe('stride=made-up:35');
    expect(decodeState('#stride=made-up:35').stride).toEqual({ id: 'made-up', at: 35 });
  });
});

// Criterion P2 for quiet breathing: the parts that Gray's passages name, as the workspace's notes list them
// (docs/workstreams/archive/2026/2026-12-16-feat-processes/sources.md), written out here from the model's names and not from the file.
describe('quiet breathing', () => {
  const breathing = PROCESSES.find((p) => p.id === 'breathing')!;
  const ORD = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'];
  const both = (f: (side: string) => string[]) => ['left', 'right'].flatMap(f);
  const named = [
    'diaphragm',
    'pericardium',
    'stomach',
    ...['ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix'].map((n) => `hepatovenous segment ${n}`),
    'caudate lobe of liver',
    ...both((side) => ORD.map((o) => `${side} ${o} rib`)),
    ...both((side) => ORD.slice(0, 7).map((o) => `${side} ${o} costal cartilage`)),
    ...both((side) => ORD.slice(7, 10).map((o) => `${side} costal cartilage of ${o} rib`)),
    'manubrium',
    'body of sternum',
    ...both((side) => [`${side} quadratus lumborum muscle`]),
    'superior lobe of left lung',
    'inferior lobe of left lung',
    'superior lobe of right lung',
    'middle lobe of right lung',
    'inferior lobe of right lung',
    'external intercostal muscle',
    'internal intercostal muscle',
    ...both((side) => [`${side} rectus abdominis muscle`, `${side} external oblique`, `${side} internal abdominal oblique muscle`, `${side} transversus abdominis muscle`]),
  ];
  const inModel = new Set(index.parts.map((part) => part.name));
  const taking = new Set(takingPart(breathing));

  it('names under "takes part" every part that the text names and the model has', () => {
    for (const name of named) expect(inModel.has(name), `${name} is in the model`).toBe(true);
    expect(named.filter((name) => !taking.has(name))).toEqual([]);
    // Beyond the text's own list the file has the spleen and the heart's parts, and says so at their entries.
    const beyond = [...taking].filter((name) => !named.includes(name));
    expect(beyond.filter((name) => name !== 'spleen' && index.parts.find((part) => part.name === name)!.group !== 'heart')).toEqual([]);
    expect(beyond).toContain('spleen');
  });

  it('moves and marks only parts that take part, and draws solid the diaphragm and the lungs alone', () => {
    for (const change of breathing.changes) expect(change.parts.filter((name) => !taking.has(name))).toEqual([]);
    for (const row of breathing.rows) expect(row.parts.filter((name) => !taking.has(name))).toEqual([]);
    expect(takingPart(breathing, 'solid').sort()).toEqual(
      ['diaphragm', 'inferior lobe of left lung', 'inferior lobe of right lung', 'middle lobe of right lung', 'superior lobe of left lung', 'superior lobe of right lung'].sort(),
    );
    // What a change moves: the diaphragm, the lobes, and what the dome carries.
    expect(movedAlong(breathing)).toEqual([]);
  });

  it('is deepest where breathing in ends, by the file, and marks the diaphragm there and nothing else', () => {
    const end = breathing.phases.find((phase) => phase.id === 'in')!.to;
    expect(end).toBe(43);
    let deepest = 0;
    for (let at = 0; at <= 100; at += 0.5) if (curveValue(breathing.curves[0]!, at) > curveValue(breathing.curves[0]!, deepest)) deepest = at;
    expect(deepest).toBe(end);
    expect(curveValue(breathing.curves[0]!, end)).toBe(1);
    expect(curveValue(breathing.curves[0]!, 0)).toBe(0);
    // The curve rises all through breathing in and falls all through breathing out.
    for (let at = 0.5; at <= 100; at += 0.5) {
      const step = curveValue(breathing.curves[0]!, at) - curveValue(breathing.curves[0]!, at - 0.5);
      if (at <= end) expect(step, `at ${at}`).toBeGreaterThan(0);
      else expect(step, `at ${at}`).toBeLessThan(0);
    }
    const marked = (at: number) => rowsAt(breathing, at).filter((row) => row.marks !== false).flatMap((row) => row.parts);
    expect(marked(20)).toEqual(['diaphragm']);
    expect(marked(70)).toEqual([]);
    const shift = breathing.changes[0]!;
    expect(shift.kind === 'shift' && shift.millimetres).toBe(12.5);
  });

  it('gives breathing out by the belly\'s muscles as where 1918 and today differ, and marks none of their parts', () => {
    const belly = breathing.rows.find((row) => row.name.includes('belly'))!;
    expect(belly.today?.source).toMatch(/^statpearls: /);
    expect(belly.marks).toBe(false);
    expect(marksOf(breathing)).toEqual(['works', 'differs']);
    // The intercostal muscles' row carries the same mark: Gray has them probably not move the ribs, the text of today has the outer ones raise them.
    const between = breathing.rows.find((row) => row.name === 'The intercostal muscles')!;
    expect(between.today?.source).toMatch(/^statpearls: /);
    expect(between.marks).toBe(false);
    expect(between.source).toMatch(/^gray: p\. 407/);
    expect(breathing.rows.filter((row) => row.today).map((row) => row.name)).toHaveLength(2);
    // The second look of the handover, with the intercostal sheets marked, is not in the app.
    expect(PROCESSES.map((p) => p.id)).not.toContain('breathing-marked');
  });

  it('keeps every note in the panel to three sentences', () => {
    for (const row of breathing.rows) if (row.note) expect(sentencesOf(row.note), row.name).toBeLessThanOrEqual(3);
  });
});

// Criterion P2 for the deep breath: what Gray's passage names, in the order of the workspace's notes
// (docs/workstreams/archive/2026/2026-12-16-feat-processes/sources.md), written out here and not taken from the file.
describe('a deep breath', () => {
  const deep = PROCESSES.find((p) => p.id === 'deep-breath')!;
  const quiet = PROCESSES.find((p) => p.id === 'breathing')!;
  const ORD = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'];
  const both = (f: (side: string) => string[]) => ['left', 'right'].flatMap(f);
  const ribs = both((side) => ORD.map((o) => `${side} ${o} rib`));
  const cartilages = [...both((side) => ORD.slice(0, 7).map((o) => `${side} ${o} costal cartilage`)), ...both((side) => ORD.slice(7, 10).map((o) => `${side} costal cartilage of ${o} rib`))];
  const sternum = ['manubrium', 'body of sternum', 'xiphoid process'];
  const taking = new Set(takingPart(deep));
  type Turn = Extract<Process['changes'][number], { kind: 'turn' }>;
  const turns = deep.changes.filter((change): change is Turn => change.kind === 'turn');

  // The human's word of 2026-12-16, through the owner session: the paper's angles of the ribs in the app as facts, with the paper named.
  it('is written from Gray, and takes from the paper of 2001 the ribs\' angles alone', () => {
    expect(Object.keys(deep.sources)).toEqual(['gray', 'wilson']);
    expect(deep.sources.wilson).toMatch(/^Wilson, Legrand, Gevenois and De Troyer, .*2001.*no copy is kept/);
    // What cites the paper: the ribs' two turns and the line of "Not shown" on what it measured. Nothing else.
    const citing = [...deep.changes.map((change) => change.source), ...deep.notShown.map((entry) => entry.source), ...deep.rows.map((row) => row.source), ...deep.takesPart.map((entry) => entry.source)].filter((source) => source.startsWith('wilson:'));
    expect(citing).toHaveLength(3);
    for (const row of deep.rows) expect(row.source, row.name).toMatch(/^gray: p\. 40[78]/);
    for (const entry of deep.takesPart) expect(entry.source, entry.name).toMatch(/^gray: /);
  });

  it('has the rows of the notes\' list in its order, the diaphragm first, and every muscle of the chest\'s wall in words', () => {
    expect(deep.rows.map((row) => row.name)).toEqual([
      'The diaphragm',
      'Trapezius, serratus anterior, the pectoral muscles and latissimus dorsi',
      'The scalene muscles',
      'The sternocleidomastoid muscles',
      'The front muscles of the belly, in breathing in',
      'The deeper muscles of the back',
      "The muscles of the front and the side of the belly's wall, in breathing out",
      'The serrati posteriores inferiores and the transversus thoracis',
    ]);
    // The diaphragm alone is marked; every other row names no part, and its note says that it stands in words.
    expect(deep.rows.filter((row) => row.parts.length > 0).map((row) => row.name)).toEqual(['The diaphragm']);
    for (const row of deep.rows.slice(1)) {
      expect(row.note, row.name).toMatch(/^Named in words and not marked/);
      expect(sentencesOf(row.note!), row.name).toBeLessThanOrEqual(3);
    }
    const inPhase = (id: string) => deep.rows.filter((row) => row.active.every((stretch) => stretch.from === deep.phases.find((phase) => phase.id === id)!.from && stretch.to === deep.phases.find((phase) => phase.id === id)!.to));
    expect(inPhase('in').length).toBe(6);
    expect(inPhase('out').length).toBe(2);
  });

  it('names under "takes part" the ribs, their cartilages, the breastbone and the collarbones, drawn solid, and no muscle but the diaphragm', () => {
    for (const name of [...ribs, ...cartilages, ...sternum, 'left clavicle', 'right clavicle', 'diaphragm']) expect(taking.has(name), name).toBe(true);
    const solid = new Set(takingPart(deep, 'solid'));
    for (const name of [...ribs, ...cartilages, ...sternum, 'left clavicle', 'right clavicle', 'diaphragm']) expect(solid.has(name), name).toBe(true);
    const muscles = [...taking].filter((name) => index.parts.find((part) => part.name === name)!.layer === 'muscles');
    expect(muscles).toEqual(['diaphragm']);
    expect(movedAlong(deep)).toEqual([]);
    // What lies under the dome and the heart are the quiet breath's own lists.
    const entry = (process: Process, start: string) => process.takesPart.find((e) => e.name.startsWith(start))!.parts;
    expect(entry(deep, 'What lies under the dome')).toEqual(entry(quiet, 'What lies under the dome'));
    expect(entry(deep, 'The heart')).toEqual(entry(quiet, 'The heart'));
  });

  it('moves the breastbone and the dome by Gray\'s numbers, each cited to its page', () => {
    const shifts = deep.changes.filter((change) => change.kind === 'shift');
    expect(shifts.map((change) => [change.parts.join(), change.direction, change.millimetres, change.source.slice(0, 12)])).toEqual([
      [sternum.join(), 'up', 30, 'gray: p. 408'],
      [sternum.join(), 'forward', 14, 'gray: p. 408'],
      ['diaphragm', 'down', 30, 'gray: p. 407'],
    ]);
    // The sheet is held by what holds it in the quiet breath; the band is the builder's and says so.
    const held = shifts[2]!.held!;
    expect(held.by).toEqual(quiet.changes.find((change) => change.kind === 'shift')!.held!.by);
    expect(held.source).toMatch(/^builder: /);
    expect(held.to).toBeGreaterThan(40);
  });

  // The paper's change of each rib's plane, ribs two to nine, forward and sideways, as goal 7's notes give them
  // (docs/workstreams/archive/2026/2026-12-16-feat-processes/sources.md), written out here and not taken from the file.
  const PUMP = [14.3, 11.4, 10.7, 9.6, 9.4, 7.9, 7.9, 6.0];
  const BUCKET = [13.7, 13.3, 10.1, 8.9, 6.9, 6.6, 6.2, 6.3];
  it('turns every rib but the last twice about its end at the spine, by the paper\'s angles, first forward and then sideways', () => {
    const [pump, bucket, ...collar] = turns;
    const turned = ORD.slice(0, 11).flatMap((o) => [`left ${o} rib`, `right ${o} rib`]);
    for (const turn of [pump!, bucket!]) {
      expect(turn.parts).toEqual(turned);
      expect(turn.hinge.by).toEqual(ORD.map((o) => `${o} thoracic vertebra`));
      for (const [n, group] of turn.each.entries()) expect(group.parts).toEqual([`left ${ORD[n]} rib`, `right ${ORD[n]} rib`]);
      // Every angle stands in the panel's line, as a learner reads it.
      for (const value of new Set(turn.each.map((group) => group.degrees))) expect(turn.says).toContain(String(value));
      // The line of the turn is the builder's, and the source says so.
      expect(turn.source).toMatch(/^wilson: Table 1, .*the builder's.*the line of the turn/);
    }
    expect([pump!.about, pump!.far, bucket!.about, bucket!.far]).toEqual(['left', 'up', 'forward', 'up']);
    // Ribs two to nine by the paper; the first as the second, the tenth as the ninth, the eleventh by half of the tenth.
    for (const [turn, table] of [[pump!, PUMP], [bucket!, BUCKET]] as const) {
      const degrees = turn.each.map((group) => group.degrees);
      expect(degrees.slice(1, 9)).toEqual(table);
      expect(degrees[0]).toBe(table[0]);
      expect(degrees[9]).toBe(table[7]);
      expect(degrees[10]).toBeCloseTo(table[7]! / 2, 10);
    }
    expect(pump!.says).toMatch(/The twelfth stands still/);
    // Both turns come before the cartilages follow the ribs, and the sideways turn right after the forward one.
    const at = (change: Process['changes'][number]) => deep.changes.indexOf(change);
    expect(at(bucket!)).toBe(at(pump!) + 1);
    const firstFollow = deep.changes.findIndex((change) => change.kind === 'follow');
    expect(at(bucket!)).toBeLessThan(firstFollow);
    // The collarbones: two turns about the end at the shoulder blade, and the line says that this is the drawing's way.
    expect(collar.map((turn) => [turn.parts.join(), turn.hinge.by.join(), turn.about, turn.far])).toEqual([
      ['left clavicle,right clavicle', 'left scapula,right scapula', 'forward', 'up'],
      ['left clavicle,right clavicle', 'left scapula,right scapula', 'up', 'forward'],
    ]);
    expect(collar[0]!.says).toMatch(/drawing's way and not a text's/);
    for (const turn of collar) expect(turn.source).toMatch(/^builder: /);
  });

  it('is deepest at the middle of the breath, marks the diaphragm in breathing in alone, and is not played in life\'s time', () => {
    expect(curveValues(deep, 0).depth).toBe(0);
    expect(curveValues(deep, 50).depth).toBe(1);
    for (let at = 0; at < 100; at += 0.5) {
      const depth = curveValues(deep, at).depth!;
      expect(depth).toBeGreaterThanOrEqual(0);
      expect(depth).toBeLessThanOrEqual(1);
      expect(rowsAt(deep, at).flatMap((row) => row.parts)).toEqual(at < 50 ? ['diaphragm'] : []);
    }
    expect(deep.round.source).toMatch(/^builder: no text read gives the time/);
    expect(deep.round.life).toBeDefined();
    for (const phase of deep.phases) expect(phase.source).toMatch(/^builder: /);
    expect(marksOf(deep)).toEqual(['works']);
  });

  it('says what it leaves out: the widening, whose the angles are, and the muscles and the skin over the ribs', () => {
    const notShown = deep.notShown.map((entry) => entry.says).join('\n');
    expect(notShown).toMatch(/26 millimetres/);
    // What the paper measured, and what of the ribs' turns is this app's.
    expect(notShown).toMatch(/lying on their backs/);
    expect(notShown).toMatch(/does not say where a rib's axis stands/);
    expect(notShown).toMatch(/muscles of the chest's wall, which in life rise with the ribs/);
    expect(notShown).toMatch(/so do the skin and the nerves and vessels between the ribs where their layers are switched on/);
    // The diaphragm lies in the layer of the muscles, so the file switches it on, draws faint what takes no part, and says why.
    expect(deep.layers).toEqual(['skeleton', 'muscles', 'organs']);
    expect(deep.faint?.says).toMatch(/muscles that lie over the chest/);
    expect(deep.faint?.says).toMatch(/because the model keeps the diaphragm in it/);
    // The organs under the dome and the heart are drawn out of shape, and each one's line says so.
    const follows = deep.changes.filter((change) => change.kind === 'follow');
    expect(follows.find((change) => change.parts.includes('pericardium'))?.says).toMatch(/drawn pulled out of its shape/);
    expect(follows.find((change) => change.parts.includes('caudate lobe of liver'))?.says).toMatch(/drawn pulled out of its shape/);
  });
});

describe('the heart\'s beat', () => {
  const heart = PROCESSES.find((process) => process.id === 'heartbeat')!;
  // The parts that Gray's passage names and the model has, listed in the notes on the texts before the file's rows
  // were written (sources.md, "The heart's beat"): P2.
  const blood = ['left atrium', 'right atrium', 'left ventricle', 'right ventricle'].map((chamber) => `cavity of ${chamber}`);
  const walls = ['wall of left atrium', 'wall of right atrium', 'wall of ventricle'];
  const named = [
    ...blood,
    ...walls,
    ...['anterior', 'posterior', 'septal'].map((leaflet) => `${leaflet} leaflet of tricuspid valve`),
    ...['anterior', 'posterior'].map((leaflet) => `${leaflet} leaflet of mitral valve`),
    ...['anterior', 'posterior', 'septal'].map((muscle) => `${muscle} papillary muscle of right ventricle`),
    'anterolateral head of lateral papillary muscle of left ventricle',
    'lateral papillary muscle of left ventricle',
    'inferior papillary muscle of left ventricle',
    ...['left anterior', 'right anterior', 'posterior'].map((cusp) => `${cusp} cusp of pulmonary valve`),
    ...['anterior', 'left posterior', 'right posterior'].map((cusp) => `${cusp} cusp of aortic valve`),
    'pulmonary trunk',
    'ascending aorta',
    'superior vena cava',
    'inferior vena cava',
    ...['left superior', 'left inferior', 'right superior', 'right inferior'].map((vein) => `${vein} pulmonary vein`),
  ];
  const inModel = new Map(index.parts.map((part) => [part.name, part]));
  const curve = (id: string) => heart.curves.find((c) => c.id === id)!;

  it('names under "takes part" the parts of the notes\' list, each found in the model, and no other', () => {
    expect(named).toHaveLength(32);
    for (const name of named) expect(inModel.has(name), `${name} is in the model`).toBe(true);
    expect([...takingPart(heart)].sort()).toEqual([...named].sort());
    // The heart's own parts lie in the layer of organs, the vessels in theirs: the file switches both on.
    expect([...new Set(named.map((name) => inModel.get(name)!.layer))].sort()).toEqual([...heart.layers].sort());
  });

  it('draws solid the blood, the valves and the papillary muscles, and see-through the walls and the vessels', () => {
    const solid = takingPart(heart, 'solid');
    for (const name of blood) expect(solid).toContain(name);
    for (const name of [...walls, 'ascending aorta', 'pulmonary trunk', 'superior vena cava']) expect(solid).not.toContain(name);
    for (const change of heart.changes) expect(change.parts.filter((name) => !named.includes(name))).toEqual([]);
    expect(movedAlong(heart)).toEqual([]);
  });

  it('has the atria at work first and the ventricles after, by Gray\'s tenths, and never both', () => {
    expect(heart.round.seconds).toBe(0.8);
    expect(heart.phases.map((phase) => [phase.from, phase.to])).toEqual([[0, 12.5], [12.5, 50], [50, 100]]);
    for (let at = 0; at < 100; at += 0.5) {
      const working = rowsAt(heart, at).map((row) => row.name);
      const atria = working.includes('The walls of the two atria');
      const ventricles = working.includes('The wall of the two ventricles');
      expect(atria, `atria at ${at}`).toBe(at < 12.5);
      expect(ventricles, `ventricles at ${at}`).toBe(at >= 12.5 && at < 50);
      expect(atria && ventricles).toBe(false);
      // The papillary muscles work with the ventricles and are named in words only.
      expect(working.includes('The papillary muscles')).toBe(ventricles);
    }
    expect(heart.rows.find((row) => row.name === 'The papillary muscles')!.marks).toBe(false);
    for (const row of heart.rows) expect(row.source).toMatch(/^gray: /);
  });

  it('empties each chamber by its text\'s share, and has each fullest and emptiest where the file\'s phases end', () => {
    // Zhan 2016: the ventricles throw out 64 and 58 per cent. Maceira 2016: the atria give up 59 and 56 per cent in all.
    const most = { leftventricle: 0.64, rightventricle: 0.58, leftatrium: 0.59, rightatrium: 0.56 } as const;
    for (const [id, share] of Object.entries(most)) {
      const ventricle = id.endsWith('ventricle');
      let emptiest = 0;
      let fullest = 0;
      for (let at = 0; at < 100; at += 0.5) {
        const value = curveValue(curve(id), at);
        expect(value, `${id} at ${at}`).toBeGreaterThanOrEqual(0);
        expect(value, `${id} at ${at}`).toBeLessThanOrEqual(share);
        if (value > curveValue(curve(id), emptiest)) emptiest = at;
        if (value < curveValue(curve(id), fullest)) fullest = at;
      }
      expect(curveValue(curve(id), emptiest)).toBe(share);
      expect(emptiest, id).toBe(ventricle ? 50 : 12.5);
      expect(fullest, id).toBe(ventricle ? 12.5 : 50);
      expect(curve(id).keys.every((key) => key.source.startsWith(ventricle ? 'zhan: ' : 'maceira: '))).toBe(true);
    }
    // Before they contract the atria have given up 35 and 36 per cent already (Maceira, tables 1 and 6).
    expect(curveValue(curve('leftatrium'), 0)).toBe(0.35);
    expect(curveValue(curve('rightatrium'), 0)).toBe(0.36);
    // Each blood space shrinks to its own curve, and nothing else shrinks.
    const shrinks = heart.changes.filter((change) => change.kind === 'shrink');
    expect(shrinks.map((change) => [change.curve, change.parts])).toEqual([
      ['leftatrium', ['cavity of left atrium']],
      ['rightatrium', ['cavity of right atrium']],
      ['leftventricle', ['cavity of left ventricle']],
      ['rightventricle', ['cavity of right ventricle']],
    ]);
  });

  it('marks no part: the walls stay see-through through the whole beat, and the marked way is out of the app', () => {
    for (let at = 0; at < 100; at += 0.5) expect(rowsAt(heart, at).filter((row) => row.marks !== false)).toEqual([]);
    expect(marksOf(heart)).toEqual([]);
    for (const row of heart.rows) expect(row.note).toMatch(/^Named in words and not marked/);
    // Nothing in the file says that a wall is drawn in a mark's colour.
    expect(JSON.stringify([heart.takesPart, heart.rows])).not.toMatch(/mark's colour|mark is not seen|marked apart/);
    // No second look is left in the app: a link with the old key opens nothing.
    expect(PROCESSES.map((process) => process.id)).not.toContain('heartbeat-plain');
  });

  it('draws the blood that comes from the body blue and the blood that comes from the lungs red, and says that the blue is a convention', () => {
    const colours = heart.colours!;
    expect(colours.map((entry) => [entry.name, entry.colour])).toEqual([
      ['Blood from the body', 'blue'],
      ['Blood from the lungs', 'red'],
    ]);
    // Gray, p. 497: the right half holds the blood that the veins bring from the body and the pulmonary arteries carry on;
    // the left half the blood that the pulmonary veins bring from the lungs and the aorta carries on.
    expect([...colours[0]!.parts].sort()).toEqual(['cavity of right atrium', 'cavity of right ventricle', 'inferior vena cava', 'pulmonary trunk', 'superior vena cava']);
    expect([...colours[1]!.parts].sort()).toEqual(
      ['ascending aorta', 'cavity of left atrium', 'cavity of left ventricle', ...['left inferior', 'left superior', 'right inferior', 'right superior'].map((vein) => `${vein} pulmonary vein`)].sort(),
    );
    // Every blood space and every vessel of the file has a colour; the walls, the valves and the papillary muscles have none.
    const coloured = colours.flatMap((entry) => entry.parts);
    expect(coloured).toHaveLength(12);
    for (const name of walls) expect(coloured).not.toContain(name);
    expect(colours[0]!.says).toMatch(/convention of drawing: in life this blood is dark red/);
    for (const entry of colours) expect(entry.source).toMatch(/^gray: p\. 497/);
    // What takes no part is drawn fainter, by the builder's eye.
    expect(heart.faint!.source).toMatch(/^builder: /);
    // The beat does not switch the muscles on: every part that takes part lies in the organs or the vessels.
    expect(heart.layers).not.toContain('muscles');
  });

  it('keeps every note in the panel to three sentences', () => {
    for (const row of heart.rows) if (row.note) expect(sentencesOf(row.note), row.name).toBeLessThanOrEqual(3);
  });
});

describe('after a meal', () => {
  const meal = PROCESSES.find((process) => process.id === 'after-a-meal')!;
  const inModel = new Map(index.parts.map((part) => [part.name, part]));
  // Criterion P7. The order in which the organs come to work, as the notes on the texts list it from Gray and from
  // the review of 2021, saved before the file's rows were written (sources.md, "The order in which the organs come to
  // work"): its eleven lines, the second in the file's two rows.
  const order = [
    'The stomach',
    'The duodenum, with the bile and the pancreas\'s juice',
    'The jejunum and the ileum',
    'The portal vein',
    'The pancreas, after the meal',
    'The liver, after the meal',
    'The skeletal muscles, after the meal',
    'The brain',
    'The pancreas, in the fasting state',
    'The liver, in the fasting state',
    'The kidneys, in the fasting state',
    'The skeletal muscles, in the fasting state',
  ];

  it('has the organs come to work in the order of the notes\' list', () => {
    const marking = meal.rows.filter((row) => row.parts.length > 0);
    expect(marking.map((row) => row.name)).toEqual(order);
    // But for the brain, which works through the whole round, no row begins before the one above it.
    const begins = marking.filter((row) => row.name !== 'The brain').map((row) => row.active[0]!.from);
    for (let k = 1; k < begins.length; k++) expect(begins[k]!, order[k]).toBeGreaterThanOrEqual(begins[k - 1]!);
    expect(meal.rows.find((row) => row.name === 'The brain')!.active).toEqual([{ from: 0, to: 100 }]);
    // The meal's way comes to work inside the first part of the round, the storing inside the second, the giving back inside the third.
    const [way, fed, fasting] = meal.phases;
    for (const row of marking.slice(0, 4)) expect(row.active[0]!.from, row.name).toBeLessThan(way!.to);
    for (const row of marking.slice(4, 7)) expect(row.active[0]!.from >= fed!.from && row.active[0]!.to <= fed!.to, row.name).toBe(true);
    for (const row of marking.slice(8)) expect(row.active, row.name).toEqual([{ from: fasting!.from, to: fasting!.to }]);
  });

  it('finds every part of its rows in the model and under "takes part", and names no part that no row marks', () => {
    const taking = takingPart(meal);
    for (const name of taking) expect(inModel.has(name), name).toBe(true);
    const marked = new Set(meal.rows.flatMap((row) => row.parts));
    expect([...marked].sort()).toEqual([...taking].sort());
    expect(marksOf(meal)).toEqual(['works', 'takes up', 'gives out']);
  });

  it('moves nothing, and is not played in life\'s time', () => {
    expect(meal.changes).toEqual([]);
    expect(meal.curves).toEqual([]);
    expect(meal.round.life).toMatch(/^about twelve hours/);
    expect(meal.round.source).toMatch(/^builder: /);
    for (const phase of meal.phases.slice(0, 2)) expect(phase.source).toMatch(/^builder: /);
  });

  it('keeps the body\'s fat in words: two rows without a part, and no omentum', () => {
    const fat = meal.rows.filter((row) => row.name.startsWith('The body\'s fat'));
    expect(fat.map((row) => [row.parts.length, row.marks])).toEqual([[0, false], [0, false]]);
    for (const row of fat) expect(row.source).toMatch(/^dimitriadis: /);
    expect(JSON.stringify(meal)).not.toMatch(/omentum/);
    expect(meal.notShown[0]!.says).toMatch(/the model has no body fat as a part/);
  });

  it('marks the skeletal muscles on the arms and the legs only, and of the brain no space', () => {
    const muscles = meal.takesPart.find((entry) => entry.name.startsWith('The skeletal muscles'))!.parts;
    expect(muscles).toHaveLength(180);
    for (const name of muscles) {
      const part = index.parts.find((p) => p.name === name)!;
      expect(part.group, name).toBe('muscle');
      const middle = [(part.min[0]! + part.max[0]!) / 2, (part.min[1]! + part.max[1]!) / 2];
      expect(middle[1]! < 0.83 || Math.abs(middle[0]!) > 0.17, name).toBe(true);
    }
    for (const trunk of ['diaphragm', 'left rectus abdominis muscle', 'sternocostal part of left pectoralis major', 'right gluteus maximus', 'left latissimus dorsi muscle']) {
      expect(inModel.has(trunk), trunk).toBe(true);
      expect(muscles).not.toContain(trunk);
    }
    expect(meal.drawing!.some((line) => /arms and the legs only/.test(line.says) && line.source.startsWith('builder: '))).toBe(true);
    const brain = meal.takesPart.find((entry) => entry.name === 'The brain')!.parts;
    expect(brain).toHaveLength(86);
    for (const name of brain) expect(name).not.toMatch(/ventricle|aqueduct|central canal|foramen|fossa|choroid plexus/);
    for (const name of brain) expect(inModel.get(name)!.group).toBe('brain');
  });

  it('gives every row a text and keeps every note to three sentences', () => {
    for (const row of meal.rows) {
      expect(row.source, row.name).toMatch(/^(gray|dimitriadis): /);
      if (row.note) expect(sentencesOf(row.note), row.name).toBeLessThanOrEqual(3);
    }
    for (const entry of meal.takesPart) expect(entry.source, entry.name).toMatch(/^(gray|dimitriadis): /);
  });

  // The owner session's repair of 2026-12-16: the two states are told apart by two marks, read from each row's own text.
  it('marks what takes up or stores in one colour and what gives out in another, each row by its text', () => {
    const byName = Object.fromEntries(meal.rows.map((row) => [row.name, markOf(row)]));
    expect(byName).toEqual({
      // The owner session, 2026-12-16: a stomach that holds the meal does not store what the body will use.
      'The stomach': 'works',
      "The duodenum, with the bile and the pancreas's juice": 'works',
      'The jejunum and the ileum': 'takes up',
      'The portal vein': 'works',
      'The pancreas, after the meal': 'gives out',
      'The liver, after the meal': 'takes up',
      'The skeletal muscles, after the meal': 'takes up',
      "The body's fat, after the meal": 'takes up',
      'The brain': 'takes up',
      'The pancreas, in the fasting state': 'gives out',
      'The liver, in the fasting state': 'gives out',
      'The kidneys, in the fasting state': 'gives out',
      'The skeletal muscles, in the fasting state': 'works',
      "The body's fat, in the fasting state": 'gives out',
    });
    // A word of the mark stands in the row's own text: "stores", "stored", "absorbed" or "take" for the one, "give" for the other.
    for (const row of meal.rows) {
      if (row.mark === 'takes up') expect(row.does, row.name).toMatch(/stor(es|ed)|absorbed|take/);
      if (row.mark === 'gives out') expect(row.does, row.name).toMatch(/gives? out/);
    }
    expect(marksOf(meal)).toEqual(['works', 'takes up', 'gives out']);
    // The two states at a glance: the liver in the one mark in the fed state and in the other in the fasting state.
    const liver = (at: number) => rowsAt(meal, at).filter((row) => row.name.startsWith('The liver')).map(markOf);
    expect(liver(40)).toEqual(['takes up']);
    expect(liver(80)).toEqual(['gives out']);
    expect(liver(10)).toEqual([]);
  });
});

