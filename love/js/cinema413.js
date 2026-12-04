/* ================= 4.13: Rạp phim — toàn màn hình · xoay ngang · khung chat · gọi thoại/video khi xem cùng =================
   - ⛶ Toàn màn hình: phim phủ kín màn hình; điện thoại đang dọc thì tự xoay khung hình nằm ngang (xoay máy theo là xem được),
     🔄 để chuyển dọc/ngang. Máy hỗ trợ (Android, máy tính) thì vào toàn màn hình thật và khoá xoay ngang.
   - 💬 Khung chat nổi ngay trên phim (dùng chung tin nhắn của hai người), tin người ấy gửi hiện bong bóng khi khung chat đang ẩn.
   - 📞 Gọi thoại / 🎥 gọi video trực tiếp máy-tới-máy (WebRTC) khi đang xem; tiếng phim tự nhỏ lại khi đang gọi.
     Ô video người ấy kéo thả được; tắt mic, tắt camera, kết thúc. Không nghe máy → để lại tin "cuộc gọi nhỡ". */
const CF={fs:false,real:false,rot:true,chat:false,lastId:'',n:-1};
function cfV(){return document.querySelector('.sheet .cin-v')}
function cfSheetOpen(){return typeof CIN!=='undefined'&&CIN.open}
/* ---------- giao diện bổ sung trong bảng rạp ---------- */
function cfInject(){const body=document.getElementById('sheetBody');if(!body||body.querySelector('.cf-row'))return;const pt=partner(),v=cfV();
  const row=document.createElement('div');row.className='row cf-row';
  row.innerHTML=`${v?'<button class="btn sm" data-cf="fs">⛶ Toàn màn hình</button>':''}<button class="btn ghost sm" data-cf="chat">💬 Chat</button><button class="btn ghost sm" data-cf="call">📞 Gọi</button><button class="btn ghost sm" data-cf="vcall">🎥 Gọi video</button>`;
  const anchor=body.querySelector('.cin-rx')||body.querySelector('.cin-ctl')||v||body.querySelector('.cin-empty,.cin-art')||body.querySelector('#cinSt');anchor.after(row);
  const ch=document.createElement('div');ch.id='cf413c';ch.className='cf-chat';ch.hidden=!CF.chat;
  ch.innerHTML=`<div class="cf-hd"><b>💬 ${esc(nm(pt))}</b><span class="sp"></span><button data-cf="chat" aria-label="Ẩn khung chat">✕</button></div><div class="cf-list" id="cfList"></div><form class="cf-f" id="cfF"><input id="cfIn" placeholder="Nhắn cho ${esc(nm(pt))}…" enterkeyhint="send" autocomplete="off" maxlength="500"><button type="submit" aria-label="Gửi">➤</button></form>`;
  row.after(ch);
  if(v&&!v.querySelector('.cf-bar')){const bar=document.createElement('div');bar.className='cf-bar';
    bar.innerHTML=`<button data-cf="exit" aria-label="Thoát toàn màn hình">⤡</button><button data-cf="rot" aria-label="Xoay dọc/ngang">🔄</button><button data-cf="pause" id="cfPa" aria-label="Tạm dừng/tiếp tục">⏸️</button><button data-cf="chat" aria-label="Khung chat">💬<i id="cfDot" hidden></i></button><button data-cf="call" aria-label="Gọi thoại">📞</button><button data-cf="vcall" aria-label="Gọi video">🎥</button><button data-cf="love" aria-label="Thả tim">💗</button>`;
    v.appendChild(bar);const pop=document.createElement('div');pop.className='cf-pops';pop.id='cfPops';v.appendChild(pop)}
  body.addEventListener('click',cfClick);
  $('#cfF').onsubmit=e=>{e.preventDefault();const i=$('#cfIn'),t=i.value.trim();if(!t)return;i.value='';
    if(typeof PX!=='undefined'&&PX.on){toast('👤 Đang chỉnh sửa hộ — không gửi tin thay người ấy');return}
    sendText(t).then(()=>setTimeout(cfChatRender,300)).catch(()=>{i.value=t})};
  CF.n=-1;cfChatRender()}
