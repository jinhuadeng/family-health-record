// 家人健康簿 · Service Worker：让网页能「安装到桌面」，断网时也能打开（资料本来就存在本机）。
// 只缓存页面外壳；/api 一律走网络，不缓存任何健康内容。
const C = 'hb-shell-v1';
const SHELL = ['/', '/i18n-en.js', '/manifest.webmanifest', '/icons/icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(SHELL)).catch(() => 0)); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  // 先走网络（拿最新版），失败再用缓存
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok && (e.request.mode === 'navigate' || SHELL.includes(u.pathname))) { const cp = r.clone(); caches.open(C).then(c => c.put(e.request.mode === 'navigate' ? '/' : e.request, cp)); }
    return r;
  }).catch(() => caches.match(e.request.mode === 'navigate' ? '/' : e.request).then(r => r || caches.match('/'))));
});
