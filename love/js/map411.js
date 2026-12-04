/* ================= 4.11: Bản đồ mini & bản đồ lớn làm lại =================
   - Nền bản đồ là ẢNH CHỤP TỪ TRÊN CAO của chính thế giới 3D (đường, mái nhà, cây, hồ…), chụp dần từng ô 64 m khi bạn đi tới,
     tự làm mới sau 3 phút; vùng chưa tới vẽ bằng bản đồ vector như cũ.
   - Bản đồ mini to & nét hơn (theo mật độ điểm ảnh của máy), 3 mức phóng, chế độ 🧭 xoay theo hướng nhìn hoặc Bắc ở trên.
   - Biểu tượng khu vực, cổng hầm ngục, ghim 📍, đích chỉ đường (vạch nét đứt), cổng đua kế tiếp, quái (đỏ), chỗ bị phá (cam).
   - Người ấy: chấm 💞; nếu ở ngoài khung thì có mũi tên trên viền kèm khoảng cách.
   - Trong nhà / tầng trên: tự phóng to, vẽ sơ đồ phòng của đúng tầng đang đứng.
   - Chạm bản đồ mini: phóng to/thu nhỏ khung; khi mở to có nút ➖ ➕ 🧭 🗺️. Bản đồ lớn (🗺️) dùng chung lớp ảnh chụp. */
const MP={tiles:new Map(),T:64,capT:0,drawT:0,cv:null,box:null,size:0,dpr:1,busy:0,big:null};
const MPO=Object.assign({z:1,rot:0},ls.get('mp411',{}));
function mpO(p){Object.assign(MPO,p);ls.set('mp411',MPO)}
const MPZ=[1.15,2,3.3];
function mpKey(tx,tz){return tx+','+tz}

