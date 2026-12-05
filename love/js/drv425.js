/* ================= 4.25: Lái xe gọn — không còn văng khỏi xe =================
   1) Đang lái/đi nhờ: chạm nút hay chạm màn hình KHÔNG làm rời xe nữa; chỉ rời bằng nút ⏏️ Xuống riêng (góc phải) hoặc phím C.
   2) Thanh lái tinh gọn: đồng hồ tốc độ + vạch ga, 🎥 góc nhìn, 📯 còi, 🎵 nhạc xe, ⋯ (đổi xe, gara, đua, cài đặt).
      Thanh dựng một lần, chỉ cập nhật số → bấm không bị “trượt” vì nút bị vẽ lại.
   3) Ẩn các nút không dùng khi lái (sắp xếp, mua đồ, menu xe…), thông báo hiện phía trên, không che bàn đạp.
   4) Hai nút ◀ ▶ thành bàn lái trượt: giữ rồi trượt ngón qua trái/phải, càng xa tâm càng đánh lái mạnh.
   5) Phanh khi xe đã dừng: chờ một nhịp ngắn mới lùi, tránh lùi ngoài ý muốn. */
const DV5={t:0};
/* ---------- 1. khoá xe ---------- */
function dv5In(){const me=LV.me;return !!me&&(me.act==='car'||me.act==='ride')}
(function(){const _w=walkTo;walkTo=function(){if(dv5In())return;return _w.apply(this,arguments)}})();
(function(){const _s=standUp;standUp=function(){if(dv5In())return;return _s.apply(this,arguments)}})();
/* ---------- 2. thanh lái ---------- */
function dv5Dj(){return typeof DJ410!=='undefined'&&typeof djSet410==='function'&&typeof djSt410==='function'}
function dv5Do(k){haptic&&haptic(8);
  if(k==='cam')drvNextCam();
  if(k==='horn'){if(typeof djHorn410==='function')djHorn410();else carHorn()}
  if(k==='dj'&&dv5Dj()){const ks=Object.keys(DJ410),i=ks.indexOf(djSt410());djSet410(ks[(i+1)%ks.length])}
  if(k==='menu')dv5Menu();
  if(k==='ride')rideWith();
  if(k==='out'){exitCar();carHud()}}
function dv5Out(w,on){const tr=w.querySelector('.hud-tr');if(!tr)return;let b=tr.querySelector('#dv5Out');
  if(!on){if(b)b.style.display='none';return}
  if(!b){b=document.createElement('button');b.id='dv5Out';b.className='hb dv5-out';b.type='button';b.setAttribute('aria-label','Xuống xe');b.innerHTML='⏏️<small>Xuống</small>';
    b.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();dv5Do('out')});tr.insertBefore(b,tr.firstChild)}
  b.style.display=''}
carHud=function(){const w=W.wrap;if(!w)return;const me=LV.me;
  const st=me&&me.act==='car'?'drive':me&&me.act==='ride'?'ride':(typeof rideNear==='function'&&rideNear())?'near':'';
  w.classList.toggle('driving',st==='drive');w.classList.toggle('riding',st==='ride');w.classList.toggle('joyctl',drvCtl()==='joy');
  document.body.classList.toggle('dv5on',(st==='drive'||st==='ride')&&S.tab==='house');
  const dc=drvEls();if(dc){dc.hidden=st!=='drive';dc.dataset.ctl=drvCtl();dv5Pad(dc)}
  if(st!=='drive')DRV.in={gas:0,brake:0,steer:0,hb:0};
  dv5Out(w,st==='drive'||st==='ride');
  let el=w.querySelector('#carHud');if(el&&!el._dv5){el.remove();el=null}
  if(!st){if(el)el.hidden=true;return}
  if(!el){el=document.createElement('div');el.id='carHud';el._dv5=1;el.className='car-hud dv5';w.appendChild(el);
    el.addEventListener('click',e=>{const b=e.target.closest('[data-car]');if(!b)return;e.stopPropagation();dv5Do(b.dataset.car)})}
  el.hidden=false;const key=st+'|'+drvCam()+'|'+(st==='near'||st==='ride'?nm(partner()):'');
  if(el.dataset.k!==key){el.dataset.k=key;el.dataset.st=st;const ci=(DCAMS.find(x=>x[0]===drvCam())||DCAMS[0])[1].split(' ')[0];
    el.innerHTML=st==='drive'?`<div class="dv5-spd"><b>0</b><span><small>km/h</small><em class="gN">N</em></span><i><u></u></i></div><button type="button" data-car="cam" aria-label="Đổi góc nhìn">${ci}</button><button type="button" data-car="horn" aria-label="Bấm còi">📯</button>${dv5Dj()?'<button type="button" data-car="dj" aria-label="Đổi nhạc xe">🎵</button>':''}<button type="button" data-car="menu" aria-label="Thêm tuỳ chọn xe">⋯</button>`
      :st==='ride'?`<span class="dv5-tx">💞 Đi nhờ xe ${esc(nm(partner()))}</span><button type="button" data-car="cam" aria-label="Đổi góc nhìn">${ci}</button>`
      :`<button type="button" data-car="ride" class="go">🚘 Đi nhờ xe ${esc(nm(partner()))}</button>`}
  dv5Spd()};
