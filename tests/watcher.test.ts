// The watcher's yardstick of goal 10, W3 to W5 (docs/workstreams/archive/2026/2026-12-17-feat-arms-core-back/plan.md): what a person
// watching a walker and a runner sees first, held by the real meshes and the real mover at every per cent of each
// movement. W3: no bone of an arm comes into a bone of the trunk, the pelvis or a leg, and no muscle of an arm into a
// muscle of the trunk or a thigh, further than at rest. W4: no point of a hand passes the body's middle line. W5: the
// head faces forward and stays level, within 2 degrees, a yardstick of the builder's on the owner session's word of
// 2026-12-16; the test counts the head's bend beyond the trunk's own, so running's head, bent 3.1 degrees with its
// lean, passes here while W5 as worded is not met (the owner's choice A, 2026-12-17; docs/techdebt.md, TD-010).
// Where a text gives the head another way, the test is to say so with the text.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, KHRMeshQuantization } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';
import { beforeAll, describe, expect, it } from 'vitest';
import { ANIMATIONS } from '../src/content/animations';
import { Catalog } from '../src/model/catalog';
import type { JointsFile } from '../src/model/movement';
import { hipCentre, pelvisTurn, turnedPoint } from '../src/model/pelvis';
import { fromRest, pelvisAt, poseAt, sortTracks } from '../src/model/stride';
import type { ModelIndex } from '../src/model/types';
import type { BodyModel, PoseBuffers } from '../src/viewer/body-model';
import { Mover } from '../src/viewer/mover';

const dataDir = join(__dirname, '..', 'public', 'data');
const index = JSON.parse(readFileSync(join(dataDir, 'index.json'), 'utf8')) as ModelIndex;
const joints = JSON.parse(readFileSync(join(dataDir, 'joints.json'), 'utf8')) as JointsFile;
const catalog = new Catalog(index);
const SIDES = ['left', 'right'] as const;
/** W5's yardstick, the builder's: degrees. */
const LEVEL = 2;

const byId = new Map(index.parts.map((part, i) => [part.id, i]));
const inChain = (chain: string, mixed = false) => new Set([...joints.chains[chain]!.parts, ...(mixed ? joints.chains[chain]!.mixed : [])].map((id) => byId.get(id)).filter((i): i is number => i !== undefined));
const limbs = new Set([...SIDES.flatMap((side) => [...inChain(`${side}-arm`, true), ...inChain(`${side}-leg`, true)]), ...inChain('head', true), ...inChain('jaw', true)]);
const bone = (i: number) => index.parts[i]!.group === 'bone';
const muscle = (i: number) => index.parts[i]!.group === 'muscle';
const named = (name: string) => index.parts.findIndex((part) => part.name === name);

/** The bones of an arm below the shoulder: the humerus, the forearm's and the hand's. The collarbone and the shoulder blade lie at the trunk at rest. */
const armBones = (side: string) => [...inChain(`${side}-arm`)].filter((i) => bone(i) && !/clavicle|scapula/.test(index.parts[i]!.name));
const handBones = (side: string) => armBones(side).filter((i) => !/humerus|radius|ulna/.test(index.parts[i]!.name));
/** The bones of the trunk and the pelvis: every bone in no limb, the head or the jaw, and not of the shoulder girdle, which hangs on the arm's first joints and lies at the trunk at rest. */
const trunkBones = index.parts.map((_, i) => i).filter((i) => bone(i) && !limbs.has(i) && !/clavicle|scapula/.test(index.parts[i]!.name));
const legBones = SIDES.flatMap((side) => [...inChain(`${side}-leg`)].filter(bone));
/** The bones or the muscles that one leg's chain carries whole: W3 leg against leg, goal 12. */
const legParts = (side: string, kind: (i: number) => boolean) => [...inChain(`${side}-leg`)].filter(kind);
/** The points of each leg's parts inside the other leg's parts of the same kind, both ways summed: bones every 4th point, muscles every 8th. */
const legInLeg = () => ({
  bones: inside(legParts('left', bone), legParts('right', bone), 4) + inside(legParts('right', bone), legParts('left', bone), 4),
  muscles: inside(legParts('left', muscle), legParts('right', muscle), 8) + inside(legParts('right', muscle), legParts('left', muscle), 8),
});
const armMuscles = (side: string) => [...inChain(`${side}-arm`)].filter(muscle);
/** The muscles of the trunk, which no limb carries whole or in part, and the muscles of both legs. */
const trunkMuscles = index.parts.map((_, i) => i).filter((i) => muscle(i) && !limbs.has(i));
const legMuscles = SIDES.flatMap((side) => [...inChain(`${side}-leg`, true)].filter(muscle));
const skull = ['frontal bone', 'occipital bone', 'left temporal bone', 'right temporal bone'].map(named);

