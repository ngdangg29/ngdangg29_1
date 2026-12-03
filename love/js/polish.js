/* ================= NHÀ 3D 3.1 – ĐỢT F: Âm thanh 3D theo vị trí · Nhạc theo khu vực · Ánh sáng đêm · Tải nhanh hơn ================= */
/* ---------- âm thanh 3D: mọi âm (tone/noise/chirp) có thể phát “tại một điểm” — nhỏ dần theo khoảng cách, lệch trái/phải theo hướng camera ---------- */
const AUD={dest:null};
function audOut(c){return AUD.dest||c.destination}
function tone(f,d=.12,type='sine',v=.08,delay=0){const c=actx();if(!c)return;const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,c.currentTime+delay);g.gain.linearRampToValueAtTime(v,c.currentTime+delay+.01);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+delay+d);o.connect(g);g.connect(audOut(c));o.start(c.currentTime+delay);o.stop(c.currentTime+delay+d+.05)}
function noise(d=.2,f=1000,type='bandpass',v=.03,delay=0){const c=actx();if(!c||!sndOn())return;const n=Math.floor(c.sampleRate*d),buf=c.createBuffer(1,n,c.sampleRate),a=buf.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;
  const s=c.createBufferSource(),fl=c.createBiquadFilter(),g=c.createGain();s.buffer=buf;fl.type=type;fl.frequency.value=f;g.gain.setValueAtTime(v,c.currentTime+delay);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+delay+d);s.connect(fl);fl.connect(g);g.connect(audOut(c));s.start(c.currentTime+delay)}
function chirp(f0,f1,d=.12,v=.02,delay=0){const c=actx();if(!c||!sndOn())return;const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(f0,c.currentTime+delay);o.frequency.exponentialRampToValueAtTime(f1,c.currentTime+delay+d);g.gain.setValueAtTime(v,c.currentTime+delay);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+delay+d);o.connect(g);g.connect(audOut(c));o.start(c.currentTime+delay);o.stop(c.currentTime+delay+d+.05)}
function spatial(x,z,fl){const me=LV.me;if(!me)return null;const dx=x-me.x,dz=z-me.z,d=Math.hypot(dx,dz)+Math.abs((fl||0)-(me.fl||0))*6,R=14;if(d>R)return null;
  const ang=Math.atan2(dx,dz)-(W.yaw+Math.PI),pan=clamp(-Math.sin(ang)*Math.min(1,d/2),-1,1),vol=Math.pow(1-d/R,1.6);return {vol,pan}}
function at3D(x,z,fl,fn){if(!sndOn())return;const c=actx();if(!c)return;const s=spatial(x,z,fl);if(!s||s.vol<.02)return;const g=c.createGain();g.gain.value=s.vol*1.6;let n=g;
  if(c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=s.pan;g.connect(p);p.connect(c.destination)}else g.connect(c.destination);AUD.dest=n;try{fn()}finally{AUD.dest=null}setTimeout(()=>{try{g.disconnect()}catch(e){}},4000)}
/* nguồn âm trong nhà/vườn: đài phun nước, lò sưởi, bể cá, TV, loa, đồng hồ, robot hút bụi… */
const SRC3={fountain:()=>noise(.9,1800,'bandpass',.05),fireplace:()=>{for(let i=0;i<4;i++)noise(.04,3000,'highpass',.06,Math.random()*.6);noise(.8,300,'lowpass',.03)},
  aquarium:()=>{for(let i=0;i<3;i++)chirp(500+Math.random()*400,900+Math.random()*500,.06,.03,i*.15)},tv:()=>{for(let i=0;i<5;i++)tone(200+Math.random()*500,.08,'sawtooth',.012,i*.12)},
  speaker:()=>{const n=[523,659,784,880,1047];for(let i=0;i<4;i++)tone(n[Math.floor(Math.random()*5)],.25,'triangle',.03,i*.22)},wclock:()=>{tone(2200,.02,'square',.03);tone(1800,.02,'square',.03,.5)},
  robot:()=>tone(110,1,'sawtooth',.012),washer:()=>noise(1,250,'lowpass',.04),piano:()=>{},onsen:()=>noise(.9,900,'lowpass',.035),drums:()=>{},arcade:()=>[0,.1,.2].forEach(t=>tone(500+Math.random()*900,.06,'square',.015,t)),
  claw:()=>tone(880,.05,'square',.015),grow:()=>{},crib:()=>tone([1047,1319,1568][Math.floor(Math.random()*3)],.8,'sine',.02)};
