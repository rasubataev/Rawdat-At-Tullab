// Service Worker — офлайн-режим Rawdat At-Tullab.
// При обновлении файлов приложения меняй CACHE_VERSION, чтобы старый кэш очистился.
const CACHE_VERSION = 'v23-context-vocab';
const SHELL_CACHE = 'rawdat-shell-' + CACHE_VERSION;
const RUNTIME_CACHE = 'rawdat-runtime-' + CACHE_VERSION;

// Ядро приложения — кэшируется сразу при установке (должно быть маленьким и быстрым).
const SHELL_FILES = ['./', 'index.html', 'app.js?v=23', 'word-vowels.js?v=23', 'word-relations.js?v=23', 'verb-pairs.js?v=23', 'byy-verified-vocab.js?v=23', 'byy-context-vocab.js?v=23', 'ajur-reading.js?v=23', 'byy-reading-manifest.js?v=23', 'byy-reading-p1.js?v=23', 'byy-reading-p2.js?v=23', 'byy-reading-p3.js?v=23', 'byy-reading-p5.js?v=23', 'byy-reading-p6.js?v=23', 'byy-reading-p7.js?v=23', 'byy-reading-p8.js?v=23', 'byy-reader.js?v=23', 'byy-reader.css?v=23', 'style.css?v=23', 'manifest.json',
  'icons/app-192.png', 'icons/app-512.png', 'fonts/noto-sans-arabic.woff2', 'fonts/amiri.css',
  'icons/medina.webp', 'icons/home/logo.webp', 'icons/home/byy.webp',
  'icons/home/ajur.webp', 'icons/home/nav40.webp', 'icons/home/bina.webp',
  'icons/home/dua-student.webp', 'icons/home/fikh.webp', 'icons/home/sira.webp',
  'icons/home/muqaddama.webp']
  .map(path => new URL(path, self.registration.scope).href);
const SHELL_PATHS = new Set(SHELL_FILES.map(value => { const url = new URL(value); return url.origin + url.pathname; }));
const INDEX_URL = new URL('index.html', self.registration.scope).href;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) => cache.addAll(SHELL_FILES.map(url => new Request(url, {cache: 'reload'}))))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(
        names
          .filter((name) => (name.startsWith('rawdat-shell-') || name.startsWith('rawdat-runtime-')) && name !== SHELL_CACHE && name !== RUNTIME_CACHE)
          .map((name) => caches.delete(name))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Прокси для Claude API — никогда не кэшируем, всегда только сеть
  if (url.hostname.endsWith('.workers.dev')) return;

  // PDF-файлы и запросы с диапазоном байт (Range) — не перехватываем, отдаём браузеру
  // напрямую. PDF.js грузит книги кусками через Range-запросы, чтобы показать страницу
  // сразу, не дожидаясь всего файла; если кэшировать такой ответ под обычным URL, следующий
  // Range-запрос совпадёт с этим кэшем и вернёт не тот кусок — PDF.js откатится на загрузку
  // файла целиком, и книга будет заметно дольше открываться.
  if (url.pathname.endsWith('.pdf') || request.headers.has('range')) return;

  // Ядро приложения: сначала сеть (чтобы обновления доходили сразу), при офлайне — кэш
  if (url.origin === self.location.origin && (request.mode === 'navigate' || SHELL_PATHS.has(url.origin + url.pathname))) {
    event.respondWith(networkFirst(request));
    return;
  }

  // Обложки книг и PDF.js с CDN: сначала кэш, а если нет — сеть и сохранить на будущее
  if (url.origin === self.location.origin || url.hostname === 'cdnjs.cloudflare.com') {
    event.respondWith(cacheFirst(request));
    return;
  }
});

async function networkFirst(request) {
  const cache = await caches.open(SHELL_CACHE);
  try {
    const fresh = await fetch(request, {cache:'reload'});
    if (fresh.ok && fresh.status === 200) {
      await cache.put(request, fresh.clone()).catch(() => {});
    }
    return fresh;
  } catch (e) {
    const cached = (await cache.match(request, { ignoreSearch: true })) ||
      (request.mode === 'navigate' ? await cache.match(INDEX_URL) : undefined);
    if (cached) return cached;
    throw e;
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(RUNTIME_CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  const fresh = await fetch(request);
  // Кэшируем только полноценные ответы — частичный контент (206) Cache API не принимает,
  // а ошибочные ответы кэшировать незачем.
  if (fresh.ok && fresh.status === 200) {
    cache.put(request, fresh.clone()).catch(() => {});
  }
  return fresh;
}
