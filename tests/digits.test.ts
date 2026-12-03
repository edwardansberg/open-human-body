// Fingers and toes: the real bones of the hands and feet and the muscles that
// run to them, bent by the real mover. What a slider says is what the bones
// do: which way, how far, and nothing but the fingers or toes it names.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, KHRMeshQuantization } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';
import { beforeAll, describe, expect, it } from 'vitest';
import { MOVEMENTS } from '../src/content/movements';
import { Catalog } from '../src/model/catalog';
import { geared, type JointsFile } from '../src/model/movement';
import type { ModelIndex } from '../src/model/types';
import type { BodyModel, PoseBuffers } from '../src/viewer/body-model';
import { Mover } from '../src/viewer/mover';

const dataDir = join(__dirname, '..', 'public', 'data');
const index = JSON.parse(readFileSync(join(dataDir, 'index.json'), 'utf8')) as ModelIndex;
const joints = JSON.parse(readFileSync(join(dataDir, 'joints.json'), 'utf8')) as JointsFile;
const catalog = new Catalog(index);
const joint = (id: string) => joints.joints.find((j) => j.id === id)!;
const degrees = (n: number) => (n * Math.PI) / 180;
type P = [number, number, number];

interface Mesh {
  buffers: PoseBuffers;
  triangles: Uint32Array;
}
const meshes = new Map<number, Mesh>();
const sides = ['left', 'right'] as const;
const groups = ['fingers', 'thumb', 'toes', 'big-toe'];
const handAndFoot = /radius|ulna|scaphoid|lunate|triquetr|pisiform|trapezium|trapezoid|capitate|hamate|metacarpal|phalanx|sesamoid|tibia|fibula|talus|calcaneus|navicular|cuboid|cuneiform|metatarsal/;
/** Muscles that run to the fingers, the thumb and the toes, the short ones of hand and foot, and those of the leg that move the foot. */
const runsToThem = /digitorum|digiti|pollicis|hallucis|indicis|lumbrical|interosse|quadratus plantae|tibialis|fibularis|gastrocnemius|soleus/;