/* ---------- chụp một ô từ trên cao (vẽ vào góc khung hình chính trước khi khung hình thật được vẽ đè → người dùng không thấy) ---------- */
function mpCap411(tx,tz,far){const R=W.renderer;if(!R||!W.scene)return false;const T=MP.T,pr=R.getPixelRatio(),cvR=R.domElement,bw=cvR.width,bh=cvR.height;
  const vw=Math.floor(Math.min(256,bw,bh)/pr),N=Math.floor(vw*pr);if(N<64)return false;
  if(!MP.cam){MP.cam=new THREE.OrthographicCamera(-T/2,T/2,T/2,-T/2,1,600);MP.cam.up.set(0,0,-1)}
  const cam=MP.cam,cx=(tx+.5)*T,cz=(tz+.5)*T;cam.position.set(cx,300,cz);cam.lookAt(cx,0,cz);cam.updateProjectionMatrix();cam.updateMatrixWorld();
  const hid=[],hide=o=>{if(o&&o.visible){o.visible=false;hid.push(o)}},shown=[],show=o=>{if(o&&!o.visible){o.visible=true;shown.push(o)}};
  W.scene.traverse(o=>{if(o.isSprite||o.isPoints||o.isLine||(o.userData&&o.userData.dyn&&o.frustumCulled===false))hide(o)});
  hide(W.entG);(typeof MOB!=='undefined'?MOB.list:[]).forEach(m=>hide(m.o));if(typeof CB!=='undefined')(CB.fx||[]).forEach(f=>hide(f.o));if(typeof WR!=='undefined')(WR.loot||[]).forEach(l=>hide(l.g||l.o));
  if(typeof RD!=='undefined'&&RD.rc&&RD.rc.rings)RD.rc.rings.forEach(hide);if(typeof RD!=='undefined'&&RD.heli)hide(RD.heli.g);
  show(W.roof);(W.upper||[]).forEach(show);if(typeof C47!=='undefined'){hide(C47.gPts);hide(C47.gBeam);hide(C47.gIc)}
  const fog=W.scene.fog,fn=fog&&fog.near,ff=fog&&fog.far,bg=W.scene.background,si=W.sun&&W.sun.intensity,sc=W.sun&&W.sun.color.clone(),hi=W.hemi&&W.hemi.intensity,hc=W.hemi&&W.hemi.color.clone(),au=R.shadowMap.autoUpdate;
  const wallS=(W.wallMeshes||[]).map(m=>[m,m.scale.y,m.position.y]);(W.wallMeshes||[]).forEach(m=>{const u=m.userData;m.scale.y=1;m.position.y=u.fl*(typeof F2Y!=='undefined'?F2Y:3.2)+(u.h||3)/2});
  let ok=false;
  try{if(fog){fog.near=1e5;fog.far=2e5}W.scene.background=new THREE.Color('#9fcf86');if(W.sun){W.sun.intensity=.72;W.sun.color.set('#fff6ea')}if(W.hemi){W.hemi.intensity=.5;W.hemi.color.set('#ffffff')}R.shadowMap.autoUpdate=false;
    R.setViewport(0,0,vw,vw);R.setScissor(0,0,vw,vw);R.setScissorTest(true);R.render(W.scene,cam);
    const c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d');g.filter='saturate(1.35) contrast(1.08)';g.drawImage(cvR,0,bh-N,N,N,0,0,N,N);MP.tiles.set(mpKey(tx,tz),{c,t:far?0:Date.now()});ok=true}
  catch(e){console.warn('map411',e)}
  finally{R.setScissorTest(false);const s=R.getSize(new THREE.Vector2());R.setViewport(0,0,s.x,s.y);R.setScissor(0,0,s.x,s.y);R.shadowMap.autoUpdate=au;
    if(fog){fog.near=fn;fog.far=ff}W.scene.background=bg;if(W.sun){W.sun.intensity=si;W.sun.color.copy(sc)}if(W.hemi){W.hemi.intensity=hi;W.hemi.color.copy(hc)}
    wallS.forEach(([m,y,p])=>{m.scale.y=y;m.position.y=p});hid.forEach(o=>o.visible=true);shown.forEach(o=>o.visible=false);if(document.getElementById('scrim')){try{R.render(W.scene,W.camera)}catch(e){}}}
  if(MP.tiles.size>48){const old=[...MP.tiles.entries()].sort((a,b)=>a[1].t-b[1].t).slice(0,MP.tiles.size-48);old.forEach(([k])=>MP.tiles.delete(k))}
  return ok}
/* ô cần chụp quanh mình: ô thiếu trước, rồi ô cũ hơn 3 phút */
function mpNeed411(r){const me=LV.me,T=MP.T,L=[];for(let tx=Math.floor((me.x-r)/T);tx<=Math.floor((me.x+r)/T);tx++)for(let tz=Math.floor((me.z-r)/T);tz<=Math.floor((me.z+r)/T);tz++){
    const t=MP.tiles.get(mpKey(tx,tz)),d=Math.hypot((tx+.5)*T-me.x,(tz+.5)*T-me.z);if(!t)L.push([tx,tz,d]);else if(Date.now()-t.t>180000)L.push([tx,tz,d+1e4])}
  return L.sort((a,b)=>a[2]-b[2])[0]}
function mpCapOk411(){return W.ready&&S.tab==='house'&&!document.hidden&&!W.edit&&!(typeof W48!=='undefined'&&W48.uw)&&!(W.wrap&&W.wrap.classList.contains('photo-mode'))&&!(typeof RD!=='undefined'&&RD.heli)}

/* ---------- lớp nền chung: vector (dự phòng) + ảnh chụp ---------- */
function mpBase411(x,s,vx0,vz0,vx1,vz1){/* x đã được biến đổi sang toạ độ thế giới (1 đơn vị = 1 m) */
  x.fillStyle='#a5d88f';x.fillRect(vx0,vz0,vx1-vx0,vz1-vz0);const P=(a,b)=>[a,b];
  try{if(typeof bmDraw48==='function')bmDraw48(x,P,1)}catch(e){}
  try{if(typeof CITY!=='undefined'&&CITY.mm&&CITY.mm.length){x.fillStyle='#c9ccd2';x.fillRect(-62,56,124,82);CITY.mm.forEach(r=>{x.fillStyle=r.c;x.fillRect(r.x0,r.z0,r.x1-r.x0,r.z1-r.z0)})}}catch(e){}
  x.fillStyle='#4fc3f7';x.fillRect(POOL.x0,POOL.z0,POOL.x1-POOL.x0,POOL.z1-POOL.z0);x.fillStyle='#f3e3c8';x.fillRect(HOUSE.x0,HOUSE.z0,HOUSE.x1-HOUSE.x0,HOUSE.z1-HOUSE.z0);
  if(typeof ANNEX!=='undefined')x.fillRect(ANNEX.x0,ANNEX.z0,ANNEX.x1-ANNEX.x0,ANNEX.z1-ANNEX.z0);
  const T=MP.T;x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
  for(let tx=Math.floor(vx0/T);tx<=Math.floor(vx1/T);tx++)for(let tz=Math.floor(vz0/T);tz<=Math.floor(vz1/T);tz++){const t=MP.tiles.get(mpKey(tx,tz));if(t)x.drawImage(t.c,tx*T-.05,tz*T-.05,T+.1,T+.1)}}
/* sơ đồ phòng (trong nhà / tầng trên) */
function mpPlan411(x,fl){x.fillStyle=fl>0?'#e9e1d4':'#f3ece0';x.fillRect(-40,-40,80,80);
  if(typeof ROOMS3!=='undefined')ROOMS3.forEach(q=>{if((q.fl||0)!==fl)return;x.fillStyle=q.c||'#f3e3c8';x.fillRect(q.x0,q.z0,q.x1-q.x0,q.z1-q.z0)});
  x.strokeStyle='#6d4c41';x.lineWidth=.22;x.lineCap='round';x.beginPath();(W.walls||[]).forEach(w=>{if((w.fl||0)!==fl||w.d410)return;if(Math.abs(w.x1)>60||Math.abs(w.z1)>60)return;x.moveTo(w.x1,w.z1);x.lineTo(w.x2,w.z2)});x.stroke()}
function mpRooms411(fl,put){if(typeof ROOMS3==='undefined')return;ROOMS3.forEach(q=>{if((q.fl||0)!==fl)return;put((q.x0+q.x1)/2,(q.z0+q.z1)/2,[...q.n][0]||'',14)})}
/* điểm đánh dấu chung */
function mpMarks411(){const L=[],me=LV.me;
  (typeof ZONES!=='undefined'?ZONES:[]).forEach(z=>{if(z.k==='house')return;L.push({x:z.x,z:z.z,e:z.e,n:z.n,k:'zone'})});
  if(typeof WR!=='undefined'&&WR.dgP&&WR.dgP.x>-9000)L.push({x:WR.dgP.x,z:WR.dgP.z,e:'🏰',n:'Hầm ngục',k:'poi'});
  if(typeof C47!=='undefined'&&C47.mp)L.push({x:C47.mp.x,z:C47.mp.z,e:'📍',n:'Ghim',k:'pin'});
  if(typeof RD!=='undefined'&&RD.rc&&typeof RC410!=='undefined'){const p=RC410.pts[RD.rc.i];if(p)L.push({x:p[0],z:p[1],e:RD.rc.i===RC410.pts.length-1?'🏁':'⭕',n:'Cổng '+(RD.rc.i+1),k:'race'})}
  return L}

/* ---------- vẽ bản đồ mini ---------- */
function mpEnsure411(){const wrap=W.wrap;if(!wrap)return null;let box=wrap.querySelector('#mmap');
  if(box&&box.tagName==='CANVAS'){box.remove();box=null}
  if(!box){box=document.createElement('div');box.id='mmap';box.className='mmap mm411';box.innerHTML='<canvas aria-label="Bản đồ mini — chạm để phóng to"></canvas><div class="mmb"><button data-m="out" aria-label="Thu nhỏ bản đồ">➖</button><button data-m="in" aria-label="Phóng to bản đồ">➕</button><button data-m="rot" aria-label="Xoay bản đồ theo hướng nhìn">🧭</button><button data-m="map" aria-label="Mở bản đồ lớn">🗺️</button></div>';wrap.appendChild(box);
    const cv=box.querySelector('canvas');cv.addEventListener('click',e=>{e.stopPropagation();ls.set('mmapBig',!ls.get('mmapBig',false));MP.size=0;mpDraw411(true);sfx&&sfx('tap')});
    box.querySelector('.mmb').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;e.stopPropagation();const k=b.dataset.m;
      if(k==='in')mpO({z:Math.min(MPZ.length-1,MPO.z+1)});if(k==='out')mpO({z:Math.max(0,MPO.z-1)});if(k==='rot'){mpO({rot:MPO.rot?0:1});toast(MPO.rot?'🧭 Bản đồ xoay theo hướng nhìn':'⬆️ Bản đồ cố định: Bắc ở trên')}
      if(k==='map')(typeof openBigMap47==='function'?openBigMap47:openMap)();mpDraw411(true)})}
  MP.box=box;MP.cv=box.querySelector('canvas');return box}
