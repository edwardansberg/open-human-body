import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { PLACES } from '../src/content/places';
import { anglesTowards, quaternionOf } from '../src/viewer/navigation';

const forward = (yaw: number, pitch: number) => new THREE.Vector3(0, 0, -1).applyQuaternion(quaternionOf(yaw, pitch));

describe('camera angles', () => {
  it('looks along -z at rest', () => {
    const f = forward(0, 0);
    expect(f.x).toBeCloseTo(0);
    expect(f.y).toBeCloseTo(0);
    expect(f.z).toBeCloseTo(-1);
  });

  it('turns left with positive yaw and up with positive pitch', () => {
    expect(forward(Math.PI / 2, 0).x).toBeCloseTo(-1);
    expect(forward(0, Math.PI / 4).y).toBeCloseTo(Math.SQRT1_2);
  });

  it('anglesTowards makes the camera look at the target', () => {
    const from = new THREE.Vector3(0.3, 1.2, 2);
    for (const to of [new THREE.Vector3(0, 0.9, 0), new THREE.Vector3(-1, 1.7, 3), new THREE.Vector3(0.3, 0.2, 2.5)]) {
      const { yaw, pitch } = anglesTowards(from, to);
      const expected = to.clone().sub(from).normalize();
      const actual = forward(yaw, pitch);
      expect(actual.distanceTo(expected)).toBeLessThan(1e-6);
    }
  });

  it('keeps the yaw when the target is straight above, and never flips over', () => {
    const { yaw, pitch } = anglesTowards(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 5, 0), 0.7);
    expect(yaw).toBe(0.7);
    expect(pitch).toBeLessThan(Math.PI / 2);
  });
});

describe('places', () => {
  it('have unique ids, real layers and a camera that is not on its target', () => {
    const layers = new Set(['skeleton', 'muscles', 'nervous', 'vessels', 'organs', 'skin']);
    const ids = new Set<string>();
    for (const place of PLACES) {
      expect(ids.has(place.id)).toBe(false);
      ids.add(place.id);
      for (const layer of [...place.layers, ...(place.hide ?? [])]) expect(layers.has(layer), `${place.id}: ${layer}`).toBe(true);
      expect(Boolean(place.view) !== Boolean(place.fit), `${place.id}: give view or fit`).toBe(true);
      if (place.view) {
        const distance = new THREE.Vector3(...place.view.position).distanceTo(new THREE.Vector3(...place.view.target));
        expect(distance).toBeGreaterThan(0.005);
      }
      if (place.fit) {
        expect(new THREE.Vector3(...place.fit.direction).length()).toBeGreaterThan(0.1);
        for (let k = 0; k < 3; k++) expect(place.fit.min[k]!).toBeLessThan(place.fit.max[k]!);
      }
      if (place.select) expect(place.select).toMatch(/^(FMA\d+|(OHB|ZA)-[a-z0-9-]+)$/);
    }
    expect(ids.has('nose-inside')).toBe(true);
    expect(ids.has('ear-inside')).toBe(true);
  });
});
