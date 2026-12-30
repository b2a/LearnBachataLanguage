import './helpers.js';
import test from 'node:test';
import assert from 'node:assert/strict';

const { verbForm, conjugate } = await import('../js/core/spanish.js');
const { VERBS_ES, IRREGULAR_ES } = await import('../data/verbs-es.js');
const { lookupOffline, baseForm } = await import('../js/core/lexicon.js');

test('konjugierte Formen führen zur richtigen Grundform', () => {
  const cases = {
    querer: 'quiero quieres quería quise quisiera querré queriendo',
    poder: 'puedo pueda pudo podría pudiendo',
    dormir: 'duermo durmió durmamos durmiendo dormimos',
    pedir: 'pido pidió pidamos pidiendo',
    seguir: 'sigo sigues siga siguiendo siguió',
    buscar: 'busqué busque buscaba', llegar: 'llegué lleguemos', abrazar: 'abracé abrace',
    conocer: 'conozco conozca conocí', vencer: 'venzo', elegir: 'elijo elige',
    creer: 'creyó creíste creyendo creído', huir: 'huyo huyó huyendo', caer: 'caigo cayó caído',
    hacer: 'hago hizo hice haré hecho haz', decir: 'digo dijeron dicho diría', tener: 'tuviste tenga',
    ir: 'voy vaya iba vámonos vete', ser: 'soy eras fue sea', saber: 'sé supe sepa',
    enviar: 'envío', prohibir: 'prohíbe', jugar: 'juego jugué', volver: 'vuelvo vuelto', oír: 'oigo oyes',
    besar: 'bésame besarte besándote', olvidar: 'olvídame olvidarla', dar: 'dámelo', dejar: 'déjame', quedar: 'quédate',
  };
  for (const [inf, forms] of Object.entries(cases)) for (const f of forms.split(' ')) assert.equal(verbForm(f)?.inf, inf, f);
});

test('Wörter, die keine Verbform sind, werden nicht umgedeutet', () => {
  for (const w of 'noche corazón siempre contigo mujer bachata amores'.split(' ')) assert.equal(verbForm(w), null, w);
});

test('jedes Verb ergibt vollständige Formen ohne Lücken', () => {
  for (const v of VERBS_ES) {
    const forms = conjugate(v);
    assert.ok(v.de, v.inf);
    assert.equal(forms.length, 1 + 7 * 6 + 6, v.inf);
    for (const [f] of forms) assert.match(f, /^[a-záéíóúñü]+$/, `${v.inf}: ${f}`);
  }
  const known = new Set(VERBS_ES.map((v) => v.inf));
  for (const inf of Object.keys(IRREGULAR_ES)) assert.ok(known.has(inf), `${inf} fehlt in der Verbliste`);
});

test('Nachschlagen: eigene Bedeutung gewinnt, Grundform kommt dazu', () => {
  const q = lookupOffline('quiero', 'es');
  assert.match(q.de, /ich will/);
  assert.equal(q.verb.inf, 'querer');
  assert.deepEqual([lookupOffline('vino', 'es').de, lookupOffline('vino', 'es').verb], ['Wein', null]);
  assert.equal(lookupOffline('sigues', 'es').lemma, 'seguir');
});

test('Mehrzahl und Einzahl zählen als dasselbe Wort', () => {
  for (const [a, b] of [['besos', 'beso'], ['luces', 'luz'], ['canciones', 'canción'], ['noches', 'noche']]) assert.equal(baseForm(a, 'es'), baseForm(b, 'es'));
});
