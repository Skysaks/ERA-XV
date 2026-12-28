import React, { useId, useMemo, useRef, useState } from 'react';
import { TEAM_BY_ID, type TeamEra } from '../../../data/index';
import { gameText, type GameKey } from '../../../games/i18n';
import { ALL_SIDES, fold, rankBy, searchPersons, spanOf, type Person } from '../../../games/world';
import { ME, type Fifteen, type Match } from '../../../games/match';
import type { ExtraStore } from '../../../games/store';
import { IconArrow, IconBack, IconButton, Screen, copyText, useToast, Button } from '../../components/ui';
import { posShort, teamLabel, teamName } from '../../format';
import { fmtDate, lang } from '../../i18n';

export type ExtraScreen = { id: 'hub' } | { id: 'thread' } | { id: 'mystery' } | { id: 'tee' } | { id: 'dynasty' } | { id: 'cup' } | { id: 'double' } | { id: 'clash'; b?: string };
export type Update = (fn: (s: ExtraStore) => ExtraStore) => void;
export interface GameProps { onBack: () => void; store: ExtraStore; update: Update; today: string; mine: Fifteen | null }

export const g = (key: GameKey, vars?: Record<string, string | number>) => gameText(lang(), key, vars);
export const sideName = (id: string) => (id === ME ? g('mine') : teamLabel(TEAM_BY_ID.get(id)!).replace('–', '\u2060–\u2060')); // a span of years never breaks at its dash
export const dayLabel = (day: string) => fmtDate(new Date(`${day}T12:00:00Z`), { day: 'numeric', month: 'short' });

export function Shell({ title, onBack, right, wide = false, children }: { title: string; onBack: () => void; right?: React.ReactNode; wide?: boolean; children: React.ReactNode }) {
  return (
    <Screen wide={wide}>
      <div className="mb-3 flex min-h-12 items-center gap-1">
        <IconButton label={g('back')} onClick={onBack} className="-ml-2.5"><IconBack className="h-6 w-6" /></IconButton>
        <h1 className="display min-w-0 flex-1 text-[28px] font-extrabold leading-none">{title}</h1>
        {right ? <span className="mono shrink-0 text-[12px] text-ash">{right}</span> : null}
      </div>
      {children}
    </Screen>
  );
}

const ROW = 'flex min-h-[52px] w-full min-w-0 items-center gap-3 rounded-lg border border-line bg-ink-2 px-3 py-1.5 text-left';
/** A team-era: its colour as a thin stripe, its name, and whatever sits on the right. */
export function SideRow({ id, onClick, right, sub, big }: { id: string; onClick?: () => void; right?: React.ReactNode; sub?: React.ReactNode; big?: boolean }) {
  const team = id === ME ? null : TEAM_BY_ID.get(id)!;
  const body = (
    <>
      <span className="h-8 w-1 shrink-0 rounded-sm" style={{ background: team?.color ?? 'var(--color-brass)' }} aria-hidden />
      <span className="min-w-0 flex-1">
        <span className={`display block break-words font-extrabold leading-[1.05] ${big ? 'text-[23px]' : 'text-[19px]'}`}>{team ? teamName(team) : g('mine')} {team ? <span className="whitespace-nowrap text-ash-2">{team.era}</span> : null}</span>
        {sub ? <span className="block text-[12.5px] leading-snug text-ash">{sub}</span> : null}
      </span>
      {right}
    </>
  );
  return onClick ? <button type="button" onClick={onClick} className={`${ROW} transition hover:border-line-2`}>{body}</button> : <div className={ROW}>{body}</div>;
}

export function PersonRow({ p, onClick }: { p: Person; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className={`${ROW} min-h-12 transition hover:border-line-2`}>
      <span className="mono w-9 shrink-0 text-[12px] text-ash">{posShort(p.pos)}</span>
      <span className="display min-w-0 flex-1 break-words text-[18px] font-extrabold leading-tight">{p.name}</span>
      <span className="display tnum shrink-0 text-[20px] font-black text-chalk/85">{p.peak}</span>
    </button>
  );
}

