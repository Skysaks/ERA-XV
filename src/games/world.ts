/**
 * THIRD HALF: the dataset seen as a web of people and dressing rooms. The draft only needs player versions;
 * the extra games need persons: who shared a side with whom, and when. Pure, no React.
 */
import { TEAMS, TEAM_BY_ID, VERSIONS, type PlayerEra, type TeamEra } from '../data/index';
import { POS_UNIT, type Pos } from '../engine/rugby';

export interface Person {
  id: string;
  name: string;
  /** oldest first */
  versions: PlayerEra[];
  peak: number;
  pos: Pos;
  /** the nation he played for in a national side, else the nationality recorded with his clubs */
  nat: string;
}

let people: Map<string, Person> | null = null;
function build(): Map<string, Person> {
  if (people) return people;
  people = new Map();
  for (const [id, raw] of VERSIONS) {
    const versions = raw.slice().sort((a, b) => TEAM_BY_ID.get(a.teamEra)!.mid - TEAM_BY_ID.get(b.teamEra)!.mid || a.key.localeCompare(b.key));
    const best = versions.reduce((a, b) => (b.rating > a.rating ? b : a));
    const capped = versions.filter((v) => { const t = TEAM_BY_ID.get(v.teamEra)!; return t.kind === 'nation' && t.country !== 'LIO'; });
    people.set(id, { id, name: best.name, versions, peak: best.rating, pos: best.pos[0], nat: (capped[capped.length - 1] ?? versions[0]).nat });
  }
  return people;
}

export const allPersons = (): Person[] => [...build().values()];
export const hasPerson = (id: string): boolean => build().has(id);
export function getPerson(id: string): Person {
  const p = build().get(id);
  if (!p) throw new Error(`Unknown person ${id}`);
  return p;
}
export const sidesOf = (p: Person): TeamEra[] => p.versions.map((v) => TEAM_BY_ID.get(v.teamEra)!);
export const squadOf = (teamId: string): string[] => TEAM_BY_ID.get(teamId)!.players.map((p) => p.person);
export const unitOf = (p: Person) => POS_UNIT[p.pos];
export const spanOf = (p: Person): [number, number] => {
  const ts = sidesOf(p);
  return [Math.min(...ts.map((t) => t.years[0])), Math.max(...ts.map((t) => t.years[1]))];
};

/** Accent- and case-insensitive text for search. */
export const fold = (s: string): string =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ø/gi, 'o').replace(/ł/gi, 'l').replace(/æ/gi, 'ae').replace(/ß/g, 'ss').replace(/[’]/g, "'").toLowerCase();

/** Names starting with the query first, then word starts, then anywhere; the famous first. */
export function rankBy<T>(items: readonly T[], query: string, text: (x: T) => string, weight: (x: T) => number, limit: number): T[] {
  const q = fold(query).trim();
  if (!q) return [];
  const hits: { x: T; s: number; w: number }[] = [];
  for (const x of items) {
    const s = fold(text(x));
    const at = s.indexOf(q);
    if (at < 0) continue;
    hits.push({ x, s: at === 0 ? 0 : /[\s\-'.]/.test(s[at - 1]) ? 1 : 2, w: weight(x) });
  }
  return hits.sort((a, b) => a.s - b.s || b.w - a.w).slice(0, limit).map((h) => h.x);
}
export const searchPersons = (query: string, limit = 8): Person[] => rankBy(allPersons(), query, (p) => p.name, (p) => p.peak, limit);
export const ALL_SIDES = TEAMS;
