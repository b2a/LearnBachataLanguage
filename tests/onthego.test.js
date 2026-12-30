import './helpers.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { planLine, thinkMs, PAUSE_AUTO, createSession, atMost, silentWav } from '../js/core/onthego.js';

const tick = () => new Promise((r) => setTimeout(r, 0));

test('Zeile: Original, Pause, Deutsch, Original', () => {
  const kinds = (o) => planLine(o).map((s) => s.kind).filter((k) => k !== 'pause');
  assert.deepEqual(kinds(), ['line', 'think', 'de', 'line']);
  assert.deepEqual(kinds({ speakDe: false, repeat: 2 }), ['line', 'think', 'line', 'line']);
});

test('Denkpause: eingestellte Sekunden oder je nach Zeile', () => {
  assert.deepEqual([0, 0.5, 3].map((p) => thinkMs('a '.repeat(30), p)), [0, 500, 3000]);
  assert.equal(thinkMs('uno dos', PAUSE_AUTO), 1500);
  assert.equal(thinkMs('a '.repeat(30), PAUSE_AUTO), 5000);
});

test('Durchlauf: alle Zeilen der Reihe nach, dann genau einmal Ende', async () => {
  const seen = [];
  let ends = 0;
  const s = createSession({ count: 3, runLine: async (i) => { seen.push(i); }, onEnd: () => ends++ });
  s.play();
  await tick();
  assert.deepEqual(seen, [0, 1, 2]);
  assert.deepEqual([ends, s.playing, s.index], [1, false, 0]);
});

test('Pause und Weiterspringen beenden den alten Lauf', async () => {
  const seen = [];
  const open = [];
  let quiet = 0;
  const s = createSession({ count: 5, silence: () => quiet++, runLine: (i) => { seen.push(i); return new Promise((r) => open.push(r)); } });
  s.play(); s.move(1); s.move(1);
  open.slice(0, 2).forEach((r) => r()); // alte Zeilen melden sich verspätet
  await tick();
  assert.deepEqual(seen, [0, 1, 2]);
  s.pause();
  open[2]();
  await tick();
  assert.deepEqual([seen.length, s.index, s.playing, quiet], [3, 2, false, 3]);
  s.play();
  assert.equal(seen.at(-1), 2); // Zeile beginnt neu
  s.move(-9);
  assert.equal(s.index, 0);
  s.destroy();
});

test('hängende Sprachausgabe blockiert nicht', async () => {
  await atMost(new Promise(() => {}), 5);
  assert.equal(await atMost(Promise.resolve(7), 50), 7);
});

test('Stille ist eine gültige WAV-Datei', () => {
  const v = new DataView(silentWav(1));
  assert.equal(v.byteLength, 8044);
  assert.equal(v.getUint32(40, true), 8000);
});
