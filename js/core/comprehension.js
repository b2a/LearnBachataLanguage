/**
 * Verständlichkeit: Wie viel Prozent der Wörter eines Songtexts kennst du schon?
 * Als bekannt gelten häufige Funktionswörter und alle Karten, die du mindestens einmal wiederholt hast.
 * Gezählt werden alle Wörter im Text (Wiederholungen inklusive), denn so hörst du den Song auch.
 */
import { stopsFor } from '../../data/dictionary.js';
import { state } from './state.js';
import { on } from './events.js';
import { getLyrics } from './lyrics.js';
import { baseForm } from './lexicon.js';
import { words, normWord } from './text.js';

const INTERJECTION = /^(o+h+|a+h+|yeah+|hey+|la|na|uh+|woah+|whoa+|m+|ay+|eh+|ha+)$/i;
const counts = new Map(); // songId → { total, bases: Map(grundform → Anzahl) }
on('lyrics', ({ songId }) => counts.delete(songId));

/** Text → { total, bases } (ohne Karten, daher zwischenspeicherbar) */
export function countBases(lyr, lang) {
  const bases = new Map();
  let total = 0;
  for (const l of lyr?.lines || []) {
    for (const w of words(l.text)) {
      const n = normWord(w);
      if (!n || INTERJECTION.test(n)) continue;
      total += 1;
      const b = stopsFor(lang).has(n) ? '' : baseForm(n, lang); // '' = Funktionswort, immer bekannt
      bases.set(b, (bases.get(b) || 0) + 1);
    }
  }
  return { total, bases };
}

/** Grundformen, die du durch Wiederholen gelernt hast. */
export function knownBases(cards, lang) {
  const set = new Set(['']);
  for (const c of Object.values(cards)) {
    if (c.reverse || c.lang !== lang || c.state === 'new') continue;
    for (const w of words(c.front)) set.add(baseForm(w, lang));
  }
  return set;
}

export function shareKnown({ total, bases }, known) {
  if (total < 20) return null; // zu wenig Text für eine sinnvolle Zahl
  let n = 0;
  for (const [b, c] of bases) if (known.has(b)) n += c;
  return n / total;
}

/** Map songId → 0..1 (oder null ohne Songtext) für viele Songs auf einmal. */
export function comprehension(songs) {
  const known = {};
  return new Map(songs.map((s) => {
    const key = `${s.id}|${s.lang}`;
    let entry = counts.get(s.id);
    if (entry?.key !== key) {
      const lyr = getLyrics(s.id);
      if (!lyr) return [s.id, null];
      entry = { key, ...countBases(lyr, s.lang) };
      counts.set(s.id, entry);
    }
    known[s.lang] ??= knownBases(state.cards, s.lang);
    return [s.id, shareKnown(entry, known[s.lang])];
  }));
}

/** Absteigend nach Verständlichkeit, Songs ohne Wert ans Ende (Reihenfolge sonst unverändert). */
export function byComprehension(songs, map = comprehension(songs)) {
  return [...songs].sort((a, b) => (map.get(b.id) ?? -1) - (map.get(a.id) ?? -1));
}

export const pctLabel = (x) => `${Math.round(x * 100)} %`;
