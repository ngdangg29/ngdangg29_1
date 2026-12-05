/* ================= 4.29: 🪜 Cầu thang rõ ràng & toà nhà dễ nhận biết =================
   Biệt thự: bậc gỗ tối + cổ bậc trắng + mép bậc sáng, khối đỡ đặc, tay vịn có trụ; lan can kính quanh lỗ cầu thang tầng 2;
   biển ⬆️/⬇️ + mũi tên sáng chạy trên sàn ở chân & đầu thang; thang xoắn lên sân thượng có lan can xoắn + mép bậc sáng;
   ký hiệu cầu thang trên bản đồ nhỏ khi ở trong nhà; TTTM: biển chỉ thang cuốn theo tầng;
   toà nhà vào được ngoài phố: biển tên nổi + vòng sáng trước cửa (ẩn khi ở xa/đang trong nhà). */
const ST9={sp:[],dec:[],door:[],built:0,mall:0,t:0};
function st9On(){return ls.get('st9',true)}
function st9Tex(){if(ST9.tex)return ST9.tex;const c=document.createElement('canvas');c.width=64;c.height=128;const x=c.getContext('2d');
  x.clearRect(0,0,64,128);x.strokeStyle='rgba(255,214,90,1)';x.lineWidth=11;x.lineCap='round';x.lineJoin='round';x.shadowColor='rgba(255,200,60,.9)';x.shadowBlur=8;
  [18,82].forEach(y=>{x.beginPath();x.moveTo(12,y+22);x.lineTo(32,y);x.lineTo(52,y+22);x.stroke()});
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;ST9.tex=t;return t}
/* mũi tên chạy trên sàn: dir = góc hướng đi (0 = về phía -z) */
function st9Decal(x,y,z,dir,len,w,fl){const t=st9Tex().clone();t.needsUpdate=true;t.repeat.set(1,len/.9);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,len),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,opacity:.95}));
  m.rotation.x=-Math.PI/2;m.rotation.z=dir;m.position.set(x,y,z);m.renderOrder=3;W.scene.add(m);ST9.dec.push({m,t,x,z,fl,y});return m}
function st9Sign(txt,x,y,z,fl,o){o=o||{};const s=textSprite(txt,{bg:o.bg||'rgba(255,209,102,.96)',fg:o.fg||'#3a2400',size:34,h:o.h||.3});s.position.set(x,y,z);s.renderOrder=6;W.scene.add(s);
  const e={s,x,z,y,fl,r:o.r||9,show:o.show,dyn:o.dyn,h0:s.scale.clone()};ST9.sp.push(e);return e}

