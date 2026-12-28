/** THE THREAD: link two players through the sides they shared. Fewest links wins. */
import { Rng } from '../engine/rng';
import { allPersons, getPerson, sidesOf, squadOf, type Person } from './world';

export interface ThreadPuzzle { from: string; to: string; /** fewest links possible (one link = one shared side) */ par: number }

/** Links needed from `from` to everyone reachable. */
export function distancesFrom(from: string): Map<string, number> {
  const dist = new Map([[from, 0]]);
  const seen = new Set<string>();
  let frontier = [from];
  while (frontier.length) {
    const next: string[] = [];
    for (const id of frontier) {
      const d = dist.get(id)! + 1;
      for (const v of getPerson(id).versions) {
        if (seen.has(v.teamEra)) continue;
        seen.add(v.teamEra);
        for (const mate of squadOf(v.teamEra)) if (!dist.has(mate)) { dist.set(mate, d); next.push(mate); }
      }
    }
    frontier = next;
  }
  return dist;
}

let stars: Person[] | null = null;
/** Well-known players with at least two sides: fair start and finish points. */
const starPool = () => (stars ??= allPersons().filter((p) => p.peak >= 90 && p.versions.length >= 2).sort((a, b) => a.id.localeCompare(b.id)));

export function threadPuzzle(seed: string): ThreadPuzzle {
  const rng = new Rng(`thread:${seed}`);
  for (;;) {
    const from = rng.pick(starPool());
    const dist = distancesFrom(from.id);
    const want = rng.next() < 0.6 ? 3 : 4;
    const targets = starPool().filter((p) => dist.get(p.id) === want);
    if (targets.length) return { from: from.id, to: rng.pick(targets).id, par: want };
  }
}

/** A side on a shortest path from `at` to `to` (the hint). */
export function threadHint(at: string, to: string): string | null {
  const dist = distancesFrom(to);
  const here = dist.get(at);
  if (!here) return null;
  for (const t of sidesOf(getPerson(at))) if (squadOf(t.id).some((m) => dist.get(m) === here - 1)) return t.id;
  return null;
}

/** One full shortest answer, for the end screen. */
export function threadAnswer(p: ThreadPuzzle): { person: string; via: string | null }[] {
  const dist = distancesFrom(p.to);
  const out: { person: string; via: string | null }[] = [{ person: p.from, via: null }];
  let at = p.from;
  while (at !== p.to) {
    const here = dist.get(at)!;
    let step: { person: string; via: string } | null = null;
    for (const t of sidesOf(getPerson(at))) for (const m of squadOf(t.id)) {
      if (dist.get(m) === here - 1 && (!step || getPerson(m).peak > getPerson(step.person).peak)) step = { person: m, via: t.id };
    }
    out.push(step!);
    at = step!.person;
  }
  return out;
}
