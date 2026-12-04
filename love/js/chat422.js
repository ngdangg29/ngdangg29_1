/* ================= 4.22: Nhạc YouTube + gọi thoại cùng lúc · Tin nhắn hiện trên đầu nhân vật · Khung chat thế giới =================
   1) Khi gọi thoại/video: mặc định nhạc VẪN PHÁT, tự nhỏ lại (chọn được: nhỏ lại / giữ nguyên / tạm dừng); tự phát lại nếu trình duyệt dừng nhạc lúc mở micro.
   2) Bong bóng trên đầu nhân vật: nhiều dòng, chữ to, có viền màu theo người nói; tin chat thường cũng hiện trên đầu khi đang ở thế giới 3D.
   3) Khung chat thế giới: dòng tin nổi gọn bên trái + khung chat mở rộng chữ to, lưu chung lịch sử chat của hai bạn. */

/* ---------- 1. Nhạc khi đang gọi ---------- */
function muCallMode(){return ls.get('muCallMode','duck')}
const MC22={st:'off',callT:0,was:false,lastPlay:0,paused:false,resumeN:0,told:0};
(function(){const _v=typeof mu5Vol==='function'?mu5Vol:()=>ls.get('muVol',85);
  mu5Vol=function(){const v=_v(),call=typeof CL!=='undefined'&&CL.st!=='off';return call&&muCallMode()==='duck'?Math.round(v*ls.get('muCallVol',45)/100):v}})();
(function(){if(typeof muToggle!=='function')return;const _t=muToggle;muToggle=function(){if(typeof YT0!=='undefined'&&YT0.st===1)MC22.was=false;return _t.apply(this,arguments)}})();
function mc22Spat(){return typeof F5!=='undefined'&&(F5.fading||F5.spat>=0)}
setInterval(()=>{try{if(typeof YT0==='undefined'||!YT0.p||!YT0.ready)return;const call=typeof CL!=='undefined'&&CL.st!=='off',m=muCallMode(),now=Date.now();
  if(YT0.st===1)MC22.lastPlay=now;
  if(call&&MC22.st==='off'){MC22.callT=now;MC22.was=now-MC22.lastPlay<2500;MC22.resumeN=0;
    if(MC22.was&&m!=='pause'&&now-MC22.told>60000){MC22.told=now;toast(m==='duck'?'🎵 Nhạc vẫn phát (nhỏ lại) trong lúc gọi — đổi ở 🎵 Nhạc › Cài đặt':'🎵 Nhạc vẫn phát trong lúc gọi')}}
  if(!call&&MC22.st!=='off'){if(MC22.paused){MC22.paused=false;YT0.p.playVideo()}if(!mc22Spat())YT0.p.setVolume(mu5Vol())}
  MC22.st=call?'on':'off';if(!call)return;
  if(m==='pause'){if(YT0.st===1){YT0.p.pauseVideo();MC22.paused=true;toast('🎵 Tạm dừng nhạc khi đang gọi')}return}
  /* một số máy tự dừng nhạc khi micro bật — phát lại (chỉ trong 15 giây đầu, tối đa 3 lần) */
  if(MC22.was&&YT0.st===2&&now-MC22.callT<15000&&MC22.resumeN<3){MC22.resumeN++;YT0.p.playVideo()}
  if(!mc22Spat()){const v=mu5Vol(),cur=YT0.p.getVolume();if(Math.abs(cur-v)>1)YT0.p.setVolume(v)}
}catch(e){}},700);

/* ---------- 2. Bong bóng nhiều dòng trên đầu nhân vật ---------- */
function wcWrap(x,txt,maxW){const out=[];String(txt).split('\n').forEach(par=>{let cur='';par.split(/\s+/).filter(Boolean).forEach(w=>{const t=cur?cur+' '+w:w;if(!cur||x.measureText(t).width<=maxW)cur=t;else{out.push(cur);cur=w}});if(cur)out.push(cur)});
  const R=[];out.forEach(l=>{while(x.measureText(l).width>maxW&&l.length>1){let i=l.length;while(i>1&&x.measureText(l.slice(0,i)).width>maxW)i--;R.push(l.slice(0,i));l=l.slice(i)}R.push(l)});return R.length?R:['']}
