/* ================= 4.24: Luật chơi khi mời + Giữ cuộc gọi khi cập nhật app =================
   1) Lời mời chơi hiện kèm LUẬT CHƠI (người được mời đọc trước khi bấm ▶️), người mời cũng thấy luật khi chờ;
      nút 📖 trong trò chơi mở bảng luật đọc thoải mái (không còn thông báo vụt qua); lần đầu chơi một trò theo lượt tự mở luật.
   2) Đang gọi mà có bản mới: không tự tải lại ngầm; bấm “Tải lại” → app lưu cuộc gọi, tải bản mới rồi TỰ NỐI LẠI,
      máy người ấy giữ nguyên cuộc gọi (không đổ chuông lại), chỉ gián đoạn vài giây. */
const RL24={seen:()=>ls.get('arRule',{})};
function arRuleHtml(g,p){return `<div class="rl24"><div class="rl24-h">📖 Luật chơi — ${esc(g.e)} ${esc(g.n)}</div><div class="rl24-t">${esc(g.desc||'')}</div>${p&&typeof arLbl==='function'&&arLbl(g,p)?`<div class="rl24-o">⚙️ ${esc(arLbl(g,p))}</div>`:''}${arIsRT(g)?'<div class="rl24-o">⚡ Thời gian thực — hai máy chơi cùng lúc</div>':'<div class="rl24-o">🔁 Theo lượt — đến lượt ai người ấy đi</div>'}</div>`}
function arRules(g,p){g=g||AR.g;if(!g)return;const el=document.getElementById('ar419');if(!el)return;let o=el.querySelector('.rl24-pn');if(o){o.remove();return}
  o=document.createElement('div');o.className='rl24-pn';o.innerHTML=arRuleHtml(g,p||AR.p)+'<button class="btn" type="button">👌 Đã hiểu</button>';o.onclick=e=>{if(e.target===o||e.target.closest('button'))o.remove()};el.appendChild(o);
  const s=RL24.seen();s[g.k]=1;ls.set('arRule',s)}
/* nút 📖 → bảng luật (chặn thông báo ngắn cũ) */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#ar419 [data-ar=help]');if(!b)return;e.stopPropagation();e.preventDefault();arRules()},true);
/* lần đầu chơi trò theo lượt → tự mở luật */
(function(){const _s=arStart;arStart=function(k){const r=_s.apply(this,arguments);try{const g=arDef(k);if(g&&!arIsRT(g)&&!RL24.seen()[k])setTimeout(()=>{if(AR.on&&AR.g&&AR.g.k===k&&!document.querySelector('#ar419 .rl24-pn'))arRules(g)},350)}catch(e){}return r}})();
/* thẻ lời mời bên người được mời: thêm luật */
setInterval(()=>{const el=document.getElementById('ar9i');if(!el||el.dataset.r)return;el.dataset.r=1;try{const i=ar9().inv,g=i&&arDef(i.k);if(!g)return;
  const d=document.createElement('div');d.className='ar9r';d.innerHTML=arRuleHtml(g,i.p);d.addEventListener('click',e=>e.stopPropagation());el.appendChild(d);el.classList.add('ar9w')}catch(e){}},300);
/* người mời: màn “Đang mời…” có luật + tin nhắn mời kèm luật tóm tắt */
(function(){const _i=arInvite;arInvite=function(k,p){const g=arDef(k),_n=typeof sendNote==='function'?sendNote:null;
  if(_n&&g&&g.desc)sendNote=function(t){return _n.call(this,t+`\n📖 Luật: ${g.desc.length>260?g.desc.slice(0,257)+'…':g.desc}`)};
  try{return _i.apply(this,arguments)}finally{if(_n)sendNote=_n;
    if(S.mode==='firebase'&&g)setTimeout(()=>{const sh=document.querySelector('.sheet .cin-empty');if(sh&&!sh.parentNode.querySelector('.rl24')){sh.insertAdjacentHTML('afterend',arRuleHtml(g,p))}},260)}}})();

