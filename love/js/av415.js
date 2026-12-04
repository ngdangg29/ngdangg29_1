/* ================= 4.15: 🎛️ Âm thanh & thiết bị (18 tính năng) =================
   Thiết bị: 1 chọn loa/tai nghe đầu ra · 2 chọn micro · 3 chọn camera · 4 thử micro có thanh mức âm · 5 thu 3 giây nghe lại · 6 thử loa trái/phải
   Cuộc gọi: 7 chất lượng âm thanh (Tiết kiệm/Chuẩn/HD/Âm nhạc stereo) · 8 lọc ồn · 9 khử vọng · 10 tự cân âm lượng mic · 11 chất lượng video (240p–720p, khung hình) · 12 tiết kiệm dữ liệu 4G
   Âm thanh app: 13 âm lượng tổng · 14 EQ 3 dải + kiểu sẵn · 15 âm thanh mono · 16 âm lượng giọng người ấy (tới 200%) · 17 giới hạn âm bảo vệ tai · 18 tự giảm tiếng game khi đang phát nhạc/phim */
const AVD={out:'',mic:'',cam:'',q:'std',ns:true,ec:true,agc:true,vq:'480',fps:24,eco:false,mvol:100,eq:[0,0,0],mono:false,boost:100,lim:true,duck:true};
function av(k){const o=ls.get('av415',{})||{};return o[k]!==undefined?o[k]:AVD[k]}
function avSet(k,v){const o=ls.get('av415',{})||{};o[k]=v;ls.set('av415',o);avApply()}
const AVQ={eco:{n:'🍃 Tiết kiệm',ab:16000,d:'16 kbps · hợp 4G yếu'},std:{n:'🎙️ Chuẩn',ab:32000,d:'32 kbps · giọng nói rõ'},hd:{n:'✨ HD',ab:64000,d:'64 kbps · giọng nói rất rõ'},music:{n:'🎼 Âm nhạc',ab:128000,d:'128 kbps stereo · tắt lọc để hát/đàn cho nhau nghe'}};
const AVV={'240':[320,240,250000],'480':[640,480,700000],'720':[1280,720,1500000]};
const EQP={flat:['Phẳng',[0,0,0]],bass:['Trầm ấm',[7,0,-1]],voice:['Giọng nói',[-3,4,2]],bright:['Trong trẻo',[-1,1,6]],night:['Ban đêm',[-4,0,-4]]};
const AVS={c:null,n:null,meter:null,raf:0,rec:null};
function avQual(){return av('eco')?'eco':av('q')}
function avIOS(){return /iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)}
function avCanOut(){return !!(window.HTMLMediaElement&&HTMLMediaElement.prototype.setSinkId)}
/* ---------- chuỗi xử lý âm thanh của app: tổng → EQ → giới hạn → mono → loa ---------- */
function avChain(c){if(!c||c.__av)return;c.__av=1;try{const real=c.destination,g=c.createGain(),lo=c.createBiquadFilter(),mid=c.createBiquadFilter(),hi=c.createBiquadFilter(),lim=c.createDynamicsCompressor(),mono=c.createGain();
  lo.type='lowshelf';lo.frequency.value=220;mid.type='peaking';mid.frequency.value=1200;mid.Q.value=.9;hi.type='highshelf';hi.frequency.value=4200;
  g.connect(lo);lo.connect(mid);mid.connect(hi);hi.connect(lim);lim.connect(mono);mono.connect(real);AVS.n={c,g,lo,mid,hi,lim,mono,real};
  Object.defineProperty(c,'destination',{get:()=>g,configurable:true});avApply()}catch(e){console.warn('av415',e)}}