function bubSprite22(txt,mine){const size=34,lh=Math.round(size*1.3),pad=22,tail=16,maxW=400,font=`600 ${size}px "Be Vietnam Pro",sans-serif`,c=document.createElement('canvas'),x=c.getContext('2d');x.font=font;
  let L=wcWrap(x,txt,maxW);if(L.length>4){L=L.slice(0,4);L[3]=L[3].replace(/.{0,2}$/u,'')+'…'}
  const w=Math.max(84,Math.ceil(Math.max(...L.map(l=>x.measureText(l).width)))+pad*2),bh=L.length*lh+pad,h=bh+tail+4;c.width=w+8;c.height=h;
  const col=mine?'#e0446c':'#7b5cff',r=Math.min(28,bh/2);x.translate(4,2);
  x.beginPath();x.moveTo(r,0);x.arcTo(w,0,w,bh,r);x.arcTo(w,bh,0,bh,r);x.lineTo(w/2+12,bh);x.lineTo(w/2,bh+tail);x.lineTo(w/2-12,bh);x.arcTo(0,bh,0,0,r);x.arcTo(0,0,w,0,r);x.closePath();
  x.fillStyle='rgba(255,255,255,.97)';x.fill();x.lineWidth=4;x.strokeStyle=col;x.stroke();
  x.font=font;x.fillStyle='#2b1a30';x.textAlign='center';x.textBaseline='middle';L.forEach((l,i)=>x.fillText(l,w/2,pad/2+lh*i+lh/2+1));
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthTest:false}));
  const k=.0056;sp.scale.set(c.width*k,c.height*k,1);sp.center.set(.5,0);sp.renderOrder=11;return sp}
(function(){if(typeof bubble3D!=='function')return;const _b=bubble3D;bubble3D=function(c,txt,ms){const s=String(txt==null?'':txt),dur=Math.max(ms||3500,Math.min(12000,2500+s.length*90));const r=_b(c,s,dur);
  try{const o=c===LV.me?W.meObj:W.ptObj;if(o&&o.userData.bub){const old=o.userData.bub;o.remove(old);disposeSprite(old);const b=bubSprite22(s,c===LV.me);b.position.y=2.2;o.add(b);o.userData.bub=b;
    clearTimeout(o.userData.bubT22);o.userData.bubT22=setTimeout(()=>{if(o.userData.bub===b){o.remove(b);disposeSprite(b);o.userData.bub=null}},dur)}}catch(e){}return r}})();
/* nói trong thế giới: cho phép câu dài hơn (150 ký tự) */
sendSay3D=function(t){t=String(t||'').trim().slice(0,150);if(!t||!LV.me)return;LV.me.say=t;LV.me.sayId=uid();bubble3D(LV.me,t,5000);liveLog(S.me,t);livePublish3D(true);try{questProg('say')}catch(e){}};

/* ---------- 3. Khung chat thế giới ---------- */
const WC22={open:false,seenT:0,sig:'',lsig:'',unread:0,openT:0};
const WC_QK=['Lại đây nè 👋','Đi đâu đó?','Chờ mình xíu ⏳','Theo mình nha 🏃','Yêu lắm 💗','Ok 👌'],WC_EM=['😂','😍','🥰','😘','🥺','😤','👍','💗'];
function wcIn(){return S.tab==='house'&&typeof W!=='undefined'&&W.ready&&W.wrap&&W.wrap.isConnected&&!document.getElementById('scrim')}
function wcFs(){return ls.get('wcFs',16)}
function wcTxt(m){if(m.kind==='sticker'){const s=(typeof STICKERS!=='undefined'&&STICKERS[+m.s])||null;return s?s[0]+' '+s[1]:'🖼️ Nhãn dán'}
  const k={img:'📷 Ảnh',video:'🎬 Video',file:'📎 Tệp',voice:'🎙️ Tin thoại'}[m.kind];return (k?k+(m.text?' · ':''):'')+(m.text||'')}
