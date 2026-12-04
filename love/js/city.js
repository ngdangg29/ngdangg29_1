/* ================= 4.3: 🏙️ Khôi phục thị trấn & Khu đô thị hiện đại =================
   - Thị trấn được sửa lành mọi chỗ quái phá; thị trấn + khu đô thị là vùng an toàn (đội bảo vệ đuổi quái). Bật/tắt trong ⋯ → Quái vật.
   - Bản đồ mở rộng về phía nam: đại lộ 4 làn có dải phân cách, 2 ngã tư đèn giao thông, xe cộ chạy & dừng đèn đỏ, vỉa hè lát gạch, đèn LED,
     cao ốc kính (ban đêm sáng đèn từng ô cửa), TTTM Đôi Ta có bảng LED, Ngân hàng Tình Yêu (gửi tiết kiệm có lãi, đổi kim cương),
     trạm xăng & rửa xe, công viên hồ + cầu khoá tình yêu, Tháp Đôi Ta 60 m (đài quan sát 360°), phố đêm ăn vặt, sân bóng sút phạt đền,
     tàu điện trên cao 3 ga + đi nhanh khắp bản đồ. Khối tĩnh được gộp lại → ít lần vẽ, nhẹ máy. */
const CITY={x0:-60,x1:60,z0:57,z1:136,cz:[80,108],mm:[],cars:[],built:false,nk:0,fixed:0};
function inSafe(x,z){return (x>-31&&x<31&&z>13&&z<=60)||(z>=56&&Math.abs(x)<=64)}
function citySafe(){return ls.get('citySafe',true)}
function inCity(x,z){return z>55&&Math.abs(x)<64}
/* ranh giới mới: phía nam mở tới z=136 trong bề ngang ±60 */
function wBound(p){if(p.z>62){p.x=clamp(p.x,-60,60);p.z=Math.min(p.z,CITY.z1)}else{p.x=clamp(p.x,-62,62);p.z=Math.max(p.z,-62)}}
ZONES.push({k:'city',n:'Khu đô thị',e:'🏙️',x:9.5,z:92,r:40});

/* ---------- vật liệu & hoạ tiết ---------- */
const FAC={};
function facMat(k){if(FAC[k])return FAC[k];const P={g1:['#7fb3e0','#36597d','#e3f1ff'],g2:['#62cfc6','#2b6f75','#e2fffc'],g3:['#3f4d61','#1b2330','#a9bdd3'],cc:['#efe3d0','#a48d6c','#fffaf0'],pk:['#f4bfd0','#a85d78','#fff2f7']}[k]||['#9fb4c8','#3a4656','#eef4fa'];
  const [base,frame,hi]=P,r=seeded(k.charCodeAt(0)*31+k.charCodeAt(1)*7);
  const map=canvasPat(128,128,(x,w,h)=>{x.fillStyle=frame;x.fillRect(0,0,w,h);for(let j=0;j<4;j++)for(let i=0;i<4;i++){const gx=i*32+3,gy=j*32+5;const g=x.createLinearGradient(gx,gy,gx+26,gy+22);g.addColorStop(0,hi);g.addColorStop(.4,base);g.addColorStop(1,frame);x.fillStyle=g;x.fillRect(gx,gy,26,22)}
    x.fillStyle='rgba(255,255,255,.18)';for(let j=0;j<4;j++)x.fillRect(0,j*32,w,2)});
  const emi=canvasPat(128,128,(x,w,h)=>{x.fillStyle='#000';x.fillRect(0,0,w,h);for(let j=0;j<4;j++)for(let i=0;i<4;i++)if(r()<.45){x.fillStyle=['#ffd98a','#fff3c4','#ffe4b5','#cfe8ff'][Math.floor(r()*4)];x.fillRect(i*32+3,j*32+5,26,22)}});
  return FAC[k]=new THREE.MeshPhongMaterial({map,emissiveMap:emi,emissive:new THREE.Color('#ffffff'),emissiveIntensity:0,shininess:70,specular:new THREE.Color('#9db7d6')})}
