/* ================= 4.39: 🎚️ Âm thanh trò chơi & cuộc gọi =================
   Nhạc: 1 nhạc nền riêng cho trò chơi (tự chọn theo loại trò) · 2 năm phong cách (Vui tươi, Thư giãn, Kịch tính, Dân gian ngũ cung, 8-bit) · 3 ba mức chất lượng (Nhẹ máy / Chuẩn / Cao: vang, stereo, dày tiếng)
         4 bộ hẹn giờ phát nhạc chính xác (không vấp nhịp khi máy bận) · 5 nhạc nền nhà theo khu vực chạy chung bộ máy mới, có âm lượng riêng · 6 tự nhỏ khi có YouTube/phim/đàn
         7 tự nhỏ khi đang gọi · 8 tự nhỏ khi người ấy đang nói · 9 tự nhỏ lúc báo thắng/thua · 10 nghe thử từng phong cách
   Âm lượng: 11 bộ trộn riêng từng kênh: tổng, nhạc nền, hiệu ứng, nhạc cụ, giọng người ấy, micro của tôi · 12 hiện % ngay trên thanh trượt · 13 nút 🎵 trong màn chơi
   Cuộc gọi: 14 tăng/giảm micro gửi đi (0–200%) · 15 lọc tiếng ù, tiếng gió · 16 cổng ồn: chỉ gửi tiếng khi đang nói (3 mức) · 17 chống rớt tiếng (Opus FEC) · 18 tiết kiệm dữ liệu lúc im lặng (DTX)
         19 ưu tiên đường truyền cho tiếng nói · 20 tự thích ứng bitrate theo mạng · 21 chọn độ trễ: thấp / cân bằng / ổn định · 22 đo chất lượng cuộc gọi (📶 Tốt/Khá/Yếu, ms) ngay trên khung gọi
         23 bảng số liệu: mã hoá, kbps lên/xuống, mất gói, trễ, rung · 24 iPhone: giữ đúng chế độ âm thanh khi đang gọi · 25 chọn bộ xử lý âm thanh: độ trễ thấp hoặc mượt cho máy yếu */
const MXD={vfx:'none',pack:'nat',tts:false,pen:true,gm:45,gon:true,gsty:'auto',gq:'std',mic:100,gate:false,gateL:1,hp:false,fec:true,dtx:false,adapt:true,lat:'bal',duckV:true,duckC:true};
function mx(k){const o=ls.get('mx439',{})||{};return o[k]!==undefined?o[k]:MXD[k]}
function mxSet(k,v){const o=ls.get('mx439',{})||{};o[k]=v;ls.set('mx439',o)}
const MX9={proc:null,af:1,good:0,st0:null,q:null};

/* ---------- 🎵 bộ máy nhạc nền ---------- */
const GS9={
  vui:{n:'🎈 Vui tươi',bpm:116,root:60,sc:[0,2,4,7,9],ch:[[0,4,7],[7,11,14],[9,12,16],[5,9,12]],w:'triangle',bw:'triangle',dens:.55,drums:'pop'},
  chill:{n:'☕ Thư giãn',bpm:78,root:60,sc:[0,2,4,7,9,11],ch:[[0,4,7,11],[9,12,16,19],[2,5,9,12],[7,11,14,17]],w:'sine',bw:'sine',dens:.36,drums:'soft',swing:.14,lp:3400},
  cang:{n:'⚡ Kịch tính',bpm:138,root:57,mo:12,sc:[0,3,5,7,10],ch:[[0,3,7],[8,12,15],[3,7,10],[10,14,17]],w:'square',bw:'sawtooth',dens:.6,drums:'rock',drive:1,lp:5200},
  dg:{n:'🎋 Dân gian ngũ cung',bpm:92,root:62,sc:[0,2,5,7,9],ch:[[0,7],[5,12],[7,14],[0,7]],w:'triangle',bw:'sine',dens:.42,drums:'mo',pluck:1},
  bit8:{n:'👾 8-bit',bpm:144,root:64,sc:[0,2,4,5,7,9,11],ch:[[0,4,7],[5,9,12],[7,11,14],[0,4,7]],w:'square',bw:'triangle',dens:.62,drums:'chip',arp:1}};
const GQ9={lo:['🍃 Nhẹ máy','giai điệu + bè trầm, ít tốn pin'],std:['🎵 Chuẩn','thêm hoà âm và trống'],hi:['✨ Cao','vang phòng, stereo, tiếng dày — hợp tai nghe']};
const GM9={sty:'',def:null,c:null,bus:null,lp:null,rs:null,nb:null,step:0,nt:0,A:null,B:null,ph:null,seed:1,prev:null,duckT:0,zc:'',zt:0};
function gm9R(){return (GM9.seed=GM9.seed*16807%2147483647)/2147483647}
function gm9Hash(t){let h=7;for(const c of String(t))h=(h*31+c.charCodeAt(0))%2147483647;return h||1}
function gm9Mtof(m){return 440*Math.pow(2,(m-69)/12)}
function gm9Def(k){if(k.startsWith('z:')){const Z=typeof ZMUS!=='undefined'?ZMUS:{},z=Z[k.slice(2)]||Z.cozy;if(!z)return GS9.chill;return {n:z.n,bpm:z.bpm,root:z.root,sc:z.sc,ch:z.ch,w:z.w,bw:'triangle',dens:.45,drums:'none',lp:4200,home:1}}return GS9[k]||GS9.vui}
function gm9Sty(g){const s=mx('gsty');if(s!=='auto'&&GS9[s])return s;return {speed:'cang',action:'bit8',board:'chill',mind:'chill',card:'dg',quiz:'vui'}[g&&g.cat]||'vui'}
function gm9Bus(c){if(GM9.c===c&&GM9.bus)return;GM9.c=c;const g=c.createGain(),lp=c.createBiquadFilter();g.gain.value=0;lp.type='lowpass';lp.frequency.value=11000;lp.Q.value=.3;g.connect(lp);lp.connect(c.destination);
  Object.assign(GM9,{bus:g,lp,rs:null});const n=c.sampleRate,b=c.createBuffer(1,n,n),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;GM9.nb=b}