interface Mesh {
  buffers: PoseBuffers;
  triangles: Uint32Array;
}
const meshes = new Map<number, Mesh>();

beforeAll(async () => {
  await MeshoptDecoder.ready;
  const io = new NodeIO().registerExtensions([EXTMeshoptCompression, KHRMeshQuantization]).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
  const wanted = new Map(index.parts.map((part, i) => [part.id, i]));
  for (const layerId of ['skeleton', 'muscles']) {
    const layer = index.layers.find((l) => l.id === layerId)!;
    for (const file of layer.files) {
      const doc = await io.readBinary(new Uint8Array(readFileSync(join(dataDir, file.file))));
      for (const node of doc.getRoot().listNodes()) {
        const partIndex = wanted.get(node.getName());
        const primitive = node.getMesh()?.listPrimitives()[0];
        if (partIndex === undefined || !primitive) continue;
        const m = node.getWorldMatrix();
        const local = primitive.getAttribute('POSITION')!;
        const rest = new Float32Array(local.getCount() * 3);
        const p = [0, 0, 0];
        for (let i = 0; i < local.getCount(); i++) {
          local.getElement(i, p);
          rest[i * 3] = m[0]! * p[0]! + m[4]! * p[1]! + m[8]! * p[2]! + m[12]!;
          rest[i * 3 + 1] = m[1]! * p[0]! + m[5]! * p[1]! + m[9]! * p[2]! + m[13]!;
          rest[i * 3 + 2] = m[2]! * p[0]! + m[6]! * p[1]! + m[10]! * p[2]! + m[14]!;
        }
        meshes.set(partIndex, {
          buffers: { rest, positions: new Float32Array(rest), restNormals: null, normals: null, changed: () => {} },
          triangles: new Uint32Array(primitive.getIndices()!.getArray()!),
        });
      }
    }
  }
}, 120_000);

const model = { poseBuffers: (i: number) => meshes.get(i)?.buffers ?? null, posed: (i: number) => meshes.get(i)?.buffers } as unknown as BodyModel;

/**
 * A closed mesh as it lies now, ready to be asked whether a point is inside: its box, and its triangles sorted into a
 * grid seen along x, so that a ray from the point toward +x meets only the triangles of one cell.
 */
