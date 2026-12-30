import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { render } from '../tools/update_sw.js';

test('Dateiliste im Offline-Modus ist aktuell (sonst: node tools/update_sw.js)', () => {
  const src = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  assert.equal(src, render(src));
});
