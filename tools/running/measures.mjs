// Works the measures of running out of the public data set of Fukuchi, Fukuchi and Duarte (2017):
// "A public dataset of running biomechanics and the effects of running speed on lower extremity kinematics
// and kinetics", PeerJ 5:e3298; the data at Figshare, doi 10.6084/m9.figshare.4543435, CC BY 4.0.
//
// The files of the data set are not in this repository. They lie in .cache/rbds/, which Git ignores:
// the 39 files RBDSnnnprocessed.txt, which tools/running/files.txt names with their sizes and checksums.
// What this tool writes is worked out from them: the mean over the runners, never a runner's own row.
//
//   node tools/running/measures.mjs            prints what it found and compares it with the paper
//   node tools/running/measures.mjs --write    also writes tools/running/measures.json
//   node tools/running/measures.mjs --check    fails if that file is not what the data give, or if the
//                                              paper's table is not found again in the data
//
// A processed file: a header and 101 rows, one for each per cent of a leg's stride from its landing to its
// next landing; for each speed (25, 35, 45: 2.5, 3.5 and 4.5 m/s) and each leg (R, L) the angles of hip, knee
// and ankle about three axes, the joints' moments, the ground's force in newtons per kilogram, the joints' power.

import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const DATA = join(ROOT, '.cache', 'rbds');
const OUT = join(ROOT, 'tools', 'running', 'measures.json');

export const SPEED = '35';
export const SPEED_METRES_A_SECOND = 3.5;
/** The bending in the plane of running is the angle about the axis the files call Z; the upward force is Y. */
export const BEND = { hip: 'hipAngZ', knee: 'kneeAngZ', ankle: 'ankleAngZ' };
/**
 * The hip's two other angles, not drawn. The files do not say which movement each is, nor its sign: goal 12 read the
 * movement from the curves' shapes, and no sign of the two brought the standing foot back on the floor (its
 * sources.md; docs/techdebt.md, TD-015). A leg without these numbers still counts for the bending.
 */
export const HIP_OTHER = { sideways: 'hipAngX', turn: 'hipAngY' };
export const UPWARD_FORCE = 'grfY';
export const GRAVITY = 9.81;
/** The paper's Table 4 at 3.5 m/s, 28 runners, mean and spread: the check on this tool's reading of the columns.
 * The files give these numbers again, to the last digit, from the right leg alone of the runners 1 to 28. */
export const TABLE_4 = { hipBent: [52.76, 5.75], hipStretched: [7.95, 4.58], kneeBent: [108.68, 10.65] };
/** The same table: 85.68 strides a minute. The files hold no time. */
export const STRIDE_SECONDS = round3(60 / 85.68);
function round3(value) { return Math.round(value * 1000) / 1000; }

const round = (value, digits = 2) => Math.round(value * 10 ** digits) / 10 ** digits;
const mean = (values) => values.reduce((a, b) => a + b, 0) / values.length;
const spread = (values) => {
  if (values.length < 2) return 0;
  const m = mean(values);
  return Math.sqrt(values.reduce((a, b) => a + (b - m) ** 2, 0) / (values.length - 1));
};

/** A tab-separated table as a map from the column's name to its numbers. A cell that is no number is NaN. */
export function readTable(text) {
  const lines = text.split(/\r?\n/).filter((line) => line.trim() !== '');
  const names = lines[0].split('\t').map((name) => name.trim());
  const columns = Object.fromEntries(names.map((name) => [name, []]));
  for (const line of lines.slice(1)) {
    const cells = line.split('\t');
    names.forEach((name, i) => columns[name].push(cells[i] === undefined || cells[i].trim() === '' ? NaN : Number(cells[i])));
  }
  return { names, rows: lines.length - 1, columns };
}

/** Where a leg's foot leaves the ground. The files give the upward force only while the foot is on the ground
 * (the paper: while it is above 20 newtons) and no number after it. So the foot leaves between the last row
 * with a force and the next one; this takes the next one, the first per cent without a force. */
export function leaving(force) {
  let up = false;
  for (let i = 0; i < force.length; i++) {
    if (Number.isFinite(force[i])) { up = true; continue; }
    if (up) return i;
  }
  return NaN;
}

