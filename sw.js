/**
 * Offline-Modus: hält eine Kopie der App im Browser-Cache.
 *
 * Mit Netz kommt immer die neueste Version vom Server (die Kopie wird dabei aufgefrischt),
 * ohne oder mit sehr langsamem Netz die Kopie. Du musst also keine Versionsnummer pflegen.
 * Nur bei neuen oder gelöschten Dateien: `node tools/update_sw.js` ausführen, das
 * erneuert die Liste FILES. Der Test tests/sw.test.js meldet, wenn sie veraltet ist.
 *
 * Musikdateien werden nie zwischengespeichert, sie liegen ohnehin auf deinem Gerät.
 */
const CACHE = 'bachatalingo-app';
const TIMEOUT = 3000; // so lange auf das Netz warten, bevor die Kopie einspringt

const FILES = [
  './',
  'assets/favicon.svg',
  'assets/fonts/bricolage-grotesque-latin-ext-opsz-normal.woff2',
  'assets/fonts/bricolage-grotesque-latin-opsz-normal.woff2',
  'assets/fonts/inter-latin-ext-wght-normal.woff2',
  'assets/fonts/inter-latin-wght-normal.woff2',
  'assets/icon-180.png',
  'assets/icon-192.png',
  'assets/icon-512.png',
  'assets/icon-maskable-512.png',
  'css/base.css',
  'css/components.css',
  'css/fonts.css',
  'css/motion.css',
  'css/tokens.css',
  'css/views.css',
  'data/achievements.js',
  'data/catalog.js',
  'data/dictionary-es.js',
  'data/dictionary.js',
  'data/lessons.js',
  'data/songs.js',
  'data/tips.js',
  'data/titles-es.js',
  'data/units.js',
  'data/verbs-es.js',
  'js/core/backup.js',
  'js/core/clip.js',
  'js/core/comprehension.js',
  'js/core/deck.js',
  'js/core/dom.js',
  'js/core/events.js',
  'js/core/gamify.js',
  'js/core/icons.js',
  'js/core/idb.js',
  'js/core/journey.js',
  'js/core/lexicon.js',
  'js/core/library.js',
  'js/core/lyrics.js',
  'js/core/mediasession.js',
  'js/core/misses.js',
  'js/core/onthego.js',
  'js/core/player.js',
  'js/core/progress.js',
  'js/core/refresh.js',
  'js/core/router.js',
  'js/core/sfx.js',
  'js/core/songparse.js',
  'js/core/spanish.js',
  'js/core/speech.js',
  'js/core/srs.js',
  'js/core/state.js',
  'js/core/store.js',
  'js/core/text.js',
  'js/core/theme.js',
  'js/core/translate.js',
  'js/exercises/generate.js',
  'js/exercises/runner.js',
  'js/exercises/types.js',
  'js/main.js',
  'js/ui/fx.js',
  'js/ui/misses.js',
  'js/ui/shell.js',
  'js/ui/toast.js',
  'js/ui/widgets.js',
  'js/ui/wordcard.js',
  'js/views/common.js',
  'js/views/edit.js',
  'js/views/home.js',
  'js/views/lesson.js',
  'js/views/library.js',
  'js/views/listen.js',
  'js/views/onthego.js',
  'js/views/practice.js',
  'js/views/profile.js',
  'js/views/read.js',
  'js/views/review.js',
  'js/views/shadow.js',
  'js/views/song.js',
  'js/views/tips.js',
  'js/views/title.js',
  'js/views/words.js',
  'manifest.webmanifest',
];

const urls = new Set(FILES.map((f) => new URL(f, self.registration.scope).href));
const offlineTabs = new Set(); // Tabs, die aus der Kopie gestartet sind: dort alles aus der Kopie, nichts mischen

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll([...urls].map((u) => new Request(u, { cache: 'no-cache' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    for (const req of await cache.keys()) if (!urls.has(req.url)) await cache.delete(req);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  url.hash = '';
  url.search = '';
  if (url.pathname.endsWith('/index.html')) url.pathname = url.pathname.slice(0, -'index.html'.length);
  if (!urls.has(url.href)) return; // Musik, LRCLIB, Übersetzer: normal übers Netz
  e.respondWith(respond(e, url.href));
});

async function respond(e, key) {
  const cache = await caches.open(CACHE);
  const copy = () => cache.match(key);
  const isPage = e.request.mode === 'navigate';
  if (!isPage && offlineTabs.has(e.clientId)) {
    const hit = await copy();
    if (hit) return hit;
  }

  const network = fetch(key, { cache: 'no-cache' }).then(async (res) => {
    if (res.ok) await cache.put(key, res.clone());
    return res;
  });
  e.waitUntil(network.catch(() => {}));

  let timer;
  const slow = new Promise((resolve) => { timer = setTimeout(resolve, TIMEOUT); });
  try {
    const res = await Promise.race([network, slow]);
    if (res && res.status < 500) return res;
  } catch { /* offline */ } finally { clearTimeout(timer); }

  const hit = await copy();
  if (!hit) return network;
  if (isPage && e.resultingClientId) offlineTabs.add(e.resultingClientId);
  return hit;
}