beforeAll(async () => {
  await MeshoptDecoder.ready;
  const io = new NodeIO().registerExtensions([EXTMeshoptCompression, KHRMeshQuantization]).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
  const wanted = new Map<string, number>();
  index.parts.forEach((part, i) => {
    if ((part.group === 'bone' && handAndFoot.test(part.name)) || (part.group === 'muscle' && runsToThem.test(part.name))) wanted.set(part.id, i);
  });
  for (const layer of index.layers.filter((l) => l.id === 'skeleton' || l.id === 'muscles')) {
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
});

const model = { poseBuffers: (i: number) => meshes.get(i)?.buffers ?? null, posed: (i: number) => meshes.get(i)?.buffers } as unknown as BodyModel;
const part = (name: string) => {
  const i = index.parts.findIndex((p) => p.name === name);
  if (i < 0 || !meshes.has(i)) throw new Error(`no mesh of "${name}"`);
  return i;
};
const middle = (points: Float32Array): P => {
  const sum: P = [0, 0, 0];
  for (let i = 0; i < points.length; i++) sum[i % 3]! += points[i]! / (points.length / 3);
  return sum;
};
/** Where the middle of a bone is now, and where it is at rest. */
const now = (name: string) => middle(meshes.get(part(name))!.buffers.positions);
const atRest = (name: string) => middle(meshes.get(part(name))!.buffers.rest);
/** How far the points of a part are from their rest places, at most, in metres. */
const moved = (name: string) => {
  const { rest, positions } = meshes.get(part(name))!.buffers;
  let most = 0;
  for (let i = 0; i < rest.length; i += 3) most = Math.max(most, Math.hypot(positions[i]! - rest[i]!, positions[i + 1]! - rest[i + 1]!, positions[i + 2]! - rest[i + 2]!));
  return most;
};
/** The angle between a bone as it lies now and as it lies at rest, in degrees: by its two farthest points at rest. */
const turned = (name: string) => {
  const { rest, positions } = meshes.get(part(name))!.buffers;
  const m = middle(rest);
  let far = 0;
  let farthest = -1;
  for (let i = 0; i < rest.length; i += 3) {
    const d = Math.hypot(rest[i]! - m[0], rest[i + 1]! - m[1], rest[i + 2]! - m[2]);
    if (d > farthest) {
      farthest = d;
      far = i;
    }
  }
  let other = 0;
  farthest = -1;
  for (let i = 0; i < rest.length; i += 3) {
    const d = Math.hypot(rest[i]! - rest[far]!, rest[i + 1]! - rest[far + 1]!, rest[i + 2]! - rest[far + 2]!);
    if (d > farthest) {
      farthest = d;
      other = i;
    }
  }
  const line = (points: Float32Array): P => [points[other]! - points[far]!, points[other + 1]! - points[far + 1]!, points[other + 2]! - points[far + 2]!];
  const a = line(rest);
  const b = line(positions);
  const cos = (a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / (Math.hypot(...a) * Math.hypot(...b));
  return (Math.acos(Math.min(1, Math.max(-1, cos))) * 180) / Math.PI;
};
const fingers = ['index', 'middle', 'ring', 'little'];
const toes = ['second', 'third', 'fourth', 'little'];
const tipOf = (side: string, digit: string) => `distal phalanx of ${side} ${digit}`;
const outwards = (side: string) => (side === 'left' ? 1 : -1);
const limitsOf = (group: string, axis: string) => {
  const pair = MOVEMENTS.find((m) => m.joint === group)!.pairs.find((p) => p.axis === axis)!;
  return { forth: pair.forth.limit, back: pair.back.limit };
};

/** By how many times the edges of the given parts are longer than at rest: the longest, and the one that only a thousandth exceed. */
function stretch(parts: readonly number[]): { longest: number; thousandth: number; worst: string } {
  const all: number[] = [];
  let longest = 0;
  let worst = '';
  for (const partIndex of parts) {
    const mesh = meshes.get(partIndex);
    if (!mesh) continue;
    const { rest, positions } = mesh.buffers;
    const length = (points: Float32Array, a: number, b: number) => Math.hypot(points[a * 3]! - points[b * 3]!, points[a * 3 + 1]! - points[b * 3 + 1]!, points[a * 3 + 2]! - points[b * 3 + 2]!);
    for (let t = 0; t < mesh.triangles.length; t += 3) {
      for (let e = 0; e < 3; e++) {
        const a = mesh.triangles[t + e]!;
        const b = mesh.triangles[t + ((e + 1) % 3)]!;
        const before = length(rest, a, b);
        if (before < 1e-5) continue;
        const ratio = length(positions, a, b) / before;
        all.push(ratio);
        if (ratio > longest) {
          longest = ratio;
          worst = index.parts[partIndex]!.name;
        }
      }
    }
  }
  all.sort((x, y) => x - y);
  return { longest, thousandth: all[Math.floor(all.length * 0.999)] ?? 0, worst };
}

describe('the joints of fingers and toes', () => {
  it('are pins of their arm or leg, each led by one of four joints on each side', () => {
    for (const side of sides) {
      for (const group of groups) {
        const lead = joint(`${side}-${group}`);
        expect(lead.leads!.length, lead.id).toBe(group === 'fingers' || group === 'toes' ? 12 : group === 'thumb' ? 3 : 2);
        expect(Object.keys(lead.axes).sort()).toEqual(['abduction', 'flexion']);
        for (const id of lead.leads!) {
          const pin = joint(id);
          expect(pin.of, id).toBe(lead.id);
          expect(pin.chain, id).toBe(lead.chain);
          expect(pin.ray, id).toBeTruthy();
          expect(pin.order, id).toBeGreaterThanOrEqual(lead.order);
          expect(Object.keys(pin.gear!).sort(), id).toEqual(Object.keys(pin.axes).sort());
          // The pin stands in or at the bones of its own finger.
          const own = joints.bones.filter((bone) => bone.chain === pin.chain && bone.ray === pin.ray);
          expect(own.length, id).toBeGreaterThanOrEqual(3);
        }
        // Every finger has a first pin where the joint begins, and that one alone spreads.
        const first = lead.leads!.map(joint).filter((pin) => pin.order === lead.order);
        expect(first.length, lead.id).toBe(group === 'fingers' || group === 'toes' ? 4 : 1);
        for (const pin of lead.leads!.map(joint)) expect('abduction' in pin.axes, pin.id).toBe(pin.order === lead.order);
      }
    }
  });

  it('come after the wrist and the ankle in the row of joints', () => {
    for (const side of sides) {
      expect(joint(`${side}-fingers`).order).toBeGreaterThan(joint(`${side}-wrist`).order);
      expect(joint(`${side}-thumb`).order).toBeGreaterThan(joint(`${side}-wrist`).order);
      expect(joint(`${side}-toes`).order).toBeGreaterThan(joint(`${side}-ankle`).order);
      expect(joint(`${side}-big-toe`).order).toBeGreaterThan(joint(`${side}-ankle`).order);
    }
  });

  it('take the fingers to a straight line at the one end of the slider and to the ends of their joints at the other', () => {
    for (const side of sides) {
      const lead = joint(`${side}-fingers`);
      const bent = lead.bentAtRest!.flexion!;
      expect(bent).toBeGreaterThanOrEqual(3);
      const [knuckle, middleJoint, endJoint] = lead.ends!;
      for (const id of lead.leads!) {
        const pin = joint(id);
        const end = [knuckle, middleJoint, endJoint][pin.order - lead.order]!;
        // Backwards by as much as the knuckles stand bent: the pin is then straight. Forwards to the knuckle's end: the pin is at its own.
        expect(pin.bentAtRest!.flexion! + (geared(pin, 'flexion', degrees(-bent)) * 180) / Math.PI, id).toBeCloseTo(0, 1);
        expect(pin.bentAtRest!.flexion! + (geared(pin, 'flexion', degrees(knuckle! - bent)) * 180) / Math.PI, id).toBeCloseTo(end, 1);
      }
    }
  });
});

describe('fingers and toes, moved by their sliders', () => {
  it('bend towards the palm and stretch away from it, on both sides', () => {
    for (const side of sides) {
      const mover = new Mover(catalog, model, joints);
      mover.setAngle(`${side}-fingers`, 'flexion', degrees(30));
      for (const finger of fingers) {
        const tip = tipOf(side, `${finger} finger`);
        // The palm looks forwards: the tips come forwards and up.
        expect(now(tip)[2] - atRest(tip)[2], tip).toBeGreaterThan(0.01);
        expect(now(tip)[1] - atRest(tip)[1], tip).toBeGreaterThan(0.01);
      }
      // Nothing else of the hand has moved.
      for (const name of [`distal phalanx of ${side} thumb`, `${side} third metacarpal bone`, `${side} capitate`, `${side} first metacarpal bone`]) expect(moved(name), name).toBe(0);
      mover.setAngle(`${side}-fingers`, 'flexion', degrees(-10));
      for (const finger of fingers) {
        const tip = tipOf(side, `${finger} finger`);
        expect(now(tip)[2] - atRest(tip)[2], tip).toBeLessThan(-0.002);
      }
      mover.rest();
      for (const finger of fingers) expect(moved(tipOf(side, `${finger} finger`))).toBe(0);
    }
  });

  it('turn each bone of a finger by the sum of the joints before it', () => {
    const mover = new Mover(catalog, model, joints);
    mover.setAngle('left-fingers', 'flexion', degrees(40));
    for (const finger of fingers) {
      let sum = 0;
      (['proximal', 'middle', 'distal'] as const).forEach((bone, i) => {
        sum += (geared(joint(`left-${finger}-finger-${i + 1}`), 'flexion', degrees(40)) * 180) / Math.PI;
        // The axes of the three joints of a finger are not quite parallel: a few degrees are lost.
        const found = turned(`${bone} phalanx of left ${finger} finger`);
        expect(Math.abs(found - sum), `${bone} phalanx of the ${finger} finger: ${found} for ${sum}`).toBeLessThan(sum * 0.06 + 1);
      });
    }
  });

  it('spread away from the middle finger, which stays', () => {
    for (const side of sides) {
      const mover = new Mover(catalog, model, joints);
      mover.setAngle(`${side}-fingers`, 'abduction', degrees(15));
      const out = (finger: string) => (now(tipOf(side, `${finger} finger`))[0] - atRest(tipOf(side, `${finger} finger`))[0]) * outwards(side);
      // The thumb's side lies outwards.
      expect(out('index')).toBeGreaterThan(0.01);
      expect(out('ring')).toBeLessThan(-0.005);
      expect(out('little')).toBeLessThan(out('ring'));
      expect(moved(tipOf(side, 'middle finger'))).toBe(0);
      expect(moved(`distal phalanx of ${side} thumb`)).toBe(0);
      mover.setAngle(`${side}-fingers`, 'abduction', degrees(-4));
      expect(out('index')).toBeLessThan(0);
      expect(out('little')).toBeGreaterThan(0);
      mover.rest();
    }
  });

  it('bend the thumb across the palm and lift it off the palm', () => {
    for (const side of sides) {
      const mover = new Mover(catalog, model, joints);
      const tip = `distal phalanx of ${side} thumb`;
      mover.setAngle(`${side}-thumb`, 'flexion', degrees(40));
      // Towards the little finger: inwards.
      expect((now(tip)[0] - atRest(tip)[0]) * outwards(side), tip).toBeLessThan(-0.015);
      expect(moved(`${side} first metacarpal bone`)).toBeGreaterThan(0.002);
      for (const name of [tipOf(side, 'index finger'), `${side} trapezium`, `${side} second metacarpal bone`]) expect(moved(name), name).toBe(0);
      mover.setAngle(`${side}-thumb`, 'flexion', 0);
      mover.setAngle(`${side}-thumb`, 'abduction', degrees(30));
      // Off the palm, which looks forwards.
      expect(now(tip)[2] - atRest(tip)[2], tip).toBeGreaterThan(0.02);
      mover.setAngle(`${side}-thumb`, 'abduction', degrees(-10));
      expect(now(tip)[2] - atRest(tip)[2], tip).toBeLessThan(-0.005);
      mover.rest();
      expect(moved(tip)).toBe(0);
    }
  });

  it('curl the toes down and lift them, spread them away from the second toe, and move the big toe by itself', () => {
    for (const side of sides) {
      const mover = new Mover(catalog, model, joints);
      mover.setAngle(`${side}-toes`, 'flexion', degrees(30));
      for (const toe of toes) expect(now(tipOf(side, `${toe} toe`))[1] - atRest(tipOf(side, `${toe} toe`))[1], `${side} ${toe} toe`).toBeLessThan(-0.004);
      for (const name of [tipOf(side, 'big toe'), `${side} second metatarsal bone`, `${side} calcaneus`]) expect(moved(name), name).toBe(0);
      mover.setAngle(`${side}-toes`, 'flexion', degrees(-30));
      for (const toe of toes) expect(now(tipOf(side, `${toe} toe`))[1] - atRest(tipOf(side, `${toe} toe`))[1], `${side} ${toe} toe`).toBeGreaterThan(0.004);
      mover.setAngle(`${side}-toes`, 'flexion', 0);
      mover.setAngle(`${side}-toes`, 'abduction', degrees(10));
      const out = (toe: string) => (now(tipOf(side, toe))[0] - atRest(tipOf(side, toe))[0]) * outwards(side);
      expect(moved(tipOf(side, 'second toe'))).toBe(0);
      expect(out('third toe')).toBeGreaterThan(0.001);
      expect(out('little toe')).toBeGreaterThan(out('third toe'));
      mover.rest();
      mover.setAngle(`${side}-big-toe`, 'flexion', degrees(-40));
      expect(now(tipOf(side, 'big toe'))[1] - atRest(tipOf(side, 'big toe'))[1]).toBeGreaterThan(0.01);
      for (const toe of toes) expect(moved(tipOf(side, `${toe} toe`))).toBe(0);
      mover.setAngle(`${side}-big-toe`, 'flexion', 0);
      mover.setAngle(`${side}-big-toe`, 'abduction', degrees(10));
      // Away from the second toe: towards the middle of the body.
      expect(out('big toe')).toBeLessThan(-0.002);
      mover.rest();
      expect(moved(tipOf(side, 'big toe'))).toBe(0);
    }
  });

  it('go with the wrist and the ankle, bent as they are', () => {
    const mover = new Mover(catalog, model, joints);
    mover.setAngle('left-fingers', 'flexion', degrees(50));
    const alone = now(tipOf('left', 'index finger'));
    mover.setAngle('left-wrist', 'flexion', degrees(40));
    const both = now(tipOf('left', 'index finger'));
    expect(Math.hypot(both[0] - alone[0], both[1] - alone[1], both[2] - alone[2])).toBeGreaterThan(0.03);
    // The wrist turns the whole hand: the finger keeps its bend against the hand.
    const from = now('left third metacarpal bone');
    const fromRest = atRest('left third metacarpal bone');
    const span = (a: P, b: P) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
    expect(span(both, from)).toBeCloseTo(span(alone, fromRest), 4);
    mover.rest();
    expect(moved(tipOf('left', 'index finger'))).toBe(0);
    expect(moved('left third metacarpal bone')).toBe(0);
  });

  it('are found when a finger, the thumb or a toe is grabbed', () => {
    const mover = new Mover(catalog, model, joints);
    const grabbed = (name: string) => mover.jointOf(part(name))?.id;
    expect(grabbed('middle phalanx of left ring finger')).toBe('left-fingers');
    expect(grabbed('proximal phalanx of right little finger')).toBe('right-fingers');
    expect(grabbed('distal phalanx of left thumb')).toBe('left-thumb');
    expect(grabbed('left first metacarpal bone')).toBe('left-thumb');
    expect(grabbed('left third metacarpal bone')).toBe('left-wrist');
    expect(grabbed('left trapezium')).toBe('left-wrist');
    expect(grabbed('proximal phalanx of left third toe')).toBe('left-toes');
    expect(grabbed('distal phalanx of right big toe')).toBe('right-big-toe');
    expect(grabbed('left first metatarsal bone')).toBe('left-ankle');
    // A muscle is asked for the grabbed place: the long bender of the fingers at a fingertip, and in the forearm.
    const muscle = part('left flexor digitorum profundus');
    const rest = meshes.get(muscle)!.buffers.rest;
    let lowest = 0;
    let highest = 0;
    for (let k = 0; k < rest.length / 3; k++) {
      if (rest[k * 3 + 1]! < rest[lowest * 3 + 1]!) lowest = k;
      if (rest[k * 3 + 1]! > rest[highest * 3 + 1]!) highest = k;
    }
    const place = (k: number): P => [rest[k * 3]!, rest[k * 3 + 1]!, rest[k * 3 + 2]!];
    expect(mover.jointAt(muscle, lowest, place(lowest))?.id).toBe('left-fingers');
    expect(mover.jointAt(muscle, highest, place(highest))?.id).toBe('left-elbow');
  });

  it('do not tear the muscles that run to them', () => {
    const measure = process.env.OHB_MEASURE === '1';
    const hand = index.parts.map((_, i) => i).filter((i) => meshes.has(i) && index.parts[i]!.group === 'muscle' && index.parts[i]!.side === 'left');
    const poses: [string, [string, string, number][], number, number][] = [
      ['a fist', [['left-fingers', 'flexion', limitsOf('fingers', 'flexion').forth - joint('left-fingers').bentAtRest!.flexion!], ['left-thumb', 'flexion', limitsOf('thumb', 'flexion').forth]], 2.38, 1.72],
      ['the fingers spread', [['left-fingers', 'abduction', limitsOf('fingers', 'abduction').forth], ['left-thumb', 'abduction', limitsOf('thumb', 'abduction').forth]], 2.77, 1.65],
      ['the toes curled', [['left-toes', 'flexion', limitsOf('toes', 'flexion').forth], ['left-big-toe', 'flexion', limitsOf('big-toe', 'flexion').forth]], 2.08, 1.65],
      ['the toes lifted and spread', [['left-toes', 'flexion', -limitsOf('toes', 'flexion').back], ['left-toes', 'abduction', limitsOf('toes', 'abduction').forth], ['left-big-toe', 'flexion', -limitsOf('big-toe', 'flexion').back]], 2.39, 1.84],
      ['the sole turned inwards', [['left-sole', 'inversion', limitsOf('sole', 'inversion').forth]], 2.21, 1.6],
      ['the sole turned outwards', [['left-sole', 'inversion', -limitsOf('sole', 'inversion').back]], 1.5, 1.27],
    ];
    for (const [name, turns, longest, thousandth] of poses) {
      const mover = new Mover(catalog, model, joints);
      for (const [id, axis, angle] of turns) mover.setAngle(id, axis, degrees(angle));
      const found = stretch(hand);
      if (measure) console.log(`${name}: longest ${found.longest.toFixed(2)} (${found.worst}), thousandth ${found.thousandth.toFixed(2)}`);
      else {
        expect(found.longest, `${name}: ${found.worst}`).toBeLessThan(longest * 1.2 + 0.1);
        expect(found.thousandth, name).toBeLessThan(thousandth * 1.15 + 0.1);
      }
      mover.rest();
    }
  });
});

describe('the sole', () => {
  const footBones = (side: string) => [`${side} calcaneus`, `navicular bone of ${side} foot`, `${side} cuboid bone`, `${side} medial cuneiform bone`, `${side} first metatarsal bone`, `${side} fifth metatarsal bone`, `distal phalanx of ${side} big toe`, `distal phalanx of ${side} little toe`];
  const apart = (a: P, b: P) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

  it('is a joint of the leg between the ankle and the toes, moved by its slider alone', () => {
    for (const side of sides) {
      const sole = joint(`${side}-sole`);
      expect(sole.order).toBeGreaterThan(joint(`${side}-ankle`).order);
      for (const pin of joints.joints.filter((j) => j.chain === sole.chain && j.of)) expect(pin.order, pin.id).toBeGreaterThan(sole.order);
      expect(sole.bySlider).toEqual(['inversion']);
      expect(sole.block).toBe('sole');
      // Its pin lies between the talus and the heel bone.
      expect(apart(sole.pivot as P, atRest(`${side} talus`))).toBeLessThan(0.04);
      expect(apart(sole.pivot as P, atRest(`${side} calcaneus`))).toBeLessThan(0.05);
    }
    // The bones that turn are marked in the file: some in each leg, none in an arm.
    expect(joints.bones.filter((b) => b.block === 'sole' && b.chain === 'left-leg').length).toBeGreaterThan(30);
    expect(joints.bones.filter((b) => b.block && !b.chain?.endsWith('-leg')).length).toBe(0);
  });

  it('turns the whole foot under the talus, which stays with the leg', () => {
    for (const side of sides) {
      const mover = new Mover(catalog, model, joints);
      mover.setAngle(`${side}-sole`, 'inversion', degrees(20));
      for (const stays of [`${side} talus`, `${side} tibia`, `${side} fibula`]) expect(moved(stays), stays).toBe(0);
      for (const bone of footBones(side)) expect(moved(bone), bone).toBeGreaterThan(0.002);
      // The foot goes as one piece.
      for (const bone of footBones(side).slice(1)) expect(apart(now(bone), now(`${side} calcaneus`)), bone).toBeCloseTo(apart(atRest(bone), atRest(`${side} calcaneus`)), 4);
      // Inwards: the inner border rises, the outer border sinks.
      const rise = (bone: string) => now(bone)[1] - atRest(bone)[1];
      expect(rise(`${side} first metatarsal bone`), side).toBeGreaterThan(0);
      expect(rise(`${side} fifth metatarsal bone`), side).toBeLessThan(rise(`${side} first metatarsal bone`) - 0.01);
      mover.setAngle(`${side}-sole`, 'inversion', degrees(-15));
      expect(rise(`${side} fifth metatarsal bone`), side).toBeGreaterThan(rise(`${side} first metatarsal bone`) + 0.008);
      mover.rest();
      for (const bone of footBones(side)) expect(moved(bone), bone).toBe(0);
    }
  });

  it('carries the toes, which curl on the turned foot as they did', () => {
    const mover = new Mover(catalog, model, joints);
    mover.setAngle('left-toes', 'flexion', degrees(30));
    const tip = 'distal phalanx of left third toe';
    const base = 'left third metatarsal bone';
    const curled = apart(now(tip), now(base));
    mover.setAngle('left-sole', 'inversion', degrees(25));
    mover.setAngle('left-ankle', 'dorsiflexion', degrees(10));
    expect(apart(now(tip), now(base))).toBeCloseTo(curled, 4);
    expect(moved('left talus')).toBeGreaterThan(0.001);
    mover.rest();
    expect(moved(tip)).toBe(0);
  });

  it('is not grabbed: a grabbed foot moves the ankle', () => {
    const mover = new Mover(catalog, model, joints);
    expect(mover.jointOf(part('left calcaneus'))?.id).toBe('left-ankle');
    expect(mover.jointOf(part('left talus'))?.id).toBe('left-ankle');
  });
});
