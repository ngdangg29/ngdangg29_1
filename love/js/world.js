/* ================= THẾ GIỚI 3D: cảnh, nhà 2 tầng, các khu, di chuyển, camera, điều khiển ================= */
const F2Y=3.2,WALLH=3,HOUSE={x0:-8,x1:8,z0:-6,z1:6};
const STAIR={x0:-7.8,x1:-6.2,zb:1.0,zt:-4.6};
const POOL={x0:2,x1:8,z0:10,z1:14};
const ZONES=[
  {k:'house',n:'Biệt thự',e:'🏡',x:0,z:0,r:9},{k:'garden',n:'Vườn & hồ bơi',e:'🌳',x:0,z:13,r:7},{k:'farm',n:'Trang trại',e:'🌾',x:22,z:0,r:11},
  {k:'pond',n:'Ao câu cá',e:'🎣',x:-22,z:4,r:9},{k:'town',n:'Thị trấn',e:'🏘️',x:0,z:36,r:13},{k:'beach',n:'Bãi biển',e:'🏖️',x:40,z:30,r:10},{k:'forest',n:'Rừng thông',e:'🌲',x:-24,z:-24,r:10},
];
const LANDS={
  farm2:{n:'Mở rộng ruộng (+4 ô)',p:300,lv:2,x:22,z:-11,cur:'coin'},hutch:{n:'Chuồng thỏ',p:250,lv:1,x:30,z:-6,cur:'coin'},coop:{n:'Chuồng gà',p:350,lv:2,x:30,z:2,cur:'coin'},
  barn:{n:'Chuồng bò sữa',p:600,lv:3,x:30,z:9,cur:'coin'},pond:{n:'Ao câu cá',p:200,lv:1,x:-15,z:4,cur:'coin'},greenhouse:{n:'Nhà kính (cây lớn x2)',p:12,lv:3,x:14,z:-9,cur:'gem'},
  forest:{n:'Rừng thông (hái nấm, quả mọng)',p:6,lv:3,x:-18,z:-17,cur:'gem'},beach:{n:'Bãi biển riêng',p:10,lv:4,x:33,z:24,cur:'gem'},
};
const W={ready:false,loading:false,cam:'follow',yaw:0,pitch:.62,dist:8.5,joy:{x:0,y:0,active:false},keys:{},run:false,vy:0,onGround:true,target:null,
  walls:[],circles:[],inter:[],itemObjs:new Map(),edit:false,sel:null,paused:false,t:0,fpsS:[],q:null,f2:[],roof:null,lastNear:null,interT:0};

function quality(){if(!W.q)W.q=ls.get('gfx','auto');return W.q==='auto'?(W.autoQ||'med'):W.q}
function setQuality(q){W.q=q;ls.set('gfx',q);if(W.renderer)applyQuality()}
function applyQuality(){const q=quality(),r=W.renderer;r.setPixelRatio(Math.min(devicePixelRatio,q==='high'?2:q==='med'?1.5:1));r.shadowMap.enabled=q==='high';W.sun.castShadow=q==='high';W.scene.traverse(o=>{if(o.material)o.material.needsUpdate=true});resizeW()}