/* hộp có UV theo mét: mỗi ô hoạ tiết = 4 cửa x 4 tầng (12 m x 14 m) */
function facBox(w,h,d){const g=new THREE.BoxGeometry(w,h,d),uv=g.attributes.uv;for(let i=0;i<24;i++){const f=Math.floor(i/4);let u=uv.getX(i),v=uv.getY(i);if(f<2){u*=d/12;v*=h/14}else if(f<4){u=.02;v=.02}else{u*=w/12;v*=h/14}uv.setXY(i,u,v)}return g}
function noiseFill(x,w,h,base,n,seed){x.fillStyle=base;x.fillRect(0,0,w,h);const r=seeded(seed);for(let i=0;i<n;i++){const c=60+Math.floor(r()*36);x.fillStyle=`rgba(${c},${c},${c+8},.45)`;x.fillRect(r()*w,r()*h,2,2)}}
function blvdTex(){return canvasPat(256,128,(x,w,h)=>{noiseFill(x,w,h,'#4b4f58',700,23);x.fillStyle='#f4f1e8';x.fillRect(6,0,3,h);x.fillRect(w-9,0,3,h);[-4.4,4.4].forEach(m=>x.fillRect((m+8)*16-1.5,0,3,48));x.fillStyle='#f2c14e';[-1.45,1.45].forEach(m=>x.fillRect((m+8)*16-1.5,0,3,h))},[1,79/8])}
function crossTex(len){return canvasPat(128,128,(x,w,h)=>{noiseFill(x,w,h,'#4b4f58',350,29);x.fillStyle='#f4f1e8';x.fillRect(5,0,3,h);x.fillRect(w-8,0,3,h);x.fillStyle='#f2c14e';x.fillRect(60,0,3,h);x.fillRect(65,0,3,h)},[1,len/8])}
function zebraTex(rep){return canvasPat(64,16,(x,w,h)=>{x.fillStyle='#4b4f58';x.fillRect(0,0,w,h);x.fillStyle='#f4f1e8';x.fillRect(8,0,32,h)},[rep,1])}
function paverTex(rx,rz){return canvasPat(128,128,(x,w,h)=>{x.fillStyle='#b9bdc4';x.fillRect(0,0,w,h);const r=seeded(17);for(let j=0;j<8;j++)for(let i=-1;i<5;i++){const c=192+Math.floor(r()*24);x.fillStyle=`rgb(${c},${c+2},${c+6})`;x.fillRect(i*32+(j%2?16:0)+1,j*16+1,30,14)}},[rx,rz])}
function fieldTex(){return canvasPat(256,128,(x,w,h)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#4fae4c':'#5cbd58';x.fillRect(i*32,0,32,h)}x.strokeStyle='#ffffff';x.lineWidth=3;x.strokeRect(4,4,w-8,h-8);x.beginPath();x.moveTo(w/2,4);x.lineTo(w/2,h-4);x.stroke();x.beginPath();x.arc(w/2,h/2,18,0,7);x.stroke();x.strokeRect(4,h/2-30,30,60);x.strokeRect(w-34,h/2-30,30,60)})}
function cMesh(g,m,x,y,z,p){return mesh(g,m,x,y,z,p||CITY.root)}
function cBox(x,z,w,d){W.circles.push({x,z,r:Math.max(w,d)/2,fl:0,box:{x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2}})}
function cPlane(w,d,mat,x,y,z,ry){const p=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat);p.rotation.x=-Math.PI/2;if(ry)p.rotation.z=ry;p.position.set(x,y,z);p.receiveShadow=true;CITY.root.add(p);return p}
function cSign(t,x,y,z,h){const s=textSprite(t,{h:h||.5});s.position.set(x,y,z);CITY.root.add(s);return s}
function mm(x0,x1,z0,z1,c){CITY.mm.push({x0,x1,z0,z1,c})}

/* ---------- công trình ---------- */
function tower(x,z,w,d,h,k,o={}){const g=new THREE.Group();g.position.set(x,0,z);CITY.root.add(g);
  const m=new THREE.Mesh(facBox(w,h,d),facMat(k));m.position.y=h/2;m.castShadow=m.receiveShadow=true;g.add(m);
  mesh(rbox(w+.3,.5,d+.3,.08,1),'#d5d9e0',0,h+.25,0,g);mesh(rbox(w+.4,1.3,d+.4,.06,1),o.base||'#28303c',0,.65,0,g);
  if(o.heli){mesh(cyl(Math.min(w,d)*.36,Math.min(w,d)*.36,.12,20),'#3d4450',0,h+.56,0,g);mesh(tor(Math.min(w,d)*.22,.06),'#ffd166',0,h+.64,0,g).rotation.x=Math.PI/2}
  else{mesh(rbox(w*.32,.9,d*.3,.06,1),'#9aa0a8',w*.18,h+.95,-d*.16,g);mesh(rbox(w*.22,.6,d*.24,.06,1),'#b3b8bf',-w*.22,h+.8,d*.2,g)}
  if(o.spire)mesh(cyl(.06,.22,o.spire,6),'#c0c6cf',0,h+.5+o.spire/2,0,g);
  if(o.led)mesh(rbox(w+.5,.28,d+.5,.04,1),CITY.ledMat,0,h-.7,0,g).castShadow=false;
  cBox(x,z,w+.4,d+.4);mm(x-w/2,x+w/2,z-d/2,z+d/2,o.mc||'#6f7b8c');return g}
function cTree(x,z,s=1,pink){mesh(cyl(.13*s,.18*s,1.5*s,7),'#7a5236',x,.75*s,z,CITY.root);const c=pink?['#ffb7c5','#ff8fab','#ffc8d5']:['#4caf50','#5cb85c','#43a047'];
  [[0,2,0,.95],[.42,1.75,.2,.65],[-.4,1.85,-.2,.7],[0,2.55,0,.62]].forEach(([a,b,cc,r],i)=>mesh(sph(r*s,9,7),c[i%3],x+a*s,b*s,z+cc*s,CITY.root));W.circles.push({x,z,r:.35*s,fl:0})}
function cLamp(x,z,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;CITY.root.add(g);mesh(cyl(.07,.1,6,8),'#3a3f48',0,3,0,g);mesh(rbox(1.5,.1,.1,.03,1),'#3a3f48',.7,5.95,0,g);
  mesh(rbox(.9,.1,.32,.04,1),CITY.lampMat,1.15,5.86,0,g).castShadow=false;W.circles.push({x,z,r:.18,fl:0})}
function cBench(x,z,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;CITY.root.add(g);mesh(rbox(1.7,.07,.5,.03,1),'#d9dde3',0,.46,0,g);mesh(rbox(1.7,.4,.05,.02,1),'#8d6e63',0,.72,-.22,g);[-.7,.7].forEach(p=>mesh(rbox(.06,.46,.5,.02,1),'#3a3f48',p,.23,0,g));W.circles.push({x,z,r:.55,fl:0})}
function curb(x1,z1,x2,z2){const L=Math.hypot(x2-x1,z2-z1),m=cMesh(rbox(L,.16,.28,.04,1),'#a7adb6',(x1+x2)/2,.08,(z1+z2)/2);m.rotation.y=-Math.atan2(z2-z1,x2-x1);m.castShadow=false}

function buildCity(){if(CITY.built)return;CITY.built=true;const root=new THREE.Group();CITY.root=root;W.scene.add(root);
  CITY.ledMat=new THREE.MeshBasicMaterial({color:'#dfe6ee'});CITY.lampMat=new THREE.MeshBasicMaterial({color:'#d9dee6'});CITY.headMat=new THREE.MeshBasicMaterial({color:'#e9ecef'});
  CITY.lantern=['#ff4d4d','#ffb703','#ff8fab'].map(c=>new THREE.MeshBasicMaterial({color:c}));
  /* nền: cỏ xa + vỉa hè lát gạch */
  const far=new THREE.Mesh(new THREE.PlaneGeometry(420,420),M('#86cf72'));far.rotation.x=-Math.PI/2;far.position.set(0,-.03,40);W.scene.add(far);
  cPlane(124,82,new THREE.MeshToonMaterial({map:paverTex(62,41),gradientMap:gradMap()}),0,.006,96.5);
  /* đại lộ + 2 đường ngang + ngã tư + vạch qua đường */
  cPlane(16,79,new THREE.MeshToonMaterial({map:blvdTex(),gradientMap:gradMap()}),0,.012,96.5);mm(-8,8,57,136,'#5b6270');
  const asph=new THREE.MeshToonMaterial({map:canvasPat(64,64,(x,w,h)=>noiseFill(x,w,h,'#4b4f58',120,31),[4,2]),gradientMap:gradMap()});
  CITY.cz.forEach(c=>{cPlane(8,120,new THREE.MeshToonMaterial({map:crossTex(120),gradientMap:gradMap()}),0,.013,c,Math.PI/2);mm(-60,60,c-4,c+4,'#5b6270');cPlane(16,8,asph,0,.014,c);
    const zb=new THREE.MeshToonMaterial({map:zebraTex(15.2/1.2),gradientMap:gradMap()}),zc=new THREE.MeshToonMaterial({map:zebraTex(8/1.2),gradientMap:gradMap()});
    [-1,1].forEach(s=>{cPlane(15.2,2.6,zb,0,.015,c+s*5.6);cPlane(8,2.6,zc,s*9.6,.015,c,Math.PI/2)});
    [-1,1].forEach(s=>{curb(s*8,57,s*8,c-4);curb(s*8,c+4,s*8,c===80?104:136);[-1,1].forEach(q=>curb(s*8,c+q*4,s*60,c+q*4))})});
  /* dải phân cách giữa + cây bụi */
  [[57.3,74.2],[85.8,102.2],[113.8,135.8]].forEach(([a,b])=>{const L=b-a,zc=(a+b)/2;cMesh(rbox(2.3,.3,L,.06,1),'#b8bcc4',0,.15,zc);cMesh(rbox(2,.06,L-.2,.02,1),'#5fae4e',0,.32,zc);cBox(0,zc,2.3,L);
    for(let z=a+1;z<b-.5;z+=2.6)cMesh(sph(.42,8,6),(Math.round(z)%3)?'#3f9142':'#ff8fab',0,.62,z)});
  /* cổng khu đô thị */
  [-1,1].forEach(s=>{const p=cMesh(facBox(1.3,15,1.3),facMat('g3'),s*9.2,7.5,57.6);cBox(s*9.2,57.6,1.4,1.4)});cMesh(rbox(19.8,1.3,1.4,.1,1),'#28303c',0,15.3,57.6);cMesh(rbox(19.9,.25,1.5,.04,1),CITY.ledMat,0,14.55,57.6).castShadow=false;
  cSign('🏙️ KHU ĐÔ THỊ ĐÔI TA',0,16.6,57.6,1);
  /* đèn đường LED, cây vỉa hè, ghế */
  for(let z=63;z<135;z+=11){if(!CITY.cz.some(c=>Math.abs(z-c)<6)){cLamp(9.1,z,Math.PI);cLamp(-9.1,z,0)}if(!CITY.cz.some(c=>Math.abs(z+5.5-c)<6)&&z+5.5<135){cTree(10.6,z+5.5,.9);cTree(-10.6,z+5.5,.9)}}
  CITY.cz.forEach(c=>[-1,1].forEach(q=>{for(let x=14;x<60;x+=12){cLamp(x,c+q*4.9,q>0?-Math.PI/2:Math.PI/2);cLamp(-x,c+q*4.9,q>0?-Math.PI/2:Math.PI/2)}}));
  [[10.4,70],[-10.4,90],[10.4,100],[-10.4,121]].forEach(([x,z])=>cBench(x,z,x>0?-Math.PI/2:Math.PI/2));
  /* ---- dãy A (z 59–73) ---- */
  // TTTM Đôi Ta
  const mall=cMesh(facBox(26,10,12),facMat('g3'),-27,5,67);mall.castShadow=true;cMesh(rbox(26.6,.6,12.6,.08,1),'#e9ecef',-27,10.3,67);cMesh(rbox(26.4,.5,12.4,.06,1),'#e9ecef',-27,4.2,67);
  cMesh(rbox(1.8,.25,7,.06,1),'#e9ecef',-13.2,3.3,67);[-2.8,2.8].forEach(dz=>cMesh(cyl(.08,.08,3.2,8),'#c0c6cf',-12.5,1.6,67+dz));cBox(-27,67,26.2,12.2);mm(-40,-14,61,73,'#3f4d61');
  const bb=new THREE.Mesh(new THREE.PlaneGeometry(10,4.4),new THREE.MeshBasicMaterial({map:billboardTex()}));bb.position.set(-13.88,7,67);bb.rotation.y=Math.PI/2;bb.userData.dyn=1;root.add(bb);
  cSign('🛍️ TTTM Đôi Ta',-13,11.6,67,.7);
  tower(-50,66,9,10,36,'g2',{led:1,heli:1});
  // Ngân hàng, cao ốc, trạm xăng
  tower(19,66,10,10,28,'cc',{base:'#8d6e63',mc:'#a48d6c'});cMesh(rbox(.8,.25,6,.06,1),'#e9ecef',13.4,3.6,66);[-2.4,0,2.4].forEach(dz=>cMesh(cyl(.22,.22,3.5,10),'#f7f3ee',13.3,1.75,66+dz));cSign('🏦 Ngân hàng Tình Yêu',13.2,5,66,.6);
  tower(31,64,8,8,44,'g1',{led:1,spire:7});
  const gs=new THREE.Group();gs.position.set(47,0,67);root.add(gs);mesh(rbox(10,.5,7,.08,1),'#f7f3ee',0,4.7,0,gs);mesh(rbox(10.1,.35,7.1,.04,1),'#e63946',0,4.3,0,gs);
  [[-4,-2.8],[4,-2.8],[-4,2.8],[4,2.8]].forEach(([a,b])=>{mesh(cyl(.18,.18,4.4,8),'#c0c6cf',a,2.2,b,gs);W.circles.push({x:47+a,z:67+b,r:.25,fl:0})});
  [-2,2].forEach(a=>{mesh(rbox(.7,1.4,.5,.06,1),'#e9ecef',a,.7,0,gs);mesh(rbox(.5,.35,.06,.02,1),'#2b3d55',a,1.15,.26,gs);W.circles.push({x:47+a,z:67,r:.45,fl:0})});
  cPlane(11,8,M('#9aa0a8'),47,.009,67);mesh(rbox(1.2,6,.3,.06,1),'#e63946',6,3,-4.5,gs);cSign('⛽ Trạm xăng & rửa xe',47,6.6,67,.55);mm(42,52,63.5,70.5,'#e9ecef');
  /* ---- dãy B (z 87–101) ---- */
  // Công viên Hồ Tình Yêu
  cPlane(45,14,M('#7cc96b'),-34.5,.016,94);mm(-57,-12,87,101,'#8fd17c');
  const lake=new THREE.Mesh(new THREE.CircleGeometry(1,40),new THREE.MeshPhongMaterial({color:'#4fb3d9',shininess:90}));lake.rotation.x=-Math.PI/2;lake.scale.set(9,4.6,1);lake.position.set(-34,.03,94);root.add(lake);
  const rim=new THREE.Mesh(new THREE.RingGeometry(1,1.06,40),M('#d5c4a8'));rim.rotation.x=-Math.PI/2;rim.scale.set(9,4.6,1);rim.position.set(-34,.035,94);root.add(rim);mm(-43,-25,89.4,98.6,'#4fb3d9');
  [[-28.6,94,4.2],[-39.4,94,4.2],[-36.9,91,1.3],[-31.1,91,1.3],[-36.9,97,1.3],[-31.1,97,1.3]].forEach(([x,z,r])=>W.circles.push({x,z,r,fl:0}));
  for(let i=0;i<10;i++){const z0=BR.z-BR.hl+i*BR.hl*.2,z1=z0+BR.hl*.2,zm=(z0+z1)/2,y=brY(zm),sl=Math.atan2(brY(z1)-brY(z0),z1-z0);const d=cMesh(rbox(2.6,.18,BR.hl*.2+.05,.03,1),'#c97b63',BR.x,y-.02,zm);d.rotation.x=-sl;
    [-1,1].forEach(s=>{const r=cMesh(rbox(.08,.08,BR.hl*.2+.05,.02,1),'#8d5a44',BR.x+s*1.25,y+.75,zm);r.rotation.x=-sl;cMesh(cyl(.04,.04,.75,6),'#8d5a44',BR.x+s*1.25,y+.38,z0)})}
  cSign('🔒 Cầu khoá tình yêu',BR.x,3.2,BR.z,.5);cSign('🌸 Công viên Hồ Tình Yêu',-12.6,4.2,94,.55);
  [[-52,89],[-52,99],[-46,99.5],[-22,99.5],[-16,89],[-16,99],[-46,88.5],[-22,88.5]].forEach(([x,z],i)=>cTree(x,z,1.05,i%2===0));
  [[-49,94,Math.PI/2],[-19,94,-Math.PI/2]].forEach(([x,z,r])=>cBench(x,z,r));
  // Tháp Đôi Ta & cao ốc
  const tw=new THREE.Group();tw.position.set(34,0,94);root.add(tw);const pod=new THREE.Mesh(facBox(16,6,10),facMat('g3'));pod.position.y=3;tw.add(pod);cBox(34,94,16.2,10.2);mm(26,42,89,99,'#3f4d61');
  mesh(cyl(2.4,3,58,20),'#eef0f3',0,35,0,tw);CITY.podMat=new THREE.MeshPhongMaterial({color:'#7fb3e0',shininess:90,emissive:new THREE.Color('#9ad0ff'),emissiveIntensity:0});
  const p1=new THREE.Mesh(cyl(6.5,5.5,5,28),CITY.podMat);p1.position.y=52;tw.add(p1);mesh(cyl(6.9,6.9,.5,28),'#f7f3ee',0,54.8,0,tw);const p2=new THREE.Mesh(cyl(4,4.5,3,24),CITY.podMat);p2.position.y=57.5;tw.add(p2);mesh(cyl(4.3,4.3,.4,24),'#f7f3ee',0,59.2,0,tw);
  [49.4,55.3].forEach(y=>{const t=new THREE.Mesh(new THREE.TorusGeometry(6.7,.14,6,40),CITY.ledMat);t.rotation.x=Math.PI/2;t.position.y=y;tw.add(t)});mesh(cyl(.15,.5,18,8),'#c0c6cf',0,68,0,tw);
  cSign('🗼 Tháp Đôi Ta · Đài quan sát',25.6,7.4,94,.6);
  tower(17,90,6,6,38,'pk',{led:1,spire:5,mc:'#c97a93'});tower(51,99,8,7,30,'g2',{heli:1});
  /* ---- dãy C (z 115–133) ---- */
  // Phố đêm
  cPlane(43,10,M('#c48a6a'),-34.5,.016,124);mm(-56,-13,119,129,'#c48a6a');
  [-1,1].forEach(s=>{const z=124+s*5.4;for(let i=0;i<5;i++){const x=-50+i*8;stall(x,z,s,NF[(s>0?5:0)+i])}});
  for(let x=-54;x<=-14;x+=4){cMesh(rbox(.04,.04,9.4,.01,1),'#3a3f48',x,3.9,124);for(let j=0;j<5;j++){const l=cMesh(sph(.2,8,6),CITY.lantern[(j+Math.abs(Math.round(x)))%3],x,3.62,120.4+j*1.8);l.castShadow=false}}
  [-1,1].forEach(s=>{cMesh(rbox(.7,5.4,.7,.08,1),'#c1121f',-12.6,2.7,124+s*4.7);cBox(-12.6,124+s*4.7,.8,.8)});cMesh(rbox(.9,1.1,10.6,.08,1),'#c1121f',-12.6,5.6,124);cSign('🏮 Phố đêm Đôi Ta',-12.4,6.9,124,.6);
  [-1,1].forEach(s=>{for(let i=0;i<6;i++){const x=-53+i*7,z=s<0?115.4:133.4,h=8+((i*7+(s>0?3:0))%5);tower(x,z,6.2,4,h,['cc','pk','g2','cc','g1','pk'][(i+(s>0?2:0))%6],{base:'#6d4c41',mc:'#a48d6c'})}});
  // Sân bóng
  cPlane(32,16,new THREE.MeshToonMaterial({map:fieldTex(),gradientMap:gradMap()}),35,.017,124);mm(19,51,116,132,'#5cbd58');
  [19.3,50.7].forEach(x=>{const s=x<30?1:-1;[-2.5,2.5].forEach(dz=>{cMesh(cyl(.09,.09,2.4,8),'#ffffff',x,1.2,124+dz);W.circles.push({x,z:124+dz,r:.15,fl:0})});cMesh(cyl(.09,.09,5.1,8),'#ffffff',x,2.4,124).rotation.x=Math.PI/2;
    const n=cMesh(new THREE.BoxGeometry(1.4,2.4,5),new THREE.MeshBasicMaterial({color:'#ffffff',wireframe:true,transparent:true,opacity:.5}),x-s*.7,1.2,124);n.castShadow=false});
  for(let i=0;i<3;i++)cMesh(rbox(26,.5,1,.04,1),['#e63946','#f1faee','#457b9d'][i],35,.25+i*.5,133+i);cBox(35,134,26,3);
  [[18.5,115.5],[51.5,115.5],[18.5,132.5],[51.5,132.5]].forEach(([x,z])=>{cMesh(cyl(.16,.24,13,8),'#8d99ae',x,6.5,z);cMesh(rbox(2,1.1,.4,.06,1),'#3a3f48',x,13,z);cMesh(rbox(1.8,.9,.1,.02,1),CITY.lampMat,x,13,z+(z<120?.25:-.25)).castShadow=false;W.circles.push({x,z,r:.3,fl:0})});
  cSign('⚽ Sân bóng Đôi Ta',35,4.5,115.6,.6);
  /* ---- tàu điện trên cao ---- */
  cMesh(rbox(1.6,.8,79,.1,1),'#e9ecef',0,9.6,96.5);cMesh(rbox(1.7,.18,79,.03,1),'#ff5f86',0,9.15,96.5).castShadow=false;
  for(let z=59;z<136;z+=8){if(CITY.cz.some(c=>Math.abs(z-c)<6.5))continue;cMesh(cyl(.42,.55,9.2,10),'#cfd3d9',0,4.6,z);cMesh(rbox(2.2,.4,1.4,.06,1),'#cfd3d9',0,9.2,z)}
  STN.forEach(([k,n,sx,sz])=>{cMesh(rbox(5,.3,12,.05,1),'#d5d9e0',0,9.05,sz);cMesh(rbox(5.4,.12,12.4,.04,1),new THREE.MeshPhongMaterial({color:'#bfe3ff',transparent:true,opacity:.55,shininess:90}),0,12.2,sz);
    [[-2.5,-6],[2.5,-6],[-2.5,6],[2.5,6]].forEach(([a,b])=>cMesh(cyl(.08,.08,3,6),'#9aa0a8',a,10.7,sz+b));cSign(n,0,13.2,sz,.6);
    const kz=new THREE.Group();kz.position.set(sx,0,sz);root.add(kz);mesh(rbox(1.8,2.6,1.2,.1,1),'#e9ecef',0,1.3,0,kz);mesh(rbox(1.9,.4,1.3,.05,1),'#ff5f86',0,2.6,0,kz);W.circles.push({x:sx,z:sz,r:.9,fl:0})});
  /* trạm xe buýt */
  [[9.8,88],[-9.8,116]].forEach(([x,z])=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=x>0?-Math.PI/2:Math.PI/2;root.add(g);mesh(rbox(3.2,.12,1.4,.04,1),'#e9ecef',0,2.5,0,g);
    mesh(rbox(3.2,2.3,.06,.02,1),new THREE.MeshPhongMaterial({color:'#bfe3ff',transparent:true,opacity:.45,shininess:90}),0,1.25,-.65,g);[-1.5,1.5].forEach(a=>mesh(cyl(.05,.05,2.5,6),'#9aa0a8',a,1.25,.6,g));mesh(rbox(2.4,.08,.4,.02,1),'#8d6e63',0,.5,-.4,g)});
  /* đèn giao thông */
  CITY.tl={ns:['#ff2d2d','#ffd60a','#2dff6a'].map(c=>new THREE.MeshBasicMaterial({color:c})),ew:['#ff2d2d','#ffd60a','#2dff6a'].map(c=>new THREE.MeshBasicMaterial({color:c}))};
  CITY.cz.forEach(c=>{[[8.7,c-4.7,'ns',-1,0],[-8.7,c+4.7,'ns',1,0],[-8.7,c-4.7,'ew',0,1],[8.7,c+4.7,'ew',0,-1]].forEach(([x,z,ax,dx,dz])=>{cMesh(cyl(.09,.11,5,8),'#2f343c',x,2.5,z);
    const hx=x+(dx?-Math.sign(x)*3.6:0),hz=z+(dz?-Math.sign(z-c)*2.4:0);const arm=cMesh(rbox(dx?3.6:.1,.1,dz?2.4:.1,.02,1),'#2f343c',(x+hx)/2,4.9,(z+hz)/2);
    cMesh(rbox(.36,1.05,.36,.05,1),'#1f2329',hx,4.35,hz);CITY.tl[ax].forEach((m,i)=>{const l=cMesh(sph(.12,8,6),m,hx,4.7-i*.33,hz);l.castShadow=false});W.circles.push({x,z,r:.2,fl:0})})});
  /* gộp khối tĩnh → ít lần vẽ */
  mergeStatic([root],root);
  /* phần động: tàu, khoá tình yêu, xe */
  buildTrain();buildTraffic();locksRender(true);
  /* bỏ cây viền cũ nằm trong khu mới + trồng viền mới */
  W.scene.children.forEach(o=>{if(!o.isInstancedMesh||o.count!==70)return;const m=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),s=new THREE.Vector3();for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);m.decompose(p,q,s);if(p.z>52&&Math.abs(p.x)<66){m.makeScale(0,0,0);o.setMatrixAt(i,m)}}o.instanceMatrix.needsUpdate=true});
  const N=46,tr=new THREE.InstancedMesh(cyl(.25,.35,2,6),M('#7a5236'),N),cr=new THREE.InstancedMesh(sph(1.4,10,8),M('#3c8d2f'),N),m=new THREE.Matrix4(),rnd=seeded(77);
  for(let i=0;i<N;i++){let x,z;if(i<30){const s=i%2?1:-1;x=s*(66+rnd()*6);z=60+(i>>1)*5.4+rnd()*2}else{x=-62+(i-30)*8+rnd()*3;z=140+rnd()*6}const sc=.8+rnd()*.7;m.makeTranslation(x,1,z);tr.setMatrixAt(i,m);m.makeScale(sc,sc*1.1,sc);m.setPosition(x,2.6*sc,z);cr.setMatrixAt(i,m)}
  W.scene.add(tr);W.scene.add(cr);
  /* điểm tương tác */
  W.inter.push({id:'c_mall',x:-12.4,z:67,fl:0,r:3,label:()=>'Vào TTTM Đôi Ta',icon:'🛍️',act:openMall},{id:'c_bank',x:12.6,z:66,fl:0,r:3,label:()=>'Ngân hàng Tình Yêu',icon:'🏦',act:openBank},
    {id:'c_gas',x:47,z:65.6,fl:0,r:4.2,label:()=>LV.me&&LV.me.act==='car'?'Đổ xăng & rửa xe (20 🪙)':'Trạm xăng & rửa xe',icon:'⛽',act:gasWash},
    {id:'c_lock',x:BR.x,z:BR.z,fl:0,r:3.2,label:()=>`Treo khoá tình yêu (${locksAll().length})`,icon:'🔒',act:openLocks},
    {id:'c_tower',x:25,z:94,fl:0,r:3.2,label:()=>'Lên đài quan sát 56 m',icon:'🔭',act:skyView},
    {id:'c_ball',x:21.5,z:124,fl:0,r:3.2,label:()=>'Sút phạt đền',icon:'⚽',act:openPenalty},
    ...STN.map(([k,n,sx,sz])=>({id:'c_st_'+k,x:sx,z:sz,fl:0,r:2.6,label:()=>`Đi tàu điện — ${n.replace(/^\S+ /,'')}`,icon:'🚝',act:()=>openMetro(k)})),
    ...[[9.8,88],[-9.8,116]].map(([x,z],i)=>({id:'c_bus'+i,x,z,fl:0,r:2.2,label:()=>'Xe buýt nhanh',icon:'🚌',act:()=>openMetro()})));
}
const BR={x:-34,z:94,hl:5.6,hw:1.3};function brY(z){const u=(z-BR.z)/BR.hl;return Math.max(0,.9*(1-u*u))}
/* sạp phố đêm */
const NF=[['xien','🍢','Xiên que nướng',15,{f:18,j:6}],['tra','🧋','Trà sữa trân châu',20,{f:8,j:12},'milkt'],['pho','🍜','Phở bò',30,{f:35,e:8}],['ngo','🌽','Ngô nướng',10,{f:12,j:4}],['btn','🥞','Bánh tráng nướng',15,{f:15,j:8}],
  ['kem','🍧','Kem tuyết',15,{f:8,j:10},'ice3'],['oc','🐚','Ốc luộc',25,{f:20,j:6}],['che','🍨','Chè thập cẩm',15,{f:10,j:10},'ice2'],['bong','🎈','Bóng bay',10,{j:15},'balloon'],['gau','🧸','Gấu bông',90,{j:25},'teddy']];
