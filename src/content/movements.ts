// The movements of the Move mode: what each one is called, how far it goes,
// and which muscles and ligaments have which role in it. The tables are the
// JSON files in ./movements, one per joint, written by hand from a named
// reference; docs/dev/add-a-movement.md says how to add one.
import type { PartInfo } from '../model/types';
import ankle from './movements/ankle.json';
import bigToe from './movements/big-toe.json';
import clavicle from './movements/clavicle.json';
import elbow from './movements/elbow.json';
import fingers from './movements/fingers.json';
import forearm from './movements/forearm.json';
import hip from './movements/hip.json';
import jaw from './movements/jaw.json';
import knee from './movements/knee.json';
import neck from './movements/neck.json';
import scapula from './movements/scapula.json';
import shoulder from './movements/shoulder.json';
import sole from './movements/sole.json';
import thumb from './movements/thumb.json';
import toes from './movements/toes.json';
import trunk from './movements/trunk.json';
import wrist from './movements/wrist.json';

/** What a part does in a movement. */
export type Role = 'works' | 'gives way' | 'tight' | 'slack';
/**
 * How a part is shown: its role; "helps" for a muscle that the reference
 * names as a helper of the movement; for a ligament, on the way "tightens"
 * or "slackens" and only near the end of the movement "tight" or "slack";
 * or "differs" where today's teaching does not agree with the reference.
 */
export type Mark = Role | 'helps' | 'tightens' | 'slackens' | 'differs' | 'takes up' | 'gives out';

export interface RoleRow {
  /** The name of the muscle, ligament or group as the list shows it. */
  name: string;
  /** Names of the model's parts without their side: "long head of biceps brachii". */
  parts: string[];
  role: 'works' | 'tight' | 'slack';
  /** For a muscle that works: whether the reference names it first or as a helper. */
  share?: string;
  /** In a movement of the trunk or the neck, which have no side: the side of the body whose parts are meant. Without it, both. */
  side?: string;
  /**
   * The reference gives the row a condition: it holds only while another
   * joint of the same side stands so, "when the fingers are flexed". `from`
   * and `below` are degrees of that joint's slider: at least `from`, less
   * than `below`. How many degrees count as bent is this app's reading, and
   * `says` names it.
   */
  when?: { joint: string; axis: string; from?: number; below?: number; says: string };
  /** One plain line on what the part does in this movement. */
  does: string;
  /** The passage of the reference that the row follows. */
  source: string;
  /** Where today's teaching differs from the reference. */
  today?: { differs: boolean; says: string; source: string };
}

export interface MovementInfo {
  id: string;
  /** Plain words: "Bend the elbow". */
  name: string;
  /** The anatomical term. */
  term: string;
  /** How far it goes from the rest position, in degrees; typical. */
  limit: number;
  limitSource: string;
  roles: RoleRow[];
  /** What the reference says and the app does not mark. */
  notMarked: string[];
}

/** Two opposite movements around one axis of a joint. */
export interface MovementPair {
  /** The axis of the joint in public/data/joints.json; a positive angle is `forth`. */
  axis: string;
  /**
   * The reference gives the whole pair a condition: the joint makes it only
   * while it is turned around another of its axes, as the knee turns only
   * while it is bent. The pair's range grows evenly with that other axis:
   * nothing at rest or on its `back` side, the whole range from `full`
   * degrees of its slider on. That it grows evenly is this app's reading,
   * and `says` names the condition in plain words with the figure.
   */
  needs?: { axis: string; full: number; says: string };
  forth: MovementInfo;
  back: MovementInfo;
}

export interface JointMovements {
  /** The joint without its side, as in the ids of joints.json: "elbow". */
  joint: string;
  label: string;
  sources: { roles: string; ranges: string };
  pairs: MovementPair[];
}

/** In the order of the panel: the arm from the trunk outwards, beginning with the collarbone and the shoulder blade on which it hangs; the leg likewise; then what has no side: the trunk, the neck with the head, the jaw. */
export const MOVEMENTS: readonly JointMovements[] = [clavicle, scapula, shoulder, elbow, forearm, wrist, fingers, thumb, hip, knee, ankle, sole, toes, bigToe, trunk, neck, jaw] as JointMovements[];

