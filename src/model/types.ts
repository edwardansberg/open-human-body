// The shape of public/data/index.json, written by tools/data/build.mjs.

export type Vec3 = [number, number, number];

export interface SourceInfo {
  name: string;
  release: string;
  url: string;
  licence: string;
  licenceUrl: string;
  attribution: string;
  /** What this project did to the data, in one sentence. */
  note: string;
}

/** One file of a layer: the layer's parts that come from one source. */
export interface LayerFile {
  /** Path below the data directory, for example "bodyparts3d/skeleton.glb". */
  file: string;
  /** Key into ModelIndex.sources. */
  source: string;
  parts: number;
  triangles: number;
  bytes: number;
  sha256: string;
}

export interface LayerInfo {
  id: string;
  name: string;
  parts: number;
  triangles: number;
  /** A layer has one file per source that contributes to it. */
  files: LayerFile[];
}

export interface GroupInfo {
  layer: string;
  name: string;
  /** sRGB hex colour, for example "#e8dcc0". */
  color: string;
  /** True for a group that covers what lies under it: shown only when switched on or when one of its parts is selected. */
  hiddenAtFirst?: boolean;
}

/** One selectable piece of the body: one mesh. */
export interface PartInfo {
  /**
   * Foundational Model of Anatomy id, for example "FMA24474". Parts from
   * Z-Anatomy have ids that start with "ZA-", hand-made parts with "OHB-".
   */
  id: string;
  name: string;
  layer: string;
  group: string;
  /** Key into ModelIndex.sources. */
  source: string;
  /** True for a part drawn by hand: a typical shape, not measured from a body. */
  schematic?: boolean;
  side?: 'left' | 'right';
  /** The nearest class in the FMA is-a tree, for example "femur". */
  kind?: string;
  /** Bounding box in metres. */
  min: Vec3;
  max: Vec3;
  triangles: number;
}

/** A named collection of parts, for example "femur" or "muscle of forearm". */
/** Another name of a part or set, or the name of a structure that is drawn inside a part. */
export interface AliasInfo {
  name: string;
  /** The id of the part or set. */
  id: string;
  /** True: the structure is a stretch of that part, with no border of its own. */
  inside?: boolean;
}

export interface SetInfo {
  id: string;
  name: string;
  /** Indices into ModelIndex.parts. */
  parts: number[];
}

/** A structure that the model does not have, and why (tools/data/other-names.json). */
export interface NotDrawnInfo {
  name: string;
  reason: string;
}

export interface ModelIndex {
  revision: string;
  formatVersion: number;
  /** How the licences of the sources apply to this index itself. */
  licenceNote: string;
  sources: Record<string, SourceInfo>;
  units: string;
  layers: LayerInfo[];
  groups: Record<string, GroupInfo>;
  parts: PartInfo[];
  sets: SetInfo[];
  /** Other names under which the search finds a part or a set. */
  aliases: AliasInfo[];
  /** Structures the project knows it does not draw, each with its reason: the search answers them "not in this model". */
  notDrawn?: NotDrawnInfo[];
  /** A hash of the parts and the sets alone: what the audit in docs/audit describes. `revision` changes with the joints as well. */
  partsRevision: string;
  /** The file with the joints of the Move mode, beside the index. */
  movement: { file: string; bytes: number; sha256: string };
  /** Measurements the build made of its own result, for tests and for readers. */
  reports: {
    zAnatomyFit: Record<string, number | string[]>;
    ear: Record<string, number>;
    /** Measurements of the hand-made parts of the trunk. */
    handMade: Record<string, number>;
    /** Parts from Z-Anatomy that lie mostly inside one BodyParts3D part of the same kind: perhaps the same structure. */
    takenTwice: { id: string; name: string; inside: number; of: string }[];
  };
}

/** What the user has selected: one part or one set. */
export type Selection = { type: 'part'; index: number } | { type: 'set'; index: number };
