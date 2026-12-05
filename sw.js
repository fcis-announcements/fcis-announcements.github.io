// FCIS Announcements service worker: shows reminder notifications, even when the site is closed.
// It does not cache anything, so students always see the latest version of the site.

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { body: e.data ? e.data.text() : '' }; }
  // New notice: put a dot/number on the app icon (the exact unread count is set when the app opens).
  if (d.tag && d.tag.startsWith('n:') && self.navigator && 'setAppBadge' in self.navigator) {
    self.navigator.setAppBadge().catch(() => {});
  }
  e.waitUntil(self.registration.showNotification(d.title || 'FCIS Announcements', {
    body: d.body || '',
    icon: 'icon-192.png',
    badge: 'badge.png',   // small status-bar icon: white shape on transparent (Android only uses its outline)
    tag: d.tag || undefined,
    renotify: !!d.tag,
    vibrate: [200, 100, 200],
    data: { url: d.url || './' },
  }));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    for (const c of list) if (c.url.startsWith(self.registration.scope) && 'focus' in c) return c.focus();
    return self.clients.openWindow(url);
  }));
});