async function initWorld(){
  if(W.ready||W.loading)return;W.loading=true;
  await loadThree();
  const r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:false,powerPreference:'high-performance'});r.outputEncoding=THREE.sRGBEncoding;r.shadowMap.type=THREE.PCFSoftShadowMap;
  W.renderer=r;W.canvas=r.domElement;W.canvas.className='w3d-canvas';W.wrap.prepend(W.canvas);
  const sc=new THREE.Scene();W.scene=sc;sc.fog=new THREE.Fog('#bfe3ff',45,120);
  W.camera=new THREE.PerspectiveCamera(55,1,.1,300);
  W.hemi=new THREE.HemisphereLight('#ffffff','#5f9e52',.55);sc.add(W.hemi);
  W.sun=new THREE.DirectionalLight('#fff1dc',.75);W.sun.position.set(20,30,15);W.sun.shadow.mapSize.set(1024,1024);const sc2=W.sun.shadow.camera;sc2.left=sc2.bottom=-18;sc2.right=sc2.top=18;sc2.far=80;sc.add(W.sun);sc.add(W.sun.target);
  buildGround();buildHouse();buildZones();buildVault();
  W.itemsG=new THREE.Group();sc.add(W.itemsG);
  W.entG=new THREE.Group();sc.add(W.entG);
  applyQuality();buildSky();applyPaint();
  W.ready=true;W.loading=false;
  liveAttach3D();syncItems();farmSync&&farmSync();
  W.clock=new THREE.Clock();requestAnimationFrame(loop3);
}
/* ---------- mặt đất, đường, rừng cây viền ---------- */
function buildGround(){
  const sc=W.scene;const g=new THREE.Mesh(new THREE.PlaneGeometry(160,160,40,40),M('#86cf72'));g.rotation.x=-Math.PI/2;g.receiveShadow=true;sc.add(g);
  const path=(x,z,w,d,c='#e8d5a8')=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(w,d),M(c));p.rotation.x=-Math.PI/2;p.position.set(x,.01,z);p.receiveShadow=true;sc.add(p)};
  path(-2.25,9,1.5,6);path(0,20,3,14);path(0,36,26,22,'#e9e1d2');path(11,1.5,8,2);path(-11,4,6,2);path(30,22,2.5,30);
  // cây viền (instanced) – rẻ cho GPU
  const N=70,tr=new THREE.InstancedMesh(cyl(.25,.35,2,6),M('#7a5236'),N),cr=new THREE.InstancedMesh(sph(1.4,10,8),M('#3c8d2f'),N);const m=new THREE.Matrix4(),rnd=seeded(42);let i=0;
  while(i<N){const a=rnd()*Math.PI*2,rr=58+rnd()*14,x=Math.cos(a)*rr,z=Math.sin(a)*rr;m.makeTranslation(x,1,z);tr.setMatrixAt(i,m);const s=.8+rnd()*.7;m.makeScale(s,s*1.1,s);m.setPosition(x,2.6*s,z);cr.setMatrixAt(i,m);i++}
  tr.castShadow=cr.castShadow=true;sc.add(tr);sc.add(cr);
  // rừng thông
  const fN=26,ft=new THREE.InstancedMesh(cone(1.2,3,8),M('#2d6a4f'),fN),ftr=new THREE.InstancedMesh(cyl(.2,.25,1.2,6),M('#6b4532'),fN);
  for(let j=0;j<fN;j++){const x=-36+rnd()*22,z=-34+rnd()*18;m.makeTranslation(x,2.4,z);ft.setMatrixAt(j,m);m.makeTranslation(x,.6,z);ftr.setMatrixAt(j,m);W.circles.push({x,z,r:.7,fl:0})}
  sc.add(ft);sc.add(ftr);
}
/* ---------- tường: lưu đoạn để va chạm + cắt khi đứng trong nhà ---------- */
function wall(x1,z1,x2,z2,fl,{ext=false,c='#fff6ec',h=WALLH,win=false}={}){
  const len=Math.hypot(x2-x1,z2-z1),mx=(x1+x2)/2,mz=(z1+z2)/2,ang=Math.atan2(z2-z1,x2-x1);
  const m=new THREE.Mesh(rbox(len+.2,h,.2,.04,2),M(c));m.position.set(mx,fl*F2Y+h/2,mz);m.rotation.y=-ang;m.castShadow=m.receiveShadow=true;
  const n={x:-(z2-z1)/len,z:(x2-x1)/len};const toC={x:-mx,z:-mz};if(n.x*toC.x+n.z*toC.z>0){n.x=-n.x;n.z=-n.z} // pháp tuyến hướng ra ngoài tâm nhà
  m.userData={fl,n,ext,h};W.scene.add(m);if(fl===1)W.f2.push(m);
  if(win&&len>2){const wm=new THREE.Mesh(rbox(1.1,1,.24,.03,1),M('#bfe3ff'));wm.position.set(0,.2,0);m.add(wm)}
  W.walls.push({x1,z1,x2,z2,fl,mesh:m});W.wallMeshes=(W.wallMeshes||[]).concat(m);return m;
}
function slab(x0,x1,z0,z1,y,c,fl){const m=new THREE.Mesh(rbox(x1-x0,.2,z1-z0,.03,1),M(c));m.position.set((x0+x1)/2,y-.1,(z0+z1)/2);m.receiveShadow=true;m.userData.fl=fl;(W.slabs=W.slabs||[]).push(m);W.scene.add(m);if(fl===1)W.f2.push(m);return m}
function buildHouse(){
  const {x0,x1,z0,z1}=HOUSE;
  slab(x0,x1,z0,z1,.06,'#e7c9a0',0);
  // tầng 2: sàn có lỗ cầu thang
  slab(x0,STAIR.x0,z0,2,F2Y,'#f3e3c8',1);slab(STAIR.x1,x1,z0,2,F2Y,'#f3e3c8',1);slab(STAIR.x0,STAIR.x1,z0,STAIR.zt,F2Y,'#f3e3c8',1);slab(STAIR.x0,STAIR.x1,STAIR.zb,2,F2Y,'#f3e3c8',1);
  slab(-6,x1,2,6,F2Y,'#d9c3a3',1); // ban công
  // tầng 1: tường ngoài (cửa trước ở z=6, x∈[-3,-1.5])
  const E={ext:true,c:'#fff3e6',win:true};
  wall(x0,z0,x1,z0,0,E);wall(x0,z0,x0,2.6,0,E);wall(x0,3.6,x0,z1,0,E);wall(x1,z0,x1,z1,0,E);wall(x0,z1,-3,z1,0,E);wall(-1.5,z1,x1,z1,0,E);
  // vách trong tầng 1: x=1 (cửa vào bếp z[-2.5,-1.5], phòng làm việc z[2,3]); z=0 giữa bếp và phòng làm việc (cửa x[4,5])
  const I={c:'#fde8ef'};wall(1,z0,1,-2.5,0,I);wall(1,-1.5,1,2,0,I);wall(1,3,1,z1,0,I);wall(1,0,4,0,0,I);wall(5,0,x1,0,0,I);
  // tay vịn cầu thang
  W.walls.push({x1:STAIR.x1,z1:STAIR.zt,x2:STAIR.x1,z2:STAIR.zb-.4,fl:0},{x1:STAIR.x1,z1:STAIR.zt,x2:STAIR.x1,z2:STAIR.zb,fl:1});
  // bậc thang
  const steps=12,stepD=(STAIR.zb-STAIR.zt)/steps;for(let i=0;i<steps;i++){const s=new THREE.Mesh(rbox(STAIR.x1-STAIR.x0,.2,stepD,.03,1),M('#c79a6b'));s.position.set((STAIR.x0+STAIR.x1)/2,(i+1)*F2Y/steps-.1,STAIR.zb-(i+.5)*stepD);s.castShadow=s.receiveShadow=true;W.scene.add(s)}
  const rail=new THREE.Mesh(rbox(.06,.9,STAIR.zb-STAIR.zt,.03,1),M('#7a5236'));rail.position.set(STAIR.x1,F2Y/2+.9,(STAIR.zb+STAIR.zt)/2);rail.rotation.x=-Math.atan(F2Y/(STAIR.zb-STAIR.zt));W.scene.add(rail);
  // tầng 2: tường ngoài + vách (phòng ngủ x<1, phòng tắm x>1 z<-1, sảnh x>1 z∈[-1,2]); cửa ra ban công x∈[2,3.2]
  const E2={ext:true,c:'#ffeef3',win:true};
  wall(x0,z0,x1,z0,1,E2);wall(x0,z0,x0,2,1,E2);wall(x1,z0,x1,2,1,E2);wall(x0,2,-3,2,1,E2);wall(-1.5,2,2,2,1,E2);wall(3.2,2,x1,2,1,E2);
  wall(1,z0,1,-3,1,I);wall(1,-2,1,2,1,I);wall(1,-1,3,-1,1,I);wall(4,-1,x1,-1,1,I);
  // lan can ban công
  [[ -6,6,x1,6],[x1,2,x1,6],[-6,2,-6,6]].forEach(([a,b,c,d])=>{const m=wall(a,b,c,d,1,{ext:true,c:'#ffffff',h:.9});m.userData.rail=true});
  // cửa chính
  const door=new THREE.Group();door.position.set(-3,0,z1);const dl=new THREE.Mesh(rbox(1.5,2.3,.1,.04,1),M('#9c6b45'));dl.position.set(.75,1.15,0);door.add(dl);const kn=new THREE.Mesh(sph(.05),M('#f0c040'));kn.position.set(1.3,1.1,.08);door.add(kn);W.scene.add(door);W.door=door;
  W.inter.push({id:'door',x:-2.25,z:z1+.4,fl:0,r:1.6,label:()=>W.doorOpen?'Đóng cửa':'Mở cửa',icon:'🚪',act:()=>{W.doorOpen=!W.doorOpen;sfx('open')}});
  W.doorOpen=true;
  // mái (ẩn khi vào trong)
  const roof=new THREE.Group();const rm=new THREE.Mesh(cone(7.2,3,4),M('#c75d5d'));rm.rotation.y=Math.PI/4;rm.scale.set(1,1,.9);rm.position.set(-3.5,3*F2Y+1.1+1.5,-2);roof.add(rm);W.scene.add(roof);W.roof=roof;
  // bể bơi
  const pw=new THREE.Mesh(new THREE.BoxGeometry(POOL.x1-POOL.x0,.1,POOL.z1-POOL.z0),new THREE.MeshPhongMaterial({color:'#4fc3f7',transparent:true,opacity:.75,shininess:90}));pw.position.set((POOL.x0+POOL.x1)/2,-.15,(POOL.z0+POOL.z1)/2);W.scene.add(pw);W.poolWater=pw;
  const pe=new THREE.Mesh(rbox(POOL.x1-POOL.x0+.6,.2,POOL.z1-POOL.z0+.6,.08,1),M('#f7f3ee'));pe.position.set(pw.position.x,-.08,pw.position.z);pe.scale.y=.6;W.scene.add(pe);pw.renderOrder=2;
  const pb=new THREE.Mesh(new THREE.BoxGeometry(POOL.x1-POOL.x0,.05,POOL.z1-POOL.z0),M('#9fe3ff'));pb.position.set(pw.position.x,-.75,pw.position.z);W.scene.add(pb);
  // cây tình yêu
  W.loveTree=new THREE.Group();W.loveTree.position.set(-6,0,13);W.scene.add(W.loveTree);refreshLoveTree();
  buildRoomFloors();buildHouse4();
  W.inter.push({id:'tree',x:-6,z:13,fl:0,r:1.8,label:()=>'Tưới cây tình yêu',icon:'💧',act:ev=>water(ev||{clientX:innerWidth/2,clientY:innerHeight/2})});
  W.circles.push({x:-6,z:13,r:.6,fl:0});
}
function refreshLoveTree(){if(!W.loveTree)return;const g=W.loveTree;while(g.children.length)g.remove(g.children[0]);const st=treeStage((S.state.tree||{}).xp||0),sc=.4+st*.2;
  mesh(cyl(.12*sc,.2*sc,1.4*sc,8),'#7a5236',0,.7*sc,0,g);mesh(sph(.9*sc,14,10),st>=5?'#ffb7c5':'#4caf50',0,1.7*sc,0,g);if(st>=6)for(let i=0;i<6;i++)mesh(sph(.12,8,6),'#e63946',Math.cos(i)*.7*sc,1.5*sc+(i%2)*.4,Math.sin(i)*.7*sc,g);
  const tag=textSprite('💞 '+TREE[st].n,{h:.26});tag.position.y=2.9*sc+.3;g.add(tag)}