/** Search field with keyboard selection. `find` returns the rows for a query. */
function SearchBox<T>({ label, find, keyOf, textOf, metaOf, onPick }: { label: string; find: (q: string) => T[]; keyOf: (x: T) => string; textOf: (x: T) => string; metaOf?: (x: T) => string; onPick: (x: T) => void }) {
  const [q, setQ] = useState('');
  const [at, setAt] = useState(0);
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const on = fold(q).trim().length >= 2;
  const rows = useMemo(() => (on ? find(q) : []), [q, on, find]);
  const pick = (x: T) => { setQ(''); setAt(0); onPick(x); input.current?.focus({ preventScroll: true }); };
  return (
    <div className="flex flex-col gap-1.5">
      <input ref={input} type="text" value={q} role="combobox" aria-expanded={rows.length > 0} aria-controls={id} aria-autocomplete="list" aria-activedescendant={rows[at] ? `${id}-${at}` : undefined}
        aria-label={label} placeholder={label} autoComplete="off" autoCorrect="off" spellCheck={false} enterKeyHint="search"
        onChange={(e) => { setQ(e.target.value); setAt(0); }}
        onKeyDown={(e) => {
          if (e.key === 'Escape') { setQ(''); return; }
          const move = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
          const hit = e.key === 'Enter' ? rows[at] : undefined;
          if (!move && !hit) return;
          e.preventDefault();
          if (hit) pick(hit); else setAt((n) => Math.max(0, Math.min(rows.length - 1, n + move)));
        }}
        className="h-[52px] w-full rounded-lg border border-line-2 bg-ink px-4 text-[16px] text-chalk placeholder:text-ash focus:border-brass focus:outline-none" />
      {on ? (
        <ul id={id} role="listbox" aria-label={label} className="overflow-hidden rounded-lg border border-line-2 bg-ink-2">
          {rows.map((x, i) => (
            <li key={keyOf(x)} id={`${id}-${i}`} role="option" aria-selected={i === at}>
              <button type="button" tabIndex={-1} onClick={() => pick(x)} className={`flex min-h-11 w-full items-center justify-between gap-3 px-4 py-1.5 text-left text-[15px] ${i === at ? 'bg-ink-4' : 'hover:bg-ink-3'}`}>
                <span className="min-w-0 break-words">{textOf(x)}</span>
                {metaOf ? <span className="mono shrink-0 text-[12px] text-ash">{metaOf(x)}</span> : null}
              </button>
            </li>
          ))}
          {rows.length === 0 ? <li className="px-4 py-3 text-[13px] text-ash">{g('search.none')}</li> : null}
        </ul>
      ) : null}
    </div>
  );
}
/** Years, not teams: namesakes can be told apart without giving a career away. */
export function PersonSearch({ onPick, exclude }: { onPick: (p: Person) => void; exclude: ReadonlySet<string> }) {
  const find = useMemo(() => (q: string) => searchPersons(q, 14).filter((p) => !exclude.has(p.id)).slice(0, 7), [exclude]);
  return <SearchBox label={g('search.player')} find={find} keyOf={(p) => p.id} textOf={(p) => p.name} metaOf={(p) => { const [a, b] = spanOf(p); return `${posShort(p.pos)} ${a === b ? a : `${a}–${b}`}`; }} onPick={onPick} />;
}
export function SideSearch({ onPick, filter }: { onPick: (id: string) => void; filter?: (t: TeamEra) => boolean }) {
  const find = useMemo(() => {
    const items = ALL_SIDES.filter((x) => !filter || filter(x)).map((x) => ({ id: x.id, text: `${teamLabel(x)} ${x.name}`, w: (x.titles?.length ?? 0) * 100 + x.mid }));
    return (q: string) => rankBy(items, q, (x) => x.text, (x) => x.w, 8);
  }, [filter]);
  return <SearchBox label={g('search.side')} find={find} keyOf={(x) => x.id} textOf={(x) => sideName(x.id)} onPick={(x) => onPick(x.id)} />;
}