function cfClick(e){const b=e.target.closest('[data-cf]');if(!b)return;const k=b.dataset.cf;e.preventDefault();
  if(k==='fs')cfEnter();else if(k==='exit')cfExit();else if(k==='rot'){CF.rot=!CF.rot;cfLay();toast(CF.rot?'🔄 Khung hình nằm ngang — xoay ngang điện thoại':'🔄 Khung hình dọc')}
  else if(k==='chat')cfChat(!CF.chat);else if(k==='call')clStart('audio');else if(k==='vcall')clStart('video');
  else if(k==='pause'){const p=$('#cinPause');if(p)p.click();setTimeout(cfBarSync,100)}
  else if(k==='love'){const r=document.querySelector('.sheet [data-rx="💗"]');if(r)r.click()}}
function cfChat(on){CF.chat=on;const c=document.getElementById('cf413c');if(c){c.hidden=!on;if(on){CF.n=-1;cfChatRender();const d=document.getElementById('cfDot');if(d)d.hidden=true;if(!CF.fs)setTimeout(()=>{try{c.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}},50)}}}
function cfMsgTxt(m){return m.text||({img:'📷 Ảnh',video:'🎬 Video',file:'📎 Tệp',voice:'🎙️ Tin thoại',sticker:'🩷 Sticker'}[m.kind])||''}
function cfChatRender(){const L=document.getElementById('cfList');if(!L||!S.notes)return;const ns=S.notes.slice(-40),last=ns[ns.length-1];
  const key=ns.length+'|'+(last?last.id:'');if(key===CF.n)return;CF.n=key;const at=L.scrollTop+L.clientHeight>L.scrollHeight-40;
  L.innerHTML=ns.length?ns.map(m=>`<div class="cf-m ${m.from===S.me?'me':''}"><span>${esc(cfMsgTxt(m))}</span><small>${cinHm(m.t)}</small></div>`).join(''):'<p class="mu sm" style="margin:8px">Chưa có tin nhắn — gửi lời đầu tiên nhé 💗</p>';
  if(at||CF.lastId==='')L.scrollTop=L.scrollHeight;
  if(!document.getElementById('cf413c').hidden){const mx=Math.max(0,...S.notes.map(n=>n.t||0));if(mx>ls.get('readNotes',0)){ls.set('readNotes',mx);try{updChatBadge();updDot()}catch(e){}}}}
/* bong bóng tin nhắn khi khung chat đang ẩn (nhất là lúc toàn màn hình — thông báo thường bị phim che) */
function cfNewMsgs(){if(!S.notes||!S.notes.length)return;const last=S.notes[S.notes.length-1];if(CF.lastId===''){CF.lastId=last.id||'x';return}if(last.id===CF.lastId)return;
  const i=S.notes.findIndex(n=>n.id===CF.lastId),fresh=(i<0?[last]:S.notes.slice(i+1)).filter(n=>n.from===partner());CF.lastId=last.id;
  if(!fresh.length||CF.chat)return;const box=document.getElementById('cfPops'),dot=document.getElementById('cfDot');if(dot)dot.hidden=false;
  if(box&&CF.fs)fresh.slice(-2).forEach(m=>{const s=document.createElement('div');s.className='cf-pop';s.innerHTML=`<b>${esc(nm(m.from))}</b> ${esc(cfMsgTxt(m)).slice(0,120)}`;s.onclick=()=>cfChat(true);box.appendChild(s);setTimeout(()=>s.remove(),6000)})}