/* ---------- biệt thự ---------- */
function st9House(){if(typeof STAIR==='undefined'||!W.scene)return;const S0=STAIR,cx=(S0.x0+S0.x1)/2,L=S0.zb-S0.zt,n=12,dD=L/n,rs=F2Y/n,w=S0.x1-S0.x0;
  /* gỡ bậc & tay vịn cũ (cùng màu với sàn nên khó nhìn) */
  const old=M('#c79a6b'),oldR=M('#7a5236');W.scene.children.slice().forEach(o=>{if(!o.isMesh)return;
    if(o.material===old&&Math.abs(o.position.x-cx)<.01&&o.position.z<S0.zb&&o.position.z>S0.zt)W.scene.remove(o);
    if(o.material===oldR&&Math.abs(o.position.x-S0.x1)<.01&&Math.abs(o.rotation.x)>.01)W.scene.remove(o)});
  const g=new THREE.Group();g.name='stair429';W.scene.add(g);
  /* khối đỡ đặc dưới bậc (trát vữa sáng) */
  const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(L,F2Y-rs);sh.lineTo(L,0);sh.lineTo(0,0);
  const body=mesh(new THREE.ExtrudeGeometry(sh,{depth:w,bevelEnabled:false}),'#efe6d8',S0.x0,0,S0.zb,g);body.rotation.y=Math.PI/2;body.position.x=S0.x0;
  /* bậc: mặt gỗ óc chó tối · cổ bậc trắng · mép bậc vàng kem phát sáng nhẹ */
  const tm=M('#6f4529'),rm=M('#fbf6ee'),nm=M('#ffe9a8',{emissive:'#6b5420'});
  for(let i=0;i<n;i++){const top=(i+1)*rs,zf=S0.zb-i*dD;
    mesh(rbox(w-.02,.07,dD+.02,.02,1),tm,cx,top-.035,zf-dD/2,g);
    mesh(new THREE.BoxGeometry(w-.04,rs,.035),rm,cx,top-rs/2,zf-.02,g);
    mesh(new THREE.BoxGeometry(w-.02,.045,.07),nm,cx,top+.004,zf-.035,g).castShadow=false}
  /* tay vịn phía trong: trụ mỗi 2 bậc + thanh nghiêng */
  const pm=M('#4a2f1c');for(let i=0;i<=n;i+=2){const z=S0.zb-i*dD-dD*.5,y=Math.min(n,i+1)*rs;mesh(cyl(.035,.035,.92,8),pm,S0.x1-.06,y+.46,Math.max(S0.zt+.1,z),g)}
  const ang=Math.atan2(F2Y,L),rl=mesh(rbox(.08,.08,Math.hypot(L,F2Y)+.2,.03,1),pm,S0.x1-.06,F2Y/2+.95,(S0.zb+S0.zt)/2-.1,g);rl.rotation.x=ang;
  /* tầng 2: lan can kính quanh lỗ cầu thang (cạnh trong x1 và cạnh cuối zb) */
  const g2=new THREE.Group();const gl=new THREE.MeshPhongMaterial({color:'#cfeaff',transparent:true,opacity:.3,shininess:90,depthWrite:false});
  const rail2=(x1,z1,x2,z2)=>{const Lr=Math.hypot(x2-x1,z2-z1),mx=(x1+x2)/2,mz=(z1+z2)/2,ry=Math.atan2(x2-x1,z2-z1);
    const p=new THREE.Mesh(new THREE.BoxGeometry(.04,.9,Lr),gl);p.position.set(mx,F2Y+.5,mz);p.rotation.y=ry;g2.add(p);
    const t=mesh(rbox(.09,.07,Lr+.08,.03,1),pm,mx,F2Y+.98,mz,g2);t.rotation.y=ry;
    for(let k=0;k<=Math.ceil(Lr/1.2);k++){const f=k/Math.ceil(Lr/1.2);mesh(cyl(.03,.03,.95,6),pm,x1+(x2-x1)*f,F2Y+.48,z1+(z2-z1)*f,g2)}};
  rail2(S0.x1,S0.zt+.05,S0.x1,S0.zb);rail2(S0.x0+.05,S0.zb,S0.x1,S0.zb);tagFl(g2,1);
  W.walls.push({x1:S0.x0,z1:S0.zb,x2:S0.x1,z2:S0.zb,fl:1});
  /* biển & mũi tên */
  const inH=()=>!!W.inHouse;
  st9Sign('⬆️ Cầu thang lên Tầng 2',cx,2.35,S0.zb+.55,0,{show:inH});st9Decal(cx,.085,S0.zb+.85,0,1.1,.9,0);
  st9Sign('⬇️ Cầu thang xuống Tầng 1',cx,F2Y+2.1,S0.zt-.75,1,{show:inH});st9Decal(cx,F2Y+.02,S0.zt-.75,Math.PI,1.1,.9,1);
  /* thang xoắn tầng 2 → sân thượng */
  const sp=W.scene.children.find(o=>o.isGroup&&Math.abs(o.position.x-7.2)<.01&&Math.abs(o.position.z-1.2)<.01&&Math.abs(o.position.y-F2Y)<.01);
  if(sp){const pts=[];sp.children.slice().forEach(s=>{if(!s.isMesh||s.material!==old)return;s.material=tm;const e=mesh(new THREE.BoxGeometry(.72,.03,.05),nm,0,.045,.15,s);e.castShadow=false;
      const a=-s.rotation.y,y=s.position.y;const px=Math.cos(a)*.8,pz=Math.sin(a)*.8;mesh(cyl(.025,.025,.9,6),pm,px,y+.45,pz,sp);pts.push(new THREE.Vector3(px,y+.92,pz))});
    if(pts.length>3){const tb=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),64,.035,6,false),pm);sp.add(tb)}}
  st9Sign('⬆️ Thang lên Tầng 3 · Sân thượng',7.2,F2Y+2.55,1.2,1,{show:inH});st9Sign('⬇️ Thang xuống Tầng 2',7.2,F3Y+2.1,1.2,2,{show:inH});
  st9Sign('🪜 Thang gác mái',-7.2,F3Y+2.2,1.2,2,{show:()=>inH()&&typeof atticFound==='function'&&atticFound()});
  ST9.built=1}
