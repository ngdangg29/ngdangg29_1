/* ================= 4.10: Xe cộ & tốc độ =================
   - 🛵 Xe máy tay ga (Gara): 2 bánh, nghiêng khi vào cua, người ấy ngồi SAU lưng khi đi nhờ.
   - 🔊 Tiếng động cơ liên tục theo vòng tua, mỗi mẫu xe một giọng (xe điện rít êm), bật/tắt được.
   - 🌀 Drift tính điểm: phanh tay/ôm cua gắt ở tốc độ cao → điểm ×combo (tối đa ×5), va chạm là mất; quy ra xu (giới hạn/ngày), lưu kỷ lục.
   - 🏁 Đua thành phố theo mùa: vòng qua các cổng, vượt đèn đỏ bị +3 giây, bảng xếp hạng theo quý (mùa Xuân/Hạ/Thu/Đông).
   - 🚁 Trực thăng ngắm cảnh: bay một vòng quanh thế giới, camera điện ảnh.
   - 🛹 Ván trượt / 🛼 Giày patin: đi bộ nhanh hơn, lướt êm; người ấy cũng thấy.
   - 🎵 DJ ghế phụ: người ngồi cạnh chọn đài nhạc (đồng bộ 2 máy) và bấm còi giúp tài xế. */
const RD={eng:null,dr:{s:0,c:1,dur:0,off:0,v:0,h0:null,mx:1},rc:null,heli:null,dj:{next:0,bar:0,st:''},hornT:0,lastHn:0,hud:0};
const RDO=Object.assign({eng:true,drift:true,sk:''},ls.get('rd410',{}));
function rdO(p){Object.assign(RDO,p);ls.set('rd410',RDO)}
function rdMe410(w=S.me){return (S.state.rd410||{})[w]||{}}
function rdSet410(p){setState({rd410:{[S.me]:p}},{silent:true})}
function dkey410(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function rdHud410(id,html){const w=W.wrap;if(!w)return null;let el=w.querySelector('#'+id);if(html==null){if(el)el.remove();return null}
  if(!el){el=document.createElement('div');el.id=id;el.className='hw48 rd410h';w.appendChild(el)}if(el.dataset.h!==html){el.dataset.h=html;el.innerHTML=html}return el}

/* ---------- 🛵 xe máy ---------- */
CAR_M.moto={n:'Xe máy tay ga',e:'🛵',p:1800,d:'2 bánh, nghiêng cua, chở người ấy ngồi sau'};
CAR_SPD.moto=10.5;
function isMoto410(w){try{return carSkin(w).m==='moto'}catch(e){return false}}
(function(){const _b=buildCar;buildCar=function(sk){if(!sk||sk.m!=='moto')return _b.apply(this,arguments);
  const g=new THREE.Group(),b=new THREE.Group();g.add(b);const wh=CAR_WH[sk.wh]||CAR_WH.den,tc=wh[1],rc=wh[2],WL=[];
  const wheel=z=>{const t=mesh(cyl(.3,.3,.13,18),tc,0,.3,z,b);t.rotation.z=Math.PI/2;const h=mesh(cyl(.15,.15,.14,12),rc,0,.3,z,b);h.rotation.z=Math.PI/2;
    if(sk.wh==='neon')h.material=new THREE.MeshBasicMaterial({color:rc});WL.push(t,h)};
  wheel(.68);wheel(-.62);
  mesh(rbox(.46,.34,.95,.14),paint(sk.c),0,.6,-.25,b);                     /* thân sau */
  mesh(rbox(.36,.1,.8,.05),'#2b2b33',0,.82,-.25,b);                         /* yên dài 2 người */
  mesh(rbox(.34,.05,.5,.02),paint(sk.c2),0,.4,.2,b);                        /* sàn để chân */
  mesh(rbox(.44,.7,.14,.06),paint(sk.c),0,.78,.5,b).rotation.x=-.25;        /* yếm trước */
  mesh(rbox(.3,.3,.3,.1),paint(sk.c),0,.62,.72,b);                          /* chắn bùn trước */
  const st=mesh(cyl(.035,.035,.62,8),'#9aa0a6',0,.98,.6,b);st.rotation.x=-.3;/* cổ lái */
  mesh(rbox(.72,.05,.05,.02),'#2b2b33',0,1.25,.52,b);                       /* ghi đông */
  [-.36,.36].forEach(x=>mesh(cyl(.035,.035,.12,8),'#2b2b33',x,1.25,.52,b).rotation.z=Math.PI/2);
  const hl=mesh(sph(.09),'#fff4d6',0,1.08,.62,b);hl.userData.glow=true;
  mesh(sph(.06),'#ff4d5e',0,.66,-.74,b).scale.z=.5;
  mesh(rbox(.3,.22,.28,.06),paint(sk.c2),0,.98,-.62,b);                    /* thùng sau */
  if(sk.dc&&sk.dc!=='soc'){const em={tim:'💗',lua:'🔥',sao:'⭐',hoa:'🌸',so:'⭐'}[sk.dc]||'💗';[-1,1].forEach(s=>{const p=emojiSprite(em,.3);p.position.set(s*.25,.62,-.3);b.add(p)})}
  if(sk.gl){const u=new THREE.Mesh(new THREE.PlaneGeometry(.9,1.9),new THREE.MeshBasicMaterial({color:sk.gl,transparent:true,opacity:.45,blending:THREE.AdditiveBlending,depthWrite:false}));u.rotation.x=-Math.PI/2;u.position.y=.03;u.raycast=()=>{};b.add(u);g.userData.glowPl=u}
  g.userData.wheels=WL;g.userData.moto=1;g.traverse(o=>{if(o.isMesh)o.raycast=()=>{}});return g}})();
/* người đi nhờ ngồi sau lưng (thay vì ghế bên) + xe nghiêng khi cua */
function motoTick410(dt){const me=LV.me,pt=LV.pt;if(!me)return;
  if(me.act==='ride'&&pt&&pt.act==='car'&&LV.ptPrev&&isMoto410(partner())){const r=pt.ry;me.x=pt.x-Math.sin(r)*.62;me.z=pt.z-Math.cos(r)*.62;me.ry=r;
    if(W.meObj){W.meObj.position.set(me.x,(me.y||0)+.12,me.z);W.meObj.rotation.y=r}W.px=me.x;W.pz=me.z}
  if(me.act==='car'&&isMoto410(S.me)){if(pt&&pt.act==='ride'&&W.ptObj){const r=me.ry;pt.x=me.x-Math.sin(r)*.62;pt.z=me.z-Math.cos(r)*.62;W.ptObj.position.set(pt.x,(me.y||0)+.12,pt.z);W.ptObj.rotation.y=r}
    const c=W.meObj&&W.meObj.userData.car;if(c&&c.children[0]){const av=Math.abs(W.carV||0),lean=-(typeof DRV!=='undefined'?DRV.st:0)*Math.min(1,av/6)*.32;c.children[0].rotation.z+=(lean-c.children[0].rotation.z)*Math.min(1,dt*7);W.meObj.position.y=(me.y||0)+.12}}
  if(pt&&pt.act==='car'&&LV.ptPrev&&W.ptObj&&isMoto410(partner()))W.ptObj.position.y=(pt.y||0)+.12}

/* ---------- 🔊 tiếng động cơ ---------- */
const ENG410={def:[48,'sawtooth',.03],mini:[55,'sawtooth',.028],sedan:[46,'sawtooth',.026],sport:[40,'sawtooth',.034],suv:[38,'sawtooth',.032],pickup:[40,'sawtooth',.032],cabrio:[50,'sawtooth',.028],
  van:[42,'sawtooth',.028],ev:[180,'sine',.02],kart:[85,'square',.022],tuk:[62,'square',.026],limo:[36,'sawtooth',.026],moto:[78,'square',.024]};
function engStop410(){const E=RD.eng;RD.eng=null;if(!E)return;try{E.g.gain.setTargetAtTime(0,E.c.currentTime,.06);setTimeout(()=>{try{E.o1.stop();E.o2.stop()}catch(e){}},500)}catch(e){}}
function eng410(dt){const me=LV.me,on=RDO.eng&&me&&me.act==='car'&&sndOn()&&!document.hidden&&S.tab==='house';if(!on){if(RD.eng)engStop410();return}
  const m=carSkin(S.me).m;let E=RD.eng;
  if(!E||E.m!==m){if(E)engStop410();const c=actx();if(!c)return;try{const P=ENG410[m]||ENG410.def,o1=c.createOscillator(),o2=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain();
    o1.type=P[1];o2.type=P[1]==='sine'?'triangle':'square';o1.frequency.value=P[0];o2.frequency.value=P[0]*1.5;f.type='lowpass';f.frequency.value=500;f.Q.value=2;g.gain.value=0;
    o1.connect(f);o2.connect(f);f.connect(g);g.connect(c.destination);o1.start();o2.start();E=RD.eng={c,o1,o2,f,g,m,P}}catch(e){return}}
  const v=Math.abs(W.carV||0),mx=CAR_SPD[m]||9,r=Math.min(1.25,v/mx),gas=Math.max((typeof DRV!=='undefined'&&DRV.in.gas)||0,W.keys&&(W.keys.KeyW||W.keys.ArrowUp)?1:0);
  const rpm=m==='ev'?r:.22+((r*3.6)%1)*.55+r*.25,now=E.c.currentTime;
  E.o1.frequency.setTargetAtTime(E.P[0]*(1+rpm*2.2),now,.06);E.o2.frequency.setTargetAtTime(E.P[0]*(1+rpm*2.2)*1.5*(1+Math.sin(W.t*31)*.004),now,.06);
  E.f.frequency.setTargetAtTime(260+rpm*1700+gas*400,now,.08);E.g.gain.setTargetAtTime(E.P[2]*(.45+.35*gas+.3*r),now,.1)}
/* tắt tiếng "tạch tạch" cũ của car.js khi đã có động cơ liên tục */
(function(){const _t=tone;tone=function(f,d,type,v){if(RD.eng&&type==='sawtooth'&&v===.008)return;return _t.apply(this,arguments)}})();

/* ---------- 🌀 drift ---------- */
function drift410(dt){const me=LV.me,D=RD.dr,inCar=me&&me.act==='car'&&RDO.drift&&!(RD.rc&&RD.rc.cd>0);
  if(!inCar){if(D.s>0)driftEnd410(false);D.h0=null;rdHud410('dr410',null);return}
  const h=W.carH;if(D.h0==null){D.h0=h;D.v=Math.abs(W.carV||0);return}let dh=h-D.h0;while(dh>Math.PI)dh-=2*Math.PI;while(dh<-Math.PI)dh+=2*Math.PI;D.h0=h;
  const rate=Math.abs(dh)/Math.max(dt,.001),av=Math.abs(W.carV||0),hb=(typeof DRV!=='undefined'&&DRV.in.hb)||(W.keys&&W.keys.Space),st=typeof DRV!=='undefined'?Math.abs(DRV.st):0;
  if(D.s>0&&D.v>5&&av<D.v*.7){driftEnd410(true);D.v=av;return}D.v=av;
  const on=av>4.5&&rate>.7&&(hb||st>.7);
  if(on){D.off=0;D.dur+=dt;D.c=Math.min(5,1+Math.floor(D.dur/1.2));D.mx=Math.max(D.mx,D.c);D.s+=av*rate*dt*6*D.c;
    if(Math.random()<dt*14&&typeof puff==='function'){const bx=me.x-Math.sin(h)*1.2,bz=me.z-Math.cos(h)*1.2;puff(bx,.15,bz,'💨',1,.5)}}
  else if(D.s>0){D.off+=dt;if(D.off>.8)driftEnd410(false)}
  rdHud410('dr410',D.s>0?`<b>🌀 DRIFT ${Math.round(D.s)}</b> <span class="x">×${D.c}</span>`:null)}
function driftEnd410(crash){const D=RD.dr,pts=Math.round(D.s),mx=D.mx;D.s=0;D.c=1;D.dur=0;D.off=0;D.mx=1;rdHud410('dr410',null);if(pts<1)return;
  if(crash){toast(`💥 Va chạm — mất ${pts} điểm drift`);sfx&&sfx('hit');return}
  if(pts<40)return;const dk=dkey410(),day=ls.get('dr410d',{});if(day.d!==dk){day.d=dk;day.c=0}
  const coin=Math.min(25,Math.floor(pts/60),Math.max(0,150-day.c));day.c+=coin;ls.set('dr410d',day);if(coin>0)addCoins(coin);
  const best=rdMe410().dr||0,nb=pts>best;if(nb)rdSet410({dr:pts});
  toast(`🌀 Drift ${pts} điểm (combo ×${mx})${coin?` +${coin}🪙`:day.c>=150?' · đã đủ xu drift hôm nay':''}${nb?' · 🏆 Kỷ lục mới!':''}`);sfx('coin');
  if(nb&&LV.me)bubble3D(LV.me,`🌀 ${pts}!`,1800)}

/* ---------- 🏁 đua thành phố theo mùa ---------- */
const RC410={pts:[[3,64],[3,80],[3,108],[-30,108],[-59,104],[-59,84],[-30,80],[-2,72]],start:[3,58],x:[{x:0,z:80},{x:0,z:108}]};
const SEAS410=[['🌸','Mùa Xuân','#ff8fb8'],['☀️','Mùa Hạ','#ffb703'],['🍁','Mùa Thu','#e76f51'],['❄️','Mùa Đông','#7fd3ff']];
function qKey410(d=new Date()){return d.getFullYear()+'-Q'+(Math.floor(d.getMonth()/3)+1)}
function seas410(){return SEAS410[Math.floor(new Date().getMonth()/3)]}
function rcBoard410(){return (S.state.rc410||{})[qKey410()]||{}}
function rcRings410(){const R=RD.rc;if(!R)return;const col=seas410()[2];R.rings=R.rings||[];
  RC410.pts.forEach((p,i)=>{let g=R.rings[i];if(!g){g=new THREE.Group();const n=RC410.pts[(i+1)%RC410.pts.length],a=Math.atan2(n[0]-p[0],n[1]-p[1]);
      const t=new THREE.Mesh(new THREE.TorusGeometry(3.2,.2,8,32),new THREE.MeshBasicMaterial({color:i===RC410.pts.length-1?'#ffffff':col,transparent:true,opacity:.85}));g.add(t);
      const s=emojiSprite(i===RC410.pts.length-1?'🏁':seas410()[0],.9);s.position.y=3.9;g.add(s);g.position.set(p[0],2.6,p[1]);g.rotation.y=a;g.traverse(o=>{if(o.isMesh)o.raycast=()=>{}});W.scene.add(g);R.rings[i]=g}
    g.visible=i===R.i||i===R.i+1;g.children[0].material.opacity=i===R.i?.9:.35})}
function rcClear410(){const R=RD.rc;if(R&&R.rings)R.rings.forEach(g=>{if(g){W.scene.remove(g);g.traverse(o=>{if(o.geometry&&o.geometry.type==='TorusGeometry')o.geometry.dispose()})}});RD.rc=null;rdHud410('rc410',null)}
function rcStart410(){const me=LV.me;if(!me||!W.ready){toast('Mở Biệt thự 3D để đua');return}if(RD.heli)heliEnd410();if(RD.rc)rcClear410();
  if(me.act!=='car'){if(me.act==='ride'){toast('Đang đi nhờ xe — tự lái mới đua được nhé');return}enterCar();if(me.act!=='car')return}
  me.fl=0;me.x=RC410.start[0];me.z=RC410.start[1];W.carH=0;me.ry=0;W.carV=0;W.carPrev=null;W.carOut={x:me.x,z:me.z};W.yaw=Math.PI;livePublish3D(true);
  RD.rc={i:0,cd:3.2,t0:0,pen:0,inX:{},beep:4};rcRings410();hint410&&hint410('rc','🏁 Lái qua các cổng theo thứ tự · vượt đèn đỏ ở ngã tư bị +3 giây · ⏏️ Xuống xe là bỏ cuộc')}
function rc410(dt){const R=RD.rc;if(!R)return;const me=LV.me;if(!me||me.act!=='car'){toast('🏁 Đã bỏ cuộc đua');rcClear410();return}
  if(R.cd>0){R.cd-=dt;W.carV=0;me.x=RC410.start[0];me.z=RC410.start[1];W.carH=0;me.ry=0;const n=Math.ceil(R.cd);if(n!==R.beep&&n>=0){R.beep=n;tone(n>0?520:880,.18,'square',.05)}
    if(R.cd<=0){R.t0=performance.now();toast('🏁 XUẤT PHÁT!')}rdHud410('rc410',`<b class="big">${n>0?n:'GO!'}</b>`);return}
  const t=(performance.now()-R.t0)/1000;
  RC410.x.forEach((X,k)=>{const inn=Math.abs(me.x-X.x)<9&&Math.abs(me.z-X.z)<4.5;if(inn&&!R.inX[k]){const ax=Math.abs(Math.sin(W.carH))>Math.abs(Math.cos(W.carH))?'x':'z';
      if(typeof tlState==='function'&&tlState(ax)==='r'){R.pen+=3;toast('🚦 Vượt đèn đỏ +3 giây!');sfx('hit');haptic&&haptic(30)}}R.inX[k]=inn});
  const p=RC410.pts[R.i];if(Math.hypot(me.x-p[0],me.z-p[1])<4.6){R.i++;sfx('coin');if(R.i>=RC410.pts.length){rcFinish410(t+R.pen);return}rcRings410()}
  if(R.rings&&R.rings[R.i])R.rings[R.i].children[0].rotation.z+=dt*1.2;
  const b=rcBoard410()[S.me];rdHud410('rc410',`<b>🏁 ${t.toFixed(1)}s</b>${R.pen?` <span class="x">+${R.pen}s</span>`:''} · cổng ${R.i+1}/${RC410.pts.length}${b?` · 🏆 ${b.t.toFixed(1)}s`:''} <button data-rc="x" aria-label="Bỏ cuộc">✕</button>`);
  const el=W.wrap&&W.wrap.querySelector('#rc410');if(el&&!el._b){el._b=1;el.addEventListener('click',e=>{if(e.target.closest('[data-rc]')){toast('🏁 Đã bỏ cuộc đua');rcClear410()}})}}
function rcFinish410(t){const qk=qKey410(),old=rcBoard410()[S.me],nb=!old||t<old.t;rcClear410();t=Math.round(t*10)/10;
  if(nb)setState({rc410:{[qk]:{[S.me]:{t,d:dkey410()}}}},{silent:true});
  let coin=0;onceDay('rc410',()=>{coin+=30});if(nb)coin+=old?50:20;if(coin)addCoins(coin);
  const pb=rcBoard410()[partner()];sfx('fanfare');
  toast(`🏁 Về đích ${t.toFixed(1)}s${nb?' · 🏆 Kỷ lục '+seas410()[1]+'!':''}${coin?` +${coin}🪙`:''}${pb?(t<pb.t?` · nhanh hơn ${esc(nm(partner()))} ${(pb.t-t).toFixed(1)}s 😎`:` · ${esc(nm(partner()))} vẫn nhanh hơn ${(t-pb.t).toFixed(1)}s`):''}`);
  if(LV.me)bubble3D(LV.me,`🏁 ${t.toFixed(1)}s`,2500)}

/* ---------- 🚁 trực thăng ngắm cảnh ---------- */
const HELI410=[[0,26,14],[34,30,-16],[58,34,40],[30,40,96],[0,44,130],[-44,36,112],[-62,30,60],[-40,28,-10],[-10,24,-36],[0,26,14]];
function heliStart410(){const me=LV.me;if(!me||!W.ready){toast('Mở Biệt thự 3D để bay');return}if(me.act==='car'||me.act==='ride'){toast('Xuống xe trước khi lên trực thăng nhé');return}if(RD.rc)rcClear410();
  const free=!ls.get('heli410',null)||ls.get('heli410')!==dkey410();if(!free&&!spend(40))return;ls.set('heli410',dkey410());
  if(typeof C46!=='undefined'&&C46.fly&&typeof flyOn46==='function')flyOn46(false);
  const curve=new THREE.CatmullRomCurve3(HELI410.map(p=>new THREE.Vector3(p[0],p[1],p[2])),true,'centripetal');
  const g=new THREE.Group();mesh(rbox(1.3,1.1,2.4,.5),'#e63946',0,0,0,g);const gl=mesh(sph(.55,14,10),new THREE.MeshPhongMaterial({color:'#9fd3ff',transparent:true,opacity:.6}),0,.12,.95,g);gl.scale.set(1.05,.85,.8);
  mesh(rbox(.25,.25,2.2,.1),'#e63946',0,.2,-2.1,g);mesh(rbox(.08,.7,.4,.03),'#2b2b33',0,.5,-3.1,g);[-.55,.55].forEach(x=>mesh(rbox(.08,.08,2.2,.03),'#2b2b33',x,-.75,0,g));
  const rot=new THREE.Group();rot.position.y=.75;[0,1].forEach(i=>{const bl=mesh(rbox(5.2,.04,.22,.02),'#2b2b33',0,0,0,rot);bl.rotation.y=i*Math.PI/2});g.add(rot);
  const tr=mesh(rbox(.05,.8,.12,.02),'#2b2b33',.16,.5,-3.15,g);g.traverse(o=>{if(o.isMesh)o.raycast=()=>{}});W.scene.add(g);
  RD.heli={t:0,dur:70,curve,g,rot,tr,lock:!W.lockMove,snd:0};if(RD.heli.lock)W.lockMove=true;
  rdHud410('heli410',`<b>🚁 Trực thăng ngắm cảnh</b> <button data-hl="f" aria-label="Nhanh hơn">⏩</button><button data-hl="x" aria-label="Kết thúc">✕</button>`);
  const el=W.wrap.querySelector('#heli410');el.addEventListener('click',e=>{const b=e.target.closest('[data-hl]');if(!b)return;if(b.dataset.hl==='x')heliEnd410();else if(RD.heli){RD.heli.fast=!RD.heli.fast;b.classList.toggle('on',RD.heli.fast)}});
  toast(free?'🚁 Chuyến bay miễn phí hôm nay — ngồi yên ngắm cảnh nhé':'🚁 -40🪙 · Ngồi yên ngắm cảnh nhé');sfx('jump')}
function heliEnd410(){const H=RD.heli;if(!H)return;RD.heli=null;W.scene.remove(H.g);if(H.lock)W.lockMove=false;rdHud410('heli410',null);toast('🚁 Hạ cánh! Camera về lại nhân vật');
  onceDay('heli410r',()=>{addCoins(10);toast('🚁 Hoàn thành chuyến bay đầu tiên hôm nay +10🪙')})}
function heliCam410(dt){const H=RD.heli,cam=W.camera;H.t+=dt*(H.fast?2.5:1);if(H.t>=H.dur){heliEnd410();return false}
  const u=H.t/H.dur,p=H.curve.getPointAt(u),tg=H.curve.getTangentAt(u);H.g.position.copy(p);H.g.lookAt(p.x+tg.x,p.y+tg.y*.3,p.z+tg.z);H.g.rotateX(.08);H.rot.rotation.y+=dt*28;H.tr.rotation.x+=dt*30;
  const cx=p.x-tg.x*8+Math.sin(H.t*.2)*2,cy=p.y+3.2,cz=p.z-tg.z*8+Math.cos(H.t*.2)*2,k=H.t<dt*2?1:Math.min(1,dt*2.5);cam.position.x+=(cx-cam.position.x)*k;cam.position.y+=(cy-cam.position.y)*k;cam.position.z+=(cz-cam.position.z)*k;
  cam.lookAt(p.x+tg.x*10,p.y-4,p.z+tg.z*10);H.snd+=dt;if(H.snd>.11&&sndOn()){H.snd=0;noise(.07,140,'lowpass',.035)}return true}
(function(){const _s=stepCamera;stepCamera=function(dt){if(RD.heli&&W.camera&&heliCam410(dt))return;return _s.apply(this,arguments)}})();

/* ---------- 🛹 ván trượt / 🛼 patin ---------- */
const SK410={board:['🛹','Ván trượt',300,1.6],skate:['🛼','Giày patin',250,1.45]};
function skOwn410(k){return !!((rdMe410().own||{})[k])}
function skUse410(k){if(k&&!SK410[k])return;if(k&&!skOwn410(k)){const P=SK410[k];if(!spend(P[2]))return;rdSet410({own:{[k]:1}});toast(`${P[0]} Đã mua ${P[1]}!`)}
  rdO({sk:RDO.sk===k?'':k});livePublish3D&&livePublish3D(true);toast(RDO.sk?`${SK410[RDO.sk][0]} Đang dùng ${SK410[RDO.sk][1]} — đi ngoài trời nhanh hơn ×${SK410[RDO.sk][3]}`:'👟 Đã cất ván/giày — đi bộ bình thường')}
function skMesh410(k){const g=new THREE.Group();if(k==='board'){mesh(rbox(.3,.05,.88,.02),'#c98a4b',0,.08,0,g);mesh(rbox(.31,.01,.86,.005),'#2b2b33',0,.11,0,g);[[-.1,.3],[.1,.3],[-.1,-.3],[.1,-.3]].forEach(([x,z])=>mesh(cyl(.04,.04,.05,10),'#ffb703',x,.04,z,g).rotation.z=Math.PI/2)}
  else[-.11,.11].forEach(x=>{mesh(rbox(.11,.09,.26,.03),'#ff8fb8',x,.07,.02,g);[-.08,.08].forEach(z=>mesh(cyl(.03,.03,.04,8),'#7fd3ff',x,.02,z+.02,g).rotation.z=Math.PI/2)});
  g.traverse(o=>{if(o.isMesh){o.raycast=()=>{};o.castShadow=false}});g.userData.k=k;return g}
function skOn410(c){return c&&!c.act&&(c.fl||0)===0&&!(typeof inHouseXZ==='function'&&inHouseXZ(c.x,c.z))}
function skFor410(o,k,c,moving){if(!o)return;const cur=o.userData.sk410;if(cur&&cur.userData.k!==k){o.remove(cur);o.userData.sk410=null}
  if(k&&!o.userData.sk410){const m=skMesh410(k);o.add(m);o.userData.sk410=m}const m=o.userData.sk410;if(!m)return;const on=skOn410(c);m.visible=on;
  if(on){o.position.y=(c.y||0)+(k==='board'?.12:.08);if(moving){animChar(o,'idle',W.t);o.rotation.z=Math.sin(W.t*2.2)*.05}else o.rotation.z=0}else o.rotation.z=0}
function sk410(dt){const me=LV.me;if(!me)return;const k=RDO.sk&&skOwn410(RDO.sk)?RDO.sk:'';
  if(k&&skOn410(me)){W.spMul=(W.spMul||1)*SK410[k][3];if(me.moving&&W.onGround){RD.skT=(RD.skT||0)+dt;if(RD.skT>.42&&sndOn()){RD.skT=0;noise(.12,380,'bandpass',.008)}}}
  skFor410(W.meObj,k,me,me.moving&&W.onGround);
  const pt=LV.pt;if(pt&&W.ptObj&&LV.ptPrev)skFor410(W.ptObj,SK410[pt.sk4]?pt.sk4:'',pt,Math.hypot(pt.vx||0,pt.vz||0)>.3)}

/* ---------- 🎵 DJ ghế phụ ---------- */
const DJ410={lofi:['☕','Lofi chill',76,'triangle',[[57,60,64,67],[53,57,60,64],[55,59,62,65],[52,55,59,62]],.022],
  pop:['💖','Pop tình yêu',108,'square',[[60,64,67],[55,59,62],[57,60,64],[53,57,60]],.012],
  bolero:['🌙','Bolero',88,'sine',[[57,60,64],[52,56,59],[57,60,64],[50,53,57]],.03],
  edm:['⚡','EDM bốc lửa',126,'sawtooth',[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],.01],
  off:['🔇','Tắt nhạc']};
function djSt410(){const s=((S.state.car410||{}).dj||{}).st;return DJ410[s]?s:'off'}
function djSet410(st){setState({car410:{dj:{st,by:S.me,t:Date.now()}}},{silent:true});RD.dj.next=0;RD.dj.bar=0;toast(`${DJ410[st][0]} ${st==='off'?'Đã tắt nhạc xe':'Đài: '+DJ410[st][1]}`);sfx('tap')}
function inCar410(){const me=LV.me;return !!(me&&(me.act==='car'||me.act==='ride'))}
function mtof410(m){return 440*Math.pow(2,(m-69)/12)}
function dj410(dt){const st=djSt410(),D=RD.dj;if(!inCar410()||st==='off'||!sndOn()||document.hidden){D.next=0;return}
  if(D.st!==st){D.st=st;D.next=0;D.bar=0}const P=DJ410[st],now=W.t||0;if(D.next>now+.05)return;
  const beat=60/P[2],ch=P[4][D.bar%P[4].length],v=P[5];D.bar++;D.next=now+beat*4;
  tone(mtof410(ch[0]-12),beat*1.8,'triangle',v*1.6,0);tone(mtof410(ch[0]-12),beat*1.6,'triangle',v*1.4,beat*2);
  for(let i=0;i<8;i++)tone(mtof410(ch[i%ch.length]+12),beat*.45,P[3],v*(i%2?.7:1),i*beat/2);
  if(st==='edm'||st==='pop')for(let i=0;i<4;i++)tone(58,.09,'sine',.07,i*beat);
  if(st==='lofi'&&D.bar%2)noise(.05,6000,'highpass',.006,beat)}
function djHorn410(){RD.hornT=Date.now();livePublish3D(true);carHorn&&carHorn();bubble3D(LV.me,'📯',900)}
function djChip410(){const me=LV.me,show=inCar410()&&S.tab==='house'&&!RD.heli;if(!show){rdHud410('dj410',null);return}const st=djSt410(),P=DJ410[st];
  const el=rdHud410('dj410',`<button data-dj="m" aria-label="Đổi đài">${P[0]} ${st==='off'?'Nhạc xe':esc(P[1])} ▸</button>${me.act==='ride'?'<button data-dj="h" aria-label="Bấm còi giúp">📯</button>':''}<button data-dj="r" aria-label="Xe cộ">🏁</button>`);
  if(el&&!el._b){el._b=1;el.addEventListener('click',e=>{const b=e.target.closest('[data-dj]');if(!b)return;e.stopPropagation();const k=b.dataset.dj;
    if(k==='m'){const ks=Object.keys(DJ410),i=ks.indexOf(djSt410());djSet410(ks[(i+1)%ks.length])}if(k==='h')djHorn410();if(k==='r')openRide410()})}}
(function(){const _ld=liveData;liveData=function(){const d=_ld.apply(this,arguments);try{if(RDO.sk&&skOwn410(RDO.sk))d.sk4=RDO.sk;if(RD.hornT&&Date.now()-RD.hornT<4000)d.hn4=RD.hornT}catch(e){}return d}})();
(function(){const _ar=applyRemote3D;applyRemote3D=function(d,f){const r=_ar.apply(this,arguments);try{if(d&&d.w===partner()&&LV.pt){LV.pt.sk4=d.sk4||'';
  if(d.hn4&&d.hn4!==RD.lastHn){const first=!RD.lastHn;RD.lastHn=d.hn4;if(!first&&Date.now()-d.hn4<5000&&LV.me&&LV.me.act==='car'){carHorn();bubble3D(LV.pt,'📯',900)}}}}catch(e){}return r}})();

/* ---------- vòng lặp ---------- */
W.ticks=W.ticks||[];W.ticks.push(dt=>{if(!W.ready||!LV.me)return;
  try{motoTick410(dt)}catch(e){}try{eng410(dt)}catch(e){}try{drift410(dt)}catch(e){}try{rc410(dt)}catch(e){}try{sk410(dt)}catch(e){}try{dj410(dt)}catch(e){}
  RD.hud+=dt;if(RD.hud>.3){RD.hud=0;djChip410()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)engStop410()});

/* ---------- trung tâm xe cộ ---------- */
function openRide410(){const me=rdMe410(),qk=qKey410(),bd=rcBoard410(),se=seas410(),A=S.me,B=partner(),own=(garage().own||[]).includes('moto');
  const row=(w)=>bd[w]?`<b>${bd[w].t.toFixed(1)}s</b>`:'<span class="mu">—</span>';
  openSheet('🚗 Xe cộ & tốc độ',`<div class="hub410">
  <div class="fg-card col"><b>${se[0]} Đua thành phố · ${se[1]} ${qk.slice(0,4)}</b><div class="mu sm">${RC410.pts.length} cổng quanh đại lộ & phố ngang · vượt đèn đỏ +3s · về đích lần đầu mỗi ngày +30🪙, phá kỷ lục +50🪙</div>
    <table class="rk410"><tr><td>${esc(nm(A))}</td><td>${row(A)}</td></tr><tr><td>${esc(nm(B))}</td><td>${row(B)}</td></tr></table><button class="btn" data-rd="rc">🏁 Vào đường đua</button></div>
  <div class="ixg">
    <button class="btn ghost" data-rd="moto"><b style="font-size:26px">🛵</b>Xe máy${own?' ✓':' · 1.800🪙'}</button>
    <button class="btn ghost" data-rd="heli"><b style="font-size:26px">🚁</b>Trực thăng ngắm cảnh${ls.get('heli410',null)===dkey410()?' · 40🪙':' · miễn phí'}</button>
    ${Object.entries(SK410).map(([k,P])=>`<button class="btn ghost ${RDO.sk===k?'on':''}" data-sk="${k}"><b style="font-size:26px">${P[0]}</b>${P[1]}${RDO.sk===k?' · đang dùng':skOwn410(k)?' · có':' · '+P[2]+'🪙'}</button>`).join('')}
    <button class="btn ghost" data-rd="dj"><b style="font-size:26px">🎵</b>Đài nhạc xe: ${DJ410[djSt410()][1]}</button>
    <button class="btn ghost" data-rd="gar"><b style="font-size:26px">🎨</b>Gara</button>
  </div>
  <div class="fg-card col"><b>🌀 Drift</b><div class="mu sm">Ở tốc độ cao, giữ phanh tay (Space) và đánh lái gắt để trượt — càng lâu combo càng cao (×5). Đâm tường là mất điểm. Kỷ lục: <b>${me.dr||0}</b>${rdMe410(B).dr?` · ${esc(nm(B))}: <b>${rdMe410(B).dr}</b>`:''}</div>
    <label class="row sm"><input type="checkbox" id="rdDr" ${RDO.drift?'checked':''} style="width:auto"> Tính điểm drift</label>
    <label class="row sm"><input type="checkbox" id="rdEng" ${RDO.eng?'checked':''} style="width:auto"> 🔊 Tiếng động cơ liên tục</label></div>
  <p class="mu sm" style="margin:0">💞 Khi đi nhờ xe, người ngồi cạnh là DJ: đổi đài nhạc (hai máy cùng nghe) và bấm còi giúp tài xế.</p></div>`,b=>{
    b.querySelectorAll('[data-rd]').forEach(x=>x.onclick=()=>{const k=x.dataset.rd;
      if(k==='rc'){closeSheet();setTimeout(rcStart410,80)}if(k==='heli'){closeSheet();setTimeout(heliStart410,80)}if(k==='gar'){closeSheet();setTimeout(()=>openGarage(),80)}
      if(k==='moto'){closeSheet();setTimeout(()=>{openGarage();toast(own?'🛵 Chọn Xe máy tay ga trong Gara':'🛵 Mua Xe máy tay ga trong Gara (Quỹ chung)')},80)}
      if(k==='dj'){const ks=Object.keys(DJ410),i=ks.indexOf(djSt410());djSet410(ks[(i+1)%ks.length]);setTimeout(openRide410,120)}});
    b.querySelectorAll('[data-sk]').forEach(x=>x.onclick=()=>{skUse410(x.dataset.sk);setTimeout(openRide410,120)});
    b.querySelector('#rdDr').onchange=e=>rdO({drift:e.target.checked});b.querySelector('#rdEng').onchange=e=>{rdO({eng:e.target.checked});if(!e.target.checked)engStop410()}})}
(function(){const _h=hud;hud=function(k,e){const r=_h.apply(this,arguments);if(k==='more'){const g=document.querySelector('.sheet .ixg');if(g&&!g._r410){g._r410=1;const b=document.createElement('button');b.className='btn ghost';b.innerHTML='<b style="font-size:26px">🏁</b>Xe cộ & tốc độ';b.onclick=()=>{closeSheet();setTimeout(openRide410,60)};g.prepend(b)}}return r}})();
(function(){if(typeof searchIndex!=='function')return;const _s=searchIndex;searchIndex=function(){const L=_s();[['🏁','Xe cộ & tốc độ','xe dua drift toc do',openRide410],['🏁','Đua thành phố theo mùa','dua xe race mua bang xep hang',rcStart410],['🚁','Trực thăng ngắm cảnh','may bay truc thang bay',heliStart410],
  ['🛹','Ván trượt & giày patin','van truot patin skate',openRide410],['🛵','Xe máy','xe may moto tay ga gara',()=>openGarage()],['🎵','Đài nhạc trên xe','dj radio nhac xe',openRide410]]
  .forEach(([e,n,k,f])=>L.push({e,n,k:norm44(n+' '+k),f:()=>f()}));return L}})();
addEventListener('keydown',e=>{if(S.tab!=='house'||/INPUT|TEXTAREA|SELECT/.test(document.activeElement&&document.activeElement.tagName||'')||e.ctrlKey||e.metaKey||e.altKey)return;
  if(document.getElementById('scrim'))return;if(e.code==='KeyJ'&&inCar410()){const ks=Object.keys(DJ410),i=ks.indexOf(djSt410());djSet410(ks[(i+1)%ks.length])}});
