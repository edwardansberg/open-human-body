// Serves the production build from dist/ and checks that the site answers
// as a browser needs it to: the page, its script and style, the model index
// and every layer file.
//
//   npm run build && node tools/smoke.mjs
//
// It does not open a browser, so it proves nothing about the 3D picture.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { preview } from 'vite';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const localIndex = JSON.parse(readFileSync(join(root, 'public', 'data', 'index.json'), 'utf8'));

const failures = [];
function check(condition, message) {
  console.log(`${condition ? 'ok  ' : 'FAIL'} ${message}`);
  if (!condition) failures.push(message);
}

const server = await preview({ root, logLevel: 'silent', preview: { host: '127.0.0.1', port: 4173, strictPort: false } });
try {
  const base = server.resolvedUrls?.local[0];
  if (!base) throw new Error('The preview server gave no address.');

  const page = await fetch(base);
  const html = await page.text();
  check(page.status === 200, `the page answers at ${base}`);
  check(html.includes('<title>Open Human Body</title>'), 'the page is the app');

  // Addresses in the built page are relative, so that the site runs from any path.
  const assets = [...html.matchAll(/(?:src|href)="(\.\/assets\/[^"]+)"/g)].map((match) => match[1]);
  check(assets.some((a) => a.endsWith('.js')) && assets.some((a) => a.endsWith('.css')), 'the page links its script and its style with relative addresses');
  for (const asset of assets) {
    const response = await fetch(new URL(asset, base));
    check(response.status === 200, `${asset} is served`);
  }

  const indexResponse = await fetch(new URL('data/index.json', base));
  const index = indexResponse.status === 200 ? await indexResponse.json() : null;
  check(index?.revision === localIndex.revision, `the model index is served with revision ${localIndex.revision}`);
  for (const file of localIndex.layers.flatMap((layer) => layer.files)) {
    const response = await fetch(new URL(`data/${file.file}?v=${localIndex.revision}`, base));
    const bytes = response.status === 200 ? (await response.arrayBuffer()).byteLength : 0;
    check(bytes === file.bytes, `${file.file} is served complete (${file.bytes} bytes)`);
  }
  {
    // The joints of the Move mode.
    const response = await fetch(new URL(`data/${localIndex.movement.file}?v=${localIndex.revision}`, base));
    const bytes = response.status === 200 ? (await response.arrayBuffer()).byteLength : 0;
    check(bytes === localIndex.movement.bytes, `${localIndex.movement.file} is served complete (${localIndex.movement.bytes} bytes)`);
  }
  for (const [id, source] of Object.entries(localIndex.sources)) {
    const response = await fetch(new URL(`data/${id}/LICENSE.md`, base));
    const text = response.status === 200 ? await response.text() : '';
    check(text.includes(source.licence), `data/${id}/LICENSE.md is served and names ${source.licence}`);
  }
} catch (error) {
  failures.push(String(error));
  console.error(error);
} finally {
  await server.close();
}

if (failures.length > 0) {
  console.error(`smoke check failed: ${failures.length} problem(s)`);
  process.exit(1);
}
console.log('smoke check passed');