/* ---------------- Giữ cuộc gọi khi cập nhật ---------------- */
const CR24={wait:0,wt:null,t0:0,prev:''};
function clInCall(){return typeof CL!=='undefined'&&CL.st!=='off'&&!!CL.sid}
/* rời trang để cập nhật: lưu cuộc gọi, báo người ấy chờ nối lại (không gửi “kết thúc”) */
async function clPark(){if(!clInCall())return;const r={sid:CL.sid,kind:CL.kind,t0:CL.st==='on'?CL.t0:Date.now(),t:Date.now()};ls.set('clRes',r);
  try{await Promise.race([clUpd({st:'rj',by:S.me,tr:Date.now()}),new Promise(z=>setTimeout(z,1200))])}catch(e){}
  clearTimeout(CL.tm);clStop();CL.st='off';CL.handled=CL.sid;CL.sid='';try{clUI()}catch(e){}}
showUpdateBar=function(){if(document.getElementById('updBar'))return;const b=document.createElement('div');b.id='updBar';b.className='updbar';
  const txt=()=>clInCall()?'✨ Có bản mới · cuộc gọi sẽ tự nối lại':'✨ Có bản mới của app';b.innerHTML=`<span>${txt()}</span><button class="btn sm" id="updGo">Tải lại</button>`;document.body.appendChild(b);
  const iv=setInterval(()=>{if(!b.isConnected)return clearInterval(iv);const s=b.querySelector('span');if(s.textContent!==txt())s.textContent=txt()},1500);
  b.querySelector('#updGo').onclick=async()=>{b.querySelector('#updGo').disabled=true;try{if(typeof flushState==='function')await flushState()}catch(e){}try{await clPark()}catch(e){}
    try{const r=await navigator.serviceWorker?.getRegistration();if(r&&r.waiting)r.waiting.postMessage('skip')}catch(e){}setTimeout(()=>location.reload(),300)}};
/* tự cập nhật nền (khi sạc) không chạy lúc đang gọi */
(function(){if(typeof upd47!=='function')return;const _u=upd47;upd47=function(){if(clInCall())return;return _u.apply(this,arguments)}})();
/* phía người ấy: nhận “rj” → giữ cuộc gọi chờ nối lại; nhận chuông nối lại → tự nghe máy, không đổ chuông */
function clRjWait(on){CR24.wait=on?Date.now():0;clearTimeout(CR24.wt);if(on){CR24.t0=CL.st==='on'?CL.t0:Date.now();
  toast(`🔄 ${nm(partner())} đang cập nhật app — cuộc gọi sẽ tự nối lại`,4000);CR24.wt=setTimeout(()=>{if(CR24.wait){CR24.wait=0;clEnd(true,'📵 Không nối lại được cuộc gọi — gọi lại nhé')}},75000)}}
async function clRjAccept(d){clRjWait(false);clearTimeout(CL.tm);const keep=CL.loc&&CL.loc.getTracks().some(t=>t.readyState==='live')?CL.loc:null;
  try{CL.pc&&CL.pc.close()}catch(e){}CL.pc=null;CL.kind=d.kind;CL.role='t';CL.sid=d.sid;CL.handled=d.sid;CL.st='conn';CR24.prev=d.sid;clUI();
  try{CL.loc=keep||await clMedia(d.kind)}catch(e){clUpd({st:'no',by:S.me});clStop();CL.st='off';CL.sid='';clUI();return}
  const pc=clPc();CL.loc.getTracks().forEach(t=>pc.addTrack(t,CL.loc));
  try{await pc.setRemoteDescription(d.offer);const a=await pc.createAnswer();await pc.setLocalDescription(a);await clUpd({answer:{type:a.type,sdp:a.sdp},st:'acc',ta:Date.now()});
    clDoc().get&&clDoc().get().then(s=>s&&s.exists&&clOn(s.data)).catch(()=>{})}catch(e){clEnd(true,'📵 Chưa nối lại được, thử gọi lại nhé');return}
  const sid=CL.sid;CL.tm=setTimeout(()=>{if(CL.sid===sid&&CL.st!=='on')clEnd(true,'📵 Không nối lại được — thử bật Wi-Fi cho cả hai máy')},25000)}
