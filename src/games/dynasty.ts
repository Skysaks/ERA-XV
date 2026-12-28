/**
 * DYNASTY: one fifteen, six World Cup cycles. Found it on a great side of the amateur age, then rebuild it between
 * cycles: the squad ages (the tight five slower than the rest), the target rises, two missed targets end the reign.
 */
import { TEAM_BY_ID, teamsFor, type PlayerEra, type TeamEra } from '../data/index';
import { drawStrength } from '../engine/draft';
import { ATTRS, PLANS, POS_UNIT, type PlanId } from '../engine/rugby';
import { Rng } from '../engine/rng';
import { byKey, sideFromProfile, simulateSeason, teamSide } from '../engine/season';
import { place, teamProfile, type TeamProfile } from '../engine/team';
import { ENGINE_VERSION } from '../engine/version';
import { margin } from './match';

export interface Cycle { id: string; from: number; to: number }
/** Team-eras belong to the cycle holding their midpoint. */
export const CYCLES: readonly Cycle[] = [
  { id: 'c1', from: 1960, to: 1989 }, { id: 'c2', from: 1990, to: 1999 }, { id: 'c3', from: 2000, to: 2007 },
  { id: 'c4', from: 2008, to: 2014 }, { id: 'c5', from: 2015, to: 2020 }, { id: 'c6', from: 2021, to: 2026 },
];
export const SIGNINGS = 7;
/** League points to reach, cycle by cycle (out of 130). */
export const TARGETS = [72, 80, 83, 86, 88, 90] as const;
const AGE_TIGHT = [0, 2, 7, 14, 23, 32] as const;
const AGE_LOOSE = [0, 3, 10, 19, 29, 38] as const;

export interface Member { key: string; /** cycles spent in the side */ age: number }
export interface Season { points: number; target: number; met: boolean; w: number; d: number; l: number; position: number; champion: boolean }
export interface Dynasty {
  seed: string;
  founder: string;
  plan: PlanId;
  xv: Member[];
  cycle: number;
  /** signings already decided in this window (0…SIGNINGS) */
  window: number;
  seasons: Season[];
  over: 'sacked' | 'complete' | null;
}

export function ageCost(p: PlayerEra, age: number): number {
  const u = POS_UNIT[p.pos[0]];
  return (u === 'front' || u === 'lock' ? AGE_TIGHT : AGE_LOOSE)[Math.min(5, age)];
}
/** The player as he is now: same man, fewer points. His key carries his age so no rating cache mixes them up. */
export function memberPlayer(m: Member): PlayerEra {
  const p = byKey(m.key)!;
  const cost = ageCost(p, m.age);
  if (!cost) return p;
  const attrs = { ...p.attrs };
  for (const a of ATTRS) attrs[a] = Math.max(10, attrs[a] - cost);
  return { ...p, key: `${p.key}#${m.age}`, rating: Math.max(40, p.rating - cost), attrs };
}

export function profileOf(xv: Member[], plan: PlanId): TeamProfile {
  const ps = xv.map(memberPlayer);
  const m = new Map(ps.map((p) => [p.key, p]));
  return teamProfile(place(ps), (k) => m.get(k), plan);
}
const worth = (xv: Member[], plan: PlanId) => margin(sideFromProfile('you', 'you', profileOf(xv, plan)));
export const dynastyWorth = (d: Dynasty) => worth(d.xv, d.plan);
export const cycleOf = (t: TeamEra) => CYCLES.findIndex((c) => Math.floor(t.mid) >= c.from && Math.floor(t.mid) <= c.to);
const poolOf = (cycle: number) => teamsFor(ENGINE_VERSION).filter((t) => t.country !== 'LIO' && cycleOf(t) === cycle);

/** Three founding sides to choose from. */
export function founders(seed: string): string[] {
  const rng = new Rng(`dynasty:${seed}:founders`);
  const out: TeamEra[] = [];
  for (const t of rng.shuffle(poolOf(0).filter((x) => drawStrength(x) >= 84.5))) {
    if (out.length < 3 && !out.some((x) => x.team === t.team)) out.push(t);
  }
  return out.map((t) => t.id);
}

export const bestPlan = (xv: Member[], now: PlanId = 'balanced'): PlanId => PLANS.reduce((a, b) => (worth(xv, b) > worth(xv, a) + 1e-9 ? b : a), now);

