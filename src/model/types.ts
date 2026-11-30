// The shape of public/data/index.json, written by tools/data/build.mjs.

export type Vec3 = [number, number, number];

export interface SourceInfo {
  name: string;
  release: string;
  url: string;
  licence: string;
  licenceUrl: string;
  attribution: string;
}

export interface LayerInfo {
  id: string;
  name: string;
  file: string;
  parts: number;
  triangles: number;
  bytes: number;
  sha256: string;
}

export interface GroupInfo {
  layer: string;
  name: string;
  /** sRGB hex colour, for example "#e8dcc0". */
  color: string;
}

/** One selectable piece of the body: one mesh. */
export interface PartInfo {
  /** Foundational Model of Anatomy id, for example "FMA24474". */
  id: string;
  name: string;
  layer: string;
  group: string;
  side?: 'left' | 'right';
  /** The nearest class in the FMA is-a tree, for example "femur". */
  kind?: string;
  /** Bounding box in metres. */
  min: Vec3;
  max: Vec3;
  triangles: number;
}

/** A named collection of parts, for example "femur" or "muscle of forearm". */
export interface SetInfo {
  id: string;
  name: string;
  /** Indices into ModelIndex.parts. */
  parts: number[];
}

export interface ModelIndex {
  revision: string;
  formatVersion: number;
  source: SourceInfo;
  units: string;
  layers: LayerInfo[];
  groups: Record<string, GroupInfo>;
  parts: PartInfo[];
  sets: SetInfo[];
}

/** What the user has selected: one part or one set. */
export type Selection = { type: 'part'; index: number } | { type: 'set'; index: number };
