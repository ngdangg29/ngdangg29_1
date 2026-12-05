/* ================= 4.34: 🧹 Màn hình chính gọn =================
   Bật mặc định (tắt trong ⋯ → 🧹 Màn hình gọn). Khi bật:
   - Cột nút phải chỉ giữ 🎥 🗺️ 🎙️ ⋯ (+ nút ghim); ✏️ Sắp xếp, 🛍️ Mua đồ, 🚗 Gọi xe chuyển vào menu ⋯.
   - Bỏ ô “tên khu” riêng: tên khu hiện gọn trong hàng 🏠 … 👣 (thay cho ô giờ/âm lịch).
   - Ẩn số ping khi mạng tốt (chỉ hiện khi mạng chậm); ẩn ô giờ.
   - Thanh chỉ số nhân vật chỉ hiện khi có chỉ số xuống thấp (< 35).
   - Dòng tin nhắn nổi chỉ giữ tin mới nhất, bỏ chữ “Chạm để mở khung chat”.
   - Mũi tên “💞 … m” chỉ hiện khi người ấy ở xa trên 25 m.
   - Khung gọi thu nhỏ: bỏ tên, chỉ giữ ảnh đại diện, thời gian và các nút.
   - Nút hành động & nút góc nhỏ gọn hơn; số xu trên thanh trên viết gọn (283K, 1,2Tr). */
const G34={on:()=>ls.get('gon434',true)};
function gon34Apply(){document.documentElement.classList.toggle('gon434',G34.on())}
gon34Apply();
function gon34Set(v){ls.set('gon434',!!v);gon34Apply();coin34();toast(v?'🧹 Đã bật màn hình gọn':'🧩 Đã hiện đầy đủ các nút trên màn hình')}
/* số xu gọn */
const kfmt34=n=>{n=+n||0;const f=(v,u)=>(v>=100?Math.floor(v):Math.floor(v*10)/10).toLocaleString('vi-VN')+u;return n>=1e9?f(n/1e9,'Tỷ'):n>=1e6?f(n/1e6,'Tr'):n>=1e4?f(n/1e3,'K'):n.toLocaleString('vi-VN')};
function coin34(){const el=document.getElementById('coins');if(!el||!S.state)return;const full=(S.state.coins||0).toLocaleString('vi-VN'),t=G34.on()?kfmt34(S.state.coins):full;el.title=full+' xu';if(el.textContent!==t){el._g34=1;el.textContent=t}}
(function(){let obs=null;const bind=()=>{const el=document.getElementById('coins');if(!el||el._o34)return;el._o34=1;obs=new MutationObserver(()=>{if(el._g34){el._g34=0;return}coin34()});obs.observe(el,{childList:true,characterData:true,subtree:true});coin34()};
  setInterval(bind,1500);bind()})();
/* thanh chỉ số: chỉ hiện khi có chỉ số thấp */
if(typeof updNeedsHud==='function'){const _u=updNeedsHud;updNeedsHud=function(){_u.apply(this,arguments);const h=W.wrap&&W.wrap.querySelector('#needsHud');if(!h||h.hidden||!G34.on())return;try{const n=needOf();h.hidden=Math.min(...Object.values(n))>=35}catch(e){}}}
/* mũi tên người ấy: chỉ khi ở xa */
if(typeof ptArrow47==='function'){const _p=ptArrow47;ptArrow47=function(){_p.apply(this,arguments);if(!G34.on())return;const w=W.wrap,el=w&&w.querySelector('.pe47'),me=LV.me,p=LV.pt;if(!el||el.hidden||!me||!p)return;
  if((p.fl||0)===(me.fl||0)&&Math.hypot(p.x-me.x,p.z-me.z)<25)el.hidden=true}}
/* dòng tin nổi: chỉ tin mới nhất */
if(typeof wcFeed==='function'){const _f=wcFeed;wcFeed=function(){const r=_f.apply(this,arguments);if(G34.on()){const f=document.getElementById('wcFeed');if(f&&!f.hidden){const L=f.querySelectorAll('.wc-l');L.forEach((x,i)=>{if(i<L.length-1)x.remove()});const t=f.querySelector('.wc-tap');if(t)t.remove()}}return r}}
/* tên khu vào hàng 🏠 … 👣 */
function zone34(){const w=W.wrap;if(!w||!W.ready)return;const h=w.querySelector('#hud428');if(!h)return;let s=h.querySelector('.zn434');
  if(!G34.on()){if(s)s.remove();return}if(!s){s=document.createElement('button');s.className='zn434';s.setAttribute('aria-label','Khu đang đứng — mở bản đồ');s.onclick=e=>{e.stopPropagation();try{hud('map',e)}catch(x){}};const f=h.querySelector('.fol430');f?h.insertBefore(s,f):h.appendChild(s)}
  const z=w.querySelector('#hudZone'),t=z?z.textContent.trim():'';if(s.textContent!==t)s.textContent=t;s.hidden=!t}
let t34=0;W.ticks=W.ticks||[];W.ticks.push(dt=>{t34+=dt;if(t34<.5)return;t34=0;zone34()});
/* menu ⋯: hàng truy cập nhanh trên cùng (các nút đã chuyển vào) + công tắc màn hình gọn */
(function(){if(typeof hud!=='function')return;const _h=hud;hud=function(k,e){const r=_h.apply(this,arguments);if(k!=='more')return r;const body=document.getElementById('sheetBody');if(!body||body.querySelector('.q434'))return r;
  const w=W.wrap,mk=(em,n,fn)=>`<button class="btn ghost" data-q34="${n}"><b>${em}</b><span>${n}</span></button>`,F={};const add=(em,n,fn)=>{F[n]=fn;return mk(em,n)};let h='';
  if(G34.on()){h+=add('✏️','Sắp xếp',()=>hud('edit'))+add('🛍️','Mua đồ',()=>hud('shop'));const car=w&&w.querySelector('.hud-tr [data-h=car]');if(car)h+=add('🚗','Gọi xe',()=>car.click())}
  h+=add('🧹',G34.on()?'Gọn: BẬT':'Gọn: TẮT',()=>gon34Set(!G34.on()));
  const d=document.createElement('div');d.className='q434';d.innerHTML=h;d.onclick=ev=>{const b=ev.target.closest('[data-q34]');if(!b)return;const f=F[b.dataset.q34];closeSheet();setTimeout(f,60)};body.prepend(d);return r}})();
