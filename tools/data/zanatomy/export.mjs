// Unpacks the Z-Anatomy download and lets Blender export the parts this
// project takes from it (see export.py for what and why).
//
//   npm run data:export
//
// Needs Blender, from https://www.blender.org/download/ (checked with
// Blender 4.5 LTS). The script looks for it in the environment variable
// BLENDER, then as "blender" on the PATH. Blender runs without a window,
// with factory settings and with scripts inside the .blend file disabled.
//
// Input:  .cache/z-anatomy/Z-Anatomy.zip (see tools/data/fetch.mjs)
// Output: .cache/z-anatomy/export/ (OBJ files and manifest.json)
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
rmSync(exportDir, { recursive: true, force: true });
const result = spawnSync(
  blender,
  ['--background', '--factory-startup', '--disable-autoexec', blendPath, '--python', join(here, 'export.py'), '--', exportDir],
  { encoding: 'utf8', maxBuffer: 1 << 28 },
);
if (result.error) {
  fail(`Blender could not be started as "${blender}" (${result.error.message}). Install it from blender.org and set the environment variable BLENDER to its program file.`);
}
const summary = (result.stdout ?? '').split(/\r?\n/).find((line) => line.startsWith('export:'));
if (result.status !== 0 || !summary || !existsSync(join(exportDir, 'manifest.json'))) {
  console.error((result.stdout ?? '').split(/\r?\n/).slice(-15).join('\n'));
  console.error(result.stderr ?? '');
  fail('Blender did not finish the export.');
}
console.log(summary);
