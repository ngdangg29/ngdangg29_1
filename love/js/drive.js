/* ================= 3.8: Lái xe kiểu game đua =================
   - Bộ điều khiển riêng khi lái: vô lăng kéo xoay (hoặc nút ◀ ▶ / joystick) bên trái; bàn đạp GA, PHANH và phanh tay bên phải.
   - Vật lý mới: tăng tốc theo lực kéo, phanh/lùi, trôi khi nhả ga, vô lăng tự trả lái, phanh tay để drift, thân xe nghiêng khi vào cua.
   - 6 góc nhìn: bám sau · bám xa · buồng lái · trên cao · điện ảnh · tự do (vuốt màn hình). Ống kính giãn theo tốc độ.
   - Phím: W/S hoặc ↑/↓ ga-phanh, A/D lái, Space phanh tay, V đổi góc nhìn, H còi, C lên/xuống xe. */
const DRV={in:{gas:0,brake:0,steer:0,hb:0},st:0,acc:0,cam:null,cH:0,fov:55,hidden:false};
const DCAMS=[['chase','🎥 Bám sau'],['far','🔭 Bám xa'],['fp','🧑‍✈️ Buồng lái'],['top','🛰️ Trên cao'],['cine','🎬 Điện ảnh'],['free','✋ Tự do']];
const DCTL=[['wheel','🛞 Vô lăng kéo xoay'],['btn','◀ ▶ Hai nút trái/phải'],['joy','🕹️ Joystick như đi bộ']];
function drvCam(){const c=ls.get('carCam','chase');return DCAMS.some(x=>x[0]===c)?c:'chase'}
function drvCtl(){const c=ls.get('carCtl','wheel');return DCTL.some(x=>x[0]===c)?c:'wheel'}
/* ---------- vật lý ---------- */
carDrive=function(vx,vz,dt,mag){const me=LV.me,max=CAR_SPD[carSkin(S.me).m];
  if(W.carPrev){const real=Math.hypot(me.x-W.carPrev.x,me.z-W.carPrev.z)/Math.max(dt,.001);if(Math.abs(W.carV)>2&&real<Math.abs(W.carV)*.35){W.carV*=.55;if(Math.abs(W.carV)>4)haptic&&haptic(20)}}W.carPrev={x:me.x,z:me.z};
  const K=W.keys,I=DRV.in;let gas=I.gas,brake=I.brake,steer=I.steer,hb=I.hb||(K.Space?1:0);
  if(K.KeyW||K.ArrowUp)gas=1;if(K.KeyS||K.ArrowDown)brake=1;if(K.KeyA||K.ArrowLeft)steer=-1;if(K.KeyD||K.ArrowRight)steer=1;
  if(mag>.08&&!(K.KeyW||K.KeyS||K.KeyA||K.KeyD||K.ArrowUp||K.ArrowDown||K.ArrowLeft||K.ArrowRight)){const a=Math.atan2(vx,vz)-W.yaw,jx=Math.sin(a)*mag,jy=Math.cos(a)*mag;
    if(-jy>.15)gas=Math.min(1,-jy*1.2);else if(jy>.15)brake=Math.min(1,jy*1.2);steer=Math.abs(jx)>.12?clamp(jx*1.3,-1,1):0}
  const tap=!gas&&!brake&&!steer&&Math.hypot(vx,vz)>.1&&W.target;
  if(tap){const tr=Math.atan2(vx,vz);let d=tr-W.carH;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;steer=clamp(-d*1.5,-1,1);gas=Math.abs(d)>1.5?.35:.7}
  /* vô lăng tự trả lái */
  const sk=ls.get('steerK',1);DRV.st+=(steer*sk-DRV.st)*Math.min(1,dt*(steer?6:9));
  let v=W.carV;const v0=v;
  if(gas){if(v<-.2)v+=14*dt;else v+=(7.5*(1-Math.max(0,v)/max)+.8)*gas*dt;v=Math.min(v,max*(W.run||K.ShiftLeft?1.2:1))}
  if(brake){if(v>.25)v-=16*dt*brake;else v=Math.max(-max*.38,v-4.5*dt*brake)}
  if(!gas&&!brake){const dr=(1.1+.12*Math.abs(v))*dt;v=Math.abs(v)<=dr?0:v-Math.sign(v)*dr}
  if(hb){const d=9*dt;v=Math.abs(v)<=d?0:v-Math.sign(v)*d}
  W.carV=v;DRV.acc+=((v-v0)/Math.max(dt,.001)-DRV.acc)*Math.min(1,dt*6);
  const av=Math.abs(v),grip=Math.min(1,av/2.5)/(1+av/20);W.carH-=DRV.st*2.3*grip*dt*(v<0?-1:1)*(hb&&av>3?1.7:1);
  me.ry=W.carH;return [Math.sin(W.carH)*v,Math.cos(W.carH)*v]};
