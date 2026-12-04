/* ================= 4.16: 🎞️ Tra phim — tìm một lần, thấy mọi nơi xem hợp pháp =================
   Gõ tên phim ở 🔎 Tìm phim → ngoài kết quả YouTube còn có:
   · 📖 Thông tin phim (Wikipedia tiếng Việt)
   · 🏛️ Kho phim miễn phí, hợp pháp Archive.org (phim công cộng/kinh điển) — phát NGAY trong rạp bằng tệp MP4, đồng bộ dừng/tua cho cả hai
   · 📺 Tìm trên nền tảng có bản quyền (Netflix, FPT Play, VieON, Galaxy Play, TV360, iQIYI, WeTV, Prime Video…) + nguồn đồng chí tự thêm ở 🌐 → mở app/trang đó, dùng ⏱️ đếm ngược để cùng bấm Play
   Không tích hợp trang chiếu phim lậu. */
const F6={q:'',ar:null,arBusy:false,arErr:'',wk:null,seq:0};
const F6_COLL='feature_films OR moviesandfilms OR silent_films OR film_noir OR SciFi_Horror OR Comedy_Films OR classic_cartoons OR animationandcartoons OR vintage_cartoons OR classic_tv';
const F6_PLAT=[{e:'🅽',n:'Netflix',h:'netflix.com',s:'https://www.netflix.com/search?q={q}'},{e:'📺',n:'FPT Play',h:'fptplay.vn'},{e:'🟢',n:'VieON',h:'vieon.vn'},{e:'🌌',n:'Galaxy Play',h:'galaxyplay.vn'},
  {e:'📡',n:'TV360',h:'tv360.vn'},{e:'🟩',n:'iQIYI',h:'iq.com'},{e:'🟦',n:'WeTV',h:'wetv.vip'},{e:'📦',n:'Prime Video',h:'primevideo.com',s:'https://www.primevideo.com/search/?phrase={q}'},{e:'🍎',n:'Apple TV',h:'tv.apple.com'},{e:'▶️',n:'YouTube (thuê/mua)',h:'youtube.com',s:'https://www.youtube.com/results?search_query={q}+full+movie'}];
function f6Host(u){try{return new URL(u).hostname.replace(/^(www|m)\./,'')}catch(e){return ''}}
function f6Plats(){const seen=new Set(),L=[];F6_PLAT.forEach(p=>{seen.add(p.h);L.push(p)});
  (typeof c4Sites==='function'?c4Sites():[]).forEach(s=>{const h=f6Host(s.u);if(!h||/archive\.org|vimeo\.com|youtube\.com/.test(h)||[...seen].some(x=>h.endsWith(x)))return;seen.add(h);L.push({e:s.e||'🌐',n:s.n||h,h,s:s.s||''})});return L}
function f6Url(p,q){const e=encodeURIComponent(q);return p.s?p.s.replace('{q}',e):`https://www.google.com/search?q=${encodeURIComponent('site:'+p.h+' '+q)}`}
/* Archive.org */
async function f6Archive(q){const words=q.replace(/[^\p{L}\p{N}\s]/gu,' ').trim();if(!words)return [];
  const qs=`(title:(${words}) OR subject:(${words})) AND mediatype:movies AND collection:(${F6_COLL})`;
  const u='https://archive.org/advancedsearch.php?q='+encodeURIComponent(qs)+'&fl[]=identifier&fl[]=title&fl[]=year&fl[]=runtime&fl[]=downloads&sort[]=downloads+desc&rows=12&output=json';
  const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),12000);try{const r=await fetch(u,{signal:ac.signal});if(!r.ok)throw new Error('HTTP '+r.status);const j=await r.json();
    return ((j.response||{}).docs||[]).map(d=>({id:d.identifier,n:String(d.title||d.identifier),y:d.year||'',rt:String(d.runtime||'').slice(0,12),dl:d.downloads||0}))}finally{clearTimeout(tm)}}
async function f6ArFile(id){const r=await fetch('https://archive.org/metadata/'+encodeURIComponent(id));if(!r.ok)throw new Error('HTTP '+r.status);const j=await r.json(),F=(j.files||[]).filter(f=>/\.(mp4|m4v|webm|ogv)$/i.test(f.name));
  const eco=typeof av==='function'&&av('eco'),rank=f=>{const n=f.name.toLowerCase(),fm=String(f.format||'');let s=/\.mp4$|\.m4v$/.test(n)?0:/\.webm$/.test(n)?2:4;if(/512kb/i.test(n+fm))s+=eco?-1:1;if(/h\.264|mpeg4/i.test(fm))s-=.5;return s};
  F.sort((a,b)=>rank(a)-rank(b));const f=F[0];return f?`https://archive.org/download/${encodeURIComponent(id)}/${f.name.split('/').map(encodeURIComponent).join('/')}`:''}
async function f6PlayAr(i,queue){const it=(F6.ar||[])[i];if(!it)return;toast('🏛️ Đang lấy tệp phim…');let url='';try{url=await f6ArFile(it.id)}catch(e){}
  const th=`https://archive.org/services/img/${it.id}`,n=it.n+(it.y&&!String(it.n).includes(String(it.y))?` (${it.y})`:'');
  const s=url?{t:'file',u:url}:{t:'ar',id:it.id,u:'https://archive.org/details/'+it.id};
  if(queue){c4QAdd({k:uid(),...s,n,th,by:S.me});return}c4Start(s,{n,th});if(!url)toast('Phim này chỉ xem được qua trình phát Archive — dùng ⏱️ đếm ngược để đồng bộ')}
