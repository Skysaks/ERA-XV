/** MYSTERY CAREER: name the player from what each wrong guess gives away. */
import { Rng } from '../engine/rng';
import { allPersons, sidesOf, spanOf, unitOf, type Person } from './world';

export const MYSTERY_TRIES = 6;
let pool: Person[] | null = null;
const mysteryPool = () => (pool ??= allPersons().filter((p) => p.peak >= 89 && p.versions.length >= 3 && new Set(sidesOf(p).map((t) => t.team)).size >= 2).sort((a, b) => a.id.localeCompare(b.id)));
export const mysteryPlayer = (seed: string): Person => new Rng(`mystery:${seed}`).pick(mysteryPool());

/** Sides in the order they are given away: clubs, then the Lions, then his country. */
export function careerClues(p: Person): string[] {
  const rank = (t: { kind: string; country: string }) => (t.kind === 'club' ? 0 : t.country === 'LIO' ? 1 : 2);
  return sidesOf(p).sort((a, b) => rank(a) - rank(b) || b.players.length - a.players.length || a.id.localeCompare(b.id)).map((t) => t.id);
}

export interface Verdict {
  id: string;
  country: 'yes' | 'no';
  position: 'yes' | 'near' | 'no';
  /** did they overlap in time? If not, the mystery player came before or after */
  period: 'yes' | 'before' | 'after';
  /** played together / wore the same shirt / never */
  team: 'yes' | 'near' | 'no';
  /** the mystery player's best rating against the guess */
  rating: 'equal' | 'higher' | 'lower';
}
export function judge(guess: Person, target: Person): Verdict {
  const g = sidesOf(guess), t = sidesOf(target);
  const [g0, g1] = spanOf(guess), [t0, t1] = spanOf(target);
  const ids = new Set(t.map((x) => x.id)), teams = new Set(t.map((x) => x.team));
  return {
    id: guess.id,
    country: guess.nat === target.nat ? 'yes' : 'no',
    position: guess.pos === target.pos ? 'yes' : unitOf(guess) === unitOf(target) ? 'near' : 'no',
    period: t1 < g0 ? 'before' : t0 > g1 ? 'after' : 'yes',
    team: g.some((x) => ids.has(x.id)) ? 'yes' : g.some((x) => teams.has(x.team)) ? 'near' : 'no',
    rating: target.peak === guess.peak ? 'equal' : target.peak > guess.peak ? 'higher' : 'lower',
  };
}