/* ---------- toàn màn hình & xoay ngang ---------- */
function cfEnter(){const v=cfV();if(!v)return;CF.fs=true;CF.rot=true;v.classList.add('fs');document.body.classList.add('cf-on');cfLay();
  const rq=v.requestFullscreen||v.webkitRequestFullscreen;
  if(rq&&!/iPhone|iPod/.test(navigator.userAgent)){try{const p=rq.call(v,{navigationUI:'hide'});if(p&&p.then)p.then(()=>{CF.real=true;cfLay();try{screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}).catch(()=>{})}catch(e){}}
  cfPlace();cfBarSync();try{haptic&&haptic(10)}catch(e){}
  if(!ls.get('cf413tip',0)){ls.set('cf413tip',1);toast('⛶ Xoay ngang điện thoại để xem · ⤡ thoát · 💬 chat · 📞 gọi')}}
function cfExit(){if(!CF.fs)return;CF.fs=false;const v=cfV();if(v)v.classList.remove('fs','rot','port');document.body.classList.remove('cf-on','cf-rot');cfPlace();
  if(CF.real){CF.real=false;try{(document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch(e){}try{screen.orientation.unlock()}catch(e){}}clHostSync()}
function cfLay(){const v=cfV();if(!v)return;const W0=innerWidth,H0=innerHeight;document.documentElement.style.setProperty('--cfw',W0+'px');document.documentElement.style.setProperty('--cfh',H0+'px');
  const rot=CF.fs&&!CF.real&&CF.rot&&H0>W0;v.classList.toggle('rot',rot);document.body.classList.toggle('cf-rot',rot);v.classList.toggle('port',CF.fs&&!rot&&(CF.real?screen.height>screen.width&&innerHeight>innerWidth:H0>W0));clHostSync()}
function cfPlace(){const c=document.getElementById('cf413c'),v=cfV(),row=document.querySelector('.sheet .cf-row');if(!c)return;if(CF.fs&&v){if(c.parentNode!==v)v.appendChild(c)}else if(row&&c.previousElementSibling!==row)row.after(c);if(CF.chat){CF.n=-1;cfChatRender()}}
function cfBarSync(){const b=document.getElementById('cfPa');if(b)b.textContent=cinDt().ps!=null?'▶️':'⏸️'}
addEventListener('resize',()=>{if(CF.fs)setTimeout(cfLay,60)});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&CF.real){CF.real=false;cfExit()}clHostSync()});
/* nối vào bảng rạp phim */
(function(){const _o=openCinema;openCinema=function(){const was=CF.fs;CF.fs=false;CF.real=false;document.body.classList.remove('cf-on','cf-rot');const r=_o.apply(this,arguments);try{cfInject();if(was&&cfV())cfEnter()}catch(e){console.warn('cf413',e)}return r}})();
(function(){const _c=closeSheet;closeSheet=function(){if(CF.fs&&cfSheetOpen())cfExit();return _c.apply(this,arguments)}})();
setInterval(()=>{if(!S.state)return;if(cfSheetOpen()){cfNewMsgs();if(CF.chat)cfChatRender();if(CF.fs)cfBarSync()}else if(S.notes&&S.notes.length)CF.lastId=S.notes[S.notes.length-1].id||'x'},700);

/* ================= 📞 Gọi thoại / video (WebRTC, bắt tay qua rtc/call) ================= */
const CL={pc:null,sid:'',role:'',st:'off',kind:'audio',loc:null,added:0,cand:[],ct:null,unsub:null,mic:true,cam:true,t0:0,ring:null,handled:'',tm:null,face:'user'};
function clWhyNot(){if(typeof PX!=='undefined'&&PX.on)return '👤 Đang chỉnh sửa hộ — không gọi thay người ấy';
  if(S.mode!=='firebase')return S.mode==='artifact'?'📞 Gọi chỉ dùng được trên app/web (link github.io), không dùng được trong Claude':'📞 Cần kết nối nhà chung (⚙️ Cài đặt) để gọi cho người ấy';
  if(!window.RTCPeerConnection||!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia))return 'Trình duyệt này chưa hỗ trợ gọi — mở bằng Safari/Chrome mới';return ''}