/* nút lớn/Space không làm rời xe nữa (Space = phanh tay); rời xe bằng nút ⏏️ hoặc phím C */
(function(){const _j=jump;jump=function(){const me=LV.me;if(me&&me.act==='car')return;_j()}})();
/* ---------- bộ điều khiển trên màn hình ---------- */
function drvEls(){const w=W.wrap;if(!w)return null;let c=w.querySelector('#drvCtl');if(c)return c;
  c=document.createElement('div');c.id='drvCtl';c.className='drv';c.innerHTML=`
    <div class="drv-l"><div class="drv-wheel" id="drvWheel" aria-label="Vô lăng"><div class="rim"><i></i><b>🛞</b></div></div>
      <div class="drv-btns" id="drvBtns"><button data-st="-1" aria-label="Rẽ trái">◀</button><button data-st="1" aria-label="Rẽ phải">▶</button></div></div>
    <div class="drv-r"><button class="drv-hb" data-pd="hb" aria-label="Phanh tay">Ⓟ<small>phanh tay</small></button><button class="drv-br" data-pd="brake" aria-label="Phanh / lùi">PHANH<small>giữ để lùi</small></button><button class="drv-gas" data-pd="gas" aria-label="Ga">GA</button></div>`;
  w.appendChild(c);const stop=e=>{e.preventDefault();e.stopPropagation()};
  const held=new Map();const rel=e=>{const f=held.get(e.pointerId);if(f){held.delete(e.pointerId);f()}};['pointerup','pointercancel'].forEach(t=>addEventListener(t,rel,true));
  c.querySelectorAll('[data-pd]').forEach(b=>{const k=b.dataset.pd,off=()=>{DRV.in[k]=0;b.classList.remove('on')},on=e=>{stop(e);DRV.in[k]=1;b.classList.add('on');haptic&&haptic(6);held.set(e.pointerId,off)};
    b.addEventListener('pointerdown',on,true);b.addEventListener('contextmenu',stop)});
  c.querySelectorAll('[data-st]').forEach(b=>{const s=+b.dataset.st,off=()=>{if(DRV.in.steer===s)DRV.in.steer=0;b.classList.remove('on')},on=e=>{stop(e);DRV.in.steer=s;b.classList.add('on');held.set(e.pointerId,off)};
    b.addEventListener('pointerdown',on,true)});
  const wh=c.querySelector('#drvWheel'),rim=wh.querySelector('.rim');let x0=null,a0=0;
  const ang=e=>{const r=wh.getBoundingClientRect();return Math.atan2(e.clientX-(r.left+r.width/2),-(e.clientY-(r.top+r.height/2)))};
  let wp=null;wh.addEventListener('pointerdown',e=>{stop(e);x0=ang(e);a0=DRV.in.steer;wp=e.pointerId;held.set(e.pointerId,()=>{x0=null;wp=null;DRV.in.steer=0})},true);
  addEventListener('pointermove',e=>{if(x0==null||e.pointerId!==wp)return;let d=ang(e)-x0;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;DRV.in.steer=clamp(a0+d/1.6,-1,1)});
  ['touchstart','touchmove','click'].forEach(t=>c.addEventListener(t,e=>{if(e.target.closest('button,.drv-wheel'))e.stopPropagation()},{passive:true}));
  return c}
