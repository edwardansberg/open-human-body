// The changes of a process, worked out on the points of the model's parts:
// a part goes along a line, held at its edge or not; a part follows what lies
// beside it; a part shrinks toward its own middle; a part turns as one stiff
// piece about a line through its own hinge. Pure reckoning over arrays of points; nothing here knows the 3D
// view or the page. src/content/processes.ts describes a change.
//
// Lengths are metres, as in the model; a file gives millimetres.
import type { ProcessChange } from '../content/processes';
import { DIRECTIONS, ledBy } from './process';

/** A part's points: where they lie at rest and where they are drawn, x y z each. The drawn ones are written here. */
export interface PartPoints {
  rest: Float32Array;
  positions: Float32Array;
  /** The corners of its triangles, three numbers of points each; and its normals at rest and as drawn. Without them the light on the part stays as at rest. */
  triangles?: ArrayLike<number> | null;
  restNormals?: Float32Array | null;
  normals?: Float32Array | null;
}

/**
 * How many of the leading points around it a following point goes with. This app's number, not a source's: with
 * fewer, a part gets steps where its neighbours change; with more, it follows points that lie far from it.
 */
export const FOLLOWED = 16;
/** A part that follows as one piece goes by the leading points that lie this near to it at rest, in metres. This app's number. */
export const TOUCHING = 0.01;
/** Two normals at one place look the same way when their product is above this: the cosine of 60 degrees. Set by the builder. */
const SAME_WAY = 0.5;

/** Rises smoothly from 0 to 1 while x goes from 0 to 1. */
export function smooth(x: number): number {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
}

/**
 * Points of several parts, to find the nearest of them to a place. They are sorted once into a tree: the middle
 * point along one axis stands at a branch, the points before it on one side and those after it on the other, and
 * so on along the next axis. A search then leaves out every side that lies farther off than what it has found.
 */
export class NearPoints {
  /** Each point's three numbers, in the tree's order. */
  private readonly xyz: Float32Array;
  /** Each point's set and its place in the set, in the tree's order. */
  private readonly from: Int32Array;
  private readonly count: number;
  // What a search has found so far: the distances in order, and the points' numbers in the tree.
  private bestD = new Float64Array(0);
  private bestN = new Int32Array(0);
  private found = 0;
  private want = 0;
  private bound = 0;
  private qx = 0;
  private qy = 0;
  private qz = 0;

  /** `sets`: each a part's points at rest. A point is known by the number of its set and its place in it. */
  constructor(sets: readonly Float32Array[]) {
    let count = 0;
    for (const points of sets) count += points.length / 3;
    this.count = count;
    this.xyz = new Float32Array(count * 3);
    this.from = new Int32Array(count * 2);
    let n = 0;
    sets.forEach((points, set) => {
      for (let o = 0; o < points.length; o += 3, n++) {
        this.xyz[n * 3] = points[o]!;
        this.xyz[n * 3 + 1] = points[o + 1]!;
        this.xyz[n * 3 + 2] = points[o + 2]!;
        this.from[n * 2] = set;
        this.from[n * 2 + 1] = o;
      }
    });
    // Sorted without calling itself: the stretches still to sort wait in a list, each with its axis.
    const todo: number[] = [0, count, 0];
    while (todo.length > 0) {
      const axis = todo.pop()!;
      const hi = todo.pop()!;
      const lo = todo.pop()!;
      if (hi - lo < 2) continue;
      const mid = (lo + hi) >> 1;
      this.middle(lo, hi - 1, mid, axis);
      todo.push(lo, mid, (axis + 1) % 3, mid + 1, hi, (axis + 1) % 3);
    }
  }

  private swap(a: number, b: number): void {
    const { xyz, from } = this;
    for (let k = 0; k < 3; k++) {
      const v = xyz[a * 3 + k]!;
      xyz[a * 3 + k] = xyz[b * 3 + k]!;
      xyz[b * 3 + k] = v;
    }
    for (let k = 0; k < 2; k++) {
      const v = from[a * 2 + k]!;
      from[a * 2 + k] = from[b * 2 + k]!;
      from[b * 2 + k] = v;
    }
  }

