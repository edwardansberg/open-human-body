// The Move panel's words and the code that names its parts for a screen reader. The test has no page to draw in, so
// it holds the panel's words to those of version 0.14.0 and reads the code for the names and states that a
// screen reader needs; goal 16's checks in a browser (docs/workstreams/) read the same in the drawn page.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { FOLD_TITLES, HOW_MOVE_WORKS, MOVE_LEAD, RING_NOTE } from '../src/ui/move-panel';

const root = join(__dirname, '..');
const read = (path: string) => readFileSync(join(root, path), 'utf8');
const panel = read('src/ui/move-panel.ts');
const css = read('src/styles.css').replace(/\/\*[\s\S]*?\*\//g, '');

describe('the Move panel', () => {
  it('folds the whole of the paragraph that version 0.14.0 showed at its top, under one short line', () => {
    expect(HOW_MOVE_WORKS).toBe(
      'Choose a joint and move a slider, or drag an arm, a leg, the fingers, the thumb, the toes, the head or the lower jaw in the view. "Show" beside a slider brings its joint near and turns the view to where the movement is seen; the button stands out where a movement of the slider could not be seen from where you look. Nothing else moves the view. Drag beside the body to turn the view, as before; fly mode works too.',
    );
    expect(MOVE_LEAD).toBe('Choose a joint, drag a limb in the view, or play a movement.');
    expect(FOLD_TITLES.help).toBe('How Move works');
  });

  it('says what a ringed "Show" means in words, where a touch screen opens no tooltip', () => {
    expect(RING_NOTE).toContain('A ringed "Show"');
    expect(panel).toMatch(/this\.ringNote\.hidden = !ringed/);
  });

  it('keeps the live line in the page, empty while all is ready', () => {
    expect(read('index.html')).toMatch(/<p id="move-status" class="move-hint" role="status"><\/p>/);
    expect(panel).not.toMatch(/statusLine\.hidden/);
    expect(panel).not.toContain('move-usual');
    expect(css).not.toContain('move-usual');
    // Empty, it takes no room; it is never taken out of the page.
    expect(/\.move-hint:empty\s*\{([^}]*)\}/.exec(css)?.[1]).not.toMatch(/display|visibility/);
  });

  it('keeps the step of space between "How Move works" and the chooser', () => {
    // The folds' own margin of 0 comes later in the file: the step holds only with a rule that outweighs it.
    expect(/\.move-fold\.move-help\s*\{([^}]*)\}/.exec(css)?.[1]).toContain('margin: 0 0 var(--gap-m)');
  });

  it('brings the panel to its top when Move is switched on, after the class that shows it on a phone', () => {
    const shown = panel.indexOf("byId('app').classList.toggle('move-on', view.on);");
    const top = panel.indexOf('if (panel) panel.scrollTop = 0;');
    expect(shown).toBeGreaterThan(0);
    expect(top).toBeGreaterThan(shown);
  });

  it("keeps each slider's name, its ends and its value in words, and names each Show", () => {
    expect(panel).toMatch(/h\('label', \{ for: id \}, slider\.title, ' ', value\)/);
    expect(panel).toContain("'aria-describedby': `${id}-ends`");
    // An axis such as "lateral flexion" would put a space in the id, and aria-describedby would read two ids.
    expect(panel).toContain("const id = `move-${slider.jointId}-${slider.axis}`.replace(/[^\\w-]/g, '-');");
    expect(panel).toContain("h('span', { class: 'move-ends', id: `${id}-ends` }");
    expect(panel).toMatch(/setAttribute\('aria-valuetext'/);
    expect(panel).toContain("'aria-label': `Show in the view: ${slider.title}`");
    // The mark of rest is a drawing only.
    expect(panel).toContain("h('span', { class: 'rest-tick', 'aria-hidden': 'true' })");
  });

  it('gives a process one "Go to" button, beside "Leave", and folds what a movement is under its name', () => {
    expect(panel).not.toContain('to see it.');
    expect(panel.match(/`Go to \$\{stride\.frame\}`/g)).toHaveLength(1);
    expect(panel).toContain("`About ${stride.name.charAt(0).toLowerCase()}${stride.name.slice(1)}`");
    expect(read('docs/ops/release.md')).toContain('the deep breath shows its button "Go to the chest"');
  });

  it('names each group of the chooser by its heading', () => {
    expect(panel).toContain("h('div', { class: 'stride-choose', role: 'group', 'aria-labelledby': id }, h('h3', { class: 'stride-label', id }, label)");
  });

  it('builds every fold in one place, as a details with a summary that is kept open and keeps the focus', () => {
    expect(panel.match(/h\('details'/g)).toHaveLength(1);
    expect(panel).toContain("h('summary', { 'data-fold': key }, title)");
    expect(panel).toContain('open: this.unfolded.has(key)');
    // A part that is drawn anew at every step goes through redraw(), which hands the focus on.
    expect(panel).not.toContain('this.roundRows.replaceChildren');
    // The plain replacements of the box put in, once, the parts that are not drawn anew at every step: a movement's or
    // a process's "About …", a process's folds, a joint's fold of where the roles come from. A click on them is never lost.
    expect(panel.match(/this\.activeBox\.replaceChildren\(.*\);/g)).toEqual([
      'this.activeBox.replaceChildren(this.aboutFold(stride), this.strideRowsBox);',
      'this.activeBox.replaceChildren(this.aboutFold(stride), this.roundRows, this.roundFolds);',
      "this.activeBox.replaceChildren(this.activeRows, this.fold(`move|${FOLD_TITLES.roles}`, FOLD_TITLES.roles, [h('p', {}, rolesText)], 'move-rules'));",
    ]);
    expect(panel).not.toMatch(/this\.redraw\(\s*this\.(roundRows|strideRowsBox|activeRows),\s*this\.(aboutFold|fold)\(/);
    for (const title of Object.values(FOLD_TITLES)) expect(panel).toContain(title === 'How Move works' ? 'FOLD_TITLES.help' : title === 'Where this joint turns' ? 'FOLD_TITLES.measured' : 'FOLD_TITLES.roles');
  });
});
