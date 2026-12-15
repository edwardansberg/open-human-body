import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ANIMATIONS, type AnimationKey } from '../src/content/animations';
import { LOOKS, PROCESSES, type Process } from '../src/content/processes';
import { curveValue, curveValues, DIRECTIONS, ledBy, movedAlong, processFaults, roundPhaseAt, rowsAt, takingPart } from '../src/model/process';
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

  it('let a round be played in another time than life\'s, if its file says life\'s time in words', () => {
    expect(faults(changed((p) => void (p.round.life = 'In life this takes about four hours.')))).toEqual([]);
    expect(faults(changed((p) => void (p.round.life = 'Hours.'))).join('\n')).toMatch(/"life" says life's time/);
  });
});

describe('the files of the processes', () => {
  it('have ids of their own, also against the predefined movements: one key of a link opens either', () => {
    const ids = [...ANIMATIONS, ...PROCESSES, ...LOOKS].map((file) => file.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  for (const process of [...PROCESSES, ...LOOKS]) {
    it(`${process.id} keeps every rule`, () => {
      expect(faults(process)).toEqual([]);
    });
  }

  it('are opened by the link\'s key of the movements', () => {
    expect(encodeState({ stride: { id: 'made-up', at: 35 } })).toBe('stride=made-up:35');
    expect(decodeState('#stride=made-up:35').stride).toEqual({ id: 'made-up', at: 35 });
  });
});

// Criterion P2 for quiet breathing: the parts that Gray's passages name, as the workspace's notes list them
// (docs/workstreams/active/feat-processes/sources.md), written out here from the model's names and not from the file.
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

  it('has one other look by link, with the intercostal muscles marked', () => {
    const look = LOOKS.find((p) => p.id === 'breathing-marked')!;
    const marked = rowsAt(look, 20).filter((row) => row.marks !== false).flatMap((row) => row.parts);
    expect(marked.sort()).toEqual(['diaphragm', 'external intercostal muscle', 'internal intercostal muscle']);
    expect(look.changes).toBe(breathing.changes);
  });
});
