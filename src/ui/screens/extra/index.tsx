import React, { useCallback, useState } from 'react';
import { TEAMS, VERSIONS } from '../../../data/index';
import type { GameKey } from '../../../games/i18n';
import type { Fifteen } from '../../../games/match';
import { CYCLES } from '../../../games/dynasty';
import { loadExtra, saveExtra, streak, type ExtraStore } from '../../../games/store';
import { fmtNumber } from '../../i18n';
import { Clash } from './Clash';
import { Cup } from './Cup';
import { DoubleGame } from './Double';
import { DynastyGame } from './Dynasty';
import { Mystery } from './Mystery';
import { Tee } from './Tee';
import { Thread } from './Thread';
import { NavRow, Shell, g, type ExtraScreen } from './kit';

export type { ExtraScreen } from './kit';
export { ParOfDraw } from './ParOfDraw';

/** THIRD HALF: everything there is to play once the draft is done. */
export function Extra({ screen, go, onBack, mine, today, onArchives, onInspect, onPlayToken }: {
  screen: ExtraScreen; go: (s: ExtraScreen) => void; onBack: () => void;
  /** the last finished fifteen on this device */
  mine: Fifteen | null; today: string; onArchives: () => void; onInspect: (key: string) => void; onPlayToken: (token: string) => void;
}) {
  const [store, setStore] = useState<ExtraStore>(loadExtra);
  const update = useCallback((fn: (s: ExtraStore) => ExtraStore) => setStore((prev) => { const next = fn(prev); saveExtra(next); return next; }), []);
  const common = { onBack, store, update, today, mine };
  switch (screen.id) {
    case 'thread': return <Thread {...common} />;
    case 'mystery': return <Mystery {...common} onInspect={onInspect} />;
    case 'tee': return <Tee {...common} />;
    case 'dynasty': return <DynastyGame {...common} onInspect={onInspect} />;
    case 'double': return <DoubleGame onBack={onBack} onPlay={onPlayToken} />;
    case 'cup': return <Cup {...common} />;
    case 'clash': return <Clash {...common} b={screen.b} />;
  }
  const th = store.thread[today], my = store.mystery[today], te = store.tee[today];
  const running = store.dynasty.current && !store.dynasty.current.over ? store.dynasty.current : null;
  return (
    <Shell title={g('hub.title')} onBack={onBack} wide>
      <p className="mb-4 text-[15px] text-ash-2">{g('hub.sub')}</p>
      <h2 className="eyebrow mb-2 text-[12px] text-ash-2">{g('hub.daily')}</h2>
      <div className="grid gap-2 sm:grid-cols-3">
        <Daily id="thread" done={th ? `${g('thread.links', { n: th.links })} · ${g('thread.par', { n: th.par })}` : null} days={streak((d) => !!store.thread[d], today)} go={go} />
        <Daily id="mystery" done={my?.over ? (my.won ? g('mystery.won', { n: my.guesses.length }) : g('hub.done')) : null} days={streak((d) => !!store.mystery[d]?.over, today)} go={go} />
        <Daily id="tee" done={te ? g('tee.worth', { n: te.points }) : null} days={streak((d) => !!store.tee[d], today)} go={go} />
      </div>
      <h2 className="eyebrow mb-1 mt-7 text-[12px] text-ash-2">{g('hub.modes')}</h2>
      <div className="grid divide-y divide-line border-y border-line sm:grid-cols-2 sm:gap-x-8 sm:divide-y-0 sm:border-0">
        <NavRow id="dynasty" title={g('dynasty.name')} sub={g('dynasty.tag')} onClick={() => go({ id: 'dynasty' })}
          note={running ? g('dynasty.resume', { cycle: g(`cycle.${CYCLES[running.cycle].id}` as GameKey) }) : store.dynasty.best ? g('hub.best', { n: store.dynasty.best }) : undefined} />
        <NavRow id="double" title={g('double.name')} sub={g('double.tag')} onClick={() => go({ id: 'double' })} />
        <NavRow id="cup" title={g('cup.name')} sub={g('cup.tag')} onClick={() => go({ id: 'cup' })} note={store.cup.best >= 0 ? g(`cup.out${store.cup.best}` as GameKey) : undefined} />
        <NavRow id="clash" title={g('clash.name')} sub={g('clash.tag')} onClick={() => go({ id: 'clash' })} />
        <NavRow id="archives" title={g('archives.name')} sub={g('archives.tag', { p: fmtNumber(VERSIONS.size), e: fmtNumber(TEAMS.length) })} onClick={onArchives} />
      </div>
    </Shell>
  );
}

function Daily({ id, done, days, go }: { id: 'thread' | 'mystery' | 'tee'; done: string | null; days: number; go: (s: ExtraScreen) => void }) {
  return (
    <button type="button" data-extra={id} onClick={() => go({ id })} className={`touchlines flex min-h-[116px] flex-col rounded-xl border px-4 py-3.5 text-left transition ${done ? 'border-line-2 bg-ink-2' : 'border-brass/60 bg-brass/[0.06] hover:border-brass'}`}>
      <span className="display text-[27px] font-black leading-none">{g(`${id}.name`)}</span>
      <span className="mt-1.5 text-[13.5px] leading-snug text-ash-2">{g(`${id}.tag`)}</span>
      <span className="mt-auto flex w-full items-end justify-between gap-2 pt-2.5 text-[13.5px] font-semibold">
        <span className={done ? 'text-win' : 'text-brass'}>{done ?? g('play')}</span>
        {days > 1 ? <span className="mono text-[12px] font-normal text-ash-2">{g('hub.streak', { n: days })}</span> : null}
      </span>
    </button>
  );
}
