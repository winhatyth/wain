self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json(); } catch { /* نعرض رسالة عامة */ }
  e.waitUntil(self.registration.showNotification(d.title || 'وين حطيته؟', {
    body: d.body || 'عندك تذكير', icon: 'icon.png', tag: d.tag, lang: 'ar', dir: 'rtl',
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true })
    .then(w => w.length ? w[0].focus() : self.clients.openWindow('./')));
});
