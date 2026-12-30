/** Abschluss einer Übung: gefehlte Wörter als Karten anbieten. */
import { h, fill } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { addCard } from '../core/deck.js';
import { lookup } from '../core/lexicon.js';
import { toast } from './toast.js';

const MAX = 8;

/** suggest: Wörter ohne Karte (siehe core/misses.js), sooner: Wörter, deren Karte vorgezogen wurde */
export function missesPanel(suggest, sooner) {
  if (!suggest.length && !sooner.length) return null;
  const rows = suggest.slice(0, MAX).map(row);
  const allBtn = rows.length > 1 ? h('button.btn.btn-secondary.btn-sm', { type: 'button', onClick: addAll }, icon('plus', 16), h('span', 'Alle hinzufügen')) : null;

  function addAll() {
    rows.forEach((r) => r.add(false));
    const open = rows.filter((r) => !r.added).length;
    if (open) toast(`${open === 1 ? 'Ein Wort hat' : `${open} Wörter haben`} noch keine Übersetzung. Füg sie einzeln hinzu.`, { kind: 'info' });
    else allBtn.disabled = true;
  }

  return h('section.misses', { 'aria-label': 'Wörter zum Wiederholen' },
    rows.length ? [
      h('div.misses-head', h('h3', 'Diese Wörter haben gefehlt'), allBtn),
      h('ul.misses-list', rows.map((r) => r.el)),
    ] : null,
    sooner.length ? h('p.small.muted', icon('repeat', 14), ` Schon im Stapel und bald wieder dran: ${sooner.join(', ')}`) : null,
  );
}

function row(miss) {
  let back = miss.back;
  const backEl = h('span.muted', back || 'Übersetze …');
  const btn = h('button.btn.btn-ghost.btn-sm', { type: 'button', 'aria-label': `„${miss.front}“ als Karte hinzufügen`, onClick: () => r.add(true) }, icon('plus', 16), h('span', 'Karte'));
  const r = { el: h('li', h('div', h('strong', { lang: miss.lang }, miss.front), ' ', backEl), btn), added: false, add };

  if (!back) {
    lookup(miss.word || miss.front, miss.lang).then((res) => {
      if (r.added) return;
      back = res.de || '';
      backEl.textContent = back || 'Keine Übersetzung gefunden';
    });
  }

  function add(ask) {
    if (r.added) return;
    if (!back && ask) back = prompt(`Deutsche Bedeutung für „${miss.front}“:`)?.trim() || '';
    if (!back) return;
    const { front, lang, example, exampleTr, songId } = miss;
    addCard({ front, back, lang, example, exampleTr, songId });
    r.added = true;
    backEl.textContent = back;
    btn.disabled = true;
    fill(btn, icon('check', 16), h('span', 'Hinzugefügt'));
  }
  return r;
}