  /** Puts at `mid` the point that belongs there by its place along the axis, the smaller ones before it and the larger after. */
  private middle(lo: number, hi: number, mid: number, axis: number): void {
    const { xyz } = this;
    while (lo < hi) {
      // The middle one of three as the divider, so that points that come in order do not make it slow.
      const centre = (lo + hi) >> 1;
      if (xyz[centre * 3 + axis]! < xyz[lo * 3 + axis]!) this.swap(centre, lo);
      if (xyz[hi * 3 + axis]! < xyz[lo * 3 + axis]!) this.swap(hi, lo);
      if (xyz[hi * 3 + axis]! < xyz[centre * 3 + axis]!) this.swap(hi, centre);
      const divider = xyz[centre * 3 + axis]!;
      let a = lo;
      let b = hi;
      while (a <= b) {
        while (xyz[a * 3 + axis]! < divider) a++;
        while (xyz[b * 3 + axis]! > divider) b--;
        if (a <= b) {
          this.swap(a, b);
          a++;
          b--;
        }
      }
      if (mid <= b) hi = b;
      else if (mid >= a) lo = a;
      else return;
    }
  }

  private search(lo: number, hi: number, axis: number): void {
    if (lo >= hi) return;
    const mid = (lo + hi) >> 1;
    const { xyz } = this;
    const dx = xyz[mid * 3]! - this.qx;
    const dy = xyz[mid * 3 + 1]! - this.qy;
    const dz = xyz[mid * 3 + 2]! - this.qz;
    const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (d <= this.bound && (this.found < this.want || d < this.bestD[this.found - 1]!)) {
      let at = this.found < this.want ? this.found++ : this.found - 1;
      while (at > 0 && this.bestD[at - 1]! > d) {
        this.bestD[at] = this.bestD[at - 1]!;
        this.bestN[at] = this.bestN[at - 1]!;
        at--;
      }
      this.bestD[at] = d;
      this.bestN[at] = mid;
      // Once enough are found, nothing farther off than the farthest of them is of use.
      if (this.found === this.want) this.bound = Math.min(this.bound, this.bestD[this.found - 1]!);
    }
    const side = axis === 0 ? -dx : axis === 1 ? -dy : -dz;
    const next = (axis + 1) % 3;
    if (side < 0) {
      this.search(lo, mid, next);
      if (-side <= this.bound) this.search(mid + 1, hi, next);
    } else {
      this.search(mid + 1, hi, next);
      if (side <= this.bound) this.search(lo, mid, next);
    }
  }

  /**
   * The nearest points to a place, at most `count` of them and none farther than `reach`: as a flat list of
   * set, place in the set and distance, the nearest first.
   */
  nearest(x: number, y: number, z: number, count: number, reach: number): number[] {
    if (this.count === 0 || count < 1) return [];
    if (this.bestD.length < count) {
      this.bestD = new Float64Array(count);
      this.bestN = new Int32Array(count);
    }
    this.found = 0;
    this.want = count;
    this.bound = reach;
    this.qx = x;
    this.qy = y;
    this.qz = z;
    this.search(0, this.count, 0);
    const out: number[] = [];
    for (let k = 0; k < this.found; k++) out.push(this.from[this.bestN[k]! * 2]!, this.from[this.bestN[k]! * 2 + 1]!, this.bestD[k]!);
    return out;
  }
}

/** What is worked out once for a change, from the parts at rest. */
interface Ready {
  change: ProcessChange;
  /** The parts that it moves and that are there. */
  moved: PartPoints[];
  /** The parts that lead it, or hold it, and that are there. */
  leaders: PartPoints[];
  /** For each moved part, for each of its points: how much of the way it takes, 0 to 1. Null: all of it. */
  share: (Float32Array | null)[];
  /** For each moved part, for each of its points: the leading points it goes with, as set and place, `width` of them; a set of -1 is none. */
  from: (Int32Array | null)[];
  /** Their weights, which add up to 1 for a point. */
  weight: (Float32Array | null)[];
  width: number;
  /** For a part that follows as one piece: the leading points that touch it, as set and place. */
  touching: Int32Array | null;
  /** For a part that shrinks: its middle at rest, x y z, one for each moved part. */
  middles: Float64Array | null;
  /** For a part that turns: its own points at which it is hinged, as places in the part; and its angle in radians where the curve stands at 1, with its sense. */
  hinges: Int32Array[] | null;
  angles: Float64Array | null;
}

