/* ================= 4.8: 🛣️ Cao tốc vành đai · 🚇 Tàu điện ngầm · 💎 50 viên ngọc · bản đồ =================
   Cao tốc trên cao 8 m chạy vòng quanh toàn bộ bản đồ (≈ 840 m), 3 làn, có xe chạy, 4 nút giao (lên/xuống dốc).
   Tàu ngầm nối 6 ga ở các khu xa. 50 viên ngọc giấu khắp nơi — sổ tay theo khu, dò ngọc, thưởng mốc. */
const HW48={x0:-70,x1:66,z0:-56,z1:212,r:14,y:8,hw:6,P:null,L:0};
const HWG48=[{k:'n',n:'Bắc · Biệt thự',side:0,off:[-44,-12],on:[-4,28],c:-47.4},{k:'e',n:'Đông · Bãi biển',side:1,off:[-30,2],on:[10,42],c:57.4},{k:'s',n:'Nam · Khu vui chơi',side:2,off:[50,18],on:[10,-22],c:203.4},{k:'w',n:'Tây · Khu đô thị',side:3,off:[150,118],on:[110,78],c:-61.4}];
/* đường tâm: lấy mẫu ~0.5 m, chiều kim đồng hồ (nhìn từ trên) */
function hwPath48(){const H=HW48,{x0,x1,z0,z1,r}=H,X=[],Z=[];const ln=(ax,az,bx,bz)=>{const L=Math.hypot(bx-ax,bz-az),n=Math.ceil(L/.5);for(let i=0;i<n;i++){X.push(ax+(bx-ax)*i/n);Z.push(az+(bz-az)*i/n)}};
  const arc=(cx,cz,a0,a1)=>{const n=Math.ceil(r*Math.abs(a1-a0)/.5);for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/n;X.push(cx+Math.cos(a)*r);Z.push(cz+Math.sin(a)*r)}};
  ln(x0+r,z0,x1-r,z0);arc(x1-r,z0+r,-PI48/2,0);ln(x1,z0+r,x1,z1-r);arc(x1-r,z1-r,0,PI48/2);ln(x1-r,z1,x0+r,z1);arc(x0+r,z1-r,PI48/2,PI48);ln(x0,z1-r,x0,z0+r);arc(x0+r,z0+r,PI48,PI48*1.5);
  const n=X.length,S=new Float32Array(n+1),HD=new Float32Array(n);for(let i=1;i<=n;i++)S[i]=S[i-1]+Math.hypot(X[i%n]-X[i-1],Z[i%n]-Z[i-1]);for(let i=0;i<n;i++){const a=(i-1+n)%n,b=(i+1)%n;HD[i]=Math.atan2(X[b]-X[a],Z[b]-Z[a])}
  H.P={X,Z,S,HD,n};H.L=S[n]}
function hwAt48(s,lat=0,out){const P=HW48.P,L=HW48.L;s=((s%L)+L)%L;let lo=0,hi=P.n;while(hi-lo>1){const m=(lo+hi)>>1;if(P.S[m]<=s)lo=m;else hi=m}const i=lo,j=(i+1)%P.n,f=(s-P.S[i])/((P.S[i+1]-P.S[i])||1);
  let h0=P.HD[i],h1=P.HD[j];let dh=h1-h0;while(dh>PI48)dh-=2*PI48;while(dh<-PI48)dh+=2*PI48;const hd=h0+dh*f,x=P.X[i]+(P.X[j]-P.X[i])*f,z=P.Z[i]+(P.Z[j]-P.Z[i])*f;
  const o=out||{};o.x=x-Math.cos(hd)*lat;o.z=z+Math.sin(hd)*lat;o.hd=hd;return o}
/* tìm s gần một điểm (dùng cho nút giao) */
function hwNear48(x,z){const P=HW48.P;let b=0,bd=1e9;for(let i=0;i<P.n;i+=2){const d=(P.X[i]-x)**2+(P.Z[i]-z)**2;if(d<bd){bd=d;b=i}}return P.S[b]}
/* dốc của nút giao: điểm chân/đỉnh theo cạnh */
function rampPts48(G,which){const [a,b]=G[which];const P=(t,y)=>G.side===0?[t,G.c,y]:G.side===1?[G.c,t,y]:G.side===2?[t,G.c,y]:[G.c,t,y];return which==='on'?[P(a,0),P(b,HW48.y)]:[P(a,HW48.y),P(b,0)]}
function laneTex48(){return canvasPat(128,64,(x,w,h)=>{x.fillStyle='#3d424b';x.fillRect(0,0,w,h);for(let i=0;i<500;i++){x.fillStyle=`rgba(255,255,255,${Math.random()*.06})`;x.fillRect(Math.random()*w,Math.random()*h,1,1)}
  x.fillStyle='#f1faee';x.fillRect(4,0,3,h);x.fillRect(w-7,0,3,h);x.fillStyle='#ffd166';[w/3,w*2/3].forEach(X=>{x.fillRect(X-1.5,0,3,h*.55)})})}
