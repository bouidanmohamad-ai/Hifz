/* Huffaz notifications on the phone. It only shows messages; it never stores pages, so the site is always up to date. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data.json(); } catch (x) { /* empty message */ }
  const ar = d.lang === 'ar';
  e.waitUntil(self.registration.showNotification(d.title || 'Huffaz', {
    body: d.body || '', icon: '/huffaz-icon-192.png', tag: d.tag || 'huffaz', renotify: true,
    lang: ar ? 'ar' : 'en', dir: ar ? 'rtl' : 'ltr', data: { url: d.url || '/' },
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  let url = '/';
  try { const u = new URL((e.notification.data || {}).url || '/', self.location.origin); if (u.origin === self.location.origin) url = u.pathname + u.search; } catch (x) { /* home */ }
  e.waitUntil((async () => {
    const open = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of open) {
      try { await c.focus(); c.postMessage({ huffazGo: url }); return; } catch (x) { /* try the next one */ }
    }
    await self.clients.openWindow(url);
  })());
});
