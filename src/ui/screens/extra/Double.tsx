import React, { useEffect, useMemo, useState } from 'react';
import { MAX_GAMES, MIN_GAMES, TRAITS, choicesOf, doubleRun, meetDouble, type Choice, type Double } from '../../../games/double';
import { freshSeed } from '../../../engine/index';
import { Button } from '../../components/ui';
import { loadLogs, loadSettings } from '../../store';
import { Shell, g } from './kit';

/** Your double: what he learned from your games, how well he knows you, and a game against him. */
export function DoubleGame({ onBack, onPlay }: { onBack: () => void; onPlay: (token: string) => void }) {
  const recent = useMemo(() => loadLogs().filter((l) => l.gauntlet === undefined).slice(-MAX_GAMES).reverse().map((l) => l.token), []);
  const [state, setState] = useState<{ done: number; learned: Double | null } | null>(null);
  const [seen, setSeen] = useState(0);
  // one game per frame: the screen stays alive while he watches
  useEffect(() => {
    let stop = false, i = 0;
    const games: Choice[][] = [];
    const step = () => {
      if (stop) return;
      if (i < recent.length) {
        const c = choicesOf(recent[i++]);
        if (c) games.push(c);
        setSeen(i);
        setTimeout(step, 0);
      } else setState({ done: games.length, learned: meetDouble(games) });
    };
    setTimeout(step, 60);
    return () => { stop = true; };
  }, [recent]);
  const d = state?.learned ?? null;
  const strongest = d ? Math.max(...d.weights.map(Math.abs), 0.5) : 1;
  return (
    <Shell title={g('double.name')} onBack={onBack}>
      <p className="text-[15px] text-ash-2">{g('double.tag')}</p>
      {!state ? (
        <div className="mt-8" role="status">
          <p className="text-[15px]">{g('double.learning')}</p>
          <div className="mt-3 h-1.5 overflow-hidden rounded-sm bg-ink-4"><div className="h-full origin-left bg-brass transition-transform duration-100" style={{ transform: `scaleX(${recent.length ? seen / recent.length : 1})` }} /></div>
        </div>
      ) : !d ? (
        <p className="touchlines mt-6 rounded-xl border border-line-2 bg-ink-2 px-4 py-4 text-[16px] leading-relaxed">{g('double.need', { n: MIN_GAMES, have: state.done })}</p>
      ) : (
        <>
          <section className="touchlines mt-5 rounded-xl border border-brass/60 bg-brass/[0.06] px-4 py-4">
            {d.accuracy !== null ? (
              <>
                <h2 className="display text-[30px] font-black">{g('double.right', { n: d.accuracy })}</h2>
                <p className="mt-2 text-[13.5px] leading-snug text-ash-2">{g('double.rightNote', { c: d.chance })}</p>
              </>
            ) : <h2 className="text-[16px] leading-snug">{g('double.rightLater')}</h2>}
            <p className="mt-2 text-[13.5px]">{g('double.seen', { games: d.games, n: d.choices })}</p>
          </section>
          <h2 className="display mb-3 mt-6 text-[22px] font-extrabold">{g('double.habits')}</h2>
          <ul className="flex flex-col gap-3">
            {TRAITS.map((k, i) => ({ k, w: d.weights[i] })).sort((a, b) => b.w - a.w).map(({ k, w }) => (
              <li key={k}>
                <div className="flex items-baseline justify-between text-[15px]"><span>{g(`double.${k}`)}</span><span className="mono text-[13px] text-ash-2">{w < -0.05 ? g('double.less') : Math.round((100 * Math.max(0, w)) / strongest)}</span></div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-sm bg-ink-4" aria-hidden><div className={`h-full origin-left ${w < 0 ? 'bg-loss' : 'bg-chalk'}`} style={{ transform: `scaleX(${Math.abs(w) / strongest})` }} /></div>
              </li>
            ))}
          </ul>
          <Button variant="primary" size="lg" className="mt-7 w-full" data-action="double-play" onClick={() => { const s = loadSettings(); onPlay(doubleRun(d.weights, { seed: freshSeed(), mode: 'classic', plan: s.plan, ruleset: s.ruleset }, g('double.name'))); }}>{g('double.play')}</Button>
          <p className="mt-2 text-center text-[13px] leading-snug text-ash-2">{g('double.playNote')}</p>
        </>
      )}
      <p className="mt-6 text-[12.5px] text-ash">{g('double.private')}</p>
    </Shell>
  );
}