/** Everything this tool works out, from the texts of the files. `files` maps a file's name to its text. */
export function measure(files) {
  const runners = [];
  const leftOut = [];
  const forceLeftOut = [];
  for (const name of Object.keys(files).sort()) {
    const who = Number(/RBDS(\d+)processed\.txt/.exec(name)?.[1]);
    const table = readTable(files[name]);
    if (table.rows !== 101) throw new Error(`${name}: ${table.rows} rows, 101 expected`);
    // 145 columns where the runner ran at all three speeds, 49 where only at 3.5 m/s.
    if (table.names.length !== 145 && table.names.length !== 49) throw new Error(`${name}: ${table.names.length} columns, 145 or 49 expected`);
    const legs = [];
    for (const side of ['R', 'L']) {
      const leg = { side };
      for (const [joint, column] of Object.entries(BEND)) leg[joint] = table.columns[`${side}${column}${SPEED}`];
      const force = table.columns[`${side}${UPWARD_FORCE}${SPEED}`];
      if ([leg.hip, leg.knee, leg.ankle].some((curve) => !curve || curve.some((v) => !Number.isFinite(v)))) continue;
      for (const [key, column] of Object.entries(HIP_OTHER)) {
        const curve = table.columns[`${side}${column}${SPEED}`];
        if (curve && curve.every(Number.isFinite)) leg[key] = curve;
      }
      // A leg's force is taken only if it is what the paper describes: numbers while the foot is on the ground,
      // none after, and nowhere more than some body weights. Four left legs of version 5 hold other numbers.
      const sound = force && Number.isFinite(force[0]) && Number.isFinite(leaving(force)) && Math.max(...force.filter(Number.isFinite)) < 5 * GRAVITY;
      if (sound) {
        leg.leaving = leaving(force);
        // No number means no force: the foot is off the ground.
        leg.force = force.map((v) => (Number.isFinite(v) ? v : 0));
      } else {
        forceLeftOut.push(`${name}, ${side === 'R' ? 'right' : 'left'} leg`);
      }
      legs.push(leg);
    }
    if (legs.length < 2) { leftOut.push(`${name}: ${legs.length} of 2 legs have numbers at ${SPEED_METRES_A_SECOND} m/s`); continue; }
    runners.push({ who, legs });
  }
  if (runners.length === 0) throw new Error('no runner with numbers');

  // A runner's curve is the mean of the two legs, each over its own stride; the data set's curve is the mean of
  // the runners' curves. So every runner counts once.
  const curveOf = (key) => {
    const perRunner = runners.map((runner) => Array.from({ length: 101 }, (_, i) => mean(runner.legs.filter((leg) => leg[key]).map((leg) => leg[key][i]))));
    return {
      mean: Array.from({ length: 101 }, (_, i) => mean(perRunner.map((curve) => curve[i]))),
      spread: Array.from({ length: 101 }, (_, i) => spread(perRunner.map((curve) => curve[i]))),
      // As the paper's table does it: each leg's own greatest and least, the runner's mean of them, then over runners.
      greatest: runners.map((runner) => mean(runner.legs.filter((leg) => leg[key]).map((leg) => Math.max(...leg[key])))),
      least: runners.map((runner) => mean(runner.legs.filter((leg) => leg[key]).map((leg) => Math.min(...leg[key])))),
    };
  };
  const hip = curveOf('hip');
  const sideways = curveOf('sideways');
  const turn = curveOf('turn');
  // Whether the left leg's numbers are signed as the right's: the shape of each runner's left curve against his
  // right. Signed in the room's axes, a sideways or turning angle would run the other way on the left.
  const leftAgainstRight = (key) => {
    const r = runners.map((runner) => {
      const [right, left] = ['R', 'L'].map((side) => runner.legs.find((leg) => leg.side === side)?.[key]);
      if (!right || !left) return null;
      const mr = mean(right);
      const ml = mean(left);
      let num = 0, a = 0, b = 0;
      for (let i = 0; i < right.length; i++) { num += (right[i] - mr) * (left[i] - ml); a += (right[i] - mr) ** 2; b += (left[i] - ml) ** 2; }
      return num / Math.sqrt(a * b);
    }).filter((v) => v !== null).sort((x, y) => x - y);
    return { runners: r.length, alike: r.filter((v) => v > 0).length, least: round(r[0]), median: round(r[Math.floor(r.length / 2)]) };
  };
  const legsWith = (key) => runners.reduce((n, runner) => n + runner.legs.filter((leg) => leg[key]).length, 0);
  const knee = curveOf('knee');
  const ankle = curveOf('ankle');
  const force = curveOf('force');

  // The paper's table, its way: the right leg alone of the first 28 runners, each one's own greatest and least.
  const first = runners.filter((runner) => runner.who <= 28).map((runner) => runner.legs.find((leg) => leg.side === 'R'));
  const pair = (values) => [round(mean(values)), round(spread(values))];
  const table4 = first.length === 28 && first.every(Boolean) ? {
    hipBent: pair(first.map((leg) => Math.max(...leg.hip))),
    hipStretched: pair(first.map((leg) => -Math.min(...leg.hip))),
    kneeBent: pair(first.map((leg) => Math.max(...leg.knee))),
  } : null;

  const leavings = runners.map((runner) => mean(runner.legs.filter((leg) => leg.force).map((leg) => leg.leaving)));

  // The force on the body is the one leg's and the other's, half a stride later. Its mean over a stride is the
  // body's weight if the columns are read rightly: a body that runs on the spot of a treadmill neither rises nor sinks.
  const both = Array.from({ length: 100 }, (_, i) => force.mean[i] + force.mean[(i + 50) % 100]);
  const meanForce = mean(both);

  // The body's rise and fall by the force alone, with no angle: the force less the weight is the body's upward
  // acceleration; summed twice over the time of a stride it is the height of the body's centre, up to a constant.
  // The force is first scaled so that its mean is the weight, since a body that neither rises nor sinks from
  // stride to stride is carried by exactly its weight. The left leg is taken to land half a stride after the right.
  const step = STRIDE_SECONDS / 100;
  const pull = both.map((value) => (value * GRAVITY) / meanForce - GRAVITY);
  const speed = [0];
  for (let i = 1; i < 100; i++) speed.push(speed[i - 1] + ((pull[i - 1] + pull[i]) / 2) * step);
  const meanSpeed = mean(speed);
  const upward = speed.map((value) => value - meanSpeed);
  const height = [0];
  for (let i = 1; i < 100; i++) height.push(height[i - 1] + ((upward[i - 1] + upward[i]) / 2) * step);
  const meanHeight = mean(height);
  const rise = height.map((value) => round((value - meanHeight) * 1000, 1));

  const summit = (curve, pick) => {
    const value = pick(...curve.slice(0, 100));
    return { degrees: round(value), at: curve.indexOf(value) };
  };
  const joint = (curve) => ({
    mean: curve.mean.slice(0, 100).map((v) => round(v)),
    spread: curve.spread.slice(0, 100).map((v) => round(v)),
    greatest: summit(curve.mean, Math.max),
    least: summit(curve.mean, Math.min),
    eachRunnersGreatest: { mean: round(mean(curve.greatest)), spread: round(spread(curve.greatest)) },
    eachRunnersLeast: { mean: round(mean(curve.least)), spread: round(spread(curve.least)) },
  });

  return {
    runners: runners.length,
    leftOut,
    forceLeftOut,
    table4,
    hip: joint(hip),
    sideways: { ...joint(sideways), legs: legsWith('sideways'), leftAgainstRight: leftAgainstRight('sideways') },
    turn: { ...joint(turn), legs: legsWith('turn'), leftAgainstRight: leftAgainstRight('turn') },
    knee: joint(knee),
    ankle: joint(ankle),
    upwardForce: { mean: force.mean.slice(0, 100).map((v) => round(v)), meanOfBothLegsOverTheStride: round(meanForce, 3) },
    rise: { millimetres: rise, range: round(Math.max(...rise) - Math.min(...rise), 1), lowestAt: rise.indexOf(Math.min(...rise)), highestAt: rise.indexOf(Math.max(...rise)) },
    leaving: { mean: round(mean(leavings), 1), spread: round(spread(leavings), 1), least: round(Math.min(...leavings), 1), greatest: round(Math.max(...leavings), 1) },
  };
}

