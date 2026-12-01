// Downloads what tools/data/build.mjs needs: the BodyParts3D files into
// .cache/bodyparts3d/ and the Z-Anatomy archive into .cache/z-anatomy/, and
// verifies each against its recorded checksum.
//
//   node tools/data/fetch.mjs
//
// Needed only to rebuild public/data/. The built model is committed, so the
// app installs and runs without these downloads (about 230 MB).
import { createHash } from 'node:crypto';
import { createWriteStream, existsSync, mkdirSync, readFileSync, renameSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { fileURLToPath } from 'node:url';
import { SOURCE, Z_ANATOMY } from './source.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const cacheDir = join(root, '.cache', 'bodyparts3d');
const zCacheDir = join(root, '.cache', 'z-anatomy');

const sha256 = (path) => createHash('sha256').update(readFileSync(path)).digest('hex');

async function fetchOne({ file, bytes, sha256: expected, url = SOURCE.baseUrl + file }, directory = cacheDir) {
  const target = join(directory, file);
  if (existsSync(target) && sha256(target) === expected) {
    console.log(`ok      ${file} (already present)`);
    return;
  }
  console.log(`get     ${url} (${(bytes / 1e6).toFixed(1)} MB)`);
  const response = await fetch(url);
  if (!response.ok || !response.body) throw new Error(`${url}: HTTP ${response.status}`);
  const partial = `${target}.part`;
  await pipeline(Readable.fromWeb(response.body), createWriteStream(partial));
  const actual = sha256(partial);
  if (actual !== expected) {
    rmSync(partial);
    throw new Error(
      `${file}: checksum ${actual} does not match the recorded ${expected}. ` +
        'The source may have published a new release; review it and update tools/data/source.mjs.',
    );
  }
  renameSync(partial, target);
  console.log(`ok      ${file}`);
}

mkdirSync(cacheDir, { recursive: true });
console.log(`${SOURCE.name} ${SOURCE.release}, ${SOURCE.licence}: ${SOURCE.attribution}`);
try {
  for (const entry of [...SOURCE.tables, SOURCE.meshArchive]) await fetchOne(entry);
  mkdirSync(zCacheDir, { recursive: true });
  console.log(`${Z_ANATOMY.name}, ${Z_ANATOMY.licence}: ${Z_ANATOMY.attribution}`);
  await fetchOne(Z_ANATOMY.download, zCacheDir);
  await fetchOne(Z_ANATOMY.licenceText, zCacheDir);
  await fetchOne(Z_ANATOMY.terms, zCacheDir);
} catch (error) {
  console.error(`data:fetch failed: ${error.message}`);
  process.exit(1);
}
