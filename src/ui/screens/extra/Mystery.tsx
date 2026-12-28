import React, { useMemo, useState } from 'react';
import { freshSeed } from '../../../engine/index';
import type { GameKey } from '../../../games/i18n';
import { MYSTERY_TRIES, careerClues, judge, mysteryPlayer, type Verdict } from '../../../games/mystery';
import { getPerson, hasPerson } from '../../../games/world';
import { Button } from '../../components/ui';
import { natName, posName } from '../../format';
import { PersonSearch, ShareButton, Shell, SideRow, dayLabel, g, type GameProps } from './kit';

type Tone = 'yes' | 'near' | 'no';
const cells = (v: Verdict): { key: GameKey; value: GameKey; tone: Tone }[] => [
  { key: 'mystery.country', value: v.country === 'yes' ? 'mystery.v.yes' : 'mystery.v.no', tone: v.country },
  { key: 'mystery.position', value: v.position === 'yes' ? 'mystery.v.yes' : v.position === 'near' ? 'mystery.v.line' : 'mystery.v.no', tone: v.position },
  { key: 'mystery.period', value: v.period === 'yes' ? 'mystery.v.overlap' : v.period === 'before' ? 'mystery.v.before' : 'mystery.v.after', tone: v.period === 'yes' ? 'yes' : 'no' },
  { key: 'mystery.team', value: v.team === 'yes' ? 'mystery.v.mates' : v.team === 'near' ? 'mystery.v.shirt' : 'mystery.v.no', tone: v.team },
  { key: 'mystery.rating', value: v.rating === 'equal' ? 'mystery.v.equal' : v.rating === 'higher' ? 'mystery.v.higher' : 'mystery.v.lower', tone: v.rating === 'equal' ? 'yes' : 'no' },
];

export function Mystery({ onBack, store, update, today, onInspect }: GameProps & { onInspect: (key: string) => void }) {
  const saved = store.mystery[today];
  const [seed, setSeed] = useState(() => (saved?.over ? `${freshSeed()}` : `day-${today}`));
  const daily = seed === `day-${today}`;
  const target = useMemo(() => mysteryPlayer(seed), [seed]);
  const clues = useMemo(() => careerClues(target), [target]);
  const [guesses, setGuesses] = useState<string[]>(() => (daily && saved ? saved.guesses.filter(hasPerson) : []));
  const [gaveUp, setGaveUp] = useState(false);
  const exclude = useMemo(() => new Set(guesses), [guesses]);
  const won = guesses.includes(target.id);
  const over = won || gaveUp || guesses.length >= MYSTERY_TRIES;
  const shown = over ? clues.length : guesses.length;
  const verdicts = guesses.map((id) => judge(getPerson(id), target));
  const persist = (list: string[], end: boolean) => { if (daily) update((s) => ({ ...s, mystery: { ...s.mystery, [today]: { guesses: list, won: list.includes(target.id), over: end } } })); };
  const guess = (id: string) => { const next = [...guesses, id]; setGuesses(next); persist(next, id === target.id || next.length >= MYSTERY_TRIES); };
  const best = target.versions.reduce((a, b) => (b.rating > a.rating ? b : a));

  return (
    <Shell title={g('mystery.name')} onBack={onBack} right={daily ? dayLabel(today) : undefined}>
      {over ? (
        <section className={`animate-pop mb-4 rounded-xl border bg-ink-2 px-4 py-4 ${won ? 'border-win/45' : 'border-line-2'}`}>
          <p className="text-[13.5px] text-ash-2">{won ? g('mystery.won', { n: guesses.length }) : g('mystery.lost')}</p>
          <button type="button" onClick={() => onInspect(best.key)} className="display min-h-11 text-left text-[38px] font-black leading-[0.95] hover:text-brass">{target.name}</button>
          <p className="mt-1 text-[13.5px] text-ash-2">{posName(target.pos)} · {natName(target.nat)} · {target.peak}</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Button variant="primary" onClick={() => { setSeed(`${freshSeed()}`); setGuesses([]); setGaveUp(false); }}>{g('random')}</Button>
            <ShareButton text={() => `${g('mystery.share', { day: daily ? dayLabel(today) : '', n: won ? guesses.length : '–', max: MYSTERY_TRIES })}\n${verdicts.map((v) => cells(v).map((c) => (c.tone === 'yes' ? '🟩' : c.tone === 'near' ? '🟨' : '⬛')).join('')).join('\n')}`} />
          </div>
        </section>
      ) : (
        <section className="mb-4 flex flex-col gap-2">
          <div className="flex min-h-11 items-center justify-between text-[14px] text-ash-2">
            <span className="tnum">{g('mystery.try', { n: guesses.length + 1, max: MYSTERY_TRIES })}</span>
            {guesses.length ? <button type="button" className="min-h-11 pl-3 hover:text-chalk" onClick={() => { setGaveUp(true); persist(guesses, true); }}>{g('mystery.giveUp')}</button> : null}
          </div>
          <PersonSearch key={seed} onPick={(p) => guess(p.id)} exclude={exclude} />
        </section>
      )}
      {verdicts.length ? (
        <ol className="mb-4 flex flex-col gap-2">
          {verdicts.slice().reverse().map((v) => (
            <li key={v.id} className="animate-rise rounded-xl border border-line bg-ink-2 p-2.5">
              <p className="display mb-1.5 text-[18px] font-extrabold">{getPerson(v.id).name}</p>
              <div className="grid grid-cols-5 gap-1">
                {cells(v).map((c) => (
                  <span key={c.key} className={`flex min-h-[48px] min-w-0 flex-col items-center justify-center rounded-md px-0.5 text-center ${c.tone === 'yes' ? 'bg-win text-ink' : c.tone === 'near' ? 'bg-brass text-ink' : 'bg-ink-4 text-ash-2'}`}>
                    <span className="max-w-full truncate text-[10.5px]">{g(c.key)}</span>
                    <span className="max-w-full text-[11.5px] font-semibold leading-[1.1]">{g(c.value)}</span>
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ol>
      ) : null}
      <section className="flex flex-col gap-2">
        <h2 className="text-[14px] text-ash-2">{g('mystery.sides', { n: clues.length })}</h2>
        {clues.map((id, i) => i < shown ? <div key={id} className="animate-rise"><SideRow id={id} /></div> : (
          <div key={id} className="flex min-h-[52px] items-center gap-3 rounded-lg border border-dashed border-line-2 px-3 text-[14px] text-ash"><span className="h-8 w-1 rounded-sm bg-line-2" aria-hidden />{g('mystery.hidden')}</div>
        ))}
      </section>
    </Shell>
  );
}
