import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { asFile, BEND, leaving, measure, readTable, STRIDE_SECONDS, TABLE_4, UPWARD_FORCE } from '../tools/running/measures.mjs';
import measures from '../tools/running/measures.json';

// The data set's files are not in the repository, so these tests make their own small tables in the files' form:
// a header, 101 rows, the columns of 3.5 m/s for both legs.
const KINDS = ['hipAngX', 'hipAngY', 'hipAngZ', 'kneeAngX', 'kneeAngY', 'kneeAngZ', 'ankleAngX', 'ankleAngY', 'ankleAngZ',
  'hipMomX', 'hipMomY', 'hipMomZ', 'kneeMomX', 'kneeMomY', 'kneeMomZ', 'ankleMomX', 'ankleMomY', 'ankleMomZ',
  'grfX', 'grfY', 'grfZ', 'hipPow', 'kneePow', 'anklePow'];

interface Leg { hip: (p: number) => number; knee: (p: number) => number; ankle: (p: number) => number; stance: number; force?: (p: number) => string }

function fileOf(right: Leg, left: Leg, options: { missing?: string; newline?: string } = {}): string {
  const missing = options.missing ?? 'NaN';
  const names = ['PercGcycle', ...['R', 'L'].flatMap((side) => KINDS.map((kind) => `${side}${kind}35`))];
  const rows = Array.from({ length: 101 }, (_, p) => {
    const cells = [String(p)];
    for (const leg of [right, left]) {
      for (const kind of KINDS) {
        if (kind === 'hipAngZ') cells.push(String(leg.hip(p)));
        else if (kind === 'kneeAngZ') cells.push(String(leg.knee(p)));
        else if (kind === 'ankleAngZ') cells.push(String(leg.ankle(p)));
        else if (kind === 'grfY') cells.push(leg.force ? leg.force(p) : p < leg.stance ? String(20) : missing);
        else if (kind.startsWith('grf')) cells.push(p < leg.stance ? '0.5' : missing);
        else cells.push('0');
      }
    }
    return cells.join('\t');
  });
  return [names.join('\t'), ...rows].join(options.newline ?? '\n') + (options.newline ?? '\n');
}

const leg = (shift: number, stance: number): Leg => ({ hip: (p) => 20 + shift + p / 10, knee: () => 30 + shift, ankle: () => -5 + shift, stance });

