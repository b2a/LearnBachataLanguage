/**
 * Zentraler, persistenter App-State (localStorage).
 * Lesen:     state.profile.xp
 * Schreiben: update((s) => { s.profile.xp += 10 })   → speichert + feuert 'state'
 *
 * Songtexte liegen getrennt in IndexedDB (siehe store.js), damit der Haupt-State klein bleibt.
 */
import { emit } from './events.js';
import { LYRICS, storeEntries, storeHas, storeSet, storeClear } from './store.js';

const KEY = 'bachatalingo.v1';

const DEFAULTS = () => ({
  version: 1,
  profile: {
    xp: 0,
    streak: 0,
    bestStreak: 0,
    lastDay: null,
    dailyGoal: 30,
    history: {}, // 'YYYY-MM-DD' → XP an diesem Tag
    achievements: {}, // id → Datum
    reviews: 0,
    shadowLines: 0,
  },
  progress: {}, // songId → { stages: { listen, title, read, practice, shadow }, listenNotes, mood, refresh }
  lessons: {}, // lessonId → { done, best }
  cards: {}, // cardId → Karte (siehe srs.js)
  backup: { last: null, xp: 0, snoozed: null }, // letzte Sicherung (siehe backup.js)
  settings: {
    targetLang: 'es', // Lernsprache: 'es' | 'en' | 'pt' | 'ro'
    theme: 'auto', // 'auto' | 'dark' | 'light'
    reverseCards: false,
    lyricView: 'both', // 'orig' | 'both' | 'tr'
    rate: 1,
    autoTranslate: true,
    newPerDay: 15,
    onTheGo: { rate: 0.9, repeat: 1, pause: 1, trim: true, speakDe: true, nextSong: true, awake: false, last: '' }, // Hörmodus
  },
});

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULTS();
    return merge(DEFAULTS(), JSON.parse(raw));
  } catch {
    return DEFAULTS();
  }
}

/** Tiefes Zusammenführen, damit neue Default-Felder in alten Spielständen auftauchen. */
function merge(base, saved) {
  if (typeof base !== 'object' || base === null || Array.isArray(base)) return saved ?? base;
  const out = { ...base };
  for (const [k, v] of Object.entries(saved || {})) {
    out[k] = k in base && typeof base[k] === 'object' && base[k] !== null && !Array.isArray(base[k]) && Object.keys(base[k]).length
      ? merge(base[k], v)
      : v;
  }
  return out;
}

export const state = load();

let saveTimer;
let frozen = false; // nach Import/Reset nichts mehr überschreiben, die Seite lädt gleich neu
export function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    if (frozen) return;
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (err) {
      console.warn('Speichern fehlgeschlagen', err);
      emit('storage:error', { key: KEY });
    }
  }, 50);
}

export function update(fn) {
  fn(state);
  save();
  emit('state', state);
}

export function songProgress(id) {
  if (!state.progress[id]) state.progress[id] = { stages: {} };
  return state.progress[id];
}

/** Eigene Songs und erkannte Sprachen, liegen als eigene Schlüssel in localStorage. */
const EXTRA_KEYS = ['bachatalingo.userSongs', 'bachatalingo.langOverride'];

export function exportAll() {
  const lyrics = Object.fromEntries(storeEntries(LYRICS));
  const extras = {};
  for (const k of EXTRA_KEYS) {
    const v = localStorage.getItem(k);
    if (v != null) extras[k] = v;
  }
  return JSON.stringify({ app: 'bachatalingo', exported: new Date().toISOString(), state, lyrics, extras }, null, 2);
}

/**
 * Sicherung einspielen.
 * - Vollständige Sicherung (state + lyrics): ersetzt den Spielstand.
 * - Nur-Songtexte-Sicherung (kind: 'lyrics'): ergänzt fehlende Texte, Fortschritt bleibt.
 * → { kind: 'full' | 'lyrics', added, skipped }
 */
export async function importAll(json) {
  const data = JSON.parse(json);
  if (data.app !== 'bachatalingo' || (!data.state && !data.lyrics)) throw new Error('Das ist keine Bachatalingo-Sicherung.');
  const lyricsOnly = data.kind === 'lyrics' || !data.state;
  let added = 0;
  let skipped = 0;
  for (const [k, v] of Object.entries(data.lyrics || {})) {
    if (!k.startsWith(LYRICS)) continue;
    // Bei Nur-Songtexten nichts überschreiben (eigene Sync/Übersetzung bleibt)
    if (lyricsOnly && storeHas(k)) { skipped++; continue; }
    if (!(await storeSet(k, typeof v === 'string' ? v : JSON.stringify(v)))) throw new Error('Der Browser-Speicher ist voll. Lösche alte Songtexte oder nutze einen anderen Browser.');
    added++;
  }
  if (!lyricsOnly) {
    try {
      localStorage.setItem(KEY, JSON.stringify(data.state));
      for (const k of EXTRA_KEYS) if (typeof data.extras?.[k] === 'string') localStorage.setItem(k, data.extras[k]);
    } catch { throw new Error('Der Browser-Speicher ist voll. Dein Spielstand konnte nicht geladen werden.'); }
    frozen = true;
  }
  return { kind: lyricsOnly ? 'lyrics' : 'full', added, skipped };
}

export async function resetAll() {
  frozen = true;
  const keys = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k.startsWith('bachatalingo.')) keys.push(k);
  }
  keys.forEach((k) => localStorage.removeItem(k));
  await storeClear();
}

export function todayKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
