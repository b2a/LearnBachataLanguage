import { lyrics } from './helpers.js';
import test from 'node:test';
import assert from 'node:assert/strict';

const { refreshAt, refreshDue, dueRefreshes, finishRefresh, caughtWords, GAPS } = await import('../js/core/refresh.js');
const { state } = await import('../js/core/state.js');
const { STAGES, ACHIEVEMENTS } = await import('../data/achievements.js');
const DAY = 86400000;
const T = Date.UTC(2026, 0, 1);
const stages = (t = T) => Object.fromEntries(STAGES.map((s, i) => [s, t - i * DAY]));

test('erst fertige Songs werden aufgefrischt, eine Woche nach der letzten Station', () => {
  assert.equal(refreshAt(undefined), null);
  assert.equal(refreshAt({ stages: { listen: T } }), null);
  assert.equal(refreshAt({ stages: stages() }), T + 7 * DAY);
});

test('drei Runden nach 1, 4 und 12 Wochen, dann ist Schluss', () => {
  const id = 'no-te-vayas';
  state.progress[id] = { stages: stages(), listenNotes: 'perro, xyz' };
  let t = T;
  const weeks = [];
  for (const gap of GAPS) {
    assert.equal(refreshDue(id, t + gap * DAY - 1), false);
    t += gap * DAY;
    assert.equal(refreshDue(id, t), true);
    assert.equal(finishRefresh(id, 'perro calle', lyrics(), t).counted, true);
    weeks.push((t - T) / DAY / 7);
  }
  assert.deepEqual(weeks, [1, 4, 12]);
  assert.equal(refreshAt(state.progress[id]), null);
});

test('Vergleich nennt neue Wörter, zu frühes Auffrischen zählt nicht als Runde', () => {
  const id = 'te-robare';
  state.progress[id] = { stages: stages(), listenNotes: 'El perro!' };
  const early = finishRefresh(id, 'perro', lyrics(), T + DAY);
  assert.deepEqual([early.counted, state.progress[id].refresh], [false, undefined]);
  const r = finishRefresh(id, 'Perro, rio, quatsch', lyrics(), T + 8 * DAY);
  assert.deepEqual([r.before, r.now, r.fresh], [['el', 'perro'], ['perro', 'rio'], ['rio']]);
  assert.equal(finishRefresh(id, 'rio', lyrics(), T + 40 * DAY).before.length, 2);
});

test('Fällige Songs: nur die Lernsprache, längste Wartezeit zuerst', () => {
  state.progress = { 'te-me-vas': { stages: stages(T + DAY) }, obsesion: { stages: stages(T) }, bad: { stages: stages(T) } };
  assert.deepEqual(dueRefreshes('es', T + 30 * DAY).map((s) => s.id), ['obsesion', 'te-me-vas']);
});

test('nur Wörter aus dem Songtext zählen', () => {
  assert.deepEqual(caughtWords('RÍO río nada', lyrics()), ['rio']);
  assert.deepEqual(caughtWords('río', null), []);
});

test('Abzeichen „Polyglott“ braucht Songs in zwei Lernsprachen', () => {
  const { test: ok } = ACHIEVEMENTS.find((a) => a.id === 'polyglot');
  assert.equal(ok({ progress: { obsesion: { stages: stages() }, 'te-robare': { stages: stages() } } }), false);
  assert.equal(ok({ progress: { obsesion: { stages: stages() }, bad: { stages: stages() } } }), true);
});
