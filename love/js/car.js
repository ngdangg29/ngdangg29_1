/* ================= 3.4: Ô tô lái được · Gara sơn skin · Mẫu xe mới =================
   - Lái thật: joystick/WASD chỉ hướng, xe tăng tốc - giảm tốc - ôm cua mượt; nút lớn (nhảy) để xuống xe.
   - Gara: 11 mẫu xe (mua bằng Quỹ chung), sơn thân, màu phụ, mâm, decal, đèn gầm, biển số, kiểu còi — xem trước 3D.
   - Người ấy thấy xe và skin của bạn; lại gần xe người ấy để "Đi nhờ xe" (ngồi ghế phụ). */
const CAR_M={
  mini:{n:'Mini cổ điển',e:'🚗',p:0,d:'Nhỏ xinh, dễ lái'},
  sedan:{n:'Sedan gia đình',e:'🚘',p:1500,d:'Êm ái, rộng rãi'},
  sport:{n:'Siêu xe thể thao',e:'🏎️',p:5000,d:'Thấp, có cánh gió, nhanh nhất'},
  suv:{n:'SUV địa hình',e:'🚙',p:4000,d:'Gầm cao, bánh to, giá nóc'},
  pickup:{n:'Bán tải',e:'🛻',p:3500,d:'Thùng sau chở đồ picnic'},
  cabrio:{n:'Mui trần cổ điển',e:'🚖',p:3000,d:'Chắn bùn tròn, đi dạo lãng mạn'},
  van:{n:'Xe van du lịch',e:'🚐',p:4500,d:'Cao, kính trần, đi phượt'},
  ev:{n:'Xe điện tương lai',e:'⚡',p:6000,d:'Dải đèn phát sáng, êm ru'},
  kart:{n:'Go-kart đua',e:'🏁',p:1200,d:'Sát đất, bốc nhất'},
  tuk:{n:'Xe lam 3 bánh',e:'🛺',p:2000,d:'Hoài cổ, vui nhộn'},
  limo:{n:'Limousine cưới',e:'💒',p:8000,d:'Dài, nơ hoa, trái tim'},
};
const CAR_SPD={mini:8,sedan:9,sport:12.5,suv:9,pickup:8.5,cabrio:9.5,van:7.5,ev:11,kart:11.5,tuk:6.5,limo:8};
const CAR_COL=['#e63946','#ff8fa8','#f4a261','#f0c040','#8bd17c','#2a9d8f','#4cc9f0','#3a6ff7','#7b5cff','#2b2b33','#f7f3ee','#c0c6cf','#8a5a3b','#ffd6e7'];
const CAR_WH={den:['⚫ Đen','#2b2b33','#9aa0a6'],chrome:['⚪ Mạ crôm','#2b2b33','#e8edf2'],vang:['🟡 Vàng','#2b2b33','#f0c040'],hong:['🩷 Hồng','#2b2b33','#ff8fa8'],neon:['💠 Neon','#1b1b26','#3cf2ff']};
const CAR_DC={'':'Không',soc:'〰️ Sọc đua',tim:'💗 Trái tim',lua:'🔥 Lửa',sao:'⭐ Ngôi sao',hoa:'🌸 Hoa',so:'🔢 Số đua'};
const CAR_GL={'':'Tắt','#ff4fa3':'💗 Hồng','#3cf2ff':'💠 Xanh','#9d5cff':'💜 Tím','#7dff6b':'💚 Lá','#ffb703':'🧡 Cam'};
const CAR_HN={bip:'📯 Bíp bíp',kem:'🍦 Xe kem',tinh:'💞 Tình ca',vit:'🦆 Vịt'};
function garage(){const g=S.state.garage||{};return {own:Array.isArray(g.own)&&g.own.length?g.own:['mini'],sel:g.sel||{}}}
function carSkin(w){const s=(garage().sel||{})[w]||{};return {m:CAR_M[s.m]?s.m:'mini',c:s.c||(w==='A'?'#4cc9f0':'#ff8fa8'),c2:s.c2||'#f7f3ee',wh:CAR_WH[s.wh]?s.wh:'den',dc:s.dc in CAR_DC?s.dc:'',gl:s.gl in CAR_GL?s.gl:'',pl:(s.pl||'').slice(0,8),hn:CAR_HN[s.hn]?s.hn:'bip',num:s.num||'7'}}
function setSkin(w,patch){setState({garage:{sel:{[w]:{...carSkin(w),...patch}}}},{silent:true})}