function mpDraw411(force){const me=LV.me;if(!me||!W.wrap)return;const box=mpEnsure411();if(!box)return;
  const off=!mmapOn()||W.edit||(typeof MG!=='undefined'&&MG.k)||(typeof RD!=='undefined'&&RD.heli);box.hidden=!!off;if(off)return;
  const big=!!ls.get('mmapBig',false),css=big?176:112,dpr=Math.min(2.5,devicePixelRatio||1),cv=MP.cv;box.classList.toggle('big',big);
  if(MP.size!==css||MP.dpr!==dpr){MP.size=css;MP.dpr=dpr;cv.width=cv.height=Math.round(css*dpr);cv.style.width=cv.style.height=css+'px'}
  const x=cv.getContext('2d'),c=css/2,fl=me.fl||0,inH=!!W.inHouse||fl>0,plan=inH&&fl<7;
  const s=plan?(big?7:5.2):MPZ[MPO.z]*(big?1.1:1),rot=MPO.rot&&!plan?mpRot411():0,cs=Math.cos(rot),sn=Math.sin(rot);
  const SP=(wx,wz)=>{const dx=(wx-me.x)*s,dz=(wz-me.z)*s;return [c+dx*cs-dz*sn,c+dx*sn+dz*cs]};
  x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,css,css);x.save();x.beginPath();x.arc(c,c,c-1.5,0,7);x.clip();
  /* lớp nền theo toạ độ thế giới */
  x.save();x.translate(c,c);x.rotate(rot);x.scale(s,s);x.translate(-me.x,-me.z);const R=c/s*1.5;
  if(plan)mpPlan411(x,fl);else if(fl>=7){x.fillStyle='#3a3340';x.fillRect(me.x-R,me.z-R,R*2,R*2)}else mpBase411(x,s,me.x-R,me.z-R,me.x+R,me.z+R);
  /* chỉ đường: vạch nét đứt tới đích */
  const G=typeof C47!=='undefined'&&C47.guide;if(G&&!plan){x.setLineDash([1.6,1.2].map(v=>v*3/s));x.strokeStyle='#ff5f86';x.lineWidth=3/s;x.beginPath();x.moveTo(me.x,me.z);x.lineTo(G.x,G.z);x.stroke();x.setLineDash([])}
  x.restore();
  /* vùng tối nhẹ ở mép cho dễ nhìn */
  const gr=x.createRadialGradient(c,c,c*.62,c,c,c);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(20,10,30,.22)');x.fillStyle=gr;x.fillRect(0,0,css,css);
  const inView=(a,b,m=0)=>Math.hypot(a-c,b-c)<c-m;
  const emo=(e,a,b,sz)=>{x.font=`${sz}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(e,a,b)};
  const pill=(t,a,b)=>{x.font='700 9px "Be Vietnam Pro",system-ui,sans-serif';const w=x.measureText(t).width+8;x.fillStyle='rgba(43,26,48,.72)';x.beginPath();x.roundRect?x.roundRect(a-w/2,b-6.5,w,13,6):x.rect(a-w/2,b-6.5,w,13);x.fill();x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(t,a,b+.5)};
  if(plan)mpRooms411(fl,(wx,wz,e,sz)=>{const [a,b]=SP(wx,wz);if(inView(a,b,6))emo(e,a,b,big?16:13)});
  else{
    /* chỗ bị quái phá & quái */
    try{const D=dmgMap();mobTargets().forEach(t=>{if(!D[t.id])return;const [a,b]=SP(t.x,t.z);if(!inView(a,b,3))return;x.fillStyle='#f77f00';x.strokeStyle='#fff';x.lineWidth=1;x.beginPath();x.rect(a-3.5,b-3.5,7,7);x.fill();x.stroke()})}catch(e){}
    try{MOB.list.forEach(m=>{if(m.dead)return;const [a,b]=SP(m.x,m.z);if(!inView(a,b,3))return;const r=m.K&&m.K.boss?5.5:3.2;x.fillStyle=m.K&&m.K.boss?'#9d0208':'#e63946';x.strokeStyle='#fff';x.lineWidth=1.2;x.beginPath();x.arc(a,b,r,0,7);x.fill();x.stroke()})}catch(e){}
    /* khu vực + điểm */
    const zs=big?15:12;mpMarks411().forEach(p=>{const [a,b]=SP(p.x,p.z);if(!inView(a,b,7)){if(p.k==='race'||p.k==='pin'){const an=Math.atan2(b-c,a-c);emo(p.e,c+Math.cos(an)*(c-9),c+Math.sin(an)*(c-9),11)}return}
      emo(p.e,a,b,p.k==='zone'?zs:zs+1);if(big&&p.k==='zone'&&Math.hypot(a-c,b-c)>18)pill(p.n.length>14?p.n.slice(0,13)+'…':p.n,a,b+zs*.85)});
    if(G){const [a,b]=SP(G.x,G.z);if(inView(a,b,7))emo(G.e||'🎯',a,b,zs+1)}}
  /* người ấy */
  const pt=LV.pt;if(pt&&LV.ptPrev&&ptOn(LV.ptPrev)&&(pt.fl||0)===fl){const [a,b]=SP(pt.x,pt.z);
    if(inView(a,b,8)){x.fillStyle='#ff5f86';x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.arc(a,b,6.5,0,7);x.fill();x.stroke();emo('💞',a,b+.5,8)}
    else{const an=Math.atan2(b-c,a-c),rr=c-10,px=c+Math.cos(an)*rr,py=c+Math.sin(an)*rr;x.save();x.translate(px,py);x.rotate(an);x.fillStyle='#ff5f86';x.strokeStyle='#fff';x.lineWidth=1.5;x.beginPath();x.moveTo(8,0);x.lineTo(-4,-6);x.lineTo(-4,6);x.closePath();x.fill();x.stroke();x.restore();
      const d=Math.round(Math.hypot(pt.x-me.x,pt.z-me.z));pill(`💞 ${d>=1000?(d/1000).toFixed(1)+' km':d+' m'}`,c+Math.cos(an)*(rr-16),c+Math.sin(an)*(rr-14))}}
  /* mình: mũi tên theo hướng mặt + nón tầm nhìn camera */
  const fa=Math.atan2(Math.cos(me.ry),Math.sin(me.ry))+rot,ca=Math.atan2(-Math.cos(W.yaw),-Math.sin(W.yaw))+rot;
  const cg=x.createRadialGradient(c,c,2,c,c,28);cg.addColorStop(0,'rgba(255,255,255,.55)');cg.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=cg;x.beginPath();x.moveTo(c,c);x.arc(c,c,28,ca-.55,ca+.55);x.closePath();x.fill();
  x.save();x.translate(c,c);x.rotate(fa+Math.PI/2);x.fillStyle='#e0446c';x.strokeStyle='#fff';x.lineWidth=2;x.lineJoin='round';x.beginPath();x.moveTo(0,-9);x.lineTo(6.5,7);x.lineTo(0,3);x.lineTo(-6.5,7);x.closePath();x.stroke();x.fill();x.restore();
  x.restore();
  /* viền + chữ B (Bắc) */
  x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=3;x.beginPath();x.arc(c,c,c-1.5,0,7);x.stroke();
  const na=-Math.PI/2+rot,nx=c+Math.cos(na)*(c-8),ny=c+Math.sin(na)*(c-8);x.fillStyle='#e0446c';x.beginPath();x.arc(nx,ny,7,0,7);x.fill();x.fillStyle='#fff';x.font='800 9px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('B',nx,ny+.5);
  if(fl>0){pill(fl>=7?'Trong toà nhà':'Tầng '+(fl+1),c,css-12)}else if(plan)pill('Trong nhà',c,css-12);
  box.querySelector('[data-m=rot]').classList.toggle('on',!!MPO.rot);box.querySelector('[data-m=in]').disabled=MPO.z>=MPZ.length-1||plan;box.querySelector('[data-m=out]').disabled=MPO.z<=0||plan}
function mpRot411(){/* xoay để hướng camera nhìn tới nằm phía trên */const fx=-Math.sin(W.yaw),fz=-Math.cos(W.yaw);return -Math.PI/2-Math.atan2(fz,fx)}

/* thay bản đồ mini cũ (bỏ các lớp vẽ chồng của từng mô-đun) */
stepMinimap=function(){mpDraw411()};
W.ticks=W.ticks||[];W.ticks.push(dt=>{if(!W.ready||!LV.me||S.tab!=='house')return;MP.drawT+=dt;if(MP.drawT>.066){MP.drawT=0;try{mpDraw411()}catch(e){console.warn('map411',e)}}
  MP.capT+=dt;if(MP.capT>.35&&mpCapOk411()&&(LV.me.fl||0)<7){MP.capT=0;const big=!!ls.get('mmapBig',false),r=(big?88:56)/(MPZ[MPO.z]*(big?1.1:1))+12;const n=mpNeed411(Math.max(40,r));if(n)mpCap411(n[0],n[1])}});

/* ---------- bản đồ lớn (🗺️) vẽ lại: ảnh chụp + vector, kéo, chụm 2 ngón để phóng ---------- */
function mpCapOk411Sheet(){return W.ready&&!document.hidden&&!W.edit&&!(typeof W48!=='undefined'&&W48.uw)}
bigMap47=function(b){if(!b||b.querySelector('.bm47'))return;const me=LV.me,box=document.createElement('div');box.className='bm47 bm411';
  box.innerHTML=`<canvas></canvas><div class="bm47-t"><button data-z="in" aria-label="Phóng to">➕</button><button data-z="out" aria-label="Thu nhỏ">➖</button><button data-z="me" aria-label="Về chỗ tôi">🎯</button>${ptHere47()?'<button data-z="pt" aria-label="Tới người ấy">💞</button>':''}</div><div class="bm411-k mu sm">🏙️ Ảnh chụp từ trên cao · vùng mờ là nơi chưa đi tới</div><div class="bm47-i mu sm">Kéo để xem, chụm 2 ngón để phóng, chạm một địa điểm để 🧭 chỉ đường hoặc ✨ đi ngay.</div>`;
  b.prepend(box);const cv=box.querySelector('canvas'),info=box.querySelector('.bm47-i'),dpr=Math.min(2.5,devicePixelRatio||1),Wd=Math.max(260,b.clientWidth||340),H=Math.round(Wd*.9);cv.style.width=Wd+'px';cv.style.height=H+'px';cv.width=Wd*dpr;cv.height=H*dpr;
  const V=C47.bm=C47.bm&&Date.now()-C47.bm.t<120000?{...C47.bm,t:Date.now()}:{cx:me.x,cz:me.z,s:Wd/110,t:Date.now()};let sel=null;
  const P=(x,z)=>[Wd/2+(x-V.cx)*V.s,H/2+(z-V.cz)*V.s],Q=(px,py)=>[V.cx+(px-Wd/2)/V.s,V.cz+(py-H/2)/V.s];
  const pts=()=>{const L=[];ZONES.forEach(z=>L.push({x:z.x,z:z.z,ic:z.e,n:z.n,zone:z}));mpMarks411().forEach(m=>{if(m.k!=='zone')L.push({x:m.x,z:m.z,ic:m.e,n:m.n})});
    (W.inter||[]).forEach(i=>{try{if((i.fl||0)!==0||!i.icon||(i.show&&!i.show()))return;if(L.some(q=>q.ic===i.icon&&Math.hypot(q.x-i.x,q.z-i.z)<4))return;L.push({x:i.x,z:i.z,ic:i.icon,n:String(i.label()).slice(0,34)})}catch(e){}});return L};const PL=pts();
  const EM='"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
  const draw=()=>{const x=cv.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);const [x0,z0]=Q(0,0),[x1,z1]=Q(Wd,H);
    x.save();x.translate(Wd/2,H/2);x.scale(V.s,V.s);x.translate(-V.cx,-V.cz);mpBase411(x,V.s,x0-1,z0-1,x1+1,z1+1);
    /* vùng chưa chụp: phủ mờ nhẹ để phân biệt */
    const T=MP.T;x.fillStyle='rgba(255,255,255,.22)';for(let tx=Math.floor(x0/T);tx<=Math.floor(x1/T);tx++)for(let tz=Math.floor(z0/T);tz<=Math.floor(z1/T);tz++)if(!MP.tiles.has(mpKey(tx,tz)))x.fillRect(tx*T,tz*T,T,T);
    if(V.s>3.5){x.strokeStyle='rgba(90,60,50,.55)';x.lineWidth=.15;x.beginPath();(W.walls||[]).forEach(w=>{if(w.fl!==0||w.d410)return;x.moveTo(w.x1,w.z1);x.lineTo(w.x2,w.z2)});x.stroke()}
    if(C47.guide){x.setLineDash([6/V.s,5/V.s]);x.strokeStyle='#ff5f86';x.lineWidth=3/V.s;x.beginPath();x.moveTo(me.x,me.z);x.lineTo(C47.guide.x,C47.guide.z);x.stroke();x.setLineDash([])}
    x.restore();
    try{MOB.list.forEach(m=>{if(m.dead)return;const [a,c]=P(m.x,m.z);x.fillStyle=m.K&&m.K.boss?'#9d0208':'#e63946';x.strokeStyle='#fff';x.lineWidth=1.2;x.beginPath();x.arc(a,c,m.K&&m.K.boss?6:3.5,0,7);x.fill();x.stroke()})}catch(e){}
    const fs=V.s>2.2?17:V.s>1.3?14:12;x.textAlign='center';x.textBaseline='middle';
    PL.forEach(p=>{if(!p.zone&&V.s<1.6)return;const [a,c]=P(p.x,p.z);if(a<-10||a>Wd+10||c<-10||c>H+10)return;if(sel===p){x.fillStyle='rgba(255,95,134,.4)';x.beginPath();x.arc(a,c,fs,0,7);x.fill()}
      x.font=`${p.zone?fs+3:fs}px ${EM}`;x.fillText(p.ic,a,c);
      if(p.zone&&V.s<3.2){x.font='700 10px "Be Vietnam Pro",system-ui,sans-serif';const w=x.measureText(p.n).width+10;x.fillStyle='rgba(43,26,48,.74)';x.beginPath();x.roundRect?x.roundRect(a-w/2,c+fs*.75,w,15,7):x.rect(a-w/2,c+fs*.75,w,15);x.fill();x.fillStyle='#fff';x.fillText(p.n,a,c+fs*.75+8)}});
    if(ptHere47()&&(LV.pt.fl||0)===0){const [a,c]=P(LV.pt.x,LV.pt.z);x.fillStyle='#ff5f86';x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.arc(a,c,9,0,7);x.fill();x.stroke();x.font=`11px ${EM}`;x.fillText('💞',a,c+1)}
    {const [a,c]=P(me.x,me.z);x.save();x.translate(a,c);x.rotate(-me.ry+Math.PI);x.fillStyle='#e0446c';x.strokeStyle='#fff';x.lineWidth=2;x.lineJoin='round';x.beginPath();x.moveTo(0,11);x.lineTo(8,-8);x.lineTo(0,-3);x.lineTo(-8,-8);x.closePath();x.stroke();x.fill();x.restore()}
    if(sel&&sel.free){const [a,c]=P(sel.x,sel.z);x.font=`${fs}px ${EM}`;x.fillText('📌',a,c-8)}
    /* la bàn + thước tỉ lệ */
    x.fillStyle='rgba(43,26,48,.72)';x.beginPath();x.arc(22,22,14,0,7);x.fill();x.fillStyle='#fff';x.font='800 12px system-ui,sans-serif';x.fillText('B',22,23);
    const sm=[5,10,20,50,100,200].find(v=>v*V.s>=50)||200,sw=sm*V.s;x.fillStyle='rgba(255,255,255,.85)';x.fillRect(12,H-22,sw+12,14);x.fillStyle='#2b1a30';x.fillRect(18,H-13,sw,3);x.font='700 9px system-ui,sans-serif';x.textAlign='left';x.fillText(sm+' m',18,H-17);x.textAlign='center'};
  const pick=(px,py)=>{let best=null,bd=22;PL.forEach(p=>{if(!p.zone&&V.s<1.6)return;const [a,c]=P(p.x,p.z),d=Math.hypot(a-px,c-py);if(d<bd){bd=d;best=p}});return best};
  const show=p=>{sel=p;draw();if(!p){info.innerHTML='Kéo để xem, chụm 2 ngón để phóng, chạm một địa điểm để 🧭 chỉ đường hoặc ✨ đi ngay.';return}const d=Math.round(Math.hypot(p.x-me.x,p.z-me.z)),lk=locked47(p.x,p.z);
    info.innerHTML=`<div class="row" style="gap:6px;flex-wrap:wrap"><b>${p.ic||'📌'} ${esc(p.n||'Điểm đã chọn')}</b><span class="mu sm">${d} m</span><span class="sp"></span><button class="btn sm" data-g="go">🧭 Chỉ đường</button><button class="btn ghost sm" data-g="tp" ${lk?'disabled':''}>✨ Đi ngay</button></div>${lk?`<div class="mu sm">${lk}</div>`:''}`;
    info.querySelector('[data-g=go]').onclick=()=>{closeSheet();guide47({x:p.x,z:p.z,fl:0,n:p.n||'điểm đã chọn',e:p.ic||'📌'})};
    const tp=info.querySelector('[data-g=tp]');if(tp)tp.onclick=()=>{if(locked47(p.x,p.z))return;const m=LV.me,a=Math.atan2(m.x-p.x,m.z-p.z)||0,r=p.zone?(p.zone.k==='house'?0:3):1.6;m.fl=0;m.x=p.zone&&p.zone.k==='house'?-2.25:p.x+Math.sin(a)*r;m.z=p.zone&&p.zone.k==='house'?8:p.z+Math.cos(a)*r;m.y=groundY(m.x,m.z,0);W.target=null;closeSheet();livePublish3D(true);sfx('open');haptic(12)}};
  const ptrs=new Map();let drag=null,pinch=null;cv.style.touchAction='none';
  cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});if(ptrs.size===2){const [p1,p2]=[...ptrs.values()];pinch={d:Math.hypot(p1.x-p2.x,p1.y-p2.y),s:V.s};drag=null}else drag={x:e.clientX,y:e.clientY,cx:V.cx,cz:V.cz,m:false}};
  cv.onpointermove=e=>{if(!ptrs.has(e.pointerId))return;ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pinch&&ptrs.size>=2){const [p1,p2]=[...ptrs.values()];V.s=clamp(pinch.s*Math.hypot(p1.x-p2.x,p1.y-p2.y)/Math.max(1,pinch.d),.6,9);draw();return}
    if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>6)drag.m=true;if(drag.m){V.cx=drag.cx-dx/V.s;V.cz=drag.cz-dy/V.s;draw()}};
  const up=e=>{ptrs.delete(e.pointerId);if(pinch){if(ptrs.size<2)pinch=null;drag=null;return}const d=drag;drag=null;if(!d||d.m||e.type!=='pointerup')return;const r=cv.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top,p=pick(px,py);if(p)show(p);else{const [x,z]=Q(px,py);show({x,z,ic:'📌',n:'Điểm đã chọn',free:1})}};
  cv.onpointerup=up;cv.onpointercancel=up;
  cv.onwheel=e=>{e.preventDefault();V.s=clamp(V.s*(e.deltaY>0?.85:1.18),.6,9);draw()};
  box.querySelectorAll('[data-z]').forEach(x=>x.onclick=()=>{const k=x.dataset.z;if(k==='in')V.s=clamp(V.s*1.35,.6,9);if(k==='out')V.s=clamp(V.s/1.35,.6,9);if(k==='me'){V.cx=me.x;V.cz=me.z}if(k==='pt'){closeSheet();guidePt47();return}draw()});
  draw();
  /* chụp thêm các ô quanh mình (tới 120 m), làm dần để không giật; ô chụp từ xa sẽ được chụp lại khi tới gần */
  let n=0;const more=()=>{if(!document.body.contains(cv)||n>24||!mpCapOk411Sheet())return;const t=mpNeed411(120);if(!t||t[2]>1e4)return;n++;if(mpCap411(t[0],t[1],t[2]>70))draw();setTimeout(more,80)};setTimeout(more,200)};