function clDoc(){return S.B.doc('rtc/call')}
function clInit(){if(CL.unsub||S.mode!=='firebase'||!S.B||!S.me)return;try{CL.unsub=clDoc().listen(s=>{try{clOn(s.exists?s.data:null)}catch(e){console.warn('cl413',e)}})}catch(e){}}
setInterval(clInit,2000);
function clUpd(p){try{return clDoc().update(p).catch(()=>{})}catch(e){return Promise.resolve()}}
async function clMedia(kind){const a={echoCancellation:true,noiseSuppression:true,autoGainControl:true};
  try{return await navigator.mediaDevices.getUserMedia({audio:a,video:kind==='video'?{facingMode:CL.face,width:{ideal:480},height:{ideal:640},frameRate:{ideal:24}}:false})}
  catch(e){if(kind==='video'){try{const s=await navigator.mediaDevices.getUserMedia({audio:a});toast('Không mở được camera — gọi thoại thay thế');return s}catch(x){}}throw e}}
function clPc(){const pc=new RTCPeerConnection({iceServers:typeof ICE!=='undefined'?ICE:[{urls:'stun:stun.l.google.com:19302'}],iceCandidatePoolSize:4});CL.pc=pc;CL.added=0;CL.cand=[];
  pc.onicecandidate=e=>{if(!e.candidate)return;CL.cand.push(e.candidate.toJSON());clearTimeout(CL.ct);const k=CL.role==='f'?'cF':'cT',sid=CL.sid;CL.ct=setTimeout(()=>{if(CL.sid===sid)clUpd({[k]:CL.cand})},80)};
  pc.ontrack=e=>{const v=document.getElementById('clRV');if(v&&e.streams[0]){if(v.srcObject!==e.streams[0])v.srcObject=e.streams[0];v.play().catch(()=>{});clVidState()}};
  pc.onconnectionstatechange=()=>{const s=pc.connectionState;if(pc!==CL.pc)return;
    if(s==='connected'){if(CL.st!=='on'){CL.st='on';CL.t0=Date.now();clearTimeout(CL.tm);sfx('love');toast('📞 Đã kết nối với '+nm(partner()));try{cinYT('setVolume',[35])}catch(e){}}clUI()}
    else if(s==='failed')clEnd(true,'📵 Không kết nối được — mạng đang chặn kết nối trực tiếp (thường gặp ở 4G). Thử bật Wi-Fi cho cả hai máy rồi gọi lại.');
    else if(s==='disconnected'){setTimeout(()=>{if(CL.pc===pc&&pc.connectionState==='disconnected')clEnd(true,'📵 Cuộc gọi bị ngắt do mạng yếu')},8000)}};
  return pc}
async function clStart(kind){const why=clWhyNot();if(why){toast(why);return}if(CL.st!=='off'){toast('Đang trong cuộc gọi');return}
  const pt=partner();CL.kind=kind;CL.st='calling';CL.role='f';CL.sid=uid();clUI();
  try{CL.loc=await clMedia(kind)}catch(e){CL.st='off';clUI();toast('🎙️ Cần cho phép dùng micro'+(kind==='video'?'/camera':'')+' để gọi (Cài đặt → Safari/Chrome → Micro)');return}
  if(CL.st!=='calling')return clStop();
  CL.kind=CL.loc.getVideoTracks().length?'video':'audio';const pc=clPc();CL.loc.getTracks().forEach(t=>pc.addTrack(t,CL.loc));
  if(CL.kind==='audio'){try{pc.addTransceiver('video',{direction:'recvonly'})}catch(e){}}
  try{const o=await pc.createOffer();await pc.setLocalDescription(o);
    await clDoc().set({sid:CL.sid,from:S.me,to:pt,kind:CL.kind,offer:{type:o.type,sdp:o.sdp},answer:{},cF:[],cT:[],st:'ring',t:Date.now()})}catch(e){clEnd(false,'Chưa gọi được, thử lại nhé');return}
  clUI();if(!(typeof ptOn==='function'&&LV.ptPrev&&ptOn(LV.ptPrev)))toast(`${nm(pt)} đang không mở app — đang đổ chuông, nếu không nghe sẽ để lại tin nhắn`);
  clearTimeout(CL.tm);const sid=CL.sid;CL.tm=setTimeout(()=>{if(CL.sid===sid&&CL.st==='calling'){clUpd({st:'miss'});clMissNote();clEnd(false,`📵 ${nm(pt)} chưa nghe máy`)}},40000)}
