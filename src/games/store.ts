/** Third Half progress: this device only, under its own keys so it can never damage the main profile. */
import { dynastyValid, type Dynasty } from './dynasty';
import { load, save } from '../ui/store';

export interface ThreadDay { links: number; par: number; hinted: boolean }
export interface MysteryDay { guesses: string[]; won: boolean; over: boolean }
export interface TeeDay { points: number; made: number; kicks: boolean[] }
export interface ExtraStore {
  v: 1;
  thread: Record<string, ThreadDay>;
  mystery: Record<string, MysteryDay>;
  tee: Record<string, TeeDay>;
  teeBest: number;
  dynasty: { best: number; complete: number; current: Dynasty | null };
  cup: { played: number; won: number; best: number };
}
export const emptyExtra = (): ExtraStore => ({ v: 1, thread: {}, mystery: {}, tee: {}, teeBest: 0, dynasty: { best: 0, complete: 0, current: null }, cup: { played: 0, won: 0, best: -1 } });

export function parseExtra(x: unknown): ExtraStore {
  const base = emptyExtra();
  const s = x as Partial<ExtraStore> | null;
  if (!s || typeof s !== 'object' || s.v !== 1) return base;
  const dynasty = { ...base.dynasty, ...s.dynasty };
  if (!dynastyValid(dynasty.current)) dynasty.current = null;
  return { v: 1, thread: { ...s.thread }, mystery: { ...s.mystery }, tee: { ...s.tee }, teeBest: Number(s.teeBest) || 0, dynasty, cup: { ...base.cup, ...s.cup } };
}
export const loadExtra = (): ExtraStore => parseExtra(load<unknown>('extra', null));
/** Keeps the last 60 days of each daily: enough for any streak shown. */
const trim = <T,>(days: Record<string, T>): Record<string, T> => Object.fromEntries(Object.entries(days).sort(([a], [b]) => (a < b ? 1 : -1)).slice(0, 60));
export const saveExtra = (s: ExtraStore): void => save('extra', { ...s, thread: trim(s.thread), mystery: trim(s.mystery), tee: trim(s.tee) });

/** Consecutive days done, ending today or yesterday. */
export function streak(done: (day: string) => boolean, today: string): number {
  const at = (n: number) => new Date(Date.parse(`${today}T00:00:00Z`) - n * 86400000).toISOString().slice(0, 10);
  let i = done(today) ? 0 : 1;
  const start = i;
  while (done(at(i))) i++;
  return i - start;
}
