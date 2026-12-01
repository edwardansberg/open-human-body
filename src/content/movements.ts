// The movements of the Move mode: what each one is called, how far it goes,
// and which muscles and ligaments have which role in it. The tables are the
// JSON files in ./movements, one per joint, written by hand from a named
// reference; docs/dev/add-a-movement.md says how to add one.
import type { PartInfo } from '../model/types';
import elbow from './movements/elbow.json';
import knee from './movements/knee.json';

/** What a part does in a movement. */
export type Role = 'works' | 'gives way' | 'tight' | 'slack';
/**
 * How a part is shown: its role; for a ligament, on the way "tightens" or
 * "slackens" and only near the end of the movement "tight" or "slack"; or
 * "differs" where today's teaching does not agree with the reference.
 */
export type Mark = Role | 'tightens' | 'slackens' | 'differs';

export interface RoleRow {
  /** The name of the muscle, ligament or group as the list shows it. */
  name: string;
  /** Names of the model's parts without their side: "long head of biceps brachii". */
  parts: string[];
  role: 'works' | 'tight' | 'slack';
  /** For a muscle that works: whether the reference names it first or as a helper. */
  share?: string;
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

export const MOVEMENTS: readonly JointMovements[] = [elbow, knee] as JointMovements[];

/** Said in the Move mode, so that nobody looks in vain. */
export const NOT_YET = {
  planned: ['shoulder', 'forearm (palm up and down)', 'wrist', 'hip', 'ankle', 'jaw'],
  later: ['spine and neck', 'shoulder blade', 'fingers and toes', 'turning the sole in and out'],
};

/** Is a joint near the end of a movement? Within the last eighth of the pair's whole range. */
export function nearEndOf(pair: MovementPair, direction: 'forth' | 'back', degrees: number): boolean {
  const margin = (pair.forth.limit + pair.back.limit) / 8;
  return direction === 'forth' ? degrees >= pair.forth.limit - margin : degrees <= -pair.back.limit + margin;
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
}

/**
 * The parts to mark while a movement is made on one side of the body.
 * Muscles that work come from the movement's own rows. Muscles that give
 * way are those that work in the opposite movement: this is the app's rule,
 * not a statement of the reference. Ligaments come from the rows; the
 * reference speaks of the end of a movement, so a ligament is "tight" or
 * "slack" only when `nearEnd` is true and "tightens" or "slackens" before.
 */
export function marksFor(pair: MovementPair, direction: 'forth' | 'back', side: string, parts: readonly PartInfo[], nearEnd = true): MarkedRow[] {
  const find = (names: readonly string[]) => {
    const wanted = new Set(names);
    const found: number[] = [];
    parts.forEach((part, index) => {
      if (part.side === side && wanted.has(plainName(part.name))) found.push(index);
    });
    return found;
  };
  const made = direction === 'forth' ? pair.forth : pair.back;
  const opposite = direction === 'forth' ? pair.back : pair.forth;
  const rows: MarkedRow[] = [];
  for (const row of made.roles) {
    const onTheWay = row.role === 'tight' ? 'tightens' : row.role === 'slack' ? 'slackens' : row.role;
    rows.push({ row, mark: row.today?.differs ? 'differs' : nearEnd ? row.role : onTheWay, parts: find(row.parts) });
  }
  for (const row of opposite.roles) {
    if (row.role !== 'works' || row.today?.differs) continue;
    rows.push({ row, mark: 'gives way', parts: find(row.parts) });
  }
  return rows;
}
