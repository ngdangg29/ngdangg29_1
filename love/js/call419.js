/* ================= 4.19: 🎙️ Gọi thoại & video ngay trong game =================
   · Nút 🎙️ trên thanh phải của màn hình 3D: gọi thoại / gọi video / cài đặt âm thanh; khi đang gọi: bấm = tắt/bật micro nhanh.
   · Khung cuộc gọi tự thu gọn thành thanh nhỏ khi đang chơi (⤢ để mở to) — không che màn hình game.
   · 📺 Mặt người ấy hiện trong bong bóng tròn trên đầu nhân vật (gọi video); tuỳ chọn hiện cả mặt mình.
   · 🔊 Biểu tượng sáng lên trên đầu người đang nói.
   · 📏 Giọng theo khoảng cách: đứng xa nhau thì nghe nhỏ dần (Android/máy tính; iPhone không cho chỉnh âm lượng bằng app).
   · ✋ Giữ để nói (bộ đàm): micro chỉ bật khi đang giữ nút 🎙️. */
function cv9(k,d){const o=ls.get('cv419',{})||{};return o[k]!==undefined?o[k]:d}
function cv9s(k,v){const o=ls.get('cv419',{})||{};o[k]=v;ls.set('cv419',o)}
const CV9={lvMe:0,lvPt:0,an:{},head:{},prox:1,pttDown:false,menu:null};
/* ---------- nút 🎙️ trên màn hình game ---------- */
W.ticks.push(()=>{const w=W.wrap;if(!w)return;const tr=w.querySelector('.hud-tr');if(!tr)return;let b=tr.querySelector('#hb419');
  if(!b){b=document.createElement('button');b.className='hb hb419';b.id='hb419';b.setAttribute('aria-label','Gọi thoại, gọi video');b.textContent='🎙️';const more=tr.querySelector('[data-h=more]');more?tr.insertBefore(b,more):tr.appendChild(b);
    b.addEventListener('click',e=>{e.stopPropagation();if(cv9('ptt',false)&&CL.st==='on')return;cv9Btn()});
    b.addEventListener('pointerdown',e=>{if(cv9('ptt',false)&&CL.st==='on'){e.preventDefault();CV9.pttDown=true;cv9Mic(true)}});
    ['pointerup','pointercancel','pointerleave'].forEach(t=>b.addEventListener(t,()=>{if(CV9.pttDown){CV9.pttDown=false;cv9Mic(false)}}))}
  const on=CL.st!=='off',txt=!on?'🎙️':CL.st!=='on'?'📞':cv9('ptt',false)?(CV9.pttDown?'🗣️':'✋'):CL.mic?'🎙️':'🔇';if(b.textContent!==txt)b.textContent=txt;b.classList.toggle('live',CL.st==='on');b.classList.toggle('muted',CL.st==='on'&&!CL.mic&&!cv9('ptt',false));
  b.classList.toggle('talk',CL.st==='on'&&CV9.lvMe>.06&&CL.mic)});
function cv9Mic(on){CL.mic=on;try{CL.loc&&CL.loc.getAudioTracks().forEach(t=>t.enabled=on)}catch(e){}try{clUI()}catch(e){}}
function cv9Btn(){if(CL.st==='off')return cv9Menu();if(CL.st!=='on'){toast(CL.st==='calling'?'📞 Đang đổ chuông…':'📞 Đang kết nối…');return}cv9Mic(!CL.mic);toast(CL.mic?'🎙️ Đã bật micro':'🔇 Đã tắt micro — người ấy không nghe thấy bạn')}
function cv9Menu(){const old=document.getElementById('cv9m');if(old){old.remove();return}const m=document.createElement('div');m.id='cv9m';m.className='cv9m';
  m.innerHTML=`<b>Nói chuyện với ${esc(nm(partner()))}</b><button data-cv="a">📞 Gọi thoại</button><button data-cv="v">🎥 Gọi video</button><button data-cv="set">⚙️ Tuỳ chọn gọi trong game</button>${typeof openAV==='function'?'<button data-cv="av">🎛️ Loa, micro, chất lượng</button>':''}`;
  (W.wrap||document.body).appendChild(m);m.onclick=e=>{const x=e.target.closest('[data-cv]');if(!x)return;e.stopPropagation();m.remove();const k=x.dataset.cv;if(k==='a')clStart('audio');else if(k==='v')clStart('video');else if(k==='set')openCv9();else openAV()};
  setTimeout(()=>document.addEventListener('pointerdown',function f(e){if(!m.contains(e.target)&&e.target.id!=='hb419'){m.remove();document.removeEventListener('pointerdown',f,true)}},true),0)}