/** The changes of a process made ready for the parts that are there, to be posed at any place of the round. */
export class PreparedChanges {
  private readonly ready: Ready[] = [];
  private readonly all = new Map<string, PartPoints>();
  private readonly shaped = new Set<PartPoints>();
  /** The parts that a change turns as stiff pieces: their normals turn with them. */
  private readonly spun = new Set<PartPoints>();
  private readonly welds = new Map<PartPoints, Int32Array>();
  private readonly turned = new Map<PartPoints, Uint8Array | null>();
  /** What `farthest` gave for the pose that stands, until the next pose. */
  private far: Record<string, number> | null = null;
  /**
   * A part of a change was not there: its layer has not arrived. A part to be moved is left out. A change that
   * misses one of the parts that hold it or lead it waits whole, and moves nothing, until it is prepared again:
   * held by nothing, a sheet would go its whole way as a block. Named here too, and standing still: a part that a
   * change is to turn and that has no hinge, or whose far end cannot set out the way the file names.
   */
  readonly missing: string[] = [];

  /**
   * @param points a part's points by its name, or null while its layer is not loaded.
   */
  constructor(changes: readonly ProcessChange[], points: (name: string) => PartPoints | null) {
    const get = (name: string): PartPoints | null => {
      const known = this.all.get(name);
      if (known) return known;
      const part = points(name);
      if (part) this.all.set(name, part);
      else if (!this.missing.includes(name)) this.missing.push(name);
      return part;
    };
    for (const change of changes) {
      const there = change.parts.map(get).filter((part): part is PartPoints => part !== null);
      const leading = ledBy(change);
      const leaders = leading.map(get).filter((part): part is PartPoints => part !== null);
      const moved = leaders.length < leading.length ? [] : there;
      const ready: Ready = { change, moved, leaders, share: [], from: [], weight: [], width: 0, touching: null, middles: null, hinges: null, angles: null };
      const near = leaders.length > 0 ? new NearPoints(leaders.map((part) => part.rest)) : null;
      if (change.kind === 'shrink') {
        ready.middles = new Float64Array(moved.length * 3);
        moved.forEach((part, n) => {
          ready.middles!.set(middleOf(part.rest, part.triangles), n * 3);
          this.shaped.add(part);
        });
      } else if (change.kind === 'turn') {
        ready.hinges = [];
        ready.angles = new Float64Array(moved.length);
        const [ax, ay, az] = DIRECTIONS[change.about];
        const [fx, fy, fz] = DIRECTIONS[change.far];
        const within = change.hinge.within / 1000;
        moved.forEach((part, n) => {
          // The hinge: the part's own points that lie near what it is hinged at; none so near, its nearest point.
          const list: number[] = [];
          let nearest = -1;
          let least = Infinity;
          for (let o = 0; o < part.rest.length; o += 3) {
            const hit = near?.nearest(part.rest[o]!, part.rest[o + 1]!, part.rest[o + 2]!, 1, Math.max(within, least === Infinity ? 0.5 : least)) ?? [];
            if (hit.length === 0) continue;
            if (hit[2]! <= within) list.push(o);
            if (hit[2]! < least) {
              least = hit[2]!;
              nearest = o;
            }
          }
          const name = change.parts[change.parts.findIndex((candidate) => this.all.get(candidate) === part)] ?? '';
          const hinge = Int32Array.from(list.length > 0 ? list : nearest >= 0 ? [nearest] : []);
          ready.hinges!.push(hinge);
          // No point within half a metre of what it is hinged at: the part has no hinge, stands still and is named.
          if (hinge.length === 0) {
            if (!this.missing.includes(name)) this.missing.push(name);
            return;
          }
          // The sense: the one in which the part's point farthest from the hinge sets out toward the direction named.
          const h = meanOf(part.rest, hinge);
          let far = 0;
          let most = -1;
          for (let o = 0; o < part.rest.length; o += 3) {
            const d = (part.rest[o]! - h[0]) ** 2 + (part.rest[o + 1]! - h[1]) ** 2 + (part.rest[o + 2]! - h[2]) ** 2;
            if (d > most) {
              most = d;
              far = o;
            }
          }
          // How a turn by the right hand sets that point out: the line's way crossed with the way from the hinge to the point.
          const ox = part.rest[far]! - h[0];
          const oy = part.rest[far + 1]! - h[1];
          const oz = part.rest[far + 2]! - h[2];
          const gained = (ay * oz - az * oy) * fx + (az * ox - ax * oz) * fy + (ax * oy - ay * ox) * fz;
          // A far end that lies on the line, or straight toward or against the way named, sets out neither way: the
          // file's words fit no sense of turning, so the part stands still and is named, and is not turned by a guess.
          if (Math.abs(gained) <= 1e-6 * Math.sqrt(most)) {
            ready.hinges![n] = new Int32Array(0);
            if (!this.missing.includes(name)) this.missing.push(name);
            return;
          }
          const degrees = change.each.find((group) => group.parts.includes(name))?.degrees ?? 0;
          ready.angles![n] = ((gained > 0 ? 1 : -1) * degrees * Math.PI) / 180;
          this.spun.add(part);
        });
      } else if (change.kind === 'shift') {
        const held = change.held;
        ready.width = 1;
        for (const part of moved) {
          if (!held || !near) {
            ready.share.push(null);
            ready.from.push(null);
            ready.weight.push(null);
            continue;
          }
          const count = part.rest.length / 3;
          const share = new Float32Array(count);
          const from = new Int32Array(count * 2).fill(-1);
          const to = held.to / 1000;
          for (let i = 0; i < count; i++) {
            const hit = near.nearest(part.rest[i * 3]!, part.rest[i * 3 + 1]!, part.rest[i * 3 + 2]!, 1, to);
            if (hit.length === 0) {
              share[i] = 1;
              continue;
            }
            share[i] = smooth((hit[2]! * 1000 - held.from) / (held.to - held.from));
            from[i * 2] = hit[0]!;
            from[i * 2 + 1] = hit[1]!;
          }
          ready.share.push(share);
          ready.from.push(from);
          ready.weight.push(null);
          this.shaped.add(part);
        }
      } else if (change.whole) {
        // One stiff piece: the leading points that touch any of its parts.
        const seen = new Set<number>();
        const touching: number[] = [];
        let nearest: [number, number, number] | null = null;
        for (const part of moved) {
          for (let o = 0; o < part.rest.length; o += 3) {
            const hit = near?.nearest(part.rest[o]!, part.rest[o + 1]!, part.rest[o + 2]!, 1, TOUCHING) ?? [];
            if (hit.length === 0) continue;
            const key = hit[0]! * 16777216 + hit[1]!;
            if (seen.has(key)) continue;
            seen.add(key);
            touching.push(hit[0]!, hit[1]!);
          }
        }
        // A piece that touches nothing goes with the one leading point that lies nearest to it; looked for from every fiftieth of its points.
        if (touching.length === 0) {
          for (const part of moved) {
            for (let o = 0; o < part.rest.length; o += 150) {
              const hit = near?.nearest(part.rest[o]!, part.rest[o + 1]!, part.rest[o + 2]!, 1, 0.5) ?? [];
              if (hit.length > 0 && (!nearest || hit[2]! < nearest[2])) nearest = [hit[0]!, hit[1]!, hit[2]!];
            }
          }
          if (nearest) touching.push(nearest[0], nearest[1]);
        }
        ready.touching = Int32Array.from(touching);
      } else {
        ready.width = FOLLOWED;
        // A point that has no leading point within this reach stays where it is.
        const reach = change.reach ? change.reach.to / 1000 : 0.5;
        for (const part of moved) {
          const count = part.rest.length / 3;
          const from = new Int32Array(count * FOLLOWED * 2).fill(-1);
          const weight = new Float32Array(count * FOLLOWED);
          const share = change.reach ? new Float32Array(count) : null;
          for (let i = 0; i < count; i++) {
            const hits = near?.nearest(part.rest[i * 3]!, part.rest[i * 3 + 1]!, part.rest[i * 3 + 2]!, FOLLOWED, reach) ?? [];
            let sum = 0;
            for (let k = 0; k * 3 < hits.length; k++) {
              from[(i * FOLLOWED + k) * 2] = hits[k * 3]!;
              from[(i * FOLLOWED + k) * 2 + 1] = hits[k * 3 + 1]!;
              // The nearer, the more: by one over the square of the distance.
              const w = 1 / (hits[k * 3 + 2]! * hits[k * 3 + 2]! + 1e-6);
              weight[i * FOLLOWED + k] = w;
              sum += w;
            }
            for (let k = 0; k < FOLLOWED; k++) weight[i * FOLLOWED + k]! /= sum || 1;
            if (share && change.reach) share[i] = hits.length === 0 ? 0 : 1 - smooth((hits[2]! * 1000 - change.reach.from) / (change.reach.to - change.reach.from));
          }
          ready.from.push(from);
          ready.weight.push(weight);
          ready.share.push(share);
          this.shaped.add(part);
        }
      }
      this.ready.push(ready);
    }
  }