/** Said in the Move mode, so that nobody looks in vain. */
export const NOT_YET = {
  planned: [] as string[],
  later: ['single fingers and toes', 'setting the thumb against the fingers', 'moving the jaw forwards and sideways'],
};

/**
 * A joint's movements with their ranges counted from where this model
 * stands. The typical ranges count from a straight limb, and the model's
 * elbow is bent at rest: bending then has that much less to go and
 * straightening that much more. A bend under three degrees is left alone.
 */
export function fitted(movements: JointMovements, bentAtRest: Record<string, number> | undefined): JointMovements {
  if (!bentAtRest) return movements;
  return {
    ...movements,
    pairs: movements.pairs.map((pair) => {
      const bent = Math.round(bentAtRest[pair.axis] ?? 0);
      if (Math.abs(bent) < 3) return pair;
      const note = ` The range counts from a straight limb; in this model the joint stands ${Math.abs(bent)} degrees ${bent > 0 ? `into "${pair.forth.name.toLowerCase()}"` : `into "${pair.back.name.toLowerCase()}"`} at rest, and the slider counts from there.`;
      return {
        ...pair,
        forth: { ...pair.forth, limit: Math.max(0, pair.forth.limit - bent), limitSource: pair.forth.limitSource + '.' + note },
        back: { ...pair.back, limit: Math.max(0, pair.back.limit + bent), limitSource: pair.back.limitSource + '.' + note },
      };
    }),
  };
}

/**
 * How far a pair goes as its joint stands, in whole degrees. A pair without
 * a condition goes to its limits. A pair that needs another axis of its
 * joint goes as far as that axis is turned: `standing` says where the axes
 * of the same joint stand, in degrees of their sliders. Without it the
 * limits count.
 */
export function reachOf(pair: MovementPair, standing?: (axis: string) => number): { forth: number; back: number } {
  if (!pair.needs || !standing) return { forth: pair.forth.limit, back: pair.back.limit };
  const share = Math.min(1, Math.max(0, standing(pair.needs.axis) / pair.needs.full));
  return { forth: Math.round(pair.forth.limit * share), back: Math.round(pair.back.limit * share) };
}

/**
 * Is a joint near the end of a movement? Within the last eighth of the pair's
 * whole range. `reach` is how far the pair goes as the joint stands
 * (`reachOf`), for a pair with a condition: the bent knee's turn ends where
 * the knee lets it, and its ligaments are tight there.
 */
export function nearEndOf(pair: MovementPair, direction: 'forth' | 'back', degrees: number, reach: { forth: number; back: number } = { forth: pair.forth.limit, back: pair.back.limit }): boolean {
  const margin = (reach.forth + reach.back) / 8;
  return direction === 'forth' ? degrees >= reach.forth - margin : degrees <= -reach.back + margin;
}

/** A part's name without its side: "long head of left biceps brachii" -> "long head of biceps brachii". */
export function plainName(name: string): string {
  return name.replace(/\b(left|right) /, '');
}

/** One line of the list in the panel. */
export interface MarkedRow {
  row: RoleRow;
  mark: Mark;
  /** Indices of the model's parts on the moved side. */
  parts: number[];
  /** The row has a condition and it is not met as the body stands: the parts are not marked. */
  unmet?: boolean;
}

/** Where the joints of one side stand: degrees from rest for a joint's name without its side and an axis. */
export type Standing = (joint: string, axis: string) => number;

/** Does a row's condition hold as the body stands? A row without one always holds, and so does every row when nobody says how the body stands. */
export function holds(row: RoleRow, standing?: Standing): boolean {
  if (!row.when || !standing) return true;
  const degrees = standing(row.when.joint, row.when.axis);
  return (row.when.from === undefined || degrees >= row.when.from) && (row.when.below === undefined || degrees < row.when.below);
}

