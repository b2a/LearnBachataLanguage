/**
 * Schutz vor Datenverlust: dauerhaften Speicher anfragen, Sicherung herunterladen, daran erinnern.
 * Ohne diese Zusage darf der Browser die Daten bei Platzmangel oder langer Pause löschen.
 */
import { state, update, exportAll } from './state.js';
import { download } from './dom.js';

const DAY = 24 * 60 * 60 * 1000;
const REMIND_AFTER = 14 * DAY;
const SNOOZE = 7 * DAY;

/** → true (dauerhaft), false (nicht zugesagt) oder null (Browser kann das nicht) */
export async function isPersisted() {
  try { return (await navigator.storage?.persisted?.()) ?? null; } catch { return null; }
}

/** Fragt den Browser nach dauerhaftem Speicher, sobald es etwas zu verlieren gibt. */
export async function protectStorage() {
  if (!state.profile.xp && !Object.keys(state.cards).length) return null;
  try {
    if ((await isPersisted()) !== false) return await isPersisted();
    return (await navigator.storage.persist?.()) ?? null;
  } catch { return null; }
}

/** Erinnern, wenn genug Fortschritt da ist, seit der letzten Sicherung gelernt wurde und sie zu alt ist. */
export function backupDue(s = state, now = Date.now()) {
  const { last, xp, snoozed } = s.backup;
  if (s.profile.xp < 100 && Object.keys(s.cards).length < 10) return false;
  if (snoozed && now - snoozed < SNOOZE) return false;
  if (!last) return true;
  return s.profile.xp !== xp && now - last > REMIND_AFTER;
}

export function downloadBackup() {
  // Erst vermerken, dann exportieren: so steht der Zeitpunkt auch in der Datei
  update((s) => { s.backup = { last: Date.now(), xp: s.profile.xp, snoozed: null }; });
  download(`bachatalingo-${new Date().toISOString().slice(0, 10)}.json`, exportAll(), 'application/json');
}

export function snoozeBackup() {
  update((s) => { s.backup.snoozed = Date.now(); });
}