function stall(x,z,s,it){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=s>0?Math.PI:0;CITY.root.add(g);mesh(rbox(3.4,1,1.3,.06,1),'#8d5a44',0,.5,0,g);mesh(rbox(3.6,.08,1.5,.03,1),'#f7f3ee',0,1.04,0,g);
  [-1.6,1.6].forEach(px=>mesh(cyl(.05,.05,1.6,6),'#3a3f48',px,1.85,-.55,g));const r=mesh(new THREE.BoxGeometry(3.8,.08,2.2),new THREE.MeshToonMaterial({map:stripeTex(['#e63946','#2a9d8f','#f4a261','#8338ec','#ff8fab'][Math.abs(Math.round(x))%5],'#fff6ec'),gradientMap:gradMap()}),0,2.6,.05,g);r.rotation.x=-.16;
  const sp=emojiSprite(it[1],.7);sp.position.set(0,1.55,0);g.add(sp);W.circles.push({x,z,r:1.5,fl:0});
  W.inter.push({id:'nf_'+it[0],x,z:z-s*1.9,fl:0,r:1.7,label:()=>`${it[2]} (${it[3]} 🪙)`,icon:it[1],act:()=>openNight(it)})}
function openNight(it){const [k,e,n,p,ef,gk]=it;openSheet(`🏮 ${e} ${n}`,`<p class="mu sm" style="margin:0">Phố đêm Đôi Ta · ${p} 🪙</p><div class="ixg"><button class="btn" id="nfEat"><b style="font-size:26px">😋</b>${/bóng|gấu/i.test(n)?'Mua cho mình':'Ăn ngay'}</button>
  ${gk?`<button class="btn ghost" id="nfGift"><b style="font-size:26px">🎁</b>Mua tặng ${esc(charLabel(partner()))}</button>`:''}</div>`,b=>{
  $('#nfEat').onclick=()=>{if(!spend(p))return;closeSheet();const me=LV.me;if(ef.f){me.emoAnim='eat';me.emoUntil=W.t+3}typeof addNeed==='function'&&addNeed(ef);bubble3D(me,`${e} ${ef.f?'Ngon quá!':'Thích quá!'}`,2500);sfx('coin');if(typeof questProg==='function')questProg('eat',1)};
  const g=$('#nfGift');if(g)g.onclick=()=>{closeSheet();giftSend(gk,'Mua ở phố đêm nè 🏮')}})}