(function(){const _o=clOn;clOn=function(d){try{if(d&&d.sid){
    if(d.st==='rj'&&d.by!==S.me&&d.sid===CL.sid&&CL.st!=='off'){if(!CR24.wait)clRjWait(true);return}
    if(d.st==='ring'&&d.rj&&d.from!==S.me&&d.to===S.me&&d.sid!==CL.sid&&d.sid!==CL.handled&&Date.now()-(d.t||0)<40000){
      if(CL.st!=='off'&&(d.prev===CL.sid||CR24.wait)){CR24.t0=CR24.t0||CL.t0;clRjAccept(d);return}}}}catch(e){}return _o.apply(this,arguments)}})();
/* bỏ qua tự ngắt do mất kết nối trong lúc chờ người ấy nối lại */
(function(){const _e=clEnd;clEnd=function(send,msg){if(CR24.wait&&msg&&Date.now()-CR24.wait<75000)return;if(!msg)clRjWait(false);return _e.apply(this,arguments)}})();
/* giữ nguyên thời lượng cuộc gọi sau khi nối lại */
setInterval(()=>{if(typeof CL==='undefined')return;if(CL.st==='on'&&CR24.t0&&CL.sid===CR24.prev){CL.t0=CR24.t0;CR24.t0=0}if(CL.st==='off'){CR24.t0=0;CR24.prev=''}},400);
/* phía vừa tải lại: tự gọi nối lại */
async function clRejoin(r){if(clInCall())return;const why=clWhyNot();if(why)return;const pt=partner();CL.kind=r.kind;CL.st='calling';CL.role='f';CL.sid=uid();CR24.prev=CL.sid;CR24.t0=r.t0;clUI();
  try{CL.loc=await clMedia(r.kind)}catch(e){CL.st='off';CL.sid='';clUI();toast('🎙️ Cho phép micro để nối lại cuộc gọi');return}
  if(CL.st!=='calling')return clStop();CL.kind=CL.loc.getVideoTracks().length?'video':'audio';const pc=clPc();CL.loc.getTracks().forEach(t=>pc.addTrack(t,CL.loc));
  if(CL.kind==='audio'){try{pc.addTransceiver('video',{direction:'recvonly'})}catch(e){}}
  try{const o=await pc.createOffer();await pc.setLocalDescription(o);await clDoc().set({sid:CL.sid,from:S.me,to:pt,kind:CL.kind,offer:{type:o.type,sdp:o.sdp},answer:{},cF:[],cT:[],st:'ring',rj:1,prev:r.sid,t:Date.now()})}
  catch(e){clEnd(false,'Chưa nối lại được cuộc gọi');return}
  toast('🔄 Đang nối lại cuộc gọi…');const sid=CL.sid;clearTimeout(CL.tm);CL.tm=setTimeout(()=>{if(CL.sid===sid&&CL.st==='calling'){clUpd({st:'end',by:S.me});clEnd(false,'📵 Không nối lại được — gọi lại nhé')}},30000)}
(function(){let n=0;const iv=setInterval(()=>{n++;const r=ls.get('clRes',null);if(!r||Date.now()-r.t>90000){if(r)ls.set('clRes',null);clearInterval(iv);return}
  if(typeof CL==='undefined'||!CL.unsub||!S.me||!S.state||S.mode!=='firebase'){if(n>60){ls.set('clRes',null);clearInterval(iv)}return}
  clearInterval(iv);ls.set('clRes',null);setTimeout(()=>clRejoin(r),600)},1000)})();
(function(){const _t=clTime;clTime=function(){_t.apply(this,arguments);if(CR24.wait){const s=document.getElementById('clSt');if(s)s.textContent='🔄 Đang nối lại…'}}})();
