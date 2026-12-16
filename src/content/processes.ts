// The body's processes of the Move mode: things that the body does in a
// round that repeats, as a breath. A process is one JSON file in ./processes,
// written from named sources: the parts that take part, the named parts of
// the round, which parts work in which of them, and how far the drawing moves
// which parts. The app plays it with the player of the predefined movements:
// it is chosen, played, paused and stepped the same way, and opened by the
// same key of a link. Where a movement turns joints, a process moves named
// parts by its `changes`.
import type { AnimationPhase } from './animations';
import breathing from './processes/breathing.json';
import deepBreath from './processes/deep-breath.json';
import afterAMeal from './processes/after-a-meal.json';
import heartbeat from './processes/heartbeat.json';

/** A number that a source gives for a place in the round. */
export interface ProcessKey {
  /** Per cent of the round, from 0 up to but not 100. */
  at: number;
  /** The number, in the measure that the curve's `says` names. */
  value: number;
  /** A key of `sources`, a colon, and the place in the text where the number stands; or `builder: ` and why. */
  source: string;
}

/** One number that goes through the round, for the changes to follow: how far a breath has gone in. */
export interface ProcessCurve {
  /** A short name for the changes to use: "depth". Small letters. */
  id: string;
  /** What the number is, in plain words: "How far the breath has gone in: 0 at rest, 1 at the end of breathing in." The panel shows it with the sources. */
  says: string;
  /** At least two, in rising order of `at`. Between them runs the same smooth curve as between a movement's keys, closed over the end of the round. */
  keys: ProcessKey[];
}

/** Parts that the text names for the process, under one name for the panel. */
export interface ProcessTakesPart {
  /** As the panel shows it: "The lungs". */
  name: string;
  /** Names of the model's parts as the model has them, with the side written out where a part has one: "inferior lobe of left lung". */
  parts: string[];
  /**
   * Left out, the parts are drawn solid in their own colour through the whole round. With it, they are drawn
   * see-through like the rest of the body, and the panel shows this line with their name: why they are not drawn solid.
   */
  seeThrough?: string;
  /** Where the text names them. Never `builder`. */
  source: string;
}

/** A process's two marks of its own, beside the mark of a part at work. A process that has colours of its own uses neither. */
export type ProcessMark = 'takes up' | 'gives out';

/** A part that works in a stretch of the round. */
export interface ProcessRow {
  /** The name as the list shows it. */
  name: string;
  /** Names of the model's parts, as under `takesPart`; each of them stands there too. A row may name none: then it marks nothing and only its words show. */
  parts: string[];
  /** The stretches of the round in which the row holds, in per cent. A stretch may run over the end of the round. */
  active: { from: number; to: number }[];
  /** What the source says the part does there, in plain words. */
  does: string;
  /** Only `false`: the row's parts are not marked while it holds, and only the list names them. The `note` says why. */
  marks?: false;
  /**
   * May be left out: one of a process's two marks of its own, where the row's text bears it. "takes up": the text has
   * the part take something up or store it. "gives out": the text has it give something out. A row whose text bears
   * neither, or both, has none and is marked as a part at work. A row that marks nothing still carries the word in the list.
   */
  mark?: ProcessMark;
  /**
   * Where a text of today does not say what the row's text says: what it says, in plain words, and where. The row
   * then carries the mark "1918 and today differ" in the list and never the mark of a part at work; its parts, if
   * the row marks them, are drawn in that mark's colour.
   */
  today?: { says: string; source: string };
  /** What the drawing leaves out of the row, or why it marks nothing: said under it, in three sentences at most. The weighing of the texts belongs in the notes on the texts. */
  note?: string;
  /** A key of `sources`, a colon, and the place in the text. Never `builder`: a row needs a text. */
  source: string;
}

/** The six directions of the body as it stands. */
export type ProcessDirection = 'up' | 'down' | 'forward' | 'backward' | 'left' | 'right';

/** Parts go along a straight line, as far as a curve says. */
export interface ProcessShift {
  kind: 'shift';
  /** The `id` of the curve that drives it. */
  curve: string;
  parts: string[];
  direction: ProcessDirection;
  /** How far the parts go where the curve stands at 1. */
  millimetres: number;
  /**
   * For a part that is fastened at its edge: its points that lie within `from` millimetres of the parts named under
   * `by` stay with them, its points farther away than `to` millimetres go the whole way, and between the two the way
   * grows smoothly. The two numbers need their own origin.
   */
  held?: { by: string[]; from: number; to: number; source: string };
  /** One line for the panel, under "How it is drawn": what the drawing does here, in plain words, with every moved part named that does not stand under `takesPart`. */
  says: string;
  /** Where the millimetres stand in the text; or `builder: ` and why. */
  source: string;
}

/** Parts follow what lies beside them: each of their points goes with the nearest points of the parts named under `after`. */
export interface ProcessFollow {
  kind: 'follow';
  parts: string[];
  /** The parts that lead. One that no change moves holds its neighbours where they are. */
  after: string[];
  /** Only `true`: the parts go as one stiff piece, by the largest way that any of their points would go alone. Left out, each point goes its own way and the parts change their shape. */
  whole?: true;
  /**
   * Not with `whole`: how far the following reaches into the parts. A point that lies within `from` millimetres of the
   * leading parts goes their whole way, a point farther away than `to` millimetres stays where it is, and between
   * the two the way falls off smoothly. The two numbers need their own origin. Left out, every point goes the whole
   * way of the leading points nearest to it.
   */
  reach?: { from: number; to: number; source: string };
  /** One line for the panel, under "How it is drawn": what the drawing does here, in plain words, with every moved part named that does not stand under `takesPart`. */
  says: string;
  /** Following is this app's way to draw, so this is `builder: ` and why; or a text that says that the parts go together. */
  source: string;
}