/* ---------- bảng LED TTTM ---------- */
function billboardTex(){const c=document.createElement('canvas');c.width=512;c.height=224;const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;CITY.bb={c,t,i:0};drawBB();return t}
function drawBB(){const B=CITY.bb;if(!B)return;const x=B.c.getContext('2d'),w=512,h=224,d=new Date(),hh=String(d.getHours()).padStart(2,'0'),mi=String(d.getMinutes()).padStart(2,'0');let days='';try{days=countDays()}catch(e){}
  const L=[[days?`💞 ${days} ngày`:'💞 Đôi Ta','bên nhau thật hạnh phúc','#ff5f86','#7b2ff7'],['🛍️ TTTM Đôi Ta','Quà tặng · Thời trang · Nội thất','#0077b6','#00b4d8'],[`🕒 ${hh}:${mi}`,'Chúc hai bạn một ngày thật vui','#f77f00','#d62828'],
    ['🗼 Tháp Đôi Ta','Đài quan sát 360° · 56 m','#2a9d8f','#264653'],['🏮 Phố đêm','Ăn vặt, trà sữa, bóng bay mỗi tối','#c1121f','#ffb703'],['🚝 Tàu điện','3 ga · đi nhanh khắp bản đồ','#5a189a','#ff5f86']];
  const m=L[B.i%L.length];B.i++;const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,m[2]);g.addColorStop(1,m[3]);x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='rgba(255,255,255,.1)';for(let i=0;i<w;i+=6)x.fillRect(i,0,2,h);
  x.fillStyle='#fff';x.textAlign='center';x.font='bold 62px sans-serif';x.fillText(m[0],w/2,104);x.font='bold 32px sans-serif';x.fillText(m[1],w/2,162);B.t.needsUpdate=true}

