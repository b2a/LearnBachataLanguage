/**
 * Maschinelle Übersetzung über die kostenlose MyMemory-API (mit lokalem Cache).
 * Freies Kontingent: ca. 5000 Zeichen pro Tag. Darum wird alles gecacht.
 */
import { TRANSLATIONS, storeGet, storeSet } from './store.js';

export async function translate(text, from = 'en', to = 'de') {
  const clean = text.trim();
  if (!clean) return '';
  const key = `${TRANSLATIONS}${from}|${to}|${clean.toLowerCase()}`;
  const hit = storeGet(key);
  if (hit) return hit;
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(clean)}&langpair=${from}|${to}`;
  let res;
  try { res = await fetch(url); } catch { throw new Error('Keine Verbindung zum Übersetzer. Bist du offline?'); }
  if (!res.ok) throw new Error(`Übersetzung nicht erreichbar (${res.status})`);
  const data = await res.json();
  if (data.quotaFinished) throw new Error('Das Tageskontingent des Übersetzers ist aufgebraucht. Morgen geht es weiter.');
  let out = data.responseData?.translatedText || '';
  if (/MYMEMORY WARNING|QUERY LENGTH LIMIT/i.test(out)) throw new Error('Übersetzer meldet ein Limit. Bitte später erneut versuchen.');
  out = decodeEntities(out);
  if (out) storeSet(key, out);
  return out;
}

/** Übersetzt viele Zeilen nacheinander (schont das Kontingent), mit Fortschritts-Callback. */
export async function translateMany(lines, from, to, onProgress) {
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    out.push(l.trim() ? await translate(l, from, to) : '');
    onProgress?.(i + 1, lines.length);
  }
  return out;
}

function decodeEntities(s) {
  const t = document.createElement('textarea');
  t.innerHTML = s;
  return t.value;
}

export function externalLinks(text, from = 'en') {
  const q = encodeURIComponent(text);
  return {
    deepl: `https://www.deepl.com/translator#${from}/de/${q}`,
    google: `https://translate.google.com/?sl=${from}&tl=de&text=${q}`,
    dict: from === 'en' ? `https://www.dict.cc/?s=${q}` : `https://${from}.wiktionary.org/wiki/${q}`,
    youglish: from === 'en' ? `https://youglish.com/pronounce/${q}/english` : null,
  };
}
