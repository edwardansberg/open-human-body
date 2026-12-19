// Goal 16: takes the plan's pictures of the local dev server (npm run dev) with a headless Chrome on a throwaway
// profile in the system's temporary folder. Run from outside the repository; it reads only the dev server.
// node shoot.mjs <plan.json> <outDir>
// plan.json: { base, css?: path, js?: path, shots: [{ name, width, height, dsf?, hash?, script?, post?, keys?, waitMs? }] }
// keys: a walk with the keyboard alone, real key presses: { seek: text } presses Tab until the focus is on an element
// whose name begins with the text; { key: 'Enter' | 'Space' | 'Tab' | 'ArrowRight' | ..., shift?, times? }; { wait: ms };
// { check: expression }. Each step's result and where the focus is are written to results.json.
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const [planPath, outDir] = process.argv.slice(2);
const plan = JSON.parse(readFileSync(planPath, 'utf8'));
mkdirSync(outDir, { recursive: true });
const css = plan.css ? readFileSync(plan.css, 'utf8') : '';
const js = plan.js ? readFileSync(plan.js, 'utf8') : '';
const profile = join(tmpdir(), 'ohb-shots-profile');
rmSync(profile, { recursive: true, force: true });
const port = 9333;
const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
  '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--mute-audio',
  '--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--hide-scrollbars=false', 'about:blank',
], { stdio: 'ignore' });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ver;
for (let i = 0; i < 50; i++) {
  try { ver = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json(); break; } catch { await sleep(200); }
}
if (!ver) throw new Error('no chrome');
const ws = new WebSocket(ver.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let id = 0; const waits = new Map();
ws.addEventListener('message', (e) => {
  const m = JSON.parse(e.data);
  if (m.id && waits.has(m.id)) { const w = waits.get(m.id); waits.delete(m.id); m.error ? w.reject(new Error(JSON.stringify(m.error))) : w.resolve(m.result); }
});
const send = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
  const i = ++id; waits.set(i, { resolve, reject }); ws.send(JSON.stringify({ id: i, method, params, sessionId }));
});

const results = [];
try {
  for (const s of plan.shots) {
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
    const S = (m, p) => send(m, p, sessionId);
    await S('Page.enable'); await S('Runtime.enable');
    const mobile = s.width < 768;
    await S('Emulation.setDeviceMetricsOverride', { width: s.width, height: s.height, deviceScaleFactor: s.dsf ?? (mobile ? 2 : 1), mobile });
    if (mobile) await S('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
    if (css || js) {
      const inject = `addEventListener('DOMContentLoaded', () => { const st = document.createElement('style'); st.id = 'trial-css'; st.textContent = ${JSON.stringify(css)}; document.head.append(st); ${js ? `window.__trialJs = () => { ${js} };` : ''} });`;
      await S('Page.addScriptToEvaluateOnNewDocument', { source: inject });
    }
    await S('Emulation.setFocusEmulationEnabled', { enabled: true });
    await S('Page.navigate', { url: plan.base + (s.hash ?? '') });
    const ev = async (expr, timeout = 120000) => {
      const r = await S('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true, timeout });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
      return r.result.value;
    };
    await ev(`(async () => { for (let i = 0; i < 600 && !window.ohbReady; i++) await new Promise(r => setTimeout(r, 100)); const app = await window.ohbReady; await app.whenLoaded(); return true; })()`);
    let out = null;
    if (s.script) out = await ev(`(async () => { const app = await window.ohbReady; ${s.script} })()`);
    if (js) await ev(`(async () => { if (window.__trialJs) window.__trialJs(); })()`);
    if (s.post) out = { out, post: await ev(`(async () => { const app = await window.ohbReady; ${s.post} })()`) };
    if (s.keys) {
      const KEYS = { Tab: [9, 'Tab'], Enter: [13, 'Enter', '\r'], Space: [32, ' ', ' ', 'Space'], ArrowRight: [39, 'ArrowRight'], ArrowLeft: [37, 'ArrowLeft'], ArrowDown: [40, 'ArrowDown'], Escape: [27, 'Escape'] };
      const press = async (name, shift) => {
        const [vk, key, text, code] = KEYS[name];
        const base = { key, code: code ?? key, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk, modifiers: shift ? 8 : 0 };
        await S('Input.dispatchKeyEvent', { ...base, type: text ? 'keyDown' : 'rawKeyDown', ...(text ? { text } : {}) });
        await S('Input.dispatchKeyEvent', { ...base, type: 'keyUp' });
        await sleep(60);
      };
      const focus = () => ev(`(() => { const e = document.activeElement; if (!e || e === document.body) return 'body'; const name = (e.getAttribute('aria-label') || (e.tagName === 'SELECT' ? '' : e.textContent) || '').trim().replace(/\\s+/g, ' ').slice(0, 50); return e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + ' ' + name; })()`);
      const log = [];
      for (const step of s.keys) {
        if (step.wait) { await sleep(step.wait); continue; }
        if (step.seek) {
          let n = 0, at = await focus();
          while (!at.split(' ').slice(1).join(' ').startsWith(step.seek) && !at.startsWith(step.seek) && n < (step.max ?? 120)) { await press('Tab', step.shift); n++; at = await focus(); }
          log.push({ seek: step.seek, tabs: n, focus: at, found: n < (step.max ?? 120) });
          continue;
        }
        if (step.key) { for (let i = 0; i < (step.times ?? 1); i++) await press(step.key, step.shift); log.push({ key: step.key, times: step.times ?? 1, focus: await focus() }); continue; }
        if (step.check) log.push({ check: step.label ?? step.check, value: await ev(`(async () => { const app = await window.ohbReady; return ${step.check}; })()`), focus: await focus() });
      }
      out = { out, keys: log };
    }
    if (s.ax) {
      // Chrome's own accessibility tree, as a screen reader gets it: each node's role, name, description and states.
      await S('Accessibility.enable');
      const { nodes } = await S('Accessibility.getFullAXTree');
      const value = (v) => v?.value;
      const tree = nodes
        .filter((n) => !n.ignored && s.ax.includes(value(n.role)))
        .map((n) => [value(n.role), value(n.name), value(n.description), n.value ? `value=${value(n.value)}` : undefined, ...(n.properties ?? []).filter((p) => ['expanded', 'valuetext', 'valuenow', 'disabled', 'pressed', 'live'].includes(p.name)).map((p) => `${p.name}=${value(p.value)}`)].filter((x) => x !== undefined && x !== '').join(' | '));
      out = { out, ax: tree };
    }
    await sleep(s.waitMs ?? 1500);
    const measure = await ev(`(() => { const r = (q) => { const e = document.querySelector(q); if (!e) return null; const b = e.getBoundingClientRect(); return [Math.round(b.x), Math.round(b.y), Math.round(b.width), Math.round(b.height), e.scrollHeight]; }; return { sidebar: r('#sidebar'), move: r('#move-section'), legend: r('#move-legend'), info: r('#info'), errors: window.__errs ?? [] }; })()`);
    const shot = await S('Page.captureScreenshot', { format: 'png' });
    writeFileSync(join(outDir, `${s.name}.png`), Buffer.from(shot.data, 'base64'));
    results.push({ name: s.name, out, measure });
    await send('Target.closeTarget', { targetId });
  }
} finally {
  ws.close(); chrome.kill();
}
writeFileSync(join(outDir, 'results.json'), JSON.stringify(results, null, 1));
console.log(JSON.stringify(results));