/* ---------- tàu điện ---------- */
const STN=[['town','🏘️ Ga Thị trấn',9.8,60.5],['center','🏙️ Ga Trung tâm',-9.8,94],['night','🏮 Ga Phố đêm',9.8,128]];
function buildTrain(){const g=new THREE.Group();g.userData.dyn=1;W.scene.add(g);for(let i=0;i<3;i++){const c=new THREE.Group();c.position.z=(i-1)*7.1;g.add(c);mesh(rbox(2.3,2.1,6.8,.6),'#f7f3ee',0,0,0,c);mesh(rbox(2.36,.6,6.3,.1),'#2b3d55',0,.3,0,c);mesh(rbox(2.38,.18,6.6,.05),'#ff5f86',0,-.55,0,c)}
  CITY.train={g,i:0,dir:1,st:'stop',t:3,z:STN[0][3]};g.position.set(0,11.1,CITY.train.z)}
function stepTrain(dt){const T=CITY.train;if(!T)return;if(T.st==='stop'){T.t-=dt;if(T.t<=0){if(T.i+T.dir<0||T.i+T.dir>=STN.length)T.dir*=-1;T.from=STN[T.i][3];T.i+=T.dir;T.to=STN[T.i][3];T.st='move';T.k=0;T.dur=Math.abs(T.to-T.from)/9}}
  else{T.k=Math.min(1,T.k+dt/T.dur);const e=T.k<.5?2*T.k*T.k:1-Math.pow(-2*T.k+2,2)/2;T.z=T.from+(T.to-T.from)*e;if(T.k>=1){T.st='stop';T.t=6;const me=LV.me;if(me&&Math.hypot(me.x,me.z-T.z)<22){tone(880,.12,'sine',.04);tone(660,.16,'sine',.04,.15)}}}
  T.g.position.z=T.z}

/* ---------- xe cộ & đèn giao thông ---------- */
const LANES=[{a:'z',c:-2.8,d:1,s:57,e:136},{a:'z',c:-6,d:1,s:57,e:136},{a:'z',c:2.8,d:-1,s:136,e:57},{a:'z',c:6,d:-1,s:136,e:57},
  {a:'x',c:82,d:1,s:-61,e:61},{a:'x',c:78,d:-1,s:61,e:-61},{a:'x',c:110,d:1,s:-61,e:61},{a:'x',c:106,d:-1,s:61,e:-61}];
/* 4.24: mật độ xe & người đi đường (1 = ít — mặc định, 2 = đông như cũ) */
function traf424(){return ls.get('traf',1)}
function buildTraffic(){const per=traf424()>1?(quality()==='low'?[2,1,2,1,1,1,1,1]:[3,2,3,2,2,2,2,2]):(quality()==='low'?[1,0,1,0,0,0,1,0]:[1,1,1,0,1,0,1,0]);const N=per.reduce((a,b)=>a+b,0);
  const body=new THREE.InstancedMesh(rbox(1.8,.62,4.1,.14,1),new THREE.MeshPhongMaterial({color:'#ffffff',shininess:70}),N),cab=new THREE.InstancedMesh(rbox(1.56,.55,2.1,.16,1),new THREE.MeshPhongMaterial({color:'#24303f',shininess:90}),N),
    wh=new THREE.InstancedMesh(cyl(.33,.33,.26,10),M('#1d1d22'),N*4),hl=new THREE.InstancedMesh(rbox(.34,.13,.06,.02,1),CITY.headMat,N*2);
  [body,cab,wh,hl].forEach(m=>{m.frustumCulled=false;m.userData.dyn=1;W.scene.add(m)});const COLS=['#e63946','#f1faee','#457b9d','#ffb703','#2a9d8f','#8d99ae','#ff8fab','#1d3557','#fb8500','#6a4c93','#06d6a0','#ffffff'];
  let i=0;per.forEach((n,li)=>{const L=LANES[li],len=Math.abs(L.e-L.s);for(let k=0;k<n;k++){const c={L,p:L.s+L.d*len*(k+.3)/n,v:6,vmax:6.5+Math.random()*3,i};body.setColorAt(i,new THREE.Color(COLS[(i*5)%COLS.length]));CITY.cars.push(c);i++}});
  body.instanceColor.needsUpdate=true;const lm=(x,y,z,rz)=>{const m=new THREE.Matrix4();if(rz)m.makeRotationZ(rz);m.setPosition(x,y,z);return m};
  CITY.tr={body,cab,wh,hl,Lb:lm(0,.6,0),Lc:lm(0,1.15,-.25),Lw:[[.86,1.3],[-.86,1.3],[.86,-1.3],[-.86,-1.3]].map(([x,z])=>lm(x,.33,z,Math.PI/2)),Lh:[.55,-.55].map(x=>lm(x,.62,2.06)),m:new THREE.Matrix4(),t:new THREE.Matrix4(),q:new THREE.Quaternion(),s:new THREE.Vector3(),pos:new THREE.Vector3(),hornT:0}}