/* ---------- các khu lân cận ---------- */
function signpost(x,z,txt){const g=new THREE.Group();g.position.set(x,0,z);mesh(cyl(.06,.06,1.4,6),'#7a5236',0,.7,0,g);mesh(rbox(1.4,.5,.08,.04),'#e9c46a',0,1.35,0,g);const t=textSprite(txt,{bg:'rgba(0,0,0,0)',fg:'#3d2b1f',size:34,h:.28});t.position.set(0,1.35,.06);g.add(t);W.scene.add(g);return g}
function building(x,z,w,d,h,c,roofC,label,emoji){const g=new THREE.Group();g.position.set(x,0,z);mesh(rbox(w,h,d,.1,2),c,0,h/2,0,g);const r=mesh(cone(Math.max(w,d)*.75,1.6,4),roofC,0,h+.8,0,g);r.rotation.y=Math.PI/4;r.scale.set(w/Math.max(w,d),1,d/Math.max(w,d));
  mesh(rbox(1.2,1.8,.1,.05),'#7a5236',0,.9,d/2+.02,g);if(label){const t=textSprite(`${emoji} ${label}`,{h:.4});t.position.set(0,h+2,0);g.add(t)}W.scene.add(g);W.circles.push({x,z,r:Math.max(w,d)/2,fl:0,box:{x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2}});return g}
