import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { drawnInFront, drawnWithinSkin, marksItsPixels, seenHit, SKIN_LEAD } from '../src/viewer/skin-depth';

/** A hit on a part at a distance; `facing` -1 for a face turned towards the ray, as an outer face seen from outside. */
function hit(distance: number, skin: boolean, facing = -1): THREE.Intersection {
  const object = new THREE.Mesh();
  object.userData.skin = skin;
  object.updateMatrixWorld();
  return {
    distance,
    object,
    point: new THREE.Vector3(),
    face: { a: 0, b: 1, c: 2, normal: new THREE.Vector3(0, 0, facing), materialIndex: 0 },
  } as THREE.Intersection;
}
const along = new THREE.Vector3(0, 0, 1);

describe('the skin drawn in front of what lies just outside it', () => {
  it('leads by the largest reach measured outside the skin, 16.6 mm, rounded up to 2 cm', () => {
    expect(SKIN_LEAD).toBe(0.02);
  });

  it('gives a click to the skin where a part lies less than the lead in front of its outer face', () => {
    const muscle = hit(1.0, false);
    const skin = hit(1.0 + SKIN_LEAD - 0.001, true);
    expect(seenHit([muscle, skin], along)).toBe(skin);
  });

  it('leaves the click to a part that lies further in front of the skin than the lead', () => {
    const muscle = hit(1.0, false);
    expect(seenHit([muscle, hit(1.0 + SKIN_LEAD + 0.001, true)], along)).toBe(muscle);
  });

  it('leaves the click to a part in front of a face of the skin seen from inside the body', () => {
    const muscle = hit(1.0, false);
    expect(seenHit([muscle, hit(1.005, true, 1)], along)).toBe(muscle);
  });

  it('while the skin covers, finds nothing on a ray that meets no part of its layer: nothing is drawn beyond its outline', () => {
    expect(seenHit([hit(1.0, false)], along, true)).toBeUndefined();
    expect(seenHit([hit(1.0, false)], along, false)?.distance).toBe(1.0);
  });

  it('keeps a shader hook set before it, and is made once for a material', () => {
    const material = new THREE.MeshStandardMaterial();
    const calls: string[] = [];
    material.onBeforeCompile = () => calls.push('before');
    drawnInFront(material);
    const key = material.customProgramCacheKey();
    drawnInFront(material);
    expect(material.customProgramCacheKey()).toBe(key);
    const shader = { vertexShader: 'void main() {\n#include <project_vertex>\n}', fragmentShader: '', uniforms: {} } as unknown as THREE.WebGLProgramParametersWithUniforms;
    material.onBeforeCompile(shader, {} as THREE.WebGLRenderer);
    expect(calls).toEqual(['before']);
    expect(shader.vertexShader).toContain('transformedNormal');
    expect(shader.vertexShader).toContain('0.020');
  });

  it('judges a face by its own normal, which three.js turns round in a material that draws the back faces', () => {
    const material = new THREE.MeshStandardMaterial({ side: THREE.BackSide });
    drawnInFront(material);
    const shader = { vertexShader: 'void main() {\n#include <project_vertex>\n}', fragmentShader: '', uniforms: {} } as unknown as THREE.WebGLProgramParametersWithUniforms;
    material.onBeforeCompile(shader, {} as THREE.WebGLRenderer);
    expect(shader.vertexShader).toMatch(/#ifdef FLIP_SIDED\s+outward = - outward;\s+#endif/);
    expect(shader.vertexShader).toContain('dot( outward, toEye )');
  });

  it('marks the skin\'s pixels and holds the other parts to them while it covers, and lets both go when it does not', () => {
    const skin = new THREE.MeshStandardMaterial();
    const other = new THREE.MeshStandardMaterial();
    marksItsPixels(skin, true);
    drawnWithinSkin(other, true);
    expect([skin.stencilWrite, skin.stencilFunc, skin.stencilZPass, skin.stencilZFail]).toEqual([true, THREE.AlwaysStencilFunc, THREE.ReplaceStencilOp, THREE.ReplaceStencilOp]);
    expect([other.stencilWrite, other.stencilFunc, other.stencilRef, other.stencilWriteMask]).toEqual([true, THREE.EqualStencilFunc, 1, 0]);
    marksItsPixels(skin, false);
    drawnWithinSkin(other, false);
    expect([skin.stencilWrite, other.stencilWrite]).toEqual([false, false]);
  });
});
