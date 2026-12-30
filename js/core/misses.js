/**
 * Fehler werden zu Karten: ermittelt, welche Wörter in einer Übung gefehlt haben.
 * Übungen aus generate.js tragen dafür ein Feld `learn` (ohne `learn` wird nichts gesammelt):
 *   { front, back }        feste Vokabel (Auswahl, Hören)
 *   { word }               einzelnes Wort (Lückentext)
 *   { example, … }         die gefehlten Wörter meldet check() als `missed` (Diktat, Rückübersetzung, Paare)
 * Dazu optional example, exampleTr und songId für die Karte.
 */
import { update } from './state.js';
import { findCard } from './deck.js';
import { bringForward } from './srs.js';
import { lookupOffline } from './lexicon.js';
import { stopsFor } from '../../data/dictionary.js';
import { normWord } from './text.js';

const INTERJECTION = /^(o+h+|a+h+|yeah+|hey+|la|na|uh+|woah+|whoa+|m+|ay+|eh+|ha+)$/i;
const PER_LINE = 3; // ein misslungenes Diktat soll den Stapel nicht fluten

/** → [{ front, back, lang, example, exampleTr, songId, word? }], back ist leer, wenn offline nichts gefunden wurde */
export function missedWords(item, res) {
  if (res.ok || !item.learn) return [];
  const { front, back, word, example = '', exampleTr = '', songId = null } = item.learn;
  const base = { lang: item.lang || 'en', example, exampleTr, songId };
  if (front) return [{ ...base, front, back }];
  if (item.type === 'pairs') return (res.missed || []).map(([f, b]) => ({ ...base, front: f, back: b }));

  const out = new Map();
  for (const raw of word ? [word] : res.missed || []) {
    const w = normWord(raw);
    if (w.length < 3 || stopsFor(base.lang).has(w) || INTERJECTION.test(w)) continue;
    const off = lookupOffline(w, base.lang);
    const f = off.lemma && !off.form ? off.lemma : w;
    if (!out.has(f)) out.set(f, { ...base, front: f, back: off.de || '', word: w });
  }
  return [...out.values()].slice(0, PER_LINE);
}

/** Vorhandene Karte zu einem gefehlten Wort (auch „to miss“ zu „miss“). */
export function cardFor(miss) {
  return [miss.front, miss.word, `to ${miss.front}`].filter(Boolean).map((f) => findCard(f, miss.lang)).find(Boolean) || null;
}

/** Vorhandene Karte sofort fällig machen. → true, wenn es zu dem Wort eine Karte gibt */
export function reviewSooner(miss) {
  const card = cardFor(miss);
  if (!card) return false;
  const next = bringForward(card);
  if (next !== card) update((s) => { s.cards[card.id] = next; });
  return true;
}