function gm9Rev(){if(GM9.rs||!GM9.c)return;try{const c=GM9.c,len=Math.floor(c.sampleRate*1.8),ir=c.createBuffer(2,len,c.sampleRate);for(let k=0;k<2;k++){const d=ir.getChannelData(k);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3)}
  const cv=c.createConvolver(),s=c.createGain();cv.buffer=ir;s.gain.value=0;GM9.bus.connect(s);s.connect(cv);cv.connect(GM9.lp);GM9.rs=s}catch(e){}}
/* một nốt nhạc: sóng w, âm lượng v, lệch trái/phải pan; o.pl = gảy (tắt dần), o.slide = luyến (kiểu đàn bầu), o.det = dày tiếng khi chất lượng Cao */
function gm9N(t,m,dur,w,v,pan,o){const c=GM9.c,q=mx('gq');o=o||{};const os=c.createOscillator(),g=c.createGain(),f=gm9Mtof(m),at=o.at||.012;os.type=w;
  if(o.slide){os.frequency.setValueAtTime(f*.94,t);os.frequency.exponentialRampToValueAtTime(f,t+.09)}else os.frequency.setValueAtTime(f,t);
  const end=o.pl?t+Math.min(dur+.35,.95):t+dur+(o.rl||.12);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+at);
  if(o.pl)g.gain.exponentialRampToValueAtTime(.0005,end);else{g.gain.setValueAtTime(v,Math.max(t+at,t+dur-.05));g.gain.exponentialRampToValueAtTime(.0005,end)}
  os.connect(g);let out=g;if(q==='hi'&&pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=pan;g.connect(p);out=p}out.connect(GM9.bus);os.start(t);os.stop(end+.05);
  if(q==='hi'&&o.det){const o2=c.createOscillator();o2.type=w;o2.frequency.value=f;o2.detune.value=o.det;o2.connect(g);o2.start(t);o2.stop(end+.05)}}
function gm9Nz(t,d,type,f,v,Q,pan){const c=GM9.c,s=c.createBufferSource(),fl=c.createBiquadFilter(),g=c.createGain();s.buffer=GM9.nb;fl.type=type;fl.frequency.value=f;if(Q)fl.Q.value=Q;
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0005,t+d);s.connect(fl);fl.connect(g);let o=g;if(mx('gq')==='hi'&&pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=pan;g.connect(p);o=p}o.connect(GM9.bus);s.start(t,Math.random()*.5,d+.03)}
function gm9Kick(t,v){const c=GM9.c,o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(42,t+.14);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0005,t+.22);o.connect(g);g.connect(GM9.bus);o.start(t);o.stop(t+.25)}
function gm9Drum(t,st,D,q){if(q==='lo'||D.drums==='none')return;const k=D.drums,i=st%8;
  if(k==='soft'){if(i===0||i===5)gm9Kick(t,.16);if(i%2)gm9Nz(t,.03,'highpass',8000,.018,0,.3);if(i===4)gm9Nz(t,.08,'bandpass',2000,.03,.8)}
  else if(k==='pop'){if(i===0||i===4)gm9Kick(t,.22);if(i===2||i===6)gm9Nz(t,.12,'bandpass',1800,.07,.7);gm9Nz(t,.03,'highpass',7500,i%2?.025:.015,0,.3)}
  else if(k==='rock'){if(i%2===0)gm9Kick(t,i%4===0?.26:.16);if(i===2||i===6)gm9Nz(t,.14,'bandpass',1600,.09,.7);gm9Nz(t,.025,'highpass',8000,.022,0,.3)}
  else if(k==='chip'){if(i===0||i===4)gm9Kick(t,.18);if(i===2||i===6)gm9Nz(t,.06,'highpass',3000,.05);if(i%2)gm9Nz(t,.015,'highpass',9000,.02,0,-.3)}
  else if(k==='mo'&&(i===0||i===3||i===6)){const c=GM9.c,o=c.createOscillator(),g=c.createGain();o.frequency.value=i===0?820:1040;g.gain.setValueAtTime(.06,t);g.gain.exponentialRampToValueAtTime(.0005,t+.07);o.connect(g);g.connect(GM9.bus);o.start(t);o.stop(t+.09)}}
/* giai điệu 4 ô nhịp: bước ngẫu nhiên trên thang âm, đầu ô nhịp rơi vào nốt của hợp âm */
function gm9Phr(D){const L=D.sc.length,out=[];let i=L+Math.floor(gm9R()*L);
  for(let bar=0;bar<4;bar++){const ch=D.ch[bar];for(let s=0;s<8;s++){if(s===0){let best=i,bd=99;for(let j=Math.max(0,i-3);j<=Math.min(2*L-1,i+3);j++){const pc=D.sc[j%L]%12;if(ch.some(n=>n%12===pc)&&Math.abs(j-i)<bd){bd=Math.abs(j-i);best=j}}i=best;out.push(i)}
      else if(gm9R()<D.dens){i+=[-2,-1,-1,0,1,1,2][Math.floor(gm9R()*7)];i=Math.max(0,Math.min(2*L-1,i));out.push(i)}else out.push(-1)}}
  out[24]=L;return out}