/* ---------- dựng xe 3D (đầu xe hướng +z, tài xế ngồi ở gốc toạ độ) ---------- */
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t}
function decalPlane(tex,w,h){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));m.raycast=()=>{};return m}
const PAINT=new Map();function paint(c){let m=PAINT.get(c);if(!m){m=new THREE.MeshPhongMaterial({color:new THREE.Color(c).multiplyScalar(.7),shininess:80,specular:'#ffffff'});PAINT.set(c,m)}return m}
function buildCar(sk){
  const g=new THREE.Group(),b=new THREE.Group();g.add(b);b.position.x=-.36;const m=sk.m,c=sk.c,c2=sk.c2,[,tc,rc]=CAR_WH[sk.wh];
  const glass=new THREE.MeshPhongMaterial({color:'#6f9fc4',transparent:true,opacity:.42,shininess:90,depthWrite:false});
  const D={mini:[1.5,2.5,.32,.5,.42],sedan:[1.6,3.0,.32,.48,.4],sport:[1.65,3.1,.3,.36,.33],suv:[1.7,3.0,.42,.62,.55],pickup:[1.66,3.3,.4,.55,.5],cabrio:[1.55,2.9,.33,.45,.4],
    van:[1.7,3.1,.34,.62,.42],ev:[1.62,3.0,.32,.42,.38],kart:[1.2,1.9,.22,.18,.2],tuk:[1.35,2.4,.3,.45,.4],limo:[1.62,4.6,.32,.46,.4]}[m];
  const [W2,L,wr,bh,by]=D;const hw=W2/2,hl=L/2;
  /* bánh */
  const wheel=(x,z,r=wr)=>{const t=mesh(cyl(r,r,.2,18),tc,x,r,z,b);t.rotation.z=Math.PI/2;const h=mesh(cyl(r*.55,r*.55,.21,12),rc,x,r,z,b);h.rotation.z=Math.PI/2;
    if(sk.wh==='neon')h.material=new THREE.MeshBasicMaterial({color:rc});(b.userData.wheels=b.userData.wheels||[]).push(t,h);return t};
  if(m==='tuk'){wheel(0,hl-.35);wheel(-hw+.05,-hl+.45);wheel(hw-.05,-hl+.45)}
  else{const fx=m==='kart'?hw+.02:hw-.08;[[fx,hl-.55],[-fx,hl-.55],[fx,-hl+.55],[-fx,-hl+.55]].forEach(([x,z])=>wheel(x,z,m==='kart'&&z<0?wr*1.25:wr))}
  /* thân */
  const body=(w,h,l,y,z=0,col=c,r=.18)=>mesh(rbox(w,h,l,Math.min(r,h/2-.01,w/2-.01)),paint(col),0,y,z,b);
  const cab=(w,h,l,y,z,roof=true)=>{const gl=mesh(rbox(w,h,l,.12),glass,0,y,z,b);gl.castShadow=false;
    [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx,sz])=>mesh(rbox(.09,h,.09,.035),paint(sz<0?c:c2),sx*(w/2-.04),y,z+sz*(l/2-.05),b));if(roof)body(w+.08,.12,l+.1,y+h/2+.05,z,c,.05)};
  const lights=(z,y,x=hw*.62)=>{[-x,x].forEach(lx=>{const l=mesh(sph(.09),'#fff4d6',lx,y,z,b);l.userData.glow=true;const r=mesh(sph(.07),'#ff4d5e',lx,y,-z,b);r.scale.z=.5})};
  const bumper=(y)=>{mesh(rbox(W2*.96,.12,.14,.05),c2,0,y,hl+.02,b);mesh(rbox(W2*.96,.12,.14,.05),c2,0,y,-hl-.02,b)};
  const cy=by+bh/2+wr*.2,top=by+bh+wr*.2;
  if(m==='kart'){body(W2*.7,.18,L,by+.12,0);body(W2*.55,.12,.5,by+.32,.25,c2);mesh(rbox(.55,.06,.05,.02),c2,0,by+.4,-hl-.05,b);mesh(cyl(.17,.17,.05,16),'#2b2b33',0,by+.55,.42,b).rotation.x=-1.1;
    mesh(rbox(W2+.3,.05,.3,.02),c2,0,by+.08,hl+.05,b);mesh(rbox(W2+.1,.06,.3,.02),c2,0,.75,-hl+.1,b);[-.3,.3].forEach(x=>mesh(rbox(.05,.4,.05,.02),'#2b2b33',x,.55,-hl+.1,b))}
  else if(m==='tuk'){body(W2,bh,L*.75,cy,-.2);body(.5,.45,.5,cy+.1,hl-.35,c2);mesh(rbox(W2+.06,.08,L*.8,.03),c2,0,1.75,-.2,b);
    [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx,sz])=>mesh(rbox(.06,1.05,.06,.03),'#2b2b33',sx*(W2/2-.04),1.2,-.2+sz*(L*.36),b));lights(hl-.1,cy+.15,.12)}
  else{
        body(W2,bh,L,cy,0);
    if(m==='sport'){body(W2*.9,.12,L*.35,top+.02,hl*.45,c);cab(W2*.86,.42,1.0,top+.25,-.2,false);body(W2*.2,.06,.35,top+.08,-hl+.25,c2);
      mesh(rbox(W2*.95,.05,.3,.02),c2,0,top+.42,-hl+.12,b);[-.5,.5].forEach(x=>mesh(rbox(.05,.36,.05,.02),c2,x,top+.22,-hl+.12,b))}
    else if(m==='cabrio'){mesh(rbox(W2*.86,.3,.08,.04),glass,0,top+.2,.35,b);[-hw,hw].forEach(x=>[hl-.55,-hl+.55].forEach(z=>mesh(sph(.42,16,10),paint(c),x*.92,wr+.12,z,b).scale.set(.5,.7,1.15)));body(W2*.9,.12,.6,top,-hl+.4,c2)}
    else if(m==='pickup'){cab(W2*.92,.72,1.1,top+.36,.15);[-1,1].forEach(s=>mesh(rbox(.08,.32,1.15,.03),paint(c),s*(hw-.04),top+.14,-hl+.65,b));mesh(rbox(W2,.32,.08,.03),paint(c),0,top+.14,-hl+.04,b);
      ['🧺','🌻'].forEach((e,i)=>{const s=emojiSprite(e,.38);s.position.set(i?.35:-.3,top+.35,-hl+.6);b.add(s)})}
    else if(m==='van'){cab(W2*.94,.9,L*.82,top+.45,-.15);body(W2*.98,.12,L*.84,top+.95,-.15,c2)}
    else if(m==='limo'){cab(W2*.9,.72,L*.68,top+.36,-.2);[-.35,.35].forEach(x=>{const r=mesh(tor(.13,.035),'#ffffff',x,top+.8,hl-.95,b);r.rotation.y=Math.PI/2});
      const h=emojiSprite('💝',.45);h.position.set(0,top+.95,-hl+.4);b.add(h);[-1,1].forEach(s=>mesh(rbox(.04,.04,L*.68,.015),'#ffffff',s*hw*.9,top+.76,-.2,b))}
    else if(m==='suv'){cab(W2*.94,.75,L*.62,top+.37,-.2);[-.45,.45].forEach(x=>mesh(rbox(.06,.06,L*.55,.02),'#2b2b33',x,top+.82,-.2,b));mesh(cyl(.32,.32,.2,16),'#2b2b33',0,cy+.1,-hl-.12,b).rotation.x=Math.PI/2}
    else if(m==='ev'){cab(W2*.88,.62,L*.55,top+.31,-.15);const s=mesh(rbox(W2*.9,.05,.04,.015),new THREE.MeshBasicMaterial({color:sk.gl||'#3cf2ff'}),0,cy+.15,hl+.01,b);s.userData.glow=true;
      const s2=mesh(rbox(W2*.9,.05,.04,.015),new THREE.MeshBasicMaterial({color:'#ff4d5e'}),0,cy+.15,-hl-.01,b)}
    else cab(W2*.9,.7,m==='mini'?1.25:L*.5,top+.35,m==='mini'?-.25:-.2);
    if(m!=='ev')lights(hl+.01,cy+.08);bumper(wr+.06);
    /* vô lăng + ghế */
    mesh(cyl(.16,.16,.04,16),'#2b2b33',.36,top+.12,.5,b).rotation.x=-1.0;
    }
  if(m!=='kart'&&m!=='tuk'){mesh(rbox(.55,.5,.12,.05),c2,-.36,top-.05,-.35,b);mesh(rbox(.55,.5,.12,.05),c2,.36,top-.05,-.35,b)}
  /* decal */
  const dTop=m==='kart'?by+.22:top+.005;
  if(sk.dc==='soc'){[-.18,.18].forEach(x=>{if(m!=='kart')mesh(rbox(.14,.02,L*.98,.01),c2,x,dTop,0,b)})}
  else if(sk.dc){const em={tim:'💗',lua:'🔥',sao:'⭐',hoa:'🌸'}[sk.dc];const tex=sk.dc==='so'?canvasTex(128,128,(x,w)=>{x.fillStyle='#fff';x.beginPath();x.arc(64,64,58,0,7);x.fill();x.fillStyle='#2b1a30';x.font='bold 84px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(sk.num||'7',64,70)}):emojiTex(em);
    [-1,1].forEach(s=>{const p=decalPlane(tex,.55,.55);p.position.set(s*(hw+.012),cy,m==='limo'?.6:.1);p.rotation.y=s*Math.PI/2;b.add(p)});
    if(m!=='kart'&&m!=='tuk'){const p=decalPlane(tex,.6,.6);p.rotation.x=-Math.PI/2;p.position.set(0,top+.012,hl-.5);b.add(p)}}
  /* biển số */
  if(sk.pl&&m!=='kart'){const tex=canvasTex(256,80,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.strokeStyle='#2b2b33';x.lineWidth=8;x.strokeRect(4,4,w-8,h-8);x.fillStyle='#2b2b33';x.font='bold 50px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(sk.pl.toUpperCase(),w/2,h/2+3)});
    const p=decalPlane(tex,.5,.16);p.position.set(0,wr+.25,-hl-.05);p.rotation.y=Math.PI;b.add(p);const q=decalPlane(tex,.5,.16);q.position.set(0,wr+.25,hl+.1);b.add(q)}
  /* đèn gầm */
  if(sk.gl){const u=new THREE.Mesh(new THREE.PlaneGeometry(W2+.5,L+.4),new THREE.MeshBasicMaterial({color:sk.gl,transparent:true,opacity:.45,blending:THREE.AdditiveBlending,depthWrite:false}));u.rotation.x=-Math.PI/2;u.position.y=.03;u.raycast=()=>{};b.add(u);b.userData.glowPl=u}
  g.userData.wheels=b.userData.wheels||[];g.userData.glowPl=b.userData.glowPl;g.traverse(o=>{if(o.isMesh)o.raycast=()=>{}});return g}

/* ---------- gắn xe dưới nhân vật (mình + người ấy) ---------- */
function carFor(o,on,w){if(!o)return;const key=on?JSON.stringify(carSkin(w)):'';
  if(o.userData.carKey!==key){if(o.userData.car){o.remove(o.userData.car);o.userData.car=null}o.userData.carKey=key;if(on){const c=buildCar(carSkin(w));o.add(c);o.userData.car=c}}
  const c=o.userData.car;if(c){const sp=w===S.me?Math.abs(W.carV||0):Math.hypot(LV.pt.vx||0,LV.pt.vz||0);c.userData.wheels.forEach((t,i)=>t.rotation.x+=sp*.05);if(c.userData.glowPl)c.userData.glowPl.material.opacity=.32+Math.sin(W.t*4)*.12}}
(function(){const _a=animChar;animChar=function(ch,anim,t,s){if(anim==='car'||anim==='ride'){_a(ch,'sit',t,s);const r=ch.userData.rig;if(r&&r.arms&&anim==='car'){r.arms.forEach(a=>{a.rotation.x=-1.25;a.rotation.z=0})}return}_a(ch,anim,t,s)}})();

/* ---------- vật lý lái ---------- */
W.carV=0;W.carH=0;
function carDrive(vx,vz,dt,mag){const me=LV.me,max=CAR_SPD[carSkin(S.me).m]*(W.run||W.keys.ShiftLeft?1.25:1);
  if(W.carPrev){const real=Math.hypot(me.x-W.carPrev.x,me.z-W.carPrev.z)/Math.max(dt,.001);if(Math.abs(W.carV)>2&&real<Math.abs(W.carV)*.35)W.carV*=.6}W.carPrev={x:me.x,z:me.z};
  if(mag>.08){/* joystick: lên = ga, xuống = phanh/lùi, trái/phải = đánh lái (theo hướng xe, không theo camera) */
    const a=Math.atan2(vx,vz)-W.yaw,jx=Math.sin(a)*mag,jy=Math.cos(a)*mag,thr=-jy,st=jx;
    const tgt=thr>.15?max*thr:thr<-.15?(W.carV>.5?0:-max*.4*-thr):W.carV*.97;W.carV+=(tgt-W.carV)*Math.min(1,dt*(thr<-.15&&W.carV>.5?3.5:1.6));
    const sg=W.carV<-.2?-1:1,rate=(Math.abs(W.carV)<.5?.9:1.9)*Math.min(1,.35+Math.abs(W.carV)/4);W.carH-=st*rate*dt*sg}
  else if(Math.hypot(vx,vz)>.1){/* chạm để đi: lái về điểm đến */const tr=Math.atan2(vx,vz);let d=tr-W.carH;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;
    W.carH+=clamp(d,-2.2*dt,2.2*dt);W.carV+=(max*.7*(Math.abs(d)>1.5?.3:1)-W.carV)*Math.min(1,dt*1.6)}
  else W.carV*=Math.max(0,1-dt*2.2);if(Math.abs(W.carV)<.05)W.carV=0;
  me.ry=W.carH;return [Math.sin(W.carH)*W.carV,Math.cos(W.carH)*W.carV]}
function enterCar(){const me=LV.me;if(!me||!W.ready){toast('Mở Biệt thự 3D để lái xe');return}if(me.act==='car')return;if(me.act)standUp();
  if(me.fl>0||inHouseXZ(me.x,me.z)){me.fl=0;me.x=-2.2;me.z=22;me.ry=Math.PI;toast('🚗 Xe đã đỗ sẵn ngoài sân')}
  me.act='car';me.sitOn=null;me.seatY=null;W.carV=0;W.carOut={x:me.x,z:me.z};W.carH=me.ry;W.carPrev=null;livePublish3D(true);sfx('jump');carHorn(1);
  toast(`${CAR_M[carSkin(S.me).m].e} Lên xe! Joystick để lái · giữ chạy để tăng tốc · nút lớn để xuống`)}
function exitCar(){const me=LV.me;if(!me||me.act!=='car'&&me.act!=='ride')return;me.act='';W.carV=0;me.x+=Math.cos(me.ry)*1.2;me.z-=Math.sin(me.ry)*1.2;livePublish3D(true);sfx('tap')}
(function(){const _j=jump;jump=function(){const me=LV.me;if(me&&(me.act==='car'||me.act==='ride')){exitCar();return}_j()}})();
function carHorn(soft){const h=carSkin(S.me).hn,v=soft?.03:.07;
  if(h==='bip'){tone(440,.12,'square',v);tone(440,.16,'square',v,.18)}else if(h==='kem'){[784,659,698,587,523].forEach((f,i)=>tone(f,.14,'triangle',v,i*.13))}
  else if(h==='tinh'){[523,659,784,1047,784].forEach((f,i)=>tone(f,.18,'sine',v,i*.14))}else{tone(620,.08,'sawtooth',v);tone(520,.1,'sawtooth',v,.1);tone(620,.08,'sawtooth',v,.22)}
  if(!soft){const me=LV.me;me.say={bip:'📯 Bíp bíp!',kem:'🍦 Tính tình tang~',tinh:'💞 Lên xe đi em ơi!',vit:'🦆 Quạc quạc!'}[h];me.sayId=uid();bubble3D(me,me.say,1800);livePublish3D(true)}}
/* đi nhờ xe người ấy */
function rideNear(){const pt=LV.pt,me=LV.me;return pt&&LV.ptPrev&&pt.act==='car'&&me&&me.act!=='car'&&me.act!=='ride'&&(pt.fl||0)===(me.fl||0)&&Math.hypot(pt.x-me.x,pt.z-me.z)<4}
function rideWith(){if(!rideNear())return;const me=LV.me;if(me.act)standUp();me.act='ride';livePublish3D(true);sfx('love');bubble3D(me,'💞 Cho em đi nhờ với!',2500);me.say='💞 Cho đi nhờ với!';me.sayId=uid();livePublish3D(true);onceDay&&onceDay('ride',()=>{addCoins(15);toast('Đi xe cùng nhau 💞 +15🪙')})}

/* ---------- HUD khi lái ---------- */
function carHud(){const w=W.wrap;if(!w)return;let el=w.querySelector('#carHud');const me=LV.me;const st=me&&me.act==='car'?'drive':me&&me.act==='ride'?'ride':rideNear()?'near':'';
  if(!st){if(el)el.hidden=true;return}
  if(!el){el=document.createElement('div');el.id='carHud';el.className='car-hud';w.appendChild(el);el.addEventListener('click',e=>{const b=e.target.closest('[data-car]');if(!b)return;const k=b.dataset.car;
    if(k==='horn')carHorn();if(k==='out')exitCar();if(k==='gar')openGarage();if(k==='swap')openCallCar();if(k==='ride')rideWith();if(k==='town'){gotoZone('town');LV.me.act='car';W.carV=0}})}
  el.hidden=false;const kmh=Math.round(Math.abs(W.carV||0)*7);
  const html=st==='drive'?`<span class="spd"><b>${kmh}</b> km/h</span><button data-car="horn">📯</button><button data-car="swap" aria-label="Đổi xe">🔁</button><button data-car="gar">🎨</button><button data-car="out">⏏️ Xuống</button>`
    :st==='ride'?`<span class="spd">💞 Đang đi nhờ xe ${esc(nm(partner()))}</span><button data-car="out">⏏️ Xuống</button>`
    :`<button data-car="ride" class="go">🚘 Đi nhờ xe ${esc(nm(partner()))}</button>`;
  if(el.dataset.h!==html){el.dataset.h=html;el.innerHTML=html}}
let carT=0,engT=0;
W.ticks=W.ticks||[];W.ticks.push(dt=>{if(!W.ready||!LV.me)return;const me=LV.me;
  carFor(W.meObj,me.act==='car',S.me);carFor(W.ptObj,!!(LV.pt&&LV.ptPrev&&LV.pt.act==='car'),partner());
  if(me.act==='ride'){const pt=LV.pt;if(!pt||pt.act!=='car'||!LV.ptPrev){me.act='';livePublish3D(true);toast('Người ấy đã xuống xe')}else{const r=pt.ry;me.x=pt.x-Math.cos(r)*.72;me.z=pt.z+Math.sin(r)*.72;me.ry=r;me.fl=pt.fl||0;me.y=pt.y||0;
    if(W.meObj){W.meObj.position.set(me.x,me.y,me.z);W.meObj.rotation.y=r;animChar(W.meObj,'ride',W.t)}W.px=me.x;W.pz=me.z;livePublish3D(false)}}
  if(LV.pt&&LV.pt.act==='ride'&&W.ptObj&&me.act==='car'){const r=me.ry;LV.pt.x=me.x-Math.cos(r)*.72;LV.pt.z=me.z+Math.sin(r)*.72;W.ptObj.position.set(LV.pt.x,me.y,LV.pt.z);W.ptObj.rotation.y=r}
  if(me.act==='car'){const sg=W.carV<0?-1:1,fx=me.x+Math.sin(me.ry)*1.4*sg,fz=me.z+Math.cos(me.ry)*1.4*sg,ins=inHouseXZ(me.x,me.z)||inHouseXZ(fx,fz);if(ins&&W.carOut){me.x=W.carOut.x;me.z=W.carOut.z;W.carV=-W.carV*.3;if(W.t-(W.houseT||0)>3){W.houseT=W.t;toast('🏡 Xe không vào nhà được — đỗ ngoài sân nhé')}}else if(!ins)W.carOut={x:me.x,z:me.z}}
  if(me.act==='car'){engT+=dt;const v=Math.abs(W.carV);if(v>.3&&engT>.16&&sndOn()){engT=0;tone(55+v*9,.12,'sawtooth',.008)}}
  carT+=dt;if(carT>.2){carT=0;carHud()}});
/* camera lùi xa khi lái */
(function(){const _c=camAssist;camAssist=function(dt){_c(dt);const me=LV.me;if(me&&(me.act==='car'||me.act==='ride')&&!W.inHouse&&W.cam!=='fp'&&performance.now()-(W.lastDrag||0)>2200){W.dist+=(12-W.dist)*Math.min(1,dt*1.5);W.pitch+=(.5-W.pitch)*Math.min(1,dt*1.5);
  if(me.act==='car'&&Math.abs(W.carV)>1.5){let d=me.ry+Math.PI-W.yaw;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;W.yaw+=d*Math.min(1,dt*1.4)}}}})();
addEventListener('keydown',e=>{if(S.tab!=='house'||/INPUT|TEXTAREA|SELECT/.test(document.activeElement&&document.activeElement.tagName||''))return;
  if(e.code==='KeyC'){const me=LV.me;if(!me)return;if(me.act==='car'||me.act==='ride')exitCar();else if(rideNear())rideWith();else enterCar()}if(e.code==='KeyH'&&LV.me&&LV.me.act==='car')carHorn()});

/* ---------- Gara: chọn mẫu, sơn skin, xem trước 3D ---------- */
let GARP=null;
function garagePreview(cv){try{const r=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});r.setPixelRatio(Math.min(2,devicePixelRatio||1));r.setSize(cv.clientWidth,cv.clientHeight,false);r.outputEncoding=THREE.sRGBEncoding;
  const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(32,cv.clientWidth/cv.clientHeight,.1,50);cam.position.set(4.8,2.7,5.5);cam.lookAt(0,.55,0);
  sc.add(new THREE.HemisphereLight('#ffffff','#b9a48c',.9));const d=new THREE.DirectionalLight('#ffffff',.9);d.position.set(3,6,4);sc.add(d);
  const fl=new THREE.Mesh(new THREE.CircleGeometry(3,40),new THREE.MeshBasicMaterial({color:'#f3e6ee'}));fl.rotation.x=-Math.PI/2;sc.add(fl);
  GARP={r,sc,cam,car:null,key:'',a:0,on:true,w:0};const tick=()=>{if(!GARP||!GARP.on||!cv.isConnected){garageStop();return}const cw=cv.clientWidth,ch=cv.clientHeight;if(cw&&ch&&cw!==GARP.w){GARP.w=cw;r.setSize(cw,ch,false);cam.aspect=cw/ch;cam.updateProjectionMatrix()}GARP.a+=.008;if(GARP.car)GARP.car.rotation.y=GARP.a;r.render(sc,cam);requestAnimationFrame(tick)};tick()}catch(e){GARP=null}}
