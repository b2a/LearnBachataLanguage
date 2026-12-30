/**
 * Spanische Verbformen erkennen: quiero → querer, bésame → besar, llorando → llorar.
 * Berechnet einmalig alle Formen der Verben aus data/verbs-es.js (kein Raten an Endungen,
 * dadurch keine erfundenen Grundformen).
 */
import { VERBS_ES, IRREGULAR_ES } from '../../data/verbs-es.js';

const PERSONS = ['ich', 'du', 'er/sie', 'wir', 'ihr', 'sie (Mehrzahl)'];
const END = {
  ar: { pres: 'o as a amos áis an', pret: 'é aste ó amos asteis aron', imperf: 'aba abas aba ábamos abais aban', sub: 'e es e emos éis en' },
  er: { pres: 'o es e emos éis en', pret: 'í iste ió imos isteis ieron', imperf: 'ía ías ía íamos íais ían', sub: 'a as a amos áis an' },
  ir: { pres: 'o es e imos ís en', pret: 'í iste ió imos isteis ieron', imperf: 'ía ías ía íamos íais ían', sub: 'a as a amos áis an' },
};
const FUT = 'é ás á emos éis án'.split(' ');
const COND = 'ía ías ía íamos íais ían'.split(' ');
const STRONG = 'e iste o imos isteis ieron'.split(' ');
const FRONT = /^[eéií]/;

export const stripAccents = (s) => s.normalize('NFD').replace(/[\u0300\u0301\u0308]/g, '').normalize('NFC');

/** Stammwechsel an der letzten passenden Stelle: (quer, e→ie) → quier */
function change(stem, ch) {
  if (!ch) return stem;
  const i = stem.lastIndexOf(ch[0]);
  return i < 0 ? stem : stem.slice(0, i) + ch[1] + stem.slice(i + ch[0].length);
}

/** Stamm + Endung mit Rechtschreibregeln (buscar → busqué, seguir → sigo, creer → creyó). */
function join(stem, end, type) {
  const front = FRONT.test(end);
  if (type === 'ar' && front) {
    if (/gu$/.test(stem)) return stem + end;
    stem = stem.replace(/c$/, 'qu').replace(/g$/, 'gu').replace(/z$/, 'c');
  } else if (type !== 'ar' && !front) {
    if (/[aeiouáéíóú]c$/.test(stem)) stem = stem.replace(/c$/, 'zc');
    else if (/gu$/.test(stem)) stem = stem.slice(0, -1); // seguir → sigo
    else stem = stem.replace(/c$/, 'z').replace(/g$/, 'j');
  }
  if (type === 'ir' && /[^gq]u$/.test(stem) && !/^i|^í/.test(end)) return `${stem}y${end}`; // huir → huyo
  if (type !== 'ar' && /([aeo]|[^gq]u)$/.test(stem)) {
    if (/^i[eó]/.test(end)) return `${stem}y${end.slice(1)}`; // creyó, huyeron, cayendo
    if (/[aeo]$/.test(stem)) end = end.replace(/^i(?=(ste|mos|steis|do)$)/, 'í'); // creíste, caído
  }
  return stem + end;
}

