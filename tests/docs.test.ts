// The documents that an agent follows are held to the code here: their links and paths lead somewhere, and the
// joints, ids and names that they list are those of the app. A document that drifts from the code fails a test,
// as a file of data does. What each check reads is said with it; the handbook (docs/dev/handbook.md) names this test.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ANIMATIONS } from '../src/content/animations';
import { MOVEMENTS } from '../src/content/movements';
import { PROCESSES } from '../src/content/processes';
import type { JointsFile } from '../src/model/movement';

const root = join(__dirname, '..');
const read = (path: string) => readFileSync(join(root, path), 'utf8');
const joints = JSON.parse(read('public/data/joints.json')) as JointsFile;

/** The documents an agent reads for this project's own work. The framework's text in AGENTS.md is not this project's to mend: only its own section is read. */
const guides = readdirSync(join(root, 'docs', 'dev'))
  .filter((name) => name.endsWith('.md'))
  .map((name) => `docs/dev/${name}`);
const documents = ['README.md', 'docs/context.md', ...guides];
const projectPartOfAgents = () => {
  const text = read('AGENTS.md');
  const at = text.indexOf('\n## Project instructions');
  return at < 0 ? '' : text.slice(at);
};
const textOf = (path: string) => (path === 'AGENTS.md' ? projectPartOfAgents() : read(path));
const readDocuments = [...documents, 'AGENTS.md'];

/** GitHub's anchor of a heading: small letters, spaces to hyphens, other signs dropped. */
const slug = (heading: string) => heading.trim().toLowerCase().replace(/`/g, '').replace(/[^\p{L}\p{N} _-]/gu, '').replace(/ /g, '-');
const anchorsOf = (file: string) => new Set([...readFileSync(file, 'utf8').replace(/```[\s\S]*?```/g, '').matchAll(/^#{1,6} (.+)$/gm)].map((m) => slug(m[1]!)));

/** The text with its fenced blocks taken out: what is in them is code, commands or an example, not a pointer. */
const prose = (text: string) => text.replace(/```[\s\S]*?```/g, '');

/** Whether a word in backticks is a path in this repository that the document points to, and not a placeholder, a glob or a command. */
const pathLike = (word: string) =>
  /^(src|tests|tools|public|docs|\.github|\.claude)\/[A-Za-z0-9._\/-]*$/.test(word) ||
  /^(README\.md|AGENTS\.md|DATA-LICENSE\.md|LICENSE|package\.json|package-lock\.json|index\.html|vite\.config\.ts|tsconfig\.json)$/.test(word);

describe('the documents that an agent follows', () => {
  it('have in AGENTS.md the section of this project, with the way to the handbook', () => {
    expect(projectPartOfAgents()).toContain('(docs/dev/handbook.md)');
  });

  it('link only to files and headings that exist', () => {
    const broken: string[] = [];
    for (const path of readDocuments) {
      for (const match of prose(textOf(path)).matchAll(/\]\(([^)\s]+)\)/g)) {
        const [target, anchor] = match[1]!.split('#') as [string, string | undefined];
        if (/^[a-z]+:/.test(target)) continue;
        const file = !target ? join(root, path) : target.startsWith('/') ? join(root, target) : resolve(dirname(join(root, path)), target);
        if (!existsSync(file)) broken.push(`${path}: ${match[1]}`);
        else if (anchor && file.endsWith('.md') && !anchorsOf(file).has(anchor)) broken.push(`${path}: ${match[1]} (no such heading)`);
      }
    }
    expect(broken).toEqual([]);
  });

  it('name in backticks only paths that exist', () => {
    const missing: string[] = [];
    for (const path of readDocuments) {
      for (const match of prose(textOf(path)).matchAll(/`([^`\n]+)`/g)) {
        const word = match[1]!;
        if (pathLike(word) && !existsSync(join(root, word))) missing.push(`${path}: ${word}`);
      }
    }
    expect(missing).toEqual([]);
  });
});