function buildRoad48(){hwPath48();const g=grp48('hw'),P=HW48.P,H=HW48,step=4;const T=[],B=[],R=[];const tm=new THREE.MeshToonMaterial({map:laneTex48(),gradientMap:gradMap()});tm.map.wrapT=THREE.RepeatWrapping;
  const pts=[];for(let s=0;s<=H.L+.01;s+=step)pts.push(hwAt48(Math.min(s,H.L-.001)));pts.push(pts[0]);
  /* mặt đường + thân + lan can (dải theo đường tâm) */
  const mk=(f)=>{const Pp=[],U=[],I=[];pts.forEach((p,i)=>{f(p,i,Pp,U);if(i){const k=i*2;I.push(k-2,k-1,k,k-1,k+1,k)}});const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(Pp,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));geo.setIndex(I);geo.computeVertexNormals();geo.computeBoundingSphere();return geo};
  const R6=(p,l,y,Pp)=>{Pp.push(p.x-Math.cos(p.hd)*l,y,p.z+Math.sin(p.hd)*l)};
  const top=new THREE.Mesh(mk((p,i,Pp,U)=>{R6(p,H.hw,H.y,Pp);R6(p,-H.hw,H.y,Pp);U.push(1,i*step/8,0,i*step/8)}),tm);top.receiveShadow=true;g.add(top);
  const bm=M('#c9ced6');[[H.hw,H.y,H.hw,H.y-.9],[-H.hw,H.y-.9,-H.hw,H.y],[H.hw,H.y-.9,-H.hw,H.y-.9]].forEach(([l1,y1,l2,y2])=>{const m=new THREE.Mesh(mk((p,i,Pp,U)=>{R6(p,l1,y1,Pp);R6(p,l2,y2,Pp);U.push(0,0,1,0)}),bm);m.material.side=THREE.DoubleSide;g.add(m)});
  const rm=new THREE.MeshToonMaterial({color:'#eef0f3',gradientMap:gradMap(),side:THREE.DoubleSide});[H.hw,-H.hw].forEach(l=>{const m=new THREE.Mesh(mk((p,i,Pp,U)=>{R6(p,l,H.y+.95,Pp);R6(p,l,H.y,Pp);U.push(0,0,1,0)}),rm);g.add(m)});
  const st=new THREE.MeshBasicMaterial({color:'#ff5f86'});[H.hw-.02,-H.hw+.02].forEach(l=>{const m=new THREE.Mesh(mk((p,i,Pp,U)=>{R6(p,l,H.y+.62,Pp);R6(p,l,H.y+.5,Pp);U.push(0,0,1,0)}),st);m.material.side=THREE.DoubleSide;g.add(m)});
  /* trụ đỡ (bỏ chỗ cầu, bến thuyền, đường mòn) */
  const pil=[];for(let s=6;s<H.L;s+=16){const p=hwAt48(s);if(p.x>60&&p.z>74&&p.z<86)continue;if(p.x>60&&Math.abs(p.z-168)<4)continue;if(p.x<-66&&typeof path48==='function'&&path48(p.x,p.z)<3)continue;if(Math.abs(p.x)<9&&p.z<-50)continue;pil.push(p)}
  const pm=inst48(cyl(.75,.95,1,10),'#c9ced6',pil.length,g),cap=inst48(rbox(9,.7,1.6,.06,1),'#b8bec7',pil.length,g);W48.hwPil=[];
  pil.forEach((p,i)=>{const gy=Math.max(-2,(groundY(p.x,p.z,0)||0));const h=H.y-.9-gy+.5;setI48(pm,i,p.x,gy+h/2-.3,p.z,0,1,h);setI48(cap,i,p.x,H.y-1.15,p.z,p.hd+PI48/2);W48.hwPil.push([p.x,p.z]);if(ok48(p.x,p.z))W.circles.push({x:p.x,z:p.z,r:1,fl:0})});
  /* đèn cao tốc */
  const lp=[];for(let s=0;s<H.L;s+=36)lp.push(hwAt48(s,-H.hw+.3));const lpm=inst48(cyl(.07,.1,4,6),'#3a3f48',lp.length,g),lh=inst48(rbox(1.2,.12,.35,.03,1),CITY.lampMat||M('#ffffff'),lp.length,g);lh.castShadow=false;
  lp.forEach((p,i)=>{setI48(lpm,i,p.x,H.y+2,p.z);const ax=-Math.cos(p.hd)*.55,az=Math.sin(p.hd)*.55;setI48(lh,i,p.x+ax,H.y+4,p.z+az,p.hd+PI48/2)});
  /* nút giao: dốc lên/xuống + trạm thu phí */
  HWG48.forEach(G=>{['off','on'].forEach(w=>{const [a,b]=rampPts48(G,w),dx=b[0]-a[0],dz=b[2]-a[2],L=Math.hypot(dx,dz),ry=Math.atan2(dx,dz),n=8;
      for(let i=0;i<n;i++){const f0=i/n,f1=(i+1)/n,y0=a[1]+(b[1]-a[1])*f0,y1=a[1]+(b[1]-a[1])*f1,xm=a[0]+dx*(f0+f1)/2,zm=a[2]+dz*(f0+f1)/2,sl=bx48(5,.5,L/n+.05,'#4b4f58',xm,(y0+y1)/2-.25,zm,g,ry);sl.rotation.x=-Math.atan2(y1-y0,L/n);sl.rotation.order='YXZ';
        [-2.45,2.45].forEach(o=>{const k=bx48(.2,.7,L/n+.05,'#eef0f3',xm-Math.cos(ry)*o,(y0+y1)/2+.35,zm+Math.sin(ry)*o,g,ry);k.rotation.order='YXZ';k.rotation.x=sl.rotation.x});
        const ym=(y0+y1)/2;if(ym>1.4&&i%2===0)cy48(.4,.5,ym-.3,'#c9ced6',xm,(ym-.3)/2,zm,g,8)}
      /* chặn đi bộ dưới phần dốc thấp */
      const lo=w==='on'?a:b,hi=w==='on'?b:a,f=2.4/HW48.y,cx=lo[0]+(hi[0]-lo[0])*f/2,cz=lo[2]+(hi[2]-lo[2])*f/2,hl=L*f/2,hwid=2.6;
      if(G.side%2===0)box48(Math.min(lo[0],lo[0]+(hi[0]-lo[0])*f),Math.max(lo[0],lo[0]+(hi[0]-lo[0])*f),cz-hwid,cz+hwid);else box48(cx-hwid,cx+hwid,Math.min(lo[2],lo[2]+(hi[2]-lo[2])*f),Math.max(lo[2],lo[2]+(hi[2]-lo[2])*f))});
    const bt=boothPos48(G),bg=new THREE.Group();bg.position.set(bt.x,0,bt.z);g.add(bg);bx48(1.6,2.4,1.6,'#ffd166',0,1.2,0,bg);bx48(2.4,.25,2.4,'#e63946',0,2.5,0,bg);const bar=bx48(.1,.1,3.2,'#e63946',1.1,1,0,bg);bar.userData.dyn=1;G.bar=bar;
    sign48(`🛣️ Cao tốc · ${G.n}`,bt.x,3.6,bt.z,.42,g);col48(bt.x,bt.z,1);G.bt=bt});
  W48.q.push(()=>mergeStatic([g],g));
  buildHwCars48(g);
  HWG48.forEach(G=>W.inter.push({id:'hw48_'+G.k,x:G.bt.x,z:G.bt.z,fl:0,r:3.4,label:()=>!open48('hw')?'🏗️ Cao tốc đang xây':LV.me&&LV.me.act==='car'?`🛣️ Lên cao tốc (${G.n})`:'🛣️ Cao tốc — lên xe 🚗 trước',icon:'🛣️',act:()=>hwEnter48(G)}))}
