import { teamsFor } from '../data/index';
import { hashStr } from './rng';
import { PLANS, type PlanId, type RulesetId, SLOTS } from './rugby';
import { MODE_ORDER, type ModeId } from './modes';
import type { DraftConfig } from './draft';
import { ENGINE_VERSION, isReplayable } from './version';
import type { Lineup } from './team';

/** Stable numbering of every player version (sorted by key) — part of the data fingerprint. */
interface Catalogue { index: string[]; indexOf: Map<string, number>; version: number }
const CATALOGUES = new Map<number, Catalogue>();
/** The numbering an engine wrote its links with. Engine 1 must hash to 54052 for ever (tests/engine2.test.ts). */
function catalogue(engine: number): Catalogue {
  let c = CATALOGUES.get(engine);
  if (!c) {
    const ps = teamsFor(engine).flatMap((t) => t.players);
    const index = ps.map((p) => p.key).sort();
    c = { index, indexOf: new Map(index.map((k, i) => [k, i])), version: hashStr(index.join(',') + ps.map((p) => p.rating + p.pos.join('')).join('')) & 0xffff };
    CATALOGUES.set(engine, c);
  }
  return c;
}
export const dataVersionFor = (engine: number): number => catalogue(engine).version;
/** Written down so that start-up does not hash five thousand rows; tests/engine2.test.ts checks it against the data. */
export const DATA_VERSION = 21236;
const RULESETS: RulesetId[] = ['intl', 'top14'];

export interface ChallengeToken {
  cfg: DraftConfig;
  picks: string[];
  rerollRound: number;
  lineup: Lineup;
  points: number;
  wins: number;
  name: string;
  rematch: boolean;
}

function b64url(bytes: Uint8Array): string {
  let s = '';
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function unb64url(s: string): Uint8Array {
  const b = atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4));
  return Uint8Array.from(b, (c) => c.charCodeAt(0));
}

export function encodeChallenge(t: ChallengeToken): string {
  const enc = new TextEncoder();
  const param = enc.encode((t.cfg.param ?? '').slice(0, 20));
  const name = enc.encode(t.name.slice(0, 24)).slice(0, 40);
  const out: number[] = [];
  const cat = catalogue(t.cfg.engine);
  out.push(1, t.cfg.engine & 0xff, cat.version & 0xff, (cat.version >> 8) & 0xff);
  out.push(MODE_ORDER.indexOf(t.cfg.mode), PLANS.indexOf(t.cfg.plan), RULESETS.indexOf(t.cfg.ruleset), t.rematch ? 1 : 0);
  out.push((t.cfg.seed >>> 24) & 0xff, (t.cfg.seed >>> 16) & 0xff, (t.cfg.seed >>> 8) & 0xff, t.cfg.seed & 0xff);
  out.push(t.rerollRound < 0 ? 255 : t.rerollRound);
  out.push(param.length, ...param);
  for (const k of t.picks) { const i = cat.indexOf.get(k) ?? 0xffff; out.push((i >> 8) & 0xff, i & 0xff); }
  // shirt n → index of the pick wearing it (4 bits each)
  const slotIdx = SLOTS.map((s) => { const i = t.picks.indexOf(t.lineup[s.n] ?? ''); return i < 0 ? 15 : i; });
  for (let i = 0; i < 16; i += 2) out.push(((slotIdx[i] ?? 15) << 4) | (slotIdx[i + 1] ?? 15));
  out.push(Math.max(0, Math.min(255, t.points)), Math.max(0, Math.min(255, t.wins)));
  out.push(name.length, ...name);
  // checksum
  let c = 0;
  for (const b of out) c = (c * 31 + b) & 0xff;
  out.push(c);
  return b64url(Uint8Array.from(out));
}

/**
 * A name typed by another player (challenge link, live room) is shown on this screen: drop control,
 * zero-width and bidirectional-override characters (which can disguise text) and cap the length.
 */
export const cleanDisplayName = (s: string): string =>
  s.replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g, '').trim().slice(0, 24);

export type DecodeError = 'malformed' | 'outdated' | 'invalid';
export function decodeChallenge(token: string): { ok: true; t: ChallengeToken } | { ok: false; error: DecodeError } {
  let b: Uint8Array;
  try { b = unb64url(token); } catch { return { ok: false, error: 'malformed' }; }
  try {
    if (b.length < 40) return { ok: false, error: 'malformed' };
    let c = 0;
    for (let i = 0; i < b.length - 1; i++) c = (c * 31 + b[i]) & 0xff;
    if (c !== b[b.length - 1]) return { ok: false, error: 'malformed' };
    let i = 0;
    const ver = b[i++];
    if (ver !== 1) return { ok: false, error: 'outdated' };
    const engine = b[i++];
    const dv = b[i++] | (b[i++] << 8);
    if (!isReplayable(engine) || dv !== dataVersionFor(engine)) return { ok: false, error: 'outdated' };
    const { index } = catalogue(engine);
    const mode = MODE_ORDER[b[i++]] as ModeId | undefined;
    const plan = PLANS[b[i++]] as PlanId | undefined;
    const ruleset = RULESETS[b[i++]];
    const rematch = b[i++] === 1;
    if (!mode || !plan || !ruleset) return { ok: false, error: 'invalid' };
    const seed = ((b[i++] << 24) | (b[i++] << 16) | (b[i++] << 8) | b[i++]) >>> 0;
    const rr = b[i++];
    const pl = b[i++];
    const param = new TextDecoder().decode(b.slice(i, i + pl)); i += pl;
    const picks: string[] = [];
    for (let r = 0; r < 15; r++) { const idx = (b[i++] << 8) | b[i++]; const k = index[idx]; if (!k) return { ok: false, error: 'invalid' }; picks.push(k); }
    const slotIdx: number[] = [];
    for (let r = 0; r < 8; r++) { const v = b[i++]; slotIdx.push(v >> 4, v & 15); }
    const lineup: Lineup = new Array(16).fill(null);
    SLOTS.forEach((s, j) => { const pi = slotIdx[j]; lineup[s.n] = pi < 15 ? picks[pi] : null; });
    const points = b[i++], wins = b[i++];
    const nl = b[i++];
    const name = cleanDisplayName(new TextDecoder().decode(b.slice(i, i + nl)));
    return { ok: true, t: { cfg: { seed, mode, plan, ruleset, param: param || undefined, engine }, picks, rerollRound: rr === 255 ? -1 : rr, lineup, points, wins, name, rematch } };
  } catch { return { ok: false, error: 'malformed' }; }
}

export const TOKEN_RE = /^[A-Za-z0-9_-]{40,600}$/;
export const ROOM_RE = /^r-([a-z2-9]{5})$/;