function buildZones(){
  ZONES.slice(1).forEach(z=>{signpost(z.x+(z.k==='town'?6:0),z.z-(z.k==='town'?12:0)+(z.k==='farm'?0:0),`${z.e} ${z.n}`)});
  // thị trấn
  const T=36;const f=BUILD.fountain('#e9e6f0');f.position.set(0,0,T);W.scene.add(f);W.circles.push({x:0,z:T,r:1.4,fl:0});
  building(-10,T-6,5,4,3,'#ffd6a5','#e76f51','Chợ','🧺');building(10,T-6,5,4,3.4,'#cdb4db','#6d597a','Rạp phim','🎬');building(-10,T+7,5,4,3,'#bde0fe','#457b9d','Quán cà phê','☕');building(10,T+7,4,4,3,'#ffc8dd','#c9184a','Vòng quay','🎡');
  const arch=BUILD.arch('#f4c95d');arch.position.set(0,0,T+12);W.scene.add(arch);const at=textSprite('🏁 Đường đua',{h:.35});at.position.set(0,3,T+12);W.scene.add(at);
  const board=new THREE.Group();board.position.set(5,0,T-1);mesh(rbox(1.8,1.2,.1,.05),'#b98552',0,1.4,0,board);mesh(cyl(.06,.06,1.4,6),'#7a5236',-.7,.7,0,board);mesh(cyl(.06,.06,1.4,6),'#7a5236',.7,.7,0,board);const bt=textSprite('📋 Nhiệm vụ',{h:.3});bt.position.set(0,2.3,0);board.add(bt);W.scene.add(board);
  W.inter.push({id:'market',x:-10,z:T-3.6,fl:0,r:2.2,label:()=>'Vào chợ',icon:'🧺',act:()=>openMarket()},{id:'cinema',x:10,z:T-3.6,fl:0,r:2.2,label:()=>'Rạp phim hẹn hò',icon:'🎬',act:()=>openDateRoom('cinema')},
    {id:'cafe',x:-10,z:T+9.4,fl:0,r:2.2,label:()=>'Hẹn hò cà phê',icon:'☕',act:()=>openDateRoom('cafe')},{id:'wheel',x:10,z:T+9.4,fl:0,r:2.2,label:()=>'Vòng quay may mắn',icon:'🎡',act:()=>openWheel()},
    {id:'board',x:5,z:T-.2,fl:0,r:1.8,label:()=>'Bảng nhiệm vụ',icon:'📋',act:()=>openQuests()},{id:'race',x:0,z:T+12,fl:0,r:1.8,label:()=>'Đua vượt chướng ngại',icon:'🏁',act:()=>startRace()},
    {id:'fw',x:0,z:T,fl:0,r:2,label:()=>'Bắn pháo hoa (50 🪙)',icon:'🎆',act:()=>{if(spend(50)){fireworks(6);setState({fw:Date.now()},{silent:true})}}});
  // ao cá
  const pond=new THREE.Mesh(new THREE.CircleGeometry(5,28),new THREE.MeshPhongMaterial({color:'#3fa7d6',shininess:80}));pond.rotation.x=-Math.PI/2;pond.position.set(-22,.02,4);W.scene.add(pond);
  const dock=new THREE.Mesh(rbox(1.2,.15,3,.03,1),M('#b98552'));dock.position.set(-17.6,.15,4);W.scene.add(dock);W.circles.push({x:-22,z:4,r:4.6,fl:0,water:true});
  W.inter.push({id:'fish',x:-17,z:4,fl:0,r:2,label:()=>hasLand('pond')?'Câu cá':'Ao chưa mở — mua đất',icon:'🎣',act:()=>hasLand('pond')?openFishing():openLand('pond')});
  // biển
  const sea=new THREE.Mesh(new THREE.PlaneGeometry(30,20),new THREE.MeshPhongMaterial({color:'#4fb3d9',shininess:90}));sea.rotation.x=-Math.PI/2;sea.position.set(48,.03,38);W.scene.add(sea);
  const sand=new THREE.Mesh(new THREE.PlaneGeometry(22,24),M('#f3dfb1'));sand.rotation.x=-Math.PI/2;sand.position.set(38,.02,30);W.scene.add(sand);
  // biển báo đất chưa mua
  Object.entries(LANDS).forEach(([k,L])=>{W.inter.push({id:'land_'+k,x:L.x,z:L.z,fl:0,r:1.8,show:()=>!hasLand(k),label:()=>`Mua: ${L.n}`,icon:'🪧',act:()=>openLand(k)});
    const s=signpost(L.x,L.z,`🪧 ${L.n.split(' (')[0]}`);s.userData.land=k;(W.landSigns=W.landSigns||[]).push(s)});
}
function hasLand(k){return !!((S.state.land||{})[k])}
/* ---------- bầu trời, ngày đêm, thời tiết ---------- */
function buildSky(){
  const st=new THREE.BufferGeometry(),pts=[];const r=seeded(7);for(let i=0;i<500;i++){const a=r()*Math.PI*2,b=r()*.5+.05,R=140;pts.push(Math.cos(a)*Math.cos(b)*R,Math.sin(b)*R,Math.sin(a)*Math.cos(b)*R)}
  st.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));W.stars=new THREE.Points(st,new THREE.PointsMaterial({color:'#fff',size:.6,transparent:true,opacity:0,fog:false}));W.scene.add(W.stars);
  W.moon=emojiSprite('🌕',8);W.moon.material.fog=false;W.scene.add(W.moon);
  const rg=new THREE.BufferGeometry(),rp=new Float32Array(600*6);rg.setAttribute('position',new THREE.BufferAttribute(rp,3));W.rain=new THREE.LineSegments(rg,new THREE.LineBasicMaterial({color:'#cfe8ff',transparent:true,opacity:.55}));W.rain.visible=false;W.scene.add(W.rain);
  const r2=seeded(Number(todayKey().replace(/-/g,'')));W.weather=r2()<.25?'rain':r2()<.4?'cloud':'sun';
}
function dayLight(){
  if(vaultLight()){const c=new THREE.Color('#140e18');W.scene.background=c;W.scene.fog.color=c;W.sun.intensity=.05;W.hemi.intensity=.28;W.stars.material.opacity=0;W.moon.visible=false;W.rain.visible=false;return}
  const d=new Date(),h=d.getHours()+d.getMinutes()/60;const sunA=(h-6)/12*Math.PI;const day=clamp(Math.sin(sunA)*1.6,0,1);W.isNight=day<.15;
  const dayC=new THREE.Color(W.weather==='rain'?'#9fb3c8':W.weather==='cloud'?'#b9d3ea':'#a8dcff'),nightC=new THREE.Color('#141a3a'),dusk=new THREE.Color('#f7a072');
  const c=nightC.clone().lerp(dayC,day);if(day>0&&day<.5)c.lerp(dusk,(.5-day)*.6);W.scene.background=c;W.scene.fog.color=c;
  W.sun.intensity=.12+day*.62*(W.weather==='rain'?.6:1);W.hemi.intensity=.3+day*.3;W.sun.position.set(Math.cos(sunA)*40+W.px,Math.max(5,Math.sin(sunA)*40),15+W.pz);W.sun.target.position.set(W.px,0,W.pz);
  W.stars.material.opacity=1-day;W.moon.visible=W.isNight;W.moon.position.set(W.px-40,45,W.pz-60);
  W.rain.visible=W.weather==='rain'&&!W.inHouse;
}
function stepRain(dt){if(!W.rain.visible)return;const p=W.rain.geometry.attributes.position,a=p.array;for(let i=0;i<a.length;i+=6){if(a[i+1]<=0||!a[i+4]){const x=(W.px||0)+(Math.random()-.5)*40,z=(W.pz||0)+(Math.random()-.5)*40,y=Math.random()*20+5;a[i]=a[i+3]=x;a[i+2]=a[i+5]=z;a[i+1]=y;a[i+4]=y+.6}a[i+1]-=dt*22;a[i+4]-=dt*22}p.needsUpdate=true}
/* pháo hoa */
function fireworks(n=5){if(!W.ready)return;for(let k=0;k<n;k++)setTimeout(()=>{const g=new THREE.BufferGeometry(),N=120,p=new Float32Array(N*3),v=[];const cx=(W.px||0)+(Math.random()-.5)*20,cy=18+Math.random()*8,cz=(W.pz||0)-10-Math.random()*10;
  for(let i=0;i<N;i++){p[i*3]=cx;p[i*3+1]=cy;p[i*3+2]=cz;const a=Math.random()*Math.PI*2,b=Math.acos(2*Math.random()-1),s=6+Math.random()*3;v.push([Math.sin(b)*Math.cos(a)*s,Math.cos(b)*s,Math.sin(b)*Math.sin(a)*s])}
  g.setAttribute('position',new THREE.BufferAttribute(p,3));const col=['#ff5f86','#f0c040','#6b8cff','#3cc9b7','#ffffff'][k%5];const pts=new THREE.Points(g,new THREE.PointsMaterial({color:col,size:.45,transparent:true,fog:false}));W.scene.add(pts);
  (W.fx=W.fx||[]).push({pts,v,t:0});sfx('pop')},k*450)}