/* ---------- khung cuộc gọi thu gọn khi đang chơi ---------- */
(function(){const _u=clUI;clUI=function(){const r=_u.apply(this,arguments);const el=document.getElementById('cl413');if(!el)return r;const bt=el.querySelector('.cl-bt');
  if(bt&&!bt.querySelector('[data-cv9=mini]')){const b=document.createElement('button');b.dataset.cv9='mini';b.setAttribute('aria-label','Thu gọn / mở to khung gọi');b.textContent='⤡';bt.insertBefore(b,bt.firstChild);
    b.addEventListener('click',e=>{e.stopPropagation();const mini=!el.classList.contains('mini');el.classList.toggle('mini',mini);cv9s('mini',mini);b.textContent=mini?'⤢':'⤡'})}
  if(!el._cv9){el._cv9=1;const mini=cv9('mini',true)&&S.tab==='house';el.classList.toggle('mini',mini);const b=el.querySelector('[data-cv9=mini]');if(b)b.textContent=mini?'⤢':'⤡'}return r}})();
/* ---------- đo mức nói (micro mình & giọng người ấy) ---------- */
function cv9An(k,stream){const A=CV9.an;if(!stream||!stream.getAudioTracks().length){A[k]=null;return}if(A[k]&&A[k].s===stream)return A[k];let c;try{c=actx()}catch(e){}if(!c)return null;
  try{const src=c.createMediaStreamSource(stream),an=c.createAnalyser();an.fftSize=256;src.connect(an);A[k]={s:stream,an,buf:new Uint8Array(an.fftSize)};return A[k]}catch(e){A[k]=null;return null}}
function cv9Lv(a){if(!a)return 0;a.an.getByteTimeDomainData(a.buf);let m=0;for(let i=0;i<a.buf.length;i+=4){const v=Math.abs(a.buf[i]-128)/128;if(v>m)m=v}return m}
setInterval(()=>{if(CL.st!=='on'){CV9.lvMe=CV9.lvPt=0;return}const v=document.getElementById('clRV');CV9.lvMe=CL.mic?cv9Lv(cv9An('me',CL.loc)):0;CV9.lvPt=cv9Lv(cv9An('pt',v&&v.srcObject))},150);
/* ---------- bong bóng mặt trên đầu + 🔊 ---------- */
function cv9Face(o,vid,key){let f=CV9.head[key];const want=!!(o&&vid&&vid.srcObject&&vid.videoWidth&&o.visible);
  if(f&&(!want||f.o!==o||f.v!==vid)){try{f.o.remove(f.m);f.m.geometry.dispose();f.m.material.map.dispose();f.m.material.dispose()}catch(e){}f=CV9.head[key]=null}
  if(!want)return;if(!f){const t=new THREE.VideoTexture(vid);try{t.encoding=THREE.sRGBEncoding}catch(e){}const ar=vid.videoWidth/vid.videoHeight||.75;t.repeat.set(ar>1?1/ar:1,ar>1?1:ar);t.offset.set(ar>1?(1-1/ar)/2:0,ar>1?0:(1-ar)/2);
    const m=new THREE.Mesh(new THREE.CircleGeometry(.42,40),new THREE.MeshBasicMaterial({map:t,toneMapped:false,fog:false,depthTest:false,transparent:true}));m.renderOrder=11;const ring=new THREE.Mesh(new THREE.RingGeometry(.42,.47,40),new THREE.MeshBasicMaterial({color:'#ff5f86',toneMapped:false,fog:false,depthTest:false,transparent:true}));ring.renderOrder=11;m.add(ring);m.userData.ring=ring;
    if(key==='me')m.scale.x=-1;o.add(m);f=CV9.head[key]={o,v:vid,m}}f.m.position.set(0,2.95,0);if(W.camera)f.m.quaternion.copy(W.camera.quaternion);if(key==='me'){f.m.scale.set(-1,1,1)}
  const lv=key==='me'?CV9.lvMe:CV9.lvPt;f.m.userData.ring.material.color.set(lv>.06?'#2bd67b':'#ff5f86')}
