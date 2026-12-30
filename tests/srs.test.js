import test from 'node:test';
import assert from 'node:assert/strict';
import { makeCard, schedule, buildQueue, strength } from '../js/core/srs.js';

const NOW = new Date(2026, 5, 15, 20, 0).getTime();
const MIN = 60000;
const DAY = 24 * 60 * MIN;
const days = (c) => Math.round((c.due - NOW) / DAY);

test('neue Karte: zweimal „Gut“ führt über 10 Minuten zum nächsten Tag', () => {
  const a = schedule(makeCard({ front: 'x' }), 2, NOW);
  assert.equal(a.state, 'learning');
  assert.equal(a.due - NOW, 10 * MIN);
  const b = schedule(a, 2, NOW);
  assert.equal(b.state, 'review');
  assert.equal(b.interval, 1);
  assert.equal(new Date(b.due).getHours(), 4);
  assert.equal(new Date(b.due).getDate(), 16);
});

test('„Einfach“ überspringt die Lernschritte', () => {
  const c = schedule(makeCard({}), 3, NOW);
  assert.equal(c.state, 'review');
  assert.equal(c.interval, 4);
});

test('Abstände wachsen, bessere Bewertung heißt längerer Abstand', () => {
  const c = { ...makeCard({}), state: 'review', interval: 10 };
  const [hard, good, easy] = [1, 2, 3].map((g) => schedule(c, g, NOW).interval);
  assert.ok(10 < hard && hard < good && good < easy, `${hard} ${good} ${easy}`);
  assert.ok(Math.abs(days(schedule(c, 2, NOW)) - 25) <= 2);
});

test('„Nochmal“ halbiert den Abstand, senkt die Leichtigkeit und fällt nie unter 1,3', () => {
  let c = { ...makeCard({}), state: 'review', interval: 20 };
  c = schedule(c, 0, NOW);
  assert.deepEqual([c.state, c.interval, c.lapses, c.due - NOW], ['relearning', 10, 1, 10 * MIN]);
  assert.equal(schedule(c, 2, NOW).state, 'review');
  for (let i = 0; i < 20; i++) c = schedule({ ...c, state: 'review' }, 0, NOW);
  assert.ok(c.ease >= 1.3);
});

test('schedule verändert die ursprüngliche Karte nicht', () => {
  const c = Object.freeze(makeCard({}));
  assert.doesNotThrow(() => schedule(c, 2, NOW));
});

test('Warteschlange: fällige zuerst, neue nur bis zum Tageslimit', () => {
  const due = { ...makeCard({ id: 'd' }), state: 'review', due: Date.now() - 1 };
  const later = { ...makeCard({ id: 'l' }), state: 'review', due: Date.now() + DAY };
  const fresh = ['a', 'b', 'c'].map((id) => makeCard({ id }));
  const cards = Object.fromEntries([...fresh, later, due].map((c) => [c.id, c]));
  const ids = (o) => buildQueue(cards, o).map((c) => c.id);
  assert.deepEqual(ids({ newLimit: 2 }), ['d', 'a', 'b']);
  assert.deepEqual(ids({ newLimit: 2, newSeenToday: 5 }), ['d']);
});

test('Kartenstärke liegt zwischen 0 und 1', () => {
  assert.equal(strength(makeCard({})), 0);
  assert.equal(strength({ state: 'review', interval: 500 }), 1);
});
