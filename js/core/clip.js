/** Originalzeile aus dem Song zu einer Karteikarte abspielen. */
import { getLyrics, findLine, lineSpan } from './lyrics.js';
import { player } from './player.js';
import { getSource } from './library.js';

/** Gibt es zu dieser Karte Audio und eine Zeile mit Zeitstempel? */
export function hasClip(card) {
  return !!getSource(card.songId) && !!clipSpan(card);
}

function clipSpan(card) {
  if (!card.songId) return null;
  const lyr = getLyrics(card.songId);
  if (!lyr?.synced) return null;
  const word = card.reverse ? card.back : card.front;
  const i = findLine(lyr, { example: card.example, word });
  return i < 0 ? null : lineSpan(lyr, i);
}

/**
 * Spielt den Ausschnitt. isCurrent() verhindert, dass ein spät geladener Song
 * noch loslegt, wenn schon die nächste Karte da ist. → true, wenn er startet
 */
export async function playClip(card, isCurrent = () => true) {
  const span = clipSpan(card);
  if (!span || !(await player.load(card.songId)) || !isCurrent()) return false;
  if (!player.duration) {
    await new Promise((r) => { player.audio.addEventListener('loadedmetadata', r, { once: true }); setTimeout(r, 1500); });
    if (!isCurrent()) return false;
  }
  if (player.duration && span.start >= player.duration) return false; // Zeitstempel passen nicht zur Datei
  player.playSegment(span.start, span.end);
  return true;
}

export function stopClip() {
  if (!player.segment) return;
  player.stopSegment();
  player.pause();
}