function gm9Step(t,st){const D=GM9.def,q=mx('gq'),sp=60/D.bpm/2,i=st%8,bar=Math.floor(st/8)%4,ch=D.ch[bar];
  if(st%32===0){const pos=Math.floor(st/32)%4;if(pos===0||!GM9.A){GM9.A=gm9Phr(D);GM9.B=gm9Phr(D)}GM9.ph=pos===2?GM9.B:GM9.A}
  if(D.swing&&i%2)t+=sp*D.swing;const k=st%32,p=GM9.ph[k];
  if(p>=0){let n=1;while(n<3&&k+n<32&&GM9.ph[k+n]===-1)n++;const L=D.sc.length,m=D.root+(D.mo||0)+D.sc[p%L]+12*Math.floor(p/L),w=D.w,v=w==='square'||w==='sawtooth'?.06:.13;
    gm9N(t,m,sp*n*.92,w,v,-.18,{pl:D.pluck,slide:D.pluck&&gm9R()<.25,det:7,at:D.pluck?.004:.015})}
  const bm=D.root-24+ch[0]+(D.root<60?12:0),bv=D.bw==='sawtooth'?.06:.12;
  if(D.drive)gm9N(t,i%2?bm+12:bm,sp*.8,D.bw,bv,0,{rl:.05});
  else if(i===0||i===4)gm9N(t,i===4?bm+ch[ch.length>2?2:1]-ch[0]:bm,sp*3.4,D.bw,bv,0,{});
  if(q!=='lo'){if(i===0&&!D.arp)ch.forEach((n,j)=>gm9N(t+j*.015,D.root-12+n,sp*7.6,D.home?'sine':'triangle',.032,j%2?.35:-.35,{at:.12,rl:.35,det:5}));
    if(D.arp)gm9N(t,D.root+ch[i%ch.length],sp*.5,'square',.025,.25,{rl:.03})}
  gm9Drum(t,st,D,q)}
function gm9Tick(){const c=GM9.c;if(!c||!GM9.def||!GM9.bus)return;if(document.hidden){GM9.nt=0;return}const now=c.currentTime;if(!GM9.nt||GM9.nt<now-.25)GM9.nt=now+.06;
  const sp=60/GM9.def.bpm/2/(GM9.tf||1);let n=0;while(GM9.nt<now+.16&&n++<8){try{gm9Step(GM9.nt,GM9.step)}catch(e){}GM9.nt+=sp;GM9.step++}}
function gm9Busy(){try{return (typeof YT0!=='undefined'&&(YT0.st===1||YT0.st===3))||(typeof PN!=='undefined'&&!!PN.song)||(typeof GT!=='undefined'&&!!GT.on)||(typeof DB!=='undefined'&&!!DB.on)}catch(e){return false}}
function gm9Want(){if(!sndOn()||mx('gm')<=0||MX9.sleep)return null;if(GM9.prev&&Date.now()<GM9.prev.u)return GM9.prev.k;GM9.prev=null;
  if(typeof AR!=='undefined'&&AR.on&&AR.g)return mx('gon')&&!gm9Busy()?gm9Sty(AR.g):null;
  if(!ls.get('bgm',false)||gm9Busy())return null;let z='cozy';try{z=zoneMusic()}catch(e){}if(z!==GM9.zc){GM9.zc=z;GM9.zt=Date.now()}
  const cur=GM9.sty&&GM9.sty.startsWith('z:')?GM9.sty:'';return !cur||Date.now()-GM9.zt>1500?'z:'+z:cur}
function gm9Vol(){if(!GM9.bus)return;const c=GM9.c,q=mx('gq');let v=GM9.def?mx('gm')/100*.55:0;
  if(v){try{if(typeof avDuckK==='function'&&avDuckK()<1)v=0}catch(e){}const call=typeof CL!=='undefined'&&CL.st==='on';if(call&&mx('duckC'))v*=.6;if(call&&mx('duckV')&&typeof CV9!=='undefined'&&CV9.lvPt>.06)v*=.4;if(Date.now()<GM9.duckT)v*=.3}
  GM9.bus.gain.setTargetAtTime(v,c.currentTime,.12);const cap=q==='lo'?4500:q==='std'?11000:18000;GM9.lp.frequency.setTargetAtTime(Math.min(cap,GM9.def&&GM9.def.lp||cap),c.currentTime,.1);
  if(q==='hi')gm9Rev();if(GM9.rs)GM9.rs.gain.setTargetAtTime(q==='hi'?.3:0,c.currentTime,.1)}
function gm9Sync(){let want=null;try{want=gm9Want()}catch(e){}
  if(want!==(GM9.sty||null)){if(want){const c=actx();if(!c)return;gm9Bus(c);const D=gm9Def(want);GM9.def=D;GM9.step=0;GM9.A=null;GM9.seed=gm9Hash(want+(Date.now()%9973));
      if(D.home&&!GM9.prev&&typeof S!=='undefined'&&S.tab==='house'&&typeof W!=='undefined'&&W.ready&&typeof showZoneTag==='function')showZoneTag('🎵 '+D.n)}else GM9.def=null;GM9.sty=want||''}
  gm9Vol()}
setInterval(gm9Sync,200);setInterval(gm9Tick,25);
function gm9Preview(k){GM9.prev={k,u:Date.now()+9000};GM9.sty='~';gm9Sync();toast('🎧 Nghe thử: '+gm9Def(k).n+' (9 giây)')}
/* nhạc nền nhà cũ (từng nốt qua tone, ăn theo âm lượng hiệu ứng) → chạy bằng bộ máy mới, âm lượng riêng */
bgmToggle=function(on){ls.set('bgm',on);if(SND.bgm){clearTimeout(SND.bgm);clearInterval(SND.bgm);SND.bgm=null}};
if(typeof SND!=='undefined'&&SND.bgm){clearTimeout(SND.bgm);clearInterval(SND.bgm);SND.bgm=null}
/* thắng/thua: nhạc nhỏ lại cho tiếng kèn báo kết quả */
if(typeof arDone==='function')(function(){const _d=arDone;arDone=function(){GM9.duckT=Date.now()+2600;return _d.apply(this,arguments)}})();
/* hiệu ứng nhỏ lại khi đang gọi */
(function(){const _t=tone;tone=function(f,d,type,v,delay){const k=(typeof CL!=='undefined'&&CL.st==='on'&&mx('duckC'))?.6:1;return _t(f,d,type,(v==null?.08:v)*k,delay)}})();

