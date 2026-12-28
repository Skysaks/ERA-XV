/**
 * PAR OF THE DRAW: the best fifteen that was findable among the offers this player actually saw, and how close the
 * drafted one came. A local search from a few starts: "at least this good", and the wording says so.
 */
import { PLAYER_BY_KEY, type PlayerEra } from '../data/index';
import type { DraftState } from '../engine/draft';
import type { PlanId } from '../engine/rugby';
import { Rng } from '../engine/rng';
import { byKey, expectedPoints, sideFromProfile } from '../engine/season';
import { place, teamProfile, type Lineup } from '../engine/team';
import { atOnce } from '../shell/slices';
import { margin } from './match';

export interface Par { best: number; yours: number; share: number; lineup: Lineup; /** rounds where the best differs */ changed: { round: number; picked: PlayerEra; better: PlayerEra }[] }

export const parOfDraw = (state: DraftState, mine: Lineup, plan: PlanId): Par => atOnce(parSteps(state, mine, plan));

/** The search itself, one round at a time (see shell/slices.ts). */
export function* parSteps(state: DraftState, mine: Lineup, plan: PlanId): Generator<undefined, Par> {
  const offers = state.history.map((o) => o.options.map((k) => PLAYER_BY_KEY.get(k)!));
  const own = state.picks.map((k, r) => Math.max(0, offers[r].findIndex((o) => o.key === k)));
  const sideOf = (l: Lineup) => sideFromProfile('you', 'you', teamProfile(l, byKey, plan));
  const value = (c: number[]) => {
    const ps = c.map((o, r) => offers[r][o]);
    if (new Set(ps.map((p) => p.person)).size < ps.length) return -1e9; // the same man twice
    return margin(sideOf(place(ps)));
  };
  const climb = function* (start: number[]) {
    const at = start.slice();
    let v = value(at);
    for (let moved = true; moved;) {
      moved = false;
      for (let r = 0; r < at.length; r++) {
        let keep = at[r];
        for (let o = 0; o < offers[r].length; o++) {
          if (o === keep) continue;
          at[r] = o;
          const nv = value(at);
          if (nv > v + 1e-9) { v = nv; keep = o; moved = true; }
        }
        at[r] = keep;
        yield;
      }
    }
    return { at, v };
  };
  const rng = new Rng(`par:${state.cfg.seed}`);
  let top = yield* climb(own);
  for (let k = 0; k < 4; k++) {
    const start = top.at.slice();
    for (let j = 0; j < 5; j++) { const r = rng.int(start.length); start[r] = rng.int(offers[r].length); }
    const next = yield* climb(start);
    if (next.v > top.v) top = next;
  }
  const pts = (l: Lineup) => expectedPoints(sideOf(l), state.cfg.seed, state.cfg.ruleset, 60, state.cfg.engine).mean;
  const lineup = place(top.at.map((c, r) => offers[r][c]));
  const yours = pts(mine);
  const best = Math.max(yours, pts(lineup));
  return {
    best, yours, share: Math.round((yours / Math.max(1, best)) * 100), lineup,
    changed: top.at.flatMap((c, r) => (c === own[r] ? [] : [{ round: r + 1, picked: offers[r][own[r]], better: offers[r][c] }])),
  };
}