(function(){if(typeof buildHouse!=='function')return;const _b=buildHouse;buildHouse=function(){const r=_b.apply(this,arguments);try{if(st9On())st9House()}catch(e){console.warn('stair429',e)}return r}})();

/* ---------- TTTM: biển chỉ thang cuốn ---------- */
function st9Mall(){const d=typeof IN48!=='undefined'&&IN48.mall;if(!d||!d.built||ST9.mall)return;ST9.mall=1;
  (d.R||[]).forEach(q=>{const FH=Math.abs(q.y1-q.y0),lo=Math.min(q.y0,q.y1),hi=Math.max(q.y0,q.y1),lx=q.y0<q.y1?q.x0:q.x1,hx=q.y0<q.y1?q.x1:q.x0,dir=Math.sign(hx-lx),cz=(q.z0+q.z1)/2,ox=d.O.x,oz=d.O.z;
    const fn=y=>Math.round(y/FH)+1,inM=()=>typeof W48!=='undefined'&&W48.inK==='mall';
    st9Sign(`⬆️ Thang cuốn lên Tầng ${fn(hi)}`,ox+lx-dir*1.2,lo+2.3,oz+cz,7,{show:inM,r:12,dyn:1});st9Decal(ox+lx-dir*1.3,lo+.03,oz+cz,dir>0?-Math.PI/2:Math.PI/2,1.2,.9,7);
    st9Sign(`⬇️ Thang cuốn xuống Tầng ${fn(lo)}`,ox+hx+dir*1.2,hi+2.3,oz+cz,7,{show:inM,r:12,dyn:1})})}

/* ---------- toà nhà vào được: biển tên nổi + vòng sáng trước cửa ---------- */
function st9Doors(){if(ST9.doorB||typeof IN48L==='undefined'||!IN48L.length||!W.scene)return;ST9.doorB=1;
  const L=IN48L.filter(d=>d.door).map(d=>({x:d.door[0],z:d.door[1],e:d.e,n:String(d.n).split('·')[0].trim()}));L.push({x:25.6,z:64,e:'🛗',n:'Sky Café 44 m'});
  L.forEach(o=>{const s=st9Sign(`${o.e} ${o.n} · vào được`,o.x,2.75,o.z,0,{bg:'rgba(43,26,48,.86)',fg:'#fff',h:.42,r:60,show:()=>!(typeof W48!=='undefined'&&W48.inK),dyn:2});s.min=4.5;
    const ring=new THREE.Mesh(new THREE.RingGeometry(.9,1.15,32),new THREE.MeshBasicMaterial({color:'#ffd166',transparent:true,opacity:.6,depthWrite:false,side:THREE.DoubleSide}));
    ring.rotation.x=-Math.PI/2;ring.position.set(o.x,groundY(o.x,o.z,0)+.06,o.z);ring.renderOrder=3;W.scene.add(ring);ST9.door.push({m:ring,x:o.x,z:o.z})})}

