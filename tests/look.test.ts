// From where a movement is shown, and which movement a drag makes: the rules
// of src/model/look.ts, on the joints that the build measured.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { MOVEMENTS } from '../src/content/movements';
import { PLACES } from '../src/content/places';
import { across, draggedAxis, endAfter, lookFrom, reachFrom, showHelps, sideways, sweptBox } from '../src/model/look';
import { hasHandle, NO_HANDLE, type Joint, type JointsFile } from '../src/model/movement';
import type { Vec3 } from '../src/model/types';

const dataDir = join(__dirname, '..', 'public', 'data');
const joints = (JSON.parse(readFileSync(join(dataDir, 'joints.json'), 'utf8')) as JointsFile).joints;
const top = 1.72;
const joint = (id: string) => joints.find((j) => j.id === id)!;
/** Every joint that has a table of movements, with the axes of its pairs. */
const moved = joints.flatMap((j) => {
  const table = MOVEMENTS.find((m) => j.id === m.joint || j.id.endsWith(`-${m.joint}`));
  return table ? [{ joint: j, axes: table.pairs.map((p) => p.axis), pairs: table.pairs }] : [];
});
const scaled = (v: Vec3, by: number): Vec3 => [v[0] * by, v[1] * by, v[2] * by];

describe('how far what a joint moves reaches', () => {
  it('is the way to the next joint, to the end of the collarbone, to the finger tips, to the top of the head', () => {
    expect(reachFrom(joint('left-clavicle'), joints, top)).toBeCloseTo(0.15, 1);
    expect(reachFrom(joint('left-shoulder'), joints, top)).toBeCloseTo(0.28, 1);
    // The forearm's turn sits at the elbow: the elbow reaches to the wrist.
    expect(reachFrom(joint('left-elbow'), joints, top)).toBeCloseTo(0.24, 1);
    expect(reachFrom(joint('left-hip'), joints, top)).toBeCloseTo(0.43, 1);
    // The sole sits at the ankle: the ankle reaches to the toes.
    expect(reachFrom(joint('left-ankle'), joints, top)).toBeCloseTo(0.13, 1);
    expect(reachFrom(joint('left-fingers'), joints, top)).toBeGreaterThan(0.06);
    expect(reachFrom(joint('left-fingers'), joints, top)).toBeLessThan(0.13);
    expect(reachFrom(joint('trunk'), joints, top)).toBeCloseTo(0.63, 1);
    expect(reachFrom(joint('jaw'), joints, top)).toBe(0.1);
  });

  it('is a length for every joint that has movements, the same on both sides within a centimetre', () => {
    for (const { joint: j } of moved) {
      const reach = reachFrom(j, joints, top);
      expect(reach, j.id).toBeGreaterThan(0.04);
      expect(reach, j.id).toBeLessThan(0.7);
      if (j.side === 'left') expect(Math.abs(reach - reachFrom(joint(j.id.replace('left-', 'right-')), joints, top)), j.id).toBeLessThan(0.01);
    }
  });
});

describe('from where a movement is shown', () => {
  const shown = (id: string, axis: string) => {
    const j = joint(id);
    return lookFrom(j.axes[axis]!, scaled(j.along, reachFrom(j, joints, top)), j.side);
  };

  it('is the front for a movement that goes sideways or up, and the side for one that goes forwards', () => {
    expect(shown('left-clavicle', 'elevation')).toEqual([0, 0, 1]);
    // What the human could not see from the front: the shoulder drawn forwards.
    expect(shown('left-clavicle', 'protraction')).toEqual([1, 0, 0]);
    expect(shown('right-clavicle', 'protraction')).toEqual([-1, 0, 0]);
    expect(shown('left-shoulder', 'abduction')).toEqual([0, 0, 1]);
    expect(shown('left-shoulder', 'flexion')).toEqual([1, 0, 0]);
    expect(shown('right-elbow', 'flexion')).toEqual([-1, 0, 0]);
    expect(shown('left-hip', 'abduction')).toEqual([0, 0, 1]);
    expect(shown('left-knee', 'flexion')).toEqual([1, 0, 0]);
    expect(shown('jaw', 'opening')).toEqual([1, 0, 0]);
    expect(shown('trunk', 'flexion')).toEqual([1, 0, 0]);
    expect(shown('trunk', 'lateral flexion')).toEqual([0, 0, 1]);
  });

  // The turning of a limb around itself is shown from where the viewer stands; every other movement must lie
  // across the screen in the view that is chosen for it, as it sets off and over its whole way.
  it('has every movement that swings a limb lie across the screen, to both of its ends', () => {
    const seen: string[] = [];
    for (const { joint: j, pairs } of moved) {
      for (const pair of pairs) {
        if (NO_HANDLE.test(pair.axis)) continue;
        const arm = scaled(j.along, reachFrom(j, joints, top));
        const from = lookFrom(j.axes[pair.axis]!, arm, j.side);
        const point = j.pivot ?? j.point;
        const start: Vec3 = [point[0] + arm[0], point[1] + arm[1], point[2] + arm[2]];
        for (const [name, limit] of [
          [pair.forth.id, pair.forth.limit],
          [pair.back.id, -pair.back.limit],
        ] as const) {
          if (limit === 0) continue;
          const end = endAfter(point, j.axes[pair.axis]!, arm, limit);
          const part = across([end[0] - start[0], end[1] - start[1], end[2] - start[2]], from);
          seen.push(`${j.id} ${name}: ${part.toFixed(2)} from the ${from[2] === 1 ? 'front' : 'side'}`);
          expect(part, `${j.id} ${name}`).toBeGreaterThan(0.6);
        }
      }
    }
    if (process.env.OHB_MEASURE === '1') console.log(seen.join('\n'));
  });
});

