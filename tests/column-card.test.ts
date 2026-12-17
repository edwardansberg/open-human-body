// The spine's bend on the graphics card (src/viewer/column-card.ts) draws what the main processor drew: goal 12's
// slice 1 (docs/workstreams/archive/2026/2026-12-18-feat-running-trunk/plan.md, section 5). Two holds:
// - the card's arithmetic, copied line by line in single precision, against `alongColumn`, at levels all along the
//   spine: points within 0.05 mm, directions within 0.1 degree;
// - the mover with the card against the mover without it, on the real skeleton and muscles, at 12 places of running
//   and of walking with the trunk and the neck moving: the card's points, put through the column as the card puts
//   them, are the points the main processor makes.
// The pictures themselves are compared in the page: the evidence of slice 1 says how.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, KHRMeshQuantization } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';
import { beforeAll, describe, expect, it } from 'vitest';
import { ANIMATIONS } from '../src/content/animations';
import type { AnimationTrack } from '../src/content/animations';
import { Catalog } from '../src/model/catalog';
import { alongColumn, columnTable, type ColumnStep, type JointsFile, type Shares } from '../src/model/movement';
import { fromRest, poseAt, sortTracks } from '../src/model/stride';
import type { ModelIndex, Vec3 } from '../src/model/types';
import type { BodyModel, PoseBuffers } from '../src/viewer/body-model';
import { columnPoint } from '../src/viewer/column-card';
import { Mover } from '../src/viewer/mover';

const dataDir = join(__dirname, '..', 'public', 'data');
const index = JSON.parse(readFileSync(join(dataDir, 'index.json'), 'utf8')) as ModelIndex;
const joints = JSON.parse(readFileSync(join(dataDir, 'joints.json'), 'utf8')) as JointsFile;
const catalog = new Catalog(index);

/** A bent column of this model's spine: each pin turned by its joint's shares of some angles, in radians. */
function bentColumn(angles: Record<string, Record<string, number>>): ColumnStep {
  const column = joints.column!;
  const turns: [Vec3, number][][] = column.pins.map(() => []);
  for (const joint of joints.joints) {
    if (!joint.pins) continue;
    for (const [axis, angle] of Object.entries(angles[joint.id] ?? {})) {
      (joint.pins.shares[axis] ?? []).forEach((share, n) => {
        if (share !== 0) turns[joint.pins!.first + n]!.push([joint.axes[axis]!, angle * share]);
      });
    }
  }
  return columnTable(column.pins, turns);
}

describe('the card\'s arithmetic', () => {
  it('places points and turns directions as alongColumn does, at every level of the spine', () => {
    const rad = Math.PI / 180;
    const column = bentColumn({ trunk: { flexion: 12 * rad, 'lateral flexion': -7 * rad, rotation: 10 * rad }, neck: { flexion: -11 * rad, rotation: -13 * rad, 'lateral flexion': 6 * rad } });
    const table = Float32Array.from(column.table);
    const stops = table.length / 12 - 1;
    let worstPoint = 0;
    let worstNormal = 0;
    for (let k = 0; k <= stops * 4; k++) {
      // Every stop, the places between, and beyond both ends.
      const level = (k / 4 / column.steps) * 1.04 - 0.2;
      const point = [0.05 * Math.sin(k), 0.9 + (k / (stops * 4)) * 0.8, 0.07 * Math.cos(k)];
      const normal = [Math.cos(k * 0.7), 0.3, Math.sin(k * 0.7)];
      const length = Math.hypot(...normal);
      const n = normal.map((v) => v / length);
      const p = Float32Array.from(point);
      const q = Float32Array.from(n);
      alongColumn(p, q, column, new Float32Array([level]));
      const card = columnPoint(table, column.steps, level, Array.from(Float32Array.from(point)), Array.from(Float32Array.from(n)));
      worstPoint = Math.max(worstPoint, Math.hypot(card.point[0]! - p[0]!, card.point[1]! - p[1]!, card.point[2]! - p[2]!));
      const a = card.normal!;
      const cos = (a[0]! * q[0]! + a[1]! * q[1]! + a[2]! * q[2]!) / (Math.hypot(...a) * Math.hypot(q[0]!, q[1]!, q[2]!));
      worstNormal = Math.max(worstNormal, Math.acos(Math.min(1, cos)) / rad);
    }
    expect(worstPoint).toBeLessThan(0.00005);
    expect(worstNormal).toBeLessThan(0.1);
  });
});

