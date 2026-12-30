import { lyrics } from './helpers.js';
import test from 'node:test';
import assert from 'node:assert/strict';

const { state, exportAll, importAll } = await import('../js/core/state.js');
const { addXP, todayXP, currentStreak } = await import('../js/core/gamify.js');
const { on } = await import('../js/core/events.js');
const { initStore, storeGet, storeEntries, LYRICS, TRANSLATIONS } = await import('../js/core/store.js');
const { saveLyrics, getLyrics, hasLyrics, deleteLyrics, findLine, parseLRC } = await import('../js/core/lyrics.js');
const { countBases, knownBases, shareKnown, byComprehension } = await import('../js/core/comprehension.js');
const { splitAtWord } = await import('../js/core/text.js');
const { makeCard } = await import('../js/core/srs.js');

test('stille XP zählen für Tagesziel und Streak, lösen aber keine Animation aus', () => {
  let shown = 0;
  const off = on('xp', () => shown++);
  addXP(2, 'Karte', { quiet: true });
  assert.deepEqual([todayXP(), currentStreak(), shown], [2, 1, 0]);
  addXP(3);
  assert.deepEqual([todayXP(), shown], [5, 1]);
  off();
});

test('Speicher: alte Daten aus localStorage bleiben lesbar (hier ohne IndexedDB)', async () => {
  localStorage.setItem(`${LYRICS}alt`, JSON.stringify(lyrics()));
  localStorage.setItem('bachatalingo.tcache', JSON.stringify({ 'es|de|hola': 'hallo' }));
  await initStore();
  assert.equal(getLyrics('alt').lines.length, 8);
  assert.equal(storeGet(`${TRANSLATIONS}es|de|hola`), 'hallo');
  assert.ok(localStorage.getItem(`${LYRICS}alt`), 'ohne IndexedDB darf nichts gelöscht werden');
});

test('getLyrics liefert eine Kopie, Änderungen gelten erst nach saveLyrics', () => {
  saveLyrics('kopie', lyrics());
  getLyrics('kopie').lines[0].text = 'geändert';
  assert.notEqual(getLyrics('kopie').lines[0].text, 'geändert');
  deleteLyrics('kopie');
  assert.equal(hasLyrics('kopie'), false);
});

test('Sicherung enthält Songtexte und eigene Songs, Nur-Songtexte überschreibt nichts', async () => {
  localStorage.setItem('bachatalingo.userSongs', '[{"id":"mein"}]');
  const full = JSON.parse(exportAll());
  assert.ok(full.lyrics[`${LYRICS}alt`]);
  assert.equal(full.extras['bachatalingo.userSongs'], '[{"id":"mein"}]');
  const r = await importAll(JSON.stringify({ app: 'bachatalingo', kind: 'lyrics', lyrics: { [`${LYRICS}alt`]: '{}', [`${LYRICS}neu`]: JSON.stringify(lyrics()) } }));
  assert.deepEqual(r, { kind: 'lyrics', added: 1, skipped: 1 });
  assert.equal(getLyrics('alt').lines.length, 8);
  await assert.rejects(importAll('{"app":"andere"}'));
  assert.ok(storeEntries(LYRICS).length >= 2);
});

test('volle Sicherung ersetzt den Spielstand', async () => {
  const r = await importAll(JSON.stringify({ app: 'bachatalingo', state: { ...state, profile: { ...state.profile, xp: 999 } } }));
  assert.equal(r.kind, 'full');
  assert.equal(JSON.parse(localStorage.getItem('bachatalingo.v1')).profile.xp, 999);
});

test('Songzeile zur Karte: Beispiel zuerst, sonst das Wort, nie ein Wortteil', () => {
  const l = lyrics();
  assert.equal(findLine(l, { example: 'el tren sale temprano del pueblo!', word: 'x' }), 4);
  assert.equal(findLine(l, { word: 'agua fresca' }), 7);
  assert.equal(findLine(l, { word: 'ven' }), -1);
});

test('Verständlichkeit steigt mit gelernten Karten, neue Karten zählen noch nicht', () => {
  const c = countBases(lyrics(), 'es');
  const card = (front, st) => ({ ...makeCard({ front, lang: 'es' }), state: st });
  const share = (cards) => shareKnown(c, knownBases(cards, 'es'));
  const base = share({});
  assert.equal(share({ a: card('querer', 'new') }), base);
  assert.ok(share({ a: card('querer', 'review') }) > base, '„Quiero“ zählt über die Grundform');
  assert.ok(base > 0 && base < 1);
  assert.equal(shareKnown({ total: 3, bases: new Map() }, new Set()), null);
});

test('Sortierung: verständlichste zuerst, ohne Wert ans Ende', () => {
  const s = ['a', 'b', 'c'].map((id) => ({ id }));
  assert.deepEqual(byComprehension(s, new Map([['a', null], ['b', 0.2], ['c', 0.9]])).map((x) => x.id), ['c', 'b', 'a']);
});

test('Hervorheben klappt mit Akzenten', () => {
  assert.deepEqual(splitAtWord('Y él dijo', 'él'), ['Y ', 'él', ' dijo']);
  assert.deepEqual(splitAtWord('papel', 'él'), ['papel']);
  assert.deepEqual(splitAtWord('dos besos', 'beso', { prefix: true }), ['dos ', 'besos', '']);
});

test('LRC mit mehreren Zeitstempeln und Versatz', () => {
  const r = parseLRC('[offset:500]\n[00:10.00][00:20.50]Hola\n[00:15.00]Adiós');
  assert.deepEqual(r.lines.map((l) => [l.t, l.text]), [[10, 'Hola'], [15, 'Adiós'], [20.5, 'Hola']]);
  assert.equal(r.offset, -0.5);
});
