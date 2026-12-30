/**
 * Speicher für große Daten: Songtexte und Übersetzungs-Cache.
 *
 * Sie liegen in IndexedDB (viel Platz) statt in localStorage (nur rund 5 MB).
 * Beim Start lädt initStore() alles in den Arbeitsspeicher, danach sind Lesezugriffe
 * synchron. Geschrieben wird sofort im Speicher und dann im Hintergrund auf die Platte.
 * Ohne IndexedDB (z. B. manche Privatmodi) bleibt localStorage als Rückfallebene.
 */
import { idbEntries, idbSet, idbDel, idbSetMany, idbDelPrefix } from './idb.js';
import { emit } from './events.js';

export const LYRICS = 'bachatalingo.lyrics.';
export const TRANSLATIONS = 'bachatalingo.tr.';
const OLD_TCACHE = 'bachatalingo.tcache';

const mem = new Map(); // Schlüssel → Text
let useIdb = false;
let channel = null;

const isBig = (k) => k.startsWith(LYRICS) || k.startsWith(TRANSLATIONS);
const lsKeys = () => Array.from({ length: localStorage.length }, (_, i) => localStorage.key(i));

/** Muss vor dem ersten Lesen fertig sein (siehe main.js). Wirft nie. */
export async function initStore() {
  try {
    const load = Promise.all([LYRICS, TRANSLATIONS].map(idbEntries));
    // Manche Browser lassen IndexedDB hängen: dann lieber ohne starten als gar nicht
    const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error('IndexedDB antwortet nicht')), 4000));
    for (const [k, v] of (await Promise.race([load, timeout])).flat()) mem.set(k, v);
    useIdb = true;
  } catch (err) {
    console.warn('IndexedDB nicht verfügbar, nutze localStorage', err);
  }
  await migrate();
  try {
    // Andere offene Tabs auf dem Laufenden halten
    channel = new BroadcastChannel('bachatalingo');
    channel.unref?.(); // nur in Node (Tests): hält den Prozess nicht offen
    channel.onmessage = ({ data }) => {
      if (data.value == null) mem.delete(data.key); else mem.set(data.key, data.value);
      if (data.key.startsWith(LYRICS)) emit('lyrics', { songId: data.key.slice(LYRICS.length) });
    };
  } catch { /* alter Browser: Tabs sehen Änderungen erst nach dem Neuladen */ }
}

/** Alte Daten aus localStorage übernehmen. Dort wird erst gelöscht, wenn der Umzug sicher gespeichert ist. */
async function migrate() {
  let old = [];
  let oldKeys = [];
  try {
    oldKeys = lsKeys().filter((k) => isBig(k) || k === OLD_TCACHE);
    for (const k of oldKeys) {
      const raw = localStorage.getItem(k);
      if (k !== OLD_TCACHE) old.push([k, raw]);
      else {
        try { old.push(...Object.entries(JSON.parse(raw)).map(([t, v]) => [TRANSLATIONS + t, v])); } catch { /* defekter Cache */ }
      }
    }
  } catch { return; }
  old = old.filter(([k]) => !mem.has(k));
  old.forEach(([k, v]) => mem.set(k, v));
  if (!useIdb || !oldKeys.length) return;
  try {
    await idbSetMany(old);
    oldKeys.forEach((k) => localStorage.removeItem(k));
  } catch (err) {
    console.warn('Umzug nach IndexedDB fehlgeschlagen, alte Daten bleiben erhalten', err);
  }
}

export const storeGet = (key) => mem.get(key) ?? null;
export const storeHas = (key) => mem.has(key);
export const storeEntries = (prefix) => [...mem].filter(([k]) => k.startsWith(prefix));

/** Schreiben. Das Promise ist erfüllt, sobald der Wert dauerhaft gespeichert ist (true) oder nicht (false). */
export async function storeSet(key, value) {
  mem.set(key, value);
  channel?.postMessage({ key, value });
  try {
    if (useIdb) await idbSet(key, value); else localStorage.setItem(key, value);
    return true;
  } catch (err) {
    console.warn('Speichern fehlgeschlagen', err);
    emit('storage:error', { key });
    return false;
  }
}

export async function storeDel(key) {
  mem.delete(key);
  channel?.postMessage({ key, value: null });
  try {
    if (useIdb) await idbDel(key); else localStorage.removeItem(key);
  } catch (err) { console.warn(err); }
}

export async function storeClear() {
  mem.clear();
  if (useIdb) for (const p of [LYRICS, TRANSLATIONS]) await idbDelPrefix(p);
}

/** Den Browser bitten, die Daten bei Platzmangel nicht zu löschen. Nur aus einem Klick heraus aufrufen. */
export async function requestPersistence() {
  try {
    if (await navigator.storage?.persisted?.()) return true;
    return !!(await navigator.storage?.persist?.());
  } catch { return false; }
}