  /** The names of the parts that the changes move and that are there. */
  movedParts(): string[] {
    const moved = new Set(this.ready.flatMap((ready) => ready.moved));
    return [...this.all].filter(([, part]) => moved.has(part)).map(([name]) => name);
  }

  /** Puts every part of the changes back to rest. */
  rest(): void {
    this.far = null;
    for (const ready of this.ready) {
      for (const part of ready.moved) {
        part.positions.set(part.rest);
        if (part.normals && part.restNormals) part.normals.set(part.restNormals);
      }
    }
  }

  /**
   * Moves the parts to where the curves stand: `values` by the curve's id. Every part starts from rest, and the
   * changes are worked out in the order of the file, so that a part that follows finds its leaders already moved.
   */
  pose(values: Record<string, number>): void {
    this.far = null;
    for (const ready of this.ready) for (const part of ready.moved) part.positions.set(part.rest);
    for (const part of this.spun) if (part.normals && part.restNormals && !this.shaped.has(part)) part.normals.set(part.restNormals);
    for (const ready of this.ready) {
      const { change, leaders } = ready;
      if (change.kind === 'turn') {
        const [ax, ay, az] = DIRECTIONS[change.about];
        const value = values[change.curve] ?? 0;
        const out: [number, number, number] = [0, 0, 0];
        ready.moved.forEach((part, n) => {
          const angle = ready.angles![n]! * value;
          const hinge = ready.hinges![n]!;
          if (angle === 0 || hinge.length === 0) return;
          // About the hinge where it lies now: a change before this one may have carried the part along.
          const h = meanOf(part.positions, hinge);
          const p = part.positions;
          for (let o = 0; o < p.length; o += 3) {
            turnAbout(h, ax, ay, az, angle, p[o]!, p[o + 1]!, p[o + 2]!, out);
            p[o] = out[0];
            p[o + 1] = out[1];
            p[o + 2] = out[2];
          }
          // A stiff piece keeps its shape: its normals turn with it and need no reckoning from its triangles.
          const normals = part.normals;
          if (normals && part.restNormals && !this.shaped.has(part)) {
            for (let o = 0; o < normals.length; o += 3) {
              turnAbout(ORIGIN, ax, ay, az, angle, normals[o]!, normals[o + 1]!, normals[o + 2]!, out);
              normals[o] = out[0];
              normals[o + 1] = out[1];
              normals[o + 2] = out[2];
            }
          }
        });
      } else if (change.kind === 'shrink') {
        // The same in every direction: a part that keeps the share v of its volume keeps the cube root of v of every length.
        const given = Math.min(Math.max(values[change.curve] ?? 0, 0), 0.999);
        const less = Math.cbrt(1 - given) - 1;
        if (less === 0) continue;
        ready.moved.forEach((part, n) => {
          const mx = ready.middles![n * 3]!;
          const my = ready.middles![n * 3 + 1]!;
          const mz = ready.middles![n * 3 + 2]!;
          const p = part.positions;
          const r = part.rest;
          // From where the point lies at rest, so that a change before this one that moved the part is kept.
          for (let o = 0; o < p.length; o += 3) {
            p[o] = p[o]! + (r[o]! - mx) * less;
            p[o + 1] = p[o + 1]! + (r[o + 1]! - my) * less;
            p[o + 2] = p[o + 2]! + (r[o + 2]! - mz) * less;
          }
        });
      } else if (change.kind === 'shift') {
        const [dx, dy, dz] = DIRECTIONS[change.direction];
        const way = (change.millimetres / 1000) * (values[change.curve] ?? 0);
        ready.moved.forEach((part, n) => {
          const share = ready.share[n];
          const from = ready.from[n];
          const p = part.positions;
          for (let i = 0, o = 0; o < p.length; i++, o += 3) {
            const s = share ? share[i]! : 1;
            let hx = 0;
            let hy = 0;
            let hz = 0;
            // What holds a point carries it along as far as it holds it.
            if (from && s < 1 && from[i * 2]! >= 0) {
              const holder = leaders[from[i * 2]!]!;
              const h = from[i * 2 + 1]!;
              hx = holder.positions[h]! - holder.rest[h]!;
              hy = holder.positions[h + 1]! - holder.rest[h + 1]!;
              hz = holder.positions[h + 2]! - holder.rest[h + 2]!;
            }
            p[o] = p[o]! + dx * way * s + hx * (1 - s);
            p[o + 1] = p[o + 1]! + dy * way * s + hy * (1 - s);
            p[o + 2] = p[o + 2]! + dz * way * s + hz * (1 - s);
          }
        });
      } else if (ready.touching) {
        // The largest way of a leading point that touches the piece.
        let bx = 0;
        let by = 0;
        let bz = 0;
        let best = 0;
        const t = ready.touching;
        for (let k = 0; k < t.length; k += 2) {
          const leader = leaders[t[k]!]!;
          const o = t[k + 1]!;
          const x = leader.positions[o]! - leader.rest[o]!;
          const y = leader.positions[o + 1]! - leader.rest[o + 1]!;
          const z = leader.positions[o + 2]! - leader.rest[o + 2]!;
          const d = x * x + y * y + z * z;
          if (d > best) {
            best = d;
            bx = x;
            by = y;
            bz = z;
          }
        }
        if (best === 0) continue;
        for (const part of ready.moved) {
          const p = part.positions;
          for (let o = 0; o < p.length; o += 3) {
            p[o] = p[o]! + bx;
            p[o + 1] = p[o + 1]! + by;
            p[o + 2] = p[o + 2]! + bz;
          }
        }
      } else {
        ready.moved.forEach((part, n) => {
          const from = ready.from[n]!;
          const weight = ready.weight[n]!;
          const share = ready.share[n];
          const p = part.positions;
          for (let i = 0, o = 0; o < p.length; i++, o += 3) {
            const s = share ? share[i]! : 1;
            if (s === 0) continue;
            let x = 0;
            let y = 0;
            let z = 0;
            for (let k = i * FOLLOWED, end = k + FOLLOWED; k < end; k++) {
              const set = from[k * 2]!;
              if (set < 0) break;
              const leader = leaders[set]!;
              const h = from[k * 2 + 1]!;
              const w = weight[k]!;
              x += w * (leader.positions[h]! - leader.rest[h]!);
              y += w * (leader.positions[h + 1]! - leader.rest[h + 1]!);
              z += w * (leader.positions[h + 2]! - leader.rest[h + 2]!);
            }
            p[o] = p[o]! + x * s;
            p[o + 1] = p[o + 1]! + y * s;
            p[o + 2] = p[o + 2]! + z * s;
          }
        });
      }
    }
    // A part that changed its shape is lit by its new shape.
    for (const part of this.shaped) {
      if (!part.normals || !part.triangles) continue;
      let weld = this.welds.get(part);
      if (!weld) this.welds.set(part, (weld = weldOf(part.rest, part.restNormals)));
      let turned = this.turned.get(part);
      if (turned === undefined) this.turned.set(part, (turned = turnedOf(part.rest, part.triangles, weld, part.restNormals)));
      normalsOf(part.positions, part.triangles, weld, part.normals, part.restNormals);
      if (turned) for (let i = 0; i < turned.length; i++) if (turned[i]) for (let k = 0; k < 3; k++) part.normals[i * 3 + k] = -part.normals[i * 3 + k]!;
    }
  }

