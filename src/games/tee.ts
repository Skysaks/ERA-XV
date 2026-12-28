/**
 * THE TEE: a goal-kicking game of nerve. Same spots and same wind for everyone each day. Two taps: line, then
 * length. The kicker's real goal-kicking rating slows the pointer and forgives small errors. Pure physics here.
 */
import { ALL_PLAYERS, type PlayerEra } from '../data/index';
import { Rng } from '../engine/rng';

export const KICKS = 6;
/** Half the distance between the posts, in metres (5.6 m apart). */
export const HALF_GOAL = 2.8;
export interface Spot {
  /** metres to the try line */
  out: number;
  /** metres from the middle of the posts, negative = left */
  side: number;
  /** wind across the pitch in metres per second, positive = to the right */
  wind: number;
}
/** Six spots, each a little harder than the last. */
export function spotsOf(seed: string): Spot[] {
  const rng = new Rng(`tee:${seed}`);
  return Array.from({ length: KICKS }, (_, i) => ({
    out: Math.round(16 + i * 5 + rng.next() * 5),
    side: Math.round((rng.next() * 2 - 1) * (6 + i * 3.4)),
    wind: Math.round((rng.next() * 2 - 1) * (2 + i * 1.5) * 10) / 10,
  }));
}
export const distanceOf = (s: Spot) => Math.hypot(s.out, s.side);
/** Apparent half-width of the goal in degrees, seen from the ball: narrow out wide, narrow from far. */
export function windowOf(s: Spot): number {
  const a = Math.atan2(HALF_GOAL - s.side, s.out), b = Math.atan2(-HALF_GOAL - s.side, s.out);
  return ((a - b) * 90) / Math.PI;
}
/** Degrees the wind carries the ball over its flight. */
export const driftOf = (s: Spot) => s.wind * (0.18 + distanceOf(s) * 0.012);
/** Share of full power this kick needs. */
export const powerOf = (s: Spot) => Math.min(0.94, 0.38 + distanceOf(s) * 0.0105);

/** 0 (forgiving) … 1 (hard) from the goal-kicking rating. */
const ease = (gk: number) => Math.max(0, Math.min(1, (gk - 70) / 28));
/** Seconds for the pointer to cross its whole range once. */
export const sweepOf = (gk: number, i: number) => 1.15 + ease(gk) * 0.75 - i * 0.06;
export const FORGIVE = (gk: number) => ease(gk) * 0.9;

export interface Kick { aim: number; power: number }
export interface Outcome { good: boolean; miss: 'left' | 'right' | 'short' | null; post: boolean; /** degrees off the middle on arrival */ off: number }
/** aim in degrees off the middle of the posts, power 0…1 (needs powerOf, and too much also sprays the ball). */
export function strike(s: Spot, k: Kick, gk: number): Outcome {
  const need = powerOf(s);
  const spray = Math.max(0, k.power - need - 0.14) * 14 * Math.sign(k.aim || s.wind || 1);
  const off = k.aim + driftOf(s) + spray;
  const half = windowOf(s) + FORGIVE(gk);
  if (k.power < need - 0.02 - FORGIVE(gk) * 0.03) return { good: false, miss: 'short', post: false, off };
  const good = Math.abs(off) <= half;
  return { good, miss: good ? null : off < 0 ? 'left' : 'right', post: Math.abs(Math.abs(off) - half) < 0.25, off };
}

/** Points for a kick: three for the kick, plus its difficulty. */
export const worthOf = (s: Spot) => 3 + Math.round(distanceOf(s) / 10 + Math.abs(s.side) / 8 + Math.abs(s.wind) / 3);

/** The great boots of the dataset, best version of each man. */
export function teeLegends(limit = 24): PlayerEra[] {
  const best = new Map<string, PlayerEra>();
  for (const p of ALL_PLAYERS) if (p.kicker && (best.get(p.person)?.attrs.goalKick ?? 0) < p.attrs.goalKick) best.set(p.person, p);
  return [...best.values()].sort((a, b) => b.attrs.goalKick - a.attrs.goalKick || b.rating - a.rating || a.key.localeCompare(b.key)).slice(0, limit);
}
/** The day's kicker: the same man for everyone. */
export const teeKicker = (seed: string): PlayerEra => new Rng(`tee:${seed}:kicker`).pick(teeLegends(40));
