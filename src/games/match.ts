/** One match between two finished sides, told try by try. Deterministic from its key; the score is the engine's. */
import { TEAM_BY_ID } from '../data/index';
import { expectations, pConversion, pPenalty, simMatch, type MatchResult, type Side } from '../engine/match';
import { byKey, sideFromProfile, teamSide } from '../engine/season';
import { teamProfile, type Lineup, type TeamProfile } from '../engine/team';
import type { PlanId } from '../engine/rugby';
import { Rng } from '../engine/rng';

export interface Fifteen { id: string; side: Side; prof: TeamProfile; lineup: Lineup }
/** "me", or a team-era at its best. */
export const ME = 'me';
export const fifteenOf = (teamId: string): Fifteen => { const x = teamSide(TEAM_BY_ID.get(teamId)!); return { id: teamId, side: x.side, prof: x.prof, lineup: x.lineup }; };
export function myFifteen(lineup: Lineup, plan: PlanId): Fifteen {
  const prof = teamProfile(lineup, byKey, plan);
  return { id: ME, side: sideFromProfile(ME, ME, prof), prof, lineup };
}

export interface Try { side: 0 | 1; minute: number; scorer: string }
export interface Match { res: MatchResult; score: [number, number]; tries: Try[]; winner: 0 | 1 | null }

const TRY_W: Record<number, number> = { 1: 0.5, 2: 1.3, 3: 0.4, 4: 0.5, 5: 0.5, 6: 0.9, 7: 1.1, 8: 1.4, 9: 1.4, 10: 0.9, 11: 3.4, 12: 1.3, 13: 2.1, 14: 3.4, 15: 2 };
function scorer(f: Fifteen, rng: Rng): string {
  const w = f.prof.slots.map((s) => TRY_W[s.n] * Math.pow(Math.max(5, s.player.attrs.strike - 40) / 40, 1.5));
  let x = rng.next() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < w.length; i++) { x -= w[i]; if (x <= 0) return f.prof.slots[i].player.short; }
  return f.prof.slots[f.prof.slots.length - 1].player.short;
}

export function playMatch(a: Fifteen, b: Fifteen, key: string, knockout: boolean): Match {
  const res = simMatch(a.side, b.side, key, { neutral: true, knockout });
  const rng = new Rng(`${key}:story`);
  const tries: Try[] = [];
  ([[0, a, res.home.tries], [1, b, res.away.tries]] as const).forEach(([side, f, n]) => {
    for (let i = 0; i < n; i++) tries.push({ side, minute: 2 + rng.int(res.et ? 98 : 79), scorer: scorer(f, rng) });
  });
  tries.sort((p, q) => p.minute - q.minute);
  return { res, score: [res.home.pts, res.away.pts], tries, winner: res.w === 1 ? 0 : res.w === -1 ? 1 : null };
}

/** Chances over 80 minutes on neutral ground, measured by playing the match many times. */
export function chances(a: Fifteen, b: Fifteen, n = 600): { win: number; draw: number; loss: number } {
  let w = 0, d = 0;
  for (let i = 0; i < n; i++) {
    const r = simMatch(a.side, b.side, `chances:${i}`, { neutral: true });
    if (r.w === 1) w++; else if (r.w === 0) d++;
  }
  return { win: w / n, draw: d / n, loss: (n - w - d) / n };
}

const FLAT: Side = {
  id: 'ref', name: 'ref', boot: 85, kick10: 80, fit: 100, ovr: 85, plan: 'balanced',
  dims: { scrum: 84, lineout: 84, breakdown: 84, carry: 84, defence: 84, playmaking: 84, kicking: 84, strike: 84, pace: 84, aerial: 84 },
};
/** Expected margin, in points, against a solid reference side on neutral ground. One readable number for "how good". */
export function margin(s: Side): number {
  const e = expectations(s, FLAT, true, true);
  const pts = (x: typeof e.a, boot: number) => x.lt * (5 + 2 * pConversion(boot)) + x.lp * 3 * pPenalty(boot) + x.ld * 3;
  return pts(e.a, s.boot) - pts(e.b, FLAT.boot);
}
