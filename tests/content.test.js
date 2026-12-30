/** Inhalte: Lektionen, Titel-Lektionen und Lernpfad sind vollständig und in sich stimmig. */
import './helpers.js';
import test from 'node:test';
import assert from 'node:assert/strict';

const { SONGS, SONG_BY_ID } = await import('../data/songs.js');
const { CATALOG } = await import('../data/catalog.js');
const { TITLES_ES } = await import('../data/titles-es.js');
const { LESSONS, LESSON_BY_ID } = await import('../data/lessons.js');
const { UNITS } = await import('../data/units.js');
const { unitsFor } = await import('../js/core/journey.js');
const { shuffleOptions } = await import('../js/exercises/generate.js');

test('Titel-Lektionen gehören zu Katalog-Songs und sind vollständig', () => {
  const ids = new Set(CATALOG.map((s) => s.id));
  for (const id of Object.keys(TITLES_ES)) {
    assert.ok(ids.has(id), id);
    const s = SONG_BY_ID[id];
    assert.equal(s.lang, 'es', id);
    assert.ok(s.lrclib && !s.auto, id);
    assert.ok(s.vocab.length >= 5 && s.title_lesson.grammar.examples.length >= 4, id);
    assert.equal(new Set(s.title_lesson.parts.map((p) => p.g)).size, s.title_lesson.parts.length, id);
  }
});

test('spanische Vokabeln: gleiche Bedeutung heißt gleiches Wort (sonst wären zwei Antworten richtig)', () => {
  const seen = new Map();
  for (const s of SONGS.filter((x) => x.lang === 'es')) for (const v of s.vocab) {
    assert.ok(!seen.has(v.de) || seen.get(v.de) === v.term, `${v.de}: ${v.term} / ${seen.get(v.de)}`);
    seen.set(v.de, v.term);
  }
});

test('Lektionen: Optionen eindeutig, Antwort gültig, Mischen behält die richtige Antwort', () => {
  for (const l of LESSONS) for (const e of l.exercises) {
    if (!e.options) continue;
    assert.ok(e.options[e.answer], `${l.id}: ${e.prompt}`);
    assert.equal(new Set(e.options).size, e.options.length, `${l.id}: ${e.prompt}`);
    if (e.type === 'listen' && l.lang === 'es') assert.equal(e.options[e.answer], e.speak, l.id);
    const m = shuffleOptions(e);
    assert.equal(m.options[m.answer], e.options[e.answer]);
  }
});

test('Lernpfad: jede Station existiert und kommt je Sprache nur einmal vor', () => {
  for (const u of UNITS) for (const s of u.stops) assert.ok(s.song ? SONG_BY_ID[s.song] : LESSON_BY_ID[s.lesson], JSON.stringify(s));
  for (const lang of ['es', 'en', 'pt', 'ro']) {
    const all = unitsFor(lang).flatMap((u) => u.stops.map((s) => s.song || s.lesson));
    assert.equal(new Set(all).size, all.length, lang);
  }
  const placed = new Set(unitsFor('es').flatMap((u) => u.stops.map((s) => s.lesson)));
  for (const l of LESSONS.filter((x) => x.lang === 'es')) assert.ok(placed.has(l.id), l.id);
});
