// The skin drawn in front of what lies just outside it. The skin of the model and the parts under it come from
// different bodies and sources, and some parts reach a little outside the skin: in goal 14 (2026-12-19), drawn from
// the front, the back and both sides, muscles stood up to 8 mm in front of it, the iliotibial tracts 15.6 mm and the
// lateral femoral cutaneous nerves 16.6 mm (docs/workstreams/archive/2026/2026-12-19-fix-ready-for-1-0, slice 2). No part's data is moved:
// the skin's outer faces are drawn as if they lay SKIN_LEAD nearer the viewer, along the line of sight, so that they
// cover what lies less than that outside them, and a click there selects the skin (viewer.ts).
//
// Some parts reach beyond the skin's outline, where no skin lies behind them to cover them: the inner calves' veins and
// muscles, the thighs' outer bands and nerves, the flanks' muscles from the side, the cartilages of the nose. While the
// skin is drawn solid, its layer is drawn first and marks its pixels in the stencil buffer, and every other part is
// drawn on the marked pixels only (body-model.ts).
import * as THREE from 'three';

/** In metres: the largest reach measured outside the skin, 16.6 mm, rounded up to 2 cm. */
export const SKIN_LEAD = 0.02;

const hooked = new WeakSet<THREE.Material>();

// After the point is projected: a front face, one whose normal faces the eye, is moved towards the eye along the line
// of sight, which keeps its place on the screen and changes only its depth; never by more than half its distance, so
// that it stays in front of the camera's near plane. A face seen from inside the body is drawn where it lies. A material
// that draws the back faces (the see-through skin's first half) has its normals turned round by three.js
// (FLIP_SIDED); the face's own normal is meant, so the turn is undone here.
const LEAD = /* glsl */ `#include <project_vertex>
{
  vec3 toEye = - mvPosition.xyz;
  float away = length( toEye );
  vec3 outward = transformedNormal;
  #ifdef FLIP_SIDED
    outward = - outward;
  #endif
  if ( away > 0.0 && dot( outward, toEye ) > 0.0 ) {
    float lead = min( ${SKIN_LEAD.toFixed(3)}, 0.5 * away );
    vec4 nearer = projectionMatrix * vec4( mvPosition.xyz + toEye * ( lead / away ), 1.0 );
    gl_Position.z = nearer.z / nearer.w * gl_Position.w;
  }
}`;

/** Makes a material of the skin's layer draw its outer faces SKIN_LEAD nearer the viewer. Safe to call again; keeps a hook set before it. */
export function drawnInFront(material: THREE.Material): void {
  if (hooked.has(material)) return;
  hooked.add(material);
  const before = material.onBeforeCompile;
  const key = material.customProgramCacheKey();
  material.onBeforeCompile = (shader, renderer) => {
    before.call(material, shader, renderer);
    shader.vertexShader = shader.vertexShader.replace('#include <project_vertex>', LEAD);
  };
  material.customProgramCacheKey = () => `${key} skin in front`;
  material.needsUpdate = true;
}

/** Draws a material of the skin's layer as marking its pixels, or, with `marks` false, as it was. */
export function marksItsPixels(material: THREE.Material, marks: boolean): void {
  material.stencilWrite = marks;
  material.stencilRef = 1;
  material.stencilFunc = THREE.AlwaysStencilFunc;
  material.stencilFail = THREE.ReplaceStencilOp;
  material.stencilZFail = THREE.ReplaceStencilOp;
  material.stencilZPass = THREE.ReplaceStencilOp;
  material.stencilWriteMask = 0xff;
}

/** Draws a material of another layer on the pixels that the skin marked only, or, with `held` false, everywhere. */
export function drawnWithinSkin(material: THREE.Material, held: boolean): void {
  material.stencilWrite = held;
  material.stencilRef = 1;
  material.stencilFunc = THREE.EqualStencilFunc;
  material.stencilFail = THREE.KeepStencilOp;
  material.stencilZFail = THREE.KeepStencilOp;
  material.stencilZPass = THREE.KeepStencilOp;
  material.stencilWriteMask = 0;
}

/**
 * Of the hits of one ray, nearest first, the one that is seen: the first, unless a front face of the skin's layer lies
 * behind it by no more than the lead that the drawing gives that face. While the skin covers, a ray that meets no part
 * of the skin's layer passes beyond its outline, where nothing else is drawn.
 */
export function seenHit(hits: THREE.Intersection[], direction: THREE.Vector3, skinCovers = false): THREE.Intersection | undefined {
  const first = hits[0];
  if (skinCovers && !hits.some((hit) => hit.object.userData.skin === true)) return undefined;
  if (!first || first.object.userData.skin) return first;
  const normal = new THREE.Vector3();
  return (
    hits.find(
      (hit) =>
        hit.object.userData.skin === true &&
        hit.face !== null &&
        hit.face !== undefined &&
        hit.distance - first.distance <= Math.min(SKIN_LEAD, 0.5 * hit.distance) &&
        normal.copy(hit.face.normal).transformDirection(hit.object.matrixWorld).dot(direction) < 0,
    ) ?? first
  );
}