function srcTick(){if(!ls.get('amb',true)||!sndOn()||S.tab!=='house'||document.hidden||!LV.me||!W.itemObjs||$('#scrim'))return;let best=[];
  W.itemObjs.forEach(o=>{const c=o.userData.cat,it=o.userData.item;if(!c||!it||!SRC3[c.b])return;if((c.b==='tv'||c.b==='speaker'||c.b==='robot')&&!o.userData.on&&c.b!=='robot')return;const s=spatial(it.x,it.z,it.fl);if(s)best.push([s.vol,it,c.b])});
  if(W.fountain||W.poolWater)best.push([0,{x:(POOL.x0+POOL.x1)/2,z:(POOL.z0+POOL.z1)/2,fl:0},'onsen']);best.sort((a,b)=>b[0]-a[0]);best.slice(0,2).forEach(([v,it,k])=>at3D(it.x,it.z,it.fl,SRC3[k]))}
setInterval(srcTick,1700);
/* người ấy: bước chân & biểu cảm phát ra từ đúng vị trí nhân vật */
let ptStepT=0;W.ticks=W.ticks||[];W.ticks.push(dt=>{const p=LV.pt;if(!p||!ptOn(LV.ptPrev||p)||!W.ptObj)return;const sp=Math.hypot(p.vx||0,p.vz||0);ptStepT+=dt;if(sp>.5&&ptStepT>(sp>4?.28:.42)){ptStepT=0;at3D(W.ptObj.position.x,W.ptObj.position.z,p.fl,()=>tone(130+Math.random()*30,.05,'triangle',.03))}});
(function(){const _b=bubble3D;bubble3D=function(c,txt,ms){_b(c,txt,ms);if(c!==LV.pt||!W.ptObj)return;at3D(W.ptObj.position.x,W.ptObj.position.z,c.fl,()=>{tone(880,.08,'sine',.04);tone(1175,.12,'sine',.035,.08)})}})();

/* ---------- nhạc nền theo khu vực (thay nhạc nền cũ khi bật “Nhạc nền nhẹ”) ---------- */
const ZMUS={
  cozy:{n:'Phòng ấm áp',bpm:72,w:'sine',sc:[0,2,4,7,9],root:60,ch:[[0,4,7],[9,12,16],[5,9,12],[7,11,14]],v:.022},
  bright:{n:'Ngày năng động',bpm:104,w:'triangle',sc:[0,2,4,5,7,9,11],root:64,ch:[[0,4,7],[5,9,12],[7,11,14],[0,4,7]],v:.02},
  jazz:{n:'Góc nhạc jazz',bpm:88,w:'triangle',sc:[0,2,3,5,7,9,10],root:62,ch:[[0,4,7,11],[2,5,9,12],[7,11,14,17],[0,4,7,11]],v:.02},
  water:{n:'Tiếng nước thư giãn',bpm:64,w:'sine',sc:[0,2,4,7,9],root:72,ch:[[0,7,12],[5,12,17],[2,9,14],[7,14,19]],v:.018},
  nature:{n:'Khu vườn',bpm:84,w:'triangle',sc:[0,2,4,7,9],root:67,ch:[[0,4,7],[7,11,14],[9,12,16],[5,9,12]],v:.02},
  town:{n:'Phố nhỏ',bpm:112,w:'square',sc:[0,2,4,5,7,9,11],root:60,ch:[[0,4,7],[9,12,16],[5,9,12],[7,11,14]],v:.012},
  mystery:{n:'Hầm bí ẩn',bpm:66,w:'sine',sc:[0,2,3,5,7,8,10],root:57,ch:[[0,3,7],[8,12,15],[5,8,12],[7,10,14]],v:.022},
  night:{n:'Đêm êm',bpm:60,w:'sine',sc:[0,2,4,7,9],root:57,ch:[[0,4,7],[5,9,12],[9,12,16],[7,11,14]],v:.016}};
const ZROOM={living:'cozy',bed:'cozy',library:'cozy',cinema:'cozy',baby:'cozy',attic:'mystery',hall:'cozy',kitchen:'bright',office:'bright',garage:'bright',gym:'bright',arcade:'bright',pet:'nature',music:'jazz',bath:'water',onsen:'water',balcony:'nature',roof:'nature'};
function zoneMusic(){if(S.tab!=='house'||!LV.me)return W.isNight?'night':'cozy';const me=LV.me;if(typeof inVault==='function'&&inVault())return 'mystery';const r=typeof roomRec==='function'?roomRec(me.x,me.z,me.fl):null;
  if(r)return ZROOM[r.k]||'cozy';if(inHouseXZ(me.x,me.z))return 'cozy';if(me.x>POOL.x0-2&&me.x<POOL.x1+2&&me.z>POOL.z0-2&&me.z<POOL.z1+2)return 'water';if(W.isNight)return 'night';return me.z>22||me.x>14?'town':'nature'}