function tlState(ax){const t=(W.t||0)%22;if(ax==='z')return t<9?'g':t<11?'y':'r';return t<11?'r':t<20?'g':'y'}
function stepTraffic(dt){const T=CITY.tr;if(!T)return;const me=LV.me,pt=LV.pt&&LV.ptPrev&&ptOn(LV.ptPrev)?LV.pt:null;
  const ns=tlState('z'),ew=tlState('x');['ns','ew'].forEach((ax,j)=>{const st=j?ew:ns;CITY.tl[ax].forEach((m,i)=>m.color.set(['r','y','g'][i]===st?['#ff2d2d','#ffd60a','#2dff6a'][i]:['#4a1c1c','#4a4216','#16402a'][i]))});
  CITY.cars.forEach(c=>{const L=c.L,d=L.d;let vt=c.vmax;
    CITY.cars.forEach(o=>{if(o===c||o.L!==L)return;const ah=(o.p-c.p)*d;if(ah>0&&ah<12)vt=Math.min(vt,Math.max(0,(ah-5.2)*1.3))});
    const st=L.a==='z'?ns:ew,stops=L.a==='z'?CITY.cz.map(cc=>cc-d*6.6):[-d*10.6];
    if(st!=='g')stops.forEach(sl=>{const dist=(sl-(c.p+d*2.1))*d;if(dist>-.4&&dist<16&&!(st==='y'&&dist<3))vt=Math.min(vt,Math.max(0,dist*1.1))});
    [me,pt].forEach(q=>{if(!q||(q.fl||0)!==0)return;const along=L.a==='z'?q.z:q.x,perp=L.a==='z'?q.x:q.z,ah=(along-c.p)*d;if(Math.abs(perp-L.c)<1.7&&ah>0&&ah<7){vt=0;if(q===me&&ah<4.5&&W.t-T.hornT>4){T.hornT=W.t;tone(420,.12,'square',.035);tone(420,.12,'square',.035,.18)}}});
    c.v+=(vt-c.v)*Math.min(1,dt*(vt<c.v?4:1.6));c.p+=d*c.v*dt;
    if((c.p-L.e)*d>0){const blocked=CITY.cars.some(o=>o!==c&&o.L===L&&Math.abs(o.p-L.s)<7);if(!blocked){c.p=L.s;c.v=c.vmax*.6}else c.p=L.e}
    const fromS=Math.abs(c.p-L.s),toE=Math.abs(L.e-c.p),sc=clamp(Math.min(fromS,toE)/2,0,1),x=L.a==='z'?L.c:c.p,z=L.a==='z'?c.p:L.c,ry=L.a==='z'?(d>0?0:Math.PI):(d>0?Math.PI/2:-Math.PI/2);
    T.q.setFromAxisAngle(new THREE.Vector3(0,1,0),ry);T.pos.set(x,0,z);T.s.set(sc,sc,sc);T.m.compose(T.pos,T.q,T.s);
    T.t.multiplyMatrices(T.m,T.Lb);T.body.setMatrixAt(c.i,T.t);T.t.multiplyMatrices(T.m,T.Lc);T.cab.setMatrixAt(c.i,T.t);T.Lw.forEach((w,k)=>{T.t.multiplyMatrices(T.m,w);T.wh.setMatrixAt(c.i*4+k,T.t)});T.Lh.forEach((w,k)=>{T.t.multiplyMatrices(T.m,w);T.hl.setMatrixAt(c.i*2+k,T.t)})});
  [T.body,T.cab,T.wh,T.hl].forEach(m=>m.instanceMatrix.needsUpdate=true)}

/* ---------- khoá tình yêu ---------- */
function locksAll(){return Object.entries((S.state&&S.state.locks)||{}).filter(([k,v])=>v&&v.t).map(([id,v])=>({id,...v})).sort((a,b)=>a.t-b.t)}
function locksRender(force){const L=locksAll();if(!force&&CITY.lockN===L.length)return;CITY.lockN=L.length;if(!CITY.lockM){const m=new THREE.InstancedMesh(rbox(.14,.17,.07,.03,1),new THREE.MeshPhongMaterial({color:'#ffffff',shininess:100,specular:new THREE.Color('#ffffff')}),132);m.frustumCulled=false;m.userData.dyn=1;W.scene.add(m);CITY.lockM=m}
  const M4=new THREE.Matrix4(),n=Math.min(132,L.length);for(let i=0;i<n;i++){const it=L[i],side=i%2?1:-1,k=i>>1,z=BR.z-BR.hl+.5+(k%24)*.42,row=Math.floor(k/24);M4.makeRotationY(side*Math.PI/2);M4.setPosition(BR.x+side*1.29,brY(z)+.62-row*.16,z);CITY.lockM.setMatrixAt(i,M4);CITY.lockM.setColorAt(i,new THREE.Color(it.c||'#ff5f86'))}
  CITY.lockM.count=n;CITY.lockM.instanceMatrix.needsUpdate=true;if(CITY.lockM.instanceColor)CITY.lockM.instanceColor.needsUpdate=true}
function openLocks(){const L=locksAll(),C=['#ff5f86','#ffd166','#06d6a0','#4cc9f0','#c77dff','#e63946','#c0c6cf'];let col=C[0];
  openSheet('🔒 Cầu khoá tình yêu',`<p class="mu sm" style="margin:0">Khắc lời hẹn ước lên ổ khoá, treo lên cầu rồi ném chìa xuống hồ 🗝️💦 · đã có ${L.length} ổ khoá</p>
    <input id="lkMsg" maxlength="40" placeholder="VD: A ♥ B · mãi bên nhau"><div class="row" id="lkCol">${C.map((c,i)=>`<button class="lk-c${i?'':' on'}" data-c="${c}" style="background:${c}" aria-label="Màu ${i+1}"></button>`).join('')}</div>
    <button class="btn" id="lkGo">🔒 Treo khoá (50 🪙)</button><div class="lk-list">${L.slice(-30).reverse().map(l=>`<div class="lk-it"><span class="lk-dot" style="background:${l.c}">🔒</span><b>${esc(l.msg||'♥')}</b><span class="mu sm">${esc(nm(l.by))} · ${new Date(l.t).toLocaleDateString('vi-VN')}</span></div>`).join('')||'<p class="mu sm">Chưa có ổ khoá nào — hãy là người đầu tiên!</p>'}</div>`,b=>{
    b.querySelectorAll('[data-c]').forEach(x=>x.onclick=()=>{col=x.dataset.c;b.querySelectorAll('[data-c]').forEach(y=>y.classList.toggle('on',y===x))});
    $('#lkGo').onclick=()=>{const msg=$('#lkMsg').value.trim();if(!msg){toast('Viết lời hẹn ước lên ổ khoá nhé');return}if(!spend(50))return;const id='l'+Date.now().toString(36)+S.me;setState({locks:{[id]:{t:Date.now(),by:S.me,msg,c:col}}},{silent:true});closeSheet();
      locksRender(true);const me=LV.me;puff(BR.x,1.6,BR.z,'🔒',3,.45);setTimeout(()=>{puff(BR.x+3,.4,BR.z+1,'💦',4,.5);tone(300,.25,'sine',.05)},700);sfx('love');toast('🔒 Đã treo khoá — chìa đã ném xuống hồ 🗝️💦');sendNote(`🔒 ${nm(S.me)} vừa treo khoá tình yêu: “${msg}”`);onceDay('lock',()=>addCoins(20))}})}

/* ---------- đài quan sát 360° ---------- */
function skyView(){if(W.pano)return;const me=LV.me;W.pano={a:Math.atan2(me.z-94,me.x-34),t:0,fn:W.scene.fog.near,ff:W.scene.fog.far};W.scene.fog.near=90;W.scene.fog.far=260;sfx('open');tone(520,.2,'sine',.04);tone(780,.25,'sine',.04,.25);
  const o=document.createElement('div');o.className='cty-pano';o.innerHTML='<b>🔭 Đài quan sát Tháp Đôi Ta · 56 m</b><span>Kéo để xoay · chạm ⬇️ để xuống</span><button class="btn sm" id="panoX">⬇️ Xuống</button>';(W.wrap||document.body).appendChild(o);$('#panoX').onclick=skyExit;onceDay('tower',()=>{addCoins(15);toast('🗼 Lần đầu lên tháp hôm nay +15🪙')})}
