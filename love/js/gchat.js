/* ================= 3.7: Chat & nhãn dán khi đang chơi game =================
   Nút 💬 nổi khi đang chơi (tab Trò chơi, bàn cờ, mini game 3D, rạp phim): mở khung chat nhỏ, gửi chữ / nhãn dán / cảm xúc nhanh.
   Nhãn dán người ấy gửi bật to giữa màn hình khi đang chơi; có huy hiệu số tin chưa đọc. Dùng chung lịch sử chat của hai bạn. */
const GC={on:false,open:false,seen:0,n:0,popT:0};
function gcActive(){const sc=!!document.getElementById('scrim');if(!sc&&!(typeof MG!=='undefined'&&MG.k))GC.on=false;
  return GC.on||(typeof MG!=='undefined'&&!!MG.k)||S.tab==='games'||(typeof CIN!=='undefined'&&CIN.open)}
function gcLabel(m){if(m.kind==='sticker'){const s=(STICKERS[+m.s]||[])[0];return s?`<span class="gc-sk">${s}</span><small>${esc((STICKERS[+m.s]||[])[1]||'')}</small>`:'Nhãn dán'}
  return m.text?esc(m.text):({img:'📷 Ảnh',video:'🎬 Video',file:'📎 Tệp',voice:'🎙️ Tin thoại'}[m.kind]||'')}
function gcSend(o){S.B.col('notes').add({from:S.me,t:Date.now(),...o}).then(()=>{try{questProg('chat')}catch(e){}}).catch(()=>toast('Chưa gửi được'));try{sfx('msg')}catch(e){}
  if(o.kind==='sticker')gcPop(+o.s,true)}
function gcPop(i,mine){const st=STICKERS[i];if(!st)return;const d=document.createElement('div');d.className='gc-pop'+(mine?' me':'');d.innerHTML=`<img src="${stickerUrl({s:i})}" alt="${esc(st[1])}">`;document.body.appendChild(d);setTimeout(()=>d.remove(),2400)}
function gcEls(){let b=document.getElementById('gcBtn');if(!b){b=document.createElement('button');b.id='gcBtn';b.className='gc-btn';b.setAttribute('aria-label','Chat khi chơi');b.innerHTML='💬<i id="gcN" hidden></i>';b.onclick=()=>gcToggle();document.body.appendChild(b)}
  let p=document.getElementById('gcPan');if(!p){p=document.createElement('div');p.id='gcPan';p.className='gc-pan';p.hidden=true;
    p.innerHTML=`<div class="gc-hd"><b>💬 Chat với <span id="gcWho"></span></b><button class="iconbtn" id="gcX" aria-label="Thu gọn">✕</button></div><div class="gc-list" id="gcList"></div>
      <div class="gc-qk">${['😂','😍','😱','👏','💗','😤','🥺','🔥'].map(e=>`<button data-gq="${e}">${e}</button>`).join('')}</div>
      <div class="gc-stk" id="gcStk">${STICKERS.map(([e,t],i)=>`<button data-gs="${i}" title="${esc(t)}"><b>${e}</b><small>${esc(t)}</small></button>`).join('')}</div>
      <form class="gc-in" id="gcForm"><button type="button" class="iconbtn" id="gcStkB" aria-label="Nhãn dán">🙂</button><input id="gcTxt" maxlength="300" placeholder="Nhắn khi đang chơi…" enterkeyhint="send" autocomplete="off"><button class="btn sm" type="submit">Gửi</button></form>`;
    document.body.appendChild(p);
    p.querySelector('#gcX').onclick=()=>gcToggle(false);
    p.querySelector('#gcStkB').onclick=()=>p.classList.toggle('stk');
    p.querySelector('#gcForm').onsubmit=e=>{e.preventDefault();const i=p.querySelector('#gcTxt'),t=i.value.trim();if(!t)return;i.value='';gcSend({text:t})};
    p.querySelectorAll('[data-gq]').forEach(x=>x.onclick=()=>gcSend({text:x.dataset.gq}));
    p.querySelectorAll('[data-gs]').forEach(x=>x.onclick=()=>{p.classList.remove('stk');gcSend({kind:'sticker',s:+x.dataset.gs})});
    ['pointerdown','touchstart','click'].forEach(t=>p.addEventListener(t,e=>e.stopPropagation()))}
  return {b,p}}
