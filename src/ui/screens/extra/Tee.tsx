import React, { useEffect, useMemo, useRef, useState } from 'react';
import { TEAM_BY_ID } from '../../../data/index';
import { freshSeed } from '../../../engine/index';
import type { GameKey } from '../../../games/i18n';
import { FORGIVE, KICKS, distanceOf, powerOf, spotsOf, strike, sweepOf, teeKicker, windowOf, worthOf, type Kick, type Outcome, type Spot } from '../../../games/tee';
import { Button } from '../../components/ui';
import { teamLabel } from '../../format';
import { haptic } from '../../feel';
import { fmtNumber } from '../../i18n';
import { ShareButton, Shell, dayLabel, g, type GameProps } from './kit';

/** Degrees shown on each side of the posts. */
const RANGE = 13;
type Phase = 'ready' | 'line' | 'length' | 'flight' | 'done';
/** A pointer going back and forth: 0…1 from the time since it started. */
const swing = (t: number, period: number) => { const x = (t / period) % 2; return x < 1 ? x : 2 - x; };
const X = (deg: number) => 50 + (deg / RANGE) * 46;

export function Tee({ onBack, store, update, today }: GameProps) {
  const [seed, setSeed] = useState(() => (store.tee[today] ? `${freshSeed()}` : `day-${today}`));
  const daily = seed === `day-${today}`;
  const spots = useMemo(() => spotsOf(seed), [seed]);
  const kicker = useMemo(() => teeKicker(seed), [seed]);
  const gk = kicker.attrs.goalKick;
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<Phase>('ready');
  const [now, setNow] = useState(0);
  const [kick, setKick] = useState<Kick>({ aim: 0, power: 0 });
  const [results, setResults] = useState<Outcome[]>([]);
  const t0 = useRef(0);
  const s = spots[Math.min(i, KICKS - 1)];
  const period = sweepOf(gk, i);
  const over = results.length >= KICKS && phase === 'done' && i >= KICKS;

  useEffect(() => {
    if (phase !== 'line' && phase !== 'length' && phase !== 'flight') return;
    t0.current = performance.now();
    let id = 0;
    const tick = () => {
      const t = (performance.now() - t0.current) / 1000;
      setNow(t);
      if (phase === 'flight' && t > 0.95) { setPhase('done'); return; }
      id = requestAnimationFrame(tick);
    };
    setNow(0);
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [phase, i]);

  const at = () => (performance.now() - t0.current) / 1000;
  const tap = () => {
    if (phase === 'ready') setPhase('line');
    else if (phase === 'line') { setKick({ aim: (swing(at(), period) * 2 - 1) * RANGE, power: 0 }); haptic('pick'); setPhase('length'); }
    else if (phase === 'length') {
      const k = { aim: kick.aim, power: swing(at(), period * 0.92) };
      const o = strike(s, k, gk);
      const next = [...results, o];
      setKick(k); setResults(next); haptic('pick'); setPhase('flight');
      if (next.length === KICKS) {
        const points = next.reduce((a, x, n) => a + (x.good ? worthOf(spots[n]) : 0), 0);
        update((st) => ({ ...st, teeBest: Math.max(st.teeBest, points), tee: daily && !st.tee[today] ? { ...st.tee, [today]: { points, made: next.filter((x) => x.good).length, kicks: next.map((x) => x.good) } } : st.tee }));
      }
    } else if (phase === 'done') { setI(i + 1); if (i + 1 < KICKS) setPhase('line'); }
  };
  const again = () => { setSeed(`${freshSeed()}`); setI(0); setResults([]); setPhase('ready'); };

  const last = results[i];
  const points = results.reduce((a, x, n) => a + (x.good ? worthOf(spots[n]) : 0), 0);
  const made = results.filter((x) => x.good).length;
  const verdict = last ? g(last.good ? (last.post ? 'tee.goodPost' : 'tee.good') : last.post ? 'tee.missPost' : last.miss === 'short' ? 'tee.missShort' : last.miss === 'left' ? 'tee.missLeft' : 'tee.missRight') : '';
  const label: Record<Phase, GameKey> = { ready: 'tee.start', line: 'tee.line', length: 'tee.length', flight: 'tee.length', done: i + 1 < KICKS ? 'tee.next' : 'tee.finish' };

  return (
    <Shell title={g('tee.name')} onBack={onBack} right={daily ? dayLabel(today) : undefined}>
      <p className="text-[14px] text-ash-2">{g('tee.kicker', { name: kicker.name, team: teamLabel(TEAM_BY_ID.get(kicker.teamEra)!) })} · <span className="tnum text-chalk">{g('tee.rating', { n: gk })}</span></p>
      <ol className="mt-3 grid grid-cols-6 gap-1.5" aria-label={g('tee.total', { made, max: KICKS, n: points })}>
        {spots.map((x, n) => {
          const r = phase === 'flight' && n === i ? undefined : results[n];
          return (
            <li key={n} className={`flex min-h-12 flex-col items-center justify-center rounded-md border ${r ? (r.good ? 'border-win/60 bg-win/15 text-win' : 'border-loss/60 bg-loss/10 text-loss') : n === i && !over ? 'border-brass text-brass' : 'border-line text-ash'}`}>
              <span className="display tnum text-[17px] font-extrabold leading-none">{r ? (r.good ? `+${worthOf(x)}` : '✕') : worthOf(x)}</span>
              <span className="mono mt-0.5 text-[10.5px]">{Math.round(distanceOf(x))} m</span>
            </li>
          );
        })}
      </ol>

      {over ? (
        <section className="animate-pop mt-4 rounded-xl border border-line-2 bg-ink-2 px-4 py-5 text-center">
          <p className="display tnum text-[76px] font-black leading-[0.85] text-brass">{points}</p>
          <p className="mt-2 text-[15px] text-ash-2">{g('tee.total', { made, max: KICKS, n: points })}</p>
          <p className="mono mt-1 text-[12.5px] text-ash">{g('hub.best', { n: Math.max(store.teeBest, points) })}</p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Button variant="primary" onClick={again}>{g('tee.again')}</Button>
            <ShareButton text={() => g('tee.share', { day: daily ? dayLabel(today) : '', line: results.map((x) => (x.good ? '🟩' : '🟥')).join(''), n: points })} />
          </div>
        </section>
      ) : (
        <>
          <button type="button" onClick={tap} disabled={phase === 'flight'} aria-label={g(label[phase])} className="touch-manipulation mt-3 block w-full select-none overflow-hidden rounded-xl border border-line-2 text-left">
            <Scene s={s} gk={gk} phase={phase} now={now} period={period} kick={kick} out={last} />
          </button>
          <div className="mt-2 flex items-center justify-between gap-3 text-[14px]">
            <span className="text-ash-2">{g('tee.spot', { m: Math.round(distanceOf(s)) })}, {s.side < -1 ? g('tee.left') : s.side > 1 ? g('tee.right') : g('tee.front')}</span>
            <span className="tnum font-semibold">{s.wind < 0 ? '← ' : ''}{g('tee.wind', { n: fmtNumber(Math.abs(s.wind)) })}{s.wind > 0 ? ' →' : ''}</span>
          </div>
          <p role="status" className={`display mt-2 min-h-[34px] text-[30px] font-black ${last && phase === 'done' ? (last.good ? 'text-win' : 'text-loss') : 'text-ash'}`}>{phase === 'done' ? verdict : ''}</p>
          <Button variant="primary" size="lg" className="mt-1 w-full" onClick={tap} disabled={phase === 'flight'}>{g(label[phase])}</Button>
          {i === 0 && phase !== 'done' ? <p className="mt-3 text-[13.5px] text-ash-2">{g('tee.how')}</p> : null}
        </>
      )}
    </Shell>
  );
}

/** The posts at their true angular width: far or wide means narrow. The pointer, then the gauge, then the flight. */
function Scene({ s, gk, phase, now, period, kick, out }: { s: Spot; gk: number; phase: Phase; now: number; period: number; kick: Kick; out?: Outcome }) {
  const half = windowOf(s), need = powerOf(s);
  const l = X(-half), r = X(half);
  const aim = phase === 'line' ? (swing(now, period) * 2 - 1) * RANGE : kick.aim;
  const pw = phase === 'length' ? swing(now, period * 0.92) : kick.power;
  const showAim = phase !== 'ready';
  const showPower = phase === 'length' || phase === 'flight' || phase === 'done';
  const f = phase === 'flight' ? Math.min(1, now / 0.9) : 1;
  const landed = (phase === 'flight' || phase === 'done') && out;
  const short = out?.miss === 'short';
  const bx = landed ? 50 + (X(kick.aim) - 50) * f + (X(out.off) - X(kick.aim)) * f * f : 50;
  const top = short ? 33 : 13;
  const by = landed ? 74 + (top - 74) * Math.sin((f * Math.PI) / 2) + (short ? 10 * f * f : 0) : 74;
  const zone = Math.max(0, need - 0.02 - FORGIVE(gk) * 0.03);
  return (
    <svg viewBox="0 0 100 82" className="block w-full" role="img" aria-label={g('tee.goal')}>
      <rect width="100" height="40" fill="var(--color-ink-3)" />
      <rect y="40" width="100" height="42" fill="var(--color-pitch)" />
      {[43, 48, 56, 68].map((y, k) => <rect key={y} y={y} width="100" height={[2.4, 4, 6, 8][k]} fill="var(--color-pitch-2)" opacity="0.7" />)}
      <line x1="0" x2="100" y1="41" y2="41" stroke="var(--color-chalk)" strokeOpacity="0.45" strokeWidth="0.4" />
      <g stroke="var(--color-chalk)" strokeWidth="0.95" strokeLinecap="round" fill="none">
        <path d={`M${l} 41V6M${r} 41V6M${l} 29.5H${r}`} />
      </g>
      {/* flags on the posts lean with the wind */}
      {[l, r].map((x) => <path key={x} d={`M${x} 6l${s.wind * 0.9} 1.1 ${-s.wind * 0.9} 1.6z`} fill="var(--color-brass)" />)}
      {showAim ? (
        <g opacity={phase === 'done' ? 0.45 : 1}>
          <line x1="50" y1="74" x2={X(aim)} y2="29.5" stroke="var(--color-brass)" strokeWidth="0.5" strokeDasharray="1.4 1.4" />
          <circle cx={X(aim)} cy="29.5" r="1.9" fill="none" stroke="var(--color-brass)" strokeWidth="0.8" />
        </g>
      ) : null}
      {showPower ? (
        <g>
          <rect x="93" y="45" width="3.6" height="33" rx="1.2" fill="var(--color-ink)" />
          <rect x="93" y={78 - 33 * Math.min(1, need + 0.14)} width="3.6" height={33 * (Math.min(1, need + 0.14) - zone)} fill="var(--color-win)" opacity="0.75" />
          <rect x="91.6" y={78 - 33 * pw - 0.6} width="6.4" height="1.2" rx="0.5" fill="var(--color-chalk)" />
        </g>
      ) : null}
      <ellipse cx="50" cy="78" rx="3.4" ry="0.9" fill="var(--color-ink)" opacity="0.6" />
      <ellipse cx={bx} cy={by} rx={landed ? 2.5 - 1.5 * f : 2.5} ry={landed ? 3.7 - 2.3 * f : 3.7} transform={landed ? `rotate(${f * 540} ${bx} ${by})` : undefined} fill="var(--color-chalk)" stroke="var(--color-ink)" strokeWidth="0.4" />
    </svg>
  );
}