/** Parts grow smaller toward their own middle and come back, as far as a curve says: a chamber that empties. */
export interface ProcessShrink {
  kind: 'shrink';
  /**
   * The `id` of the curve that drives it. The curve gives the share of its volume at rest that each part has given
   * up: at 0 the part is as the model has it, at 0.64 it keeps 0.36 of its volume. Its keys lie from 0 up to but not 1.
   */
  curve: string;
  /** Each shrinks about its own middle, the same way in every direction. */
  parts: string[];
  /** One line for the panel, under "How it is drawn". */
  says: string;
  /** Shrinking about the middle is this app's way to draw, so this is `builder: ` and why. The numbers are the curve's keys and have their own sources. */
  source: string;
}

/** Parts turn, each as one stiff piece about a line through its own hinge, as far as a curve says: a rib at the spine. */
export interface ProcessTurn {
  kind: 'turn';
  /** The `id` of the curve that drives it. */
  curve: string;
  /** Every part that turns; each stands once under `each`. */
  parts: string[];
  /**
   * Where each part is hinged: at the middle of its own points that lie, at rest, within `within` millimetres of the
   * parts named under `by`. A part that has no point so near is hinged at its point nearest to them. The parts under
   * `by` are moved by no change of the file: the hinge is found at rest. The number needs its own origin.
   */
  hinge: { by: string[]; within: number; source: string };
  /** The line through the hinge about which the part turns runs in this direction of the body: "left" and "right" name the same line. */
  about: ProcessDirection;
  /**
   * Which way the turn goes: the way in which the part's point farthest from its hinge sets out toward this direction,
   * judged on the part at rest. Not along the line. A part whose far end cannot set out that way stands still and is
   * named as waiting.
   */
  far: ProcessDirection;
  /** How far the parts turn where the curve stands at 1, in degrees: each part once, parts of one angle together. */
  each: { parts: string[]; degrees: number }[];
  /** One line for the panel, under "How it is drawn", with the angles in words. */
  says: string;
  /** Where the degrees stand in a text; or `builder: ` and why. */
  source: string;
}

export type ProcessChange = ProcessShift | ProcessFollow | ProcessShrink | ProcessTurn;

/** Parts that are drawn in a colour of the process's own for as long as it is chosen: the legend names it. */
export interface ProcessColour {
  /** As the legend shows it: "Blood that comes from the body". */
  name: string;
  /** One of the colours that the app has for this. */
  colour: 'blue' | 'red';
  /** Names of the model's parts; each of them stands under `takesPart`, and under one colour only. A part that is drawn see-through stays see-through, in the colour. */
  parts: string[];
  /** One line for the panel, under "How it is drawn": what the colour stands for, and whether it is a convention of drawing. */
  says: string;
  /** Where the text says what the colour stands for; or `builder: ` and why. */
  source: string;
}

export interface Process {
  id: string;
  /** As the panel shows it: "Quiet breathing". */
  name: string;
  /** One or two sentences for the panel: what is played and from what. */
  about: string;
  /** Each source once, under a short key that the rows use. The key `builder` is not listed: it means "set by the builder". */
  sources: Record<string, string>;
  /** One round of the process. */
  round: {
    /** What one round is called: "breath", "beat". Small letters; the panel writes "Breath 35 %". */
    word: string;
    /** How long the round is played at the first speed. */
    seconds: number;
    source: string;
    /** Only where the played time is not life's: life's time in words. The first speed is then not called "As in life". */
    life?: string;
  };
  /** The named parts of the round; every place of the round lies in exactly one. A name reads "Breathing in: the diaphragm draws the lungs down". */
  phases: AnimationPhase[];
  /** The parts that the text names for the process. Every part of a row stands here. A part that a change moves and that does not stand here is named in that change's line `says`. */
  takesPart: ProcessTakesPart[];
  rows: ProcessRow[];
  /** May be empty: a process in which nothing moves. */
  curves: ProcessCurve[];
  /** In the order in which they are worked out: a change that follows or is held by a part comes after every change that moves that part. May be empty. */
  changes: ProcessChange[];
  /** May be left out: lines for the panel under "How it is drawn" that belong to no change, each with its origin: which parts stand for a tissue, and why. */
  drawing?: { says: string; source: string }[];
  /** May be left out: the parts that the process draws in a colour of its own. */
  colours?: ProcessColour[];
  /**
   * May be left out. With it, every part that takes no part is drawn fainter than see-through for as long as the
   * process is chosen, so that what takes part stands out; `says` is the line for the panel under "How it is drawn".
   */
  faint?: { says: string; source: string };
  /** The layers that the choice switches on, if they are off. It switches none off. */
  layers: string[];
  /** What the button "Go to …" frames: "the chest" and the parts whose box is shown. The view moves on that click alone. */
  frame: { name: string; parts: string[] };
  /** What the process needs and the model cannot do, in words for the user. */
  notShown: { says: string; source: string }[];
}

/** In the order of the panel. */
export const PROCESSES: readonly Process[] = [breathing as Process, deepBreath as Process, heartbeat as Process, afterAMeal as Process];