describe('the tool that works the measures of running out of the data set', () => {
  it('reads a table by its header, with either way of writing a missing number and either line end', () => {
    const table = readTable('a\tb\r\n1\tNaN\r\n2\t\r\n3\t4.5e0\r\n');
    expect(table.names).toEqual(['a', 'b']);
    expect(table.rows).toBe(3);
    expect(table.columns.a).toEqual([1, 2, 3]);
    expect(table.columns.b[0]).toBeNaN();
    expect(table.columns.b[1]).toBeNaN();
    expect(table.columns.b[2]).toBe(4.5);
  });

  it('takes a foot to have left the ground at the first per cent without a force', () => {
    expect(leaving([5, 20, 9, NaN, NaN])).toBe(3);
    // A force that comes back at the last row, as the later files have it, does not move it.
    expect(leaving([5, 20, 9, NaN, 5])).toBe(3);
    // A force that never ends says nothing.
    expect(leaving([5, 20, 9])).toBeNaN();
  });

  it('takes the mean of a runner over the two legs and the mean of the data set over the runners', () => {
    const m = measure({
      'RBDS001processed.txt': fileOf(leg(0, 36), leg(2, 38)),
      'RBDS002processed.txt': fileOf(leg(10, 30), leg(10, 30), { missing: '', newline: '\r\n' }),
    });
    expect(m.runners).toBe(2);
    expect(m.leftOut).toEqual([]);
    expect(m.forceLeftOut).toEqual([]);
    // Runner 1: the legs' mean is 21 above the ramp; runner 2: 30. The data set: 25.5.
    expect(m.hip.mean[0]).toBeCloseTo(25.5, 6);
    expect(m.hip.mean).toHaveLength(100);
    expect(m.hip.greatest).toEqual({ degrees: 35.4, at: 99 });
    expect(m.knee.mean[40]).toBeCloseTo((31 + 40) / 2, 6);
    expect(m.ankle.mean[40]).toBeCloseTo((-4 + 5) / 2, 6);
    // Each runner's own greatest: the mean of the legs' greatest, over the whole 101 rows.
    expect(m.hip.eachRunnersGreatest.mean).toBeCloseTo((31 + 40) / 2, 6);
    // The foot has left at 36 and 38 in runner 1, at 30 in runner 2.
    expect(m.leaving.mean).toBe(33.5);
    expect(m.leaving.least).toBe(30);
    expect(m.leaving.greatest).toBe(37);
  });

  it('leaves out the force of a leg that holds no force as the paper describes it, and keeps its angles', () => {
    const odd: Leg = { ...leg(0, 36), force: () => '1524.15' };
    const m = measure({ 'RBDS036processed.txt': fileOf(leg(0, 36), odd) });
    expect(m.runners).toBe(1);
    expect(m.forceLeftOut).toEqual(['RBDS036processed.txt, left leg']);
    expect(m.leaving.mean).toBe(36);
    expect(m.hip.mean[0]).toBeCloseTo(20, 6);
    expect(Math.max(...m.upwardForce.mean)).toBe(20);
  });

  it('leaves a runner out whose leg has a gap in an angle, and says so', () => {
    const gap: Leg = { ...leg(0, 36), knee: (p) => (p === 50 ? NaN : 30) };
    const m = measure({ 'RBDS001processed.txt': fileOf(leg(0, 36), leg(0, 36)), 'RBDS002processed.txt': fileOf(leg(0, 36), gap) });
    expect(m.runners).toBe(1);
    expect(m.leftOut).toHaveLength(1);
    expect(m.leftOut[0]).toContain('RBDS002processed.txt');
  });

  it('refuses a file that is not in the form of the data set', () => {
    expect(() => measure({ 'RBDS001processed.txt': 'a\tb\n1\t2\n' })).toThrow(/rows/);
  });

  it('writes a file of means with the credit and no runner in it', () => {
    const file = asFile(measure({ 'RBDS001processed.txt': fileOf(leg(0, 36), leg(2, 38)) }));
    expect(file.credit).toContain('10.6084/m9.figshare.4543435');
    expect(file.credit).toContain('CC BY 4.0');
    expect(JSON.stringify(file)).not.toContain('RBDS');
    expect(file.hip.column).toBe(BEND.hip);
    expect(file.upwardForce.column).toBe(UPWARD_FORCE);
  });
});