const mtof=m=>440*Math.pow(2,(m-69)/12);
function bgmToggle(on){ls.set('bgm',on);if(SND.bgm){clearTimeout(SND.bgm);SND.bgm=null}if(!on)return;let step=0,bar=0,zone='',seed=1;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;let phrase=[];
  const mk=z=>{seed=strHashP(z)+bar*7;phrase=[...Array(16)].map((_,i)=>i%4===0||rnd()<.45?Math.floor(rnd()*ZMUS[z].sc.length)+(rnd()<.25?ZMUS[z].sc.length:0):-1)};
  const tick=()=>{const z0=ZMUS[zone]?zone:'cozy',Z=ZMUS[z0],ms=60000/Z.bpm/2;SND.bgm=setTimeout(tick,ms);if(!sndOn()||document.hidden)return;
    if(step%16===0){const nz=zoneMusic();if(nz!==zone){zone=nz;bar=0;mk(zone);if(S.tab==='house'&&W.ready&&ZMUS[zone])showZoneTag('🎵 '+ZMUS[zone].n)}else if(step%64===0)mk(zone);bar++}
    const ZZ=ZMUS[zone]||ZMUS.cozy,ch=ZZ.ch[Math.floor(step/16)%4],p=phrase[step%16];
    if(step%8===0)ch.forEach((n,i)=>tone(mtof(ZZ.root-12+n),ms/1000*7,'sine',ZZ.v*.55,i*.02));if(step%4===0)tone(mtof(ZZ.root-24+ch[0]),ms/1000*3,'triangle',ZZ.v*.8);
    if(p>=0){const sc=ZZ.sc,deg=p%sc.length,oct=Math.floor(p/sc.length);tone(mtof(ZZ.root+sc[deg]+oct*12),ms/1000*1.6,ZZ.w,ZZ.v)}step++};tick()}
function strHashP(t){let h=7;for(const c of String(t))h=(h*31+c.charCodeAt(0))%2147483647;return h||1}
function showZoneTag(t){const w=W.wrap;if(!w)return;let e=w.querySelector('#zmTag');if(!e){e=document.createElement('div');e.id='zmTag';e.className='zm-tag';w.appendChild(e)}e.textContent=t;e.classList.remove('on');void e.offsetWidth;e.classList.add('on')}
if(ls.get('bgm',false))setTimeout(()=>bgmToggle(true),500);

/* ---------- ánh sáng đêm đẹp hơn: đèn vườn, đom đóm, ánh trăng xanh, đèn ấm trong nhà, cửa sổ sáng ---------- */
const NIGHT={built:false};
function glowTex(){if(NIGHT.tex)return NIGHT.tex;const cv=document.createElement('canvas');cv.width=cv.height=64;const x=cv.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,240,200,1)');g.addColorStop(.3,'rgba(255,200,120,.5)');g.addColorStop(1,'rgba(255,180,90,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return NIGHT.tex=new THREE.CanvasTexture(cv)}
function buildNight(){if(NIGHT.built||!W.ready)return;NIGHT.built=true;const g=NIGHT.g=new THREE.Group();W.scene.add(g);const lowQ=ls.get('gfx','auto')==='low';
  NIGHT.halos=[];NIGHT.bulbs=[];[[-3.7,9],[-.8,9],[-3.7,13.5],[-.8,13.5],[9.5,9],[-9,12],[1,19],[8.5,19],[-6,19]].forEach(([x,z])=>{if(x>POOL.x0-.5&&x<POOL.x1+.5&&z>POOL.z0-.5&&z<POOL.z1+.5)return;
    const p=mesh(cyl(.05,.07,2.2,8),'#37474f',x,1.1,z,g);p.userData.nocol=1;mesh(cyl(.16,.12,.12,8),'#263238',x,2.28,z,g);const b=new THREE.Mesh(sph(.12),new THREE.MeshBasicMaterial({color:'#fff3c4'}));b.position.set(x,2.15,z);g.add(b);NIGHT.bulbs.push(b);
    const h=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(),color:'#ffd27a',transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));h.scale.set(2.6,2.6,1);h.position.set(x,2.15,z);g.add(h);NIGHT.halos.push(h);
    const pool=new THREE.Mesh(new THREE.CircleGeometry(1.6,20),new THREE.MeshBasicMaterial({map:glowTex(),color:'#ffcf7a',transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false}));pool.rotation.x=-Math.PI/2;pool.position.set(x,.03,z);g.add(pool);NIGHT.halos.push(pool)});
  W.circles&&[[-3.7,9],[-.8,9],[-3.7,13.5],[-.8,13.5],[9.5,9],[-9,12],[1,19],[8.5,19],[-6,19]].forEach(([x,z])=>{if(!(x>POOL.x0-.5&&x<POOL.x1+.5&&z>POOL.z0-.5&&z<POOL.z1+.5))W.circles.push({x,z,r:.18})});
  const N=lowQ?20:48,pos=new Float32Array(N*3);NIGHT.ff=[];for(let i=0;i<N;i++){const f={x:-12+Math.random()*24,z:7+Math.random()*16,y:.4+Math.random()*1.6,ph:Math.random()*6};NIGHT.ff.push(f)}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));NIGHT.fly=new THREE.Points(geo,new THREE.PointsMaterial({color:'#e8ff7a',size:.13,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false}));g.add(NIGHT.fly);
  NIGHT.lights=[];if(!lowQ)[[-3.5,1.9,0,0],[4.5,1.9,-3,0],[0,F2Y+1.9,0,1]].forEach(([x,y,z,fl])=>{const l=new THREE.PointLight('#ffb870',0,9,2);l.position.set(x,y,z);l.userData.fl=fl;W.scene.add(l);NIGHT.lights.push(l)});
  NIGHT.winM=M('#bfe3ff');
  NIGHT.hemiC=W.hemi.color.clone();NIGHT.sunC=W.sun.color.clone()}