function boothPos48(G){const t=(G.off[1]+G.on[0])/2;return G.side%2===0?{x:t,z:G.c}:{x:G.c,z:t}}

/* ---------- xe chạy trên cao tốc ---------- */
function buildHwCars48(g){const n=traf424()>1?(quality()==='low'?8:15):(quality()==='low'?3:5),body=inst48(rbox(1.8,.62,4.1,.14,1),new THREE.MeshPhongMaterial({color:'#ffffff',shininess:70}),n,g),cab=inst48(rbox(1.56,.55,2.1,.16,1),new THREE.MeshPhongMaterial({color:'#24303f',shininess:90}),n,g);
  const C=['#e63946','#f1faee','#457b9d','#ffb703','#2a9d8f','#8d99ae','#ff8fab','#1d3557','#fb8500','#6a4c93','#06d6a0','#ffffff'];W48.hwc={body,cab,L:[]};for(let i=0;i<n;i++){body.setColorAt(i,new THREE.Color(C[i%C.length]));W48.hwc.L.push({s:HW48.L*i/n,ln:i%3,lat:[3.9,0,-3.9][i%3],v:18+Math.random()*10,vm:20+Math.random()*12})}body.instanceColor.needsUpdate=true}
const HWLN48=[3.9,0,-3.9];
function stepHwCars48(dt){const C=W48.hwc;if(!C)return;const me=LV.me,mh=W.hw48,o={};C.L.forEach((c,i)=>{let vt=c.vm;C.L.forEach(d=>{if(d===c||d.ln!==c.ln)return;let a=d.s-c.s;if(a<0)a+=HW48.L;if(a<14)vt=Math.min(vt,d.v*(a<7?.6:1))});
    if(mh&&mh.ln===c.ln){let a=mh.s-c.s;if(a<0)a+=HW48.L;if(a<12)vt=Math.min(vt,mh.v*.9)}if(vt<c.vm*.6&&Math.random()<dt*.6){const nl=clamp(c.ln+(Math.random()<.5?-1:1),0,2);if(!C.L.some(d=>d!==c&&d.ln===nl&&Math.abs(d.s-c.s)<16))c.ln=nl}
    c.v+=(vt-c.v)*Math.min(1,dt*1.4);c.s=(c.s+c.v*dt)%HW48.L;c.lat+=(HWLN48[c.ln]-c.lat)*Math.min(1,dt*1.6);hwAt48(c.s,c.lat,o);setI48(C.body,i,o.x,HW48.y+.6,o.z,o.hd);setI48(C.cab,i,o.x,HW48.y+1.15,o.z-0,o.hd);});C.body.instanceMatrix.needsUpdate=true;C.cab.instanceMatrix.needsUpdate=true}