/** Alle Formen eines Verbs: [[form, beschreibung], …] */
export function conjugate({ inf, change: ch }) {
  const irr = IRREGULAR_ES[inf] || {};
  const type = stripAccents(inf.slice(-2));
  const stem = inf.slice(0, -2);
  const E = END[type];
  const boot = change(stem, ch); // Formen mit betontem Stamm
  // -ir-Verben mit e/o wechseln auch in unbetonten Formen: sintió, durmiendo, pidamos
  const weak = type === 'ir' && ch && /^[eo]$/.test(ch[0]) ? change(stem, [ch[0], ch[0] === 'e' ? 'i' : 'u']) : stem;
  const out = [];
  const six = (forms, label) => (typeof forms === 'string' ? forms.split(' ') : forms).forEach((f, i) => out.push([f, `${PERSONS[i]} · ${label}`]));
  const isBoot = (i) => i < 3 || i === 5;

  out.push([inf, 'Grundform']);
  const pres = irr.pres?.split(' ') || E.pres.split(' ').map((e, i) => join(isBoot(i) ? boot : stem, e, type));
  if (irr.yo) pres[0] = irr.yo;
  six(pres, 'Gegenwart');

  let pret;
  if (irr.pret) pret = irr.pret.split(' ');
  else if (irr.pretStem) {
    pret = STRONG.map((e) => irr.pretStem + (/j$/.test(irr.pretStem) ? e.replace(/^ie/, 'e') : e));
    if (inf === 'hacer') pret[2] = 'hizo';
  } else pret = E.pret.split(' ').map((e, i) => join(i === 2 || i === 5 ? weak : stem, e, type));
  six(pret, 'Vergangenheit');
  six(irr.imperf || E.imperf.split(' ').map((e) => stem + e), 'Imperfekt');

  const fut = irr.fut || stripAccents(inf);
  six(FUT.map((e) => fut + e), 'Zukunft');
  six(COND.map((e) => fut + e), 'würde-Form');

  let sub;
  if (irr.sub) sub = irr.sub.split(' ');
  else if (irr.yo) sub = E.sub.split(' ').map((e) => irr.yo.slice(0, -1) + e);
  else sub = E.sub.split(' ').map((e, i) => join(isBoot(i) ? boot : weak, e, type));
  six(sub, 'Subjuntivo');

  // Subjuntivo der Vergangenheit: (ellos) quisieron → quisiera
  const base = pret[5].replace(/ron$/, '');
  const acc = base.replace(/a$/, 'á').replace(/e$/, 'é');
  six(['ra', 'ras', 'ra', 'ramos', 'rais', 'ran'].map((e, i) => (i === 3 ? acc : base) + e), 'Subjuntivo der Vergangenheit');

  const ger = irr.ger || (type === 'ar' ? `${stem}ando` : join(weak, 'iendo', type));
  out.push([irr.imp || pres[2], 'Befehl (du)'], [ger, 'Verlaufsform (-ing)']);
  const pp = irr.pp || (type === 'ar' ? `${stem}ado` : join(stem, 'ido', type));
  out.push([pp, 'Partizip'], [pp.replace(/o$/, 'a'), 'Partizip'], [`${pp}s`, 'Partizip'], [pp.replace(/o$/, 'as'), 'Partizip']);
  return out;
}

const forms = new Map(); // form → { inf, de, info }
const hosts = new Map(); // ohne Akzent: Formen, an die Pronomen angehängt werden (besar-te, bésa-me)
const CLITIC_HOST = /^(Grundform|Befehl|Verlaufsform)/;

function build() {
  for (const v of VERBS_ES) {
    for (const [form, info] of conjugate(v)) {
      const hit = { inf: v.inf, de: v.de, info };
      if (!forms.has(form)) forms.set(form, hit);
      if (CLITIC_HOST.test(info) || form === 'vamos' || info === 'er/sie · Subjuntivo' || info === 'wir · Subjuntivo') {
        const k = stripAccents(form);
        if (!hosts.has(k)) hosts.set(k, hit);
      }
    }
  }
  // Mehrdeutige Formen zugunsten der häufigsten Bedeutung festlegen
  for (const [form, inf] of Object.entries({ fue: 'ser', fui: 'ir', ve: 'ver', sé: 'saber', siento: 'sentir', sienta: 'sentir', di: 'decir' })) {
    const v = VERBS_ES.find((x) => x.inf === inf);
    const f = conjugate(v).find(([x]) => x === form);
    if (f) forms.set(form, { inf, de: v.de, info: f[1] });
  }
}

/** quiero → { inf: 'querer', de: 'wollen; lieben', info: 'ich · Gegenwart' } oder null */
export function verbForm(word) {
  if (!forms.size) build();
  const direct = forms.get(word);
  if (direct) return direct;
  // Angehängte Pronomen: bésame, decirte, dámelo, mirándote
  const m = word.match(/^(.{2,}?)((?:me|te|se|nos|os)?(?:me|te|se|nos|los|las|les|lo|la|le))$/);
  if (!m) return null;
  for (let cut = m[1].length; cut < word.length - 1; cut++) {
    const rest = word.slice(cut);
    if (!/^(me|te|se|nos|os)?(me|te|se|nos|los|las|les|lo|la|le)$/.test(rest)) continue;
    const host = stripAccents(word.slice(0, cut));
    const hit = hosts.get(host) || (/^nos|^se/.test(rest) ? hosts.get(`${host}s`) : null); // vámonos = vamos + nos
    if (hit) return { ...hit, info: `${hit.info} + ${rest}` };
  }
  return null;
}
