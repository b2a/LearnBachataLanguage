import { lyrics } from './helpers.js';
import test from 'node:test';
import assert from 'node:assert/strict';

const { songPractice, titleQuiz, usableLines } = await import('../js/exercises/generate.js');
const { SONGS } = await import('../data/songs.js');
const count = (items) => items.reduce((o, i) => ({ ...o, [i.type]: (o[i.type] || 0) + 1 }), {});
const bare = SONGS.find((s) => s.auto && s.lang === 'es');
const curated = SONGS.find((s) => !s.auto && s.vocab.length >= 4);

test('Song ohne Wortfeld behält alle Übungen (früher gingen die ersten vier verloren)', () => {
  for (let i = 0; i < 20; i++) {
    assert.deepEqual(count(songPractice(bare, lyrics())), { cloze: 3, order: 2, dictation: 2, backtranslate: 1 });
  }
});

test('Song mit Wortfeld beginnt mit vier Aufwärm-Übungen', () => {
  const items = songPractice(curated, lyrics());
  assert.deepEqual(items.slice(0, 4).map((i) => i.type), ['mc', 'mc', 'mc', 'pairs']);
  assert.equal(items.length, 13);
});

test('ohne Songtext und Wortfeld gibt es keine Übungen, aber auch keinen Fehler', () => {
  assert.deepEqual(songPractice(bare, null), []);
});

test('Auswahlfragen: Antwort zeigt auf eine gültige, eindeutige Option', () => {
  for (const song of SONGS.filter((s) => !s.auto)) {
    for (const it of [...songPractice(song, lyrics()), ...titleQuiz(song)]) {
      if (it.type !== 'mc') continue;
      assert.ok(it.options[it.answer], `${song.id}: ${it.prompt}`);
      assert.equal(new Set(it.options).size, it.options.length, `${song.id}: ${it.options}`);
    }
  }
});

test('Lückentext ergibt mit der Antwort wieder die Originalzeile', () => {
  const lines = lyrics().lines.map((l) => l.text);
  for (const it of songPractice(bare, lyrics()).filter((x) => x.type === 'cloze')) {
    assert.ok(lines.includes(it.before + it.answer + it.after));
    if (it.options) assert.ok(it.options.includes(it.answer));
  }
});

test('Zeilen aus reinen Ausrufen und Duplikate fallen weg', () => {
  const l = usableLines({ lines: ['oh oh oh yeah', 'Quiero bailar contigo', 'Quiero bailar contigo'].map((text) => ({ text })) });
  assert.equal(l.length, 1);
});
