import React, { useMemo, useState } from 'react';
import { PLANS, SLOTS, freshSeed, teamSide, type PlanId } from '../../../engine/index';
import { PLAYER_BY_KEY, TEAM_BY_ID } from '../../../data/index';
import {
  CYCLES, SIGNINGS, TARGETS, ageCost, bestMove, bestPlan, decide, dynastyTotal, found, founders, nextCycle, playCycle, profileOf, setPlan, windowOffer, type Dynasty, type Move,
} from '../../../games/dynasty';
import type { GameKey } from '../../../games/i18n';
import { Button, Chip, Jersey } from '../../components/ui';
import { posShort, signed } from '../../format';
import { ordinal, t } from '../../i18n';
import { ShareButton, Shell, SideRow, g, sideName, type GameProps } from './kit';

export function DynastyGame({ onBack, store, update, onInspect }: GameProps & { onInspect: (key: string) => void }) {
  const [seed, setSeed] = useState(() => `${freshSeed()}`);
  const d = store.dynasty.current;
  const set = (next: Dynasty | null) => update((s) => ({
    ...s,
    dynasty: {
      current: next,
      best: next ? Math.max(s.dynasty.best, dynastyTotal(next)) : s.dynasty.best,
      complete: s.dynasty.complete + (next?.over === 'complete' && s.dynasty.current?.over !== 'complete' ? 1 : 0),
    },
  }));
  if (!d) {
    return (
      <Shell title={g('dynasty.name')} onBack={onBack}>
        <p className="mb-5 text-[15px] leading-relaxed text-ash-2">{g('dynasty.rules')}</p>
        <h2 className="eyebrow mb-2 text-[12px] text-ash-2">{g('dynasty.found')}</h2>
        <div className="flex flex-col gap-2">
          {founders(seed).map((id) => {
            const x = teamSide(TEAM_BY_ID.get(id)!);
            return <SideRow key={id} id={id} big onClick={() => set(found(seed, id))}
              sub={x.prof.slots.map((s) => s.player).sort((a, b) => b.rating - a.rating).slice(0, 3).map((p) => p.short).join(', ')}
              right={<span className="display tnum text-[27px] font-black">{x.prof.ovr}</span>} />;
          })}
        </div>
        <button type="button" onClick={() => setSeed(`${freshSeed()}`)} className="mt-2 min-h-11 text-[14px] text-ash-2 hover:text-chalk">{g('dynasty.others')}</button>
      </Shell>
    );
  }
  return <Reign key={d.seed} d={d} set={set} onBack={onBack} onInspect={onInspect} />;
}