(function(){const _a=actx;actx=function(){const c=_a.apply(this,arguments);if(c&&!c.__av)avChain(c);return c}})();
if(typeof SND!=='undefined'&&SND.ctx)avChain(SND.ctx);
function avDuckK(){if(!av('duck'))return 1;let busy=false;try{busy=(typeof YT0!=='undefined'&&YT0.st===1)||(typeof CIN!=='undefined'&&CIN.open&&cinLive()&&cinDt().ps==null)}catch(e){}return busy?.45:1}
function avApply(){const N=AVS.n;if(N){const t=N.c.currentTime,eq=av('eq')||[0,0,0];N.g.gain.setTargetAtTime(av('mvol')/100*avDuckK(),t,.08);N.lo.gain.setTargetAtTime(eq[0],t,.05);N.mid.gain.setTargetAtTime(eq[1],t,.05);N.hi.gain.setTargetAtTime(eq[2],t,.05);
    const L=av('lim');N.lim.threshold.value=L?-8:0;N.lim.knee.value=L?2:0;N.lim.ratio.value=L?20:1;N.lim.attack.value=.003;N.lim.release.value=.25;
    try{if(av('mono')){N.mono.channelCount=1;N.mono.channelCountMode='explicit';N.mono.channelInterpretation='speakers'}else{N.mono.channelCountMode='max'}}catch(e){}
    if(N.c.setSinkId&&(N.c.__sink||'')!==(av('out')||'')){N.c.__sink=av('out')||'';N.c.setSinkId(av('out')||'').catch(()=>{})}}
  avSinkAll();avRemoteVol()}
function avSinkAll(){if(!avCanOut())return;const id=av('out')||'';document.querySelectorAll('#clRV,#cinVid,#avPlay,video.av415s').forEach(v=>{if(v.__sink===id)return;v.__sink=id;v.setSinkId(id).catch(()=>{})})}
setInterval(()=>{if(AVS.n)AVS.n.g.gain.setTargetAtTime(av('mvol')/100*avDuckK(),AVS.n.c.currentTime,.3);avSinkAll();avRemoteVol()},1200);
/* ---------- 16: âm lượng giọng người ấy (trên 100% dùng bộ khuếch đại, trừ iPhone) ---------- */
function avRemoteVol(){const v=document.getElementById('clRV');if(!v)return;const b=av('boost');const s=v.srcObject;
  if(b>100&&s&&s.getAudioTracks().length&&!avIOS()){const c=actx();if(!c)return;if(AVS.bs!==s){try{AVS.bsN&&AVS.bsN.disconnect()}catch(e){}AVS.bs=s;const src=c.createMediaStreamSource(s),g=c.createGain();src.connect(g);g.connect(c.destination);AVS.bsN=g;AVS.bsrc=src}
    AVS.bsN.gain.value=b/100;v.muted=true}
  else{if(AVS.bsN){try{AVS.bsN.disconnect()}catch(e){}AVS.bsN=null;AVS.bs=null}v.muted=false;try{v.volume=Math.max(0,Math.min(1,b/100))}catch(e){}}}
/* ---------- 2,3,7–12: micro/camera & chất lượng cho cuộc gọi ---------- */
function avAudioC(){const m=avQual()==='music';const a={echoCancellation:m?false:av('ec'),noiseSuppression:m?false:av('ns'),autoGainControl:m?false:av('agc'),channelCount:m?2:1,sampleRate:48000};if(av('mic'))a.deviceId={exact:av('mic')};return a}
function avVideoC(){const eco=av('eco'),q=AVV[eco?'240':av('vq')]||AVV['480'],c={width:{ideal:q[1]},height:{ideal:q[0]},frameRate:{ideal:eco?15:av('fps')}};if(av('cam'))c.deviceId={exact:av('cam')};else c.facingMode=(typeof CL!=='undefined'&&CL.face)||'user';return c}
if(typeof clMedia==='function')clMedia=async function(kind){const tryG=c=>navigator.mediaDevices.getUserMedia(c);
  try{return await tryG({audio:avAudioC(),video:kind==='video'?avVideoC():false})}catch(e){
    const a=avAudioC();delete a.deviceId;const v=avVideoC();delete v.deviceId;
    try{return await tryG({audio:a,video:kind==='video'?v:false})}catch(x){if(kind==='video'){try{const s=await tryG({audio:a});toast('Không mở được camera — gọi thoại thay thế');return s}catch(y){}}throw x}}};
