/** Third Half: the extra games are pure and seeded, so everything about them can be checked. */
import { describe, expect, it } from 'vitest';
import { PLAYER_BY_KEY, TEAMS } from '../src/data/index';
import { newDraft, pickOption, ENGINE_VERSION } from '../src/engine/index';
import { playCup } from '../src/games/cup';
import { CYCLES, SIGNINGS, bestMove, bestPlan, cycleOf, decide, dynastyValid, found, founders, memberPlayer, nextCycle, playCycle, setPlan, windowOffer } from '../src/games/dynasty';
import { MESSAGES, gameText } from '../src/games/i18n';
import { ME, chances, fifteenOf, margin, playMatch } from '../src/games/match';
import { careerClues, judge, mysteryPlayer } from '../src/games/mystery';
import { parOfDraw } from '../src/games/par';
import { emptyExtra, parseExtra, streak } from '../src/games/store';
import { KICKS, distanceOf, driftOf, powerOf, spotsOf, strike, teeKicker, windowOf } from '../src/games/tee';
import { distancesFrom, threadAnswer, threadHint, threadPuzzle } from '../src/games/thread';
import { allPersons, getPerson, searchPersons, squadOf } from '../src/games/world';

describe('texts', () => {
  it('exist in three languages with the same placeholders', () => {
    for (const [k, row] of Object.entries(MESSAGES)) {
      const vars = row.map((s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join());
      expect(row.every((s) => s.trim().length > 0), k).toBe(true);
      expect(new Set(vars).size, k).toBe(1);
    }
    expect(gameText('fr', 'thread.par', { n: 3 })).toBe('Par 3');
  });
});

describe('the thread', () => {
  it('par is the true shortest path, and the answer proves it', () => {
    for (let i = 0; i < 25; i++) {
      const p = threadPuzzle(`t${i}`);
      expect(distancesFrom(p.from).get(p.to)).toBe(p.par);
      const a = threadAnswer(p);
      expect(a.length).toBe(p.par + 1);
      for (let k = 1; k < a.length; k++) { const squad = squadOf(a[k].via!); expect(squad).toContain(a[k].person); expect(squad).toContain(a[k - 1].person); }
      const h = threadHint(p.from, p.to)!;
      expect(getPerson(p.from).versions.some((v) => v.teamEra === h)).toBe(true);
    }
  });
});

describe('mystery career', () => {
  it('clues are his sides, country last, and guessing him matches on everything', () => {
    for (let i = 0; i < 25; i++) {
      const p = mysteryPlayer(`m${i}`);
      const c = careerClues(p);
      expect(new Set(c)).toEqual(new Set(p.versions.map((v) => v.teamEra)));
      expect(judge(p, p)).toEqual({ id: p.id, country: 'yes', position: 'yes', period: 'yes', team: 'yes', rating: 'equal' });
    }
  });
  it('search ignores accents and case', () => {
    expect(searchPersons('penaud').some((p) => p.id === 'damian-penaud')).toBe(true);
    expect(searchPersons('etzeb')[0].id).toBe('eben-etzebeth');
    expect(allPersons().length).toBeGreaterThan(3000);
  });
});

describe('the tee', () => {
  it('the right line and the right length always go over; short is short; wide is wide', () => {
    for (let i = 0; i < 40; i++) {
      const spots = spotsOf(`k${i}`), gk = teeKicker(`k${i}`).attrs.goalKick;
      expect(spots.length).toBe(KICKS);
      expect(gk).toBeGreaterThanOrEqual(85);
      for (const s of spots) {
        const aim = -driftOf(s), power = powerOf(s) + 0.05;
        expect(Math.abs(aim)).toBeLessThan(13); // reachable by the pointer
        expect(power).toBeLessThanOrEqual(1);
        expect(strike(s, { aim, power }, gk).good).toBe(true);
        expect(strike(s, { aim, power: power - 0.2 }, gk).miss).toBe('short');
        expect(strike(s, { aim: aim + windowOf(s) + 2, power }, gk).miss).toBe('right');
        expect(strike(s, { aim: aim - windowOf(s) - 2, power }, gk).miss).toBe('left');
      }
      expect(distanceOf(spots[5])).toBeGreaterThan(distanceOf(spots[0]));
    }
  });
});

describe('dynasty', () => {
  it('every side but the Lions belongs to one cycle', () => {
    for (const t of TEAMS) expect(cycleOf(t), t.id).toBeGreaterThanOrEqual(0);
    CYCLES.forEach((_, i) => expect(TEAMS.filter((t) => t.country !== 'LIO' && cycleOf(t) === i).length).toBeGreaterThan(SIGNINGS));
  });
  it('a reign is deterministic, keeps fifteen different men and ends after two misses or six cycles', () => {
    const run = (sign: boolean) => {
      let d = found('r1', founders('r1')[0]);
      for (;;) {
        while (d.window < SIGNINGS) {
          const { options } = windowOffer(d);
          expect(options.length).toBe(4);
          expect(options.some((k) => d.xv.some((m) => m.key.split(':')[1] === k.split(':')[1]))).toBe(false);
          const gains = options.map((k) => bestMove(d, k).gain);
          const top = gains.indexOf(Math.max(...gains));
          d = decide(d, sign && gains[top] > 0 ? top : null);
        }
        d = playCycle(setPlan(d, bestPlan(d.xv, d.plan)));
        expect(new Set(d.xv.map((m) => m.key.split(':')[1])).size).toBe(15);
        expect(dynastyValid(d)).toBe(true);
        if (d.over) return d;
        d = nextCycle(d);
      }
    };
    const a = run(true), idle = run(false);
    expect(run(true)).toEqual(a);
    expect(idle.over).toBe('sacked');
    expect(idle.seasons.length).toBeLessThan(CYCLES.length);
    expect(a.seasons.length).toBeGreaterThanOrEqual(idle.seasons.length);
  });
  it('age costs a prop less than a wing', () => {
    const prop = memberPlayer({ key: 'nzl-2015:joe-moody', age: 3 }), wing = memberPlayer({ key: 'nzl-2015:nehe-milner-skudder', age: 3 });
    expect(PLAYER_BY_KEY.get('nzl-2015:joe-moody')!.rating - prop.rating).toBeLessThan(PLAYER_BY_KEY.get('nzl-2015:nehe-milner-skudder')!.rating - wing.rating);
  });
});

describe('legends cup and clash', () => {
  const me = { ...fifteenOf('nzl-2011'), id: ME };
  it('sixteen sides, one per nation, a full bracket and one champion', () => {
    for (let i = 0; i < 30; i++) {
      const c = playCup(`c${i}`, me);
      expect(c.sides.length).toBe(16);
      expect(new Set(c.sides.slice(1).map((s) => TEAMS.find((t) => t.id === s.id)!.country)).size).toBe(15);
      expect(c.pools.map((p) => p.table.reduce((a, r) => a + r.w + r.d + r.l, 0))).toEqual([12, 12, 12, 12]);
      expect(c.rounds.map((r) => r.length)).toEqual([4, 2, 1]);
      expect(c.rounds.flat().every((t) => t.match.winner !== null)).toBe(true);
      expect(c.reached === 4).toBe(c.champion === 0);
      expect(playCup(`c${i}`, me)).toEqual(c);
    }
  });
  it('the story of a match adds up to its score', () => {
    for (let i = 0; i < 40; i++) {
      const m = playMatch(me, fifteenOf('eng-2003'), `s${i}`, true);
      const h = m.res.home;
      expect(m.tries.filter((x) => x.side === 0).length).toBe(h.tries);
      expect(h.tries * 5 + h.cons * 2 + (h.pens + h.drops) * 3).toBe(m.score[0]);
      expect(m.winner).not.toBeNull();
    }
  });
  it('the better side wins more often', () => {
    const c = chances(me, fifteenOf('uru-2019'));
    expect(c.win).toBeGreaterThan(0.8);
    expect(c.win + c.draw + c.loss).toBeCloseTo(1);
    expect(margin(me.side)).toBeGreaterThan(margin(fifteenOf('uru-2019').side));
  });
});

describe('par of the draw', () => {
  it('never falls below the drafted XV and only uses players who were offered', () => {
    for (let i = 0; i < 4; i++) {
      let s = newDraft({ seed: 500 + i, mode: 'classic', plan: 'balanced', ruleset: 'intl', engine: ENGINE_VERSION });
      while (s.offer) s = pickOption(s, i % 4);
      const p = parOfDraw(s, s.lineup, 'balanced');
      expect(p.best).toBeGreaterThanOrEqual(p.yours);
      expect(p.share).toBeLessThanOrEqual(100);
      const offered = new Set(s.history.flatMap((o) => o.options));
      expect(p.lineup.filter(Boolean).length).toBe(15);
      for (const k of p.lineup) if (k) expect(offered.has(k)).toBe(true);
    }
  });
});

describe('progress', () => {
  it('survives garbage, older players and time', () => {
    expect(parseExtra('x')).toEqual(emptyExtra());
    expect(parseExtra({ v: 1, dynasty: { best: 5, complete: 0, current: { xv: [{ key: 'nobody', age: 0 }] } } }).dynasty).toEqual({ best: 5, complete: 0, current: null });
    const done = new Set(['2026-12-26', '2026-12-27', '2026-12-28']);
    expect(streak((d) => done.has(d), '2026-12-28')).toBe(3);
    expect(streak((d) => done.has(d), '2026-12-29')).toBe(3);
    expect(streak((d) => done.has(d), '2026-12-30')).toBe(0);
  });
});