function clMissNote(){const d=new Date(),hh=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');try{sendText(`📞 Cuộc gọi ${CL.kind==='video'?'video ':''}nhỡ lúc ${hh} — gọi lại cho mình nhé 💗`).catch(()=>{})}catch(e){}}
function clOn(d){if(!d||!d.sid)return;
  if(d.st==='ring'&&d.to===S.me&&d.from!==S.me&&d.sid!==CL.sid&&d.sid!==CL.handled&&Date.now()-(d.t||0)<40000&&!(typeof PX!=='undefined'&&PX.on)){
    if(CL.st!=='off'){CL.handled=d.sid;clUpd({st:'busy'});return}CL.handled=d.sid;clRing(d);return}
  if(CL.ring&&CL.ring.sid===d.sid&&d.st!=='ring'){clRingStop();if(d.st==='end'||d.st==='miss')toast(`📵 Cuộc gọi nhỡ từ ${nm(d.from)}`);return}
  if(d.sid!==CL.sid||!CL.pc)return;
  if(CL.role==='f'&&d.answer&&d.answer.sdp&&!CL.pc.currentRemoteDescription){CL.pc.setRemoteDescription(d.answer).then(()=>{CL.st='conn';clUI()}).catch(()=>{})}
  const theirs=(CL.role==='f'?d.cT:d.cF)||[];if(CL.pc.remoteDescription){theirs.slice(CL.added).forEach(c=>CL.pc.addIceCandidate(c).catch(()=>{}));CL.added=theirs.length}
  if(d.st==='end'&&d.by!==S.me&&CL.st!=='off')clEnd(false,`📞 ${nm(partner())} đã kết thúc cuộc gọi`);
  else if((d.st==='no'||d.st==='busy')&&CL.role==='f'&&CL.st==='calling')clEnd(false,d.st==='busy'?`📵 ${nm(partner())} đang bận`:`📵 ${nm(partner())} chưa tiện nghe máy`)}
/* ---------- chuông gọi đến ---------- */
function clRing(d){CL.ring=d;const el=document.createElement('div');el.id='cl413r';el.className='cl413r';
  el.innerHTML=`<div class="av">${(S.state.emoji||{})[d.from]||'💗'}</div><div class="sp"><b>${esc(nm(d.from))}</b><span>${d.kind==='video'?'🎥 đang gọi video…':'📞 đang gọi…'}</span></div><button class="no" aria-label="Từ chối">✕</button><button class="ok" aria-label="Nghe">${d.kind==='video'?'🎥':'📞'}</button>`;
  clHost().appendChild(el);el.querySelector('.ok').onclick=()=>clAccept(d);el.querySelector('.no').onclick=()=>{clUpd({st:'no',by:S.me});clRingStop()};
  let n=0;CL.ringT=setInterval(()=>{try{sfx(n++%2?'tap':'love')}catch(e){}try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}if(Date.now()-(d.t||0)>40000)clRingStop()},1500);
  try{notify(`${nm(d.from)} đang gọi ${d.kind==='video'?'video ':''}📞`,'Mở app để nghe máy')}catch(e){}}
