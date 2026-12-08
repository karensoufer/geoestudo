/* Service worker: guarda o app para uso offline. Troque VERSAO ao atualizar arquivos. */
const VERSAO = 'geoestudo-v2';
const ARQUIVOS = [
 "./",
 "index.html",
 "styles.css",
 "app.js",
 "content-caracterizacao.js",
 "content-fluxo.js",
 "content-rochas.js",
 "content-fundacoes-rasas.js",
 "content-fundacoes-profundas.js",
 "manifest.webmanifest",
 "vendor/katex.min.js",
 "vendor/katex.min.css",
 "icons/icon-180.png",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "vendor/fonts/KaTeX_AMS-Regular.woff2",
 "vendor/fonts/KaTeX_Caligraphic-Bold.woff2",
 "vendor/fonts/KaTeX_Caligraphic-Regular.woff2",
 "vendor/fonts/KaTeX_Fraktur-Bold.woff2",
 "vendor/fonts/KaTeX_Fraktur-Regular.woff2",
 "vendor/fonts/KaTeX_Main-Bold.woff2",
 "vendor/fonts/KaTeX_Main-BoldItalic.woff2",
 "vendor/fonts/KaTeX_Main-Italic.woff2",
 "vendor/fonts/KaTeX_Main-Regular.woff2",
 "vendor/fonts/KaTeX_Math-BoldItalic.woff2",
 "vendor/fonts/KaTeX_Math-Italic.woff2",
 "vendor/fonts/KaTeX_SansSerif-Bold.woff2",
 "vendor/fonts/KaTeX_SansSerif-Italic.woff2",
 "vendor/fonts/KaTeX_SansSerif-Regular.woff2",
 "vendor/fonts/KaTeX_Script-Regular.woff2",
 "vendor/fonts/KaTeX_Size1-Regular.woff2",
 "vendor/fonts/KaTeX_Size2-Regular.woff2",
 "vendor/fonts/KaTeX_Size3-Regular.woff2",
 "vendor/fonts/KaTeX_Size4-Regular.woff2",
 "vendor/fonts/KaTeX_Typewriter-Regular.woff2"
];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
