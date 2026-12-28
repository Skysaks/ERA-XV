/**
 * YOUR DOUBLE: a rival that learned to draft by watching you.
 *
 * Every finished game on this device replays from its own link, so each past offer is known again with the choice made.
 * A small preference model (conditional logit: which of these options, given what they bring) is fitted to those choices,
 * right here: nothing leaves the device and no outside data is involved. The double then drafts a fresh draw the way you
 * would, and its game becomes an ordinary challenge.
 */
import { PLAYER_BY_KEY, versionCount } from '../data/index';
import { newDraft, pickOption, type DraftConfig, type DraftState } from '../engine/draft';
import { decodeChallenge, encodeChallenge } from '../engine/challenge';
import { MODES } from '../engine/modes';
import { ENGINE_VERSION } from '../engine/version';
import { byKey, sideFromProfile, simulateSeason } from '../engine/season';
import { teamProfile } from '../engine/team';

export const TRAITS = ['rating', 'fit', 'place', 'attack', 'power', 'fame'] as const;
export type Trait = (typeof TRAITS)[number];
/** One offer: what each option brings on every trait (centred on the offer), and the option taken. */
export interface Choice { x: number[][]; taken: number }
/** Before seeing anyone play: ratings, then a shirt in his own position, then cohesion. */
const PRIOR = [0.9, 0.5, 0.8, 0, 0, 0];
export const MIN_GAMES = 3;
export const MAX_GAMES = 24;

export function describeOffer(s: DraftState): number[][] {
  const { plan, engine } = s.cfg;
  const before = teamProfile(s.lineup, byKey, plan);
  const rows = s.offer!.options.map((k, i) => {
    const p = PLAYER_BY_KEY.get(k)!, a = p.attrs;
    const after = teamProfile(pickOption(s, i).lineup, byKey, plan);
    return [
      p.rating / 5,
      before.filled ? (after.fit - before.fit) / 10 : 0,
      -(after.oop.length - before.oop.length),
      ((a.strike + a.playmaking) / 2 - (a.defence + a.breakdown) / 2) / 25,
      a.carry / 20,
      Math.min(6, versionCount(p.person, engine)) / 2.5,
    ];
  });
  const mean = TRAITS.map((_, k) => rows.reduce((n, r) => n + r[k], 0) / rows.length);
  return rows.map((r) => r.map((v, k) => v - mean[k]));
}

const score = (w: readonly number[], x: readonly number[]) => x.reduce((a, v, k) => a + v * w[k], 0);
export function favourite(w: readonly number[], x: readonly number[][]): number {
  let best = 0;
  x.forEach((r, i) => { if (score(w, r) > score(w, x[best]) + 1e-9) best = i; });
  return best;
}

/** Fits the weights by plain gradient ascent, pulled gently towards the prior so that few games never make wild claims. */
export function learn(choices: readonly Choice[], pull = 4): number[] {
  const w = [...PRIOR], n = choices.length + pull;
  for (let step = 0; step < 260; step++) {
    const grad = w.map((v, k) => pull * (PRIOR[k] - v));
    for (const c of choices) {
      const e = c.x.map((r) => Math.exp(Math.min(30, score(w, r))));
      const total = e.reduce((a, b) => a + b, 0);
      for (let k = 0; k < w.length; k++) {
        let expected = 0;
        for (let i = 0; i < c.x.length; i++) expected += (e[i] / total) * c.x[i][k];
        grad[k] += c.x[c.taken][k] - expected;
      }
    }
    const rate = 1.2 / (1 + step / 120);
    for (let k = 0; k < w.length; k++) w[k] += (rate * grad[k]) / n;
  }
  return w;
}

/** The choices of one finished game, rebuilt from its link. Null when the link no longer replays. */
export function choicesOf(token: string): Choice[] | null {
  const d = decodeChallenge(token);
  if (!d.ok || MODES[d.t.cfg.mode].gauntlet) return null;
  const out: Choice[] = [];
  try {
    let s = newDraft(d.t.cfg);
    for (let r = 0; r < d.t.picks.length && s.offer; r++) {
      if (d.t.rerollRound === r) break; // what follows a re-roll is another draw
      const taken = s.offer.options.indexOf(d.t.picks[r]);
      if (taken < 0) break;
      out.push({ x: describeOffer(s), taken });
      s = pickOption(s, taken);
    }
  } catch { /* keep what was read */ }
  return out.length ? out : null;
}

export interface Double {
  weights: number[]; games: number; choices: number;
  /** share of your choices it calls right on games it was not shown, 0–100; null below four games */
  accuracy: number | null;
  /** the same for someone picking at random */
  chance: number;
}

export function meetDouble(games: readonly Choice[][]): Double | null {
  if (games.length < MIN_GAMES) return null;
  const all = games.flat();
  let accuracy: number | null = null;
  if (games.length >= 4) {
    const folds = Math.min(5, games.length);
    let right = 0;
    for (let f = 0; f < folds; f++) {
      const w = learn(games.filter((_, i) => i % folds !== f).flat());
      for (const c of games.filter((_, i) => i % folds === f).flat()) if (favourite(w, c.x) === c.taken) right++;
    }
    accuracy = Math.round((100 * right) / all.length);
  }
  return { weights: learn(all), games: games.length, choices: all.length, accuracy, chance: Math.round(all.reduce((a, c) => a + 100 / c.x.length, 0) / all.length) };
}

/** The double drafts this draw as you would, plays its season, and signs the challenge. */
export function doubleRun(weights: readonly number[], base: Omit<DraftConfig, 'engine'>, name: string): string {
  const cfg: DraftConfig = { ...base, engine: ENGINE_VERSION };
  let s = newDraft(cfg);
  while (s.offer) s = pickOption(s, favourite(weights, describeOffer(s)));
  const season = simulateSeason(sideFromProfile('them', name, teamProfile(s.lineup, byKey, cfg.plan)), cfg.seed, cfg.ruleset, '', cfg.engine);
  return encodeChallenge({ cfg, picks: s.picks, rerollRound: -1, lineup: s.lineup, points: season.points, wins: season.w, name, rematch: false });
}