/* ---------- 🎭 đổi giọng vui (4.40): robot, bộ đàm, hang động, sóc chuột (cao), trầm ấm (thấp) ---------- */
const VFX9={none:'🙂 Giọng thật',robot:'🤖 Robot',radio:'📻 Bộ đàm',cave:'🏔️ Hang động',chip:'🐿️ Sóc chuột',deep:'🐻 Trầm ấm'};
function ps9(c,inp,ratio){const out=c.createGain(),f=6,depth=(1-ratio)/(2*f),base=Math.abs(depth)+.006,N=32,mkW=(re,im)=>c.createPeriodicWave(re,im,{disableNormalization:true});
  const z=()=>new Float32Array(N);const sa=z(),sb=z(),cr=z(),zi=z(),zr=z();for(let n=1;n<N;n++){sa[n]=(2/Math.PI)*(n%2?1:-1)/n;sb[n]=-(2/Math.PI)/n}cr[1]=1;
  const t=c.currentTime+.05;[[sa,.5],[sb,-.5]].forEach(([im,wk])=>{const d=c.createDelay(.3),vca=c.createGain(),so=c.createOscillator(),sg=c.createGain(),co=c.createOscillator(),cg=c.createGain();
    d.delayTime.value=base;so.setPeriodicWave(mkW(zr,im));so.frequency.value=f;sg.gain.value=depth;so.connect(sg);sg.connect(d.delayTime);
    vca.gain.value=.5;co.setPeriodicWave(mkW(cr,zi));co.frequency.value=f;cg.gain.value=wk;co.connect(cg);cg.connect(vca.gain);inp.connect(d);d.connect(vca);vca.connect(out);so.start(t);co.start(t)});return out}
function vfx9(c,inp){const k=mx('vfx');try{
  if(k==='robot'){const rg=c.createGain(),o=c.createOscillator(),bp=c.createBiquadFilter();rg.gain.value=0;o.frequency.value=58;o.connect(rg.gain);o.start();bp.type='peaking';bp.frequency.value=1500;bp.gain.value=6;inp.connect(rg);rg.connect(bp);const m=c.createGain();m.gain.value=1.6;bp.connect(m);return m}
  if(k==='radio'){const h=c.createBiquadFilter(),l=c.createBiquadFilter(),ws=c.createWaveShaper(),cv=new Float32Array(256);for(let i=0;i<256;i++){const x=i/128-1;cv[i]=Math.tanh(2.2*x)}ws.curve=cv;h.type='highpass';h.frequency.value=450;l.type='lowpass';l.frequency.value=2800;inp.connect(h);h.connect(ws);ws.connect(l);return l}
  if(k==='cave'){const o=c.createGain(),d=c.createDelay(1),fb=c.createGain(),lp=c.createBiquadFilter();d.delayTime.value=.19;fb.gain.value=.42;lp.type='lowpass';lp.frequency.value=2400;inp.connect(o);inp.connect(d);d.connect(lp);lp.connect(fb);fb.connect(d);lp.connect(o);return o}
  if(k==='chip')return ps9(c,inp,1.5);if(k==='deep')return ps9(c,inp,.78)}catch(e){console.warn('vfx9',e)}return inp}
async function vfx9Try(){let s;try{s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})}catch(e){toast('Cần cho phép micro');return}const c=actx(),src=c.createMediaStreamSource(s),g=c.createGain();g.gain.value=1;src.connect(g);const o=vfx9(c,g);o.connect(c.destination);
  toast('🎧 Nói thử 6 giây (nên đeo tai nghe để không bị hú)');setTimeout(()=>{try{o.disconnect();g.disconnect();src.disconnect()}catch(e){}s.getTracks().forEach(t=>t.stop())},6000)}

/* ---------- 🎙️ micro gửi đi: tăng/giảm, lọc ù, cổng ồn ---------- */
function mx9Need(){return mx('mic')!==100||mx('gate')||mx('hp')||mx('vfx')!=='none'||!!MX9.sleep}
function mx9Wrap(s){try{if(!s||!s.getAudioTracks().length||!mx9Need())return s;const c=actx();if(!c||!c.createMediaStreamDestination)return s;const raw=s.getAudioTracks()[0];
  const src=c.createMediaStreamSource(new MediaStream([raw])),hp=c.createBiquadFilter(),g=c.createGain(),gt=c.createGain(),an=c.createAnalyser(),dst=c.createMediaStreamDestination();
  hp.type='highpass';hp.frequency.value=mx('hp')?90:15;g.gain.value=mx('mic')/100;an.fftSize=512;src.connect(hp);hp.connect(g);const vx=vfx9(c,g);vx.connect(an);vx.connect(gt);gt.connect(dst);
  const out=dst.stream.getAudioTracks()[0];if(!out)return s;const buf=new Float32Array(an.fftSize);let hold=0;
  const iv=setInterval(()=>{if(out.readyState==='ended'){clearInterval(iv);return}if(!mx('gate')&&!MX9.sleep){gt.gain.setTargetAtTime(1,c.currentTime,.02);return}
    an.getFloatTimeDomainData(buf);let e=0;for(let i=0;i<buf.length;i+=2)e+=buf[i]*buf[i];const rms=Math.sqrt(e/(buf.length/2)),thr=[.006,.014,.03][mx('gateL')]||.014,now=performance.now();
    if(rms>thr){hold=now;gt.gain.setTargetAtTime(1,c.currentTime,.008)}else if(now-hold>350)gt.gain.setTargetAtTime(.04,c.currentTime,.06)},30);
  const st=out.stop.bind(out);out.stop=function(){clearInterval(iv);try{st()}catch(e){}try{raw.stop()}catch(e){}try{src.disconnect();gt.disconnect()}catch(e){}if(MX9.proc&&MX9.proc.out===out)MX9.proc=null};
  MX9.proc={raw,out,g,hp,gt};return new MediaStream([out,...s.getVideoTracks()])}catch(e){console.warn('mx9',e);return s}}
