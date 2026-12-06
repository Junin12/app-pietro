// Pietro Resolve: guarda o app no aparelho para abrir sem sinal na casa do cliente.
// Os dados (Apps Script) nunca vêm do cache. Suba a VERSAO a cada publicação.
const VERSAO = 'pietro-v1';
const ARQUIVOS = [
  './', './index.html', './completo.html', './manifest.json', './privacidade.html',
  './planilha.css', './planilha.js', './style.css', './app.js', './materiais.js',
  './assets/icone-192.png', './assets/icone-512.png', './assets/icone-maskable-512.png', './assets/mascote.jpg',
  './fonts/fontes.css',
  './fonts/poppins-293d06-latin-ext.woff2',
  './fonts/poppins-4445c0-latin-ext.woff2',
  './fonts/poppins-5078a1-latin-ext.woff2',
  './fonts/poppins-5a6413-latin.woff2',
  './fonts/poppins-ddd022-latin.woff2',
  './fonts/poppins-fd1924-latin.woff2',
];

self.addEventListener('install', e => e.waitUntil(
  caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting())
));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('pietro-') && k !== VERSAO).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
));

// Sempre tenta a internet primeiro (pega a versão nova do GitHub); sem sinal, usa a cópia.
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => {
    if (res.ok) { const c = res.clone(); caches.open(VERSAO).then(x => x.put(r, c)); }
    return res;
  }).catch(() => caches.match(r, { ignoreSearch: true })));
});
