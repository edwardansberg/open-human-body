// Criterion P9, the second half: two records of the released movements, held against each other.
//   node compare-released.mjs short <full record> <short record>     the short form that is kept in the repository
//   node compare-released.mjs compare <before> <after>               short or full records; exit 1 on a difference
// A full record is what trial/released-movements.js saves, about a megabyte. The short form keeps, for each of the
// 200 half per cents, one number for the whole of `state().stride`, one for how every part is drawn and one for where
// every bent point lies; and in full: the panel's words at four places, the three speeds, the clock, the state after
// "Leave". The clock is compared within 2 per cent; everything else must be the same.
import { readFileSync, writeFileSync } from 'node:fs';

function digest(text) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  return (h >>> 0).toString(16).padStart(8, '0');
}

function short(record) {
  if (record.short) return record;
  const out = { short: true, revision: record.revision, window: record.window, shown: record.shown, movements: {} };
  for (const [id, one] of Object.entries(record.movements)) {
    out.movements[id] = {
      steps: one.steps.map((step) => `${step.at} state ${digest(JSON.stringify(step.stride))} look ${step.look.digest} points ${step.points.digest} of ${step.points.parts} parts`),
      looks: [...new Set(one.steps.map((step) => JSON.stringify(step.look.counts)))],
      panels: one.panels,
      speeds: one.speeds,
      clock: one.clock,
      viewKept: one.viewKept,
      leave: one.leave,
    };
  }
  return out;
}

/** Every place where two values differ, as "path: before -> after". */
function differences(a, b, path, out) {
  if (JSON.stringify(a) === JSON.stringify(b)) return;
  if (a && b && typeof a === 'object' && typeof b === 'object') {
    for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) differences(a[key], b[key], `${path}.${key}`, out);
  } else out.push(`${path}: ${JSON.stringify(a)?.slice(0, 160)} -> ${JSON.stringify(b)?.slice(0, 160)}`);
}

const [, , what, first, second] = process.argv;
const read = (file) => JSON.parse(readFileSync(file, 'utf8'));
if (what === 'short') {
  writeFileSync(second, `${JSON.stringify(short(read(first)), null, 1)}\n`);
  console.log(`wrote ${second}`);
} else if (what === 'compare') {
  const fullA = read(first), fullB = read(second);
  const a = short(fullA), b = short(fullB);
  const out = [];
  for (const id of Object.keys(a.movements)) {
    const x = a.movements[id], y = b.movements[id];
    if (!y) { out.push(`${id}: missing in the second record`); continue; }
    const clockA = x.clock.secondsAStride, clockB = y.clock.secondsAStride;
    console.log(`${id}: a stride took ${clockA.toFixed(4)} s before and ${clockB.toFixed(4)} s after, over ${x.clock.strides.toFixed(2)} and ${y.clock.strides.toFixed(2)} strides`);
    if (Math.abs(clockB - clockA) > 0.02 * clockA) out.push(`${id}.clock: ${clockA} -> ${clockB}, more than 2 per cent`);
    differences({ ...x, clock: null }, { ...y, clock: null }, id, out);
    // Where both records are full, say which field of the state differs.
    if (!fullA.short && !fullB.short) {
      fullA.movements[id].steps.forEach((step, k) => differences(step.stride, fullB.movements[id].steps[k]?.stride, `${id} at ${step.at}`, out));
    }
  }
  differences({ revision: a.revision, window: a.window }, { revision: b.revision, window: b.window }, 'record', out);
  console.log(out.length === 0 ? 'no difference' : `${out.length} differences:\n${out.slice(0, 60).join('\n')}`);
  process.exit(out.length === 0 ? 0 : 1);
} else {
  console.log('usage: short <full> <short> | compare <before> <after>');
  process.exit(2);
}
