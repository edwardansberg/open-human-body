/**
 * The instrument for a process that moves nothing and marks its parts in their turn: "After a meal".
 * Read by the page of the builder's preview, never by the app:
 *   const t = await import('/docs/workstreams/archive/2026/2026-12-16-feat-processes/trial/meal-measures.js'); window.r = await t.measure();
 * It reads the state and how every part is drawn at every half per cent of the round, and holds them to the file.
 */
import { looks, state } from './heart-measures.js';

const solidKind = (kind) => kind.startsWith('base') || kind.startsWith('solid') || kind.startsWith('mark');

export async function measure(id = 'after-a-meal') {
  const ohb = window.ohb;
  await ohb.whenLoaded();
  const before = { state: state(), view: ohb.getView(), looks: looks() };
  await ohb.chooseAnimation(id, 0);
  // The layers that the process switches on arrive after the choice, and the body is posed anew when they are there:
  // a reading before that finds the state ahead of the drawing, which is no fault of the app.
  await ohb.whenLoaded();
  for (let i = 0; i < 120 && (ohb.state().stride.waiting.length > 0 || ohb.state().move.status !== 'ready'); i++) await new Promise((r) => setTimeout(r, 250));
  await new Promise((r) => setTimeout(r, 1500));
  const viewAfterChoice = ohb.getView();
  const file = await import('/src/content/processes.ts');
  const process = file.PROCESSES.find((p) => p.id === id);
  const names = ohb.catalog.parts.map((p) => p.name);
  const taking = new Set(process.takesPart.flatMap((entry) => entry.parts));
  const seeThrough = new Set(process.takesPart.filter((entry) => entry.seeThrough).flatMap((entry) => entry.parts));
  const poseMs = [];
  const kinds = new Map();
  let wrongRows = 0, wrongMarks = 0, wrongPhase = 0, wrongMarkOfRow = 0, wrongWordsInState = 0;
  const markOf = (row) => (row.today ? 'differs' : (row.mark ?? 'works'));
  const marksAt = {};
  const firstWrong = [];
  const wrongMarksAt = {};
  for (let k = 0; k < 200; k++) {
    const at = k / 2;
    const began = performance.now();
    ohb.setStride(at);
    poseMs.push(performance.now() - began);
    const s = ohb.state().stride;
    const rows = process.rows.filter((row) => row.active.some((a) => at >= a.from && at < a.to));
    if (JSON.stringify(s.working) !== JSON.stringify(rows.map((row) => row.name))) { wrongRows++; if (firstWrong.length < 3) firstWrong.push({ at, state: s.working, file: rows.map((row) => row.name) }); }
    const phase = process.phases.find((p) => at >= p.from && at < p.to);
    if (s.phase !== phase.id) wrongPhase++;
    const marked = new Set(rows.filter((row) => row.marks !== false).flatMap((row) => row.parts));
    // Which of the marks a part is drawn in: that of the row that marks it there, by the material's own name.
    const markOfPart = new Map(rows.filter((row) => row.marks !== false).flatMap((row) => row.parts.map((name) => [name, markOf(row)])));
    const tally = {};
    ohb.model.meshes.forEach((mesh, i) => {
      if (!mesh || !mesh.material.name.startsWith('mark:')) return;
      const drawn = mesh.material.name.slice(5);
      tally[drawn] = (tally[drawn] ?? 0) + 1;
      if (drawn !== markOfPart.get(names[i])) { wrongMarkOfRow++; if (firstWrong.length < 3) firstWrong.push({ at, part: names[i], drawn, file: markOfPart.get(names[i]) ?? null }); }
    });
    if ([18, 40, 80].includes(at)) marksAt[at] = tally;
    const named = (mark) => JSON.stringify(rows.filter((row) => markOf(row) === mark).map((row) => row.name));
    if (JSON.stringify(s.takesUp) !== named('takes up') || JSON.stringify(s.givesOut) !== named('gives out')) wrongWordsInState++;
    looks().forEach((kind, i) => {
      if (kind.startsWith('mark') !== marked.has(names[i])) { wrongMarks++; wrongMarksAt[at] = (wrongMarksAt[at] ?? 0) + 1; if (firstWrong.length < 3) firstWrong.push({ at, part: names[i], kind }); }
      let set = kinds.get(i);
      if (!set) kinds.set(i, (set = new Set()));
      set.add(kind);
    });
    if (k % 10 === 9) await new Promise((r) => setTimeout(r, 0));
  }
  // P3: a part that takes part is never see-through, every other part always is; a mark is a solid look.
  const takingSeeThrough = [...kinds].filter(([i, set]) => taking.has(names[i]) && !seeThrough.has(names[i]) && [...set].some((kind) => !solidKind(kind))).map(([i]) => names[i]);
  const othersSolid = [...kinds].filter(([i, set]) => !taking.has(names[i]) && [...set].some((kind) => solidKind(kind))).map(([i]) => names[i]);
  const switching = [...kinds].filter(([, set]) => new Set([...set].map(solidKind)).size > 1).map(([i]) => names[i]);
  const neverMarked = [...taking].filter((name) => ![...(kinds.get(names.indexOf(name)) ?? [])].some((kind) => kind.startsWith('mark')));
  const count = {};
  for (const [, set] of kinds) { const key = [...set].sort().join(' / '); count[key] = (count[key] ?? 0) + 1; }
  poseMs.sort((a, b) => a - b);
  const stride = ohb.state().stride;
  const result = {
    id, places: 200, size: [innerWidth, innerHeight], hidden: document.hidden,
    layers: ohb.state().layers.filter((l) => l.visible).map((l) => l.id),
    takingPart: taking.size, panelTakesPart: stride.takesPart.length,
    wrongRows, wrongPhase, wrongMarks, wrongMarksAt, wrongMarkOfRow, wrongWordsInState, marksAt, firstWrong,
    legend: [...document.querySelectorAll('.move-legend li')].map((li) => li.textContent.trim()),
    looks: { switchingBetweenSolidAndSeeThrough: switching.length, takingPartDrawnSeeThrough: takingSeeThrough, othersDrawnSolid: othersSolid.length, takingPartNeverMarked: neverMarked, kinds: count },
    poseMs: { middle: Math.round(poseMs[100] * 10) / 10, p95: Math.round(poseMs[190] * 10) / 10, most: Math.round(poseMs[199] * 10) / 10 },
    preparedMs: stride.preparedMs, moved: Object.keys(stride.moved ?? {}).length,
    speeds: [...document.querySelectorAll('select[aria-label=Speed] option')].map((o) => o.textContent),
  };
  // "Leave": what differs from before the choice.
  ohb.chooseAnimation(null);
  const after = { state: state(), view: ohb.getView(), looks: looks() };
  const differs = [];
  const walk = (a, b, path) => {
    if (JSON.stringify(a) === JSON.stringify(b)) return;
    if (a && b && typeof a === 'object' && typeof b === 'object' && !Array.isArray(a)) for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) walk(a[key], b[key], `${path}.${key}`);
    else differs.push(path === 'state.layers' ? { path, switchedOn: b.filter((l, i) => l.visible && !a[i].visible).map((l) => l.id) } : { path, before: a, after: b });
  };
  walk(before.state, after.state, 'state');
  const loadedBefore = before.looks.map((kind) => kind !== 'not loaded' && !kind.endsWith(' hidden'));
  result.leave = {
    stateDiffers: differs,
    viewSame: JSON.stringify(before.view) === JSON.stringify(after.view),
    viewAfterChoiceSame: JSON.stringify(before.view) === JSON.stringify(viewAfterChoice),
    looksDifferOfPartsShownBefore: after.looks.filter((kind, i) => loadedBefore[i] && kind !== before.looks[i]).length,
    looksDiffer: after.looks.filter((kind, i) => kind !== before.looks[i]).length,
  };
  return result;
}

export async function save(value, name) {
  const response = await fetch(`http://127.0.0.1:5174/save/${name}`, { method: 'POST', body: JSON.stringify(value, null, 1) });
  return response.text();
}
