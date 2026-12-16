// The predefined movements of the Move mode: walking and running. An
// animation is one JSON file in ./animations, written from named sources:
// the angles of the joints through one stride, the named parts of the
// stride, and which muscles work in which part. Walking's is written by
// hand; running's tracks are written by tools/running/keys.mjs from measured
// curves, the rest of its file by hand. The app plays it, lets a
// person step through it, and marks the muscles. docs/dev/add-an-animation.md
// says how to add one.
import running from './animations/running.json';
import walking from './animations/walking.json';

/** An angle that a source gives for a place in the stride. */
export interface AnimationKey {
  /** Per cent of the stride, from 0 up to but not 100. 0 is the moment the leading foot meets the ground. */
  at: number;
  /** Degrees from the body as it stands, straight and upright, counted in the direction the joint's axis is named after: a bent knee is positive, a hip stretched back is negative. */
  degrees: number;
  /** A key of `sources`, a colon, and the heading or table where the number stands; or `builder: ` and why. */
  source: string;
}

/** What a track says when it passes a limit of the model's joint. */
export interface AnimationBeyond {
  /** Which limit: `forth` is the direction the axis is named after (the positive numbers), `back` the other. */
  direction: 'forth' | 'back';
  /** By how many degrees the track passes that limit at most. The test holds the track to the limit plus this number, and the number to what the keys do. */
  degrees: number;
  /** One line for the user, in plain words: the joint, how far it goes and how far the model's joint goes, and why, as far as the source bears a reason. The panel shows it under "Further than the sliders go". */
  says: string;
  /** On what the pass rests: a key of `sources`, a colon, and where the measure stands. Never `builder`. */
  source: string;
}

export interface AnimationTrack {
  /** A joint of the model without its side ("hip": both legs, the left half a stride later), or one that has no side ("trunk"). */
  joint: string;
  /** One of the joint's axes, as `public/data/joints.json` names it: "flexion". */
  axis: string;
  /** For a joint or an axis that the model may lack: what the app says under "Not shown" instead of moving it. */
  says?: string;
  /**
   * Only for a track whose keys go further than the model's joint does, and only where those keys rest on a measure:
   * the pass is written here and not silent. A key beyond a limit in a track without this field fails the test, and
   * so does a key beyond a limit that is "set by the builder" alone. docs/dev/add-an-animation.md, "A track that goes
   * further than the joint".
   */
  beyond?: AnimationBeyond;
  /** At least two, in rising order of `at`. */
  keys: AnimationKey[];
}

export interface AnimationPhase {
  id: string;
  /** As the panel shows it: "Loading response". */
  name: string;
  /** Per cent of the stride. The part runs from `from` up to `to`; a part may run over the end of the stride. */
  from: number;
  to: number;
  source: string;
}

export interface AnimationMuscle {
  /** The name of the muscle or group as the list shows it. */
  name: string;
  /** Names of the model's parts without their side, as in the joints' tables: "rectus femoris". */
  parts: string[];
  /**
   * What the row is of: a leg, as a row without this field; an arm; or the trunk. A row of a leg or of an arm holds
   * on each side, each in that side's stride: the right arm's in the right leg's. The panel heads it "Right arm".
   */
  of?: 'leg' | 'arm' | 'trunk';
  /**
   * Only for a row of the trunk: it works on both sides at once, in the right leg's stride, and the panel lists it
   * once, under "Trunk". Without it a row of the trunk holds on each side in that side's stride, under "Trunk, right
   * side" and "Trunk, left side".
   */
  bothSides?: true;
  /** The stretches of the stride in which the row holds, in per cent, for the side whose stride it is. */
  active: { from: number; to: number }[];
  /** What the source says the muscle does there, in plain words. */
  does: string;
  /** Only where a source says so: the muscle works while it is drawn out (it brakes), while it shortens, or without changing its length. */
  how?: 'lengthening' | 'shortening' | 'holding';
  /** Where the sources disagree, or where a stretch is placed by the builder: said under the row. */
  note?: string;
  source: string;
}

export interface Animation {
  id: string;
  /** As the panel shows it: "Walking". */
  name: string;
  /** One or two sentences for the panel: what is played and from what. */
  about: string;
  /** Each source once, under a short key that the rows use. The key `builder` is not listed: it means "set by the builder". */
  sources: Record<string, string>;
  /** How long one stride takes at the speed of life. */
  strideSeconds: { value: number; source: string };
  /**
   * Only for a movement in which the body leaves the ground: the stretch of the stride, in per cent, in which the
   * leading foot is on the ground. The other foot follows half a stride later. Where neither is, the body follows
   * the arc of a free fall. Without it a foot carries the body at every place of the stride, as in walking.
   */
  ground?: { from: number; to: number; source: string };
  phases: AnimationPhase[];
  tracks: AnimationTrack[];
  muscles: AnimationMuscle[];
  /** What the movement needs and the model cannot do, in words for the user. */
  notShown: { says: string; source: string }[];
}

/** In the order of the panel. */
export const ANIMATIONS: readonly Animation[] = [walking as Animation, running as Animation];

/** How a row's `how` reads in the list. */
export const HOW_WORDS: Record<NonNullable<AnimationMuscle['how']>, string> = {
  lengthening: 'works while it is drawn out: it brakes',
  shortening: 'works and shortens: it pulls',
  holding: 'works without changing its length: it holds',
};
