import { parseTeams, type PlayerEra, type RawTeam, type TeamEra, type Bucket } from './schema';
import { REVISIONS, REVISION_SINCE } from './revisions';
import south from './teams/south';
import north from './teams/north';
import world from './teams/world';
import clubsFr from './teams/clubs-fr';
import clubsEn from './teams/clubs-en';
import clubsSouth from './teams/clubs-south';
import v3Nations from './teams/v3-nations';
import v3Clubs from './teams/v3-clubs';
import v4 from './teams/v4';

export * from './schema';

const REVISED = `-r${REVISION_SINCE}`;
/** The id a side was first published under: captains, legends and saved games are keyed by it. */
export const rootId = (id: string): string => (id.endsWith(REVISED) ? id.slice(0, -REVISED.length) : id);
/** Today's version of a side, from any of its ids. */
export const currentId = (id: string): string => (REVISIONS[rootId(id)] === undefined ? id : rootId(id) + REVISED);
/** The same for a player version ("side:person"). */
export const currentKey = (key: string): string => { const at = key.indexOf(':'); return currentId(key.slice(0, at)) + key.slice(at); };

function revised(raw: RawTeam): RawTeam {
  const letters = REVISIONS[raw.meta.id];
  if (letters === undefined) return raw;
  let i = 0;
  const body = raw.body.split('\n').map((line) => {
    if (!line.trim() || line.trim().startsWith('#')) return line;
    const parts = line.split('|');
    parts[2] = ` ${Number(parts[2]) + letters.charCodeAt(i++) - 109} `;
    return parts.join('|');
  }).join('\n');
  if (i !== letters.length) throw new Error(`Revision of ${raw.meta.id} does not match its squad`);
  return { meta: { ...raw.meta, id: raw.meta.id + REVISED, since: REVISION_SINCE }, body };
}

const RAWS: RawTeam[] = [...south, ...north, ...world, ...clubsFr, ...clubsEn, ...clubsSouth, ...v3Nations, ...v3Clubs, ...v4];
/** The sides as they stand today. */
export const TEAMS: TeamEra[] = parseTeams(RAWS.map(revised));

/** Superseded versions: only an old link, saved game or replay needs them, so they are read on first request. */
let old: Map<string, TeamEra> | undefined;
function superseded(): Map<string, TeamEra> {
  if (old) return old;
  const teams = parseTeams(RAWS.filter((r) => REVISIONS[r.meta.id] !== undefined).map((r) => ({ ...r, meta: { ...r.meta, until: REVISION_SINCE - 1 } })));
  old = new Map(teams.map((t) => [t.id, t]));
  for (const t of teams) {
    TEAM_BY_ID.set(t.id, t);
    for (const p of t.players) { p.short = VERSIONS.get(p.person)?.[0]?.short ?? p.short; PLAYER_BY_KEY.set(p.key, p); }
  }
  return old;
}
/** A map that knows today's rows, and fetches the superseded ones the first time an unknown id is asked for. */
class History<V> extends Map<string, V> {
  override get(id: string): V | undefined { return super.get(id) ?? (old ? undefined : (superseded(), super.get(id))); }
}

/** The sides an engine version draws from, with the ratings it knew. Older engines are frozen. */
const BY_ENGINE = new Map<number, TeamEra[]>();
export function teamsFor(engine: number): TeamEra[] {
  let ts = BY_ENGINE.get(engine);
  if (!ts) {
    const all = engine >= REVISION_SINCE ? TEAMS : TEAMS.map((t) => superseded().get(rootId(t.id)) ?? t);
    ts = all.filter((t) => (t.since ?? 1) <= engine);
    BY_ENGINE.set(engine, ts);
  }
  return ts;
}
export const TEAM_BY_ID: Map<string, TeamEra> = new History(TEAMS.map((t) => [t.id, t]));
export const ALL_PLAYERS: PlayerEra[] = TEAMS.flatMap((t) => t.players);
export const PLAYER_BY_KEY: Map<string, PlayerEra> = new History(ALL_PLAYERS.map((p) => [p.key, p]));

/** every version of a person across team-eras */
export const VERSIONS = new Map<string, PlayerEra[]>();
for (const p of ALL_PLAYERS) {
  if (!VERSIONS.has(p.person)) VERSIONS.set(p.person, []);
  VERSIONS.get(p.person)!.push(p);
}

const COUNT_BY_ENGINE = new Map<number, Map<string, number>>();
/** how many versions of a person an engine knows */
export function versionCount(person: string, engine: number): number {
  let m = COUNT_BY_ENGINE.get(engine);
  if (!m) {
    m = new Map();
    for (const t of teamsFor(engine)) for (const p of t.players) m.set(p.person, (m.get(p.person) ?? 0) + 1);
    COUNT_BY_ENGINE.set(engine, m);
  }
  return m.get(person) ?? 1;
}

