/** Winziger IndexedDB-Key-Value-Speicher (Ordner-Handles, Songtexte, Übersetzungen). */
const DB = 'bachatalingo';
const STORE = 'kv';

let conn = null;

function open() {
  conn ??= new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => {
      req.result.onclose = () => (conn = null);
      req.result.onversionchange = () => { req.result.close(); conn = null; };
      resolve(req.result);
    };
    req.onerror = () => reject(req.error);
  });
  conn.catch(() => (conn = null));
  return conn;
}

async function tx(mode, fn) {
  const db = await open();
  return new Promise((resolve, reject) => {
    const t = db.transaction(STORE, mode);
    const req = fn(t.objectStore(STORE));
    t.oncomplete = () => resolve(req?.result);
    t.onerror = () => reject(t.error);
    t.onabort = () => reject(t.error);
  });
}

export const idbGet = (key) => tx('readonly', (s) => s.get(key)).catch(() => undefined);
export const idbSet = (key, val) => tx('readwrite', (s) => s.put(val, key));
export const idbDel = (key) => tx('readwrite', (s) => s.delete(key));

const prefixRange = (prefix) => IDBKeyRange.bound(prefix, `${prefix}\uffff`);

/** Alle Einträge, deren Schlüssel mit prefix beginnt: [[key, value], …] */
export async function idbEntries(prefix) {
  const [keys, vals] = await Promise.all([
    tx('readonly', (s) => s.getAllKeys(prefixRange(prefix))),
    tx('readonly', (s) => s.getAll(prefixRange(prefix))),
  ]);
  return keys.map((k, i) => [k, vals[i]]);
}

/** Viele Einträge in einer Transaktion schreiben (alles oder nichts). */
export const idbSetMany = (entries) => tx('readwrite', (s) => { for (const [k, v] of entries) s.put(v, k); });
export const idbDelPrefix = (prefix) => tx('readwrite', (s) => s.delete(prefixRange(prefix)));