describe('the measures of running that are in the repository', () => {
  it('name the data set, its licence and what was changed', () => {
    expect(measures.credit).toContain('Fukuchi');
    expect(measures.credit).toContain('https://doi.org/10.6084/m9.figshare.4543435');
    expect(measures.credit).toContain('CC BY 4.0');
    expect(measures.credit).toContain('Changes:');
    expect(measures.speed).toBe(3.5);
    expect(measures.runners).toBe(39);
  });

  it('have their credit where the app and the repository credit their other sources', () => {
    // The file of running itself, the About dialog, the licence file and the list of downloads: each names the
    // authors, where the data is, its licence and that it was changed.
    const root = join(__dirname, '..');
    const read = (path: string) => readFileSync(join(root, path), 'utf8').replace(/\s+/g, ' ');
    const running = JSON.parse(readFileSync(join(root, 'src/content/animations/running.json'), 'utf8')) as { sources: Record<string, string> };
    // Of each document only the part on this data set is read, so that another source's words cannot stand in.
    const part = (text: string, from: string, to?: string) => {
      const start = text.indexOf(from);
      expect(start, from).toBeGreaterThan(-1);
      const end = to ? text.indexOf(to, start) : -1;
      return text.slice(start, end > start ? end : undefined);
    };
    const places = {
      'running.json': running.sources.fukuchi!,
      'the About dialog': part(read('index.html'), 'id="about-movements"', '</ul>'),
      'DATA-LICENSE.md': part(read('DATA-LICENSE.md'), '## `tools/running/measures.json`', '## The legs, the arms'),
      'docs/data-sources.md': part(read('docs/data-sources.md'), '### The running data set', '### The running legs'),
    };
    for (const [place, text] of Object.entries(places)) {
      expect(text, place).toContain('Reginaldo K. Fukuchi, Claudiane A. Fukuchi and Marcos Duarte');
      expect(text, place).toContain('A public dataset of running biomechanics and the effects of running speed on lower extremity kinematics and kinetics');
      expect(text, place).toContain('https://doi.org/10.6084/m9.figshare.4543435.v5');
      expect(text, place).toContain('https://creativecommons.org/licenses/by/4.0/');
      expect(text, place).toMatch(/CC BY 4\.0|Creative Commons Attribution 4\.0 International/);
      // Goal 13: the drawn legs are one runner's, and these means stand beside them as a comparison.
      expect(text, place).toMatch(/[Uu]sed for comparison/);
      expect(text, place).toMatch(/mean over (the|39) runners and both legs/);
    }
  });

  it('have beside them the credit of the arms\' study, in the same four places', () => {
    const root = join(__dirname, '..');
    const read = (path: string) => readFileSync(join(root, path), 'utf8').replace(/\s+/g, ' ');
    const running = JSON.parse(readFileSync(join(root, 'src/content/animations/running.json'), 'utf8')) as { sources: Record<string, string> };
    const part = (text: string, from: string, to: string) => {
      expect(text.indexOf(from), from).toBeGreaterThan(-1);
      return text.slice(text.indexOf(from), text.indexOf(to, text.indexOf(from)));
    };
    const about = read('index.html');
    const places = {
      'running.json': running.sources.hamner!,
      'the About dialog': part(about, 'https://simtk.org/projects/nmbl_running', '</li>'),
      'DATA-LICENSE.md': part(read('DATA-LICENSE.md'), '## The legs, the arms', '## The texts'),
      'docs/data-sources.md': part(read('docs/data-sources.md'), '### The running legs, arms', '## Software'),
    };
    for (const [place, text] of Object.entries(places)) {
      expect(text, place).toContain('Samuel R. Hamner and Scott L. Delp');
      expect(text, place).toContain('Muscle contributions to fore-aft and vertical body mass center accelerations over a range of running speeds');
      expect(text, place).toContain('https://simtk.org/projects/nmbl_running');
      expect(text, place).toContain('https://opensource.org/license/mit');
      expect(text, place).toMatch(/Copyright \(c\) 2013 Stanford University/);
      expect(text, place).toMatch(/subject 01/);
      expect(text, place).toMatch(/angles (of the (legs|arms)( and the arms)? )?(were|are) turned into this model's/);
      // Goal 13: his legs are drawn, by a count of 7.01 degrees off the hip's bend, and each credit says so.
      expect(text, place).toMatch(/\blegs\b/);
      expect(text, place).toMatch(/7\.01 degrees/);
      // Goal 12: his pelvis's tilt is played too, and each credit says so.
      expect(text, place).toMatch(/pelvis's\s+forward tilt/);
    }
  });

  it('hold a hundred means for each curve and none of a single runner', () => {
    for (const curve of [measures.hip.mean, measures.hip.spread, measures.knee.mean, measures.knee.spread, measures.ankle.mean, measures.ankle.spread, measures.upwardForce.mean]) {
      expect(curve).toHaveLength(100);
      for (const value of curve) expect(Number.isFinite(value)).toBe(true);
    }
    expect(JSON.stringify(measures)).not.toMatch(/RBDS\d/);
  });

  it('agree with the numbers the paper prints, as far as a mean of 39 can agree with a table of 28', () => {
    // The tool finds the table itself again from the files, to the last digit, and fails with --check if it does not.
    // Here: the mean curve's summits lie within the table's spread of its numbers.
    expect(Math.abs(Math.max(...measures.hip.mean) - TABLE_4.hipBent[0]!)).toBeLessThan(TABLE_4.hipBent[1]!);
    expect(Math.abs(-Math.min(...measures.hip.mean) - TABLE_4.hipStretched[0]!)).toBeLessThan(TABLE_4.hipStretched[1]!);
    expect(Math.abs(Math.max(...measures.knee.mean) - TABLE_4.kneeBent[0]!)).toBeLessThan(TABLE_4.kneeBent[1]!);
    expect(STRIDE_SECONDS).toBe(0.7);
    expect(measures.strideSeconds.value).toBe(0.7);
  });

  it('have the foot on the ground for less than half of the stride, so that the body floats', () => {
    expect(measures.leaving.mean).toBeGreaterThan(25);
    expect(measures.leaving.mean).toBeLessThan(50);
    // While the foot is on the ground the force is there; after the last runner has left there is none.
    expect(measures.upwardForce.mean[10]).toBeGreaterThan(9.81);
    expect(measures.upwardForce.mean[60]).toBe(0);
  });
});
