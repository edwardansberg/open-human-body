// Goal 16: takes the plan's pictures of the local dev server (npm run dev) with a headless Chrome on a throwaway
// profile in the system's temporary folder. Run from outside the repository; it reads only the dev server.
// node shoot.mjs <plan.json> <outDir>
// plan.json: { base, css?: path, js?: path, shots: [{ name, width, height, dsf?, hash?, script?, waitMs?, fullPanel? }] }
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
