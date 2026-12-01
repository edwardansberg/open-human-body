// Unpacks the Z-Anatomy download and lets Blender read it.
//
//   npm run data:inventory   list every object of Z-Anatomy, for the audit
//   npm run data:export      export the objects that the audit's list names
//
// The order of the whole pipeline is in docs/dev/data-pipeline.md.
//
// Needs Blender, from https://www.blender.org/download/ (checked with
// Blender 4.5 LTS). The script looks for it in the environment variable
// BLENDER, then as "blender" on the PATH. Blender runs without a window,
// with factory settings and with scripts inside the .blend file disabled.
//
// Input:  .cache/z-anatomy/Z-Anatomy.zip (see tools/data/fetch.mjs) and, for
//         the export, tools/data/zanatomy/take.json (see tools/audit/audit.mjs)
// Output: .cache/z-anatomy/inventory.json, or .cache/z-anatomy/export/ (OBJ
//         files and manifest.json)
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { unzipSync } from 'fflate';
import { Z_ANATOMY } from '../source.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const cacheDir = join(here, '..', '..', '..', '.cache', 'z-anatomy');
const zipPath = join(cacheDir, Z_ANATOMY.download.file);
const blendDir = join(cacheDir, 'blend');
const blendPath = join(blendDir, 'Startup.blend');
const exportDir = join(cacheDir, 'export');
const inventoryPath = join(cacheDir, 'inventory.json');
const takePath = join(here, 'take.json');
const inventoryOnly = process.argv.includes('--inventory');

function fail(message) {
  console.error(`data:export failed: ${message}`);
  process.exit(1);
}

if (!existsSync(zipPath)) fail(`${zipPath} is missing. Run "npm run data:fetch" first.`);

// Only the model file is unpacked; the template's own scripts are left in the archive.
const files = unzipSync(readFileSync(zipPath), { filter: (file) => file.name.endsWith('Startup.blend') });
const blend = Object.values(files)[0];
if (!blend) fail(`${Z_ANATOMY.download.file} holds no Startup.blend.`);
mkdirSync(blendDir, { recursive: true });
writeFileSync(blendPath, blend);

const blender = process.env.BLENDER || 'blender';
if (!inventoryOnly) {
  if (!existsSync(takePath)) fail(`${takePath} is missing. Run "npm run data:plan" first.`);
  rmSync(exportDir, { recursive: true, force: true });
}
const script = inventoryOnly ? ['inspect.py', '--', inventoryPath] : ['export.py', '--', takePath, exportDir];
const result = spawnSync(
  blender,
  ['--background', '--factory-startup', '--disable-autoexec', blendPath, '--python', join(here, script[0]), ...script.slice(1)],
  { encoding: 'utf8', maxBuffer: 1 << 28 },
);
if (result.error) {
  fail(`Blender could not be started as "${blender}" (${result.error.message}). Install it from blender.org and set the environment variable BLENDER to its program file.`);
}
const lines = (result.stdout ?? '').split(/\r?\n/).filter((line) => /^(export|inspect):/.test(line));
const summary = lines.join('\n');
if (result.status !== 0 || !summary || !existsSync(inventoryOnly ? inventoryPath : join(exportDir, 'manifest.json'))) {
  console.error((result.stdout ?? '').split(/\r?\n/).slice(-15).join('\n'));
  console.error(result.stderr ?? '');
  fail('Blender did not finish.');
}
console.log(summary);