class Solid {
  readonly min = [Infinity, Infinity, Infinity];
  readonly max = [-Infinity, -Infinity, -Infinity];
  private readonly cells = new Map<number, number[]>();
  private readonly size: number;
  constructor(
    private readonly points: Float32Array,
    private readonly triangles: Uint32Array,
  ) {
    for (let o = 0; o < points.length; o += 3) for (let k = 0; k < 3; k++) {
      this.min[k] = Math.min(this.min[k]!, points[o + k]!);
      this.max[k] = Math.max(this.max[k]!, points[o + k]!);
    }
    this.size = Math.max((this.max[1]! - this.min[1]!) / 24, (this.max[2]! - this.min[2]!) / 24, 0.002);
    for (let t = 0; t < triangles.length; t += 3) {
      let y0 = Infinity, y1 = -Infinity, z0 = Infinity, z1 = -Infinity;
      for (let k = 0; k < 3; k++) {
        const o = triangles[t + k]! * 3;
        y0 = Math.min(y0, points[o + 1]!);
        y1 = Math.max(y1, points[o + 1]!);
        z0 = Math.min(z0, points[o + 2]!);
        z1 = Math.max(z1, points[o + 2]!);
      }
      for (let a = this.cell(y0, 1); a <= this.cell(y1, 1); a++) for (let b = this.cell(z0, 2); b <= this.cell(z1, 2); b++) {
        const key = a * 4096 + b;
        const list = this.cells.get(key);
        if (list) list.push(t);
        else this.cells.set(key, [t]);
      }
    }
  }
  private cell(v: number, k: number): number {
    return Math.floor((v - this.min[k]!) / this.size);
  }
  /** An odd count of crossings of the ray toward +x: inside. */
  inside(x: number, y: number, z: number): boolean {
    if (x < this.min[0]! || x > this.max[0]! || y < this.min[1]! || y > this.max[1]! || z < this.min[2]! || z > this.max[2]!) return false;
    const p = this.points;
    let crossings = 0;
    for (const t of this.cells.get(this.cell(y, 1) * 4096 + this.cell(z, 2)) ?? []) {
      const a = this.triangles[t]! * 3, b = this.triangles[t + 1]! * 3, c = this.triangles[t + 2]! * 3;
      const ay = p[a + 1]! - y, az = p[a + 2]! - z, by = p[b + 1]! - y, bz = p[b + 2]! - z, cy = p[c + 1]! - y, cz = p[c + 2]! - z;
      const w0 = by * cz - bz * cy, w1 = cy * az - cz * ay, w2 = ay * bz - az * by;
      if (!((w0 >= 0 && w1 >= 0 && w2 >= 0) || (w0 <= 0 && w1 <= 0 && w2 <= 0))) continue;
      const sum = w0 + w1 + w2;
      if (sum === 0) continue;
      if ((w0 * p[a]! + w1 * p[b]! + w2 * p[c]!) / sum > x) crossings++;
    }
    return crossings % 2 === 1;
  }
}

/** How many of every `step`-th point of the parts lie inside any of the solids, as they lie now. */
function inside(parts: readonly number[], solids: readonly number[], step: number): number {
  const built = solids.filter((i) => meshes.has(i)).map((i) => new Solid(meshes.get(i)!.buffers.positions, meshes.get(i)!.triangles));
  let count = 0;
  for (const i of parts) {
    const points = meshes.get(i)?.buffers.positions;
    if (!points) continue;
    for (let o = 0; o < points.length; o += step * 3) if (built.some((s) => s.inside(points[o]!, points[o + 1]!, points[o + 2]!))) count++;
  }
  return count;
}

function middle(i: number): [number, number, number] {
  const points = meshes.get(i)!.buffers.positions;
  const sum = [0, 0, 0];
  for (let o = 0; o < points.length; o += 3) for (let k = 0; k < 3; k++) sum[k]! += points[o + k]!;
  return sum.map((v) => (v * 3) / points.length) as [number, number, number];
}

/**
 * The head's way in degrees, from the middles of four bones of the skull: turned to the left, bent forward, and bent
 * to the left. With the pelvis's turn of the whole body, in the room (goal 12).
 */
function headWay(body: number[] | null = null): { turn: number; bend: number; tilt: number } {
  const [front, back, left, right] = skull.map(middle).map((p) => (body ? turnedPoint(body, p) : p));
  const f = [front![0] - back![0], front![1] - back![1], front![2] - back![2]];
  const l = [left![0] - right![0], left![1] - right![1], left![2] - right![2]];
  const deg = (v: number) => (v * 180) / Math.PI;
  return {
    turn: deg(Math.atan2(f[0]!, f[2]!)),
    bend: deg(-Math.atan2(f[1]!, Math.hypot(f[0]!, f[2]!))),
    tilt: deg(-Math.atan2(l[1]!, Math.hypot(l[0]!, l[2]!))),
  };
}

/** The farthest that any point of a hand reaches across the middle line, x = 0, in metres: 0 when none does. */
function across(side: string): number {
  let most = 0;
  for (const i of handBones(side)) {
    const points = meshes.get(i)!.buffers.positions;
    for (let o = 0; o < points.length; o += 3) most = Math.max(most, side === 'left' ? -points[o]! : points[o]!);
  }
  return most;
}

