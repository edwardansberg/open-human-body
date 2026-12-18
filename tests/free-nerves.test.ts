// The nerves that stand free of every other part (src/content/free-nerves.ts, TD-014), measured again from the layer
// files: a nerve is free when one of its points lies more than 20 mm from every point of every part of the other
// layers outside the skin's: the muscles, the skeleton, the organs, the vessels, and the brain, the cord and the
// meninges of its own layer.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, KHRMeshQuantization } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';
import { beforeAll, describe, expect, it } from 'vitest';
import { FREE_NERVES } from '../src/content/free-nerves';
import type { ModelIndex } from '../src/model/types';

const dataDir = join(__dirname, '..', 'public', 'data');
const index = JSON.parse(readFileSync(join(dataDir, 'index.json'), 'utf8')) as ModelIndex;
const groupOf = new Map(index.parts.map((p) => [p.id, p.group]));
const nameOf = new Map(index.parts.map((p) => [p.id, p.name]));
/** Metres: further than this from every other part, a point of a nerve hangs free. */
const FREE = 0.02;

/** The world points of every part of a layer that `want` takes, by the part's id. */
async function points(layerId: string, want: (id: string) => boolean): Promise<Map<string, Float32Array>> {
  const io = new NodeIO().registerExtensions([EXTMeshoptCompression, KHRMeshQuantization]).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
  const out = new Map<string, Float32Array>();
  for (const file of index.layers.find((l) => l.id === layerId)!.files) {
    const doc = await io.readBinary(new Uint8Array(readFileSync(join(dataDir, file.file))));
    for (const node of doc.getRoot().listNodes()) {
      const primitive = node.getMesh()?.listPrimitives()[0];
      if (!primitive || !want(node.getName())) continue;
      const m = node.getWorldMatrix();
      const local = primitive.getAttribute('POSITION')!;
      const world = new Float32Array(local.getCount() * 3);
      const p = [0, 0, 0];
      for (let i = 0; i < local.getCount(); i++) {
        local.getElement(i, p);
        for (let k = 0; k < 3; k++) world[i * 3 + k] = m[k]! * p[0]! + m[4 + k]! * p[1]! + m[8 + k]! * p[2]! + m[12 + k]!;
      }
      out.set(node.getName(), world);
    }
  }
  return out;
}

/** The other parts' points sorted into cubes of FREE's side, so that a point's neighbours within FREE lie in the 27 cubes round it. */
class Cubes {
  private readonly start: Int32Array;
  private readonly flat: Float32Array;
  private readonly size = [0, 0, 0];
  constructor(
    sets: Float32Array[],
    private readonly low: number[],
    high: number[],
  ) {
    for (let k = 0; k < 3; k++) this.size[k] = Math.ceil((high[k]! - low[k]!) / FREE) + 1;
    const cells = this.size[0]! * this.size[1]! * this.size[2]!;
    const count = new Int32Array(cells + 1);
    for (const set of sets) for (let i = 0; i < set.length; i += 3) count[this.cell(set[i]!, set[i + 1]!, set[i + 2]!) + 1]!++;
    for (let c = 0; c < cells; c++) count[c + 1]! += count[c]!;
    this.start = count;
    this.flat = new Float32Array(count[cells]! * 3);
    const fill = new Int32Array(count.subarray(0, cells));
    for (const set of sets) {
      for (let i = 0; i < set.length; i += 3) {
        const at = fill[this.cell(set[i]!, set[i + 1]!, set[i + 2]!)]!++;
        this.flat.set(set.subarray(i, i + 3), at * 3);
      }
    }
  }
  private axis(v: number, k: number): number {
    return Math.min(this.size[k]! - 1, Math.max(0, Math.floor((v - this.low[k]!) / FREE)));
  }
  private cell(x: number, y: number, z: number): number {
    return (this.axis(x, 0) * this.size[1]! + this.axis(y, 1)) * this.size[2]! + this.axis(z, 2);
  }
  /** Whether a point of another part lies within FREE of this one. */
  near(x: number, y: number, z: number): boolean {
    const [cx, cy, cz] = [this.axis(x, 0), this.axis(y, 1), this.axis(z, 2)];
    for (let a = Math.max(0, cx - 1); a <= Math.min(this.size[0]! - 1, cx + 1); a++) {
      for (let b = Math.max(0, cy - 1); b <= Math.min(this.size[1]! - 1, cy + 1); b++) {
        for (let c = Math.max(0, cz - 1); c <= Math.min(this.size[2]! - 1, cz + 1); c++) {
          const cell = (a * this.size[1]! + b) * this.size[2]! + c;
          for (let j = this.start[cell]!; j < this.start[cell + 1]!; j++) {
            if ((this.flat[j * 3]! - x) ** 2 + (this.flat[j * 3 + 1]! - y) ** 2 + (this.flat[j * 3 + 2]! - z) ** 2 <= FREE * FREE) return true;
          }
        }
      }
    }
    return false;
  }
}

let free: string[] = [];
let nerveCount = 0;

beforeAll(async () => {
  await MeshoptDecoder.ready;
  const nerves = await points('nervous', (id) => groupOf.get(id) === 'nerve');
  nerveCount = nerves.size;
  const others: Float32Array[] = [];
  for (const layer of ['muscles', 'skeleton', 'organs', 'vessels']) others.push(...(await points(layer, () => true)).values());
  others.push(...(await points('nervous', (id) => groupOf.get(id) !== 'nerve')).values());
  const low = [Infinity, Infinity, Infinity];
  const high = [-Infinity, -Infinity, -Infinity];
  for (const set of [...others, ...nerves.values()]) {
    for (let i = 0; i < set.length; i += 3) for (let k = 0; k < 3; k++) {
      low[k] = Math.min(low[k]!, set[i + k]!);
      high[k] = Math.max(high[k]!, set[i + k]!);
    }
  }
  const cubes = new Cubes(others, low, high);
  free = [...nerves].filter(([, set]) => {
    for (let i = 0; i < set.length; i += 3) if (!cubes.near(set[i]!, set[i + 1]!, set[i + 2]!)) return true;
    return false;
  }).map(([id]) => id).sort();
}, 300_000);

describe('the nerves that stand free of every other part', () => {
  it('are measured among all the nerves of the model', () => {
    expect(nerveCount).toBeGreaterThan(250);
  });

  it('are those that src/content/free-nerves.ts lists, and no other', () => {
    expect(free.map((id) => nameOf.get(id))).toEqual([...FREE_NERVES].sort().map((id) => nameOf.get(id)));
  });

  it('are not picked by the word "cutaneous", which also names nerves that lie on the muscles', () => {
    const named = index.parts.filter((p) => groupOf.get(p.id) === 'nerve' && p.name.includes('cutaneous')).map((p) => p.id);
    expect(named.length).toBeGreaterThan(FREE_NERVES.length);
    expect(named.filter((id) => !free.includes(id))).toContain('ZA-left-lateral-femoral-cutaneous-nerve');
  });
});