  /** How far the point of each moved part that has gone farthest lies from its place at rest, in millimetres, by the part's name. */
  farthest(): Record<string, number> {
    if (this.far) return this.far;
    const moved = new Set(this.ready.flatMap((ready) => ready.moved));
    const out: Record<string, number> = {};
    for (const [name, part] of this.all) {
      if (!moved.has(part)) continue;
      let most = 0;
      for (let o = 0; o < part.rest.length; o += 3) {
        const d = Math.hypot(part.positions[o]! - part.rest[o]!, part.positions[o + 1]! - part.rest[o + 1]!, part.positions[o + 2]! - part.rest[o + 2]!);
        if (d > most) most = d;
      }
      out[name] = Math.round(most * 100000) / 100;
    }
    this.far = out;
    return out;
  }
}

const ORIGIN: readonly [number, number, number] = [0, 0, 0];

/** The mean of some of a part's points: `places` are where their first numbers stand. */
function meanOf(points: Float32Array, places: Int32Array): [number, number, number] {
  let x = 0;
  let y = 0;
  let z = 0;
  for (let k = 0; k < places.length; k++) {
    const o = places[k]!;
    x += points[o]!;
    y += points[o + 1]!;
    z += points[o + 2]!;
  }
  const count = places.length || 1;
  return [x / count, y / count, z / count];
}