function garageStop(){if(GARP){GARP.on=false;try{GARP.r.dispose();GARP.r.forceContextLoss()}catch(e){}GARP=null}}
function garageShow(sk){if(!GARP)return;const k=JSON.stringify(sk);if(GARP.key===k)return;GARP.key=k;if(GARP.car)GARP.sc.remove(GARP.car);GARP.car=buildCar(sk);GARP.car.children[0].position.x=0;GARP.car.rotation.y=GARP.a;GARP.sc.add(GARP.car)}
function openGarage(tab){
  const me=S.me;let sk=carSkin(me),pv=sk.m;const own=()=>garage().own;tab=tab||'m';
  const chips=(name,obj,cur)=>Object.entries(obj).map(([k,v])=>`<button class="btn ${k===cur?'':'ghost'} sm" data-${name}="${k}">${esc(Array.isArray(v)?v[0]:v)}</button>`).join('');
  const sw=(name,cur)=>CAR_COL.map(c=>`<button class="csw ${c===cur?'on':''}" data-${name}="${c}" style="background:${c}" aria-label="Màu ${c}"></button>`).join('')+`<input type="color" data-${name}c value="${cur}" aria-label="Chọn màu khác">`;
  const body=()=>tab==='m'?`<div class="car-grid">${Object.entries(CAR_M).map(([k,v])=>{const has=own().includes(k);return `<button class="car-card ${k===pv?'on':''}" data-cm="${k}"><b style="font-size:28px">${v.e}</b><b class="sm">${esc(v.n)}</b><span class="mu sm">${esc(v.d)}</span><span class="pill sm">${k===sk.m?'✅ Đang dùng':has?'Đã có':fmtXu(v.p)+' 🪙'}</span></button>`}).join('')}</div>
      <button class="btn" id="cmAct" style="width:100%;margin-top:8px"></button>`
    :`<div class="lbl">🎨 Màu thân xe</div><div class="row cswr">${sw('c1',sk.c)}</div>
      <div class="lbl">✨ Màu phụ (cột, cản, sọc)</div><div class="row cswr">${sw('c2',sk.c2)}</div>
      <div class="lbl">🛞 Mâm xe</div><div class="row" style="gap:6px;flex-wrap:wrap">${chips('wh',CAR_WH,sk.wh)}</div>
      <div class="lbl">🖼️ Decal</div><div class="row" style="gap:6px;flex-wrap:wrap">${chips('dc',CAR_DC,sk.dc)}</div>
      ${sk.dc==='so'?`<div class="field"><label for="cnum">Số đua</label><input id="cnum" maxlength="2" value="${esc(sk.num)}"></div>`:''}
      <div class="lbl">🌈 Đèn gầm</div><div class="row" style="gap:6px;flex-wrap:wrap">${chips('gl',CAR_GL,sk.gl)}</div>
      <div class="lbl">📯 Kiểu còi</div><div class="row" style="gap:6px;flex-wrap:wrap">${chips('hn',CAR_HN,sk.hn)}</div>
      <div class="field"><label for="cpl">Biển số (tối đa 8 ký tự)</label><input id="cpl" maxlength="8" value="${esc(sk.pl)}" placeholder="VD: 29A-YEU"></div>
      <div class="row" style="gap:6px"><button class="btn ghost sm" id="cRand">🎲 Ngẫu nhiên</button><button class="btn ghost sm" id="cCopy">💞 Sơn giống xe ${esc(nm(partner()))}</button></div>`;
  const html=`<canvas id="garCv" style="width:100%;height:190px;display:block;border-radius:16px;background:linear-gradient(#fff7fb,#fde8ef)"></canvas>
    <div class="row" style="gap:6px;margin:8px 0"><button class="btn ${tab==='m'?'':'ghost'} sm" data-gt="m">🚗 Mẫu xe</button><button class="btn ${tab==='s'?'':'ghost'} sm" data-gt="s">🎨 Sơn & skin</button><span class="sp"></span><button class="btn mint sm" id="garDrive">▶️ Lái ngay</button></div>
    <div id="garBody">${body()}</div>`;
  openSheet('🚗 Gara của đôi ta',html,()=>{const cv=$('#garCv');garageStop();garagePreview(cv);
    const prev=()=>garageShow({...sk,m:pv});
    const save=p=>{sk={...sk,...p};setSkin(me,p);prev()};
    const bind=()=>{const gb=$('#garBody');gb.innerHTML=body();
      gb.querySelectorAll('[data-cm]').forEach(b=>b.onclick=()=>{pv=b.dataset.cm;gb.querySelectorAll('[data-cm]').forEach(x=>x.classList.toggle('on',x===b));prev();act()});
      const act=()=>{const a=$('#cmAct');if(!a)return;const has=own().includes(pv),v=CAR_M[pv];a.textContent=pv===sk.m?`✅ Đang dùng ${v.n}`:has?`Chọn ${v.n}`:`Mua ${v.n} — ${fmtXu(v.p)} 🪙`;a.disabled=pv===sk.m;
        a.onclick=()=>{if(!own().includes(pv)){if(!spend(v.p))return;setState({garage:{own:[...own(),pv]}},{silent:true});sfx('fanfare');toast(`🎉 Đã tậu ${v.n}! Hai bạn dùng chung`);sendNote(`🚗 Mình vừa tậu ${v.e} ${v.n} cho gara nhà mình!`)}save({m:pv});bind()}};act();
      [['c1','c'],['c2','c2']].forEach(([n,f])=>{gb.querySelectorAll(`[data-${n}]`).forEach(b=>b.onclick=()=>{save({[f]:b.dataset[n]});bind()});const ci=gb.querySelector(`[data-${n}c]`);if(ci)ci.onchange=()=>{save({[f]:ci.value});bind()}});
      ['wh','dc','gl','hn'].forEach(n=>gb.querySelectorAll(`[data-${n}]`).forEach(b=>b.onclick=()=>{save({[n]:b.dataset[n]});if(n==='hn')carHorn(1);bind()}));
      const pl=$('#cpl');if(pl)pl.onchange=()=>save({pl:pl.value.trim().slice(0,8)});const nu=$('#cnum');if(nu)nu.onchange=()=>save({num:nu.value.trim().slice(0,2)||'7'});
      const rd=$('#cRand');if(rd)rd.onclick=()=>{const pk=a=>a[Math.floor(Math.random()*a.length)];save({c:pk(CAR_COL),c2:pk(CAR_COL),wh:pk(Object.keys(CAR_WH)),dc:pk(Object.keys(CAR_DC)),gl:pk(Object.keys(CAR_GL))});bind()};
      const cp=$('#cCopy');if(cp)cp.onclick=()=>{const o=carSkin(partner());save({c:o.c,c2:o.c2,wh:o.wh,dc:o.dc,gl:o.gl});toast('💞 Đã sơn xe đôi giống nhau');bind()}};
    document.querySelectorAll('.sheet [data-gt]').forEach(b=>b.onclick=()=>{tab=b.dataset.gt;document.querySelectorAll('.sheet [data-gt]').forEach(x=>x.classList.toggle('ghost',x!==b));bind()});
    $('#garDrive').onclick=()=>{if(pv!==sk.m&&own().includes(pv))save({m:pv});closeSheet();if(S.tab!=='house'){S.tab='house';ls.set('tab','house');render();setTimeout(enterCar,1500)}else setTimeout(enterCar,80)};
    bind();prev()})}
