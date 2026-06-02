const CACHE = 'countdown-v1';
const ASSETS = ['./index.html', './manifest.json', './icon-192.svg', './icon-512.svg'];

// Install — cache assets
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

// Activate — clean old caches
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ));
  self.clients.claim();
});

// Fetch — serve from cache, fallback to network
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});

// Push notification received
self.addEventListener('push', e => {
  const data = e.data ? e.data.json() : { title: 'Countdown', body: 'Check your events!' };
  e.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: './icon-192.svg',
      badge: './icon-192.svg',
      tag: 'countdown-daily',
      renotify: true,
      requireInteraction: false,
      data: { url: './' }
    })
  );
});

// Notification click — open app
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(
    clients.matchAll({ type: 'window' }).then(list => {
      for (const c of list) {
        if (c.url.includes('index.html') || c.url.endsWith('/')) {
          return c.focus();
        }
      }
      return clients.openWindow('./index.html');
    })
  );
});

// ── DAILY ALARM via self.registration.showNotification ──────────────────────
// The SW checks once on activation if a daily notif is due.
// The main app also triggers this via postMessage.
self.addEventListener('message', e => {
  if (e.data && e.data.type === 'DAILY_CHECK') {
    const events = e.data.events || [];
    const today = new Date().toDateString();

    events.forEach(ev => {
      if (!ev.notify) return;
      const target = new Date(ev.dateStr + 'T00:00:00');
      const now = new Date();
      const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const daysLeft = Math.round((target - todayMid) / 86400000);
      if (daysLeft < 0) return;

      const body = daysLeft === 0
        ? `🎉 Today is the day!`
        : daysLeft === 1
        ? `Tomorrow! 1 day left.`
        : `${daysLeft} days to go.`;

      self.registration.showNotification(`⏳ ${ev.name}`, {
        body,
        icon: './icon-192.svg',
        tag: `cd-${ev.id}`,
        renotify: true,
        data: { url: './' }
      });
    });
  }
});
