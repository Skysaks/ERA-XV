import React, { useMemo, useState } from 'react';
import { freshSeed } from '../../../engine/index';
import { threadAnswer, threadHint, threadPuzzle } from '../../../games/thread';
import { getPerson, sidesOf, squadOf } from '../../../games/world';
import { Button } from '../../components/ui';
import { PersonRow, ShareButton, Shell, SideRow, dayLabel, g, sideName, type GameProps } from './kit';

interface Step { via: string; person: string }

export function Thread({ onBack, store, update, today }: GameProps) {
  // the day's puzzle first; once it is done, as many others as you like
  const [seed, setSeed] = useState(() => (store.thread[today] ? `${freshSeed()}` : `day-${today}`));
  const daily = seed === `day-${today}`;
  const puzzle = useMemo(() => threadPuzzle(seed), [seed]);
  const [steps, setSteps] = useState<Step[]>([]);
  const [via, setVia] = useState<string | null>(null);
  const [hint, setHint] = useState<string | null>(null);
  const [hinted, setHinted] = useState(false);

  const at = steps[steps.length - 1]?.person ?? puzzle.from;
  const won = at === puzzle.to;
  const used = new Set([puzzle.from, ...steps.map((s) => s.person)]);
  const nameOf = (id: string) => getPerson(id).name;
  const choose = (person: string) => {
    const next = [...steps, { via: via!, person }];
    setSteps(next); setVia(null); setHint(null);
    if (person === puzzle.to && daily && !store.thread[today]) update((s) => ({ ...s, thread: { ...s.thread, [today]: { links: next.length, par: puzzle.par, hinted } } }));
  };
  const reset = (s: string) => { setSeed(s); setSteps([]); setVia(null); setHint(null); setHinted(false); };
  const mates = via ? squadOf(via).filter((m) => !used.has(m)).map(getPerson).sort((a, b) => Number(b.id === puzzle.to) - Number(a.id === puzzle.to) || b.peak - a.peak) : [];

  return (
    <Shell title={g('thread.name')} onBack={onBack} right={daily ? dayLabel(today) : undefined}>
      <div className="touchlines mb-3 grid grid-cols-[1fr_auto_1fr] items-stretch gap-2 rounded-xl border border-line-2 bg-ink-2 px-3 py-3">
        <End label={g('thread.from')} name={nameOf(puzzle.from)} />
        <div className="flex flex-col items-center justify-center px-1">
          <span className="display tnum text-[36px] font-black leading-none text-brass">{steps.length}</span>
          <span className="mono whitespace-nowrap text-[11px] text-ash-2">{g('thread.par', { n: puzzle.par })}</span>
        </div>
        <End label={g('thread.to')} name={nameOf(puzzle.to)} right />
      </div>
      {steps.length ? (
        <ol className="mb-3 flex flex-col">
          <Knot name={nameOf(puzzle.from)} />
          {steps.map((s, i) => <Knot key={i} via={sideName(s.via)} name={nameOf(s.person)} last={i === steps.length - 1 && won} />)}
        </ol>
      ) : null}
      {won ? (
        <section className="animate-rise flex flex-col gap-3">
          <p className={`display text-[30px] font-black ${steps.length <= puzzle.par ? 'text-win' : ''}`}>{steps.length <= puzzle.par ? g('thread.wonPar') : g('thread.wonOver', { n: steps.length - puzzle.par })}</p>
          {steps.length > puzzle.par ? (
            <div>
              <p className="mb-1 text-[13px] text-ash-2">{g('thread.answer')}</p>
              <ol>{threadAnswer(puzzle).map((s) => <Knot key={s.person} via={s.via ? sideName(s.via) : undefined} name={nameOf(s.person)} />)}</ol>
            </div>
          ) : null}
          <div className="grid grid-cols-2 gap-2">
            <Button variant="primary" onClick={() => reset(`${freshSeed()}`)}>{g('random')}</Button>
            <ShareButton text={() => g('thread.share', { day: daily ? dayLabel(today) : '', from: nameOf(puzzle.from), to: nameOf(puzzle.to), links: steps.length, par: puzzle.par }) + (hinted ? ` · ${g('thread.hinted')}` : '')} />
          </div>
        </section>
      ) : (
        <section className="flex flex-col gap-2">
          <div className="flex min-h-11 items-center justify-between gap-2">
            <h2 className="text-[14px] text-ash-2">{via ? g('thread.pickMate') : g('thread.pickSide')}</h2>
            <span className="flex shrink-0">
              {steps.length || via ? <button type="button" className="min-h-11 px-2 text-[13.5px] text-ash-2 hover:text-chalk" onClick={() => { if (via) setVia(null); else setSteps(steps.slice(0, -1)); setHint(null); }}>{g('thread.undo')}</button> : null}
              {!via ? <button type="button" className="min-h-11 pl-2 text-[13.5px] text-ash-2 hover:text-chalk" onClick={() => { setHint(threadHint(at, puzzle.to)); setHinted(true); }}>{g('thread.hint')}</button> : null}
            </span>
          </div>
          {hint && !via ? <p role="status" className="rounded-lg bg-brass/12 px-3 py-2 text-[14px] text-brass">{g('thread.hintIs', { side: sideName(hint) })}</p> : null}
          {!via ? sidesOf(getPerson(at)).map((x) => <SideRow key={x.id} id={x.id} onClick={() => setVia(x.id)} />) : mates.map((p) => <PersonRow key={p.id} p={p} onClick={() => choose(p.id)} />)}
        </section>
      )}
    </Shell>
  );
}
function End({ label, name, right }: { label: string; name: string; right?: boolean }) {
  return (
    <div className={`flex min-w-0 flex-col justify-center ${right ? 'text-right' : ''}`}>
      <span className="text-[12px] text-ash-2">{label}</span>
      <span className="display text-[21px] font-black leading-[1.02] [overflow-wrap:anywhere]">{name}</span>
    </div>
  );
}
function Knot({ via, name, last }: { via?: string; name: string; last?: boolean }) {
  return (
    <li className="animate-rise flex flex-col">
      {via ? <span className="ml-[5px] flex min-h-8 items-center border-l-2 border-line-2 pl-4 text-[13px] text-ash-2">{via}</span> : null}
      <span className="flex items-center gap-2.5">
        <span className={`h-3 w-3 shrink-0 rounded-full ${last ? 'bg-win' : 'bg-chalk'}`} aria-hidden />
        <span className={`display text-[19px] font-extrabold ${last ? 'text-win' : ''}`}>{name}</span>
      </span>
    </li>
  );
}
