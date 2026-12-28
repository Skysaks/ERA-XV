/** Engine 2 (3.0): twice the sides, and every link made before it still plays exactly as it did. */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { PLAYER_BY_KEY, TEAMS, currentKey, rootId, teamsFor, versionCount } from '../src/data/index';
import {
  DATA_VERSION, ENGINE_VERSION, MODES, ROUNDS, THEMES, byKey, canReroll, canStayInPosition, dataVersionFor, decodeChallenge, drawId, drawStrength, encodeChallenge, hashStr, leagueFor, newDraft,
  pickOption, poolFor, reroll, runGauntlet, sequence, sideFromProfile, simulateSeason, teamProfile, themeTeams, verifyToken, type DraftConfig, type ModeId, type ThemeId,
} from '../src/engine/index';

const gold = (engine: number) => readFileSync(new URL(`./fixtures/engine${engine}.txt`, import.meta.url), 'utf8').trim().split('\n').map((l) => l.split('|'));

describe('older engines stay playable', () => {
  it('keep their data fingerprints for ever', () => {
    expect(dataVersionFor(1)).toBe(54052);
    expect(dataVersionFor(2)).toBe(18846);
    expect(DATA_VERSION).toBe(dataVersionFor(ENGINE_VERSION));
    expect(teamsFor(2).length).toBe(186);
    expect(teamsFor(1).length).toBe(90);
    expect(DATA_VERSION).not.toBe(54052);
  });
  it.each([[1, '2.1'], [2, '3.0'], [3, '4.0']])('engine %i replays 126 drafts recorded on version %s: same offers, same score, same link', (engine) => {
    const GOLD = gold(engine);
    expect(GOLD.length).toBe(126);
    GOLD.forEach(([mode, param, offers, pts, fit, token], n) => {
      const i = n % 6, m = Math.floor(n / 6);
      const cfg: DraftConfig = { seed: hashStr(`gold:${m}:${i}`) >>> 0, mode: mode as ModeId, param: param || undefined, plan: (['balanced', 'flair', 'pack'] as const)[i % 3], ruleset: i % 2 ? 'top14' : 'intl', engine };
      let s = newDraft(cfg);
      const seen: string[] = [];
      while (s.offer) {
        if (s.round === 3 && i % 2 && canReroll(s)) s = reroll(s);
        seen.push(s.offer!.team, ...s.offer!.options);
        s = pickOption(s, (i + s.round) % s.offer!.options.length);
      }
      const prof = teamProfile(s.lineup, byKey, cfg.plan);
      const side = sideFromProfile('you', 'x', prof);
      const points = MODES[cfg.mode].gauntlet ? runGauntlet(side, cfg.seed, '', engine).beaten : simulateSeason(side, cfg.seed, cfg.ruleset, '', engine).points;
      expect([hashStr(seen.join(',')), points, prof.fit].join('|'), `${mode} ${param} ${i}`).toBe([offers, pts, fit].join('|'));
      expect(encodeChallenge({ cfg, picks: s.picks, rerollRound: s.rerollRound, lineup: s.lineup, points, wins: 3, name: 'Gold', rematch: false })).toBe(token);
      expect(verifyToken(token).ok, `${mode} ${param} ${i}`).toBe(true);
    });
  });
  it('a 2.1 draw and a 3.0 draw with the same seed are two different draws', () => {
    const d = { mode: 'daily' as const, seed: 7, ruleset: 'intl' as const };
    expect(drawId({ ...d, engine: 1 })).toBe(drawId(d));
    expect(drawId({ ...d, engine: 2 })).not.toBe(drawId(d));
  });
});

describe('current engine', () => {
  const cfg = (seed: number, mode: ModeId = 'classic'): DraftConfig => ({ seed, mode, plan: 'balanced', ruleset: 'intl', engine: ENGINE_VERSION });
  it('knows every side once, in its latest version', () => {
    expect(teamsFor(ENGINE_VERSION).length).toBe(TEAMS.length);
    expect(TEAMS.length).toBeGreaterThanOrEqual(202);
    expect(new Set(TEAMS.map((t) => rootId(t.id))).size).toBe(TEAMS.length);
    for (const t of teamsFor(2)) for (const p of t.players) expect(PLAYER_BY_KEY.has(currentKey(p.key)), p.key).toBe(true);
    expect(versionCount('antoine-dupont', 2)).toBeGreaterThan(versionCount('antoine-dupont', 1));
  });
  it('leans to strong sides without shutting anyone out', () => {
    const met = new Map<string, number>();
    for (let i = 0; i < 1500; i++) for (const id of sequence(cfg(9000 + i)).seq) met.set(id, (met.get(id) ?? 0) + 1);
    expect(met.size).toBe(TEAMS.length);
    const sorted = TEAMS.slice().sort((a, b) => drawStrength(b) - drawStrength(a));
    const mean = (ts: typeof TEAMS) => ts.reduce((a, t) => a + (met.get(t.id) ?? 0), 0) / ts.length;
    expect(mean(sorted.slice(0, 30))).toBeGreaterThan(mean(sorted.slice(-30)) * 1.5);
    expect(Math.min(...met.values())).toBeGreaterThan(14);
  });
  it('a careful drafter always finishes with everyone in position', () => {
    for (const mode of ['classic', 'nations', 'champions'] as ModeId[]) for (let seed = 0; seed < 150; seed++) {
      let s = newDraft(cfg(seed, mode));
      while (s.round < ROUNDS) {
        const i = s.offer!.options.findIndex((k) => canStayInPosition([...s.picks, k].map((x) => byKey(x)!)));
        expect(i, `${mode} ${seed} round ${s.round}`).toBeGreaterThanOrEqual(0);
        s = pickOption(s, i);
      }
    }
  });
  it('every theme and every league can be played', () => {
    for (const id of Object.keys(THEMES) as ThemeId[]) { expect(themeTeams(id).length, id).toBeGreaterThan(5); expect(newDraft({ ...cfg(5, 'theme'), param: id }).offer!.options.length).toBe(4); }
    for (let i = 0; i < 40; i++) expect(new Set(leagueFor(i).map((t) => t.team)).size).toBe(13);
    expect(poolFor('worldxv').teams.length).toBeGreaterThan(poolFor('worldxv', undefined, 1).teams.length);
  });
  it('refuses a link from an unknown engine', () => {
    let s = newDraft(cfg(3));
    while (s.offer) s = pickOption(s, 0);
    const base = { picks: s.picks, rerollRound: -1, lineup: s.lineup, points: 1, wins: 1, name: 'x', rematch: false };
    expect(decodeChallenge(encodeChallenge({ ...base, cfg: s.cfg })).ok).toBe(true);
    const odd = decodeChallenge(encodeChallenge({ ...base, cfg: { ...s.cfg, engine: 9 } }));
    expect(odd.ok ? '' : odd.error).toBe('outdated');
  });
});
