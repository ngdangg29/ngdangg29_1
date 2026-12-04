// Service worker: cài như app, mở được khi mất mạng, hiện thông báo, báo bản mới
const C='ndt-4.17.1';
const SHELL=["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./css/app.css?v=4.17.1", "./js/act3d.js?v=4.17.1", "./js/arms.js?v=4.17.1", "./js/av415.js?v=4.17.1", "./js/band.js?v=4.17.1", "./js/boards.js?v=4.17.1", "./js/car.js?v=4.17.1", "./js/catalog.js?v=4.17.1", "./js/char46.js?v=4.17.1", "./js/chat.js?v=4.17.1", "./js/chat2.js?v=4.17.1", "./js/cinema.js?v=4.17.1", "./js/cinema413.js?v=4.17.1", "./js/cinema414.js?v=4.17.1", "./js/city.js?v=4.17.1", "./js/core.js?v=4.17.1", "./js/couple49.js?v=4.17.1", "./js/ctl47.js?v=4.17.1", "./js/dev.js?v=4.17.1", "./js/dragon.js?v=4.17.1", "./js/draw.js?v=4.17.1", "./js/drive.js?v=4.17.1", "./js/duo.js?v=4.17.1", "./js/economy.js?v=4.17.1", "./js/edit411.js?v=4.17.1", "./js/farm.js?v=4.17.1", "./js/find416.js?v=4.17.1", "./js/fun.js?v=4.17.1", "./js/fun415.js?v=4.17.1", "./js/fun44.js?v=4.17.1", "./js/games.js?v=4.17.1", "./js/games2.js?v=4.17.1", "./js/gchat.js?v=4.17.1", "./js/gfx45.js?v=4.17.1", "./js/gift.js?v=4.17.1", "./js/house3.js?v=4.17.1", "./js/house4.js?v=4.17.1", "./js/ideas.js?v=4.17.1", "./js/ideas2.js?v=4.17.1", "./js/invite.js?v=4.17.1", "./js/life.js?v=4.17.1", "./js/life48.js?v=4.17.1", "./js/live3d.js?v=4.17.1", "./js/love.js?v=4.17.1", "./js/main.js?v=4.17.1", "./js/mansion.js?v=4.17.1", "./js/map411.js?v=4.17.1", "./js/media414.js?v=4.17.1", "./js/memo.js?v=4.17.1", "./js/meta.js?v=4.17.1", "./js/mob415.js?v=4.17.1", "./js/mobs.js?v=4.17.1", "./js/mu417.js?v=4.17.1", "./js/music.js?v=4.17.1", "./js/own49.js?v=4.17.1", "./js/p2p.js?v=4.17.1", "./js/pets.js?v=4.17.1", "./js/place48.js?v=4.17.1", "./js/play.js?v=4.17.1", "./js/polish.js?v=4.17.1", "./js/prefs.js?v=4.17.1", "./js/propose.js?v=4.17.1", "./js/proxy412.js?v=4.17.1", "./js/puzzles.js?v=4.17.1", "./js/ride410.js?v=4.17.1", "./js/road48.js?v=4.17.1", "./js/roadmap.js?v=4.17.1", "./js/secure.js?v=4.17.1", "./js/settings.js?v=4.17.1", "./js/sheet.js?v=4.17.1", "./js/sys.js?v=4.17.1", "./js/town.js?v=4.17.1", "./js/ui32.js?v=4.17.1", "./js/ux44.js?v=4.17.1", "./js/vault.js?v=4.17.1", "./js/w3d.js?v=4.17.1", "./js/wallet.js?v=4.17.1", "./js/war410.js?v=4.17.1", "./js/ward.js?v=4.17.1", "./js/world.js?v=4.17.1", "./js/world2.js?v=4.17.1", "./js/world48.js?v=4.17.1"];
const CDN=/^https:\/\/(cdn\.jsdelivr\.net|www\.gstatic\.com\/firebasejs|cdnjs\.cloudflare\.com|fonts\.(googleapis|gstatic)\.com)\//;
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).catch(()=>{}))});
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  if(CDN.test(r.url)){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res})));return}
  if(u.origin!==location.origin)return;
  /* tệp có ?v= là bất biến theo phiên bản → lấy ngay từ bộ nhớ máy, không chờ mạng */
  if(u.searchParams.has('v')){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})));return}
  /* trang chính: lấy bản mới qua mạng, nhưng mạng chậm quá 2,5 giây thì mở ngay bản đã lưu */
  const net=fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res});
  const cached=()=>caches.match(r,{ignoreSearch:r.mode==='navigate'}).then(h=>h||caches.match('./index.html'));
  e.respondWith(new Promise(ok=>{let done=false;const fin=x=>{if(!done&&x){done=true;ok(x)}};
    net.then(fin).catch(()=>cached().then(h=>fin(h||Response.error())));
    setTimeout(()=>{if(!done&&!/version\.json/.test(u.pathname))cached().then(fin)},2500)}));
});
self.addEventListener('notificationclick',e=>{e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>cs.length?cs[0].focus():self.clients.openWindow('./')))});