describe('the measures of what is seen', () => {
  it('turn a place around an axis by degrees', () => {
    const end = endAfter([1, 1, 1], [0, 0, 1], [0.5, 0, 0], 90);
    expect(end[0]).toBeCloseTo(1);
    expect(end[1]).toBeCloseTo(1.5);
    expect(end[2]).toBeCloseTo(1);
  });

  it('say which part of a way lies across the screen', () => {
    expect(across([1, 0, 0], [0, 0, -1])).toBeCloseTo(1);
    expect(across([0, 0, 2], [0, 0, -1])).toBeCloseTo(0);
    expect(across([3, 0, 4], [0, 0, -5])).toBeCloseTo(0.6);
    expect(across([0, 0, 0], [0, 0, -1])).toBe(0);
  });

  it('find a direction across an axis that faces the viewer', () => {
    const s = sideways([0, 1, 0], [0.3, 5, 0.4]);
    expect(s[1]).toBeCloseTo(0);
    expect(s[0]).toBeCloseTo(0.6);
    expect(s[2]).toBeCloseTo(0.8);
    // A viewer on the axis itself: any direction across it.
    const any = sideways([0, 1, 0], [0, 3, 0]);
    expect(Math.hypot(...any)).toBeCloseTo(1);
    expect(any[1]).toBeCloseTo(0);
  });
});

describe('the box that a movement fills', () => {
  it('holds the joint and the whole way of the far end, from one end of the pair to the other', () => {
    // A limb of 30 cm that hangs down and swings forwards by a right angle and back by 30 degrees, around an axis from side to side.
    const box = sweptBox([0, 1, 0], [-1, 0, 0], [0, -0.3, 0], 30, 90, false, 0.01);
    expect(box.max[1]).toBeCloseTo(1);
    expect(box.min[1]).toBeCloseTo(0.7);
    expect(box.max[2]).toBeCloseTo(0.3);
    expect(box.min[2]).toBeCloseTo(-0.15);
    // Nothing goes sideways: the least side.
    expect(box.max[0] - box.min[0]).toBeCloseTo(0.02);
  });

  it('is no smaller than the least side, so that a small movement keeps something around it', () => {
    const j = joint('left-clavicle');
    const arm = scaled(j.along, reachFrom(j, joints, top));
    const near = sweptBox(j.point, j.axes.elevation!, arm, 10, 30, false, 0.07);
    const far = sweptBox(j.point, j.axes.elevation!, arm, 10, 30, false, 0.15);
    for (let i = 0; i < 3; i++) {
      expect(near.max[i]! - near.min[i]!).toBeGreaterThanOrEqual(0.14 - 1e-9);
      expect(far.max[i]! - far.min[i]!).toBeCloseTo(0.3);
      // The same middle: a wider box shows more around the same place.
      expect((far.max[i]! + far.min[i]!) / 2).toBeCloseTo((near.max[i]! + near.min[i]!) / 2);
    }
  });

  it('holds a limb that turns around itself from the joint to its end, as wide as it is thick', () => {
    const box = sweptBox([0, 1, 0], [0, -1, 0], [0, -0.4, 0], 45, 45, true, 0.01);
    expect(box.max[1]).toBeCloseTo(1.1);
    expect(box.min[1]).toBeCloseTo(0.5);
    expect(box.max[0]).toBeCloseTo(0.1);
    expect(box.min[2]).toBeCloseTo(-0.1);
  });
});

