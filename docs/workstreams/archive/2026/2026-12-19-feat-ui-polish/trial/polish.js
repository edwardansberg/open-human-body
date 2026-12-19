// Goal 16, a trial for the plan's pictures only: run once by the picture tool after the app has drawn a state.
// It moves the app's own words into folds; the code of the slice would draw them so from the start.
const h = (tag, attrs, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs ?? {})) e.setAttribute(k, v);
  e.append(...kids);
  return e;
};
const status = document.getElementById('move-status');
if (status && status.classList.contains('move-usual') && !document.querySelector('.move-lead')) {
  status.after(
    h('p', { class: 'move-lead' }, 'Choose a joint, drag a limb in the view, or play a movement.'),
    h('details', { class: 'move-help' }, h('summary', {}, 'How Move works'), h('p', {}, status.textContent)),
  );
}
const measured = document.querySelector('.move-measured');
if (measured && !measured.querySelector('details')) {
  const text = measured.textContent.replace(/^Where this joint turns is measured on this model: /, '');
  measured.replaceChildren(h('details', { class: 'move-measured-fold' }, h('summary', {}, 'Where this joint turns'), h('p', {}, text)));
}
const active = document.getElementById('move-active');
const stride = document.querySelector('.stride-head strong');
if (active && stride) {
  const about = active.querySelector('p.move-note');
  if (about) about.replaceWith(h('details', { class: 'stride-about' }, h('summary', {}, `About ${stride.textContent.toLowerCase()}`), h('p', {}, about.textContent)));
}
if (active && !stride) {
  const notes = [...active.querySelectorAll(':scope > p.move-note')];
  const last = notes.at(-1);
  if (last && last.textContent.startsWith('Which muscles work')) last.replaceWith(h('details', { class: 'move-rules' }, h('summary', {}, 'Where the roles and ranges come from'), h('p', {}, last.textContent)));
}

// "Show" moves beside the track.
for (const li of document.querySelectorAll('#move-sliders > li')) {
  const input = li.querySelector(':scope > input[type=range]');
  const show = li.querySelector('.move-show');
  if (!input || !show || input.parentElement.classList.contains('move-track-row')) continue;
  const row = h('div', { class: 'move-track-row' });
  input.replaceWith(row);
  row.append(input, show);
}
// An end's arrow stays with its last word.
for (const span of document.querySelectorAll('.move-ends > span')) span.textContent = span.textContent.replace('◀ ', '◀\u00a0').replace(/ ▶$/, '\u00a0▶');
// The mark of rest under each joint's track: one formula from the slider's own ends.
for (const input of document.querySelectorAll('.move-sliders input[type=range]')) {
  const li = input.closest('li');
  if (!li || li.querySelector('.rest-tick')) continue;
  const min = Number(input.min), max = Number(input.max);
  if (!(min < 0 && max > 0)) continue;
  const share = (0 - min) / (max - min);
  const tick = h('span', { class: 'rest-tick', 'aria-hidden': 'true' });
  const box = input.getBoundingClientRect(), liBox = li.getBoundingClientRect();
  tick.style.left = `${box.left - liBox.left + 8 + (box.width - 16) * share}px`;
  tick.style.top = `${box.bottom - liBox.top - 2}px`;
  li.append(tick);
}
// While a "Show" is ringed, one line under the sliders says what the ring means.
const sliders = document.getElementById('move-sliders');
if (sliders && sliders.querySelector('.move-show-helps') && !document.querySelector('.move-ring-note')) {
  sliders.after(h('p', { class: 'move-ring-note' }, 'A ringed "Show": that movement is hard to see from where you look. Show turns the view to it.'));
}
