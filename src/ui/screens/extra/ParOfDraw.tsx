import React, { useEffect, useState } from 'react';
import { MODES, byKey } from '../../../engine/index';
import { parSteps, type Par } from '../../../games/par';
import { inSlices } from '../../../shell/slices';
import { Pitch } from '../../components/Pitch';
import type { GameResult } from '../../game';
import { g } from './kit';

/** Under a result: what this XV got out of its offers, and the best that was there. */
export function ParOfDraw({ result, onCup }: { result: GameResult; onCup: () => void }) {
  const { state, lineup, plan, live } = result.session;
  const mode = MODES[state.cfg.mode];
  // a shirt-by-shirt draft or a live room does not leave the player free to choose: no par there
  const measurable = !!result.season && !mode.positionDraft && !live;
  const [par, setPar] = useState<Par | null>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!measurable) return;
    // after the score is on screen, and in slices: scrolling never waits for it
    let stop = () => {};
    const h = setTimeout(() => { stop = inSlices(parSteps(state, lineup, plan), setPar); }, 500);
    return () => { clearTimeout(h); stop(); };
  }, [measurable, state, lineup, plan]);
  return (
    <section className="mt-5 rounded-xl border border-line bg-ink-2 px-4 py-3" aria-busy={measurable && !par}>
      {measurable ? (
        <div className="flex items-center gap-4">
          <span className="display tnum min-w-[84px] text-[42px] font-black leading-none">{par ? `${par.share}%` : '…'}</span>
          <div className="min-w-0 flex-1">
            <h2 className="display text-[19px] font-extrabold">{g('par.title')}</h2>
            <p className="mt-0.5 min-h-[36px] text-[13px] leading-snug text-ash-2">{par ? (par.changed.length && par.best > par.yours ? g('par.detail', { yours: Math.round(par.yours), best: Math.round(par.best) }) : g('par.perfect')) : ''}</p>
          </div>
        </div>
      ) : null}
      <div className="flex flex-wrap gap-x-5">
        {par?.changed.length && par.best > par.yours ? <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="min-h-11 text-[14.5px] font-semibold hover:text-brass">{g(open ? 'par.hide' : 'par.show')}</button> : null}
        <button type="button" data-action="result-cup" onClick={onCup} className="min-h-11 text-left text-[14.5px] font-semibold hover:text-brass">{g('result.cup')}</button>
      </div>
      {open && par ? (
        <div className="animate-fade mt-2">
          <ul className="mb-3 flex flex-col gap-1 text-[13.5px] text-ash-2">{par.changed.map((c) => <li key={c.round}>{g('par.round', { n: c.round, better: c.better.short, picked: c.picked.short })}</li>)}</ul>
          <Pitch lineup={par.lineup} byKey={byKey} />
        </div>
      ) : null}
    </section>
  );
}
