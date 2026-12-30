/**
 * Steuerung über Sperrbildschirm, Kopfhörer und Medientasten (Media Session API).
 * Normalerweise steuert sie den Player. Der Hörmodus übernimmt sie mit takeControls().
 */
import { on } from './events.js';
import { player } from './player.js';

const ACTIONS = ['play', 'pause', 'previoustrack', 'nexttrack', 'seekbackward', 'seekforward'];
const ms = () => navigator.mediaSession;
let taken = null;

function apply(handlers) {
  for (const a of ACTIONS) {
    try { ms().setActionHandler(a, handlers[a] || null); } catch { /* Aktion kennt der Browser nicht */ }
  }
}

function describe({ title, artist, album = 'Bachatalingo' }) {
  ms().metadata = new MediaMetadata({
    title, artist, album,
    artwork: [192, 512].map((s) => ({ src: new URL(`assets/icon-${s}.png`, document.baseURI).href, sizes: `${s}x${s}`, type: 'image/png' })),
  });
}

function playerDefaults() {
  apply({
    play: () => player.play(),
    pause: () => player.pause(),
    seekbackward: (e) => player.skip(-(e.seekOffset || 5)),
    seekforward: (e) => player.skip(e.seekOffset || 5),
  });
  const s = player.song;
  if (s) describe(s); else ms().metadata = null;
  ms().playbackState = s ? (player.playing ? 'playing' : 'paused') : 'none';
}

export function initMediaSession() {
  if (!('mediaSession' in navigator)) return;
  on('player:song', () => { if (!taken) playerDefaults(); });
  on('player:state', ({ playing }) => { if (!taken) ms().playbackState = playing ? 'playing' : 'paused'; });
}

/** Steuerung übernehmen. → { show({ title, artist }, playing), release() } */
export function takeControls(handlers) {
  if (!('mediaSession' in navigator)) return { show() {}, release() {} };
  const me = (taken = {});
  apply(handlers);
  return {
    show(info, playing) {
      if (taken !== me) return;
      describe(info);
      ms().playbackState = playing ? 'playing' : 'paused';
    },
    release() {
      if (taken !== me) return;
      taken = null;
      playerDefaults();
    },
  };
}
