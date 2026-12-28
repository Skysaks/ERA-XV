import React, { useDeferredValue, useEffect, useId, useMemo, useRef, useState } from 'react';
import { TEAM_BY_ID } from '../../data/index';
import { MODES, SOLO_MODES, type ModeId } from '../../engine/index';
import { ALL_SIDES, fold, rankBy, searchPersons } from '../../games/world';
import { useDialog } from '../../shell/a11y';
import { voiceAvailable } from '../../shell/voice';
import { IconButton, IconClose, IconSearch } from '../components/ui';
import { posShort, teamLabel } from '../format';
import { LANGS, t, type Lang } from '../i18n';
import type { Settings } from '../store';
import { g, type ExtraScreen } from './extra/kit';

interface Item { id: string; name: string; kind: string; note?: string; also?: string; run: () => void; /** settings switch in place */ stay?: boolean }
const LANG_NAMES: Record<Lang, string> = { fr: 'Français', en: 'English', es: 'Español' };

/** One field for everything: players, sides, modes, games and settings. Ctrl/⌘ K or "/" from any screen without a draft. */
export function Palette({ onClose, settings, onSettings, lang, setLang, onMode, onExtra, onPlayer, onSide, onOpen }: {
  onClose: () => void; settings: Settings; onSettings: (patch: Partial<Settings>) => void; lang: Lang; setLang: (l: Lang) => void;
  onMode: (m: ModeId) => void; onExtra: (s: ExtraScreen) => void; onPlayer: (key: string) => void; onSide: (id: string) => void; onOpen: (s: 'school' | 'settings' | 'profile' | 'clubhouse' | 'archives') => void;
}) {
  const [q, setQ] = useState('');
  const query = useDeferredValue(q);
  const [at, setAt] = useState(0);
  const box = useRef<HTMLDivElement>(null), list = useRef<HTMLUListElement>(null);
  const id = useId();
  useDialog(box, true, onClose);
  const sides = useMemo(() => ALL_SIDES.map((s) => ({ s, text: `${teamLabel(s)} ${s.name}` })), []);

  const fixed = useMemo<Item[]>(() => {
    const set = g('find.setting'), onOff = (v: boolean) => g(v ? 'find.on' : 'find.off');
    const mode = (m: ModeId): Item => ({ id: `m-${m}`, name: t(`mode.${m}.name`), kind: g('find.mode'), run: () => onMode(m) });
    const first: ModeId[] = ['classic', 'daily', 'weekly'];
    return [
      ...first.map(mode),
      ...(['dynasty', 'double', 'cup', 'clash', 'thread', 'mystery', 'tee'] as const).map((x) => ({ id: `x-${x}`, name: g(`${x}.name`), kind: g('find.game'), run: () => onExtra({ id: x }) })),
      ...SOLO_MODES.filter((m) => !first.includes(m) && !MODES[m].param).map(mode),
      { id: 'o-archives', name: t('archives.title'), kind: g('find.go'), run: () => onOpen('archives') },
      { id: 'o-clubhouse', name: t('club.title'), kind: g('find.go'), run: () => onOpen('clubhouse') },
      { id: 'o-school', name: t('school.title'), kind: g('find.go'), run: () => onOpen('school') },
      { id: 'o-profile', name: t('profile.title'), kind: g('find.go'), run: () => onOpen('profile') },
      { id: 'o-settings', name: t('settings.title'), kind: g('find.go'), run: () => onOpen('settings') },
      { id: 's-contrast', name: g('find.contrast'), kind: set, note: onOff(settings.contrast), stay: true, run: () => onSettings({ contrast: !settings.contrast }) },
      { id: 's-text', name: g('find.largeText'), kind: set, note: onOff(settings.largeText), stay: true, run: () => onSettings({ largeText: !settings.largeText }) },
      ...(voiceAvailable() ? [{ id: 's-voice', name: g('find.voice'), kind: set, note: onOff(settings.voice), stay: true, run: () => onSettings({ voice: !settings.voice }) }] : []),
      ...LANGS.filter((l) => l !== lang).map((l) => ({ id: `l-${l}`, name: LANG_NAMES[l], kind: set, also: 'langue language idioma', run: () => setLang(l) })),
    ];
  }, [settings, lang, setLang, onSettings, onMode, onExtra, onOpen]);

  const items = useMemo<Item[]>(() => {
    const f = fold(query).trim();
    if (!f) return fixed.slice(0, 10);
    const hit = fixed.filter((x) => fold(`${x.name} ${x.also ?? ''}`).split(/\s+/).some((w) => w.startsWith(f)) || fold(x.name).includes(f)).slice(0, 5);
    if (f.length < 2) return hit;
    const people = searchPersons(f, 7).map((p) => ({ id: `p-${p.id}`, name: p.name, kind: g('find.player'), note: `${posShort(p.pos)} · ${p.peak}`, run: () => onPlayer(p.versions.reduce((a, b) => (b.rating > a.rating ? b : a)).key) }));
    const teams = rankBy(sides, f, (x) => x.text, (x) => (x.s.titles?.length ?? 0) * 100 + x.s.years[0], 6).map(({ s }) => ({ id: `t-${s.id}`, name: teamLabel(s), kind: g('find.side'), run: () => onSide(s.id) }));
    return [...hit, ...(teams.some((x) => fold(x.name).startsWith(f)) ? [...teams, ...people] : [...people, ...teams])];
  }, [query, fixed, sides, onPlayer, onSide]);

  const cursor = Math.min(at, Math.max(0, items.length - 1));
  useEffect(() => { list.current?.children[cursor]?.scrollIntoView({ block: 'nearest' }); }, [cursor, items]);
  const run = (x?: Item) => { if (!x) return; if (!x.stay) onClose(); x.run(); };

  return (
    <div className="fixed inset-0 z-50 flex justify-center px-3 pt-[max(12px,env(safe-area-inset-top))] sm:pt-[12vh]" role="dialog" aria-modal="true" aria-label={g('find.title')}>
      <button type="button" tabIndex={-1} aria-hidden className="animate-fade absolute inset-0 bg-[#020605]/80" onClick={onClose} />
      <div ref={box} tabIndex={-1} className="animate-rise relative flex max-h-[min(620px,80dvh)] w-full max-w-[560px] flex-col self-start overflow-hidden rounded-2xl border border-line-2 bg-ink-2 outline-none">
        <div className="flex items-center gap-3 border-b border-line px-4 focus-within:border-brass/60">
          <IconSearch className="h-5 w-5 shrink-0 text-ash-2" />
          <input data-autofocus value={q} onChange={(e) => { setQ(e.target.value); setAt(0); }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (items.length) setAt((cursor + (e.key === 'ArrowDown' ? 1 : items.length - 1)) % items.length); }
              else if (e.key === 'Enter') { e.preventDefault(); run(items[cursor]); }
            }}
            role="combobox" aria-expanded={items.length > 0} aria-controls={`${id}-list`} aria-activedescendant={items.length ? `${id}-${cursor}` : undefined} aria-autocomplete="list"
            aria-label={g('find.label')} placeholder={g('find.label')} autoComplete="off" autoCorrect="off" spellCheck={false} enterKeyHint="go"
            className="h-14 min-w-0 flex-1 bg-transparent text-[17px] text-chalk !outline-none placeholder:text-ash" />
          <IconButton label={t('common.close')} onClick={onClose} className="-mr-2 shrink-0"><IconClose /></IconButton>
        </div>
        <ul ref={list} id={`${id}-list`} role="listbox" aria-label={g('find.title')} className="min-h-0 flex-1 overflow-y-auto overscroll-contain py-1.5">
          {items.map((x, i) => (
            <li key={x.id} id={`${id}-${i}`} role="option" aria-selected={i === cursor} data-find={x.id} onPointerMove={() => i !== cursor && setAt(i)} onClick={() => run(x)}
              className={`mx-1.5 flex min-h-12 cursor-pointer items-center gap-3 rounded-lg px-3 ${i === cursor ? 'bg-chalk/[0.09]' : ''}`}>
              {x.id.startsWith('t-') ? <span className="h-6 w-[3px] shrink-0 rounded-sm" style={{ background: TEAM_BY_ID.get(x.id.slice(2))!.color }} aria-hidden /> : null}
              <span className="display min-w-0 flex-1 truncate py-1 text-[19px] font-bold">{x.name}</span>
              {x.note ? <span className="tnum shrink-0 text-[13px]">{x.note}</span> : null}
              <span className="shrink-0 text-[12px] text-ash">{x.kind}</span>
            </li>
          ))}
        </ul>
        {!items.length ? <p className="px-4 pb-4 text-[14px] text-ash-2">{g('find.none')}</p> : null}
        <p className="hidden border-t border-line px-4 py-2 text-[12px] text-ash sm:block">{g('find.keys')}</p>
        <p className="sr-only" role="status">{q ? g('find.count', { n: items.length }) : ''}</p>
      </div>
    </div>
  );
}
