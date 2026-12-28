import React, { useMemo, useState } from 'react';
import { TEAM_BY_ID } from '../../../data/index';
import { DIMS, Rng, byKey, drawStrength, freshSeed, type Dim } from '../../../engine/index';
import { ALL_SIDES } from '../../../games/world';
import { ME, chances, fifteenOf, playMatch, type Match } from '../../../games/match';
import { Pitch } from '../../components/Pitch';
import { Button } from '../../components/ui';
import { dimName } from '../../format';
import { t } from '../../i18n';
import { MatchCard, ShareButton, Shell, SideRow, SideSearch, g, sideName, type GameProps } from './kit';

export function Clash({ onBack, mine, b: b0 }: GameProps & { b?: string }) {
  const [pair, setPair] = useState<[string, string]>(() => {
    // two great sides, so the first tap is already a match
    const rng = new Rng(`clash:${freshSeed()}`);
    const great = ALL_SIDES.filter((x) => drawStrength(x) >= 89.5).map((x) => x.id);
    const second = b0 ?? rng.pick(great);
    let first = mine ? ME : rng.pick(great);
    while (first === second) first = rng.pick(great);
    return [first, second];
  });
  const [editing, setEditing] = useState<0 | 1 | null>(null);
  const [games, setGames] = useState<Match[]>([]);
  const sides = useMemo(() => pair.map((id) => (id === ME && mine ? mine : fifteenOf(id))), [pair, mine]);
  const p = useMemo(() => chances(sides[0], sides[1]), [sides]);
  const change = (i: 0 | 1, id: string) => { if (id !== pair[1 - i]) setPair(i === 0 ? [id, pair[1]] : [pair[0], id]); setGames([]); setEditing(null); };
  const kick = () => setGames((x) => [playMatch(sides[0], sides[1], `clash:${freshSeed()}`, false), ...x]);
  const last = games[0];
  const count = (w: 0 | 1 | null) => games.filter((m) => m.winner === w).length;
  const pw = Math.round(p.win * 100), pl = Math.round(p.loss * 100);
  const color = (i: 0 | 1) => (pair[i] === ME ? 'var(--color-brass)' : TEAM_BY_ID.get(pair[i])!.color);
  const gaps = DIMS.map((d: Dim) => ({ d, a: sides[0].prof.dims[d], b: sides[1].prof.dims[d] })).sort((x, y) => Math.abs(y.a - y.b) - Math.abs(x.a - x.b)).slice(0, 4);
  return (
    <Shell title={g('clash.name')} onBack={onBack} wide>
      <div className="grid gap-2 md:grid-cols-2">
        {([0, 1] as const).map((i) => (
          <div key={i} className="flex min-w-0 flex-col gap-2">
            <SideRow id={pair[i]} big onClick={() => setEditing(editing === i ? null : i)} right={<span className="shrink-0 text-[13px] text-ash-2">{g('clash.change')}</span>} />
            {editing === i ? (
              <>
                {mine && !pair.includes(ME) ? <button type="button" onClick={() => change(i, ME)} className="min-h-11 self-start text-[14.5px] font-semibold text-brass">{g('mine')}</button> : null}
                <SideSearch onPick={(id) => change(i, id)} />
              </>
            ) : null}
          </div>
        ))}
      </div>
      <section className="mt-4">
        <div className="flex h-3 gap-[2px] overflow-hidden rounded-full" aria-hidden>
          <span style={{ width: `${p.win * 100}%`, background: color(0) }} /><span className="bg-line-2" style={{ width: `${p.draw * 100}%` }} /><span style={{ width: `${p.loss * 100}%`, background: color(1) }} />
        </div>
        <div className="mt-1.5 grid grid-cols-3 text-[13px] text-ash-2">
          {([['clash.win', pw, ''], ['clash.draw', 100 - pw - pl, 'text-center'], ['clash.win', pl, 'text-right']] as const).map(([k, v, c], i) => <span key={i} className={c}><b className="display tnum text-[23px] font-extrabold text-chalk">{v}%</b> {g(k)}</span>)}
        </div>
        <p className="mt-1 text-[12.5px] text-ash">{g('clash.over80')}</p>
      </section>
      <Button variant="primary" size="lg" className="mt-4 w-full" onClick={kick}>{games.length ? g('clash.again') : g('clash.kick')}</Button>
      {last ? (
        <section className="mt-3 flex flex-col gap-2">
          <div key={games.length} className="animate-pop"><MatchCard m={last} a={sideName(pair[0])} b={sideName(pair[1])} /></div>
          <div className="flex items-center justify-between gap-3">
            <p className="tnum text-[13.5px] text-ash-2">{games.length > 1 ? g('clash.series', { a: count(0), d: count(null), b: count(1) }) : ''}</p>
            <ShareButton className="shrink-0" text={() => g('clash.share', { a: sideName(pair[0]), b: sideName(pair[1]), score: `${last.score[0]}–${last.score[1]}` })} />
          </div>
        </section>
      ) : null}
      <section className="mt-5">
        <h2 className="eyebrow mb-2 text-[12px] text-ash-2">{g('clash.dims')}</h2>
        <ul className="flex flex-col gap-1.5">
          {gaps.map(({ d, a, b }) => (
            <li key={d} className="grid grid-cols-[2.4rem_1fr_2.4rem] items-center gap-2 text-center">
              <span className={`display tnum text-[21px] font-extrabold ${a >= b ? '' : 'text-ash'}`}>{a}</span><span className="text-[14px] text-ash-2">{dimName(d)}</span><span className={`display tnum text-[21px] font-extrabold ${b >= a ? '' : 'text-ash'}`}>{b}</span>
            </li>
          ))}
        </ul>
      </section>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {([0, 1] as const).map((i) => (
          <figure key={i} className="mx-auto w-full max-w-[440px]">
            <figcaption className="mb-1.5 flex items-baseline justify-between text-[14px] text-ash-2"><span>{sideName(pair[i])}</span><span>{t('stat.ovr')} <b className="display tnum text-[21px] text-chalk">{sides[i].prof.ovr}</b></span></figcaption>
            <Pitch lineup={sides[i].lineup} byKey={byKey} ratingAt={(n) => sides[i].prof.slots.find((s) => s.n === n)?.rating} />
          </figure>
        ))}
      </div>
    </Shell>
  );
}