function readData() {
  if (!existsSync(DATA)) throw new Error(`${DATA} is not there: the files of the data set are not in the repository; tools/running/files.txt names them and docs/data-sources.md says where they are from`);
  const names = readdirSync(DATA).filter((name) => /^RBDS\d+processed\.txt$/.test(name));
  const files = Object.fromEntries(names.map((name) => [name, readFileSync(join(DATA, name), 'utf8')]));
  return measure(files);
}

/** The file that goes into the repository: means over the runners, with the credit. */
export function asFile(m) {
  return {
    about: 'Worked out by tools/running/measures.mjs: means over the runners of a public data set, at each per cent of a leg\'s stride from its landing. No runner\'s own curve is here; the least and the greatest leaving of the foot are each one runner\'s number.',
    credit: 'Reginaldo K. Fukuchi, Claudiane A. Fukuchi and Marcos Duarte, A public dataset of running biomechanics and the effects of running speed on lower extremity kinematics and kinetics, PeerJ 5:e3298, 2017; the data at Figshare, version 5, https://doi.org/10.6084/m9.figshare.4543435.v5, licence CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Changes: the mean over the runners and both legs was taken and rounded.',
    speed: SPEED_METRES_A_SECOND,
    runners: m.runners,
    strideSeconds: { value: STRIDE_SECONDS, says: "from the paper's Table 4, 85.68 strides a minute, 28 runners; the files hold no time" },
    degrees: 'as the data set counts them, between the measured frames of two segments; not from this model\'s standing body',
    hip: { column: BEND.hip, positive: 'the thigh bent forward against the pelvis', mean: m.hip.mean, spread: m.hip.spread },
    hipSideways: { column: HIP_OTHER.sideways, positive: 'not said by the data set; by the curve\'s shape (goal 12) the thigh\'s sideways angle, positive where the thigh is drawn in early in stance; its sign not confirmed, and not drawn (docs/techdebt.md, TD-015)', legs: m.sideways.legs, leftAgainstRight: m.sideways.leftAgainstRight, mean: m.sideways.mean, spread: m.sideways.spread },
    hipTurn: { column: HIP_OTHER.turn, positive: 'not said by the data set; by the curve\'s shape (goal 12) the thigh\'s turn about its own length; its sign not known, and not drawn (docs/techdebt.md, TD-015)', legs: m.turn.legs, leftAgainstRight: m.turn.leftAgainstRight, mean: m.turn.mean, spread: m.turn.spread },
    knee: { column: BEND.knee, positive: 'the knee bent', mean: m.knee.mean, spread: m.knee.spread },
    ankle: { column: BEND.ankle, positive: 'the foot drawn up', mean: m.ankle.mean, spread: m.ankle.spread },
    upwardForce: { column: UPWARD_FORCE, unit: 'newtons per kilogram', legsLeftOut: m.forceLeftOut.length, mean: m.upwardForce.mean },
    rise: { says: `the height of the centre of the body through the stride in millimetres, about its mean, worked out from the upward force of both legs alone: the left leg taken to land half a stride after the right, the force scaled so that its mean is the weight of the body, a stride of ${STRIDE_SECONDS} seconds`, millimetres: m.rise.millimetres, range: m.rise.range },
    leaving: { says: 'the per cent of the stride at which the foot has left the ground: the first at which the data set gives no force, which it gives while the force is above 20 newtons. The last per cent with a force is one less. The number of a runner is the mean of the legs; the spread is between runners', mean: m.leaving.mean, spread: m.leaving.spread, least: m.leaving.least, greatest: m.leaving.greatest },
  };
}