/* Wikipedia */
async function f6Wiki(q){try{const s=await fetch('https://vi.wikipedia.org/w/api.php?action=query&list=search&format=json&origin=*&srlimit=1&srsearch='+encodeURIComponent(q+' phim')).then(r=>r.json());
  const t=(((s.query||{}).search||[])[0]||{}).title;if(!t)return null;const d=await fetch('https://vi.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(t.replace(/ /g,'_'))).then(r=>r.json());
  if(!d||!d.extract)return null;return {t:d.title||t,x:d.extract,img:(d.thumbnail||{}).source||'',u:((d.content_urls||{}).mobile||{}).page||('https://vi.wikipedia.org/wiki/'+encodeURIComponent(t))}}catch(e){return null}}
async function f6Find(q){q=String(q||'').trim();if(!q)return;const my=++F6.seq;F6.q=q;F6.ar=null;F6.arBusy=true;F6.arErr='';F6.wk=null;f6Upd();
  f6Wiki(q).then(w=>{if(my!==F6.seq)return;F6.wk=w;f6Upd()});
  try{const r=await f6Archive(q);if(my!==F6.seq)return;F6.ar=r}catch(e){if(my!==F6.seq)return;F6.arErr=e.name==='AbortError'?'quá lâu':(e.message||'lỗi')}F6.arBusy=false;f6Upd()}
function f6Html(){if(!F6.q)return '';const q=F6.q,P=f6Plats(),w=F6.wk;
  return `${w?`<div class="lbl">📖 Thông tin phim</div><div class="card flat f6-wk">${w.img?`<img src="${esc(w.img)}" alt="" loading="lazy">`:''}<div class="sp"><b>${esc(w.t)}</b><div class="sm f6-x">${esc(w.x.slice(0,320))}${w.x.length>320?'…':''}</div><a class="sm" href="${esc(w.u)}" target="_blank" rel="noopener">Đọc thêm trên Wikipedia ↗</a></div></div>`:''}
  <div class="lbl">📺 Xem có bản quyền: “${esc(q.slice(0,40))}”</div><div class="g-chips f6-pl">${P.map(p=>`<a class="chip" href="${esc(f6Url(p,q))}" target="_blank" rel="noopener">${esc(p.e)} ${esc(p.n)}</a>`).join('')}</div>
  <div class="row" style="gap:6px;flex-wrap:wrap"><button class="btn ghost sm" data-f6="cd">⏱️ Đếm ngược 3-2-1 cùng bấm Play</button><button class="btn ghost sm" data-f6="cdp">⏸️ Cùng dừng</button><button class="btn ghost sm" data-f6="site">➕ Thêm nền tảng khác</button></div>
  <div class="mu sm">Mở phim trên app/trang của nền tảng (mỗi người dùng tài khoản của mình), rồi bấm ⏱️ để cả hai cùng bấm Play một lúc. Khung chat 💬 và gọi 📞 vẫn dùng được.</div>
  <div class="lbl">🏛️ Phim miễn phí, hợp pháp — phát ngay trong rạp</div>
  ${F6.arBusy?'<div class="mu sm md-wait">🔎 Đang tìm trong kho Archive.org…</div>':F6.arErr?`<div class="card flat sm">⚠️ Kho Archive.org chưa trả lời (${esc(F6.arErr)}). <button class="btn ghost sm" data-f6="retry">Thử lại</button></div>`
   :(F6.ar||[]).length?`<div class="md-res">${F6.ar.map((r,i)=>mdRowHtml({n:r.n,th:`https://archive.org/services/img/${r.id}`,ch:`🏛️ Archive.org${r.y?' · '+r.y:''}${r.rt?' · '+r.rt:''}`},`<button class="btn sm" data-f6p="${i}" aria-label="Chiếu">▶️</button><button class="btn ghost sm" data-f6a="${i}" aria-label="Thêm hàng chờ">➕</button>`)).join('')}</div>`
   :'<div class="mu sm">Không có trong kho phim công cộng (kho này chủ yếu là phim kinh điển, tên tiếng Anh — thử gõ tên gốc, vd “Charlie Chaplin”, “Nosferatu”).</div>'}<div class="lbl">▶️ Trên YouTube</div>`}
function f6Upd(){const b=document.getElementById('f6');if(!b)return;b.innerHTML=f6Html();
  b.querySelectorAll('[data-f6p]').forEach(x=>x.onclick=()=>f6PlayAr(+x.dataset.f6p,false));b.querySelectorAll('[data-f6a]').forEach(x=>x.onclick=()=>f6PlayAr(+x.dataset.f6a,true));
  b.querySelectorAll('[data-f6]').forEach(x=>x.onclick=()=>{const k=x.dataset.f6;if(k==='cd')c4Count('go');else if(k==='cdp')c4Count('pause');else if(k==='retry')f6Find(F6.q);else if(k==='site'){C4.edit=true;c4Tab('sites')}})}
(function(){const _s=c4Search;c4Search=function(q){const r=_s.apply(this,arguments);f6Find(q);return r}})();
(function(){const _t=c4Tab;c4Tab=function(k){const r=_t.apply(this,arguments);if(k==='search'){const res=document.getElementById('c4Res');if(res&&!document.getElementById('f6')){const d=document.createElement('div');d.id='f6';d.className='f6';res.before(d);
  const q=document.getElementById('c4Q');if(q)q.placeholder='Gõ tên phim muốn xem…';if(!F6.q&&C4.q)f6Find(C4.q);else f6Upd()}}return r}})();