interface Loaded {
  rest: Float32Array;
  restNormals: Float32Array;
}
const loaded = new Map<number, Loaded>();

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
        const normals = primitive.getAttribute('NORMAL');
        const count = local.getCount();
        const rest = new Float32Array(count * 3);
        const restNormals = new Float32Array(count * 3);
        const p = [0, 0, 0];
        for (let i = 0; i < count; i++) {
          local.getElement(i, p);
          rest[i * 3] = m[0]! * p[0]! + m[4]! * p[1]! + m[8]! * p[2]! + m[12]!;
          rest[i * 3 + 1] = m[1]! * p[0]! + m[5]! * p[1]! + m[9]! * p[2]! + m[13]!;
          rest[i * 3 + 2] = m[2]! * p[0]! + m[6]! * p[1]! + m[10]! * p[2]! + m[14]!;
          // A direction for each point: the file's own, turned as the part is placed; a made-up one where it has none.
          if (normals) normals.getElement(i, p);
          else [p[0], p[1], p[2]] = [Math.cos(i), 0.4, Math.sin(i)];
          const x = m[0]! * p[0]! + m[4]! * p[1]! + m[8]! * p[2]!;
          const y = m[1]! * p[0]! + m[5]! * p[1]! + m[9]! * p[2]!;
          const z = m[2]! * p[0]! + m[6]! * p[1]! + m[10]! * p[2]!;
          const length = Math.hypot(x, y, z) || 1;
          restNormals.set([x / length, y / length, z / length], i * 3);
        }
        loaded.set(partIndex, { rest, restNormals });
      }
    }
  }
}, 120_000);

/** A model of fresh buffers over the loaded meshes, as the app's body model gives them to a mover. */
function modelOf(): { model: BodyModel; buffers: Map<number, PoseBuffers> } {
  const buffers = new Map<number, PoseBuffers>();
  for (const [i, { rest, restNormals }] of loaded) buffers.set(i, { rest, restNormals, positions: Float32Array.from(rest), normals: Float32Array.from(restNormals), changed: () => {} });
  const model = { poseBuffers: (i: number) => buffers.get(i) ?? null, posed: (i: number) => buffers.get(i) } as unknown as BodyModel;
  return { model, buffers };
}

const key = (pairs: [number, number][]) => pairs.map(([at, degrees]) => ({ at, degrees, source: 'a test' }));
/** The trunk and the neck moving in every way, near the sizes goal 12 measured: a load for the test, not angles of the app. */
const MOVING: AnimationTrack[] = [
  { joint: 'trunk', axis: 'rotation', keys: key([[25, -10], [75, 10]]) },
  { joint: 'trunk', axis: 'lateral flexion', keys: key([[15, 7], [65, -7]]) },
  { joint: 'trunk', axis: 'flexion', keys: key([[0, 3], [40, 8], [85, 1]]) },
  { joint: 'neck', axis: 'rotation', keys: key([[25, 9], [75, -9]]) },
  { joint: 'neck', axis: 'flexion', keys: key([[0, -4], [50, -8]]) },
];

describe('the mover with the card draws what the mover without it draws', () => {
  for (const id of ['running', 'walking']) {
    it(`${id}, with the trunk and the neck moving, at 12 places`, () => {
      const animation = ANIMATIONS.find((a) => a.id === id)!;
      const moving = { ...animation, tracks: [...animation.tracks.filter((t) => t.joint !== 'trunk' && t.joint !== 'neck'), ...MOVING] };
      const plain = modelOf();
      const onCard = modelOf();
      const cpu = new Mover(catalog, plain.model, joints);
      const card = new Mover(catalog, onCard.model, joints);
      let column: ColumnStep | null = null;
      const levels = new Map<number, Shares>();
      card.setCard({ column: (step) => (column = step), levels: (i, l) => levels.set(i, l) });
      const tracks = sortTracks(moving, (jointId, axis) => Boolean(cpu.joint(jointId)?.axes[axis]));
      let worstPoint = 0;
      let worstNormal = 0;
      let carried = 0;
      for (let place = 0; place < 100; place += 100 / 12) {
        const turns = poseAt(tracks, place).map(({ jointId, axis, degrees }) => ({ jointId, axis, angle: (fromRest(degrees, cpu.joint(jointId)?.bentAtRest, axis) * Math.PI) / 180 }));
        cpu.setAngles(turns);
        card.setAngles(turns);
        expect(column).not.toBeNull();
        carried = levels.size;
        for (const [i, want] of plain.buffers) {
          const got = onCard.buffers.get(i)!;
          const points = Float32Array.from(got.positions);
          const normals = Float32Array.from(got.normals!);
          const level = levels.get(i);
          if (level !== undefined) alongColumn(points, normals, column!, level);
          for (let k = 0; k < points.length; k += 3) {
            worstPoint = Math.max(worstPoint, Math.hypot(points[k]! - want.positions[k]!, points[k + 1]! - want.positions[k + 1]!, points[k + 2]! - want.positions[k + 2]!));
            const a = [normals[k]!, normals[k + 1]!, normals[k + 2]!];
            const b = [want.normals![k]!, want.normals![k + 1]!, want.normals![k + 2]!];
            const cos = (a[0]! * b[0]! + a[1]! * b[1]! + a[2]! * b[2]!) / (Math.hypot(...a) * Math.hypot(...b) || 1);
            worstNormal = Math.max(worstNormal, (Math.acos(Math.min(1, cos)) * 180) / Math.PI);
          }
        }
      }
      // Most parts of the skeleton and the muscles reach above the spine's lowest pin.
      expect(carried).toBeGreaterThan(500);
      expect(worstPoint).toBeLessThan(0.00005);
      expect(worstNormal).toBeLessThan(0.1);
    }, 600_000);
  }
});