(function(){const _c=closeSheet;closeSheet=function(){garageStop();return _c.apply(this,arguments)}})();
/* menu ⋯ và tương tác với xe đỗ */
(function(){const _h=hud;hud=function(k,e){_h(k,e);if(k!=='more')return;const g=document.querySelector('.sheet .ixg');if(!g)return;
  [['🎨','Gara & sơn xe',()=>openGarage()],['🚗',LV.me&&LV.me.act==='car'?'Xuống xe':'Lái ô tô',()=>LV.me&&LV.me.act==='car'?exitCar():enterCar()]].forEach(([em,n,fn])=>{const bt=document.createElement('button');bt.className='btn ghost';bt.innerHTML=`<b style="font-size:26px">${em}</b>${n}`;bt.onclick=()=>{closeSheet();setTimeout(fn,60)};g.prepend(bt)})}})();
/* ---------- 3.7: gọi xe tới ngay chỗ đang đứng, chọn loại xe ---------- */
function carSpot(){const me=LV.me;let x=me.x,z=me.z;if(!(me.fl>0||inHouseXZ(x,z)))return null;
  const R=[HOUSE,ANNEX].filter(r=>x>r.x0-.01&&x<r.x1+.01&&z>r.z0-.01&&z<r.z1+.01);let best=null;
  (R.length?R:[HOUSE]).forEach(r=>[[r.x0-2.2,z,Math.PI,6],[r.x1+2.2,z,0,6],[x,r.z0-2.2,-Math.PI/2,10],[x,r.z1+2.4,Math.PI/2,0]].forEach(([px,pz,ry,pen])=>{if(inHouseXZ(px,pz))return;const d=Math.hypot(px-x,pz-z)+pen;if(!best||d<best.d)best={x:px,z:pz,d,ry}}));
  return best||{x:-2.2,z:22}}