/** Shares through the system sheet, or copies. */
export function ShareButton({ text, className = '' }: { text: () => string; className?: string }) {
  const toast = useToast();
  const run = async () => {
    const body = text().replace(/\u2060/g, '');
    try { if (navigator.share) { await navigator.share({ text: body }); return; } } catch (e) { if ((e as Error).name === 'AbortError') return; }
    if (await copyText(body)) toast(g('copied'));
  };
  return <Button className={className} onClick={() => void run()}>{g('share')}</Button>;
}

export function ScoreNote({ m }: { m: Match }) {
  if (m.res.kc) return <>{g('kicks', { a: m.res.kc[0], b: m.res.kc[1] })}</>;
  return m.res.et ? <>{g('aet')}</> : null;
}
const triesOf = (m: Match, s: 0 | 1) => {
  const by = new Map<string, number[]>();
  for (const x of m.tries) if (x.side === s) by.set(x.scorer, [...(by.get(x.scorer) ?? []), x.minute]);
  return [...by].map(([n, mins]) => `${n} ${mins.map((k) => `${k}'`).join(', ')}`);
};
const lineOf = (x: { tries: number; cons: number; pens: number; drops: number }) => g('match.line', { t: x.tries, c: x.cons, p: x.pens, d: x.drops ? g('match.drops', { n: x.drops }) : '' });
export function MatchCard({ m, a, b, tone }: { m: Match; a: string; b: string; tone?: 'win' | 'loss' }) {
  return (
    <div className={`rounded-xl border bg-ink-2 px-3 py-3 ${tone === 'win' ? 'border-win/45' : tone === 'loss' ? 'border-loss/45' : 'border-line-2'}`}>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 min-[380px]:gap-3">
        <span className={`display min-w-0 text-[15px] min-[380px]:text-[18px] font-extrabold leading-[1.02] [overflow-wrap:anywhere] ${m.winner === 1 ? 'text-ash-2' : ''}`}>{a}</span>
        <span className="flex flex-col items-center">
          <span className="display tnum whitespace-nowrap text-[32px] font-black leading-none min-[380px]:text-[36px]">{m.score[0]}–{m.score[1]}</span>
          <span className="text-[11.5px] text-ash-2"><ScoreNote m={m} /></span>
        </span>
        <span className={`display min-w-0 text-right text-[15px] min-[380px]:text-[18px] font-extrabold leading-[1.02] [overflow-wrap:anywhere] ${m.winner === 0 ? 'text-ash-2' : ''}`}>{b}</span>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-3 text-[12.5px] leading-snug text-ash-2">
        {([0, 1] as const).map((s) => (
          <ul key={s} className={s ? 'text-right' : ''}>
            <li className="mono text-[11px] text-ash">{lineOf(s ? m.res.away : m.res.home)}</li>
            {triesOf(m, s).map((x) => <li key={x} className="tnum">{x}</li>)}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function NavRow({ title, sub, note, onClick, id }: { title: string; sub: string; note?: string; onClick: () => void; id: string }) {
  return (
    <button type="button" data-extra={id} onClick={onClick} className="group flex min-h-[76px] w-full items-center gap-3 py-3 text-left">
      <span className="min-w-0 flex-1">
        <span className="display block text-[25px] font-black leading-none group-hover:text-brass">{title}</span>
        <span className="mt-1 block text-[13.5px] leading-snug text-ash-2">{sub}</span>
      </span>
      {note ? <span className="max-w-[34%] shrink-0 text-right text-[12.5px] leading-tight text-chalk">{note}</span> : null}
      <IconArrow className="h-5 w-5 shrink-0 text-ash-2" />
    </button>
  );
}