describe('the watcher\'s yardstick, W3 to W5, in each movement at every per cent', () => {
  it('finds what it measures in the model', () => {
    for (const side of SIDES) {
      expect(armBones(side).map((i) => index.parts[i]!.name)).toEqual(expect.arrayContaining([`${side} humerus`, `${side} radius`, `${side} ulna`, `${side} capitate`]));
      expect(handBones(side).length).toBeGreaterThan(20);
      expect(armMuscles(side).length).toBeGreaterThan(10);
    }
    expect(trunkBones.map((i) => index.parts[i]!.name)).toEqual(expect.arrayContaining(['sacrum', 'left first rib', 'fifth lumbar vertebra', 'manubrium']));
    expect(trunkBones.some((i) => /humerus|femur|clavicle|scapula/.test(index.parts[i]!.name))).toBe(false);
    expect(trunkMuscles.map((i) => index.parts[i]!.name)).toEqual(expect.arrayContaining(['left rectus abdominis muscle', 'diaphragm']));
    expect(skull.every((i) => i >= 0 && meshes.has(i))).toBe(true);
    for (const side of SIDES) {
      expect(legParts(side, bone).map((i) => index.parts[i]!.name)).toEqual(expect.arrayContaining([`${side} femur`, `${side} tibia`, `${side} calcaneus`]));
      expect(legParts(side, muscle).length).toBeGreaterThan(10);
    }
    // At rest the legs do not lie in each other.
    expect(legInLeg()).toEqual({ bones: 0, muscles: 0 });
    // At rest the hands hang on their own side and the head faces forward and stands level.
    for (const side of SIDES) expect(across(side)).toBe(0);
    // The line from the occipital bone's middle to the frontal bone's rises by the skull's own shape, so the head's
    // bend is counted from rest; its turn and its tilt are near nothing at rest, as the skull's halves match.
    const rest = headWay();
    expect(Math.abs(rest.turn)).toBeLessThan(LEVEL);
    expect(Math.abs(rest.tilt)).toBeLessThan(LEVEL);
  });

  it('turns each of the trunk\'s axes alone the way the runner\'s lumbar joint moves', () => {
    // Goal 12: the study's rotation, positive with the right shoulder forward, is the trunk's turn to the left; its
    // bending to the right is the trunk's side bend negative; its extension is the trunk's bend forward negative.
    const mover = new Mover(catalog, model, joints);
    const c7 = named('seventh cervical vertebra');
    const shoulders = (['right', 'left'] as const).map((side) => named(`${side} clavicle`));
    // A joint keeps an angle that is not named, so each pose names all three, the others at rest.
    const pose = (axis: string, degrees: number) => {
      mover.setAngles(['flexion', 'lateral flexion', 'rotation'].map((a) => ({ jointId: 'trunk', axis: a, angle: a === axis ? (degrees * Math.PI) / 180 : 0 })));
      return { c7: middle(c7), right: middle(shoulders[0]!), left: middle(shoulders[1]!) };
    };
    const rest = pose('rotation', 0);
    const turned = pose('rotation', 9.2);
    expect(turned.right[2] - rest.right[2]).toBeGreaterThan(0.01);
    expect(turned.left[2] - rest.left[2]).toBeLessThan(-0.01);
    const bentRight = pose('lateral flexion', -7.2);
    expect(bentRight.c7[0] - rest.c7[0]).toBeLessThan(-0.02);
    const bentForward = pose('flexion', 3);
    expect(bentForward.c7[2] - rest.c7[2]).toBeGreaterThan(0.01);
    // Walking's rock: Ceccato's thorax line, from T3's back point to the top of the breastbone, turns by
    // THORAX_PER_DEGREE (tools/walking/trunk.mjs) for each degree of the trunk's bend.
    const t3 = named('third thoracic vertebra');
    const breastbone = named('manubrium');
    const pick = (part: number, better: (p: Float32Array, k: number, b: number) => boolean) => {
      const p = meshes.get(part)!.buffers.rest;
      let best = 0;
      for (let k = 0; k < p.length / 3; k++) if (better(p, k, best)) best = k;
      return best;
    };
    const back = pick(t3, (p, k, b) => p[k * 3 + 2]! < p[b * 3 + 2]!);
    const top = pick(breastbone, (p, k, b) => p[k * 3 + 1]! > p[b * 3 + 1]!);
    const thorax = () => {
      const a = meshes.get(t3)!.buffers.positions;
      const m = meshes.get(breastbone)!.buffers.positions;
      return (Math.atan2(a[back * 3 + 1]! - m[top * 3 + 1]!, m[top * 3 + 2]! - a[back * 3 + 2]!) * 180) / Math.PI;
    };
    pose('flexion', 0);
    const upright = thorax();
    pose('flexion', 1.6);
    expect(thorax() - upright).toBeCloseTo(1.6 * 0.945, 2);
    // Back to rest: the meshes are shared with the tests after this one.
    pose('flexion', 0);
    expect(middle(c7)).toEqual(rest.c7);
  });

  for (const animation of ANIMATIONS) {
    it(`${animation.id}: nothing passes through, the hands stay on their side, the head faces forward and level but for the trunk's bend`, () => {
      const mover = new Mover(catalog, model, joints);
      const tracks = sortTracks(animation, (jointId, axis) => Boolean(mover.joint(jointId)?.axes[axis]));
      const at = (place: number) =>
        mover.setAngles(poseAt(tracks, place).map(({ jointId, axis, degrees }) => ({ jointId, axis, angle: (fromRest(degrees, mover.joint(jointId)?.bentAtRest, axis) * Math.PI) / 180 })));
      const rest = headWay();
      // The pelvis turns the whole body about the middle of the hips; the head is measured in the room with it.
      const centre = hipCentre(mover.joint('right-hip')!.point, mover.joint('left-hip')!.point);
      // A file whose neck holds the head is held to W5 as worded: level and ahead against the room. Without a neck's
      // track the head goes with the trunk's bend, which is counted off, as goal 10 left it.
      const held = animation.tracks.some((t) => t.joint === 'neck');
      const restBones = Object.fromEntries(SIDES.map((side) => [side, inside(armBones(side), [...trunkBones, ...legBones], 4)]));
      const restMuscles = Object.fromEntries(SIDES.map((side) => [side, inside(armMuscles(side), [...trunkMuscles, ...legMuscles], 8)]));
      const restLegs = legInLeg();
      const found: string[] = [];
      for (let place = 0; place < 100; place++) {
        at(place);
        // Goal 12: the pelvis now turns the whole body, which moves nothing against anything else, so it is not
        // played here; the leg against the other leg is counted, as the arm against the trunk is.
        const legs = legInLeg();
        if (legs.bones > restLegs.bones) found.push(`W3 at ${place}: ${legs.bones - restLegs.bones} more points of a leg's bones inside the other leg's bones than at rest`);
        if (legs.muscles > restLegs.muscles) found.push(`W3 at ${place}: ${legs.muscles - restLegs.muscles} more points of a leg's muscles inside the other leg's muscles than at rest`);
        for (const side of SIDES) {
          const bones = inside(armBones(side), [...trunkBones, ...legBones], 4);
          if (bones > restBones[side]!) found.push(`W3 at ${place}: ${bones - restBones[side]!} more points of the ${side} arm's bones inside another bone than at rest`);
          const muscles = inside(armMuscles(side), [...trunkMuscles, ...legMuscles], 8);
          if (muscles > restMuscles[side]!) found.push(`W3 at ${place}: ${muscles - restMuscles[side]!} more points of the ${side} arm's muscles inside a muscle of the trunk or a thigh than at rest`);
          const crossed = across(side);
          if (crossed > 0) found.push(`W4 at ${place}: the ${side} hand reaches ${(crossed * 1000).toFixed(1)} mm across the middle line`);
        }
        const head = headWay(tracks.pelvis.length ? pelvisTurn(pelvisAt(tracks, place), centre) : null);
        const trunkBend = held ? 0 : (poseAt(tracks, place).find((t) => t.jointId === 'trunk' && t.axis === 'flexion')?.degrees ?? 0);
        for (const [name, value] of Object.entries(head)) {
          const moved = value - rest[name as keyof typeof rest] - (name === 'bend' ? trunkBend : 0);
          if (Math.abs(moved) > LEVEL) found.push(`W5 at ${place}: the head ${name} ${moved.toFixed(1)} degrees from rest`);
        }
      }
      expect(found).toEqual([]);
    }, 600_000);
  }
});
