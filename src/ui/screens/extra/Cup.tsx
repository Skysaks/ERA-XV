import React, { useMemo, useState } from 'react';
import { freshSeed } from '../../../engine/index';
import type { TeamEra } from '../../../data/index';
import { playCup, tableOf, type Cup as CupData, type Tie } from '../../../games/cup';
import { fifteenOf, ME, type Fifteen } from '../../../games/match';
import type { GameKey } from '../../../games/i18n';
import { Button } from '../../components/ui';
import { MatchCard, ScoreNote, ShareButton, Shell, SideSearch, g, sideName, type GameProps } from './kit';

/** Stage shown: 0 draw, 1–3 pool matches, 4–6 knockout rounds. */
const LAST = 6;
const isClub = (t: TeamEra) => t.kind === 'club';
const doneAt = (c: CupData) => (c.reached === 0 ? 3 : Math.min(LAST, 3 + c.reached));
const own = (x: Tie) => x.a === 0 || x.b === 0;

export function Cup({ onBack, store, update, mine }: GameProps) {
  const [run, setRun] = useState<{ cup: CupData; club: string | null } | null>(null);
  const [stage, setStage] = useState(0);
  const enter = (me: Fifteen, club: string | null) => { setRun({ cup: playCup(`${freshSeed()}`, { ...me, id: ME }), club }); setStage(0); };
  const advance = (to: number) => {
    setStage(to);
    if (run && to >= doneAt(run.cup) && stage < doneAt(run.cup)) update((s) => ({ ...s, cup: { played: s.cup.played + 1, won: s.cup.won + (run.cup.reached === 4 ? 1 : 0), best: Math.max(s.cup.best, run.cup.reached) } }));
  };
  if (!run) {
    return (
      <Shell title={g('cup.name')} onBack={onBack}>
        <p className="mb-5 text-[15px] text-ash-2">{mine ? g('cup.tag') : g('cup.noXV')}</p>
        {mine ? <Button variant="primary" size="lg" className="mb-6 w-full" onClick={() => enter(mine, null)}>{g('cup.withMine')}</Button> : null}
        {mine ? <p className="mb-2 text-[14px] text-ash-2">{g('cup.withSide')}</p> : null}
        <SideSearch onPick={(id) => enter(fifteenOf(id), id)} filter={isClub} />
        {store.cup.played ? <p className="tnum mt-4 text-[13.5px] text-ash-2">{g('cup.tries', { n: store.cup.played, w: store.cup.won })}</p> : null}
      </Shell>
    );
  }
  const { cup } = run;
  const nameOf = (i: number) => (i === 0 ? (run.club ? sideName(run.club) : g('mine')) : sideName(cup.sides[i].id));
  const over = stage >= doneAt(cup);
  const outcome = g(`cup.out${cup.reached}` as GameKey);
  const next = stage + 1;
  const path = () => [...cup.pools.flatMap((x) => x.ties), ...cup.rounds.flat()].filter(own).map((x) => { const home = x.a === 0, s = x.match.score; return `${home ? s[0] : s[1]}–${home ? s[1] : s[0]} ${nameOf(home ? x.b : x.a)}`; }).join('\n');
  return (
    <Shell title={g('cup.name')} onBack={onBack} wide>
      {over ? (
        <section className="animate-pop mb-4 rounded-xl border border-line-2 bg-ink-2 px-4 py-4">
          <p className={`display text-[38px] font-black leading-[0.95] ${cup.reached === 4 ? 'text-win' : ''}`}>{outcome}</p>
          {stage === LAST && cup.reached < 4 ? <p className="mt-1 text-[14.5px] text-ash-2">{g('cup.champion', { side: nameOf(cup.champion) })}</p> : null}
          {cup.scorers.length ? <p className="tnum mt-2 text-[13.5px] text-ash-2">{g('cup.scorers')}: {cup.scorers.slice(0, 5).map((s) => `${s.name} ${s.tries}`).join(', ')}</p> : null}
          <div className="mt-3 grid max-w-[480px] grid-cols-2 gap-2">
            <Button variant={stage < LAST ? 'ghost' : 'primary'} onClick={() => setRun(null)}>{g('cup.new')}</Button>
            <ShareButton text={() => g('cup.share', { outcome, path: path() })} />
          </div>
        </section>
      ) : null}
      {stage < LAST ? (
        <div className="mb-4">
          <Button variant="primary" size="lg" className="w-full" onClick={() => advance(over ? LAST : next)}>{over ? g('cup.finish') : next <= 3 ? g('cup.playMd', { n: next }) : g('cup.next', { round: g(`cup.round${next - 3}` as GameKey) })}</Button>
        </div>
      ) : null}
      {stage >= 4 ? Array.from({ length: stage - 3 }, (_, k) => stage - 4 - k).map((k) => <Round key={k} title={g(`cup.round${k + 1}` as GameKey)} ties={cup.rounds[k]} nameOf={nameOf} />) : null}
      <Pools cup={cup} played={Math.min(3, stage)} nameOf={nameOf} />
    </Shell>
  );
}