function report(m) {
  const lines = [
    `runners with both legs at ${SPEED_METRES_A_SECOND} m/s: ${m.runners}${m.leftOut.length ? `; left out: ${m.leftOut.join('; ')}` : ''}`,
    `legs whose force is not taken: ${m.forceLeftOut.length ? m.forceLeftOut.join('; ') : 'none'}`,
    `hip   (${BEND.hip}): greatest ${m.hip.greatest.degrees} at ${m.hip.greatest.at}, least ${m.hip.least.degrees} at ${m.hip.least.at}; each runner's greatest ${m.hip.eachRunnersGreatest.mean} (${m.hip.eachRunnersGreatest.spread}), least ${m.hip.eachRunnersLeast.mean} (${m.hip.eachRunnersLeast.spread}); at landing ${m.hip.mean[0]}`,
    `hip sideways (${HIP_OTHER.sideways}): greatest ${m.sideways.greatest.degrees} at ${m.sideways.greatest.at}, least ${m.sideways.least.degrees} at ${m.sideways.least.at}; ${m.sideways.legs} legs; left against right: ${JSON.stringify(m.sideways.leftAgainstRight)}`,
    `hip turn (${HIP_OTHER.turn}): greatest ${m.turn.greatest.degrees} at ${m.turn.greatest.at}, least ${m.turn.least.degrees} at ${m.turn.least.at}; ${m.turn.legs} legs; left against right: ${JSON.stringify(m.turn.leftAgainstRight)}`,
    `knee  (${BEND.knee}): greatest ${m.knee.greatest.degrees} at ${m.knee.greatest.at}, least ${m.knee.least.degrees} at ${m.knee.least.at}; each runner's greatest ${m.knee.eachRunnersGreatest.mean} (${m.knee.eachRunnersGreatest.spread}), least ${m.knee.eachRunnersLeast.mean} (${m.knee.eachRunnersLeast.spread}); at landing ${m.knee.mean[0]}`,
    `ankle (${BEND.ankle}): greatest ${m.ankle.greatest.degrees} at ${m.ankle.greatest.at}, least ${m.ankle.least.degrees} at ${m.ankle.least.at}; each runner's greatest ${m.ankle.eachRunnersGreatest.mean} (${m.ankle.eachRunnersGreatest.spread}), least ${m.ankle.eachRunnersLeast.mean} (${m.ankle.eachRunnersLeast.spread}); at landing ${m.ankle.mean[0]}`,
    `the foot has left at ${m.leaving.mean} per cent (spread ${m.leaving.spread}, from ${m.leaving.least} to ${m.leaving.greatest})`,
    `the body's centre by the force alone: range ${m.rise.range} mm; highest at ${m.rise.highestAt} per cent, lowest at ${m.rise.lowestAt}; at 0: ${m.rise.millimetres[0]}, at 36: ${m.rise.millimetres[36]}, at 43: ${m.rise.millimetres[43]}, at 50: ${m.rise.millimetres[50]} mm`,
    `mean upward force of both legs over the stride: ${m.upwardForce.meanOfBothLegsOverTheStride} N/kg (the body's weight is ${GRAVITY})`,
    `the paper's Table 4 (28 runners), mean and spread: hip ${TABLE_4.hipBent.join(' and ')} bent, ${TABLE_4.hipStretched.join(' and ')} stretched; knee ${TABLE_4.kneeBent.join(' and ')} bent`,
    `the same from the files, the right leg of the runners 1 to 28: ${m.table4 ? `hip ${m.table4.hipBent.join(' and ')} bent, ${m.table4.hipStretched.join(' and ')} stretched; knee ${m.table4.kneeBent.join(' and ')} bent` : 'not worked out: the runners 1 to 28 are not all there'}`,
    `the time of a stride by the same table: ${STRIDE_SECONDS} seconds`,
  ];
  return lines.join('\n');
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  const m = readData();
  console.log(report(m));
  const text = `${JSON.stringify(asFile(m), null, 2)}\n`;
  if (process.argv.includes('--write')) {
    writeFileSync(OUT, text);
    console.log(`wrote ${OUT}`);
  }
  if (process.argv.includes('--check')) {
    const there = existsSync(OUT) ? readFileSync(OUT, 'utf8').replace(/\r\n/g, '\n') : '';
    if (there !== text) { console.error(`${OUT} is not what the data give; run with --write and look at the difference`); process.exit(1); }
    if (JSON.stringify(m.table4) !== JSON.stringify(TABLE_4)) { console.error("the paper's Table 4 is not found again in the files: the columns are not read as the paper means them"); process.exit(1); }
    console.log("the file in the repository is what the data give, and the paper's table is found again");
  }
}