/* ---------- lái trên cao tốc ---------- */
function hwEnter48(G){const me=LV.me;if(!open48('hw')){openBuild48('hw');return}if(!me||me.act!=='car'){toast('🚗 Lên xe trước rồi vào cao tốc nhé (nút 🚗 hoặc phím C)');return}
  const [a,b]=rampPts48(G,'on'),s=hwNear48(b[0],b[2]);W.hw48={mode:'up',pts:[[G.bt.x,0,G.bt.z],a,b],k:0,s,ln:0,lat:HWLN48[0],v:12,G,exit:null,hud:null};animBar48(G);sfx('coin');toast(`🛣️ Vào cao tốc · ${G.n} — giữ ⬆️ tăng tốc, ◀ ▶ đổi làn`)}
function animBar48(G){if(!G.bar)return;const t0=performance.now();const an=()=>{const k=Math.min(1,(performance.now()-t0)/500);G.bar.rotation.x=k*1.3;if(k<1)requestAnimationFrame(an);else setTimeout(()=>{G.bar.rotation.x=0},2500)};an()}
function hwScript48(dt,H){const P=H.pts,seg=[];let L=0;for(let i=1;i<P.length;i++){const d=Math.hypot(P[i][0]-P[i-1][0],P[i][2]-P[i-1][2]);seg.push(d);L+=d}H.k=Math.min(L,H.k+dt*Math.max(8,H.v));let r=H.k,i=0;while(i<seg.length-1&&r>seg[i]){r-=seg[i];i++}
  const f=Math.min(1,r/seg[i]),a=P[i],b=P[i+1];return {x:a[0]+(b[0]-a[0])*f,y:a[1]+(b[1]-a[1])*f,z:a[2]+(b[2]-a[2])*f,hd:Math.atan2(b[0]-a[0],b[2]-a[2]),done:H.k>=L}}
function hwStep48(dt){const me=LV.me,o=W.meObj,H=W.hw48;if(!H||me.act!=='car'){W.hw48=null;return}
  if(H.last&&Math.hypot(me.x-H.last.x,me.z-H.last.z)>15){W.hw48=null;hwHud48(false);me.y=groundY(me.x,me.z,0);me.seatY=null;return}
  let mx=W.joy.x,mz=W.joy.y;const K=W.keys;if(K.KeyW||K.ArrowUp)mz=-1;if(K.KeyS||K.ArrowDown)mz=1;let p;
  if(H.mode==='up'||H.mode==='down'){p=hwScript48(dt,H);if(p.done){if(H.mode==='up'){H.mode='run';H.s=hwNear48(p.x,p.z);H.lat=8.6}else{W.hw48=null;hwHud48(false);me.y=0;me.seatY=null;W.carV=4;onceDay('hw48',()=>{addCoins(20);toast('🛣️ Chuyến cao tốc đầu tiên hôm nay +20🪙')});livePublish3D(true);return}}}
  if(H.mode==='run'){const vmax=(W.run||K.ShiftLeft?40:34);let vt=mz<-.3?vmax:mz>.3?4:24;W48.hwc&&W48.hwc.L.forEach(c=>{if(c.ln!==H.ln)return;let a=c.s-H.s;if(a<0)a+=HW48.L;if(a<11){vt=Math.min(vt,c.v*.95);if(a<6&&!H.warn){H.warn=1;toast('🚙 Xe phía trước — đổi làn ◀ ▶ để vượt');setTimeout(()=>H.warn=0,6000)}}});
    H.v+=(vt-H.v)*Math.min(1,dt*(vt>H.v?.55:1.8));if(Math.abs(mx)>.55&&!H.lc){H.ln=clamp(H.ln+(mx>0?-1:1),0,2);H.lc=1;sfx('tap')}if(Math.abs(mx)<.3)H.lc=0;if(K.KeyA||K.ArrowLeft){if(!H.lk){H.ln=clamp(H.ln+1,0,2);H.lk=1}}else if(K.KeyD||K.ArrowRight){if(!H.lk){H.ln=clamp(H.ln-1,0,2);H.lk=1}}else H.lk=0;
    H.s=(H.s+H.v*dt)%HW48.L;H.lat+=(HWLN48[H.ln]-H.lat)*Math.min(1,dt*2.4);const q=hwAt48(H.s,H.lat);p={x:q.x,y:HW48.y,z:q.z,hd:q.hd};
    if(H.exit){const G=H.exit,[a]=rampPts48(G,'off'),se=hwNear48(a[0],a[2]);let d=se-H.s;if(d<0)d+=HW48.L;if(d<2.5||d>HW48.L-3){const [,b]=rampPts48(G,'off');H.mode='down';H.k=0;H.pts=[[p.x,HW48.y,p.z],a,b,[G.bt.x+(G.side%2===0?(G.side===0?3:-3):0),0,G.bt.z+(G.side%2?(G.side===1?3:-3):0)]];H.exit=null;sfx('tap')}}}
  me.x=p.x;me.z=p.z;me.y=p.y;me.seatY=p.y;me.ry=p.hd;me.vx=Math.sin(p.hd)*H.v;me.vz=Math.cos(p.hd)*H.v;me.moving=true;H.last={x:me.x,z:me.z};W.carV=H.v*3.9/7;
  o.position.set(me.x,me.y,me.z);o.rotation.y=me.ry;animChar(o,'car',W.t);W.px=me.x;W.pz=me.z;livePublish3D(false);p2pPos();hwHud48(true)}