/**
 * Turns a point about the line through `pivot` that runs along the direction (ax, ay, az) of length one, by `angle`
 * in radians: with the thumb of the right hand along the direction, the fingers show the turn. Written into `out`.
 */
export function turnAbout(pivot: readonly [number, number, number], ax: number, ay: number, az: number, angle: number, x: number, y: number, z: number, out: [number, number, number]): void {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const t = 1 - c;
  const dx = x - pivot[0];
  const dy = y - pivot[1];
  const dz = z - pivot[2];
  out[0] = pivot[0] + (t * ax * ax + c) * dx + (t * ax * ay - s * az) * dy + (t * ax * az + s * ay) * dz;
  out[1] = pivot[1] + (t * ax * ay + s * az) * dx + (t * ay * ay + c) * dy + (t * ay * az - s * ax) * dz;
  out[2] = pivot[2] + (t * ax * az - s * ay) * dx + (t * ay * az + s * ax) * dy + (t * az * az + c) * dz;
}

/**
 * The middle of a part: of a closed surface, the middle of what it encloses, reckoned from its triangles, whichever
 * way they look; of points alone, or of a surface that encloses nothing, their mean. An open surface is reckoned as
 * if a fan of triangles from the mean of its points closed it, which sets its middle a little away from the opening:
 * the model's four blood spaces of the heart are closed.
 */