/**
 * The parts to mark while a movement is made on one side of the body.
 * Muscles that work come from the movement's own rows. Muscles that give
 * way are those that work in the opposite movement: this is the app's rule,
 * not a statement of the reference. Ligaments come from the rows; the
 * reference speaks of the end of a movement, so a ligament is "tight" or
 * "slack" only when `nearEnd` is true and "tightens" or "slackens" before.
 * A row with a condition that is not met as the body stands (`standing`) is
 * listed with `unmet` and is not to be marked; as a muscle of the opposite
 * movement it is left out. A muscle that the reference has work in both
 * movements of a pair, as the lumbricals bend the knuckles and straighten
 * the fingers' outer joints, is listed as working and not as giving way
 * too: the app's own rule yields to the reference.
 */
export function marksFor(pair: MovementPair, direction: 'forth' | 'back', side: string, parts: readonly PartInfo[], nearEnd = true, standing?: Standing): MarkedRow[] {
  const find = (row: RoleRow) => {
    const wanted = new Set(row.parts);
    const found: number[] = [];
    parts.forEach((part, index) => {
      // The jaw, the trunk and the neck have no side: the muscles of both sides are meant, unless the row names one.
      const meant = side === 'both' ? (row.side ?? part.side) : side;
      if (part.side === meant && wanted.has(plainName(part.name))) found.push(index);
    });
    return found;
  };
  const made = direction === 'forth' ? pair.forth : pair.back;
  const opposite = direction === 'forth' ? pair.back : pair.forth;
  const rows: MarkedRow[] = [];
  for (const row of made.roles) {
    const onTheWay = row.role === 'tight' ? 'tightens' : row.role === 'slack' ? 'slackens' : row.role;
    const mark = row.today?.differs ? 'differs' : row.role === 'works' ? (row.share === 'assists' ? 'helps' : 'works') : nearEnd ? row.role : onTheWay;
    rows.push({ row, mark, parts: find(row), ...(holds(row, standing) ? {} : { unmet: true }) });
  }
  const working = new Set(rows.filter((r) => r.row.role === 'works' && !r.row.today?.differs && !r.unmet).flatMap((r) => r.parts));
  for (const row of opposite.roles) {
    if (row.role !== 'works' || row.today?.differs || !holds(row, standing)) continue;
    const found = find(row);
    const left = found.filter((index) => !working.has(index));
    if (found.length > 0 && left.length === 0) continue;
    rows.push({ row, mark: 'gives way', parts: left });
  }
  return rows;
}

/** A movement that a joint is making or is held in. */
export interface HeldMovement {
  pair: MovementPair;
  direction: 'forth' | 'back';
  /** The side of its joint: "left", "right" or "both". */
  side: string;
  /** How far the joint stands from rest, in degrees. */
  degrees: number;
  /** Where the other joints of its side stand, for rows with a condition. */
  standing?: Standing;
  /** How far its pair goes as the joint stands, for a pair with a condition (`reachOf`). */
  reach?: { forth: number; back: number };
}

/**
 * The marks of all joints that are away from rest. `held` in the order in
 * which they count: the movement that is being made first, then the others,
 * the one turned last before the rest. A part with a role in several of them
 * is drawn with the first; `owner` says for each marked part which movement
 * of the list that is.
 */
export function marksOfAll(held: readonly HeldMovement[], parts: readonly PartInfo[]): { marks: Map<number, Mark>; owner: Map<number, number> } {
  const marks = new Map<number, Mark>();
  const owner = new Map<number, number>();
  held.forEach((movement, n) => {
    const nearEnd = nearEndOf(movement.pair, movement.direction, movement.degrees, movement.reach);
    for (const { mark, parts: found, unmet } of marksFor(movement.pair, movement.direction, movement.side, parts, nearEnd, movement.standing)) {
      if (unmet) continue;
      for (const index of found) {
        if (marks.has(index)) continue;
        marks.set(index, mark);
        owner.set(index, n);
      }
    }
  });
  return { marks, owner };
}