function stepFx(dt){(W.fx||[]).forEach(f=>{f.t+=dt;const a=f.pts.geometry.attributes.position.array;f.v.forEach((v,i)=>{a[i*3]+=v[0]*dt;a[i*3+1]+=(v[1]-f.t*6)*dt;a[i*3+2]+=v[2]*dt});f.pts.geometry.attributes.position.needsUpdate=true;f.pts.material.opacity=Math.max(0,1-f.t/2)});
  W.fx=(W.fx||[]).filter(f=>{if(f.t>2){W.scene.remove(f.pts);f.pts.geometry.dispose();return false}return true})}

/* ---------- độ cao mặt đất & va chạm ---------- */
function inHouseXZ(x,z){return (x>HOUSE.x0&&x<HOUSE.x1&&z>HOUSE.z0&&z<HOUSE.z1)||(x>ANNEX.x0&&x<ANNEX.x1&&z>ANNEX.z0&&z<ANNEX.z1)}
function onStairs(x,z){return x>STAIR.x0&&x<STAIR.x1&&z<STAIR.zb&&z>STAIR.zt}
function groundY(x,z,fl){
  if(onStairs(x,z)&&fl===0)return clamp((STAIR.zb-z)/(STAIR.zb-STAIR.zt),0,1)*F2Y;
  if(fl>=1)return fl*F2Y;
  if(x>POOL.x0&&x<POOL.x1&&z>POOL.z0&&z<POOL.z1)return -.6;
  if(inHouseXZ(x,z))return .06;return 0;
}
function collide(p,fl,r=.3){
  for(const w of W.walls){if(w.fl!==fl)continue;if(w.gate!=null&&(w.gate<0||vaultOpen(w.gate)))continue;if(w.fl===0&&w.x1===-3&&w.z1===6&&false)continue;
    const dx=w.x2-w.x1,dz=w.z2-w.z1,L2=dx*dx+dz*dz;let t=((p.x-w.x1)*dx+(p.z-w.z1)*dz)/L2;t=clamp(t,0,1);const cx=w.x1+t*dx,cz=w.z1+t*dz,ex=p.x-cx,ez=p.z-cz,d=Math.hypot(ex,ez),min=r+.1;
    if(d<min&&d>1e-6){p.x=cx+ex/d*min;p.z=cz+ez/d*min}}
  if(fl===0&&!W.doorOpen){const cx=clamp(p.x,-3,-1.5),d=Math.hypot(p.x-cx,p.z-6);if(d<r+.1){p.z=6+(p.z>=6?1:-1)*(r+.1)}}
  const cs=W.circles.concat(W.itemCircles||[]);for(const c of cs){if((c.fl||0)!==fl)continue;
    if(c.box){const cx=clamp(p.x,c.box.x0,c.box.x1),cz=clamp(p.z,c.box.z0,c.box.z1),ex=p.x-cx,ez=p.z-cz,d=Math.hypot(ex,ez);if(d<r){if(d<1e-6){p.z=c.box.z1+r}else{p.x=cx+ex/d*r;p.z=cz+ez/d*r}}continue}
    const ex=p.x-c.x,ez=p.z-c.z,d=Math.hypot(ex,ez),min=r+c.r;if(d<min&&d>1e-6){p.x=c.x+ex/d*min;p.z=c.z+ez/d*min}}
  if(p.z<VLT.z0+1&&p.z>VZ(VLT.n)-8){p.x=clamp(p.x,-VLT.x+.3,VLT.x-.3)}else{p.x=clamp(p.x,-62,62);p.z=clamp(p.z,-62,62)}
}
/* ---------- vòng lặp ---------- */
function loop3(){
  if(!W.ready)return;requestAnimationFrame(loop3);
  const vis=S.tab==='house'&&!document.hidden&&W.canvas.isConnected&&!document.getElementById('scrim');
  const dt=Math.min(.05,W.clock.getDelta());if(!vis)return;W.t+=dt;
  stepPlayer(dt);stepPartner3D(dt);stepPets3D(dt);farmStep(dt);vaultStep(dt);if(W.race)raceStep();stepCamera(dt);if(W.torch&&W.torch.visible)W.torch.position.set(W.px,2.4,W.pz);
  if(!W.dlT||W.t-W.dlT>2){W.dlT=W.t;dayLight();updateCutaway();findNear();liveStatus3D()}
  stepRain(dt);stepFx(dt);(W.ticks||[]).forEach(f=>f(dt));nearMarker();if(W.party){if(performance.now()<W.party)W.hemi.color.setHSL((W.t*.4)%1,.7,.65);else{W.party=0;W.hemi.color.set('#ffffff')}}(W.spins||[]).forEach(s=>s.rotation.z+=dt*.8);
  const tvOn=W.isNight||true;W.itemObjs.forEach(o=>{const sc=o.userData.screen;if(sc&&o.userData.on){sc.material=M(['#6bb6ff','#ff8fa8','#f0c040','#3cc9b7'][Math.floor(W.t*2)%4],{emissive:'#335'})}});
  W.renderer.render(W.scene,W.camera);measureFps(dt);
}
function measureFps(dt){if(W.q!=='auto'&&W.q!==null&&ls.get('gfx','auto')!=='auto')return;W.fpsS.push(dt);if(W.fpsS.length<120)return;const avg=W.fpsS.reduce((a,b)=>a+b,0)/W.fpsS.length;W.fpsS=[];const fps=1/avg;
  const cur=W.autoQ||'med';if(fps<26&&cur!=='low'){W.autoQ=cur==='high'?'med':'low';applyQuality();toast(`Đã giảm đồ họa xuống ${W.autoQ==='low'?'Thấp':'Vừa'} cho mượt hơn`)}
  else if(fps>55&&cur==='med'&&!W.upTried){W.upTried=true;W.autoQ='high';applyQuality()}}
