import { describe, expect, it } from 'vitest';
import { newDraft, pickOption, verifyToken, type DraftConfig } from '../src/engine/index';
import { choicesOf, describeOffer, doubleRun, meetDouble, type Choice } from '../src/games/double';
import { encodeChallenge } from '../src/engine/challenge';

/** A made-up player with a clear habit: always the most powerful carrier. */
const bruiser = (seed: number) => {
  const cfg: DraftConfig = { seed, mode: 'classic', plan: 'balanced', ruleset: 'intl', engine: 3 };
  let s = newDraft(cfg);
  while (s.offer) {
    const x = describeOffer(s);
    let best = 0;
    x.forEach((r, i) => { if (r[4] > x[best][4]) best = i; });
    s = pickOption(s, best);
  }
  return encodeChallenge({ cfg, picks: s.picks, rerollRound: -1, lineup: s.lineup, points: 0, wins: 0, name: '', rematch: false });
};

describe('your double', () => {
  it('needs three games, then learns the habit and says how often it is right', () => {
    const t0 = performance.now();
    const games = Array.from({ length: 8 }, (_, i) => choicesOf(bruiser(400 + i))!) as Choice[][];
    expect(meetDouble(games.slice(0, 2))).toBeNull();
    const d = meetDouble(games)!;
    expect(d.games).toBe(8);
    expect(d.weights[4]).toBeGreaterThan(1);
    expect(d.accuracy!).toBeGreaterThan(d.chance + 20);
    expect(performance.now() - t0).toBeLessThan(6000);
  });
  it('signs a game that verifies like any other challenge', () => {
    const v = verifyToken(doubleRun([0.9, 0.5, 0.8, 0, 0, 0], { seed: 77, mode: 'classic', plan: 'flair', ruleset: 'intl' }, 'Ton double'));
    expect(v.ok && v.game.t.name).toBe('Ton double');
  });
});