function clRingStop(){clearInterval(CL.ringT);CL.ring=null;const el=document.getElementById('cl413r');if(el)el.remove()}
async function clAccept(d){clRingStop();const why=clWhyNot();if(why){toast(why);return}CL.kind=d.kind;CL.role='t';CL.sid=d.sid;CL.st='conn';clUI();
  try{CL.loc=await clMedia(d.kind)}catch(e){clUpd({st:'no',by:S.me});CL.st='off';CL.sid='';clUI();toast('🎙️ Cần cho phép dùng micro để nghe máy');return}
  const pc=clPc();CL.loc.getTracks().forEach(t=>pc.addTrack(t,CL.loc));
  try{await pc.setRemoteDescription(d.offer);const a=await pc.createAnswer();await pc.setLocalDescription(a);
    await clUpd({answer:{type:a.type,sdp:a.sdp},st:'acc',ta:Date.now()});
    clDoc().get&&clDoc().get().then(s=>s&&s.exists&&clOn(s.data)).catch(()=>{})}catch(e){clEnd(true,'Chưa nghe máy được, thử gọi lại nhé');return}
  clearTimeout(CL.tm);const sid=CL.sid;CL.tm=setTimeout(()=>{if(CL.sid===sid&&CL.st!=='on')clEnd(true,'📵 Không kết nối được — thử bật Wi-Fi cho cả hai máy')},25000)}
function clStop(){try{CL.loc&&CL.loc.getTracks().forEach(t=>t.stop())}catch(e){}CL.loc=null;try{CL.pc&&CL.pc.close()}catch(e){}CL.pc=null}
function clEnd(send,msg){if(CL.st==='off'&&!CL.pc)return;clearTimeout(CL.tm);if(send&&CL.sid)clUpd({st:'end',by:S.me,te:Date.now()});
  const dur=CL.st==='on'?Math.round((Date.now()-CL.t0)/1000):0;clStop();CL.st='off';CL.handled=CL.sid;CL.sid='';clUI();try{cinYT('setVolume',[100])}catch(e){}
  if(msg)toast(msg);else if(dur)toast(`📞 Đã kết thúc · ${cinFmt(dur)}`)}
/* ---------- khung cuộc gọi (kéo thả được) ---------- */
function clHost(){return document.fullscreenElement||document.webkitFullscreenElement||document.body}
function clHostSync(){const h=clHost();['cl413','cl413r'].forEach(id=>{const el=document.getElementById(id);if(el&&el.parentNode!==h){h.appendChild(el);el.querySelectorAll('video').forEach(v=>v.play().catch(()=>{}))}})}
function clUI(){let el=document.getElementById('cl413');if(CL.st==='off'){if(el){const v=el.querySelector('#clRV');if(v)v.srcObject=null;el.remove()}return}
  if(!el){el=document.createElement('div');el.id='cl413';el.className='cl413';
    el.innerHTML=`<video id="clRV" playsinline autoplay></video><video id="clLV" playsinline autoplay muted></video><div class="cl-in"><span class="av">${(S.state.emoji||{})[partner()]||'💗'}</span><b>${esc(nm(partner()))}</b><span id="clSt"></span></div>
      <div class="cl-bt"><button data-cl="mic" aria-label="Tắt/bật micro">🎙️</button><button data-cl="cam" aria-label="Tắt/bật camera">📷</button><button data-cl="flip" aria-label="Đổi camera">🔁</button><button data-cl="end" class="end" aria-label="Kết thúc cuộc gọi">📵</button></div>`;
    clHost().appendChild(el);el.addEventListener('click',clBtn);clDrag(el);CL.mic=true;CL.cam=true}
  const lv=el.querySelector('#clLV');if(CL.loc&&lv.srcObject!==CL.loc){lv.srcObject=CL.loc;lv.play().catch(()=>{})}
  const vid=CL.kind==='video';el.classList.toggle('v413',vid);el.querySelector('[data-cl=cam]').hidden=!vid;el.querySelector('[data-cl=flip]').hidden=!vid;
  el.querySelector('[data-cl=mic]').classList.toggle('off',!CL.mic);el.querySelector('[data-cl=cam]').classList.toggle('off',!CL.cam);clVidState();clTime()}