function Reign({ d, set, onBack, onInspect }: { d: Dynasty; set: (d: Dynasty | null) => void; onBack: () => void; onInspect: (key: string) => void }) {
  const prof = useMemo(() => profileOf(d.xv, d.plan), [d]);
  const played = d.seasons.length > d.cycle;
  const last = d.seasons[d.seasons.length - 1];
  const selling = !d.over && !played && d.window < SIGNINGS;
  const total = dynastyTotal(d);
  return (
    <Shell title={g('dynasty.name')} onBack={onBack} wide right={g('tee.worth', { n: total })}>
      <ol className="mb-4 grid grid-cols-6 gap-1.5">
        {CYCLES.map((c, i) => {
          const s = d.seasons[i];
          return (
            <li key={c.id} aria-label={`${g(`cycle.${c.id}` as GameKey)}: ${s ? `${s.points} / ${s.target}` : g('dynasty.target', { n: TARGETS[i] })}`}
              className={`flex min-w-0 flex-col items-center rounded-md border px-0.5 py-1.5 ${s ? (s.met ? 'border-win/55 text-win' : 'border-loss/55 text-loss') : i === d.cycle ? 'border-brass text-brass' : 'border-line text-ash'}`}>
              <span className="display tnum text-[21px] font-black leading-none">{s ? s.points : TARGETS[i]}</span>
              <span className="mono mt-1 text-[10.5px]">{i === 0 ? '…1989' : `${c.from}`}</span>
            </li>
          );
        })}
      </ol>
      {d.over ? (
        <section className="animate-pop mb-4 rounded-xl border border-line-2 bg-ink-2 px-4 py-4">
          <p className={`display text-[40px] font-black leading-[0.95] ${d.over === 'complete' ? 'text-win' : 'text-loss'}`}>{g(d.over === 'complete' ? 'dynasty.complete' : 'dynasty.sacked')}</p>
          <p className="mt-1 text-[14.5px] text-ash-2">{g('dynasty.total', { n: total, d: d.seasons.length })}</p>
          <div className="mt-3 grid max-w-[480px] grid-cols-2 gap-2">
            <Button variant="primary" onClick={() => set(null)}>{g('dynasty.new')}</Button>
            <ShareButton text={() => g('dynasty.share', { side: sideName(d.founder), line: d.seasons.map((s) => `${s.met ? '🟩' : '🟥'}${s.points}`).join(' '), n: total })} />
          </div>
        </section>
      ) : null}
      <div className="grid gap-5 lg:grid-cols-2 lg:gap-8">
        <section className="flex min-w-0 flex-col gap-3">
          {selling ? <Window d={d} set={set} /> : null}
          {!d.over && played && last ? (
            <div className="animate-rise rounded-xl border border-line-2 bg-ink-2 p-4">
              <p className={`display text-[23px] font-extrabold ${last.met ? 'text-win' : 'text-loss'}`}>{g(last.met ? 'dynasty.met' : 'dynasty.missed')}</p>
              <p className="mt-1 flex items-baseline gap-2"><span className="display tnum text-[68px] font-black leading-[0.85]">{last.points}</span><span className="tnum text-[14.5px] text-ash-2">/ {last.target} · {ordinal(last.position)} · {last.w}-{last.d}-{last.l}</span></p>
              {last.champion ? <p className="mt-2 text-[14px] font-semibold text-brass">★ {g('dynasty.champion')}</p> : null}
              {!last.met ? <p className="mt-2 text-[14px] text-ash-2">{g('dynasty.warning')}</p> : null}
              <Button variant="primary" size="lg" className="mt-4 w-full" onClick={() => set(nextCycle(d))}>{g('dynasty.next')}</Button>
            </div>
          ) : null}
          {!d.over && !played && !selling ? <Button variant="primary" size="lg" className="w-full" onClick={() => set(playCycle(d))}>{g('dynasty.play')}</Button> : null}
          {!d.over && !played ? (
            <div>
              <div className="mb-1 flex items-center justify-between"><h2 className="eyebrow text-[11.5px] text-ash-2">{g('dynasty.plan')}</h2>
                <button type="button" className="min-h-11 text-[13.5px] text-ash-2 hover:text-chalk" onClick={() => set(setPlan(d, bestPlan(d.xv, d.plan)))}>{g('dynasty.bestPlan')}</button></div>
              <div className="flex flex-wrap gap-1.5">{PLANS.map((p: PlanId) => <Chip key={p} active={d.plan === p} onClick={() => set(setPlan(d, p))}>{t(`plan.${p}.short`)}</Chip>)}</div>
            </div>
          ) : null}
        </section>
        <section className="min-w-0">
          <p className="mb-2 flex flex-wrap items-baseline gap-x-4 text-[13.5px] text-ash-2"><span>{t('stat.ovr')} <b className="display tnum text-[22px] text-chalk">{prof.ovr}</b></span><span>{t('sheet.cohesion')} <b className="display tnum text-[22px] text-chalk">{prof.fit}</b></span></p>
          <ul className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-ink-2">
            {SLOTS.map((s) => {
              const v = prof.slots.find((x) => x.n === s.n);
              if (!v) return null;
              const [key, age] = v.player.key.split('#');
              const cost = age ? ageCost(PLAYER_BY_KEY.get(key)!, Number(age)) : 0;
              return (
                <li key={s.n}>
                  <button type="button" onClick={() => onInspect(key)} className="flex min-h-11 w-full items-center gap-3 px-3 py-1 text-left hover:bg-ink-3">
                    <Jersey n={s.n} size="sm" />
                    <span className="display min-w-0 flex-1 text-[18px] font-extrabold">{v.player.short}</span>
                    {cost ? <span className="mono text-[12px] text-loss">▼{cost}</span> : null}
                    <span className="display tnum w-8 text-right text-[21px] font-extrabold">{v.rating}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="mt-2 text-[12.5px] text-ash">{g('dynasty.ageNote')}</p>
        </section>
      </div>
    </Shell>
  );
}

function Window({ d, set }: { d: Dynasty; set: (d: Dynasty) => void }) {
  const offer = useMemo(() => windowOffer(d), [d.seed, d.cycle, d.window, d.xv]); // eslint-disable-line react-hooks/exhaustive-deps
  const moves = useMemo<Move[]>(() => offer.options.map((k) => bestMove(d, k)), [offer, d]);
  return (
    <div className="flex flex-col gap-2">
      <p className="flex items-baseline justify-between text-[13.5px] text-ash-2"><span>{g('dynasty.window', { n: d.window + 1, max: SIGNINGS })}</span><span className="text-brass">{g('dynasty.target', { n: TARGETS[d.cycle] })}</span></p>
      <SideRow id={offer.team} />
      <p className="text-right text-[12.5px] text-ash">{g('dynasty.gain')}</p>
      {offer.options.map((k, i) => {
        const p = PLAYER_BY_KEY.get(k)!, m = moves[i], up = m.gain > 0.05;
        return (
          <button key={k} type="button" data-sign={i} onClick={() => set(decide(d, i))} className="flex min-h-[60px] w-full items-center gap-3 rounded-lg border border-line-2 bg-ink-3 px-3 py-2 text-left transition hover:border-ash">
            <span className="display tnum w-9 shrink-0 text-[27px] font-black">{p.rating}</span>
            <span className="min-w-0 flex-1">
              <span className="display block break-words text-[19px] font-extrabold leading-tight">{p.name}</span>
              <span className="block text-[12.5px] text-ash-2">{p.pos.map(posShort).join('/')}{' · '}{g('dynasty.for', { name: PLAYER_BY_KEY.get(m.out.key)!.short })}</span>
            </span>
            <span className={`mono shrink-0 text-right text-[13px] font-semibold ${up ? 'text-win' : 'text-ash'}`}>{signed(m.gain)}</span>
          </button>
        );
      })}
      <Button onClick={() => set(decide(d, null))}>{g('dynasty.pass')}</Button>
    </div>
  );
}