export function middleOf(points: Float32Array, triangles?: ArrayLike<number> | null): [number, number, number] {
  const count = points.length / 3;
  let mx = 0;
  let my = 0;
  let mz = 0;
  for (let o = 0; o < points.length; o += 3) {
    mx += points[o]!;
    my += points[o + 1]!;
    mz += points[o + 2]!;
  }
  if (count > 0) {
    mx /= count;
    my /= count;
    mz /= count;
  }
  if (!triangles || triangles.length < 12) return [mx, my, mz];
  // Each triangle with the mean of the points makes a small pyramid; the middle is the pyramids' middles, each by its volume.
  let volume = 0;
  let cx = 0;
  let cy = 0;
  let cz = 0;
  let size = 0;
  for (let t = 0; t + 2 < triangles.length; t += 3) {
    const a = triangles[t]! * 3;
    const b = triangles[t + 1]! * 3;
    const c = triangles[t + 2]! * 3;
    const ax = points[a]! - mx;
    const ay = points[a + 1]! - my;
    const az = points[a + 2]! - mz;
    const bx = points[b]! - mx;
    const by = points[b + 1]! - my;
    const bz = points[b + 2]! - mz;
    const cx2 = points[c]! - mx;
    const cy2 = points[c + 1]! - my;
    const cz2 = points[c + 2]! - mz;
    const v = (ax * (by * cz2 - bz * cy2) + ay * (bz * cx2 - bx * cz2) + az * (bx * cy2 - by * cx2)) / 6;
    volume += v;
    size += Math.abs(v);
    cx += (v * (ax + bx + cx2)) / 4;
    cy += (v * (ay + by + cy2)) / 4;
    cz += (v * (az + bz + cz2)) / 4;
  }
  // A sheet, or a surface with as much turned one way as the other, encloses nothing to speak of.
  if (size === 0 || Math.abs(volume) < size * 0.5) return [mx, my, mz];
  return [mx + cx / volume, my + cy / volume, mz + cz / volume];
}

