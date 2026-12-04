/* ================= 4.17: 🙈 Ẩn khung phát nhạc — nhạc vẫn chạy nền =================
   Nút 🙈 trên khung phát → khung biến mất (trình phát vẫn chạy ẩn phía sau, không dừng nhạc), thay bằng nút tròn 🎵 nhỏ kéo thả được:
   bấm 🎵 = hiện lại khung · bấm ⏯ = dừng/phát. Tuỳ chọn "ẩn hẳn" (không cả nút tròn) — khi đó điều khiển ở nút 🎵 trên thanh trên cùng (nút nhấp nháy khi đang phát). */
function muHid(){return !!ls.get('muHide',false)}
function muHideSet(on){ls.set('muHide',!!on);muHideApply();if(on)toast(ls.get('muHideAll',false)?'🙈 Đã ẩn — nhạc vẫn phát. Điều khiển ở nút 🎵 trên cùng':'🙈 Đã ẩn khung phát — nhạc vẫn phát. Bấm 🎵 tròn để hiện lại')}
function muHideApply(){const el=document.getElementById('muMini'),on=muHid()&&!!el;if(el)el.classList.toggle('hid',on);let p=document.getElementById('muPill');
  if(!on||ls.get('muHideAll',false)){if(p)p.remove();muPillUpd();return}
  if(!p){p=document.createElement('div');p.id='muPill';p.className='mu-pill';p.innerHTML='<button data-mp="show" aria-label="Hiện khung phát nhạc">🎵</button><button data-mp="play" aria-label="Phát/Tạm dừng" id="muPillP">⏸</button>';document.body.appendChild(p);
    const pos=ls.get('muPillPos',null);if(pos){p.style.left=pos[0]+'px';p.style.top=pos[1]+'px';p.style.right='auto'}
    let st=null,moved=false;p.addEventListener('pointerdown',e=>{const r=p.getBoundingClientRect();st={dx:e.clientX-r.left,dy:e.clientY-r.top,x:e.clientX,y:e.clientY};moved=false;try{p.setPointerCapture(e.pointerId)}catch(x){}});
    p.addEventListener('pointermove',e=>{if(!st)return;if(!moved&&Math.hypot(e.clientX-st.x,e.clientY-st.y)<8)return;moved=true;const r=p.getBoundingClientRect();
      p.style.left=Math.max(4,Math.min(innerWidth-r.width-4,e.clientX-st.dx))+'px';p.style.top=Math.max(4,Math.min(innerHeight-r.height-60,e.clientY-st.dy))+'px';p.style.right='auto'});
    p.addEventListener('pointerup',e=>{if(!st)return;st=null;if(moved){const r=p.getBoundingClientRect();ls.set('muPillPos',[Math.round(r.left),Math.round(r.top)]);return}
      const b=document.elementFromPoint(e.clientX,e.clientY),k=b&&b.closest('[data-mp]')&&b.closest('[data-mp]').dataset.mp;if(k==='play')muToggle();else if(k==='show')muHideSet(false)});
    p.addEventListener('pointercancel',()=>{st=null})}
  muPillUpd()}
function muPillUpd(){const on=typeof YT0!=='undefined'&&YT0.p&&YT0.st===1,pp=document.getElementById('muPillP'),p=document.getElementById('muPill');if(pp)pp.textContent=on?'⏸':'▶️';if(p)p.classList.toggle('on',!!on);
  const tb=document.getElementById('btnMusic');if(tb)tb.classList.toggle('mu-live',!!(on&&muHid()&&document.getElementById('muMini')))}
setInterval(muPillUpd,1000);
/* nút 🙈 trên khung phát */
(function(){const _m=muMini;muMini=function(){const fresh=!document.getElementById('muMini'),el=_m.apply(this,arguments);if(fresh&&el){const bar=el.querySelector('.mu-bar'),x=bar&&bar.querySelector('[data-mc="x"]');
  if(x&&!bar.querySelector('[data-mc="hide"]')){const b=document.createElement('button');b.dataset.mc='hide';b.setAttribute('aria-label','Ẩn khung phát, nhạc vẫn chạy');b.textContent='🙈';b.onclick=e=>{e.stopPropagation();muHideSet(true)};x.before(b)}}
  muHideApply();return el}})();
(function(){const _c=muClose;muClose=function(){const r=_c.apply(this,arguments);const p=document.getElementById('muPill');if(p)p.remove();muPillUpd();return r}})();
/* bảng Nhạc: nút hiện/ẩn ở thẻ Đang phát, tuỳ chọn ở thẻ Cài đặt */
(function(){const _r=muRender;muRender=function(){const r=_r.apply(this,arguments);try{const b=document.getElementById('muBody');if(!b)return r;
  if(YT0.tab==='now'&&YT0.p&&document.getElementById('muMini')&&!b.querySelector('#muHid')){const d=document.createElement('div');d.className='row';d.style.gap='6px';
    d.innerHTML=`<button class="btn ${muHid()?'':'ghost '}sm" id="muHid">${muHid()?'👁️ Hiện khung phát nhạc':'🙈 Ẩn khung phát (nhạc vẫn chạy)'}</button>`;b.prepend(d);d.querySelector('#muHid').onclick=()=>{muHideSet(!muHid());muRender()}}
  if(YT0.tab==='cfg'&&!b.querySelector('#muHA')){const d=document.createElement('div');d.className='md-cfg';
    d.innerHTML=`<div class="lbl">🙈 Khung phát nhạc</div><label class="row sm md-tg"><input type="checkbox" id="muHO" ${muHid()?'checked':''}><span>Ẩn khung phát — chỉ nghe nhạc nền</span></label><label class="row sm md-tg"><input type="checkbox" id="muHA" ${ls.get('muHideAll',false)?'checked':''}><span>Khi ẩn: ẩn hẳn, không hiện nút tròn 🎵 (điều khiển ở nút 🎵 trên cùng)</span></label>`;
    b.appendChild(d);d.querySelector('#muHO').onchange=e=>muHideSet(e.target.checked);d.querySelector('#muHA').onchange=e=>{ls.set('muHideAll',e.target.checked);muHideApply()}}}catch(e){}return r}})();
