/* ================= KẾT NỐI TRỰC TIẾP P2P (WebRTC) — độ trễ thấp nhất giữa hai máy =================
   Bắt tay qua Firestore (rtc/sig), sau đó gửi thẳng máy-tới-máy: vị trí nhân vật ~15 lần/giây, nước đi câu đố tức thì.
   Mạng chặn kết nối trực tiếp (một số mạng 4G) thì tự quay về đồng bộ qua Firebase. */
const P2P={pc:null,dc:null,fast:null,state:'off',sid:'',added:0,cand:[],tries:0,retryT:0,unsub:null,lastPos:0,rtt:0,seq:0,rseq:0};
const ICE=[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302','stun:stun2.l.google.com:19302','stun:stun3.l.google.com:19302']},{urls:['stun:stun.cloudflare.com:3478','stun:global.stun.twilio.com:3478']}];
function p2pOK(){return S.mode==='firebase'&&!!window.RTCPeerConnection&&!!S.me}
function p2pInit(){
  if(!p2pOK()||P2P.unsub)return;
  P2P.unsub=S.B.doc('rtc/sig').listen(s=>{if(!s.exists)return;const d=s.data;
    if(S.me==='B'&&d.offer&&d.sid&&d.sid!==P2P.sid&&Date.now()-(d.t||0)<45000)p2pAnswer(d);
    if(P2P.pc&&d.sid===P2P.sid){if(S.me==='A'&&d.answer&&d.answer.sdp&&!P2P.pc.currentRemoteDescription)P2P.pc.setRemoteDescription(d.answer).catch(()=>{});
      const theirs=(S.me==='A'?d.cB:d.cA)||[];theirs.slice(P2P.added).forEach(c=>{P2P.pc.addIceCandidate(c).catch(()=>{})});P2P.added=theirs.length}});
  setInterval(p2pTick,5000);setTimeout(p2pTick,1200);setInterval(p2pPing,2000);
}
function p2pTick(){if(!p2pOK()||document.hidden)return;if(P2P.state==='open'||P2P.state==='connecting')return;if(!ptOn(LV.ptPrev))return;if(S.me!=='A')return;if(Date.now()<P2P.retryT)return;p2pCall()}
/* đo độ trễ khứ hồi để hiện ở HUD */
function p2pPing(){if(P2P.state!=='open')return;
  /* kết nối "chết ngầm" (máy kia tắt màn hình, đổi mạng): 6 giây không nhận được gì → đóng, quay về Firebase ngay */
  if(Date.now()-(P2P.lastRecv||Date.now())>6000){p2pClose(false);if(LV.fsLast)applyRemote3D(LV.fsLast,true);return}
  if(!document.hidden)p2pSend({k:'ping',t:performance.now()})}
function p2pPc(){const pc=new RTCPeerConnection({iceServers:ICE,iceCandidatePoolSize:4});P2P.pc=pc;
  /* kênh nhanh cho vị trí: không xếp hàng, không gửi lại gói cũ → không bị kẹt khi mạng chập chờn */
  try{const f=pc.createDataChannel('pos',{negotiated:true,id:7,ordered:false,maxRetransmits:0});P2P.fast=f;f.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}p2pRecv(m)}}catch(e){P2P.fast=null}P2P.added=0;P2P.cand=[];P2P.state='connecting';
  pc.onicecandidate=e=>{if(!e.candidate)return;P2P.cand.push(e.candidate.toJSON());clearTimeout(P2P.ct);P2P.ct=setTimeout(()=>S.B.doc('rtc/sig').update({['c'+S.me]:P2P.cand}).catch(()=>{}),60)};
  pc.onconnectionstatechange=()=>{const s=pc.connectionState;if(s==='failed'||s==='disconnected'||s==='closed')p2pClose(s==='failed')};
  setTimeout(()=>{if(P2P.pc===pc&&P2P.state!=='open')p2pClose(true)},15000);return pc}
function p2pBind(dc){P2P.dc=dc;dc.onopen=()=>{P2P.state='open';P2P.lastRecv=Date.now();P2P.tries=0;P2P.rseq=0;setTimeout(p2pPing,200);toast('⚡ Đã kết nối trực tiếp với '+nm(partner())+' — độ trễ thấp');livePublish3D(true);pzRender&&pzRender()};
  dc.onclose=()=>p2pClose(false);dc.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}p2pRecv(m)}}
async function p2pCall(){P2P.tries++;const pc=p2pPc();P2P.sid=uid();p2pBind(pc.createDataChannel('ndt',{ordered:true}));
  try{const o=await pc.createOffer();await pc.setLocalDescription(o);await S.B.doc('rtc/sig').set({sid:P2P.sid,offer:{type:o.type,sdp:o.sdp},answer:{},cA:[],cB:[],t:Date.now()})}catch(e){p2pClose(true)}}
async function p2pAnswer(d){if(P2P.pc)p2pClose(false);const pc=p2pPc();P2P.sid=d.sid;pc.ondatachannel=e=>p2pBind(e.channel);
  try{await pc.setRemoteDescription(d.offer);(d.cA||[]).forEach(c=>pc.addIceCandidate(c).catch(()=>{}));P2P.added=(d.cA||[]).length;const a=await pc.createAnswer();await pc.setLocalDescription(a);await S.B.doc('rtc/sig').update({answer:{type:a.type,sdp:a.sdp}})}catch(e){p2pClose(true)}}
function p2pClose(failed){const was=P2P.state;try{P2P.dc&&P2P.dc.close()}catch(e){}try{P2P.pc&&P2P.pc.close()}catch(e){}P2P.pc=null;P2P.dc=null;P2P.fast=null;P2P.rtt=0;P2P.rseq=0;P2P.state=failed?'fail':'off';
  if(failed)P2P.retryT=Date.now()+Math.min(6,P2P.tries)*20e3;if(was==='open'){if(LV.fsLast)applyRemote3D(LV.fsLast,true);toast('Kết nối trực tiếp tạm ngắt — chuyển sang đồng bộ qua máy chủ');P2P.retryT=0;setTimeout(p2pTick,1500)}}
function p2pSend(m){if(P2P.state!=='open'||!P2P.dc||P2P.dc.readyState!=='open')return false;try{P2P.dc.send(JSON.stringify(m));return true}catch(e){return false}}
function p2pSendFast(m){const f=P2P.fast;if(P2P.state==='open'&&f&&f.readyState==='open'){try{f.send(JSON.stringify(m));return true}catch(e){}}return p2pSend(m)}
function p2pRecv(m){P2P.lastRecv=Date.now();if(m.k==='pos')applyRemote3D(m.d,true);
  else if(m.k==='ping')p2pSend({k:'pong',t:m.t});else if(m.k==='pong'){const r=performance.now()-m.t;P2P.rtt=P2P.rtt?Math.round(P2P.rtt*.6+r*.4):Math.round(r);liveStatus3D()}else if(m.k==='vault')vaultApply(m.m);else if(m.k==='solved'){vaultSync()}}
/* vị trí qua P2P: gọi mỗi khung hình; ~30 lần/giây khi di chuyển, gửi ngay khi có tương tác (now=true) */
function p2pPos(now){if(P2P.state!=='open')return false;const t=performance.now();if(!now&&t-P2P.lastPos<(LV.me&&LV.me.moving?33:500))return true;P2P.lastPos=t;const m={k:'pos',q:++P2P.seq,d:liveData()};
  if(now)p2pSend(m);else p2pSendFast(m);return true}
