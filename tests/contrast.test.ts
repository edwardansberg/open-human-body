// The colours and the type of the interface are held to WCAG 2.2 here: text at 4.5:1 or more against what it
// stands on (1.4.3), a control's edge, its states and the focus ring at 3:1 or more (1.4.11, 2.4.7), and no text
// under 12 pixels. The colours are read from src/styles.css itself, so a change there that falls short fails.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/** The styles without their comments, which would stand in a selector's place. */
const css = readFileSync(join(__dirname, '..', 'src', 'styles.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

/** The custom properties of `:root`, by name: "--panel" → "#1d2128". */
const vars = new Map([...(/:root\s*\{([^}]*)\}/.exec(css)?.[1] ?? '').matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1]!, m[2]!.trim()]));

/** The declarations of the first rule whose selector is exactly this one. */
const rule = (selector: string): string => {
  const at = css.split(/\}/).find((block) => block.split('{')[0]!.trim() === selector);
  if (!at) throw new Error(`no rule ${selector}`);
  return at.split('{')[1]!;
};

const colour = (value: string): string => {
  const name = /^var\((--[\w-]+)\)$/.exec(value.trim())?.[1];
  const hex = name ? vars.get(name) : value.trim();
  if (!hex || !/^#[0-9a-f]{6}$/i.test(hex)) throw new Error(`not a colour: ${value}`);
  return hex;
};

const luminance = (hex: string): number => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
};

const ratio = (a: string, b: string): number => {
  const [hi, lo] = [luminance(colour(a)), luminance(colour(b))].sort((x, y) => y - x);
  return (hi! + 0.05) / (lo! + 0.05);
};

/** The pressed button's fill, as its rule sets it. */
const pressed = /background:\s*([^;]+);/.exec(rule("button[aria-pressed='true']"))![1]!;

describe('contrast', () => {
  it('reads the colours it checks from the styles', () => {
    for (const name of ['--bg', '--panel', '--panel-2', '--line', '--edge', '--text', '--muted', '--faint', '--accent', '--danger']) expect(vars.get(name), name).toMatch(/^#[0-9a-f]{6}$/i);
  });

  it('gives text 4.5:1 or more on what it stands on', () => {
    const pairs: [string, string][] = [
      ['var(--text)', 'var(--bg)'],
      ['var(--text)', 'var(--panel)'],
      ['var(--text)', 'var(--panel-2)'],
      ['var(--text)', pressed],
      ['var(--muted)', 'var(--bg)'],
      ['var(--muted)', 'var(--panel)'],
      ['var(--muted)', 'var(--panel-2)'],
      ['var(--accent)', 'var(--panel)'],
      ['var(--accent)', 'var(--panel-2)'],
      ['var(--danger)', 'var(--panel)'],
      // A row whose condition is not met: its kind on the panel, its sign on its button's fill.
      ['var(--faint)', 'var(--panel)'],
      ['var(--faint)', 'var(--panel-2)'],
    ];
    for (const [fg, bg] of pairs) expect(ratio(fg, bg), `${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5);
  });

  it('gives the signs of the list 4.5:1 or more on the panel', () => {
    const signs = [...css.matchAll(/\.mark-[\w-]+ \.mark-sign[^{]*\{\s*color:\s*(#[0-9a-f]{6});/gi)].map((m) => m[1]!);
    expect(signs.length).toBeGreaterThanOrEqual(8);
    // A sign stands in its row's button, on the button's fill, and in the legend on the panel's colour or darker.
    for (const sign of signs) for (const bg of ['var(--panel)', 'var(--panel-2)']) expect(ratio(sign, bg), `${sign} on ${bg}`).toBeGreaterThanOrEqual(4.5);
  });

  it("gives a control's edge, its states and the focus ring 3:1 or more", () => {
    for (const bg of ['var(--bg)', 'var(--panel)', 'var(--panel-2)']) expect(ratio('var(--edge)', bg), `edge on ${bg}`).toBeGreaterThanOrEqual(3);
    // The ring of the focus, the edge of a pressed button and the ring of a "Show" that helps: the accent.
    expect(rule(':focus-visible')).toContain('var(--accent)');
    for (const bg of ['var(--panel)', 'var(--panel-2)']) expect(ratio('var(--accent)', bg), `accent on ${bg}`).toBeGreaterThanOrEqual(3);
    // Hover turns the edge to the text's colour, which is seen against the edge it replaces.
    expect(rule('button:hover')).toContain('border-color: var(--text)');
    expect(ratio('var(--text)', 'var(--edge)')).toBeGreaterThanOrEqual(3);
    expect(rule('button')).toContain('border: 1px solid var(--edge)');
  });

  it('fades no text by opacity', () => {
    const faded = [...css.matchAll(/(^|[\s;{])opacity:\s*([\d.]+)(%?)/g)].filter((m) => Number(m[2]) / (m[3] ? 100 : 1) < 1);
    expect(faded.map((m) => m[0])).toEqual([]);
  });

  it('sets no text under 12 pixels', () => {
    const sizes = [...css.matchAll(/font-size:\s*([\d.]+)(px|rem|em)/g)].map((m) => ({ text: m[0], px: Number(m[1]) * (m[2] === 'px' ? 1 : 14) }));
    expect(sizes.length).toBeGreaterThan(20);
    expect(sizes.filter((s) => s.px < 12).map((s) => s.text)).toEqual([]);
    // The browser's own size for small print is "smaller", about 10.8 pixels in 13-pixel text: the styles set one.
    expect(rule('small')).toMatch(/font-size:\s*1[2-9]px/);
    expect(css).not.toMatch(/font-size:\s*(smaller|x-small|xx-small|[\d.]+%)/);
  });
});