function mx9Live(){const P=MX9.proc;if(P){const c=GM9.c||actx();try{P.g.gain.setTargetAtTime(mx('mic')/100,c.currentTime,.03);P.hp.frequency.setTargetAtTime(mx('hp')?90:15,c.currentTime,.03)}catch(e){}return}
  if(typeof CL!=='undefined'&&CL.st==='on'&&mx9Need()&&typeof avLiveSwap==='function')avLiveSwap('audio')}
if(typeof clMedia==='function')(function(){const _m=clMedia;clMedia=async function(){const s=await _m.apply(this,arguments);return mx9Wrap(s)}})();
if(typeof avLiveSwap==='function')avLiveSwap=async function(kind){if(typeof CL==='undefined'||!CL.pc||!CL.loc)return;try{let s=await navigator.mediaDevices.getUserMedia(kind==='audio'?{audio:avAudioC()}:{video:avVideoC()});if(kind==='audio')s=mx9Wrap(s);
  const nt=kind==='audio'?s.getAudioTracks()[0]:s.getVideoTracks()[0];const snd=CL.pc.getSenders().find(x=>x.track&&x.track.kind===nt.kind);if(!snd){nt.stop();return}await snd.replaceTrack(nt);
  (kind==='audio'?CL.loc.getAudioTracks():CL.loc.getVideoTracks()).forEach(t=>{t.stop();CL.loc.removeTrack(t)});CL.loc.addTrack(nt);nt.enabled=kind==='audio'?CL.mic:CL.cam;
  if(kind==='video'){const lv=document.getElementById('clLV');if(lv){lv.srcObject=null;lv.srcObject=CL.loc;lv.play().catch(()=>{})}}avBitrate();toast(kind==='audio'?'🎙️ Đã áp dụng micro mới':'📷 Đã đổi camera')}catch(e){toast('Không đổi được '+(kind==='audio'?'micro':'camera'))}};

/* ---------- 📞 mã hoá Opus: chống rớt tiếng (FEC), tiết kiệm khi im lặng (DTX), bitrate theo chất lượng ---------- */
function mx9Sdp(sdp){try{const m=sdp.match(/a=rtpmap:(\d+) opus\/48000/i);if(!m)return sdp;const pt=m[1],qq=typeof avQual==='function'?avQual():'std',music=qq==='music',ab=((typeof AVQ!=='undefined'&&AVQ[qq])||{ab:32000}).ab;
  return sdp.replace(new RegExp('a=fmtp:'+pt+' ([^\\r\\n]*)'),(x,p)=>{const kv={};p.split(';').forEach(s=>{const i=s.indexOf('='),k=(i<0?s:s.slice(0,i)).trim();if(k)kv[k]=i<0?undefined:s.slice(i+1).trim()});
    kv.useinbandfec=mx('fec')?'1':'0';if(mx('dtx')&&!music)kv.usedtx='1';else delete kv.usedtx;kv.maxaveragebitrate=String(ab);kv.maxplaybackrate='48000';if(music){kv.stereo='1';kv['sprop-stereo']='1'}
    return 'a=fmtp:'+pt+' '+Object.entries(kv).map(([k,v])=>v===undefined?k:k+'='+v).join(';')})}catch(e){return sdp}}
if(typeof avOpus==='function')(function(){const _o=avOpus;avOpus=function(sdp){return mx9Sdp(_o(sdp))}})();
/* ưu tiên tiếng nói + thích ứng mạng */
if(typeof avBitrate==='function')(function(){const _b=avBitrate;avBitrate=async function(pc){pc=pc||(typeof CL!=='undefined'&&CL.pc);await _b(pc);if(!pc||!pc.getSenders)return;
  for(const s of pc.getSenders()){if(!s.track||!s.getParameters)continue;try{const p=s.getParameters();if(!p.encodings||!p.encodings.length)continue;const e=p.encodings[0];
    if(s.track.kind==='audio'){e.priority='high';e.networkPriority='high';if(MX9.af<1&&e.maxBitrate)e.maxBitrate=Math.max(12000,Math.round(e.maxBitrate*MX9.af))}
    else{if(MX9.af<1&&e.maxBitrate)e.maxBitrate=Math.max(80000,Math.round(e.maxBitrate*Math.max(.3,MX9.af)));e.priority='low';try{p.degradationPreference='balanced'}catch(x){}}await s.setParameters(p)}catch(e){}}}})();