function hwNextExit48(){const H=W.hw48;let b=null,bd=1e9;HWG48.forEach(G=>{const [a]=rampPts48(G,'off');let d=hwNear48(a[0],a[2])-H.s;if(d<0)d+=HW48.L;if(d<bd){bd=d;b=G}});return [b,bd]}
function hwHud48(on){const w=W.wrap;if(!w)return;let el=w.querySelector('#hw48');if(!on){if(el)el.remove();return}const H=W.hw48;if(!el){el=document.createElement('div');el.id='hw48';el.className='hw48';w.appendChild(el);
    el.addEventListener('click',e=>{const b=e.target.closest('[data-hw]');if(!b||!W.hw48)return;const k=b.dataset.hw,H=W.hw48;if(k==='l')H.ln=clamp(H.ln+1,0,2);if(k==='r')H.ln=clamp(H.ln-1,0,2);if(k==='x'){const [G]=hwNextExit48();H.exit=G;toast(`↘ Sẽ rẽ ra ${G.n}`)}haptic(8);sfx('tap')})}
  if(performance.now()-(H.hT||0)<200)return;H.hT=performance.now();const [G,d]=hwNextExit48();
  el.innerHTML=`<span class="sp">🛣️ Làn <b>${H.ln+1}</b>/3</span><span class="nx">${H.mode==='run'?(H.exit?`↘ Ra ${esc(H.exit.n)}`:`Lối ra ${esc(G.n)} · ${Math.round(d)} m`):H.mode==='up'?'⬆️ Lên dốc…':'↘ Xuống dốc…'}</span><button data-hw="l" aria-label="Sang trái">◀</button><button data-hw="r" aria-label="Sang phải">▶</button><button data-hw="x" ${H.exit||H.mode!=='run'?'disabled':''}>↘ Rời</button>`}
(function(){const _e=exitCar;exitCar=function(){if(W.hw48){toast('🛣️ Không dừng xe trên cao tốc — bấm ↘ Rời để ra ở lối gần nhất');return}return _e.apply(this,arguments)}})();
(function(){const _g=gotoZone;gotoZone=function(){if(W.hw48){W.hw48=null;hwHud48(false)}return _g.apply(this,arguments)}})();

/* ---------- 🚇 tàu điện ngầm ---------- */
const SUB48=[{k:'c',n:'Ga Khu đô thị',x:12,z:139.5},{k:'m',n:'Ga Biệt thự',x:-14,z:20,cand:[[-14,20],[14,20],[-30,30],[30,22],[-40,12]]},{k:'f',n:'Ga Khu vui chơi',x:4,z:192},{k:'w',n:'Ga Núi Tuyết',x:-66,z:46,lk:'west'},{k:'cp',n:'Ga Cắm trại · Đền cổ',x:-96,z:134,lk:'west'},{k:'i',n:'Ga Đảo núi lửa',x:113,z:70,lk:'isl'}];
function freeAt48(x,z,r=2.4){if(typeof inHouseXZ==='function'&&inHouseXZ(x,z))return false;if(typeof POOL!=='undefined'&&x>POOL.x0-2&&x<POOL.x1+2&&z>POOL.z0-2&&z<POOL.z1+2)return false;
  for(const c of W.circles){if((c.fl||0)!==0)continue;if(c.box){if(x>c.box.x0-r&&x<c.box.x1+r&&z>c.box.z0-r&&z<c.box.z1+r)return false;continue}if(Math.hypot(c.x-x,c.z-z)<c.r+r)return false}
  for(const w of W.walls){if(w.fl!==0)continue;const dx=w.x2-w.x1,dz=w.z2-w.z1,t=clamp(((x-w.x1)*dx+(z-w.z1)*dz)/((dx*dx+dz*dz)||1),0,1);if(Math.hypot(x-w.x1-dx*t,z-w.z1-dz*t)<r)return false}return true}