/* HUD lái: tốc độ + các nút */
carHud=function(){const w=W.wrap;if(!w)return;let el=w.querySelector('#carHud');const me=LV.me;const st=me&&me.act==='car'?'drive':me&&me.act==='ride'?'ride':rideNear()?'near':'';
  w.classList.toggle('driving',st==='drive');w.classList.toggle('joyctl',drvCtl()==='joy');const dc=drvEls();if(dc){dc.hidden=st!=='drive';dc.dataset.ctl=drvCtl()}
  if(st!=='drive'){DRV.in={gas:0,brake:0,steer:0,hb:0}}
  if(!st){if(el)el.hidden=true;return}
  if(!el){el=document.createElement('div');el.id='carHud';el.className='car-hud';w.appendChild(el);el.addEventListener('click',e=>{const b=e.target.closest('[data-car]');if(!b)return;e.stopPropagation();const k=b.dataset.car;
    if(k==='horn')carHorn();if(k==='out')exitCar();if(k==='gar')openGarage();if(k==='swap')openCallCar();if(k==='ride')rideWith();if(k==='cam')drvNextCam();if(k==='set')openDriveSet()})}
  el.hidden=false;const kmh=Math.round(Math.abs(W.carV||0)*7),gear=W.carV<-.2?'R':kmh<1?'N':'D';
  const html=st==='drive'?`<span class="spd"><b>${kmh}</b><small>km/h</small><em>${gear}</em></span><button data-car="cam" aria-label="Đổi góc nhìn">${DCAMS.find(x=>x[0]===drvCam())[1].split(' ')[0]}</button><button data-car="horn" aria-label="Còi">📯</button><button data-car="swap" aria-label="Đổi xe">🔁</button><button data-car="set" aria-label="Cài đặt lái">⚙️</button><button data-car="out">⏏️</button>`
    :st==='ride'?`<span class="spd">💞 Đang đi nhờ xe ${esc(nm(partner()))}</span><button data-car="cam">${DCAMS.find(x=>x[0]===drvCam())[1].split(' ')[0]}</button><button data-car="out">⏏️ Xuống</button>`
    :`<button data-car="ride" class="go">🚘 Đi nhờ xe ${esc(nm(partner()))}</button>`;
  if(el.dataset.h!==html){el.dataset.h=html;el.innerHTML=html}};
function drvNextCam(){const i=DCAMS.findIndex(x=>x[0]===drvCam()),n=DCAMS[(i+1)%DCAMS.length];ls.set('carCam',n[0]);DRV.cam=null;toast('Góc nhìn: '+n[1]);carHud()}
function openDriveSet(){openSheet('⚙️ Cài đặt lái xe',`<div class="lbl">🎥 Góc nhìn</div><div class="row" style="gap:6px;flex-wrap:wrap">${DCAMS.map(([k,n])=>`<button class="btn ${k===drvCam()?'':'ghost'} sm" data-dcam="${k}">${n}</button>`).join('')}</div>
  <div class="lbl">🎮 Kiểu điều khiển</div><div class="row" style="gap:6px;flex-wrap:wrap">${DCTL.map(([k,n])=>`<button class="btn ${k===drvCtl()?'':'ghost'} sm" data-dctl="${k}">${n}</button>`).join('')}</div>
  <div class="lbl">🛞 Độ nhạy tay lái</div><input type="range" id="steerK" min="0.5" max="1.6" step="0.05" value="${ls.get('steerK',1)}">
  <label class="row" style="gap:8px"><input type="checkbox" id="drvFov" ${ls.get('drvFov',true)?'checked':''} style="width:auto"> Ống kính giãn khi chạy nhanh</label>
  <p class="mu sm" style="margin:0">Bàn phím: W/S hoặc ↑/↓ ga-phanh · A/D lái · Space phanh tay · V đổi góc nhìn · H còi · C lên/xuống xe.</p>`,()=>{
  document.querySelectorAll('.sheet [data-dcam]').forEach(b=>b.onclick=()=>{ls.set('carCam',b.dataset.dcam);DRV.cam=null;closeSheet();setTimeout(openDriveSet,40)});
  document.querySelectorAll('.sheet [data-dctl]').forEach(b=>b.onclick=()=>{ls.set('carCtl',b.dataset.dctl);closeSheet();setTimeout(openDriveSet,40)});
  $('#steerK').oninput=e=>ls.set('steerK',+e.target.value);$('#drvFov').onchange=e=>ls.set('drvFov',e.target.checked)})}