function skyExit(){if(!W.pano)return;W.scene.fog.near=W.pano.fn;W.scene.fog.far=W.pano.ff;W.pano=null;const o=document.querySelector('.cty-pano');if(o)o.remove()}
(function(){const _s=stepCamera;stepCamera=function(dt){if(!W.pano)return _s(dt);const P=W.pano;P.t+=dt;const dy=W.yaw-(P.ly??W.yaw);P.ly=W.yaw;if(dy)P.a-=dy;else if(performance.now()-(W.lastDrag||0)>1500)P.a+=dt*.14;
  const k=Math.min(1,P.t/2.6),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,y=8+48*e,R=7.6,cx=34+Math.cos(P.a)*R,cz=94+Math.sin(P.a)*R;W.camera.position.set(cx,y,cz);W.camera.lookAt(34+Math.cos(P.a)*70,y-10,94+Math.sin(P.a)*70);
  if(P.t>1&&(Math.hypot(W.joy.x,W.joy.y)>.3||W.keys.KeyW||W.keys.KeyS))skyExit();if(P.t>90)skyExit()}})();

/* ---------- sút phạt đền ---------- */
function openPenalty(){const st={n:0,g:0,log:[]};const D=[['⬅️','Trái'],['⬆️','Giữa'],['➡️','Phải']];
  const draw=()=>{const box=$('#pkBox');if(!box)return;const done=st.n>=5;box.innerHTML=`<div class="pk-goal"><span class="pk-k" style="left:${st.kp??50}%">🧤</span>${st.bp!=null?`<span class="pk-b" style="left:${st.bp}%">⚽</span>`:''}</div>
    <div class="row" style="justify-content:center;gap:6px">${[0,1,2,3,4].map(i=>`<span class="pk-dot">${st.log[i]==null?'⚪':st.log[i]?'✅':'❌'}</span>`).join('')}</div>
    <p style="text-align:center;margin:6px 0"><b>${done?(st.g>=4?'🏆 Xuất sắc!':st.g>=3?'🎉 Thắng loạt sút!':'😅 Thua rồi, thử lại nhé'):'Chọn hướng sút'}</b> · ${st.g}/${st.n}</p>
    <div class="ixg">${done?'<button class="btn" id="pkAgain">🔁 Đá lại</button>':D.map(([e,n],i)=>`<button class="btn ghost" data-pk="${i}"><b style="font-size:26px">${e}</b>${n}</button>`).join('')}</div>`;
    box.querySelectorAll('[data-pk]').forEach(x=>x.onclick=()=>{const a=+x.dataset.pk,k=Math.floor(Math.random()*3),save=k===a&&Math.random()<.8,miss=!save&&Math.random()<.1;st.kp=[15,50,85][k];st.bp=[15,50,85][a];const ok=!save&&!miss;st.log.push(ok);st.n++;if(ok)st.g++;
      tone(ok?660:200,.18,'triangle',.06);if(ok)setTimeout(()=>tone(880,.2,'triangle',.05),150);toast(ok?'⚽ VÀOOO!':save?'🧤 Thủ môn bắt được!':'💨 Bóng đi ra ngoài!');
      if(st.n>=5&&st.g>=3){onceDay('penalty',()=>{addCoins(30);toast(`🏆 Thắng loạt sút ${st.g}/5 · +30🪙`)});sendNote&&st.g===5&&sendNote(`⚽ ${nm(S.me)} vừa sút thành công cả 5 quả phạt đền!`)}draw()});
    const ag=$('#pkAgain');if(ag)ag.onclick=()=>{st.n=0;st.g=0;st.log=[];st.kp=null;st.bp=null;draw()}};
  openSheet('⚽ Sút phạt đền',`<div id="pkBox"></div>`,()=>draw())}

/* ---------- TTTM, ngân hàng, trạm xăng, tàu điện ---------- */
function openMall(){const B=[['🎁','Quà trao tay',()=>openGifts('shop')],['🛋️','Nội thất',()=>openShop()],['👗','Thời trang',()=>openWardrobe()],['🧺','Siêu thị',()=>openMarket()],['🚗','Showroom xe',()=>openGarage()],['🍖','Đồ ăn thú cưng',()=>openFoodShop()],['🎮','Khu trò chơi',()=>openGameHub()],['🎡','Vòng quay may mắn',()=>openWheel()]];
  openSheet('🛍️ TTTM Đôi Ta',`<p class="mu sm" style="margin:0">Mọi cửa hàng trong một toà nhà · tầng trệt quà tặng, tầng 2 thời trang & nội thất, tầng 3 khu trò chơi.</p><div class="ixg">${B.map(([e,n],i)=>`<button class="btn ghost" data-ml="${i}"><b style="font-size:26px">${e}</b>${n}</button>`).join('')}</div>`,
    b=>b.querySelectorAll('[data-ml]').forEach(x=>x.onclick=()=>{closeSheet();setTimeout(()=>{try{B[+x.dataset.ml][2]()}catch(e){toast('Cửa hàng đang bận, thử lại sau nhé')}},60)}))}
const BANK_R=.01;
function bankS(){const b=(S.state&&S.state.bank)||{};return {bal:b.bal||0,t:b.t||Date.now(),h:Array.isArray(b.h)?b.h:[]}}
function bankAccrue(){const b=bankS();if(!b.bal)return b;const days=(Date.now()-b.t)/864e5;if(days<1/48)return b;const bal=Math.floor(b.bal*Math.pow(1+BANK_R,days)),i=bal-b.bal;if(i>0){b.h=[...b.h,{t:Date.now(),k:'lãi',n:i}].slice(-12)}setState({bank:{bal,t:Date.now(),h:b.h}},{silent:true});return bankS()}
function openBank(){const b=bankAccrue(),coins=S.state.coins||0,gems=S.state.gems||0;
  openSheet('🏦 Ngân hàng Tình Yêu',`<div class="row"><span class="coin">🪙 Ví: <b>${fmtN(coins)}</b></span><span class="coin">🏦 Sổ tiết kiệm: <b>${fmtN(b.bal)}</b></span></div>
    <p class="mu sm" style="margin:0">Lãi ${BANK_R*100}%/ngày, cộng dồn liên tục · ngày mai nhận thêm khoảng <b>${fmtN(Math.floor(b.bal*BANK_R))} 🪙</b></p>
    <div class="row"><input id="bkN" type="number" min="1" inputmode="numeric" placeholder="Số xu" style="flex:1"><button class="btn" id="bkIn">⬇️ Gửi</button><button class="btn ghost" id="bkOut">⬆️ Rút</button></div>
    <div class="row" style="gap:6px;flex-wrap:wrap">${[100,500,1000,5000].map(n=>`<button class="chip" data-bq="${n}">${fmtN(n)}</button>`).join('')}<button class="chip" data-bq="all">Tất cả ví</button></div>
    <h3 style="margin:4px 0 0">💱 Đổi tiền</h3><div class="row" style="gap:6px;flex-wrap:wrap"><button class="btn ghost sm" id="bkG2C">💎1 → 🪙80</button><button class="btn ghost sm" id="bkC2G">🪙120 → 💎1</button><span class="mu sm">Đang có 💎 ${gems}</span></div>
    <h3 style="margin:4px 0 0">🧾 Giao dịch gần đây</h3><div class="mu sm">${b.h.slice().reverse().map(h=>`${new Date(h.t).toLocaleString('vi-VN',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})} · ${h.k} ${h.k==='rút'?'−':'+'}${fmtN(h.n)} 🪙`).join('<br>')||'Chưa có giao dịch'}</div>`,bd=>{
    const N=()=>Math.floor(+$('#bkN').value||0),log=(k,n,bal)=>{const s=bankS();setState({bank:{bal,t:Date.now(),h:[...s.h,{t:Date.now(),k,n}].slice(-12)}},{silent:true})};
    bd.querySelectorAll('[data-bq]').forEach(x=>x.onclick=()=>{$('#bkN').value=x.dataset.bq==='all'?(S.state.coins||0):x.dataset.bq});
    $('#bkIn').onclick=()=>{const n=N();if(n<=0)return toast('Nhập số xu muốn gửi');if(!spend(n))return;log('gửi',n,bankS().bal+n);sfx('coin');toast(`🏦 Đã gửi ${fmtN(n)} 🪙 vào sổ tiết kiệm`);openBank()};
    $('#bkOut').onclick=()=>{const n=N(),s=bankS();if(n<=0)return toast('Nhập số xu muốn rút');if(n>s.bal)return toast('Sổ tiết kiệm không đủ');log('rút',n,s.bal-n);addCoins(n);sfx('coin');toast(`🏦 Đã rút ${fmtN(n)} 🪙`);openBank()};
    $('#bkG2C').onclick=()=>{if((S.state.gems||0)<1)return toast('Cần ít nhất 1 💎');setState({gems:S.state.gems-1},{silent:true});addCoins(80);sfx('coin');openBank()};
    $('#bkC2G').onclick=()=>{if(!spend(120))return;setState({gems:(S.state.gems||0)+1},{silent:true});sfx('coin');openBank()}})}