function spot48(x,z,r=2.4,max=10){if(freeAt48(x,z,r))return [x,z];for(let d=1;d<=max;d+=1)for(let a=0;a<8;a++){const X=x+Math.cos(a*PI48/4)*d,Z=z+Math.sin(a*PI48/4)*d;if(ok48(X,Z)&&freeAt48(X,Z,r))return [X,Z]}return [x,z]}
function buildSub48(){const g=grp48('sub');SUB48.forEach(s=>{if(s.cand){for(const [x,z] of s.cand){if(freeAt48(x,z,2.6)){s.x=x;s.z=z;break}}}else{const [x,z]=spot48(s.x,s.z,2.2,6);s.x=x;s.z=z}const y=groundY(s.x,s.z,0)||0,o=new THREE.Group();o.position.set(s.x,y,s.z);g.add(o);
    bx48(3,.12,3.6,'#3a3f48',0,.06,0,o);bx48(2.2,.05,2.8,'#111418',0,.13,.2,o);[[-1.45,-1.7],[1.45,-1.7],[-1.45,1.7],[1.45,1.7]].forEach(([a,b])=>cy48(.05,.05,2.5,'#9aa0a8',a,1.25,b,o,6));
    const gl=bx48(3.2,.1,3.9,new THREE.MeshPhongMaterial({color:'#bfe3ff',transparent:true,opacity:.5,shininess:90}),0,2.55,0,o);gl.castShadow=false;bx48(3.2,.5,.12,'#1d4ed8',0,2.9,-1.95,o);
    const sg=sign48('Ⓜ️ '+s.n,0,3.6,0,.42,o);box48(s.x-1.5,s.x+1.5,s.z-1.8,s.z+.6);
    W.inter.push({id:'sub48_'+s.k,x:s.x,z:s.z+1.6,fl:0,r:2.4,label:()=>'🚇 Tàu điện ngầm',icon:'🚇',act:()=>openSub48(s.k)})});W48.q.push(()=>mergeStatic([g],g))}
function openSub48(from){const L=SUB48.filter(s=>s.k!==from);openSheet('🚇 Tàu điện ngầm Đôi Ta',`<p class="mu sm" style="margin:0">Miễn phí · nối các khu xa trong 3 giây</p><div class="ixg">${L.map(s=>{const lk=s.lk&&!open48(s.lk);return `<button class="btn ghost" data-sb="${s.k}" ${lk?'disabled':''}>Ⓜ️ ${s.n}${lk?'<br><span class="mu sm">🏗️ đang xây</span>':''}</button>`}).join('')}</div>`,
  b=>b.querySelectorAll('[data-sb]').forEach(x=>x.onclick=()=>{const s=SUB48.find(q=>q.k===x.dataset.sb);closeSheet();subRide48(s)}))}
function subRide48(s){const o=document.createElement('div');o.className='sub48';o.innerHTML=`<div class="t">${'<i></i>'.repeat(9)}</div><b>🚇 Đang tới ${esc(s.n)}…</b>`;document.body.appendChild(o);requestAnimationFrame(()=>o.classList.add('on'));
  for(let i=0;i<10;i++)tone(70+i%2*6,.22,'sawtooth',.012,i*.24);tone(880,.12,'sine',.03,2);tone(660,.16,'sine',.03,2.15);
  setTimeout(()=>{const me=LV.me;if(me){if(me.act)standUp();me.fl=0;me.x=s.x;me.z=s.z+2.6;me.y=groundY(me.x,me.z,0);W.target=null;livePublish3D(true)}},1300);setTimeout(()=>{o.classList.remove('on');setTimeout(()=>o.remove(),400);toast(`🚇 Đã tới ${s.n}`)},2500)}

/* ---------- 💎 50 viên ngọc ---------- */
const GEM48=[['m',-30,-50],['m',44,-40],['m',56,12],['m',-52,2],['m',-8,52],['m',-46,46],['m',16,-30],['m',46,-58],['m',-58,-58],['m',58,54],
  ['c',-58,60],['c',58,74],['c',-11,102],['c',57,112],['c',-58,135],['c',12,121],['c',44,103],['c',-20,84],['c',24,135],['c',-30,112],
  ['s',-55,140],['s',55,140],['s',-6,204],['s',58,200],['s',2,160],['s',-28,148],
  ['w',-116,-6],['w',-137,25],['w',-102,-42],['w',-142,-44],['w',-98,-2],['w',-114.5,76],['w',-118,94],['w',-85,0,'sbr'],['w',-97,125],['w',-126,158],['w',-131,170],['w',-66.5,77],['w',-140,120],['w',-146,190],
  ['i',139.8,88],['i',124,42],['i',129,37],['i',103,69],['i',114,95],['i',152,82],['i',128,108],['i',110,60]];