function cv9Spk(o,key,on){let s=CV9.head['s'+key];if(!o){return}if(!s){s=emojiSprite('🔊',.32);s.renderOrder=12;o.add(s);CV9.head['s'+key]=s}if(s.parent!==o){try{s.parent&&s.parent.remove(s)}catch(e){}o.add(s)}
  const face=CV9.head[key];s.position.set(.5,face?3.3:2.55,0);s.visible=!!on}
W.ticks.push(()=>{if(!W.ready)return;const live=CL.st==='on'&&S.tab==='house',vid=live&&CL.kind==='video';
  cv9Face(vid&&cv9('head',true)?W.ptObj:null,document.getElementById('clRV'),'pt');cv9Face(vid&&cv9('headMe',false)&&CL.cam?W.meObj:null,document.getElementById('clLV'),'me');
  cv9Spk(W.ptObj,'pt',live&&CV9.lvPt>.06);cv9Spk(W.meObj,'me',live&&CV9.lvMe>.06)});
/* ---------- giọng theo khoảng cách ---------- */
function cv9Dist(){try{const a=new THREE.Vector3(),b=new THREE.Vector3();W.meObj.getWorldPosition(a);W.ptObj.getWorldPosition(b);return W.ptObj.visible?a.distanceTo(b):999}catch(e){return 0}}
(function(){if(typeof avRemoteVol!=='function')return;const _r=avRemoteVol;avRemoteVol=function(){const r=_r.apply(this,arguments);const k=CV9.prox;if(k>=.999)return r;const v=document.getElementById('clRV');
  try{if(AVS.bsN)AVS.bsN.gain.value*=k;else if(v)v.volume=Math.max(0,Math.min(1,v.volume*k))}catch(e){}return r}})();
setInterval(()=>{let k=1;if(CL.st==='on'&&cv9('prox',false)&&S.tab==='house'&&W.ready){const d=cv9Dist();k=d>=999?.25:Math.max(.12,Math.min(1,1-(d-4)/26))}if(Math.abs(k-CV9.prox)>.03){CV9.prox=k;try{avRemoteVol()}catch(e){}}},400);
/* ---------- tuỳ chọn ---------- */
function openCv9(){const tg=(k,d,l)=>`<label class="row sm md-tg"><input type="checkbox" data-c9="${k}" ${cv9(k,d)?'checked':''}><span>${l}</span></label>`,ios=typeof avIOS==='function'&&avIOS();
  openSheet('🎙️ Gọi trong game',`<div class="md-cfg">${tg('mini',true,'⤢ Tự thu gọn khung gọi khi đang chơi (không che màn hình)')}${tg('head',true,'📺 Hiện mặt người ấy trên đầu nhân vật khi gọi video')}${tg('headMe',false,'🤳 Hiện cả mặt mình trên đầu nhân vật của mình')}
    ${tg('prox',false,'📏 Giọng theo khoảng cách: đứng xa nhau thì nghe nhỏ dần'+(ios?' (iPhone không hỗ trợ)':''))}${tg('ptt',false,'✋ Giữ để nói: chỉ bật micro khi đang giữ nút 🎙️ (như bộ đàm)')}</div>
    <div class="row" style="gap:6px"><button class="btn" data-c9g="audio" style="flex:1">📞 Gọi thoại</button><button class="btn ghost" data-c9g="video" style="flex:1">🎥 Gọi video</button></div>`,b=>{
    b.querySelectorAll('[data-c9]').forEach(x=>x.onchange=()=>{cv9s(x.dataset.c9,x.checked);if(x.dataset.c9==='ptt'&&CL.st==='on')cv9Mic(!x.checked);if(x.dataset.c9==='mini'){const el=document.getElementById('cl413');if(el)el.classList.toggle('mini',x.checked)}});
    b.querySelectorAll('[data-c9g]').forEach(x=>x.onclick=()=>{closeSheet();clStart(x.dataset.c9g)})})}
/* bắt máy khi đang bật “giữ để nói” → micro tắt sẵn */
(function(){let last='off';setInterval(()=>{if(CL.st==='on'&&last!=='on'&&cv9('ptt',false))cv9Mic(false);last=CL.st},300)})();
(function(){if(typeof searchIndex!=='function')return;const _s=searchIndex;searchIndex=function(){const L=_s();L.push({e:'🎙️',n:'Gọi trong game (tuỳ chọn)',k:norm44('goi trong game voice chat bo dam giu de noi khoang cach mat tren dau'),f:()=>openCv9()});return L}})();