function summonCar(m){const me=LV.me;if(!me||!W.ready){toast('Mở Biệt thự 3D để gọi xe');return}if(m&&m!==carSkin(S.me).m)setSkin(S.me,{m});
  const v=CAR_M[carSkin(S.me).m];if(me.act==='car'){W.meObj&&(W.meObj.userData.carKey='');bubble3D(me,`${v.e} Đổi sang ${v.n}!`,1800);sfx('coin');return}
  if(me.act)standUp();const sp=carSpot();if(sp){me.fl=0;me.x=sp.x;me.z=sp.z;me.y=0;me.ry=sp.ry!=null?sp.ry:0}
  enterCar();if(sp){W.yaw=me.ry+Math.PI;W.dist=11;W.pitch=.55;W.lastDrag=performance.now()-1500}bubble3D(me,`💨 ${v.e} Xe tới rồi!`,2000);if(sp)toast(`${v.e} ${v.n} đã đỗ ngay ngoài cửa — lên xe luôn`)}
function openCallCar(){const own=garage().own,cur=carSkin(S.me).m,me=LV.me,inCar=me&&me.act==='car';
  openSheet(inCar?'🔁 Đổi xe':'🚗 Gọi xe tới đây',`<p class="mu sm" style="margin:0">${inCar?'Chọn xe muốn đổi — đổi ngay tại chỗ.':'Xe chạy tới ngay chỗ bạn đứng (đang trong nhà thì đỗ ngay ngoài cửa gần nhất).'}</p>
    <div class="car-grid">${Object.entries(CAR_M).map(([k,v])=>{const has=own.includes(k);return `<button class="car-card ${k===cur?'on':''}" data-cc="${k}"><b style="font-size:28px">${v.e}</b><b class="sm">${esc(v.n)}</b><span class="pill sm">${has?(k===cur?'✅ Xe của bạn':'Gọi xe này'):'🔒 '+fmtXu(v.p)+' 🪙'}</span></button>`}).join('')}</div>
    <button class="btn ghost" id="ccGar" style="width:100%">🎨 Gara & sơn xe</button>`,()=>{
    document.querySelectorAll('.sheet [data-cc]').forEach(b=>b.onclick=()=>{const k=b.dataset.cc;if(!garage().own.includes(k)){closeSheet();setTimeout(()=>openGarage(),60);toast('Mua mẫu này trong Gara trước nhé');return}closeSheet();setTimeout(()=>summonCar(k),60)});
    $('#ccGar').onclick=()=>{closeSheet();setTimeout(()=>openGarage(),60)}})}
/* nút 🚗 luôn có trên HUD 3D */
(function(){const _h=hud;hud=function(k,e){if(k==='car')return openCallCar();_h(k,e)}})();
W.ticks.push(()=>{const w=W.wrap;if(!w||w.querySelector('[data-h=car]'))return;const tr=w.querySelector('.hud-tr');if(!tr)return;const b=document.createElement('button');b.className='hb';b.dataset.h='car';b.setAttribute('aria-label','Gọi xe');b.textContent='🚗';
  b.addEventListener('click',e=>{e.stopPropagation();haptic&&haptic(8);openCallCar()});tr.insertBefore(b,tr.querySelector('[data-h=more]'))});