function avOpus(sdp){if(avQual()!=='music')return sdp;return sdp.replace(/a=fmtp:(\d+) (.*useinbandfec=1.*)/g,(m,pt,p)=>/stereo=1/.test(p)?m:`a=fmtp:${pt} ${p};stereo=1;sprop-stereo=1;maxaveragebitrate=128000`)}
if(typeof clPc==='function')(function(){const _p=clPc;clPc=function(){const pc=_p.apply(this,arguments);
  ['createOffer','createAnswer'].forEach(k=>{const f=pc[k].bind(pc);pc[k]=async function(){const d=await f(...arguments);try{return {type:d.type,sdp:avOpus(d.sdp)}}catch(e){return d}}});
  pc.addEventListener('connectionstatechange',()=>{if(pc.connectionState==='connected')avBitrate(pc)});return pc}})();
async function avBitrate(pc){pc=pc||(typeof CL!=='undefined'&&CL.pc);if(!pc||!pc.getSenders)return;const eco=av('eco'),ab=AVQ[avQual()].ab,vb=(AVV[eco?'240':av('vq')]||AVV['480'])[2]*(eco?.6:1);
  for(const s of pc.getSenders()){if(!s.track||!s.getParameters)continue;try{const p=s.getParameters();if(!p.encodings||!p.encodings.length)p.encodings=[{}];p.encodings[0].maxBitrate=s.track.kind==='audio'?ab:Math.round(vb);if(s.track.kind==='video')p.encodings[0].maxFramerate=eco?15:av('fps');await s.setParameters(p)}catch(e){}}}
/* đổi micro/camera/chất lượng ngay trong lúc gọi */
async function avLiveSwap(kind){if(typeof CL==='undefined'||!CL.pc||!CL.loc)return;try{const s=await navigator.mediaDevices.getUserMedia(kind==='audio'?{audio:avAudioC()}:{video:avVideoC()}),nt=kind==='audio'?s.getAudioTracks()[0]:s.getVideoTracks()[0];
  const snd=CL.pc.getSenders().find(x=>x.track&&x.track.kind===nt.kind);if(!snd){nt.stop();return}await snd.replaceTrack(nt);
  (kind==='audio'?CL.loc.getAudioTracks():CL.loc.getVideoTracks()).forEach(t=>{t.stop();CL.loc.removeTrack(t)});CL.loc.addTrack(nt);nt.enabled=kind==='audio'?CL.mic:CL.cam;
  if(kind==='video'){const lv=document.getElementById('clLV');if(lv){lv.srcObject=null;lv.srcObject=CL.loc;lv.play().catch(()=>{})}}avBitrate();toast(kind==='audio'?'🎙️ Đã đổi micro':'📷 Đã đổi camera')}catch(e){toast('Không đổi được '+(kind==='audio'?'micro':'camera'))}}