describe('which movement a drag makes', () => {
  // The view that the app opens with: the whole body from the front.
  const place = PLACES[0]!.fit!;
  const eye: Vec3 = [(place.min[0] + place.max[0]) / 2, (place.min[1] + place.max[1]) / 2, 2.7];
  const towards = (j: Joint, from: Vec3) => (axis: string) => {
    const point = j.pivot ?? j.point;
    const to = [from[0] - point[0], from[1] - point[1], from[2] - point[2]];
    const a = j.axes[axis]!;
    return (a[0] * to[0]! + a[1] * to[1]! + a[2] * to[2]!) / Math.hypot(to[0]!, to[1]!, to[2]!);
  };

  it('is, from the front, the one that goes sideways or up and down; the others need another view or their slider', () => {
    const list: string[] = [];
    for (const { joint: j, axes, pairs } of moved) {
      if (j.side === 'right') continue;
      const name = j.id.replace('left-', '');
      const withHandle = axes.filter((axis) => hasHandle(j, axis));
      // The trunk has no handle in the view at all, the shoulder blade and the forearm's turn none of their own.
      const grabbed = withHandle.length > 0 && !(j.pins && j.id === 'trunk');
      const dragged = grabbed ? draggedAxis(j, axes, towards(j, eye)) : null;
      for (const pair of pairs) {
        const how = pair.axis === dragged ? 'drag from the front' : grabbed && hasHandle(j, pair.axis) ? 'drag from another side' : 'slider';
        list.push(`${name} ${pair.axis}: ${how}`);
      }
    }
    if (process.env.OHB_MEASURE === '1') console.log(list.join('\n'));
    expect(list).toEqual(FROM_THE_FRONT);
  });

  it('is the same on the right side', () => {
    for (const { joint: j, axes } of moved) {
      if (j.side !== 'left') continue;
      const other = joint(j.id.replace('left-', 'right-'));
      expect(draggedAxis(other, axes, towards(other, eye)), j.id).toBe(draggedAxis(j, axes, towards(j, eye)));
    }
  });

  it('is, from the joint\'s own side, the bending forwards and back', () => {
    for (const id of ['left-shoulder', 'left-hip', 'left-wrist', 'neck']) {
      const j = joint(id);
      const axes = moved.find((m) => m.joint === j)!.axes;
      expect(draggedAxis(j, axes, towards(j, [3, j.point[1], j.point[2]])), id).toBe('flexion');
    }
  });

  it('passes over the turning of a limb around itself while the joint has another movement', () => {
    const shoulder = joint('left-shoulder');
    // Seen from above, the axis of the turning points at the viewer.
    expect(draggedAxis(shoulder, ['flexion', 'abduction', 'medial rotation'], towards(shoulder, [shoulder.point[0], 5, shoulder.point[2]]))).not.toBe('medial rotation');
    expect(draggedAxis(joint('left-forearm'), ['pronation'], () => 1)).toBe('pronation');
    expect(draggedAxis(shoulder, [], () => 1)).toBeNull();
  });
});

/** For the left side and the middle: how each pair of movements is reached while the body is seen from the front. */
const FROM_THE_FRONT: string[] = [
  'elbow flexion: drag from the front',
  'forearm pronation: slider',
  'wrist flexion: drag from another side',
  'wrist abduction: drag from the front',
  'knee flexion: drag from the front',
  'knee medial rotation: slider',
  'ankle dorsiflexion: drag from the front',
  'shoulder flexion: drag from another side',
  'shoulder abduction: drag from the front',
  'shoulder medial rotation: slider',
  'hip flexion: drag from another side',
  'hip abduction: drag from the front',
  'hip medial rotation: slider',
  'clavicle elevation: drag from the front',
  'clavicle protraction: drag from another side',
  'scapula upward rotation: slider',
  'sole inversion: slider',
  'fingers flexion: drag from the front',
  'fingers abduction: slider',
  'thumb flexion: drag from the front',
  'thumb abduction: drag from another side',
  'toes flexion: drag from the front',
  'toes abduction: slider',
  'big-toe flexion: drag from the front',
  'big-toe abduction: drag from another side',
  'jaw opening: drag from the front',
  'trunk flexion: slider',
  'trunk lateral flexion: slider',
  'trunk rotation: slider',
  'neck flexion: drag from another side',
  'neck lateral flexion: drag from the front',
  'neck rotation: slider',
];

describe('whether "Show" would help', () => {
  it('does where a movement is not seen now and would be seen there', () => {
    expect(showHelps([false, false], [true, true])).toBe(true);
    expect(showHelps([true, false], [true, true])).toBe(true);
  });

  it('does not where everything is seen, or where what is not seen stays so', () => {
    expect(showHelps([true, true], [true, true])).toBe(false);
    // The knee straightens by one degree: seen nowhere.
    expect(showHelps([true, false], [true, false])).toBe(false);
    expect(showHelps([true, false], [false, false])).toBe(false);
  });
});