/* ---------- nhịp: hiện/ẩn theo tầng & khoảng cách, mũi tên chạy, vòng sáng nhấp nháy ---------- */
W.ticks=W.ticks||[];W.ticks.push(dt=>{if(!W.ready||!LV.me)return;const me=LV.me,fl=me.fl||0,on=st9On();ST9.t+=dt;
  if(on&&!ST9.mall)st9Mall();if(on&&!ST9.doorB&&typeof W48!=='undefined'&&W48.ready)st9Doors();
  for(const e of ST9.sp){const d=Math.hypot(e.x-me.x,e.z-me.z);let v=on&&e.fl===fl&&d<e.r&&(!e.min||d>e.min)&&(!e.show||e.show());
    if(v&&e.dyn===1&&Math.abs((me.y||0)-(e.y-2.3))>1.6)v=false;e.s.visible=v;if(!v)continue;
    if(e.dyn===2){const k=Math.min(2.6,Math.max(1,d/16));e.s.scale.set(e.h0.x*k,e.h0.y*k,1);e.s.position.y=e.y+(k-1)*.35}else e.s.position.y=e.y+Math.sin(ST9.t*2.4)*.06}
  for(const c of ST9.dec){const v=on&&c.fl===fl&&Math.hypot(c.x-me.x,c.z-me.z)<10&&(fl!==7||Math.abs((me.y||0)-c.y)<1.6);c.m.visible=v;if(v)c.t.offset.y-=dt*.9}
  const inK=typeof W48!=='undefined'&&W48.inK;for(const r of ST9.door){const d=Math.hypot(r.x-me.x,r.z-me.z),v=on&&fl===0&&!inK&&d<40;r.m.visible=v;if(v){r.m.material.opacity=.35+.3*Math.sin(ST9.t*3);const k=1+.08*Math.sin(ST9.t*3);r.m.scale.set(k,k,1)}}});

/* ---------- bản đồ nhỏ: ký hiệu cầu thang khi ở trong nhà ---------- */
(function(){if(typeof mpDraw411!=='function')return;const _d=mpDraw411;mpDraw411=function(){const r=_d.apply(this,arguments);try{st9Map()}catch(e){}return r}})();
function st9Map(){const me=LV.me;if(!me||!st9On()||typeof MP==='undefined'||!MP.cv||!MP.box||MP.box.hidden)return;const fl=me.fl||0;if(!(W.inHouse||fl>0)||fl>=7)return;
  const big=!!ls.get('mmapBig',false),s=big?7:5.2,c=MP.size/2,x=MP.cv.getContext('2d'),P=(wx,wz)=>[c+(wx-me.x)*s,c+(wz-me.z)*s];x.save();x.setTransform(MP.dpr,0,0,MP.dpr,0,0);
  x.beginPath();x.arc(c,c,c-1,0,7);x.clip();
  if(fl<=1&&typeof STAIR!=='undefined'){const [a,b]=P(STAIR.x0,STAIR.zt),[e,f]=P(STAIR.x1,STAIR.zb);x.fillStyle='rgba(111,69,41,.85)';x.fillRect(a,b,e-a,f-b);x.strokeStyle='#ffe9a8';x.lineWidth=1;
    for(let i=1;i<12;i++){const yy=b+(f-b)*i/12;x.beginPath();x.moveTo(a,yy);x.lineTo(e,yy);x.stroke()}st9Ico(x,(a+e)/2,(b+f)/2,fl===0?'⬆':'⬇')}
  if(fl===1||fl===2){const [a,b]=P(7.2,1.2);x.fillStyle='rgba(111,69,41,.85)';x.beginPath();x.arc(a,b,.85*s,0,7);x.fill();st9Ico(x,a,b,fl===1?'⬆':'⬇')}
  x.restore()}
function st9Ico(x,a,b,ar){x.fillStyle='#ffd166';x.strokeStyle='#3a2400';x.lineWidth=1.5;x.beginPath();x.arc(a,b,8,0,7);x.fill();x.stroke();x.fillStyle='#3a2400';x.font='bold 11px system-ui';x.textAlign='center';x.textBaseline='middle';x.fillText(ar,a,b+.5)}

/* bật/tắt trong 🧰 Tiện ích & tối ưu */
if(typeof O8T!=='undefined'){O8T.push(['st9','🪜 Biển chỉ cầu thang, mũi tên sàn & biển tên toà nhà'])}
(function(){if(typeof o8!=='function')return;const _o=o8,_s=o8s;o8=function(k){return k==='st9'?st9On():_o(k)};o8s=function(k,v){if(k==='st9'){ls.set('st9',!!v);return}return _s(k,v)}})();