function gasWash(){const me=LV.me;if(!me)return;if(me.act!=='car'){toast('🚗 Lái xe vào dưới mái trạm để đổ xăng & rửa xe nhé');if(typeof openCallCar==='function')setTimeout(openCallCar,400);return}if(!spend(20))return;sfx('coin');
  for(let i=0;i<4;i++)setTimeout(()=>{puff(me.x,.9,me.z,'🫧',6,.5);tone(900+i*60,.06,'sine',.03)},i*320);setTimeout(()=>{puff(me.x,1.3,me.z,'✨',6,.42);toast('⛽ Đầy bình · 🫧 Xe sạch bóng!');onceDay('carwash',()=>addCoins(10))},1400)}
function cityGo(x,z,label){const f=document.createElement('div');f.className='cty-fade';document.body.appendChild(f);requestAnimationFrame(()=>f.classList.add('on'));tone(660,.1,'sine',.04);tone(990,.14,'sine',.04,.12);
  setTimeout(()=>{const me=LV.me;if(me){if(me.act&&me.act!=='car'&&typeof standUp==='function')standUp();me.fl=0;me.x=x;me.z=z;me.y=0;W.target=null;livePublish3D(true)}toast(`🚝 Đã đến ${label}`);f.classList.remove('on');setTimeout(()=>f.remove(),450)},450)}
function openMetro(from){const lock=k=>(k==='pond'&&!hasLand('pond'))||(k==='beach'&&!hasLand('beach'))||(k==='forest'&&!hasLand('forest'))||(typeof zoneLock48==='function'&&zoneLock48(k));
  const D=[...STN.filter(s=>s[0]!==from).map(([k,n,x,z])=>({n,x:x+(x>0?1.6:-1.6),z})),...ZONES.filter(z=>!['city','vault'].includes(z.k)&&!lock(z.k)).map(z=>({n:`${z.e} ${z.n}`,x:z.x+(z.k==='house'?-2.25:0),z:z.z+(z.k==='house'?8:z.k==='town'?-10:3)}))];
  openSheet('🚝 Tàu điện & xe buýt nhanh',`<p class="mu sm" style="margin:0">Miễn phí · chọn điểm đến</p><div class="ixg">${D.map((d,i)=>`<button class="btn ghost" data-mt="${i}">${d.n}</button>`).join('')}</div>`,b=>b.querySelectorAll('[data-mt]').forEach(x=>x.onclick=()=>{const d=D[+x.dataset.mt];closeSheet();cityGo(d.x,d.z,d.n)}))}

/* ---------- dựng cùng các khu khác ---------- */
(function(){const _b=buildZones;buildZones=function(){_b();try{buildCity()}catch(e){console.error('city',e)}}})();
/* cầu vòm: đi lên mặt cầu */
(function(){const _g=groundY;groundY=function(x,z,fl){const y=_g(x,z,fl);if(!fl&&Math.abs(x-BR.x)<BR.hw&&Math.abs(z-BR.z)<BR.hl)return Math.max(y,brY(z));return y}})();
/* vòng lặp: tàu, xe, đèn đêm, bảng LED, khoá */
let ctyT=0,ctyB=0;W.ticks.push(dt=>{if(!W.ready||!CITY.root||!LV.me)return;const me=LV.me,near=me.z>18||W.pano;CITY.root.visible=near||quality()!=='low';
  if(near){stepTrain(dt);stepTraffic(Math.min(dt,.1))}CITY.nk+=(((W.isNight&&!(typeof vaultLight==='function'&&vaultLight()))?1:0)-CITY.nk)*Math.min(1,dt*1.2);
  ctyT+=dt;if(ctyT<.5)return;ctyT=0;const k=CITY.nk;Object.values(FAC).forEach(m=>m.emissiveIntensity=k*.95);if(CITY.podMat)CITY.podMat.emissiveIntensity=k*.7;
  CITY.lampMat.color.set(k>.5?'#fff3c4':'#d9dee6');CITY.headMat.color.set(k>.5?'#fffbe0':'#e9ecef');if(k>.5)CITY.ledMat.color.setHSL((W.t*.04)%1,.85,.6);else CITY.ledMat.color.set('#dfe6ee');
  CITY.lantern.forEach((m,i)=>m.color.set(k>.5?['#ff5a5a','#ffd166','#ffa3c0'][i]:['#d64545','#e0a21b','#e07a98'][i]));ctyB+=.5;if(ctyB>=5){ctyB=0;drawBB()}locksRender()});

/* ---------- vùng an toàn: quái không vào thị trấn & khu đô thị ---------- */
(function(){if(typeof mobTargets!=='function')return;const _t=mobTargets;CITY.allT=()=>_t();mobTargets=function(){const L=_t();return citySafe()?L.filter(t=>!inSafe(t.x,t.z)):L}})();
(function(){if(typeof outOK!=='function')return;const _o=outOK;outOK=function(x,z){return _o(x,z)&&!(citySafe()&&inSafe(x,z))}})();
let cgT=0;W.ticks.push(dt=>{if(!W.ready||typeof MOB==='undefined'||!S.state)return;cgT+=dt;if(cgT<.4)return;cgT=0;if(!citySafe())return;
  MOB.list.slice().forEach(m=>{if(!m.dead&&inSafe(m.x,m.z)){puff(m.x,.8,m.z,'🛡️',3,.5);killMob(m,1)}});
  if(!CITY.fixed&&CITY.allT){CITY.fixed=1;const D=dmgMap(),p={};let n=0;CITY.allT().forEach(t=>{if(D[t.id]&&inSafe(t.x,t.z)){p[t.id]=0;n++}});if(n){setState({mapDmg:p},{silent:true});MOB.dmgKey='';toast(`🏘️ Thị trấn đã được sửa lại như cũ (${n} chỗ) · từ nay là vùng an toàn 🛡️`)}}});
(function(){if(typeof openMobs!=='function')return;const _o=openMobs;openMobs=function(){_o();const b=$('#sheetBody');if(!b)return;const l=document.createElement('label');l.className='row sm';
  l.innerHTML=`<input type="checkbox" id="mbSafe" ${citySafe()?'checked':''} style="width:auto"> 🛡️ Thị trấn & khu đô thị là vùng an toàn (quái không vào, không phá)`;b.insertBefore(l,b.children[1]||null);
  $('#mbSafe').onchange=e=>{ls.set('citySafe',e.target.checked);CITY.fixed=0;MOB.dmgKey='';toast(e.target.checked?'🛡️ Đã bật vùng an toàn':'Đã tắt vùng an toàn')}}})();

/* ---------- bản đồ nhỏ: vẽ khu đô thị ---------- */
(function(){const _m=stepMinimap;stepMinimap=function(){_m();const cv=W.wrap&&W.wrap.querySelector('#mmap');if(!cv||cv.hidden||!LV.me||!CITY.mm.length)return;const me=LV.me;if(me.fl||me.z<20)return;
  const x=cv.getContext('2d'),sc=ls.get('mmapBig',false)?4:6,P=(a,b)=>[110+(a-me.x)*sc,110+(b-me.z)*sc];x.save();x.beginPath();x.arc(110,110,104,0,7);x.clip();x.globalAlpha=.92;
  const [a0,b0]=P(-62,56);x.fillStyle='#c9ccd2';x.fillRect(a0,b0,124*sc,82*sc);CITY.mm.forEach(r=>{const [a,b]=P(r.x0,r.z0);x.fillStyle=r.c;x.fillRect(a,b,(r.x1-r.x0)*sc,(r.z1-r.z0)*sc)});x.globalAlpha=1;
  W.inter.forEach(i=>{if(!/^c_|^nf_/.test(i.id))return;const [a,b]=P(i.x,i.z);x.fillStyle='#fff';x.beginPath();x.arc(a,b,3,0,7);x.fill()});
  if(LV.pt&&ptOn(LV.pt)&&!(LV.pt.fl)){const [a,b]=P(LV.pt.x,LV.pt.z);x.fillStyle='#2b1a30';x.beginPath();x.arc(a,b,6,0,7);x.fill()}
  x.translate(110,110);x.rotate(-me.ry+Math.PI);x.fillStyle='#e0446c';x.beginPath();x.moveTo(0,9);x.lineTo(6,-6);x.lineTo(0,-2);x.lineTo(-6,-6);x.closePath();x.fill();x.restore()}})();
