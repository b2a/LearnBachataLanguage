/** Hörmodus für unterwegs: läuft ohne Tippen durch die Zeilen eines Songs, danach durch den nächsten. */
import { h, fill } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { SONGS, SONG_BY_ID } from '../../data/songs.js';
import { state, update } from '../core/state.js';
import { on } from '../core/events.js';
import { player } from '../core/player.js';
import { getSource } from '../core/library.js';
import { getLyrics, hasLyrics, ensureLyrics, lineSpan } from '../core/lyrics.js';
import { usableLines } from '../exercises/generate.js';
import { speak, stopSpeaking } from '../core/speech.js';
import { translate } from '../core/translate.js';
import { addXP } from '../core/gamify.js';
import { planLine, thinkMs, singingPace, trimSpan, PAUSE_AUTO, createSession, atMost, silentWav } from '../core/onthego.js';
import { takeControls } from '../core/mediasession.js';
import { backLink, bar, btn, empty, iconBtn } from '../ui/widgets.js';
import { toast } from '../ui/toast.js';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/** Songs mit Songtext in der Lernsprache, solche mit Audio zuerst. */
export function goSongs(lang = state.settings.targetLang || 'es') {
  return SONGS.filter((s) => s.lang === lang && hasLyrics(s.id))
    .sort((a, b) => Number(!!getSource(b.id)) - Number(!!getSource(a.id)));
}