function wcList(){return (S.notes||[]).filter(m=>!m.del&&(m.text||m.kind))}
function wcTime(t){const d=new Date(t||0),n=new Date();const hm=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');return d.toDateString()===n.toDateString()?hm:`${d.getDate()}/${d.getMonth()+1} ${hm}`}
function wcStop(el){['pointerdown','pointermove','pointerup','touchstart','touchmove','wheel','click','dblclick'].forEach(t=>el.addEventListener(t,e=>e.stopPropagation(),{passive:true}))}
function wcEls(){let f=document.getElementById('wcFeed');if(!f){f=document.createElement('div');f.id='wcFeed';f.className='wc-feed';f.hidden=true;wcStop(f);f.onclick=()=>wcOpen(true);document.body.appendChild(f)}
  let p=document.getElementById('wcPan');if(!p){p=document.createElement('div');p.id='wcPan';p.className='wc-pan';p.hidden=true;wcStop(p);
    p.innerHTML=`<div class="wc-hd"><b>💬 Trò chuyện</b><span class="wc-st" id="wcSt"></span><span class="sp"></span>
      <button type="button" data-wc="fs-" aria-label="Chữ nhỏ hơn">A−</button><button type="button" data-wc="fs+" aria-label="Chữ to hơn">A+</button><button type="button" data-wc="full" aria-label="Mở khung chat đầy đủ">⤢</button><button type="button" data-wc="x" aria-label="Thu gọn">✕</button></div>
      <div class="wc-list" id="wcList"></div>
      <div class="wc-qk">${WC_EM.map(e=>`<button type="button" data-wq="${e}">${e}</button>`).join('')}${WC_QK.map(e=>`<button type="button" class="ph" data-wq="${esc(e)}">${esc(e)}</button>`).join('')}</div>
      <form class="wc-in" id="wcForm"><textarea id="wcIn" rows="1" maxlength="300" placeholder="Nhắn… (hiện trên đầu nhân vật)" enterkeyhint="send" autocomplete="off"></textarea><button class="wc-send" type="submit" aria-label="Gửi">➤</button></form>`;
    document.body.appendChild(p);
    p.querySelectorAll('[data-wc]').forEach(b=>b.onclick=()=>{const k=b.dataset.wc;if(k==='x')wcOpen(false);else if(k==='full'){wcOpen(false);openChat()}else{ls.set('wcFs',Math.max(13,Math.min(24,wcFs()+(k==='fs+'?2:-2))));wcApplyFs();wcRender(true)}});
    p.querySelectorAll('[data-wq]').forEach(b=>b.onclick=()=>{const v=b.dataset.wq,i=$('#wcIn');if(b.classList.contains('ph')||!i.value.trim()){wcSend(v)}else{i.value+=v;i.focus()}});
    const i=p.querySelector('#wcIn');const grow=()=>{i.style.height='auto';i.style.height=Math.min(i.scrollHeight,wcFs()*4.6)+'px'};i.oninput=grow;
    i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();p.querySelector('#wcForm').requestSubmit()}};i.onkeyup=e=>e.stopPropagation();
    p.querySelector('#wcForm').onsubmit=e=>{e.preventDefault();const v=i.value.trim();if(!v)return;wcSend(v);i.value='';grow();i.focus()};
    wcApplyFs()}
  return {f,p}}