function gcToggle(v){const {p}=gcEls();GC.open=v==null?!GC.open:v;p.hidden=!GC.open;if(GC.open){GC.n=-1;gcRender(true);const n=document.getElementById('gcN');if(n)n.hidden=true}}
function gcRender(force){const {p}=gcEls(),L=(S.notes||[]).filter(n=>!n.del&&(n.text||n.kind)),n=L.length;if(!force&&n===GC.n)return;GC.n=n;
  p.querySelector('#gcWho').textContent=nm(partner());const box=p.querySelector('#gcList');
  box.innerHTML=L.slice(-12).map(m=>`<div class="gc-m ${m.from===S.me?'me':''}"><span>${gcLabel(m)}</span></div>`).join('')||'<p class="mu sm">Chưa có tin nhắn nào.</p>';box.scrollTop=box.scrollHeight;
  const last=L[n-1];if(last)GC.seen=Math.max(GC.seen,last.t||0)}
setInterval(()=>{if(!S.state||!S.me||!S.B)return;const act=gcActive(),{b,p}=gcEls();b.hidden=!act;if(!act&&GC.open)gcToggle(false);
  const L=(S.notes||[]);if(!GC.seen){GC.seen=L.length?L[L.length-1].t||Date.now():Date.now();return}
  const fresh=L.filter(m=>m.from!==S.me&&(m.t||0)>GC.seen);
  if(GC.open)gcRender(false);else{if(act)fresh.forEach(m=>{if(m.kind==='sticker'&&(m.t||0)>GC.popT){GC.popT=m.t;gcPop(+m.s,false)}});const nEl=b.querySelector('#gcN');nEl.hidden=!fresh.length;nEl.textContent=fresh.length>9?'9+':fresh.length}
},700);
/* đánh dấu "đang chơi" khi mở bàn cờ hoặc bất kỳ trò nào */
(function(){if(typeof drawBoard==='function'){const _d=drawBoard;drawBoard=function(){GC.on=true;return _d.apply(this,arguments)}}
  if(typeof GAMES31!=='undefined')GAMES31.forEach(g=>{const _o=g.open;g.open=function(){const r=_o.apply(this,arguments);setTimeout(()=>{if(document.getElementById('scrim'))GC.on=true},120);return r}});
  if(typeof openBoardMenu==='function'){const _b=openBoardMenu;openBoardMenu=function(){const r=_b.apply(this,arguments);GC.on=true;return r}}})();
/* ---------- 3.7.1: bong bóng chat nổi + tuỳ chọn tắt/mở, thu hồi tin ---------- */
function gcBubOn(){return ls.get('gcBub',true)}
function gcBubble(m){if(!gcBubOn()||GC.open)return;let box=document.getElementById('gcBubs');if(!box){box=document.createElement('div');box.id='gcBubs';box.className='gc-bubs';document.body.appendChild(box)}
  const E=S.state.emoji||{},d=document.createElement('div');d.className='gc-bub';
  d.innerHTML=`<span class="av">${E[m.from]||'💗'}</span><button class="tx" aria-label="Mở chat">${m.kind==='sticker'?`<img src="${stickerUrl({s:+m.s})}" alt="Nhãn dán">`:gcLabel(m)}</button><button class="x" aria-label="Xoá bong bóng">✕</button>`;
  d.querySelector('.tx').onclick=()=>{gcClearBubs();gcToggle(true)};d.querySelector('.x').onclick=e=>{e.stopPropagation();d.classList.add('out');setTimeout(()=>d.remove(),250)};
  ['pointerdown','touchstart','click'].forEach(t=>d.addEventListener(t,e=>e.stopPropagation()));
  box.appendChild(d);while(box.children.length>3)box.firstChild.remove();setTimeout(()=>{if(d.isConnected){d.classList.add('out');setTimeout(()=>d.remove(),250)}},7000)}
function gcClearBubs(){const b=document.getElementById('gcBubs');if(b)b.innerHTML=''}
/* theo dõi tin mới của người ấy → bong bóng (khi đang chơi, khung chat đang đóng) */
GC.bubT=0;setInterval(()=>{if(!S.state||!S.me||!S.notes)return;const L=S.notes;if(!GC.bubT){GC.bubT=L.length?L[L.length-1].t||Date.now():Date.now();return}
  const fresh=L.filter(m=>m.from!==S.me&&!m.del&&(m.t||0)>GC.bubT&&(m.text||m.kind));if(!fresh.length)return;GC.bubT=Math.max(...fresh.map(m=>m.t));
  if(gcActive()&&!GC.open)fresh.slice(-3).forEach(gcBubble)},800);