export async function onTheGoView(ctx) {
  const list = goSongs();
  const last = SONG_BY_ID[state.settings.onTheGo.last];
  let song = ctx.params.id ? SONG_BY_ID[ctx.params.id] : list.includes(last) ? last : list[0];
  if (song && !hasLyrics(song.id)) await ensureLyrics(song);
  if (!song || !usableLines(getLyrics(song.id)).length) {
    return h('div.page', backLink(song ? `#/song/${song.id}` : '#/', song ? song.title : 'Lernreise'), h('h1', 'Hörmodus'),
      empty('Dafür braucht die App einen Songtext', 'Lade zuerst einen Songtext. Danach läuft der Song hier Zeile für Zeile, ganz ohne Tippen.', btn('Songs ansehen', { kind: 'primary', href: song ? `#/song/${song.id}/edit` : '#/library' })));
  }

  const opts = () => state.settings.onTheGo;
  const setOpt = (k, v) => update((s) => { s.settings.onTheGo[k] = v; });
  let lyr;
  let lines = [];
  let hasAudio = false;
  let pace = null; // Gesangstempo des Songs, zum Kürzen von Instrumentalstellen
  let session = null;
  let left = false;
  let noTranslator = false; // nach einem Fehler nicht bei jeder Zeile erneut anfragen
  let lock = null;
  let switching = false; // zwischen zwei Songs läuft die Stille weiter

  /* ---------- Anzeige ---------- */
  const titleEl = h('h1');
  const subEl = h('p.page-sub');
  const back = backLink('#/', '');
  const posEl = h('span.muted');
  const stepEl = h('span.muted', { 'aria-hidden': 'true' });
  const lineEl = h('p.shadow-line');
  const deEl = h('p.shadow-tr.muted', { lang: 'de' });
  const playBtn = h('button.big-play', { type: 'button', onClick: () => toggle() });
  const progress = bar(0);
  const notice = h('div');
  const card = h('section.shadow-card',
    h('div.shadow-top', posEl, stepEl), lineEl, deEl,
    h('div.shadow-controls', iconBtn('chevronLeft', 'Vorherige Zeile (←)', () => session.move(-1), { size: 24 }), playBtn, iconBtn('chevronRight', 'Nächste Zeile (→)', () => session.move(1), { size: 24 })),
    progress);

  const german = (l) => l.mine || l.tr || '';

  function render() {
    const l = lines[session.index];
    lineEl.textContent = l.text;
    lineEl.lang = song.lang;
    deEl.textContent = '';
    stepEl.textContent = '';
    posEl.textContent = `Zeile ${session.index + 1} von ${lines.length}`;
    progress.set(session.index / lines.length);
    fill(playBtn, icon(session.playing ? 'pause' : 'play', 34));
    playBtn.setAttribute('aria-label', session.playing ? 'Pause (Leertaste)' : 'Hörmodus starten (Leertaste)');
    controls.show({ title: l.text, artist: `${song.title} · ${song.artist}` }, session.playing);
    if (session.playing) { keep.play().catch(() => {}); keepAwake(); } else if (!switching) { keep.pause(); lock?.release(); lock = null; }
  }

  /* ---------- Ausgabe ---------- */
  async function sayLine(l, alive) {
    lineEl.classList.add('is-playing');
    const full = hasAudio ? lineSpan(lyr, l.i, player.duration || Infinity) : null;
    const span = opts().trim ? trimSpan(full, l.text, pace) : full;
    if (span && player.songId === song.id && span.end > span.start) {
      player.audio.playbackRate = opts().rate;
      await atMost(player.playSegment(span.start, span.end), ((span.end - span.start) / opts().rate) * 1000 + 3000);
      if (alive()) { player.stopSegment(); player.pause(); }
    } else await say(l.text, song.lang, opts().rate);
    if (alive()) lineEl.classList.remove('is-playing');
  }
  const say = (text, lang, rate = 1) => atMost(speak(text, lang, rate * 0.95), 2500 + (text.length * 130) / rate);

  /** Übersetzung der Zeile, notfalls online nachgeladen (translate() merkt sie sich). */
  async function findGerman(l) {
    if (german(l) || noTranslator) return german(l);
    try {
      l.tr = await atMost(translate(l.text, song.lang, 'de'), 6000) || '';
    } catch (err) {
      noTranslator = true;
      toast(`${err.message} Es geht ohne Deutsch weiter.`, { kind: 'info', ms: 5000 });
    }
    return german(l);
  }

  async function runLine(i, alive) {
    const l = lines[i];
    const de = opts().speakDe ? findGerman(l) : null; // lädt schon, während die Zeile läuft
    if (opts().speakDe && lines[i + 1]) de.then(() => alive() && findGerman(lines[i + 1]));
    for (const step of planLine(opts())) {
      if (!alive()) return;
      if (step.kind === 'line') { stepEl.textContent = 'Hör zu'; await sayLine(l, alive); }
      else if (step.kind === 'think') { stepEl.textContent = 'Was heißt das?'; await wait(thinkMs(l.text, opts().pause)); }
      else if (step.kind === 'pause') { stepEl.textContent = ''; await wait(step.ms); }
      else {
        const text = await de;
        if (!alive() || !text) continue;
        stepEl.textContent = 'Auf Deutsch';
        deEl.textContent = text;
        await say(text, 'de');
      }
    }
  }

  function silence() {
    player.stopSegment();
    if (player.songId === song.id) player.pause();
    stopSpeaking();
    lineEl.classList.remove('is-playing');
  }

  /* ---------- Song wechseln ---------- */
  async function open(next) {
    session?.destroy();
    song = next;
    lyr = getLyrics(song.id);
    lines = usableLines(lyr);
    pace = singingPace(lines.map((l) => ({ text: l.text, span: lineSpan(lyr, l.i) })));
    session = createSession({ count: lines.length, runLine, silence, onChange: render, onEnd: finished });
    setOpt('last', song.id);
    card.style.setProperty('--h', song.hue);
    titleEl.textContent = song.title;
    subEl.textContent = `Hörmodus · ${song.artist}`;
    back.href = `#/song/${song.id}`;
    back.lastChild.textContent = song.title;
    render();
    hasAudio = lyr.synced && await player.load(song.id);
    if (hasAudio && !player.duration) await new Promise((r) => { player.audio.addEventListener('loadedmetadata', r, { once: true }); setTimeout(r, 1500); });
    if (left) return;
    player.pause();
    fill(notice, hasAudio ? null : h('div.notice', icon('volume', 20), h('div',
      h('strong', 'Mit Computerstimme'),
      h('p.muted', lyr.synced ? 'Für die Originalzeilen verbinde deine Musik.' : 'Für die Originalzeilen braucht der Songtext Zeitstempel (Tap-Sync).')),
    btn(lyr.synced ? 'Musik verbinden' : 'Tap-Sync', { size: 'sm', href: lyr.synced ? '#/library' : `#/song/${song.id}/edit?sync=1` })));
  }

  async function finished() {
    addXP(5, 'Hörmodus');
    const songs = goSongs(song.lang).filter((s) => s === song || (!!getSource(s.id) === !!getSource(song.id) && usableLines(getLyrics(s.id)).length));
    const next = songs[(songs.indexOf(song) + 1) % songs.length];
    if (!opts().nextSong || !next || next === song) return;
    switching = true;
    keep.play().catch(() => {}); // Wiedergabe über den Wechsel hinweg halten
    await open(next);
    if (left) return;
    if (switching) session.play(); else render(); // inzwischen Pause gedrückt
    switching = false;
  }

  /* ---------- Steuerung ---------- */
  const keepUrl = URL.createObjectURL(new Blob([silentWav()], { type: 'audio/wav' }));
  const keep = new Audio(keepUrl);
  keep.loop = true;
  // Anruf oder abgezogener Kopfhörer: das System hält die Stille an, dann pausiert alles
  keep.addEventListener('pause', () => { if (keep.paused && !left) pause(); });
  const controls = takeControls({
    play: () => session.play(),
    pause: () => pause(),
    previoustrack: () => session.move(-1),
    nexttrack: () => session.move(1),
  });
  const pause = () => { switching = false; session?.pause(); };
  const toggle = () => (switching ? pause() : session.toggle());

  async function keepAwake() {
    if (!opts().awake || lock || !navigator.wakeLock || document.hidden) return;
    try {
      const l = await navigator.wakeLock.request('screen');
      if (left || !session.playing || lock) { l.release(); return; }
      lock = l;
      l.addEventListener('release', () => { if (lock === l) lock = null; });
    } catch { /* z. B. Energiesparmodus */ }
  }
  const onVisible = () => { if (session?.playing) keepAwake(); };
  const onKey = (e) => {
    if (e.target.matches('input, select, textarea') || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === ' ') { e.preventDefault(); toggle(); }
    else if (e.key === 'ArrowRight') session.move(1);
    else if (e.key === 'ArrowLeft') session.move(-1);
  };
  document.addEventListener('keydown', onKey);
  document.addEventListener('visibilitychange', onVisible);
  document.body.classList.add('is-onthego'); // Mini-Player ausblenden, hier steuert die Seite
  // Gerät hält den Song mitten in der Zeile an
  const offState = on('player:state', () => { if (session?.playing && player.segment && player.audio.paused && !player.audio.ended) session.pause(); });
  ctx.onLeave(() => {
    left = true;
    document.removeEventListener('keydown', onKey);
    document.removeEventListener('visibilitychange', onVisible);
    document.body.classList.remove('is-onthego');
    offState();
    session?.destroy();
    lock?.release();
    keep.pause();
    URL.revokeObjectURL(keepUrl);
    player.audio.playbackRate = state.settings.rate || 1;
    controls.release();
  });

  const select = (key, label, values) => h('select.select.select-sm', { 'aria-label': label, onChange: (e) => setOpt(key, Number(e.target.value)) },
    values.map(([v, t]) => h('option', { value: v, selected: opts()[key] === v }, t)));
  const check = (key, label, after) => h('label.chip', h('input', { type: 'checkbox', checked: opts()[key], onChange: (e) => { setOpt(key, e.target.checked); after?.(e.target.checked); } }), ` ${label}`);

  await open(song);
  return h('div.page.page-stage',
    back,
    h('header.page-head', h('div', titleEl, subEl)),
    notice,
    card,
    h('div.shadow-options.go-options',
      select('rate', 'Tempo', [[0.75, 'Tempo 0,75×'], [0.9, 'Tempo 0,9×'], [1, 'Tempo 1×']]),
      select('pause', 'Pause vor der Übersetzung', [[0, 'Keine Pause'], [0.5, 'Pause 0,5 s'], [1, 'Pause 1 s'], [2, 'Pause 2 s'], [3, 'Pause 3 s'], [5, 'Pause 5 s'], [PAUSE_AUTO, 'Pause je nach Zeile']]),
      select('repeat', 'Wiederholungen', [[1, '1× wiederholen'], [2, '2× wiederholen'], [3, '3× wiederholen']]),
      check('speakDe', 'Deutsch vorlesen'),
      check('trim', 'Instrumentalstellen kürzen'),
      check('nextSong', 'Danach nächster Song'),
      navigator.wakeLock ? check('awake', 'Bildschirm anlassen', (v) => { if (v && session.playing) keepAwake(); else if (!v) { lock?.release(); lock = null; } }) : null,
    ),
    h('ol.steps-hint',
      h('li', h('strong', 'Hören: '), 'Du hörst eine Zeile.'),
      h('li', h('strong', 'Raten: '), 'In der Pause überlegst du, was sie heißt. Wie lang sie ist, stellst du oben ein.'),
      h('li', h('strong', 'Prüfen: '), 'Dann kommen die Übersetzung und die Zeile noch einmal.'),
    ),
    h('p.small.muted', 'Pause, vor und zurück gehen auch über Sperrbildschirm und Kopfhörer. Verstummt die Computerstimme bei gesperrtem Handy (vor allem auf dem iPhone), schalte „Bildschirm anlassen“ ein.'),
  );
}