export function found(seed: string, teamId: string): Dynasty {
  const { lineup } = teamSide(TEAM_BY_ID.get(teamId)!);
  const xv = lineup.filter(Boolean).map((key) => ({ key: key!, age: 0 }));
  return { seed, founder: teamId, plan: bestPlan(xv), xv, cycle: 0, window: SIGNINGS, seasons: [], over: null };
}

const JOBS = [(u: string) => u === 'front' || u === 'lock', (u: string) => u === 'back3row', (u: string) => u === 'half', (u: string) => u === 'centre' || u === 'back3'];
/** Four players on offer from one side of the cycle: a tight forward, a back-rower, a half-back, a three-quarter. */
export function windowOffer(d: Dynasty): { team: string; options: string[] } {
  const rng = new Rng(`dynasty:${d.seed}:window:${d.cycle}`);
  const order = poolOf(d.cycle)
    .map((t) => ({ t, k: -Math.log(1 - rng.next()) / Math.exp(0.35 * (drawStrength(t) - 87)) }))
    .sort((a, b) => a.k - b.k || a.t.id.localeCompare(b.t.id));
  const team = order[d.window % order.length].t;
  const here = new Set(d.xv.map((m) => m.key.split(':')[1]));
  const pick = new Rng(`dynasty:${d.seed}:offer:${d.cycle}:${d.window}`);
  const squad = team.players.filter((p) => !here.has(p.person));
  const options: PlayerEra[] = [];
  for (const job of JOBS) {
    const list = squad.filter((p) => job(POS_UNIT[p.pos[0]]) && !options.includes(p)).map((p) => ({ p, k: -Math.log(1 - pick.next()) / Math.pow(Math.max(1, p.rating - 76), 1.6) })).sort((a, b) => a.k - b.k);
    if (list.length) options.push(list[0].p);
  }
  return { team: team.id, options: options.sort((a, b) => b.rating - a.rating || a.key.localeCompare(b.key)).map((p) => p.key) };
}

export interface Move { out: Member; xv: Member[]; /** change of expected margin, in points a match */ gain: number }
/** The best way to fit one signing in: every possible departure is tried. */
export function bestMove(d: Dynasty, key: string): Move {
  const before = dynastyWorth(d);
  let best: Move | null = null;
  for (let i = 0; i < d.xv.length; i++) {
    const xv = d.xv.map((m, k) => (k === i ? { key, age: 0 } : m));
    const gain = worth(xv, d.plan) - before;
    if (!best || gain > best.gain) best = { out: d.xv[i], xv, gain };
  }
  return best!;
}

/** Sign (option index) or pass (null). */
export function decide(d: Dynasty, option: number | null): Dynasty {
  if (d.over || d.window >= SIGNINGS) return d;
  if (option === null) return { ...d, window: d.window + 1 };
  return { ...d, xv: bestMove(d, windowOffer(d).options[option]).xv, window: d.window + 1 };
}
export const setPlan = (d: Dynasty, plan: PlanId): Dynasty => ({ ...d, plan });

export function playCycle(d: Dynasty): Dynasty {
  if (d.over || d.window < SIGNINGS || d.seasons.length > d.cycle) return d;
  const s = simulateSeason(sideFromProfile('you', 'ERA XV', profileOf(d.xv, d.plan)), new Rng(`dynasty:${d.seed}:season:${d.cycle}`).int(2 ** 31), 'intl');
  const target = TARGETS[d.cycle];
  const seasons = [...d.seasons, { points: s.points, target, met: s.points >= target, w: s.w, d: s.d, l: s.l, position: s.position, champion: s.finish === 'champion' }];
  const misses = seasons.filter((x) => !x.met).length;
  return { ...d, seasons, over: misses >= 2 ? 'sacked' : seasons.length === CYCLES.length ? 'complete' : null };
}
/** Next cycle: everyone is older and the window opens. */
export function nextCycle(d: Dynasty): Dynasty {
  if (d.over || d.seasons.length <= d.cycle) return d;
  return { ...d, xv: d.xv.map((m) => ({ key: m.key, age: m.age + 1 })), cycle: d.cycle + 1, window: 0 };
}
export const dynastyTotal = (d: Dynasty) => d.seasons.reduce((a, s) => a + s.points, 0);
/** A stored reign can only be resumed if every player in it still exists. */
export const dynastyValid = (d: Dynasty | null): d is Dynasty =>
  !!d && Array.isArray(d.xv) && d.xv.length === 15 && d.xv.every((m) => !!byKey(m.key)) && !!TEAM_BY_ID.get(d.founder) && !!CYCLES[d.cycle] && PLANS.includes(d.plan);