function Mine({ x, nameOf }: { x: Tie; nameOf: (i: number) => string }) {
  const w = x.match.winner;
  return <MatchCard m={x.match} a={nameOf(x.a)} b={nameOf(x.b)} tone={w === null ? undefined : (w === 0 ? x.a : x.b) === 0 ? 'win' : 'loss'} />;
}
function Round({ title, ties, nameOf }: { title: string; ties: Tie[]; nameOf: (i: number) => string }) {
  const me = ties.find(own);
  return (
    <section className="animate-rise mb-5">
      <h2 className="display mb-2 text-[23px] font-extrabold">{title}</h2>
      {me ? <div className="mb-2"><Mine x={me} nameOf={nameOf} /></div> : null}
      <ul className="grid gap-x-8 sm:grid-cols-2">
        {ties.filter((x) => x !== me).map((x) => (
          <li key={`${x.a}-${x.b}`} className="grid min-h-11 grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-line py-1 text-[14px]">
            <span className={x.match.winner === 1 ? 'text-ash' : ''}>{nameOf(x.a)}</span>
            <span className="display tnum text-center text-[18px] font-extrabold leading-none">{x.match.score[0]}–{x.match.score[1]}<span className="block text-[11px] font-medium normal-case text-ash"><ScoreNote m={x.match} /></span></span>
            <span className={`text-right ${x.match.winner === 0 ? 'text-ash' : ''}`}>{nameOf(x.b)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
function Pools({ cup, played, nameOf }: { cup: CupData; played: number; nameOf: (i: number) => string }) {
  const home = cup.pools.findIndex((x) => x.table.some((r) => r.team === 0));
  const order = useMemo(() => [home, ...[0, 1, 2, 3].filter((i) => i !== home)], [home]);
  return (
    <section>
      <h2 className="display mb-2 text-[23px] font-extrabold">{played ? g('cup.round0') : g('cup.draw')}</h2>
      {played ? <div className="mb-3 grid gap-2 md:grid-cols-3">{cup.pools[home].ties.filter((x, i) => i < played * 2 && own(x)).reverse().map((x) => <Mine key={`${x.a}-${x.b}`} x={x} nameOf={nameOf} />)}</div> : null}
      <div className="grid gap-2.5 sm:grid-cols-2">
        {order.map((i) => {
          const pool = cup.pools[i];
          const rows = played >= 3 ? pool.table : tableOf(pool.table.map((r) => r.team).sort((a, b) => a - b), pool.ties.slice(0, played * 2), cup.sides);
          return (
            <div key={i} className="rounded-xl border border-line bg-ink-2 px-3 py-2">
              <h3 className="mb-1 text-[12.5px] text-ash-2">{g('cup.pool', { x: 'ABCD'[i] })}</h3>
              <ol>
                {rows.map((r, k) => (
                  <li key={r.team} className={`flex min-h-8 items-center gap-2 text-[14px] ${r.team === 0 ? 'font-semibold text-brass' : played >= 3 && k > 1 ? 'text-ash' : ''}`}>
                    <span className="min-w-0 flex-1">{nameOf(r.team)}</span>
                    {played ? <><span className="tnum w-9 text-right text-[12.5px] text-ash">{r.pf - r.pa > 0 ? '+' : ''}{r.pf - r.pa}</span><span className="display tnum w-6 text-right text-[18px] font-extrabold">{r.pts}</span></> : null}
                  </li>
                ))}
              </ol>
            </div>
          );
        })}
      </div>
    </section>
  );
}
