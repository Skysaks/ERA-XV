/**
 * LEGENDS CUP: a finished fifteen against the national sides at their best, in the format of the first World Cup:
 * sixteen teams, four pools of four, quarter-finals, semi-finals, final. Fixed by its seed; the screen reveals it.
 */
import { teamsFor } from '../data/index';
import { drawStrength } from '../engine/draft';
import { Rng } from '../engine/rng';
import { RULESETS } from '../engine/rugby';
import { ENGINE_VERSION } from '../engine/version';
import { fifteenOf, margin, playMatch, type Fifteen, type Match } from './match';

export interface Tie { a: number; b: number; match: Match }
export interface Row { team: number; w: number; d: number; l: number; pf: number; pa: number; tf: number; bp: number; pts: number }
export interface Cup {
  seed: string;
  /** sides[0] is the player's fifteen */
  sides: Fifteen[];
  pools: { ties: Tie[]; table: Row[] }[];
  /** quarter-finals, semi-finals, final */
  rounds: Tie[][];
  /** stage reached by sides[0]: 0 pool, 1 quarter, 2 semi, 3 final lost, 4 winner */
  reached: number;
  champion: number;
  scorers: { name: string; tries: number }[];
}
/** Two matches per matchday and pool: 0–1, 2–3 / 0–2, 3–1 / 3–0, 1–2 */
const FIXTURES = [[0, 1], [2, 3], [0, 2], [3, 1], [3, 0], [1, 2]] as const;

export function tableOf(teams: number[], ties: Tie[], sides: Fifteen[]): Row[] {
  const rs = RULESETS.intl;
  return teams.map((team): Row => {
    const r: Row = { team, w: 0, d: 0, l: 0, pf: 0, pa: 0, tf: 0, bp: 0, pts: 0 };
    for (const { a, b, match } of ties) {
      if (a !== team && b !== team) continue;
      const [me, them] = a === team ? [match.res.home, match.res.away] : [match.res.away, match.res.home];
      const won = me.pts > them.pts, drew = me.pts === them.pts;
      r.pf += me.pts; r.pa += them.pts; r.tf += me.tries;
      if (won) r.w++; else if (drew) r.d++; else r.l++;
      if (rs.tryBonus(me.tries, them.tries, won)) r.bp++;
      if (!won && !drew && rs.losingBonus(them.pts - me.pts)) r.bp++;
    }
    r.pts = r.w * rs.win + r.d * rs.draw + r.bp;
    return r;
  }).sort((p, q) => q.pts - p.pts || q.pf - q.pa - (p.pf - p.pa) || q.tf - p.tf || margin(sides[q.team].side) - margin(sides[p.team].side));
}

export function playCup(seed: string, me: Fifteen): Cup {
  const rng = new Rng(`cup:${seed}`);
  // one era per nation, the great ones likelier; then fifteen entries, leaning to the strong
  const byNation = new Map<string, string[]>();
  for (const t of teamsFor(ENGINE_VERSION)) if (t.kind === 'nation') byNation.set(t.country, [...(byNation.get(t.country) ?? []), t.id]);
  const S = new Map(teamsFor(ENGINE_VERSION).map((t) => [t.id, drawStrength(t)]));
  const lean = (ids: string[], k: number) => ids.map((id) => ({ id, key: -Math.log(1 - rng.next()) / Math.exp(k * (S.get(id)! - 87)) })).sort((a, b) => a.key - b.key).map((x) => x.id);
  const entrants = [...byNation.keys()].sort().map((n) => lean(byNation.get(n)!, 0.45)[0]);
  const sides = [{ ...me }, ...lean(entrants, 0.3).slice(0, 15).map(fifteenOf)];

  const power = sides.map((s) => margin(s.side));
  const order = sides.map((_, i) => i).sort((a, b) => power[b] - power[a] || a - b);
  const pots = [0, 1, 2, 3].map((k) => rng.shuffle(order.slice(k * 4, k * 4 + 4)));
  const tries = new Map<string, number>();
  let n = 0;
  const play = (a: number, b: number, knockout: boolean): Tie => {
    const match = playMatch(sides[a], sides[b], `cup:${seed}:${n++}`, knockout);
    if (a === 0 || b === 0) for (const x of match.tries) if ((x.side === 0 ? a : b) === 0) tries.set(x.scorer, (tries.get(x.scorer) ?? 0) + 1);
    return { a, b, match };
  };
  const pools = [0, 1, 2, 3].map((g) => {
    const t = pots.map((p) => p[g]);
    const ties = FIXTURES.map(([x, y]) => play(t[x], t[y], false));
    return { ties, table: tableOf(t, ties, sides) };
  });
  const at = (g: number, place: number) => pools[g].table[place].team;
  // A1–B2, C1–D2 on one half; B1–A2, D1–C2 on the other: pool rivals can only meet again in the final
  let alive = [at(0, 0), at(1, 1), at(2, 0), at(3, 1), at(1, 0), at(0, 1), at(3, 0), at(2, 1)];
  const rounds: Tie[][] = [];
  while (alive.length > 1) {
    const ties: Tie[] = [];
    for (let i = 0; i < alive.length; i += 2) ties.push(play(alive[i], alive[i + 1], true));
    rounds.push(ties);
    alive = ties.map((x) => (x.match.winner === 0 ? x.a : x.b));
  }
  let reached = 0;
  rounds.forEach((ties, i) => { if (ties.some((x) => x.a === 0 || x.b === 0)) reached = i + 1; });
  if (alive[0] === 0) reached = 4;
  const scorers = [...tries].map(([name, k]) => ({ name, tries: k })).sort((a, b) => b.tries - a.tries || a.name.localeCompare(b.name));
  return { seed, sides, pools, rounds, reached, champion: alive[0], scorers };
}