/* ---------- bảng 🎛️ Âm thanh & thiết bị ---------- */
async function avDevices(){try{return await navigator.mediaDevices.enumerateDevices()}catch(e){return []}}
function avStopTest(){cancelAnimationFrame(AVS.raf);AVS.raf=0;try{AVS.meter&&AVS.meter.getTracks().forEach(t=>t.stop())}catch(e){}AVS.meter=null;try{AVS.rec&&AVS.rec.state==='recording'&&AVS.rec.stop()}catch(e){}}
async function openAV(){avStopTest();const D=await avDevices(),has=k=>D.filter(d=>d.kind===k),noLbl=D.length&&D.every(d=>!d.label),ios=avIOS();
  const sel=(id,k,cur,lab)=>{const L=has(k);return `<select id="${id}"><option value="">${lab}</option>${L.map((d,i)=>`<option value="${esc(d.deviceId)}" ${d.deviceId===cur?'selected':''}>${esc(d.label||({audioinput:'Micro ',audiooutput:'Loa ',videoinput:'Camera '}[k])+(i+1))}</option>`).join('')}</select>`};
  const tg=(id,l,on,dis)=>`<label class="row sm md-tg"><input type="checkbox" id="${id}" ${on?'checked':''} ${dis?'disabled':''}><span>${l}</span></label>`;const q=av('q'),eq=av('eq')||[0,0,0],music=avQual()==='music';
  openSheet('🎛️ Âm thanh & thiết bị',`<div class="md-cfg av415">
    ${noLbl?`<div class="card flat sm">🔓 Để thấy tên tai nghe, micro, camera, cho phép app dùng micro một lần. <button class="btn sm" id="avPerm">Cho phép</button></div>`:''}
    <div class="lbl">🔈 Đầu ra (loa / tai nghe)</div>${avCanOut()?sel('avOut','audiooutput',av('out'),'Mặc định của máy'):`<div class="mu sm">${ios?'iPhone/iPad: chọn loa, tai nghe, AirPods ở <b>Trung tâm điều khiển → biểu tượng AirPlay 🔊</b> (Apple không cho trang web tự chọn).':'Trình duyệt này chưa cho chọn loa — dùng cài đặt âm thanh của máy.'}</div>`}
    <div class="row" style="gap:6px;flex-wrap:wrap"><button class="btn ghost sm" id="avTL">🔊 Thử loa trái</button><button class="btn ghost sm" id="avTR">Thử loa phải 🔊</button></div>
    <div class="lbl">🎙️ Đầu vào (micro)</div>${sel('avMic','audioinput',av('mic'),'Micro mặc định')}
    <div class="av-meter"><i id="avLv"></i></div><div class="row" style="gap:6px;flex-wrap:wrap"><button class="btn ghost sm" id="avMt">🎙️ Thử micro</button><button class="btn ghost sm" id="avRc">⏺️ Thu 3 giây & nghe lại</button><audio id="avPlay" hidden></audio></div>
    <div class="lbl">📷 Camera gọi video</div>${sel('avCam','videoinput',av('cam'),'Camera trước (mặc định)')}
    <div class="lbl">📞 Chất lượng âm thanh cuộc gọi</div><div class="g-chips">${Object.entries(AVQ).map(([k,o])=>`<button class="chip ${q===k?'on':''}" data-avq="${k}">${o.n}</button>`).join('')}</div><div class="mu sm">${AVQ[q].d}${av('eco')?' · đang bật tiết kiệm dữ liệu nên dùng 16 kbps':''}</div>
    ${tg('avNs','🔇 Lọc tiếng ồn xung quanh',av('ns'),music)}${tg('avEc','🔁 Khử tiếng vọng (nên bật khi không đeo tai nghe)',av('ec'),music)}${tg('avAgc','📶 Tự cân âm lượng micro',av('agc'),music)}
    ${music?'<div class="mu sm">Chế độ 🎼 Âm nhạc tự tắt lọc/khử vọng để giữ nguyên tiếng đàn, tiếng hát — nên đeo tai nghe.</div>':''}
    <div class="lbl">🎥 Chất lượng video cuộc gọi</div><div class="g-chips">${['240','480','720'].map(k=>`<button class="chip ${av('vq')===k?'on':''}" data-avv="${k}">${k}p</button>`).join('')}${[15,24,30].map(f=>`<button class="chip ${av('fps')===f?'on':''}" data-avf="${f}">${f} hình/giây</button>`).join('')}</div>
    ${tg('avEco','🍃 Tiết kiệm dữ liệu khi dùng 4G (gọi 16 kbps, video 240p 15 hình/giây)',av('eco'))}
    <div class="lbl">🗣️ Âm lượng giọng người ấy khi gọi</div><label class="row sm" style="gap:8px"><input type="range" id="avBo" min="0" max="200" step="10" value="${av('boost')}" style="flex:1"><b id="avBoT" style="width:44px;text-align:right">${av('boost')}%</b></label>${ios?'<div class="mu sm">iPhone: tối đa 100%, to hơn thì dùng nút âm lượng của máy.</div>':''}
    <div class="lbl">🎚️ Âm thanh trong app (đàn, hiệu ứng, trò chơi, giọng người ấy)</div>
    <label class="row sm" style="gap:8px">Âm lượng tổng<input type="range" id="avMv" min="0" max="150" step="5" value="${av('mvol')}" style="flex:1"><b id="avMvT" style="width:44px;text-align:right">${av('mvol')}%</b></label>
    <div class="g-chips">${Object.entries(EQP).map(([k,[n,v]])=>`<button class="chip ${JSON.stringify(v)===JSON.stringify(eq)?'on':''}" data-aveq="${k}">${n}</button>`).join('')}</div>
    ${['Trầm','Trung','Bổng'].map((n,i)=>`<label class="row sm" style="gap:8px"><span style="width:46px">${n}</span><input type="range" data-avb="${i}" min="-12" max="12" value="${eq[i]}" style="flex:1"><b style="width:44px;text-align:right">${eq[i]>0?'+':''}${eq[i]} dB</b></label>`).join('')}
    ${tg('avMono','🎧 Âm thanh mono (nghe bằng một bên tai nghe vẫn đủ tiếng)',av('mono'))}${tg('avLim','🛡️ Giới hạn âm lượng đột ngột để bảo vệ tai',av('lim'))}${tg('avDk','🤫 Tự giảm tiếng hiệu ứng game khi đang phát nhạc/phim',av('duck'))}
    <div class="mu sm">Nhạc/phim YouTube phát trong khung của YouTube nên đi theo âm lượng & loa của máy; EQ áp dụng cho âm thanh của app và cuộc gọi.</div>
    <button class="btn ghost sm" id="avRs">↺ Khôi phục mặc định</button></div>`,b=>{
    const re=()=>{const y=document.querySelector('.sheet').scrollTop;openAV().then(()=>{const s=document.querySelector('.sheet');if(s)s.scrollTop=y})};
    const pm=$('#avPerm');if(pm)pm.onclick=async()=>{try{const s=await navigator.mediaDevices.getUserMedia({audio:true});s.getTracks().forEach(t=>t.stop());re()}catch(e){toast('Chưa được cho phép micro')}};
    const o=$('#avOut');if(o)o.onchange=()=>{avSet('out',o.value);toast('🔈 Đã đổi đầu ra');avTone(0)};
    $('#avMic').onchange=e=>{avSet('mic',e.target.value);avLiveSwap('audio');if(AVS.meter)avMeter()};$('#avCam').onchange=e=>{avSet('cam',e.target.value);avLiveSwap('video')};
    $('#avTL').onclick=()=>avTone(-1);$('#avTR').onclick=()=>avTone(1);$('#avMt').onclick=()=>AVS.meter?avStopTest():avMeter();$('#avRc').onclick=avRecTest;
    b.querySelectorAll('[data-avq]').forEach(x=>x.onclick=()=>{avSet('q',x.dataset.avq);avLiveSwap('audio');re()});
    b.querySelectorAll('[data-avv]').forEach(x=>x.onclick=()=>{avSet('vq',x.dataset.avv);avLiveSwap('video');re()});b.querySelectorAll('[data-avf]').forEach(x=>x.onclick=()=>{avSet('fps',+x.dataset.avf);avLiveSwap('video');re()});
    const ch=(id,k,f)=>{const e=$('#'+id);if(e)e.onchange=()=>{avSet(k,e.checked);f&&f()}};
    ch('avNs','ns',()=>avLiveSwap('audio'));ch('avEc','ec',()=>avLiveSwap('audio'));ch('avAgc','agc',()=>avLiveSwap('audio'));ch('avEco','eco',()=>{avLiveSwap('audio');avLiveSwap('video');re()});ch('avMono','mono');ch('avLim','lim');ch('avDk','duck');
    const bo=$('#avBo');bo.oninput=()=>{avSet('boost',+bo.value);$('#avBoT').textContent=bo.value+'%'};const mv=$('#avMv');mv.oninput=()=>{avSet('mvol',+mv.value);$('#avMvT').textContent=mv.value+'%'};mv.onchange=()=>{try{sfx('tap')}catch(e){}};
    b.querySelectorAll('[data-aveq]').forEach(x=>x.onclick=()=>{avSet('eq',[...EQP[x.dataset.aveq][1]]);re();setTimeout(()=>avTone(0),200)});
    b.querySelectorAll('[data-avb]').forEach(x=>{x.oninput=()=>{const e=[...(av('eq')||[0,0,0])];e[+x.dataset.avb]=+x.value;avSet('eq',e);x.nextElementSibling.textContent=(x.value>0?'+':'')+x.value+' dB'};x.onchange=()=>avTone(0)});
    $('#avRs').onclick=()=>{ls.set('av415',{});avApply();toast('↺ Đã khôi phục mặc định');re()}})}