function wcApplyFs(){const p=document.getElementById('wcPan');if(p)p.style.setProperty('--wcfs',wcFs()+'px')}
async function wcSend(t){t=String(t||'').trim().slice(0,300);if(!t)return;haptic(8);
  try{if(LV.me&&W.ready)sendSay3D(t)}catch(e){}
  try{sfx('msg')}catch(e){}
  try{await S.B.col('notes').add({from:S.me,text:await encTxt(t),t:Date.now(),w3:1});questProg('chat')}catch(e){toast(e&&e.code==='quota_exceeded'?'Hết dung lượng lưu trữ':'Chưa lưu được tin vào khung chat')}}
function wcOpen(v){const {p,f}=wcEls();WC22.open=v==null?!WC22.open:!!v;p.hidden=!WC22.open;WC22.sig='';if(WC22.open){WC22.unread=0;WC22.openT=Date.now();f.hidden=true;wcPos();wcRender(true);wcRead();
    if(!matchMedia('(pointer:coarse)').matches)setTimeout(()=>{const i=$('#wcIn');i&&i.focus()},60)}else{const i=$('#wcIn');i&&i.blur();wcFeed(true)}wcDot()}
function wcRead(){try{if(typeof CHAT!=='undefined'&&typeof markChatRead==='function'){const o=CHAT.open;CHAT.open=true;markChatRead();CHAT.open=o}}catch(e){}}
function wcRender(force){const p=document.getElementById('wcPan');if(!p||p.hidden)return;const L=wcList().slice(-80),sig=L.length+':'+(L.length?L[L.length-1].id||L[L.length-1].t:0)+':'+wcFs();if(!force&&sig===WC22.lsig)return;WC22.lsig=sig;
  const box=p.querySelector('#wcList'),atEnd=box.scrollHeight-box.scrollTop-box.clientHeight<60,E=S.state.emoji||{};let last='';
  box.innerHTML=L.length?L.map(m=>{const me=m.from===S.me,day=new Date(m.t||0).toDateString(),dv=day!==last?`<div class="wc-day">${new Date(m.t||0).toLocaleDateString('vi-VN',{weekday:'long',day:'numeric',month:'numeric'})}</div>`:'';last=day;
    const body=m.kind==='sticker'?`<img class="wc-stk" src="${stickerUrl(m)}" alt="Nhãn dán">`:m.kind==='img'&&m.img&&safeImg(m.img)?`<img class="wc-img" src="${safeImg(m.img)}" alt="Ảnh">${m.text?`<div>${esc(m.text)}</div>`:''}`:esc(wcTxt(m));
    return `${dv}<div class="wc-m ${me?'me':'pt'}"><div class="wc-n">${E[m.from]||''} ${esc(charLabel(m.from))}${m.w3?' <i title="Nhắn trong thế giới 3D">🌍</i>':''} · ${wcTime(m.t)}</div><div class="wc-b">${body}</div></div>`}).join(''):'<div class="wc-empty">Chưa có tin nào — nhắn câu đầu tiên nhé 💗</div>';
  if(atEnd||force)box.scrollTop=box.scrollHeight;
  const st=p.querySelector('#wcSt');if(st){const on=typeof ptOn==='function'&&ptOn(LV.ptPrev);st.textContent=on?`🟢 ${charLabel(partner())} đang ở đây`:`⚪ ${charLabel(partner())} chưa vào nhà — tin vẫn lưu ở chat`}}
function wcFeed(force){const {f}=wcEls();if(!wcIn()||WC22.open||!ls.get('wcFeed',true)){f.hidden=true;return}const now=Date.now(),L=wcList().filter(m=>now-(m.t||0)<25000).slice(-4);
  if(!L.length){f.hidden=true;WC22.sig='';return}const sig=L.map(m=>m.id||m.t).join(',');f.hidden=false;if(sig===WC22.sig&&!force)return;WC22.sig=sig;
  f.innerHTML=L.map(m=>`<div class="wc-l ${m.from===S.me?'me':'pt'}"><span><b>${esc(charLabel(m.from))}:</b> ${esc(wcTxt(m))}</span></div>`).join('')+'<div class="wc-tap">Chạm để mở khung chat</div>'}