let nightK=0;
function stepNight(dt){if(!W.ready)return;buildNight();const night=(W.isNight||ls.get('forceNight',false))&&!(typeof inVault==='function'&&inVault());nightK+=((night?1:0)-nightK)*Math.min(1,dt*1.5);const k=nightK;
  NIGHT.g.visible=true;NIGHT.halos.forEach((h,i)=>{h.visible=k>.02;h.material.opacity=(h.isSprite?.9:.5)*k*(.92+.08*Math.sin(W.t*3+i))});NIGHT.bulbs.forEach(b=>b.material.color.setRGB(.55+.45*k,.55+.4*k,.5+.25*k));
  NIGHT.fly.visible=k>.05&&!W.inHouse&&W.weather!=='rain';if(NIGHT.fly.visible){const a=NIGHT.fly.geometry.attributes.position.array;NIGHT.ff.forEach((f,i)=>{f.ph+=dt;a[i*3]=f.x+Math.sin(f.ph*.7)*.8;a[i*3+1]=f.y+Math.sin(f.ph*1.3)*.3;a[i*3+2]=f.z+Math.cos(f.ph*.5)*.8});NIGHT.fly.geometry.attributes.position.needsUpdate=true;NIGHT.fly.material.opacity=k*(.55+.35*Math.sin(W.t*4))}
  NIGHT.lights.forEach(l=>l.intensity=k*.9*(l.userData.fl<=(LV.me?LV.me.fl:0)||!W.inHouse?1:0));NIGHT.winM.emissive.setRGB(1,.72,.38).multiplyScalar(k*(W.inHouse?.35:.85));
  W.hemi.color.copy(NIGHT.hemiC).lerp(new THREE.Color('#8fa8ff'),k*.6);W.sun.color.copy(NIGHT.sunC).lerp(new THREE.Color('#9db4ff'),k*.7);if(k>.5)W.hemi.intensity=Math.max(W.hemi.intensity,.42);if(W.moon)W.moon.material&&W.moon.material.color&&W.moon.material.color.set('#fffbe6')}
W.ticks.push(stepNight);

/* ---------- tải nhanh hơn ---------- */
/* 1. Tải trước bộ đồ hoạ 3D lúc rảnh để mở Biệt thự gần như tức thì */
(window.requestIdleCallback||(f=>setTimeout(f,2500)))(()=>{if(!window.THREE&&navigator.onLine!==false&&!(navigator.connection&&navigator.connection.saveData))setTimeout(()=>loadThree().catch(()=>{}),1500)});
/* 2. Biên dịch sẵn shader sau khi dựng thế giới → bớt khựng ở những giây đầu */
let precomp=false;W.ticks.push(()=>{if(precomp||!W.ready||!W.renderer)return;precomp=true;setTimeout(()=>{try{W.renderer.compile(W.scene,W.camera)}catch(e){}},50)});
/* 3. Đo thời gian mở app (hiện trong Cài đặt → Thông tin) */
window.addEventListener('load',()=>{try{const n=performance.getEntriesByType('navigation')[0];if(n)ls.set('loadMs',Math.round(n.loadEventStart))}catch(e){}});
/* ---------- quà 100.000 xu (một lần cho cả nhà) ---------- */
(function(){let seen=0;const iv=setInterval(()=>{if(!S.state||!S.me)return;if(!seen){seen=Date.now();return}if(Date.now()-seen<4000)return;clearInterval(iv);if(S.state.gift100k)return;
  setState({coins:(S.state.coins||0)+100000,gift100k:1},{silent:true});renderTop();setTimeout(()=>{toast('🎁 Nhà mình được tặng 100.000🪙!');sfx('fanfare')},600)},1000)})();