/* 4: thanh mức âm micro */
async function avMeter(){avStopTest();try{const s=await navigator.mediaDevices.getUserMedia({audio:avAudioC()});AVS.meter=s;const c=actx(),src=c.createMediaStreamSource(s),an=c.createAnalyser();an.fftSize=512;src.connect(an);const buf=new Uint8Array(an.fftSize);
  const b=$('#avMt');if(b)b.textContent='⏹️ Dừng thử';const loop=()=>{const el=document.getElementById('avLv');if(!el||!AVS.meter){avStopTest();return}an.getByteTimeDomainData(buf);let m=0;for(const x of buf)m=Math.max(m,Math.abs(x-128));const p=Math.min(100,m/128*160);el.style.width=p+'%';el.style.background=p>85?'#e5383b':p>50?'#f4a261':'#2bb673';AVS.raf=requestAnimationFrame(loop)};loop();toast('🎙️ Nói thử — thanh màu nhảy là micro đang nhận tiếng')}
  catch(e){toast('Không mở được micro — kiểm tra quyền micro của trình duyệt')}}
/* 5: thu 3 giây rồi phát lại */
async function avRecTest(){if(!window.MediaRecorder){toast('Máy chưa hỗ trợ thu âm');return}avStopTest();try{const s=await navigator.mediaDevices.getUserMedia({audio:avAudioC()}),ch=[],r=new MediaRecorder(s);AVS.rec=r;r.ondataavailable=e=>ch.push(e.data);
  r.onstop=()=>{s.getTracks().forEach(t=>t.stop());const a=document.getElementById('avPlay');if(!a)return;a.src=URL.createObjectURL(new Blob(ch,{type:r.mimeType||'audio/webm'}));a.__sink=null;avSinkAll();a.play().catch(()=>{});toast('🔁 Đang phát lại giọng của bạn')};
  r.start();toast('⏺️ Đang thu 3 giây — nói gì đó nhé');setTimeout(()=>{try{r.state==='recording'&&r.stop()}catch(e){}},3000)}catch(e){toast('Không mở được micro')}}
