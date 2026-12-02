/* ================= KẾT NỐI TRỰC TIẾP P2P (WebRTC) — độ trễ thấp nhất giữa hai máy =================
   Bắt tay qua Firestore (rtc/sig), sau đó gửi thẳng máy-tới-máy: vị trí nhân vật ~15 lần/giây, nước đi câu đố tức thì.
   Mạng chặn kết nối trực tiếp (một số mạng 4G) thì tự quay về đồng bộ qua Firebase. */
const P2P={pc:null,dc:null,state:'off',sid:'',added:0,cand:[],tries:0,retryT:0,unsub:null,lastPos:0};
const ICE=[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302','stun:stun.cloudflare.com:3478']}];
function p2pOK(){return S.mode==='firebase'&&!!window.RTCPeerConnection&&!!S.me}
function p2pInit(){
  if(!p2pOK()||P2P.unsub)return;
  P2P.unsub=S.B.doc('rtc/sig').listen(s=>{if(!s.exists)return;const d=s.data;
    if(S.me==='B'&&d.offer&&d.sid&&d.sid!==P2P.sid&&Date.now()-(d.t||0)<45000)p2pAnswer(d);
    if(P2P.pc&&d.sid===P2P.sid){if(S.me==='A'&&d.answer&&d.answer.sdp&&!P2P.pc.currentRemoteDescription)P2P.pc.setRemoteDescription(d.answer).catch(()=>{});
      const theirs=(S.me==='A'?d.cB:d.cA)||[];theirs.slice(P2P.added).forEach(c=>{P2P.pc.addIceCandidate(c).catch(()=>{})});P2P.added=theirs.length}});
  setInterval(p2pTick,15000);setTimeout(p2pTick,4000);
}
function p2pTick(){if(!p2pOK()||document.hidden)return;if(P2P.state==='open'||P2P.state==='connecting')return;if(!ptOn(LV.ptPrev))return;if(S.me!=='A')return;if(Date.now()<P2P.retryT)return;p2pCall()}
function p2pPc(){const pc=new RTCPeerConnection({iceServers:ICE});P2P.pc=pc;P2P.added=0;P2P.cand=[];P2P.state='connecting';
  pc.onicecandidate=e=>{if(!e.candidate)return;P2P.cand.push(e.candidate.toJSON());clearTimeout(P2P.ct);P2P.ct=setTimeout(()=>S.B.doc('rtc/sig').update({['c'+S.me]:P2P.cand}).catch(()=>{}),250)};
  pc.onconnectionstatechange=()=>{const s=pc.connectionState;if(s==='failed'||s==='disconnected'||s==='closed')p2pClose(s==='failed')};
  setTimeout(()=>{if(P2P.pc===pc&&P2P.state!=='open')p2pClose(true)},20000);return pc}
function p2pBind(dc){P2P.dc=dc;dc.onopen=()=>{P2P.state='open';P2P.tries=0;toast('⚡ Đã kết nối trực tiếp với '+nm(partner())+' — độ trễ thấp');livePublish3D(true);pzRender&&pzRender()};
  dc.onclose=()=>p2pClose(false);dc.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}p2pRecv(m)}}
async function p2pCall(){P2P.tries++;const pc=p2pPc();P2P.sid=uid();p2pBind(pc.createDataChannel('ndt',{ordered:true}));
  try{const o=await pc.createOffer();await pc.setLocalDescription(o);await S.B.doc('rtc/sig').set({sid:P2P.sid,offer:{type:o.type,sdp:o.sdp},answer:{},cA:[],cB:[],t:Date.now()})}catch(e){p2pClose(true)}}
async function p2pAnswer(d){if(P2P.pc)p2pClose(false);const pc=p2pPc();P2P.sid=d.sid;pc.ondatachannel=e=>p2pBind(e.channel);
  try{await pc.setRemoteDescription(d.offer);(d.cA||[]).forEach(c=>pc.addIceCandidate(c).catch(()=>{}));P2P.added=(d.cA||[]).length;const a=await pc.createAnswer();await pc.setLocalDescription(a);await S.B.doc('rtc/sig').update({answer:{type:a.type,sdp:a.sdp}})}catch(e){p2pClose(true)}}
function p2pClose(failed){const was=P2P.state;try{P2P.dc&&P2P.dc.close()}catch(e){}try{P2P.pc&&P2P.pc.close()}catch(e){}P2P.pc=null;P2P.dc=null;P2P.state=failed?'fail':'off';
  if(failed)P2P.retryT=Date.now()+Math.min(10,P2P.tries)*60e3;if(was==='open')toast('Kết nối trực tiếp tạm ngắt — chuyển sang đồng bộ qua máy chủ')}
function p2pSend(m){if(P2P.state!=='open'||!P2P.dc||P2P.dc.readyState!=='open')return false;try{P2P.dc.send(JSON.stringify(m));return true}catch(e){return false}}
function p2pRecv(m){if(m.k==='pos')applyRemote3D(m.d,true);else if(m.k==='vault')vaultApply(m.m);else if(m.k==='solved'){vaultSync()}}
/* vị trí qua P2P: gọi mỗi khung hình khi di chuyển */
function p2pPos(){if(P2P.state!=='open')return;const now=performance.now();if(now-P2P.lastPos<(LV.me&&LV.me.moving?66:1000))return;P2P.lastPos=now;p2pSend({k:'pos',d:liveData()})}
