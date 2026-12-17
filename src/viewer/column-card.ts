// The spine's bend, made on the graphics card as each point is drawn. The arithmetic is that of `alongColumn`
// (../model/movement.ts): the bent column is a table of placements, one at each stop, and a point takes the blend of
// the two stops on either side of its level. On the main processor that meant every point the spine carries was
// worked out and sent to the card again at every pose of a moving trunk; here only the table goes, 151 stops of
// twelve numbers. `columnPoint` below is the same arithmetic in single precision, as the card does it, for the tests.
import * as THREE from 'three';
import type { ColumnStep } from '../model/movement';

/** The name of the number that each point carries: its level on the spine, as `levelsFor` gives it. A part without it lies at level 0, which no bend moves. */
export const LEVEL_ATTRIBUTE = 'columnLevel';

/** The table at rest: two stops, both the identity. Every level then stays where it is. */
const REST = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0]);

/** The uniforms that every material of the body shares: one table for the whole body. */
export interface ColumnUniforms {
  columnTable: { value: THREE.DataTexture };
  columnSteps: { value: number };
  columnStops: { value: number };
}

export function columnUniforms(): ColumnUniforms {
  return { columnTable: { value: tableTexture(REST) }, columnSteps: { value: 1 }, columnStops: { value: 1 } };
}

/** A texture of three texels a stop, one for each row of the stop's placement: x y z and the shift. */
function tableTexture(table: Float32Array): THREE.DataTexture {
  const texture = new THREE.DataTexture(table, 3, table.length / 12, THREE.RGBAFormat, THREE.FloatType);
  texture.minFilter = THREE.NearestFilter;
  texture.magFilter = THREE.NearestFilter;
  texture.generateMipmaps = false;
  texture.needsUpdate = true;
  return texture;
}

/** Puts a bent column, or the column at rest, into the uniforms. The texture is made anew only when its size changes. */
export function setColumn(uniforms: ColumnUniforms, column: ColumnStep | null): void {
  const table = column ? Float32Array.from(column.table) : REST;
  const texture = uniforms.columnTable.value;
  const data = texture.image.data as Float32Array;
  if (data.length === table.length) {
    data.set(table);
    texture.needsUpdate = true;
  } else {
    texture.dispose();
    uniforms.columnTable.value = tableTexture(table);
  }
  uniforms.columnSteps.value = column ? column.steps : 1;
  uniforms.columnStops.value = table.length / 12 - 1;
}

const DECLARATIONS = /* glsl */ `
uniform highp sampler2D columnTable;
uniform float columnSteps;
uniform float columnStops;
attribute float ${LEVEL_ATTRIBUTE};
// The rows of the placement at a level: between two stops, by a part of each, as alongColumn does.
void columnRows(float level, out vec4 r0, out vec4 r1, out vec4 r2) {
  float f = clamp(level * columnSteps, 0.0, columnStops);
  float stop = min(columnStops - 1.0, floor(f));
  float t = f - stop;
  int s = int(stop);
  r0 = mix(texelFetch(columnTable, ivec2(0, s), 0), texelFetch(columnTable, ivec2(0, s + 1), 0), t);
  r1 = mix(texelFetch(columnTable, ivec2(1, s), 0), texelFetch(columnTable, ivec2(1, s + 1), 0), t);
  r2 = mix(texelFetch(columnTable, ivec2(2, s), 0), texelFetch(columnTable, ivec2(2, s + 1), 0), t);
}
`;

/** Directions are turned, not shifted, as alongColumn turns the normals. */
const NORMAL = /* glsl */ `#include <beginnormal_vertex>
vec4 columnR0, columnR1, columnR2;
columnRows(${LEVEL_ATTRIBUTE}, columnR0, columnR1, columnR2);
objectNormal = vec3(dot(columnR0.xyz, objectNormal), dot(columnR1.xyz, objectNormal), dot(columnR2.xyz, objectNormal));
`;

const POINT = /* glsl */ `#include <begin_vertex>
transformed = vec3(dot(columnR0, vec4(transformed, 1.0)), dot(columnR1, vec4(transformed, 1.0)), dot(columnR2, vec4(transformed, 1.0)));
`;

const hooked = new WeakSet<THREE.Material>();

/**
 * Makes a material of the body draw the spine's bend. Safe to call again. The shader's text is the same for every
 * material, so three.js keeps one program for each kind of material, as before.
 */
export function drawsColumn(material: THREE.Material, uniforms: ColumnUniforms): void {
  if (hooked.has(material)) return;
  hooked.add(material);
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('void main() {', `${DECLARATIONS}\nvoid main() {`)
      .replace('#include <beginnormal_vertex>', NORMAL)
      .replace('#include <begin_vertex>', POINT);
  };
  material.customProgramCacheKey = () => 'column';
  material.needsUpdate = true;
}

/**
 * The card's arithmetic for one point, in single precision: the table as the texture holds it, the blend as GLSL's
 * `mix`. For the test that holds it to `alongColumn`. Returns the point and, if given, the turned direction.
 */
export function columnPoint(table: Float32Array, steps: number, level: number, point: readonly number[], normal?: readonly number[]): { point: number[]; normal?: number[] } {
  const f32 = Math.fround;
  const stops = table.length / 12 - 1;
  const f = f32(Math.min(stops, Math.max(0, f32(level * steps))));
  const stop = Math.min(stops - 1, Math.floor(f));
  const t = f32(f - stop);
  const m = new Array<number>(12);
  // GLSL's mix(a, b, t) is a * (1 - t) + b * t.
  for (let n = 0; n < 12; n++) m[n] = f32(f32(table[stop * 12 + n]! * f32(1 - t)) + f32(table[stop * 12 + 12 + n]! * t));
  const row = (r: number, v: readonly number[], w: number) => f32(f32(f32(m[r * 4]! * v[0]!) + f32(m[r * 4 + 1]! * v[1]!)) + f32(f32(m[r * 4 + 2]! * v[2]!) + f32(m[r * 4 + 3]! * w)));
  return { point: [0, 1, 2].map((r) => row(r, point, 1)), normal: normal ? [0, 1, 2].map((r) => row(r, normal, 0)) : undefined };
}