/* độ trễ: thấp (nhanh, có thể rè khi mạng kém) / cân bằng / ổn định (đệm thêm, ít đứt tiếng) */
function mx9Jit(pc){const L=mx('lat'),ms=L==='low'?0:L==='stable'?250:null;try{pc.getReceivers().forEach(r=>{if(r.__mx9===L)return;r.__mx9=L;try{if('jitterBufferTarget' in r)r.jitterBufferTarget=ms;else if('playoutDelayHint' in r)r.playoutDelayHint=ms==null?null:ms/1000}catch(e){}})}catch(e){}}
/* đo chất lượng mỗi 2 giây */
async function mx9Poll(){const on=typeof CL!=='undefined'&&CL.st==='on'&&CL.pc;
  try{if(navigator.audioSession){const want=typeof CL!=='undefined'&&CL.st!=='off'?'play-and-record':'auto';if(navigator.audioSession.type!==want)navigator.audioSession.type=want}}catch(e){}
  if(!on){if(MX9.q||MX9.st0){MX9.q=null;MX9.st0=null;MX9.af=1;MX9.good=0}mx9Badge();return}
  const pc=CL.pc;mx9Jit(pc);let r;try{r=await pc.getStats()}catch(e){return}const now=performance.now();let ia=null,oa=null,ri=null,pair=null,iv=null;const cod={};
  r.forEach(x=>{const k=x.kind||x.mediaType;if(x.type==='inbound-rtp'&&k==='audio')ia=x;else if(x.type==='inbound-rtp'&&k==='video')iv=x;else if(x.type==='outbound-rtp'&&k==='audio')oa=x;else if(x.type==='remote-inbound-rtp'&&k==='audio')ri=x;
    else if(x.type==='candidate-pair'&&x.state==='succeeded'&&(x.nominated||x.selected)){if(!pair||(x.bytesReceived||0)>(pair.bytesReceived||0))pair=x}else if(x.type==='codec')cod[x.id]=x});
  const p0=MX9.st0,cur={t:now,rcv:ia?ia.packetsReceived||0:0,lost:ia?ia.packetsLost||0:0,bi:pair?pair.bytesReceived||0:0,bo:pair?pair.bytesSent||0:0};MX9.st0=cur;if(!p0)return;
  const dt=Math.max(.5,(now-p0.t)/1000),dr=cur.rcv-p0.rcv,dl=Math.max(0,cur.lost-p0.lost),loss=dr+dl>0?dl/(dr+dl):0,up=ri&&ri.fractionLost!=null?ri.fractionLost:0;
  const rtt=pair&&pair.currentRoundTripTime!=null?pair.currentRoundTripTime:ri&&ri.roundTripTime!=null?ri.roundTripTime:null,jit=ia&&ia.jitter!=null?ia.jitter:null,cd=cod[(ia&&ia.codecId)||(oa&&oa.codecId)];
  const worst=Math.max(loss,up),gr=worst<.02&&(rtt==null||rtt<.25)&&(jit==null||jit<.03)?3:worst<.07&&(rtt==null||rtt<.5)?2:1;
  MX9.q={loss,up,rtt,jit,gr,kin:(cur.bi-p0.bi)*8/dt/1000,kout:(cur.bo-p0.bo)*8/dt/1000,codec:cd?(cd.mimeType||'').replace(/^audio\//,'')+(cd.clockRate?' · '+cd.clockRate/1000+' kHz':'')+(cd.channels>1?' · stereo':' · mono'):'',
    fec:cd&&/useinbandfec=1/.test(cd.sdpFmtpLine||''),vid:iv?(iv.frameWidth?iv.frameWidth+'×'+iv.frameHeight:'')+(iv.framesPerSecond?' · '+Math.round(iv.framesPerSecond)+' hình/giây':''):'',conceal:ia&&ia.totalSamplesReceived?(ia.concealedSamples||0)/ia.totalSamplesReceived:null};
  if(mx('adapt')){const bad=up>.08||(rtt!=null&&rtt>.6);if(bad){MX9.good=0;const na=Math.max(.35,MX9.af*.7);if(na<MX9.af-.01){MX9.af=na;avBitrate(pc)}}
    else if(up<.02&&(rtt==null||rtt<.35)){if(++MX9.good>=3&&MX9.af<1){MX9.good=0;MX9.af=Math.min(1,MX9.af*1.3);avBitrate(pc)}}}else if(MX9.af!==1){MX9.af=1;avBitrate(pc)}
  mx9Badge();mx9QRender()}
setInterval(mx9Poll,2000);
function mx9Badge(){const el=document.getElementById('cl413');if(!el)return;let b=el.querySelector('.cl-q9');const q=MX9.q;if(!q){if(b)b.remove();return}
  if(!b){b=document.createElement('button');b.className='cl-q9';b.setAttribute('aria-label','Chất lượng cuộc gọi');b.addEventListener('click',e=>{e.stopPropagation();openMx9Q()});const st=el.querySelector('.cl-in')||el;st.appendChild(b)}
  const t=['','📶 Yếu','📶 Khá','📶 Tốt'][q.gr]+(q.rtt!=null?' · '+Math.round(q.rtt*1000)+' ms':'');if(b.textContent!==t)b.textContent=t;b.dataset.g=q.gr}
const pct9=x=>x==null?'—':(x*100).toFixed(x<.1?1:0)+'%';
function mx9QHtml(){const q=MX9.q;if(!q)return '<div class="mu sm">Chưa có số liệu — số liệu hiện sau khi cuộc gọi đã nối được vài giây.</div>';
  const row=(a,b)=>`<tr><td>${a}</td><td><b>${b}</b></td></tr>`;
  return `<div class="mx9-big" data-g="${q.gr}">${['','📶 Mạng yếu','📶 Mạng khá','📶 Mạng tốt'][q.gr]}</div><table class="mx9-t">
    ${row('Mã hoá âm thanh',esc(q.codec||'Opus')+(q.fec?' · chống rớt tiếng':''))}${row('Độ trễ khứ hồi',q.rtt!=null?Math.round(q.rtt*1000)+' ms':'—')}${row('Rung (jitter)',q.jit!=null?Math.round(q.jit*1000)+' ms':'—')}
    ${row('Mất gói nhận về',pct9(q.loss))}${row('Mất gói gửi đi',pct9(q.up))}${q.conceal!=null?row('Tiếng phải vá lại',pct9(q.conceal)):''}
    ${row('Tải xuống',Math.round(q.kin)+' kbps')}${row('Tải lên',Math.round(q.kout)+' kbps')}${q.vid?row('Video nhận',esc(q.vid)):''}
    ${row('Thích ứng mạng',mx('adapt')?(MX9.af<1?'đang giảm còn '+Math.round(MX9.af*100)+'%':'đủ 100%'):'tắt')}</table>
    <div class="mu sm">Mạng yếu: thử chất lượng 🍃 Tiết kiệm, tắt video, hoặc chọn độ trễ 🛡️ Ổn định.</div>`}
function mx9QRender(){const b=document.getElementById('mx9Q');if(b)b.innerHTML=mx9QHtml()}
function openMx9Q(){openSheet('📊 Chất lượng cuộc gọi',`<div id="mx9Q">${mx9QHtml()}</div><button class="btn ghost sm" id="mx9Go">🎚️ Bộ trộn & chất lượng âm thanh</button>`,b=>{b.querySelector('#mx9Go').onclick=()=>openMx9()})}

/* ---------- 🎚️ bảng bộ trộn ---------- */
function openMx9(){const tg=(k,l,dis)=>`<label class="row sm md-tg"><input type="checkbox" data-mxt="${k}" ${mx(k)?'checked':''} ${dis?'disabled':''}><span>${l}</span></label>`,ios=typeof avIOS==='function'&&avIOS();
  const sl=(id,lab,val,min,max,step,fmt)=>`<label class="row sm mx9r"><span>${lab}</span><input type="range" data-mxs="${id}" min="${min}" max="${max}" step="${step}" value="${val}"><b>${fmt(val)}</b></label>`,P=v=>Math.round(v)+'%',P1=v=>Math.round(v*100)+'%';
  const chips=(k,L)=>`<div class="g-chips">${L.map(([v,n])=>`<button class="chip ${String(mx(k))===String(v)?'on':''}" data-mxc="${k}" data-v="${v}">${n}</button>`).join('')}</div>`,call=typeof CL!=='undefined'&&CL.st==='on';
  const aq=typeof av==='function'?av('q'):'std',cq=ls.get('actxq','auto');
  openSheet('🎚️ Bộ trộn & chất lượng âm thanh',`<div class="md-cfg mx9">
    <div class="lbl">🎚️ Âm lượng từng kênh</div>
    ${typeof av==='function'?sl('mvol','🔊 Tổng',av('mvol'),0,150,5,P):''}${sl('gm','🎵 Nhạc nền',mx('gm'),0,100,5,P)}${sl('vSfx','🔔 Hiệu ứng',ls.get('vSfx',1),0,1,.05,P1)}${sl('vIns','🎹 Nhạc cụ',ls.get('vIns',1),0,1,.05,P1)}
    ${typeof av==='function'?sl('boost','🗣️ Giọng người ấy',av('boost'),0,ios?100:200,10,P):''}${sl('mic','🎙️ Micro của tôi',mx('mic'),0,200,10,P)}
    <div class="mu sm">🎙️ Micro của tôi = độ to tiếng của bạn mà người ấy nghe thấy. Trên 100% khi micro nhỏ; dưới 100% khi bị rè, vỡ tiếng.</div>
    <div class="lbl">🎵 Nhạc nền trò chơi</div>${tg('gon','Phát nhạc nền khi chơi trò chơi đôi')}
    ${chips('gsty',[['auto','🪄 Theo loại trò'],...Object.entries(GS9).map(([k,o])=>[k,o.n])])}
    <div class="row" style="gap:6px;flex-wrap:wrap">${Object.entries(GS9).map(([k,o])=>`<button class="btn ghost sm" data-mxp="${k}">▶️ ${o.n.split(' ')[0]}</button>`).join('')}</div>
    <div class="lbl">🎼 Chất lượng nhạc</div>${chips('gq',Object.entries(GQ9).map(([k,o])=>[k,o[0]]))}<div class="mu sm">${GQ9[mx('gq')][1]}</div>
    <div class="mu sm">Nhạc nền trong nhà (theo khu vực) bật/tắt ở 📻 và dùng chung thanh 🎵 Nhạc nền.</div>
    <div class="lbl">🎮 Âm thanh trò chơi</div><div class="sm">Bộ hiệu ứng</div>${chips('pack',[['nat','🪵 Tự nhiên'],['toon','🎈 Hoạt hình'],['bit','👾 8-bit']])}
    <div class="mu sm">Cờ gõ tiếng gỗ, bài lật lá, xúc xắc lăn, đố vui có chuông đúng/sai.</div>${tg('tts','🗣️ Giọng đọc tiếng Việt: “Đến lượt bạn”, “Bạn thắng rồi!”')}${tg('pen','🎲 Bốc thăm hình phạt dễ thương cho người thua')}
    <div class="lbl">🎭 Đổi giọng khi gọi</div>${chips('vfx',Object.entries(VFX9))}<div class="row" style="gap:6px"><button class="btn ghost sm" id="mx9Vt">🎧 Nghe thử giọng</button></div>
    <div class="lbl">📞 Chất lượng cuộc gọi</div>${typeof AVQ!=='undefined'?`<div class="g-chips">${Object.entries(AVQ).map(([k,o])=>`<button class="chip ${aq===k?'on':''}" data-mxq="${k}">${o.n}</button>`).join('')}</div><div class="mu sm">${(AVQ[aq]||AVQ.std).d}</div>`:''}
    ${tg('fec','🛟 Chống rớt tiếng khi mạng chập chờn (Opus FEC)')}${tg('dtx','🤫 Tiết kiệm dữ liệu lúc im lặng (DTX)')}${tg('adapt','📶 Tự thích ứng theo mạng: mạng yếu tự giảm bitrate, mạng tốt tự tăng lại')}
    <div class="sm">⏱️ Độ trễ</div>${chips('lat',[['low','⚡ Thấp'],['bal','⚖️ Cân bằng'],['stable','🛡️ Ổn định']])}<div class="mu sm">Thấp: nói chuyện tức thì, hợp mạng tốt. Ổn định: đệm thêm ¼ giây, ít đứt tiếng khi 4G yếu.</div>
    <div class="lbl">🎙️ Xử lý micro trước khi gửi</div>${tg('hp','〰️ Lọc tiếng ù, tiếng gió, tiếng quạt (cắt dưới 90 Hz)')}${tg('gate','🚪 Cổng ồn: chỉ gửi tiếng khi bạn đang nói')}
    ${mx('gate')?chips('gateL',[[0,'Nhạy'],[1,'Vừa'],[2,'Mạnh (nơi ồn)']]):''}
    ${call?'<div class="mu sm">Đổi các mục micro sẽ áp dụng ngay vào cuộc gọi đang diễn ra.</div>':''}
    <div class="lbl">🤫 Tự động nhường tiếng</div>${tg('duckC','Nhỏ nhạc nền & hiệu ứng khi đang gọi')}${tg('duckV','Nhỏ nhạc nền thêm khi người ấy đang nói')}
    <div class="lbl">⚙️ Bộ xử lý âm thanh của app</div><div class="g-chips">${[['auto','🪄 Tự động'],['low','⚡ Độ trễ thấp (chơi game)'],['smooth','🎧 Mượt, ít rè (máy yếu)']].map(([k,n])=>`<button class="chip ${cq===k?'on':''}" data-mxa="${k}">${n}</button>`).join('')}</div><div class="mu sm">Áp dụng khi mở lại app.</div>
    <div class="row" style="gap:6px;flex-wrap:wrap">${typeof openAV==='function'?'<button class="btn ghost sm" id="mx9Av">🎛️ Loa, micro, EQ</button>':''}${call?'<button class="btn ghost sm" id="mx9Qb">📊 Chất lượng cuộc gọi</button>':''}<button class="btn ghost sm" id="mx9Rs">↺ Mặc định</button></div></div>`,b=>{
    const re=()=>{const sh=document.querySelector('.sheet'),y=sh?sh.scrollTop:0;openMx9();const s=document.querySelector('.sheet');if(s)s.scrollTop=y};
    b.querySelectorAll('[data-mxs]').forEach(x=>{const k=x.dataset.mxs,lab=x.nextElementSibling;x.oninput=()=>{const v=+x.value;
      if(k==='mvol'||k==='boost')avSet(k,v);else if(k==='vSfx'||k==='vIns')ls.set(k,v);else mxSet(k,v);if(k==='mic')mx9Live();if(k==='gm')gm9Vol();
      lab.textContent=k==='vSfx'||k==='vIns'?Math.round(v*100)+'%':v+'%'};
      x.onchange=()=>{if(k==='vSfx'||k==='mvol')try{sfx('tap')}catch(e){}if(k==='gm'&&!GM9.def)gm9Preview(AR&&AR.on&&AR.g?gm9Sty(AR.g):'vui')}});
    b.querySelectorAll('[data-mxt]').forEach(x=>x.onchange=()=>{const k=x.dataset.mxt;mxSet(k,x.checked);if(k==='hp'||k==='gate')mx9Live();if((k==='fec'||k==='dtx')&&typeof CL!=='undefined'&&CL.st==='on')toast('Áp dụng từ cuộc gọi sau');if(k==='adapt'&&typeof CL!=='undefined'&&CL.pc)avBitrate();if(k==='gate')re()});
    b.querySelectorAll('[data-mxc]').forEach(x=>x.onclick=()=>{const k=x.dataset.mxc,v=x.dataset.v;mxSet(k,k==='gateL'?+v:v);if(k==='lat'&&typeof CL!=='undefined'&&CL.pc)mx9Jit(CL.pc);if(k==='gsty'&&v!=='auto')gm9Preview(v);if(k==='vfx'&&typeof CL!=='undefined'&&CL.st==='on'&&typeof avLiveSwap==='function')avLiveSwap('audio');if(k==='pack'&&typeof ar4Snd==='function')setTimeout(()=>ar4Snd('good'),50);re()});
    b.querySelectorAll('[data-mxp]').forEach(x=>x.onclick=()=>gm9Preview(x.dataset.mxp));
    b.querySelectorAll('[data-mxq]').forEach(x=>x.onclick=()=>{avSet('q',x.dataset.mxq);if(typeof avLiveSwap==='function')avLiveSwap('audio');re()});
    b.querySelectorAll('[data-mxa]').forEach(x=>x.onclick=()=>{ls.set('actxq',x.dataset.mxa);toast('Áp dụng khi mở lại app');re()});
    const vt=b.querySelector('#mx9Vt');if(vt)vt.onclick=vfx9Try;const a=b.querySelector('#mx9Av');if(a)a.onclick=()=>openAV();const q=b.querySelector('#mx9Qb');if(q)q.onclick=()=>openMx9Q();
    b.querySelector('#mx9Rs').onclick=()=>{ls.set('mx439',{});ls.set('vSfx',1);ls.set('vIns',1);ls.set('actxq','auto');mx9Live();toast('↺ Đã về mặc định');re()}})}

/* ---------- lối vào ---------- */
/* bảng mở từ màn chơi phải nằm trên màn chơi */
(function(){const _o=openSheet;openSheet=function(){const r=_o.apply(this,arguments);if(document.getElementById('ar419')){const s=document.getElementById('scrim');if(s)s.classList.add('mx9top')}return r}})();
if(typeof arUI==='function')(function(){const _u=arUI;arUI=function(){const r=_u.apply(this,arguments);const hd=document.querySelector('#ar419 .ar-hd');if(hd&&!hd.querySelector('[data-mx9]')){const b=document.createElement('button');b.dataset.mx9='1';b.setAttribute('aria-label','Âm thanh: nhạc nền, hiệu ứng, micro');b.textContent='🎵';
  b.addEventListener('click',e=>{e.stopPropagation();openMx9()});const h=hd.querySelector('[data-ar=help]');h?hd.insertBefore(b,h):hd.appendChild(b)}return r}})();
if(typeof cv9Menu==='function')(function(){const _m=cv9Menu;cv9Menu=function(){const r=_m.apply(this,arguments);const m=document.getElementById('cv9m');if(m&&!m.querySelector('[data-mx9]')){const b=document.createElement('button');b.dataset.mx9='1';b.textContent='🎚️ Bộ trộn & chất lượng';b.addEventListener('click',e=>{e.stopPropagation();m.remove();openMx9()});m.appendChild(b)}return r}})();
if(typeof openAV==='function')(function(){const _a=openAV;openAV=async function(){const r=await _a.apply(this,arguments);const box=document.querySelector('.sheet .av415');if(box&&!box.querySelector('#avMx9')){const b=document.createElement('button');b.className='btn sm';b.id='avMx9';b.textContent='🎚️ Bộ trộn từng kênh · nhạc trò chơi · micro nâng cao';b.onclick=()=>openMx9();box.prepend(b)}return r}})();
(function(){if(typeof searchIndex!=='function')return;const _s=searchIndex;searchIndex=function(){const L=_s();L.push({e:'🎚️',n:'Bộ trộn & chất lượng âm thanh',k:norm44('bo tron am luong nhac nen tro choi hieu ung micro goi dien chat luong am thanh fec do tre am luong nhac game'),f:openMx9});return L}})();