/** The joints that have a table of movements, by their name without a side, with their axes as the model has them. */
const tabled = new Map(
  MOVEMENTS.map((table) => {
    const joint = joints.joints.find((j) => j.id === table.joint || j.id === `left-${table.joint}`)!;
    return [table.joint, Object.keys(joint.axes).sort()] as const;
  }),
);

describe('the joints that the documents list', () => {
  it('are, in the animation guide, every joint with a table and its axes, and no other', () => {
    const guide = read('docs/dev/add-an-animation.md');
    const start = guide.indexOf('The joints and axes of this model:');
    expect(start, 'the guide has its list of joints and axes').toBeGreaterThan(0);
    const lines = guide.slice(start).split('\n').slice(1);
    const list = lines.slice(lines.findIndex((line) => line.startsWith('- ')));
    const listed = new Map<string, string[]>();
    for (const line of list.slice(0, list.findIndex((l) => !l.startsWith('- ')))) {
      // "- `elbow`: `flexion`. `forearm`: `pronation`": each sentence names joints, a colon, then their axes.
      for (const sentence of line.slice(2).split(/\.\s+(?=`)/)) {
        const [before, after] = sentence.split(':');
        const names = [...(before ?? '').matchAll(/`([^`]+)`/g)].map((m) => m[1]!);
        const axes = [...(after ?? '').matchAll(/`([^`]+)`/g)].map((m) => m[1]!).sort();
        for (const name of names) listed.set(name, axes);
      }
    }
    expect(Object.fromEntries([...listed].sort())).toEqual(Object.fromEntries([...tabled].sort()));
  });

  it('are, in the scripting page, every joint with a table, and no other', () => {
    const page = read('docs/dev/scripting-api.md');
    const sentence = /Joints are ([^.]*without a side)/.exec(page);
    expect(sentence, 'the scripting page has its sentence "Joints are ... without a side"').not.toBeNull();
    const named = [...sentence![1]!.matchAll(/`([^`]+)`/g)].map((m) => m[1]!).filter((word) => !word.endsWith('-'));
    expect(named.sort()).toEqual([...tabled.keys()].sort());
  });
});

const played = [...ANIMATIONS, ...PROCESSES];
/** Ids that the guides use for their own examples, which are no file of the app. */
const exampleIds = (): Set<string> => {
  const ids = new Set<string>();
  for (const path of guides) {
    for (const block of read(path).matchAll(/```json\r?\n([\s\S]*?)```/g)) {
      const id = /"id":\s*"([a-z-]+)"/.exec(block[1]!)?.[1];
      if (id) ids.add(id);
    }
  }
  return ids;
};

describe('the ids that the documents name', () => {
  it('are, where a document chooses or links a movement or a process, those of the lists or of a guide\'s own example', () => {
    const known = new Set([...played.map((file) => file.id), ...exampleIds()]);
    const unknown: string[] = [];
    for (const path of documents) {
      const text = read(path);
      for (const match of text.matchAll(/chooseAnimation\('([^']+)'/g)) if (!known.has(match[1]!)) unknown.push(`${path}: chooseAnimation('${match[1]}')`);
      for (const match of text.matchAll(/stride=([a-z-]+):/g)) if (!known.has(match[1]!)) unknown.push(`${path}: stride=${match[1]}:`);
    }
    expect(unknown).toEqual([]);
  });

  it('are all named on the scripting page, where it chooses them and where it links them', () => {
    const page = read('docs/dev/scripting-api.md');
    const choosing = page.split('\n').filter((line) => line.includes('chooseAnimation(')).join('\n');
    const linking = page.split('\n').find((line) => line.startsWith('- `stride`'))!;
    for (const file of played) {
      expect(choosing, `scripting page, a line with chooseAnimation: '${file.id}'`).toContain(`'${file.id}'`);
      expect(linking, `scripting page, the line of \`stride\`: stride=${file.id}:`).toContain(`stride=${file.id}:`);
    }
  });
});

const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
/** A number below a hundred as the README writes it: "thirty-six". */
const inWords = (n: number) => (n < 20 ? WORDS[n]! : `${TENS[Math.floor(n / 10)]}${n % 10 ? `-${WORDS[n % 10]}` : ''}`);

describe('the counts that the README gives', () => {
  it('give as many rows where 1918 and today differ as the tables have', () => {
    const differing = MOVEMENTS.flatMap((m) => m.pairs.flatMap((p) => [p.forth, p.back].flatMap((mv) => mv.roles.filter((r) => r.today?.differs)))).length;
    const section = read('README.md').split('## Moving the body')[1]!.split('\n## ')[0]!;
    const said = /; ([a-z-]+) were found to differ/i.exec(section);
    expect(said, 'the README says how many rows "were found to differ"').not.toBeNull();
    expect(said![1]).toBe(inWords(differing));
  });
});

describe('the names that a user reads', () => {
  it('are, in the README, the headings of the movements and the names of the processes, and no other', () => {
    const readme = read('README.md');
    const movements = readme.slice(readme.indexOf('## Moving the body'), readme.indexOf('## Processes of the body'));
    const headings = [...movements.matchAll(/^## (.+)$/gm)].map((m) => m[1]!).filter((h) => h !== 'Moving the body');
    expect(headings).toEqual(ANIMATIONS.map((a) => a.name));
    const processes = readme.slice(readme.indexOf('## Processes of the body'));
    const first = processes.split('\n').find((line) => line.startsWith('In the Move mode'))!;
    const after = first.slice(first.indexOf('"Processes"') + '"Processes"'.length);
    const named = [...after.slice(0, after.indexOf('. ')).matchAll(/"([^"]+)"/g)].map((m) => m[1]!);
    expect(named).toEqual(PROCESSES.map((p) => p.name));
  });

  it('are, in the README\'s opening, every movement and every process in the order of the lists, and no other', () => {
    const readme = read('README.md');
    const opening = readme.split('\n').find((line) => line.startsWith('An open-source'))!;
    const named = [...opening.matchAll(/"([^"]+)"/g)].map((m) => m[1]!).filter((n) => n !== 'Move');
    expect(named).toEqual([...ANIMATIONS.map((a) => a.name), ...PROCESSES.map((p) => p.name)]);
  });

  it('are, in the help dialog, an entry for each movement and each process', () => {
    const html = read('index.html');
    const help = html.slice(html.indexOf('id="help-dialog"'), html.indexOf('</dialog>', html.indexOf('id="help-dialog"')));
    const entries = [...help.matchAll(/<dt>([^<]+)<\/dt>/g)].map((m) => m[1]!.trim());
    for (const file of played) expect(entries, `help dialog: <dt>${file.name}</dt>`).toContain(file.name);
  });
});

describe('the dialogs', () => {
  const html = read('index.html');
  const dialog = (id: string) => html.slice(html.indexOf(`id="${id}"`), html.indexOf('</dialog>', html.indexOf(`id="${id}"`)));

  it('give the focus to their heading, so that they open at their top, and not to Close at their end', () => {
    for (const id of ['help-dialog', 'about-dialog']) {
      const text = dialog(id);
      expect(text, id).toMatch(/<h2 id="[a-z-]+" tabindex="-1" autofocus>/);
      expect(text.match(/autofocus/g), id).toHaveLength(1);
    }
  });

  it('have a Close at their top, beside the heading, as well as at their end: Help is several screens long on a phone', () => {
    for (const id of ['help-dialog', 'about-dialog']) {
      const text = dialog(id);
      const head = text.slice(text.indexOf('<div class="dialog-head">'), text.indexOf('</div>', text.indexOf('<div class="dialog-head">')));
      expect(head, id).toMatch(/<h2 [^>]*autofocus>/);
      expect(head, id).toContain('<form method="dialog"><button type="submit">Close</button></form>');
      expect(text.match(/<form method="dialog">/g), id).toHaveLength(2);
    }
  });

  it('begin Help with its first steps, before the list of keys', () => {
    const help = dialog('help-dialog');
    expect(help.indexOf('First steps')).toBeGreaterThan(0);
    expect(help.indexOf('First steps')).toBeLessThan(help.indexOf('<dl class="keys">'));
  });
});
