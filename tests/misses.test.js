import { lyrics } from './helpers.js';
import test from 'node:test';
import assert from 'node:assert/strict';

const { missedWords, reviewSooner, cardFor } = await import('../js/core/misses.js');
const { bringForward, makeCard, schedule } = await import('../js/core/srs.js');
const { addCard } = await import('../js/core/deck.js');
const { state } = await import('../js/core/state.js');
const { backupDue } = await import('../js/core/backup.js');
const { songPractice, cardsQuiz } = await import('../js/exercises/generate.js');
const { SONGS } = await import('../data/songs.js');
const DAY = 86400000;

test('richtige Antworten und Übungen ohne learn ergeben keine Karten', () => {
  assert.deepEqual(missedWords({ learn: { front: 'a', back: 'b' } }, { ok: true }), []);
  assert.deepEqual(missedWords({ type: 'mc' }, { ok: false }), []);
});

test('Diktat: Grundform mit Bedeutung und Songzeile, ohne Funktionswörter, höchstens drei', () => {
  const learn = { example: 'Quieres besos', exampleTr: 'x', songId: 's' };
  const out = missedWords({ type: 'dictation', lang: 'es', learn }, { ok: false, missed: ['de', 'oh', 'quieres', 'quieres', 'corazón', 'noche', 'vida'] });
  assert.equal(out.length, 3);
  assert.equal(out[1].front, 'corazón');
  assert.ok(out.every((m) => m.back && m.songId === 's' && m.example === learn.example), JSON.stringify(out));
});

test('Paare: nur die verwechselten', () => {
  const out = missedWords({ type: 'pairs', lang: 'es', learn: {} }, { ok: false, missed: [['beso', 'Kuss']] });
  assert.deepEqual(out.map((m) => [m.front, m.back]), [['beso', 'Kuss']]);
});

test('erzeugte Übungen kennen Wort und Song für die Karte', () => {
  const song = SONGS.find((s) => !s.auto && s.vocab.length >= 4);
  for (const it of songPractice(song, lyrics())) {
    if (it.type === 'order') assert.equal(it.learn, undefined);
    else assert.equal(it.learn.songId, song.id, it.type);
  }
  const [q] = cardsQuiz([makeCard({ front: 'Kuss', back: 'beso', lang: 'es', reverse: true })]);
  assert.deepEqual([q.learn.front, q.learn.back], ['beso', 'Kuss']);
});

test('vorgezogene Karte ist sofort fällig und zählt nur die vergangene Zeit', () => {
  const now = Date.now();
  const c = { ...makeCard({}), state: 'review', interval: 30, due: now + 20 * DAY };
  const f = bringForward(c, now);
  assert.deepEqual([f.due, f.interval], [now, 10]);
  assert.ok(schedule(f, 2, now).interval < 30);
  const fresh = makeCard({});
  assert.equal(bringForward(fresh, now), fresh);
});

test('vorhandene Karte wird vorgezogen statt doppelt angeboten', () => {
  const { card } = addCard({ front: 'to miss', back: 'vermissen', lang: 'en' });
  state.cards[card.id] = { ...card, state: 'review', interval: 10, due: Date.now() + 5 * DAY };
  const miss = { front: 'miss', word: 'missed', lang: 'en' };
  assert.equal(cardFor(miss).id, card.id);
  assert.equal(reviewSooner(miss), true);
  assert.ok(state.cards[card.id].due <= Date.now());
  assert.equal(reviewSooner({ front: 'unbekannt', lang: 'en' }), false);
});

test('Sicherung: Erinnerung nur mit Fortschritt, neuem Lernstand und nach Ablauf', () => {
  const now = Date.now();
  const s = (xp, backup) => ({ profile: { xp }, cards: {}, backup: { last: null, xp: 0, snoozed: null, ...backup } });
  assert.equal(backupDue(s(20), now), false);
  assert.equal(backupDue(s(200), now), true);
  assert.equal(backupDue(s(200, { snoozed: now - DAY }), now), false);
  assert.equal(backupDue(s(200, { last: now - 15 * DAY, xp: 150 }), now), true);
  assert.equal(backupDue(s(200, { last: now - 15 * DAY, xp: 200 }), now), false);
  assert.equal(backupDue(s(200, { last: now - 5 * DAY, xp: 150 }), now), false);
});
