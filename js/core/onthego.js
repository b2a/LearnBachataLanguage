/**
 * Hörmodus für unterwegs: Ablauf ohne Bildschirm.
 * Pro Songzeile: Original → Denkpause → Deutsch → Original. Die Ausgabe (Audio, Stimme) steckt die Ansicht hinein.
 */
import { words } from './text.js';

export const PAUSE_AUTO = -1;

/** Denkpause in ms: feste Sekunden oder passend zur Zeile (1,5 bis 5 Sekunden). */
export function thinkMs(text, pause = 1) {
  if (pause !== PAUSE_AUTO) return pause * 1000;
  return Math.max(1500, Math.min(5000, words(text).length * 450));
}

const letters = (text) => words(text).join('').length;

/** Übliches Gesangstempo eines Songs in Sekunden pro Buchstabe (Median, damit einzelne lange Pausen nicht zählen). */
export function singingPace(items) {
  const all = items.filter((x) => x.span && letters(x.text)).map((x) => (x.span.end - x.span.start) / letters(x.text)).sort((a, b) => a - b);
  return all.length ? all[Math.floor((all.length - 1) / 2)] : null;
}

/**
 * Instrumentalstelle am Zeilenende abschneiden. Zeitstempel kennen nur den Zeilenanfang, das Ende des
 * Gesangs ist also geschätzt: Zeilenlänge mal übliches Tempo, mit Reserve für gehaltene Töne.
 */
export function trimSpan(span, text, pace) {
  if (!span || !pace) return span;
  const sung = Math.max(2, letters(text) * pace * 1.4 + 0.8);
  return { start: span.start, end: Math.min(span.end, span.start + sung) };
}

/** Schritte einer Zeile: [{ kind: 'line' | 'think' | 'pause' | 'de', ms? }]. Die Länge von 'think' liefert thinkMs(). */
export function planLine({ speakDe = true, repeat = 1 } = {}) {
  const steps = [{ kind: 'line' }, { kind: 'think' }];
  if (speakDe) steps.push({ kind: 'de' }, { kind: 'pause', ms: 500 });
  for (let k = 0; k < repeat; k++) steps.push({ kind: 'line' }, { kind: 'pause', ms: k < repeat - 1 ? 700 : 1200 });
  return steps;
}

/**
 * Läuft Zeile für Zeile durch. Jede Aktion macht den vorigen Lauf ungültig, darum fragt alive() nach jedem Schritt.
 *   runLine(index, alive)  spielt eine Zeile komplett
 *   silence()              Ausgabe sofort stoppen
 */
export function createSession({ count, runLine, silence = () => {}, onChange = () => {}, onEnd = () => {} }) {
  let index = 0;
  let playing = false;
  let run = 0;

  async function loop() {
    const mine = ++run;
    const alive = () => mine === run;
    while (alive()) {
      onChange();
      await runLine(index, alive);
      if (!alive()) return;
      if (index >= count - 1) break;
      index += 1;
    }
    if (!alive()) return;
    run += 1;
    playing = false;
    index = 0;
    onChange();
    onEnd();
  }
  function halt() { run += 1; silence(); }

  return {
    get index() { return index; },
    get playing() { return playing; },
    play() { if (playing || !count) return; playing = true; loop(); },
    pause() { if (!playing) return; playing = false; halt(); onChange(); },
    toggle() { if (playing) this.pause(); else this.play(); },
    move(d) {
      index = Math.max(0, Math.min(count - 1, index + d));
      if (playing) { halt(); loop(); } else onChange();
    },
    destroy() { playing = false; halt(); },
  };
}

/** Wartet auf p, aber höchstens ms. Manche Handys melden bei gesperrtem Bildschirm kein Ende der Sprachausgabe. */
export function atMost(p, ms) {
  let t;
  return Promise.race([p, new Promise((r) => { t = setTimeout(r, ms); })]).finally(() => clearTimeout(t));
}

/** Zehn Sekunden Stille als WAV. In Schleife hält sie die Wiedergabe in den Pausen am Leben. */
export function silentWav(seconds = 10, rate = 8000) {
  const n = seconds * rate;
  const buf = new ArrayBuffer(44 + n);
  const v = new DataView(buf);
  const str = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  str(0, 'RIFF'); v.setUint32(4, 36 + n, true); str(8, 'WAVEfmt ');
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, rate, true); v.setUint32(28, rate, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true);
  str(36, 'data'); v.setUint32(40, n, true);
  new Uint8Array(buf, 44).fill(128); // 128 = Nulllinie bei 8 Bit
  return buf;
}