export const teamOf = (p: PlayerEra) => TEAM_BY_ID.get(p.teamEra)!;
export const teamLabel = (t: TeamEra) => `${t.name} ${t.era}`;

/* ------------------------------------------------ structured facts (sourced) */

/** World Rugby (IRB) Player of the Year, 2001–2026 (not awarded in 2020). */
export const PLAYER_OF_THE_YEAR: Record<string, number[]> = {
  'keith-wood': [2001], 'fabien-galthie': [2002], 'jonny-wilkinson': [2003], 'schalk-burger': [2004],
  'dan-carter': [2005, 2012, 2015], 'richie-mccaw': [2006, 2009, 2010], 'bryan-habana': [2007], 'shane-williams': [2008],
  'thierry-dusautoir': [2011], 'kieran-read': [2013], 'brodie-retallick': [2014], 'beauden-barrett': [2016, 2017],
  'johnny-sexton': [2018], 'pieter-steph-du-toit': [2019, 2024], 'antoine-dupont': [2021], 'josh-van-der-flier': [2022],
  'ardie-savea': [2023], 'malcolm-marx': [2025], 'jordie-barrett': [2026],
};

/** Rugby World Cup finals (winner, runner-up, score). */
export const RWC_FINALS: { year: number; winner: string; runnerUp: string; score: string; aet?: boolean }[] = [
  { year: 1987, winner: 'NZL', runnerUp: 'FRA', score: '29–9' },
  { year: 1991, winner: 'AUS', runnerUp: 'ENG', score: '12–6' },
  { year: 1995, winner: 'RSA', runnerUp: 'NZL', score: '15–12', aet: true },
  { year: 1999, winner: 'AUS', runnerUp: 'FRA', score: '35–12' },
  { year: 2003, winner: 'ENG', runnerUp: 'AUS', score: '20–17', aet: true },
  { year: 2007, winner: 'RSA', runnerUp: 'ENG', score: '15–6' },
  { year: 2011, winner: 'NZL', runnerUp: 'FRA', score: '8–7' },
  { year: 2015, winner: 'NZL', runnerUp: 'AUS', score: '34–17' },
  { year: 2019, winner: 'RSA', runnerUp: 'ENG', score: '32–12' },
  { year: 2023, winner: 'RSA', runnerUp: 'NZL', score: '12–11' },
];

export type TitleKind = 'rwc' | 'gs' | 'euro' | 'super' | 'lions' | 'top14' | 'prem' | 'urc' | 'nc';
export function parseTitle(t: string): { kind: TitleKind; year: number } {
  const [k, y] = t.split(':');
  return { kind: k as TitleKind, year: Number(y) };
}
export const MAJOR_TITLES: TitleKind[] = ['rwc', 'euro', 'super'];
export const isChampionTeam = (t: TeamEra) => (t.titles ?? []).some((x) => MAJOR_TITLES.includes(parseTitle(x).kind));

/* ------------------------------------------------------------ groupings */

export const NATION_TEAMS = TEAMS.filter((t) => t.kind === 'nation');
export const CLUB_TEAMS = TEAMS.filter((t) => t.kind === 'club');
export const byBucket = (b: Bucket) => TEAMS.filter((t) => t.bucket === b);

/** clubs with at least three eras → One Club */
export const oneClubKeys = (teams: TeamEra[]): string[] => {
  const c = new Map<string, number>();
  for (const t of teams.filter((x) => x.kind === 'club')) c.set(t.team, (c.get(t.team) ?? 0) + 1);
  return [...c.entries()].filter(([, n]) => n >= 3).map(([k]) => k).sort();
};
export const ONE_CLUB_KEYS: string[] = oneClubKeys(TEAMS);

/** countries with enough history (national sides + clubs) → One Country */
export const ONE_COUNTRY_KEYS = ['FRA', 'NZL', 'ENG', 'IRL', 'RSA', 'AUS', 'WAL', 'SCO', 'ARG', 'FIJ'];
export const teamsOfCountry = (c: string, teams: TeamEra[] = TEAMS) => teams.filter((t) => t.country === c);
export const teamsOfClub = (k: string, teams: TeamEra[] = TEAMS) => teams.filter((t) => t.kind === 'club' && t.team === k);

export const NATION_NAMES: Record<string, string> = {
  NZL: 'New Zealand', RSA: 'South Africa', AUS: 'Australia', FRA: 'France', ENG: 'England', IRL: 'Ireland', WAL: 'Wales',
  SCO: 'Scotland', ITA: 'Italy', ARG: 'Argentina', FIJ: 'Fiji', SAM: 'Samoa', TON: 'Tonga', JPN: 'Japan', GEO: 'Georgia',
  CAN: 'Canada', USA: 'United States', ROU: 'Romania', LIO: 'British & Irish Lions', URU: 'Uruguay', POR: 'Portugal', NAM: 'Namibia', CHL: 'Chile',
};
