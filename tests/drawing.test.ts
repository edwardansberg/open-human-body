// How the body is drawn: the sphere of a bent part, and a see-through part drawn as its back faces and then its front.
import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { backAndFront, bothFaces, boxSphere } from '../src/viewer/body-model';

describe('the sphere of a bent part', () => {
  it('holds every point, round the middle of their box', () => {
    const points = new Float32Array([0, 0, 0, 1, 0, 0, 0, 2, 0, 0, 0, 3, 0.5, 1, 1.5, -1, 0.2, 0.4]);
    const sphere = new THREE.Sphere();
    boxSphere(points, sphere);
    expect(sphere.center.toArray()).toEqual([0, 1, 1.5]);
    for (let i = 0; i < points.length; i += 3) expect(sphere.containsPoint(new THREE.Vector3(points[i], points[i + 1], points[i + 2]))).toBe(true);
    // No wider than the box's own corners need.
    expect(sphere.radius).toBeCloseTo(Math.hypot(2, 2, 3) / 2, 6);
  });

  it('is empty for a part without points', () => {
    const sphere = new THREE.Sphere(new THREE.Vector3(1, 1, 1), 5);
    boxSphere(new Float32Array(0), sphere);
    expect(sphere.isEmpty()).toBe(true);
  });
});

describe('a see-through part that shows both faces', () => {
  const dim = new THREE.MeshStandardMaterial({ name: 'muscle:dim', color: '#a04040', side: THREE.DoubleSide, transparent: true, opacity: 0.1, depthWrite: false });

  it('is drawn with two materials, the back faces first, as see-through as the one', () => {
    const [back, front] = backAndFront(dim) as THREE.MeshStandardMaterial[];
    expect([back!.side, front!.side]).toEqual([THREE.BackSide, THREE.FrontSide]);
    for (const one of [back!, front!]) {
      expect(one.transparent).toBe(true);
      expect(one.opacity).toBe(0.1);
      expect(one.depthWrite).toBe(false);
      expect(one.color.getHexString()).toBe(dim.color.getHexString());
    }
  });

  it('has two groups over the whole part, once, for the back and for the front', () => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(27), 3));
    geometry.setIndex([0, 1, 2, 3, 4, 5, 6, 7, 8, 0, 2, 4]);
    bothFaces(geometry);
    bothFaces(geometry);
    expect(geometry.groups).toEqual([
      { start: 0, count: 12, materialIndex: 0 },
      { start: 0, count: 12, materialIndex: 1 },
    ]);
  });

  it('is hit by a ray where the one material is hit, once for each face it crosses', () => {
    const geometry = new THREE.SphereGeometry(1, 12, 8);
    const one = new THREE.Mesh(geometry, dim);
    const two = new THREE.Mesh(geometry.clone(), backAndFront(dim));
    bothFaces(two.geometry);
    const ray = new THREE.Raycaster(new THREE.Vector3(0.2, 0.1, 5), new THREE.Vector3(0, 0, -1));
    const hits = (mesh: THREE.Mesh) => ray.intersectObject(mesh).map((hit) => [hit.faceIndex, hit.distance.toFixed(6)]);
    expect(hits(two)).toEqual(hits(one));
    expect(hits(one)).toHaveLength(2);
  });
});
