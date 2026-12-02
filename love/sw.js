// Service worker: cài như app, mở được khi mất mạng, hiện thông báo, báo bản mới
const C='ndt-3.0.1';
const SHELL=["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./css/app.css?v=3.0.1", "./js/catalog.js?v=3.0.1", "./js/chat.js?v=3.0.1", "./js/chat2.js?v=3.0.1", "./js/core.js?v=3.0.1", "./js/economy.js?v=3.0.1", "./js/farm.js?v=3.0.1", "./js/games.js?v=3.0.1", "./js/games2.js?v=3.0.1", "./js/live3d.js?v=3.0.1", "./js/love.js?v=3.0.1", "./js/main.js?v=3.0.1", "./js/memo.js?v=3.0.1", "./js/p2p.js?v=3.0.1", "./js/pets.js?v=3.0.1", "./js/prefs.js?v=3.0.1", "./js/puzzles.js?v=3.0.1", "./js/roadmap.js?v=3.0.1", "./js/secure.js?v=3.0.1", "./js/settings.js?v=3.0.1", "./js/sheet.js?v=3.0.1", "./js/sys.js?v=3.0.1", "./js/vault.js?v=3.0.1", "./js/w3d.js?v=3.0.1", "./js/ward.js?v=3.0.1", "./js/world.js?v=3.0.1", "./js/world2.js?v=3.0.1"];
const CDN=/^https:\/\/(cdn\.jsdelivr\.net|www\.gstatic\.com\/firebasejs|cdnjs\.cloudflare\.com|fonts\.(googleapis|gstatic)\.com)\//;
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).catch(()=>{}))});
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  if(CDN.test(r.url)){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res})));return}
  if(u.origin!==location.origin)return;
  e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})
    .catch(()=>caches.match(r,{ignoreSearch:r.mode==='navigate'}).then(h=>h||caches.match('./index.html'))));
});
self.addEventListener('notificationclick',e=>{e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>cs.length?cs[0].focus():self.clients.openWindow('./')))});