/* tiêu đề khung chat: công tắc bong bóng · chạm tin của mình để thu hồi */
(function(){const _r=gcRender;gcRender=function(force){const was=GC.n;_r(force);const {p}=gcEls();
  if(!p.querySelector('#gcBubT')){const t=document.createElement('button');t.id='gcBubT';t.className='btn ghost sm';t.onclick=()=>{ls.set('gcBub',!gcBubOn());if(!gcBubOn())gcClearBubs();t.textContent=gcBubOn()?'🫧 Bong bóng: Bật':'🫧 Bong bóng: Tắt';toast(gcBubOn()?'Đã bật bong bóng chat khi chơi':'Đã tắt bong bóng chat — tin mới chỉ hiện số trên nút 💬')};
    p.querySelector('#gcX').before(t)}
  p.querySelector('#gcBubT').textContent=gcBubOn()?'🫧 Bong bóng: Bật':'🫧 Bong bóng: Tắt';
  if(GC.n===was&&!force)return;const L=(S.notes||[]).filter(n=>!n.del&&(n.text||n.kind)).slice(-12),els=p.querySelectorAll('#gcList .gc-m');
  els.forEach((el,i)=>{const m=L[i];if(!m||m.from!==S.me)return;el.title='Chạm để thu hồi';el.onclick=()=>{if(el.querySelector('.gc-del'))return;const b=document.createElement('button');b.className='gc-del';b.textContent='🗑️ Thu hồi';
    b.onclick=async e=>{e.stopPropagation();try{await S.B.doc('notes/'+m.id).set({from:m.from,t:m.t,del:true});m.del=true;toast('Đã thu hồi tin');GC.n=-1;gcRender(true)}catch(err){toast('Chưa thu hồi được')}};el.appendChild(b);setTimeout(()=>b.remove(),4000)}})}})();
/* ---------- 3.8: kéo nút 💬 (và bong bóng) tới chỗ tuỳ thích, tự bám mép ---------- */
function gcPlace(){const b=document.getElementById('gcBtn');if(!b)return;const p=ls.get('gcPos',null),W0=innerWidth,H0=innerHeight;
  if(p){const x=clamp(p.x*W0,6,W0-56),y=clamp(p.y*H0,60,H0-120);b.style.left=x+'px';b.style.top=y+'px';b.style.right='auto';b.style.bottom='auto'}
  const r=b.getBoundingClientRect(),bx=document.getElementById('gcBubs');if(bx){const left=r.left+r.width/2<W0/2;bx.style.bottom='auto';bx.style.top=Math.max(8,r.top-6)+'px';
    if(left){bx.style.left=(r.right+8)+'px';bx.style.right='auto';bx.style.alignItems='flex-start';bx.classList.add('l')}else{bx.style.right=(W0-r.left+8)+'px';bx.style.left='auto';bx.style.alignItems='flex-end';bx.classList.remove('l')}}}
(function(){const {b}=gcEls();let st=null,moved=false;b.style.touchAction='none';
  b.addEventListener('pointerdown',e=>{st={x:e.clientX,y:e.clientY,r:b.getBoundingClientRect()};moved=false;try{b.setPointerCapture(e.pointerId)}catch(x){}});
  b.addEventListener('pointermove',e=>{if(!st)return;const dx=e.clientX-st.x,dy=e.clientY-st.y;if(!moved&&Math.hypot(dx,dy)<8)return;moved=true;b.classList.add('drag');
    ls.set('gcPos',{x:(st.r.left+dx)/innerWidth,y:(st.r.top+dy)/innerHeight});gcPlace()});
  const up=()=>{if(!st)return;st=null;b.classList.remove('drag');if(moved){const r=b.getBoundingClientRect(),left=r.left+r.width/2<innerWidth/2;ls.set('gcPos',{x:(left?8:innerWidth-58)/innerWidth,y:r.top/innerHeight});b.classList.add('snap');gcPlace();setTimeout(()=>b.classList.remove('snap'),260);GC.dragT=Date.now()}};
  b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);
  b.onclick=()=>{if(Date.now()-(GC.dragT||0)<350)return;gcToggle()};
  addEventListener('resize',gcPlace);gcPlace()})();
(function(){const _b=gcBubble;gcBubble=function(m){_b(m);gcPlace()}})();