function dv5Spd(){const w=W.wrap,el=w&&w.querySelector('#carHud');if(!el||el.dataset.st!=='drive')return;
  const v=W.carV||0,kmh=Math.round(Math.abs(v)*7),g=v<-.2?'R':kmh<1?'N':'D';const b=el.querySelector('.dv5-spd b'),em=el.querySelector('.dv5-spd em'),u=el.querySelector('.dv5-spd u');if(!b)return;
  if(b.textContent!==''+kmh)b.textContent=kmh;if(em.textContent!==g){em.textContent=g;em.className='g'+g}
  let mx=100;try{mx=CAR_SPD[carSkin(S.me).m]*7*1.2}catch(e){}const p=Math.min(100,kmh/mx*100).toFixed(0)+'%';if(u.style.width!==p)u.style.width=p}
W.ticks.push(dt=>{DV5.t+=dt;if(DV5.t>.08){DV5.t=0;dv5Spd()}});
function dv5Menu(){const own=typeof garage==='function'?garage().own||[]:[];
  const it=[['swap','🔁','Gọi xe khác',()=>openCallCar()],['gar','🎨','Gara & sơn xe',()=>openGarage()]];
  if(typeof openRide410==='function')it.push(['race','🏁','Đua & xe cộ',()=>openRide410()]);
  it.push(['set','⚙️','Cài đặt lái',()=>openDriveSet()],['out','⏏️','Xuống xe',()=>dv5Do('out')]);
  const dj=dv5Dj()?`<div class="lbl">🎵 Nhạc trên xe</div><div class="row" style="gap:6px;flex-wrap:wrap">${Object.keys(DJ410).map(k=>`<button class="btn ${k===djSt410()?'':'ghost'} sm" data-dvj="${k}">${DJ410[k][0]} ${k==='off'?'Tắt':esc(DJ410[k][1])}</button>`).join('')}</div>`:'';
  openSheet('🚗 Xe của bạn',`<div class="ixg">${it.map(([k,e,n])=>`<button class="btn ghost" data-dvm="${k}"><b style="font-size:24px">${e}</b>${n}</button>`).join('')}</div>
    <div class="lbl">🎥 Góc nhìn</div><div class="row" style="gap:6px;flex-wrap:wrap">${DCAMS.map(([k,n])=>`<button class="btn ${k===drvCam()?'':'ghost'} sm" data-dvc="${k}">${n}</button>`).join('')}</div>${dj}`,()=>{
    document.querySelectorAll('.sheet [data-dvm]').forEach(b=>b.onclick=()=>{const f=it.find(x=>x[0]===b.dataset.dvm);closeSheet();if(f)setTimeout(f[3],60)});
    document.querySelectorAll('.sheet [data-dvc]').forEach(b=>b.onclick=()=>{ls.set('carCam',b.dataset.dvc);DRV.cam=null;closeSheet();carHud()});
    document.querySelectorAll('.sheet [data-dvj]').forEach(b=>b.onclick=()=>{djSet410(b.dataset.dvj);closeSheet()})})}
/* ---------- 4. bàn lái trượt (kiểu ◀ ▶) ---------- */
function dv5Pad(c){const p=c&&c.querySelector('#drvBtns');if(!p||p._dv5)return;p._dv5=1;const [L,R]=p.querySelectorAll('button');let id=null;
  const set=e=>{const r=p.getBoundingClientRect(),cx=r.left+r.width/2,hw=Math.max(20,r.width/2);let s=(e.clientX-cx)/(hw*.5);s=Math.max(-1,Math.min(1,s));if(Math.abs(s)<.1)s=0;
    DRV.in.steer=s;L.classList.toggle('on',s<0);R.classList.toggle('on',s>0)};
  const end=e=>{if(e.pointerId!==id)return;id=null;DRV.in.steer=0;L.classList.remove('on');R.classList.remove('on')};
  p.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(id!=null)return;id=e.pointerId;try{p.setPointerCapture(id)}catch(_){}set(e);haptic&&haptic(6)},true);
  p.addEventListener('pointermove',e=>{if(e.pointerId===id){e.preventDefault();set(e)}},true);
  ['pointerup','pointercancel','lostpointercapture'].forEach(t=>p.addEventListener(t,end,true));
  p.addEventListener('contextmenu',e=>e.preventDefault())}
/* ---------- 5. vật lý: phanh dừng hẳn rồi mới lùi, ổn định hơn ở tốc độ cao ---------- */
(function(){const _d=carDrive;carDrive=function(vx,vz,dt,mag){const K=W.keys,I=DRV.in,br=I.brake||K.KeyS||K.ArrowDown||(mag>.08&&W.joy.y>.15);const v0=W.carV||0;
  if(!br){DV5.rv=0;return _d.apply(this,arguments)}
  if(v0>-.05&&v0<=.25)DV5.rv=(DV5.rv||0)+dt;else if(v0>.25)DV5.rv=0;
  const r=_d.apply(this,arguments);if(v0>=-.05&&W.carV<0&&(DV5.rv||0)<.35){W.carV=0;return [0,0]}return r}})();