const GZN48={m:'🏡 Quanh nhà',c:'🏙️ Khu đô thị',s:'🎡 Phía Nam',w:'⛰️ Miền Tây',i:'🌋 Đảo',x:'✨ Bí mật'};
function gemList48(){return W48.gemL||[]}
function buildGems48(){const L=[];GEM48.forEach(([z,x,zz,sp],i)=>{let X=x,Z=zz;if(sp==='sbr'){X=SBR48.x;Z=(SBR48.z0+SBR48.z1)/2}else if(z!=='i'||Math.hypot(x-LAG48.x,zz-LAG48.z)>LAG48.r){const [a,b]=spot48(x,zz,.9,8);X=a;Z=b}L.push({id:'g'+i,z,x:X,zz:Z,fl:0})});
  (W48.gemX||[]).forEach((e,i)=>L.push({id:'x'+i,z:'x',x:e[0],zz:e[1],fl:e[2],y:e[3]}));W48.gemL=L;const m=new THREE.InstancedMesh(new THREE.OctahedronGeometry(.3,0),new THREE.MeshPhongMaterial({color:'#ffffff',emissive:new THREE.Color('#5a3d7a'),shininess:120,specular:new THREE.Color('#ffffff')}),L.length);
  m.frustumCulled=false;m.userData.dyn=1;W.scene.add(m);const C={m:'#ff5f86',c:'#4cc9f0',s:'#ffd166',w:'#b8f2e6',i:'#ff7a2a',x:'#c77dff'};L.forEach((g,i)=>{g.y0=g.y!=null?g.y:(groundY(g.x,g.zz,g.fl)||0)+.75;m.setColorAt(i,new THREE.Color(C[g.z]))});m.instanceColor.needsUpdate=true;W48.gem=m}
function gemsMine48(){return new Set((((S.state||{}).gem48||{})[S.me])||[])}
function gemTick48(dt){const m=W48.gem;if(!m)return;const me=LV.me,got=W48.gemGot||(W48.gemGot=gemsMine48()),L=gemList48();let near=null;
  L.forEach((g,i)=>{if(got.has(g.id)){setI48(m,i,0,-99,0,0,0);return}const b=Math.sin(W.t*2+i)*.12;setI48(m,i,g.x,g.y0+b,g.zz,W.t*1.6+i,1,1.3);
    if(me&&(me.fl||0)===g.fl&&Math.abs(me.x-g.x)<1.3&&Math.abs(me.z-g.zz)<1.3&&Math.abs((me.y||0)+.8-g.y0)<2.2)near=g});m.instanceMatrix.needsUpdate=true;
  if(near)gemGet48(near)}
function gemGet48(g){const got=W48.gemGot;got.add(g.id);const arr=[...got];setState({gem48:{[S.me]:arr}});const n=arr.length;addCoins(10);sfx('coin');tone(1320,.1,'sine',.05);tone(1760,.14,'sine',.05,.1);haptic(12);try{puff(g.x,g.y0,g.zz,'✨',5,.4)}catch(e){}
  let msg=`💎 Ngọc ${n}/${gemList48().length} · ${GZN48[g.z]} +10🪙`;if(n%10===0){setState({gems:(S.state.gems||0)+1},{silent:true});renderTop();msg+=' · mốc '+n+' +1💎';fireworks(2)}if(n===gemList48().length){setState({gems:(S.state.gems||0)+10},{silent:true});renderTop();msg='🏆 Đủ 50 viên ngọc! Danh hiệu Nhà thám hiểm +10💎';fireworks(6)}toast(msg)}
function openGems48(){const got=gemsMine48(),L=gemList48(),pg=(((S.state||{}).gem48||{})[partner()])||[];const by={};L.forEach(g=>{by[g.z]=by[g.z]||[0,0];by[g.z][1]++;if(got.has(g.id))by[g.z][0]++});
  openSheet('💎 Sổ tay thám hiểm',`<p class="mu sm" style="margin:0">Ngọc giấu khắp bản đồ — đi ngang qua là nhặt. Mỗi viên +10🪙, mỗi mốc 10 viên +1💎, đủ ${L.length} viên +10💎.</p>
    <div class="bar48"><i style="width:${got.size/L.length*100}%"></i></div><p style="margin:0"><b>${got.size}/${L.length}</b> viên · ${esc(charLabel(partner()))}: ${pg.length} viên</p>
    <div class="gz48">${Object.entries(GZN48).filter(([k])=>by[k]).map(([k,n])=>`<div><span>${n}</span><b>${by[k][0]}/${by[k][1]}</b></div>`).join('')}</div>
    <div class="ixg"><button class="btn" id="gm48s">📡 Dò viên gần nhất (20 🪙)</button></div>`,b=>{$('#gm48s').onclick=()=>{const me=LV.me;if(!me||!W.ready){toast('Mở Biệt thự 3D trước nhé');return}let best=null,bd=1e9;L.forEach(g=>{if(got.has(g.id)||g.fl!==(me.fl||0))return;const d=Math.hypot(g.x-me.x,g.zz-me.z);if(d<bd){bd=d;best=g}});
      if(!best){toast('Đã nhặt hết ngọc quanh đây 🎉');return}if(!spend(20))return;closeSheet();if(typeof guide47==='function')guide47({x:best.x,z:best.zz,n:'💎 Viên ngọc',e:'💎'});toast(`📡 Có ngọc cách ${Math.round(bd)} m — theo mũi tên nhé`)}})}