function wcDot(){const b=document.querySelector('.w3d [data-h=say]');if(!b)return;let d=b.querySelector('.wc-dot');if(!d){d=document.createElement('i');d.className='wc-dot';b.appendChild(d)}d.hidden=!WC22.unread||WC22.open;d.textContent=WC22.unread>9?'9+':WC22.unread}
function wcPos(){const p=document.getElementById('wcPan'),f=document.getElementById('wcFeed');if(!W.wrap||!W.wrap.isConnected)return;const r=W.wrap.getBoundingClientRect(),vv=window.visualViewport;
  if(p&&!p.hidden){let top=r.top+8,h=Math.min(r.height*.66,520);if(vv&&vv.height<innerHeight*.82){top=vv.offsetTop+6;h=Math.min(h,vv.height-12)}
    p.style.top=top+'px';p.style.left=(r.left+8)+'px';p.style.width=Math.min(r.width-16,560)+'px';p.style.height=Math.max(240,h)+'px'}
  if(f){f.style.left=(r.left+10)+'px';f.style.bottom=(innerHeight-r.bottom+178)+'px';f.style.maxWidth=Math.min(r.width-150,340)+'px'}}
if(window.visualViewport){visualViewport.addEventListener('resize',wcPos);visualViewport.addEventListener('scroll',wcPos)}addEventListener('resize',wcPos);
/* nút 💬 Nói → khung chat mới */
(function(){if(typeof hud!=='function')return;const _h=hud;hud=function(k,e){if(k==='say'){haptic(8);try{sfx('tap')}catch(x){}wcOpen();return}return _h.apply(this,arguments)}})();
/* tin mới: hiện trên đầu nhân vật + dòng tin nổi; không bật thông báo trùng khi đang ở thế giới */
(function(){const _o=onNew;onNew=function(kind,list,label){if(kind==='notes'&&wcIn()&&typeof CHAT!=='undefined'){const o=CHAT.open;CHAT.open=true;try{return _o.apply(this,arguments)}finally{CHAT.open=o}}return _o.apply(this,arguments)}})();
setInterval(()=>{try{if(!S.state||!S.me||!S.notes)return;const L=S.notes;
  if(!WC22.seenT){WC22.seenT=L.length?Math.max(...L.map(m=>m.t||0)):Date.now();return}
  const fresh=L.filter(m=>(m.t||0)>WC22.seenT&&!m.del&&(m.text||m.kind));
  if(fresh.length){WC22.seenT=Math.max(...fresh.map(m=>m.t||0));
    if(wcIn()&&LV.me){const ptHere=typeof ptOn==='function'&&ptOn(LV.ptPrev);
      fresh.forEach(m=>{const mine=m.from===S.me;if(!mine&&!WC22.open)WC22.unread++;
        if(m.w3)return;/* tin gõ trong thế giới đã hiện trên đầu qua kênh trực tiếp */
        if(mine)bubble3D(LV.me,wcTxt(m).slice(0,150),5000);else if(ptHere&&LV.pt)bubble3D(LV.pt,wcTxt(m).slice(0,150),5000)})}}
  if(WC22.open){if(!wcIn()){wcOpen(false)}else{wcRender();if(fresh.length)wcRead()}}
  wcFeed();wcPos();wcDot()}catch(e){}},600);
(function(){if(typeof searchIndex!=='function')return;const _s=searchIndex;searchIndex=function(){const L=_s();L.push({e:'💬',n:'Khung chat trong thế giới 3D',k:norm44('khung chat the gioi noi tin nhan tren dau nhan vat bong bong chu to'),f:()=>{S.tab='house';ls.set('tab','house');render();setTimeout(()=>wcOpen(true),900)}});return L}})();