function resizeW(){if(!W.renderer||!W.wrap)return;const r=W.wrap.getBoundingClientRect();if(!r.width)return;W.renderer.setSize(r.width,r.height,false);W.camera.aspect=r.width/r.height;W.camera.updateProjectionMatrix()}
addEventListener('resize',()=>resizeW());

/* ---------- người chơi ---------- */
function stepPlayer(dt){
  const me=LV.me,o=W.meObj;if(!me||!o)return;
  let mx=W.joy.x,mz=W.joy.y;if(W.keys.KeyW||W.keys.ArrowUp)mz=-1;if(W.keys.KeyS||W.keys.ArrowDown)mz=1;if(W.keys.KeyA||W.keys.ArrowLeft)mx=-1;if(W.keys.KeyD||W.keys.ArrowRight)mx=1;
  const mag=Math.min(1,Math.hypot(mx,mz));let vx=0,vz=0;
  if(mag>.08&&!W.edit&&!W.lockMove){const bk=me.act==='bike'||me.act==='car';if(me.act&&!bk)standUp();W.target=null;const ang=Math.atan2(mx,mz)+W.yaw;const sp=(W.run||mag>.92||W.keys.ShiftLeft?5.2:2.6)*mag*(bk?1.9:1)*(W.spMul||1);vx=Math.sin(ang)*sp;vz=Math.cos(ang)*sp;if(!bk)me.act=''}
  else if(W.target){const dx=W.target.x-me.x,dz=W.target.z-me.z,d=Math.hypot(dx,dz);if(d<.15){W.target=null;const cb=W.onArrive;W.onArrive=null;cb&&cb()}else{const sp=(d>4?5.2:2.6)*(me.act==='bike'?1.9:1);vx=dx/d*sp;vz=dz/d*sp}}
  if(me.act==='car'&&typeof carDrive==='function'){const r=carDrive(vx,vz,dt,mag);vx=r[0];vz=r[1]}
  const p={x:me.x+vx*dt,z:me.z+vz*dt};
  // chuyển tầng qua cầu thang
  if(me.fl===0&&onStairs(me.x,me.z)&&p.z<=STAIR.zt+.05)me.fl=1;
  else if(me.fl===1&&onStairs(p.x,p.z)&&p.z>STAIR.zt+.05)me.fl=0;
  if(me.fl>=1&&!floorHas(me.fl,p.x,p.z)){/* rơi khỏi tầng trên */me.fl=0}
  const seated=(me.act==='sit'||me.act==='sleep')&&me.seatY!=null;
  if(!seated){collide(p,me.fl);me.x=p.x;me.z=p.z}
  const gy=seated?me.seatY:groundY(me.x,me.z,me.fl);if(!W.onGround){W.vy-=22*dt;me.y+=W.vy*dt;if(me.y<=gy){me.y=gy;W.onGround=true;W.vy=0}}else me.y+=(gy-me.y)*Math.min(1,dt*(seated?20:14));
  const moving=Math.hypot(vx,vz)>.1;if(moving&&me.act!=='car'){const tr=Math.atan2(vx,vz);let d=tr-me.ry;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;me.ry+=d*Math.min(1,dt*12)}
  me.vx=vx;me.vz=vz;me.moving=moving;
  const swim=gy<-.3&&W.onGround;me.anim=me.act==='bike'||me.act==='car'?me.act:!W.onGround?'jump':swim?'swim':moving?(Math.hypot(vx,vz)>4?'run':'walk'):(me.act||me.emoAnim&&W.t<me.emoUntil&&me.emoAnim||'idle');
  if(moving&&me.act!=='car'&&W.t-(W.stepT||0)>(me.anim==='run'?.22:.34)){W.stepT=W.t;if(!swim)sfx('step');else if(Math.random()<.3)sfx('splash')}
  o.position.set(me.x,me.y,me.z);o.rotation.y=me.ry;animChar(o,me.anim,W.t);if(seated&&me.swing&&me.act==='sit')o.position.z+=Math.sin(W.t*2)*.12;if(!seated)me.swing=false;
  W.px=me.x;W.pz=me.z;livePublish3D(false);p2pPos();
}
function jump(){if(!W.onGround||!LV.me)return;if(LV.me.act){standUp();return}W.onGround=false;W.vy=7.5;sfx('jump');haptic(10);LV.me.act=''}
/* ---------- camera ---------- */
const CAMS={follow:{d:8.5,p:.62,n:'Theo sau'},near:{d:4.2,p:.32,n:'Cận cảnh'},high:{d:15,p:1.05,n:'Nhìn từ trên'},free:{d:9,p:.7,n:'Xoay tự do'}};
function cycleCam(){const ks=Object.keys(CAMS);W.cam=ks[(ks.indexOf(W.cam)+1)%ks.length];W.dist=CAMS[W.cam].d;W.pitch=CAMS[W.cam].p;toast('🎥 Góc nhìn: '+CAMS[W.cam].n);ls.set('cam',W.cam)}
function stepCamera(dt){
  const me=LV.me;if(!me)return;camAssist(dt);const ty=me.y+1.1,dist=W.edit?16:W.dist,pitch=W.edit?1.1:W.pitch;
  const cx=me.x+Math.sin(W.yaw)*Math.cos(pitch)*dist,cz=me.z+Math.cos(W.yaw)*Math.cos(pitch)*dist,cy=ty+Math.sin(pitch)*dist;
  const k=Math.min(1,dt*6);W.camera.position.x+=(cx-W.camera.position.x)*k;W.camera.position.y+=(cy-W.camera.position.y)*k;W.camera.position.z+=(cz-W.camera.position.z)*k;W.camera.lookAt(me.x,ty,me.z);
}
/* ---------- nhìn xuyên: ẩn mái, tầng 2, hạ tường phía camera ---------- */
function updateCutaway(){
  const me=LV.me;if(!me)return;const inH=inHouseXZ(me.x,me.z)||me.fl>=1;W.inHouse=inH;
  W.roof.visible=!inH;const top=inH?me.fl:99;if(!W.upper)W.upper=W.scene.children.filter(o=>o.userData&&o.userData.fl>=1);W.upper.forEach(m=>m.visible=m.userData.fl<=top);
  const camDir={x:Math.sin(W.yaw),z:Math.cos(W.yaw)};
  (W.wallMeshes||[]).forEach(m=>{const u=m.userData;let cut=false;if(inH&&u.fl===me.fl&&!u.rail){const f=u.n.x*camDir.x+u.n.z*camDir.z;cut=u.ext?f>.3:Math.abs(f)>.3}
    m.scale.y=cut?.12:1;m.position.y=u.fl*F2Y+(cut?u.h*.06:u.h/2)});
  W.itemObjs.forEach(o=>{const it=o.userData.item;o.visible=(it.fl||0)<=top});
  if(W.ptObj&&LV.pt)W.ptObj.visible=(LV.pt.fl||0)<=top&&!!LV.ptPrev;
}