function clVidState(){const el=document.getElementById('cl413');if(!el)return;const v=el.querySelector('#clRV'),s=v&&v.srcObject,has=!!(s&&s.getVideoTracks().some(t=>t.readyState==='live'&&!t.muted));el.classList.toggle('rv',has)}
function clTime(){const s=document.getElementById('clSt');if(!s)return;s.textContent=CL.st==='on'?cinFmt((Date.now()-CL.t0)/1000):CL.st==='calling'?'Đang đổ chuông…':'Đang kết nối…'}
setInterval(()=>{if(CL.st!=='off'){clTime();clVidState()}},1000);
async function clBtn(e){const b=e.target.closest('[data-cl]');if(!b)return;const k=b.dataset.cl;
  if(k==='end')return clEnd(true);
  if(k==='mic'){CL.mic=!CL.mic;CL.loc&&CL.loc.getAudioTracks().forEach(t=>t.enabled=CL.mic);toast(CL.mic?'🎙️ Đã bật micro':'🔇 Đã tắt micro')}
  if(k==='cam'){CL.cam=!CL.cam;CL.loc&&CL.loc.getVideoTracks().forEach(t=>t.enabled=CL.cam)}
  if(k==='flip'&&CL.pc&&CL.loc){CL.face=CL.face==='user'?'environment':'user';try{const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:CL.face,width:{ideal:480},height:{ideal:640}}}),nt=s.getVideoTracks()[0],snd=CL.pc.getSenders().find(x=>x.track&&x.track.kind==='video');
    if(snd&&nt){await snd.replaceTrack(nt);CL.loc.getVideoTracks().forEach(t=>{t.stop();CL.loc.removeTrack(t)});CL.loc.addTrack(nt);nt.enabled=CL.cam;const lv=document.getElementById('clLV');lv.srcObject=null;lv.srcObject=CL.loc;lv.play().catch(()=>{})}}catch(x){toast('Không đổi được camera')}}
  clUI()}
function clDrag(el){let sx,sy,ox,oy,mv=false;el.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;const r=el.getBoundingClientRect();sx=e.clientX;sy=e.clientY;ox=r.left;oy=r.top;mv=true;try{el.setPointerCapture(e.pointerId)}catch(x){}});
  el.addEventListener('pointermove',e=>{if(!mv)return;const x=Math.max(4,Math.min(innerWidth-el.offsetWidth-4,ox+e.clientX-sx)),y=Math.max(4,Math.min(innerHeight-el.offsetHeight-4,oy+e.clientY-sy));el.style.left=x+'px';el.style.top=y+'px';el.style.right='auto';el.style.bottom='auto'});
  ['pointerup','pointercancel'].forEach(k=>el.addEventListener(k,()=>{mv=false}))}
addEventListener('pagehide',()=>{if(CL.st!=='off')clEnd(true)});
/* lối vào khác: tìm kiếm */
(function(){if(typeof searchIndex!=='function')return;const _s=searchIndex;searchIndex=function(){const L=_s();
  L.push({e:'📞',n:'Gọi cho '+nm(partner()),k:norm44('goi dien goi thoai call nghe may '+nm(partner())),f:()=>clStart('audio')},{e:'🎥',n:'Gọi video cho '+nm(partner()),k:norm44('goi video facetime call camera'),f:()=>clStart('video')});return L}})();
/* rạp phim đã có khung chat riêng (cả khi toàn màn hình) → ẩn nút 💬 nổi chung để không đè lên phim */
(function(){if(typeof gcActive!=='function')return;const _g=gcActive;gcActive=function(){if(typeof CIN!=='undefined'&&CIN.open)return false;return _g.apply(this,arguments)}})();
/* thông báo hiện trong khung toàn màn hình thật (nếu không sẽ bị phim che) */
(function(){const _t=toast;toast=function(){const r=_t.apply(this,arguments);const f=document.fullscreenElement||document.webkitFullscreenElement;if(f){const t=document.querySelector('body>.toast');if(t)f.appendChild(t)}return r}})();
