self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('push', (event) => {
  const data = event.data ? event.data.json() : {};
  event.waitUntil(
    self.registration.showNotification(data.title || 'Đôi Ta Stream', {
      body: data.body || 'Người yêu đang gọi video cho bạn!',
      icon: './call-icon-192.png',
      tag: 'incoming-call',
      renotify: true,
      data: { url: './index.html?role=viewer&room=DUO-2909' }
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(clients.openWindow(event.notification.data.url || './'));
});