addEventListener('keydown',e=>{if(S.tab!=='house'||!LV.me||/INPUT|TEXTAREA|SELECT/.test(document.activeElement&&document.activeElement.tagName||''))return;if(e.code==='KeyV'&&(LV.me.act==='car'||LV.me.act==='ride')){e.stopImmediatePropagation();drvNextCam()}},true);
/* ---------- camera lái xe ---------- */
function drvShowMe(v){const o=W.meObj;if(!o)return;if(DRV.hidden===!v)return;DRV.hidden=!v;o.children.forEach(c=>{if(c!==o.userData.car)c.visible=v})}
W.ticks.push(dt=>{const me=LV.me;if(!W.ready||!me)return;const driving=me.act==='car'||me.act==='ride',mode=drvCam(),cam=W.camera;
  /* nghiêng thân xe khi vào cua / tăng tốc */
  const car=W.meObj&&W.meObj.userData.car;if(car&&car.children[0]){const b=car.children[0],av=Math.abs(W.carV);b.rotation.z+=(-DRV.st*Math.min(1,av/7)*.07-b.rotation.z)*Math.min(1,dt*8);b.rotation.x+=(clamp(-DRV.acc*.006,-.05,.05)-b.rotation.x)*Math.min(1,dt*6)}
  if(!driving||mode==='free'){drvShowMe(true);if(DRV.cam){DRV.cam=null;if(cam.fov!==55){cam.fov=55;cam.updateProjectionMatrix()}}return}
  const H=me.act==='ride'&&LV.pt?LV.pt.ry:W.carH;if(DRV.cam==null){DRV.cH=H;DRV.cam=cam.position.clone()}
  let d=H-DRV.cH;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;DRV.cH+=d*Math.min(1,dt*(mode==='fp'?20:3.2));
  const sx=Math.sin(DRV.cH),sz=Math.cos(DRV.cH),av=Math.abs(W.carV||0);let px,py,pz,lx,ly,lz,k=Math.min(1,dt*6);
  if(mode==='chase'){const back=6+av*.12;px=me.x-sx*back;pz=me.z-sz*back;py=me.y+2.4+av*.03;lx=me.x+sx*3;lz=me.z+sz*3;ly=me.y+1}
  else if(mode==='far'){px=me.x-sx*11;pz=me.z-sz*11;py=me.y+5.2;lx=me.x+sx*2;lz=me.z+sz*2;ly=me.y+.8}
  else if(mode==='fp'){const cx=Math.cos(DRV.cH),off=me.act==='ride'?-.72:0;px=me.x+cx*off+sx*.15;pz=me.z-Math.sin(DRV.cH)*off+sz*.15;py=me.y+1.28;lx=px+sx*10;lz=pz+sz*10;ly=me.y+1.05;k=1}
  else if(mode==='top'){px=me.x-sx*1.5;pz=me.z-sz*1.5;py=me.y+20;lx=me.x+sx*2;lz=me.z+sz*2;ly=me.y;k=Math.min(1,dt*4)}
  else{const a=W.t*.25;px=me.x+Math.sin(a)*9;pz=me.z+Math.cos(a)*9;py=me.y+2.2+Math.sin(W.t*.4);lx=me.x;lz=me.z;ly=me.y+.8;k=Math.min(1,dt*3)}
  drvShowMe(mode!=='fp'||me.act!=='car');
  DRV.cam.x+=(px-DRV.cam.x)*k;DRV.cam.y+=(py-DRV.cam.y)*k;DRV.cam.z+=(pz-DRV.cam.z)*k;cam.position.copy(DRV.cam);cam.lookAt(lx,ly,lz);
  W.yaw=DRV.cH+Math.PI;
  const fv=ls.get('drvFov',true)&&(mode==='chase'||mode==='fp')?55+Math.min(18,av*1.3):55;DRV.fov+=(fv-DRV.fov)*Math.min(1,dt*3);if(Math.abs(cam.fov-DRV.fov)>.05){cam.fov=DRV.fov;cam.updateProjectionMatrix()}});
/* khi lái: camera tự do vẫn dùng kiểu cũ; các chế độ khác thì camAssist không cần kéo */
/* vô lăng xoay theo tay lái */
W.ticks.push(()=>{const r=W.wrap&&W.wrap.querySelector('#drvWheel .rim');if(r&&LV.me&&LV.me.act==='car')r.style.transform=`rotate(${(DRV.st*120).toFixed(1)}deg)`});