/* ---------- bản đồ lớn & bản đồ nhỏ ---------- */
function bmDraw48(x,P,s){const rect=(x0,z0,x1,z1,f)=>{const [a,c]=P(x0,z0),[b,d]=P(x1,z1);x.fillStyle=f;x.fillRect(a,c,b-a,d-c)},circ=(cx,cz,r,f)=>{const [a,c]=P(cx,cz);x.fillStyle=f;x.beginPath();x.arc(a,c,r*s,0,7);x.fill()};
  rect(62.4,-70,240,230,'#7cc4e8');rect(61.5,-62,64.6,206,'#f2dca8');rect(-150,-62,-60,206,open48('west')?'#8fcf7a':'rgba(143,207,122,.55)');
  circ(-116,-6,22,'#d9dee6');circ(-116,-6,12,'#ffffff');circ(-137,25,9,'#e9edf2');rect(-150,55,-120.5,97,'#9a9184');circ(WF48.px,WF48.pz,WF48.pr,'#5cc3ea');
  x.strokeStyle='#5cc3ea';x.lineWidth=Math.max(2,4.2*s);x.beginPath();for(let X=-110;X<=-65;X+=3){const [a,c]=P(X,sz48(X));X===-110?x.moveTo(a,c):x.lineTo(a,c)}x.stroke();
  circ(CAMP48.x,CAMP48.z,8,'#c9a46b');rect(TMP48.x0,TMP48.z0,TMP48.x1,TMP48.z1,'#b5ad9c');
  circ(ISL48.x,ISL48.z,ISL48.r,'#f2dca8');circ(ISL48.x,ISL48.z,24,'#7cc96b');circ(VOL48.x,VOL48.z,12,'#6d5a52');circ(VOL48.x,VOL48.z,3.6,'#ff6b1a');circ(LAG48.x,LAG48.z,LAG48.r,'#56b8d8');
  rect(58,77,100,83,open48('isl')?'#8d99ae':'rgba(141,153,174,.5)');rect(-60,136,60,206,'#d9dce1');
  if(typeof PL48!=='undefined')PL48.forEach(r=>rect(r[0],r[1],r[2],r[3],r[4]));
  if(HW48.P){x.strokeStyle=open48('hw')?'rgba(70,76,88,.85)':'rgba(70,76,88,.4)';x.lineWidth=Math.max(2,10*s);x.beginPath();for(let i=0;i<HW48.P.n;i+=6){const [a,c]=P(HW48.P.X[i],HW48.P.Z[i]);i?x.lineTo(a,c):x.moveTo(a,c)}x.closePath();x.stroke()}}
(function(){if(typeof stepMinimap!=='function')return;const _m=stepMinimap;stepMinimap=function(){_m();const cv=W.wrap&&W.wrap.querySelector('#mmap'),me=LV.me;if(!cv||cv.hidden||!me||!W48.ready||(me.fl||0)!==0)return;
  if(Math.abs(me.x)<50&&me.z<126&&me.z>-50)return;const x=cv.getContext('2d'),sc=ls.get('mmapBig',false)?4:6,P=(a,b)=>[110+(a-me.x)*sc,110+(b-me.z)*sc];x.save();x.beginPath();x.arc(110,110,104,0,7);x.clip();x.globalAlpha=.9;bmDraw48(x,P,sc);x.globalAlpha=1;
  if(LV.pt&&ptOn(LV.pt)&&!(LV.pt.fl)){const [a,b]=P(LV.pt.x,LV.pt.z);x.fillStyle='#2b1a30';x.beginPath();x.arc(a,b,6,0,7);x.fill()}
  x.translate(110,110);x.rotate(-me.ry+Math.PI);x.fillStyle='#e0446c';x.beginPath();x.moveTo(0,9);x.lineTo(6,-6);x.lineTo(0,-2);x.lineTo(-6,-6);x.closePath();x.fill();x.restore()}})();

/* ---------- vòng cập nhật ---------- */
const T48b={a:0};
W.ticks.push(dt=>{if(!W48.ready)return;const me=LV.me;if(!me)return;stepHwCars48(dt);T48b.a+=dt;if(T48b.a>.2){T48b.a=0;gemTick48(T48b.a)}else if(W48.gem){const m=W48.gem,L=gemList48(),got=W48.gemGot||new Set();L.forEach((g,i)=>{if(!got.has(g.id))setI48(m,i,g.x,g.y0+Math.sin(W.t*2+i)*.12,g.zz,W.t*1.6+i,1,1.3)});m.instanceMatrix.needsUpdate=true}
  if(!W.hw48&&W.wrap&&W.wrap.querySelector('#hw48'))hwHud48(false)});
