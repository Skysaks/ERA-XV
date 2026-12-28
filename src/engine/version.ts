/** Bump when anything that changes draws, offers or the season model changes. Older engines stay replayable: see teamsFor(). */
export const ENGINE_VERSION = 3;
/** Engines whose links and saved games can still be replayed exactly. */
export const REPLAYABLE_ENGINES = [1, 2, 3] as const;
export const isReplayable = (e: number): boolean => (REPLAYABLE_ENGINES as readonly number[]).includes(e);