/**
 * For each point, the first point that lies at the same place and looks the same way: a file may hold one place
 * several times, where a surface has a seam, and the light must not show the seam after the surface has changed
 * its shape. Points at one place whose normals at rest look more than 60 degrees apart are left apart:
 * the two faces of a thin sheet lie back to back, and a sharp edge stays sharp.
 */
export function weldOf(rest: Float32Array, restNormals?: Float32Array | null): Int32Array {
  const first = new Map<string, number[]>();
  const weld = new Int32Array(rest.length / 3);
  for (let i = 0; i < weld.length; i++) {
    const key = `${Math.round(rest[i * 3]! * 1e5)},${Math.round(rest[i * 3 + 1]! * 1e5)},${Math.round(rest[i * 3 + 2]! * 1e5)}`;
    let known = first.get(key);
    if (!known) first.set(key, (known = []));
    const same = known.find((k) => !restNormals || restNormals[k * 3]! * restNormals[i * 3]! + restNormals[k * 3 + 1]! * restNormals[i * 3 + 1]! + restNormals[k * 3 + 2]! * restNormals[i * 3 + 2]! > SAME_WAY);
    if (same === undefined) known.push(i);
    weld[i] = same ?? i;
  }
  return weld;
}

/**
 * The points whose normal in the file looks to the other side than their triangles do, by the order of the
 * triangles' corners: a file may hold a face so. Their light keeps the side the file gave it. Null: none.
 */
export function turnedOf(rest: Float32Array, triangles: ArrayLike<number>, weld: Int32Array, restNormals?: Float32Array | null): Uint8Array | null {
  if (!restNormals) return null;
  const made = new Float32Array(rest.length);
  normalsOf(rest, triangles, weld, made, restNormals);
  const turned = new Uint8Array(rest.length / 3);
  let any = false;
  for (let i = 0; i < turned.length; i++) {
    if (made[i * 3]! * restNormals[i * 3]! + made[i * 3 + 1]! * restNormals[i * 3 + 1]! + made[i * 3 + 2]! * restNormals[i * 3 + 2]! >= 0) continue;
    turned[i] = 1;
    any = true;
  }
  return any ? turned : null;
}

/**
 * The normals of a surface from its points and triangles, each point's the sum of its triangles' by their size;
 * written into `out`. A point whose triangles give no direction, or that stands in none, keeps `otherwise`'s.
 */
export function normalsOf(positions: Float32Array, triangles: ArrayLike<number>, weld: Int32Array, out: Float32Array, otherwise?: Float32Array | null): void {
  out.fill(0);
  for (let t = 0; t + 2 < triangles.length; t += 3) {
    const a = triangles[t]! * 3;
    const b = triangles[t + 1]! * 3;
    const c = triangles[t + 2]! * 3;
    const ux = positions[b]! - positions[a]!;
    const uy = positions[b + 1]! - positions[a + 1]!;
    const uz = positions[b + 2]! - positions[a + 2]!;
    const vx = positions[c]! - positions[a]!;
    const vy = positions[c + 1]! - positions[a + 1]!;
    const vz = positions[c + 2]! - positions[a + 2]!;
    const nx = uy * vz - uz * vy;
    const ny = uz * vx - ux * vz;
    const nz = ux * vy - uy * vx;
    for (const corner of [a, b, c]) {
      const o = weld[corner / 3]! * 3;
      out[o] = out[o]! + nx;
      out[o + 1] = out[o + 1]! + ny;
      out[o + 2] = out[o + 2]! + nz;
    }
  }
  for (let i = 0; i < weld.length; i++) {
    const o = weld[i]! * 3;
    if (weld[i] === i) {
      const length = Math.hypot(out[o]!, out[o + 1]!, out[o + 2]!);
      if (length === 0) {
        if (otherwise) for (let k = 0; k < 3; k++) out[o + k] = otherwise[o + k]!;
        continue;
      }
      out[o] = out[o]! / length;
      out[o + 1] = out[o + 1]! / length;
      out[o + 2] = out[o + 2]! / length;
    } else {
      // The first point at this place comes before: it is of length one already.
      out[i * 3] = out[o]!;
      out[i * 3 + 1] = out[o + 1]!;
      out[i * 3 + 2] = out[o + 2]!;
    }
  }
}
