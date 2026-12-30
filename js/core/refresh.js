/**
 * Songs auffrischen: Ein fertiger Song kommt nach rund 1, 4 und 12 Wochen noch einmal zum Blindhören.
 * Gespeichert in progress[songId].refresh = [{ at, words }], eine Runde pro Eintrag.
 */
import { state, update, songProgress } from './state.js';
import { STAGES } from '../../data/achievements.js';
import { SONGS } from '../../data/songs.js';
import { normAnswer, words } from './text.js';

const DAY = 24 * 60 * 60 * 1000;
/** Abstand zur jeweils vorigen Runde in Tagen (zusammen 1, 4 und 12 Wochen) */
export const GAPS = [7, 21, 56];

/** Wann ist die nächste Runde dran? → Zeitpunkt (ms) oder null (Song nicht fertig oder alle Runden geschafft) */
export function refreshAt(p) {
  if (!p || !STAGES.every((st) => p.stages?.[st])) return null;
  const rounds = p.refresh || [];
  if (rounds.length >= GAPS.length) return null;
  const last = rounds.at(-1)?.at ?? Math.max(...STAGES.map((st) => Number(p.stages[st]) || 0));
  return last + GAPS[rounds.length] * DAY;
}

export function refreshDue(songId, now = Date.now()) {
  const at = refreshAt(state.progress[songId]);
  return at != null && at <= now;
}

/** Fällige Songs einer Sprache, der am längsten wartende zuerst. */
export function dueRefreshes(lang, now = Date.now()) {
  return SONGS.filter((s) => s.lang === lang && refreshDue(s.id, now))
    .sort((a, b) => refreshAt(state.progress[a.id]) - refreshAt(state.progress[b.id]));
}

/** Notierte Wörter, die wirklich im Songtext stehen. */
export function caughtWords(text, lyr) {
  if (!lyr || !text.trim()) return [];
  const lyricWords = new Set(lyr.lines.flatMap((l) => words(l.text).map((w) => normAnswer(w))));
  return [...new Set(normAnswer(text).split(' ').filter((w) => w.length > 1 && lyricWords.has(w)))];
}

/**
 * Runde auswerten und, falls sie fällig war, eintragen.
 * → { now, before, fresh: neu erkannte Wörter, counted, nextAt }
 */
export function finishRefresh(songId, notes, lyr, time = Date.now()) {
  const p = songProgress(songId);
  const found = caughtWords(notes, lyr);
  const before = p.refresh?.at(-1)?.words || caughtWords(p.listenNotes || '', lyr);
  const counted = refreshDue(songId, time);
  if (counted) update(() => { p.refresh = [...(p.refresh || []), { at: time, words: found }]; });
  return { now: found, before, fresh: found.filter((w) => !before.includes(w)), counted, nextAt: refreshAt(p) };
}