/* 6: thử loa trái/phải (đi qua EQ & đầu ra đã chọn) */
function avTone(pan){const c=actx();if(!c)return;const o=c.createOscillator(),g=c.createGain(),t=c.currentTime;o.type='sine';[523,659,784].forEach((f,i)=>o.frequency.setValueAtTime(f,t+i*.18));g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.18,t+.02);g.gain.setValueAtTime(.18,t+.5);g.gain.linearRampToValueAtTime(0,t+.6);
  let n=g;if(pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=pan;g.connect(p);n=p}o.connect(g);n.connect(c.destination);o.start(t);o.stop(t+.62);if(pan)toast(pan<0?'🔊 Đang phát bên TRÁI':'🔊 Đang phát bên PHẢI')}
(function(){const _c=closeSheet;closeSheet=function(){avStopTest();return _c.apply(this,arguments)}})();
/* lối vào: menu ⋯, khung cuộc gọi, cài đặt nhạc/rạp, tìm kiếm */
(function(){const _h=hud;hud=function(k,e){const r=_h.apply(this,arguments);if(k==='more'){const g=document.querySelector('.sheet .ixg');if(g&&!g._av415){g._av415=1;const b=document.createElement('button');b.className='btn ghost';b.innerHTML='<b style="font-size:26px">🎛️</b>Âm thanh & thiết bị';b.onclick=()=>{closeSheet();setTimeout(openAV,60)};g.appendChild(b)}}return r}})();
(function(){if(typeof searchIndex!=='function')return;const _s=searchIndex;searchIndex=function(){const L=_s();L.push({e:'🎛️',n:'Âm thanh & thiết bị',k:norm44('am thanh thiet bi loa tai nghe micro mic camera dau ra dau vao chat luong eq bass am luong tong mono loc on khu vong'),f:openAV});return L}})();
setInterval(()=>{const el=document.getElementById('cl413');if(el&&!el.querySelector('[data-cl=av]')){const bt=el.querySelector('.cl-bt'),b=document.createElement('button');b.dataset.cl='av';b.setAttribute('aria-label','Âm thanh & thiết bị');b.textContent='🎛️';b.onclick=e=>{e.stopPropagation();openAV()};const end=bt&&bt.querySelector('.end');if(end)end.before(b)}},800);
