/* ================= 4.26: 🗺️ Miền Bắc mới + tối ưu toà nhà =================
   A) Vùng mới phía Bắc biệt thự (phía Tây-Bắc biệt thự: đi lên phía Bắc qua dưới cao tốc, hoặc từ vùng núi tuyết đi xuống):
      🌸 Đồi hoa — đồi thoai thoải, luống oải hương, ruộng hướng dương, hoa dại, rừng anh đào, cối xay gió quay, chỗ picnic.
      🏮 Làng đèn lồng & hồ sen — nhà cổ mái ngói, đèn lồng sáng đêm, lá sen hoa sen, đình uống trà, thả đèn hoa đăng trôi trên hồ.
      🏜️ Sa mạc ốc đảo — đồi cát, núi đá đỏ, xương rồng, ốc đảo với cây cọ, lều du mục, lạc đà.
   B) Tối ưu toà nhà: khối tĩnh gộp theo ô 48 m (thay vì một khối khổng lồ cả bản đồ) → máy chỉ vẽ phần trong tầm nhìn;
      khối ở xa quá màn sương được ẩn hẳn. Bật/tắt trong 🔍 tìm “tối ưu toà nhà”. */
/* toạ độ thiết kế (cục bộ) dời sang Tây DX6 để không đè lên Hầm kho báu (x ±6.5, z −84…−202) */
const DX6=-72,NR6={x0:-60,x1:60,z0:-150,z1:-62},NR6W={x0:-132,x1:-12,z0:-150,z1:-62},LAKE6={x:0,z:-104,r:11},OAS6={x:42,z:-118,r:5},N6={lan:[],wind:null,t:0};
function nTerrL6(x,z){const t=sm48((-63-z)/9);if(t<=0)return 0;let h=0;const wW=sm48((-12-x)/14),wE=sm48((x-14)/14);
  h+=wW*(vn48(x/13,z/13)*3.2+Math.sin(x*.08+z*.05)*.4);h+=wE*(Math.sin(x*.22+z*.09)*.55+vn48(x/9,z/9)*1.5);
  const dl=Math.hypot(x-LAKE6.x,z-LAKE6.z);if(dl<LAKE6.r+5)h=h*sm48((dl-LAKE6.r)/5)-.7*(1-sm48((dl-LAKE6.r+1)/2.5));
  const dO=Math.hypot(x-OAS6.x,z-OAS6.z);if(dO<OAS6.r+4)h=h*sm48((dO-OAS6.r)/4)-.6*(1-sm48((dO-OAS6.r+.5)/2));
  const edge=Math.min(1,(x-NR6.x0+2)/6,(NR6.x1+2-x)/6,(z-NR6.z0+2)/6);return h*t*Math.max(.25,edge)}
const E6={g:null,c:new Map()};/* độ cao mép vùng Tây tại z=−62 để nối liền mạch */
function nEdge6(x){if(x>-58||!E6.g)return 0;const i=Math.round(x);let v=E6.c.get(i);if(v==null){try{v=E6.g(i,-61.9,0)||0}catch(e){v=0}E6.c.set(i,v)}return v}
function nTerr426(x,z){const e=nEdge6(x);return nTerrL6(x-DX6,z)+(e?e*(1-sm48((-62-z)/12)):0)}
const inN426=(x,z)=>x>NR6W.x0-2&&x<NR6W.x1+2&&z>NR6W.z0-2&&z<NR6W.z1;
/* mặt đất, giới hạn đi lại */
(function(){const _g=groundY;E6.g=_g;groundY=function(x,z,fl){if(!fl&&inN426(x,z))return nTerr426(x,z);return _g.apply(this,arguments)}})();
if(typeof RG48!=='undefined')RG48.north=[NR6W.x0,NR6W.x1,NR6W.z0,NR6W.z1];
(function(){if(typeof ok48!=='function')return;const _o=ok48;ok48=function(x,z){return _o(x,z)||inR48(RG48.north,x,z)}})();
(function(){if(typeof wBound!=='function')return;const _w=wBound;wBound=function(p){if(ok48(p.x,p.z))return;const q={x:p.x,z:p.z};_w(q);const nx=clamp(p.x,NR6W.x0,NR6W.x1),nz=clamp(p.z,NR6W.z0,NR6W.z1);
  if((nx-p.x)**2+(nz-p.z)**2<(q.x-p.x)**2+(q.z-p.z)**2){p.x=nx;p.z=nz}else{p.x=q.x;p.z=q.z}}})();
if(typeof ZONES!=='undefined')ZONES.push({k:'flower',n:'Đồi hoa',e:'🌸',x:-38+DX6,z:-104,r:24},{k:'lantern',n:'Làng đèn lồng',e:'🏮',x:DX6,z:-96,r:15},{k:'desert',n:'Sa mạc ốc đảo',e:'🏜️',x:38+DX6,z:-106,r:24});
/* hầm kho báu nằm cùng dải z: chỉ coi là "trong hầm" khi ở đúng hành lang hầm */
const out6=(x,z)=>inN426(x,z)&&Math.abs(x)>VLT.x+1.5;const vx6=(f,x,z,a,t)=>{if(typeof VLT==='undefined'||!out6(x,z))return f.apply(t,a);const z0=VLT.z0;VLT.z0=-1e9;try{return f.apply(t,a)}finally{VLT.z0=z0}};
(function(){if(typeof collide==='function'){const _c=collide;collide=function(p,fl){return vx6(_c,p.x,p.z,arguments,this)}}
  if(typeof locked47==='function'){const _l=locked47;locked47=function(x,z){return vx6(_l,x,z,arguments,this)}}
  if(typeof inVault==='function'){const _v=inVault;inVault=function(){const m=LV.me;return !!_v()&&!(m&&out6(m.x,m.z))}}})();
/* ---------- dựng vùng ---------- */
function buildNorth426(){if(W48.G.north)return;const g0=grp48('north'),g=new THREE.Group(),lo=quality()==='low',r=seeded(4260),Y=(x,z)=>nTerr426(x+DX6,z),C6=(x,z,q)=>col48(x+DX6,z,q),B6=(a,b,c,d)=>box48(a+DX6,b+DX6,c,d);g.position.x=DX6;g0.add(g);
  const ter=terrMesh48(NR6.x0-2,NR6.x1+2,NR6.z0-2,-60,lo?3:2,(x,z)=>z>-62?Math.max(.02,Y(x,z)+.02):Y(x,z),(x,z,h,c)=>{
    const wW=sm48((-12-x)/14),wE=sm48((x-14)/14),n=vn48(x/6,z/6);c.set('#8fd17a');if(wW>0)c.lerp(new THREE.Color(n>.62?'#b7d97a':'#7fc76c'),wW*.7);
    if(wE>0)c.lerp(new THREE.Color(n>.5?'#ecd08f':'#e2be78'),wE);const dl=Math.hypot(x-LAKE6.x,z-LAKE6.z),dO=Math.hypot(x-OAS6.x,z-OAS6.z);
    if(dl<LAKE6.r+2)c.lerp(new THREE.Color('#d8c49a'),1-sm48((dl-LAKE6.r)/2));if(dO<OAS6.r+2.5)c.lerp(new THREE.Color('#7bbf6a'),1-sm48((dO-OAS6.r)/2.5))});
  ter.position.y=.03;g.add(ter);
  /* nước hồ & ốc đảo */
  [[LAKE6,'#5cc3ea'],[OAS6,'#3fb6c9']].forEach(([L])=>{const w=new THREE.Mesh(new THREE.CircleGeometry(L.r+.6,40),waterMat48(.82));w.rotation.x=-PI48/2;w.position.set(L.x,-.12,L.z);w.userData.dyn=1;g.add(w);C6(L.x,L.z,L.r-.4)});
  sign48('🌸 Miền Tây-Bắc — Sa mạc · Làng đèn lồng · Đồi hoa ⬆️',36,2.6,-63,.5,g);
  /* hàng bách xanh cao phía Đông che hầm kho báu */
  const cyp=[];for(let z=-64;z>=NR6.z0;z-=2.4)cyp.push([NR6.x1+1.6+(r()-.5)*.5,z]);const cpm=inst48(cone(1.15,6.5,7),'#2d6a4f',cyp.length,g);cyp.forEach(([x,z],i)=>setI48(cpm,i,x,Y(x,z)+3.1,z,r()*3,1,.85+r()*.35));cpm.castShadow=false;
  /* hàng rào đá & bụi cây quanh rìa */
  const ed=[];for(let x=NR6.x0;x<=NR6.x1;x+=3)ed.push([x,NR6.z0-.8]);for(let z=NR6.z0;z<-64;z+=3){ed.push([NR6.x0-.8,z]);ed.push([NR6.x1+.8,z])}
  const eb=inst48(sph(1,8,6),'#6a994e',ed.length,g);ed.forEach(([x,z],i)=>setI48(eb,i,x,Y(x,z)+.4,z,r()*3,1+r()*.5,.9+r()*.4));eb.castShadow=false;
  /* ----- 🌸 Đồi hoa ----- */
  const lav=[];for(let x=-56;x<=-38;x+=2.3)for(let z=-74;z>=-100;z-=1.25)if(r()>.08)lav.push([x+(r()-.5)*.3,z]);
  const lv=inst48(sph(.38,7,5),'#9b7fd4',lo?Math.floor(lav.length*.6):lav.length,g);for(let i=0;i<lv.count;i++){const [x,z]=lav[i];setI48(lv,i,x,Y(x,z)+.25,z,r()*3,1,.75)}lv.castShadow=false;
  const sf=[];for(let x=-56;x<=-38;x+=1.8)for(let z=-108;z>=-130;z-=1.8)if(r()>.1)sf.push([x+(r()-.5)*.6,z+(r()-.5)*.6]);const sfn=lo?Math.floor(sf.length*.6):sf.length;
  const st=inst48(cyl(.05,.06,1.4,5),'#4f772d',sfn,g),hd=inst48(cyl(.32,.32,.08,10),'#ffc300',sfn,g),cc=inst48(cyl(.15,.15,.1,8),'#6f4518',sfn,g);
  for(let i=0;i<sfn;i++){const [x,z]=sf[i],y=Y(x,z),s=.85+r()*.35;setI48(st,i,x,y+.7*s,z,0,1,s);setI48(hd,i,x,y+1.42*s,z+.05,0,s,s,PI48/2-.25);setI48(cc,i,x,y+1.43*s,z+.1,0,s,s,PI48/2-.25)}
  [st,hd,cc].forEach(m=>m.castShadow=false);
  const fl=[],FC=['#ff8fab','#ffd6e8','#ffffff','#ffe066','#ff6b6b','#c77dff'];for(let k=0;k<(lo?160:320);k++){const x=-58+r()*44,z=-66-r()*82;if(x<-36&&z<-72&&z>-132)continue;if(Math.hypot(x-LAKE6.x,z-LAKE6.z)<LAKE6.r+1)continue;fl.push([x,z])}
  const fm=inst48(sph(.12,6,4),'#ffffff',fl.length,g);fl.forEach(([x,z],i)=>{setI48(fm,i,x,Y(x,z)+.1,z,0,1);fm.setColorAt(i,new THREE.Color(FC[i%FC.length]))});fm.instanceColor.needsUpdate=true;fm.castShadow=false;
  const SK=[[-30,-72],[-26,-78],[-33,-82],[-22,-88],[-30,-94],[-20,-100],[-27,-108],[-19,-116],[-32,-120],[-24,-126],[-30,-136],[-20,-140],[-40,-140],[-50,-138]];
  const tk=inst48(cyl(.18,.28,2.4,7),'#6d4c41',SK.length,g),bl=inst48(sph(1,9,7),'#ffb7c5',SK.length*3,g);
  SK.forEach(([x,z],i)=>{const y=Y(x,z);setI48(tk,i,x,y+1.2,z,0,1);[[0,3,0,1.5],[.9,2.7,.4,1.05],[-.8,2.6,-.5,1.1]].forEach(([dx,dy,dz,s],j)=>setI48(bl,i*3+j,x+dx,y+dy,z+dz,r()*3,s,s*.85));C6(x,z,.5)});
  for(let i=0;i<SK.length*3;i++)bl.setColorAt(i,new THREE.Color(['#ffb7c5','#ffc8dd','#ff9ebb'][i%3]));bl.instanceColor.needsUpdate=true;
  /* cối xay gió */
  const wx=-46,wz=-90,wy=Y(wx,wz);cy48(1.2,1.8,7,'#f8f1e5',wx,wy+3.5,wz,g,10);const rf=mesh(cone(1.6,1.8,10),'#9d4c3a',wx,wy+7.9,wz,g);rf.castShadow=true;bx48(.9,1.4,.2,'#7a4b2a',wx,wy+.7,wz+1.62,g);C6(wx,wz,2);
  const bl6=new THREE.Group();bl6.position.set(wx,wy+6.6,wz+1.5);bl6.userData.dyn=1;g.add(bl6);mesh(cyl(.25,.25,.5,8),'#5c3d2e',0,0,0,bl6).rotation.x=PI48/2;
  for(let k=0;k<4;k++){const a=new THREE.Group();a.rotation.z=k*PI48/2;bl6.add(a);bx48(.18,4.2,.08,'#7a4b2a',0,2.2,.25,a);bx48(.9,3.4,.04,'#fff8ee',.5,2.5,.28,a)}N6.wind=bl6;
  /* chỗ picnic */
  const px=-34,pz=-86;const mat=new THREE.Mesh(new THREE.PlaneGeometry(2.6,2),new THREE.MeshToonMaterial({map:canvasPat(64,64,(x,w,h)=>{for(let i=0;i<8;i++)for(let j=0;j<8;j++){x.fillStyle=(i+j)%2?'#ff5d73':'#fff';x.fillRect(i*8,j*8,8,8)}}),gradientMap:gradMap()}));
  mat.rotation.x=-PI48/2;mat.position.set(px,Y(px,pz)+.04,pz);g.add(mat);mesh(rbox(.6,.35,.4,.05),'#c08552',px+.8,Y(px,pz)+.2,pz-.5,g);
  /* ----- 🏮 Làng đèn lồng ----- */
  const HS=[[-10,-89,0],[10,-89,0],[-11,-121,PI48],[11,-121,PI48],[-17,-104,PI48/2],[17,-104,-PI48/2]];
  HS.forEach(([x,z,ry],i)=>{const y=Y(x,z),h=new THREE.Group();h.position.set(x,y,z);h.rotation.y=ry;g.add(h);bx48(5,2.6,4,i%2?'#f6d28b':'#f2c14e',0,1.3,0,h);
    const rf2=mesh(cone(4,1.8,4),'#7f2a1d',0,3.5,0,h);rf2.rotation.y=PI48/4;rf2.scale.set(1.05,1,.85);bx48(1,1.7,.15,'#5c2e14',0,.85,2.02,h);[-1.6,1.6].forEach(q=>bx48(.9,.8,.1,'#ffe8b0',q,1.6,2.02,h));
    [-2.6,2.6].forEach(q=>{const L=mesh(sph(.28,10,8),new THREE.MeshBasicMaterial({color:i%2?'#ff4d4d':'#ffb703'}),q,2.2,2.2,h);L.scale.set(1,1.25,1);L.castShadow=false});
    const c=Math.cos(ry),s=Math.sin(ry);const hw=ry%PI48===0?2.6:2.1,hd2=ry%PI48===0?2.1:2.6;B6(x-hw,x+hw,z-hd2,z+hd2)});
  const LP=[];for(let k=0;k<16;k++){const a=k/16*PI48*2;LP.push([LAKE6.x+Math.cos(a)*(LAKE6.r+2.4),LAKE6.z+Math.sin(a)*(LAKE6.r+2.4)])}
  const pole=inst48(cyl(.06,.07,2.4,5),'#3a2a1a',LP.length,g),lan=inst48(sph(.26,10,8),new THREE.MeshBasicMaterial({color:'#ffffff'}),LP.length,g);
  LP.forEach(([x,z],i)=>{const y=Y(x,z);setI48(pole,i,x,y+1.2,z,0,1);setI48(lan,i,x,y+2.45,z,0,1,1.25);lan.setColorAt(i,new THREE.Color(i%2?'#ff3b3b':'#ffbe0b'))});lan.instanceColor.needsUpdate=true;lan.castShadow=false;
  const pad=inst48(cyl(.55,.55,.04,10),'#3a8f4a',lo?16:30,g),lot=inst48(cone(.22,.3,6),'#ff7aa2',lo?6:12,g);for(let i=0;i<pad.count;i++){const a=r()*PI48*2,d=2+r()*(LAKE6.r-3),x=LAKE6.x+Math.cos(a)*d,z=LAKE6.z+Math.sin(a)*d;setI48(pad,i,x,-.09,z,r()*3,.7+r()*.6,1);if(i<lot.count)setI48(lot,i,x+.1,.05,z,0,1)}
  [pad,lot].forEach(m=>m.castShadow=false);
  /* đình bên hồ */
  const dx=0,dz=-90.5,dy=Y(dx,dz);bx48(4.4,.3,3.4,'#a1745a',dx,dy+.15,dz,g);[[-1.9,-1.4],[1.9,-1.4],[-1.9,1.4],[1.9,1.4]].forEach(([a,b])=>cy48(.12,.14,2.6,'#8b2c1f',dx+a,dy+1.4,dz+b,g,8));
  const dr=mesh(cone(3.6,1.4,4),'#5a1f14',dx,dy+3.3,dz,g);dr.rotation.y=PI48/4;dr.scale.set(1.15,1,.95);
  /* ----- 🏜️ Sa mạc ----- */
  const MS=[[52,-136,9,6,8],[56,-146,7,9,6],[34,-144,8,5,6],[56,-80,5,7,9],[24,-140,5,3.5,5]];
  MS.forEach(([x,z,w,h,d])=>{const y=Y(x,z)-.5;bx48(w,h,d,'#c1440e',x,y+h/2,z,g);bx48(w*.75,h*.5,d*.75,'#d9693b',x+.3,y+h+h*.25,z-.2,g);bx48(w*1.05,.35,d*1.05,'#a3360b',x,y+h*.55,z,g);B6(x-w/2,x+w/2,z-d/2,z+d/2)});
  const CT=[];for(let k=0;k<(lo?22:40);k++){const x=18+r()*38,z=-70-r()*76;if(Math.hypot(x-OAS6.x,z-OAS6.z)<OAS6.r+3)continue;if(MS.some(([mx,mz,w,h,d])=>Math.abs(x-mx)<w/2+1&&Math.abs(z-mz)<d/2+1))continue;CT.push([x,z,.7+r()*.6])}
  const cb=inst48(cap(.22,1.3),'#2d6a4f',CT.length,g),ca=inst48(cap(.13,.5),'#40916c',CT.length*2,g);
  CT.forEach(([x,z,s],i)=>{const y=Y(x,z);setI48(cb,i,x,y+.85*s,z,0,s);setI48(ca,i*2,x+.32*s,y+1.05*s,z,0,s,s,0,-.9);setI48(ca,i*2+1,x-.3*s,y+.85*s,z,0,s*.9,s*.9,0,.9);C6(x,z,.35*s)});
  const PM=[[38,-114],[45,-113],[47,-120],[39,-122],[43,-124]];const ptk=inst48(cyl(.14,.22,4.2,6),'#8d6e63',PM.length,g),plf=inst48(cone(1.5,.25,5),'#2a9d8f',PM.length*6,g);
  PM.forEach(([x,z],i)=>{const y=Y(x,z),lean=(r()-.5)*.25;setI48(ptk,i,x,y+2.1,z,0,1,1,lean,lean);for(let j=0;j<6;j++)setI48(plf,i*6+j,x+lean*2.1,y+4.2,z-lean*2.1,j*PI48/3,1,1,.55,0);C6(x,z,.4)});
  const TN=[[30,-96],[26,-104]];TN.forEach(([x,z],i)=>{const y=Y(x,z);const t=mesh(cone(2.3,2.3,6),i?'#f4a261':'#e9c46a',x,y+1.15,z,g);t.rotation.y=.3;bx48(1,1.2,.1,'#6d4c41',x,y+.6,z+2,g);C6(x,z,2.1)});
  [[32,-100,'🐪'],[24,-110,'🐫'],[44,-108,'🦎']].forEach(([x,z,e])=>{const s=emojiSprite(e,e==='🦎'?.8:1.8);s.position.set(x,Y(x,z)+(e==='🦎'?.4:1),z);s.userData.dyn=1;g.add(s)});
  const rk=inst48(new THREE.DodecahedronGeometry(.6,0),'#b08968',lo?14:26,g);for(let i=0;i<rk.count;i++){const x=16+r()*42,z=-68-r()*80;setI48(rk,i,x,Y(x,z)+.15,z,r()*3,.5+r(),.4+r()*.5)}
  W48.q.push(()=>mergeStatic([g],g0),()=>{try{if(typeof cull48==='function')cull48()}catch(e){}});inter426()}
function inter426(){if(N6.inter)return;N6.inter=1;
  W.inter.push({id:'n6_pic',x:-34+DX6,z:-86,fl:0,r:2.2,label:()=>'🧺 Ngồi picnic ngắm đồi hoa',icon:'🧺',act:()=>{sit48(-34+DX6,-86,nTerr426(-34+DX6,-86)+.05,PI48);bubble3D(LV.me,'🌸 Đẹp quá đi…',2200);try{addNeed({j:6})}catch(e){}}},
    {id:'n6_sak',x:-26+DX6,z:-108,fl:0,r:3,label:()=>'🌸 Hứng cánh hoa anh đào',icon:'🌸',act:()=>{petal426();bubble3D(LV.me,'🌸🌸🌸',2000)}},
    {id:'n6_mill',x:-46+DX6,z:-87,fl:0,r:2.6,label:()=>'🌬️ Thổi cối xay gió quay nhanh',icon:'🌬️',act:()=>{N6.boost=6;tone(300,.4,'sine',.03);bubble3D(LV.me,'🌬️ Vù vù…',1500)}},
    {id:'n6_tea',x:0+DX6,z:-90.5,fl:0,r:2.4,label:()=>'🍵 Ngồi đình uống trà',icon:'🍵',act:()=>{sit48(DX6,-90.5,nTerr426(DX6,-90.5)+.35,PI48);bubble3D(LV.me,'🍵 Trà sen thơm ghê',2200)}},
    {id:'n6_lan',x:0+DX6,z:-92.4,fl:0,r:2.2,label:()=>'🏮 Thả đèn hoa đăng xuống hồ',icon:'🏮',act:lantern426},
    {id:'n6_oas',x:42+DX6,z:-111.5,fl:0,r:2.4,label:()=>'🌴 Nghỉ mát ở ốc đảo',icon:'🌴',act:()=>{try{addNeed({e:8})}catch(e){}bubble3D(LV.me,'🌴 Mát quá!',1800)}},
    {id:'n6_cam',x:32+DX6,z:-98,fl:0,r:2.6,label:()=>'🐪 Vuốt ve lạc đà',icon:'🐪',act:()=>{bubble3D(LV.me,'🐪 Ngoan ghê!',1800);try{sfx('love')}catch(e){}}})}
function lantern426(){const me=LV.me;if(N6.lan.length>=14){toast('🏮 Trên hồ đã nhiều đèn rồi — đợi đèn trôi xa nhé');return}const g=new THREE.Group();g.userData.dyn=1;
  const b=mesh(cyl(.28,.22,.12,8),'#f4d35e',0,0,0,g);b.castShadow=false;const f=mesh(cone(.22,.38,6),new THREE.MeshBasicMaterial({color:['#ff4d6d','#ffbe0b','#ff8fab'][N6.lan.length%3]}),0,.24,0,g);f.castShadow=false;
  const fl2=mesh(sph(.06,6,4),new THREE.MeshBasicMaterial({color:'#fff3b0'}),0,.48,0,g);fl2.castShadow=false;g.position.set(LAKE6.x+DX6+(Math.random()-.5)*2,-.05,LAKE6.z+LAKE6.r-1.2);W.scene.add(g);
  N6.lan.push({g,t:0,a:Math.random()*6,v:.25+Math.random()*.2});bubble3D(me,'🏮 Ước gì mình mãi bên nhau…',2600);try{tone(660,.2,'sine',.03);tone(880,.3,'sine',.025,.2)}catch(e){}}
function petal426(){const g=new THREE.Group();g.userData.dyn=1;const me=LV.me;const pm=new THREE.MeshBasicMaterial({color:'#ffb7c5',side:THREE.DoubleSide});const P=[];
  for(let i=0;i<26;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.12,.09),pm);m.position.set((Math.random()-.5)*4,2.5+Math.random()*2,(Math.random()-.5)*4);g.add(m);P.push(m)}g.position.set(me.x,me.y||0,me.z);W.scene.add(g);N6.pet={g,P,t:0}}
W.ticks.push(dt=>{if(!W.ready)return;N6.t+=dt;
  if(N6.wind){const k=N6.boost>0?6:1;if(N6.boost>0)N6.boost-=dt;N6.wind.rotation.z+=dt*.8*k}
  for(let i=N6.lan.length-1;i>=0;i--){const L=N6.lan[i];L.t+=dt;L.a+=dt*.1;const d=Math.min(LAKE6.r-1.5,1+L.t*L.v*.4);L.g.position.x=LAKE6.x+DX6+Math.sin(L.a+i)*d*.9;L.g.position.z=LAKE6.z+Math.cos(L.a*.8+i)*d*.9;L.g.position.y=-.05+Math.sin(N6.t*2+i)*.03;
    if(L.t>90){W.scene.remove(L.g);N6.lan.splice(i,1)}}
  if(N6.pet){const P=N6.pet;P.t+=dt;P.P.forEach((m,i)=>{m.position.y-=dt*(.6+i%3*.2);m.position.x+=Math.sin(P.t*2+i)*dt*.4;m.rotation.x+=dt*2;m.rotation.y+=dt*1.5});if(P.t>5){W.scene.remove(P.g);N6.pet=null}}});
/* dựng sau khi thế giới 4.8 xong */
(function(){const _b=build48;build48=function(){const r=_b.apply(this,arguments);try{if(W48.q&&!W48.G.north)W48.q.push(buildNorth426)}catch(e){}return r}})();

/* ---------- B) tối ưu toà nhà: gộp theo ô + ẩn khối quá xa ---------- */
const OPT6={list:[],t:0,cell:48};
function opt426On(){return ls.get('opt426',true)}
(function(){if(typeof mergeStatic!=='function')return;const _m=mergeStatic;mergeStatic=function(roots,parent){if(!opt426On())return _m.apply(this,arguments);
  const L=[],walk=o=>{if(o.userData.dyn)return;if(o.isMesh&&!o.isInstancedMesh&&o.geometry&&o.geometry.attributes.position&&!Array.isArray(o.material)&&o.visible)L.push(o);o.children.forEach(walk)};
  roots.forEach(r=>{r.updateMatrixWorld(true);walk(r)});const G=new Map(),v=new THREE.Vector3(),C=OPT6.cell;
  L.forEach(o=>{const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();v.copy(g.boundingSphere.center).applyMatrix4(o.matrixWorld);const k=o.material.uuid+(o.castShadow?'s':'')+'|'+Math.floor(v.x/C)+','+Math.floor(v.z/C);if(!G.has(k))G.set(k,[]);G.get(k).push(o)});
  let n=0;G.forEach(arr=>{if(arr.length<2)return;let nv=0,ni=0;arr.forEach(o=>{const g=o.geometry;nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count});
    const P=new Float32Array(nv*3),N=new Float32Array(nv*3),U=new Float32Array(nv*2),I=new Uint32Array(ni),nm=new THREE.Matrix3(),w=new THREE.Vector3();let ov=0,oi=0;
    arr.forEach(o=>{const g=o.geometry,p=g.attributes.position,q=g.attributes.normal,u=g.attributes.uv;nm.getNormalMatrix(o.matrixWorld);
      for(let i=0;i<p.count;i++){w.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);P[(ov+i)*3]=w.x;P[(ov+i)*3+1]=w.y;P[(ov+i)*3+2]=w.z;if(q){w.fromBufferAttribute(q,i).applyMatrix3(nm).normalize();N[(ov+i)*3]=w.x;N[(ov+i)*3+1]=w.y;N[(ov+i)*3+2]=w.z}if(u){U[(ov+i)*2]=u.getX(i);U[(ov+i)*2+1]=u.getY(i)}}
      if(g.index)for(let i=0;i<g.index.count;i++)I[oi+i]=g.index.getX(i)+ov;else for(let i=0;i<p.count;i++)I[oi+i]=i+ov;ov+=p.count;oi+=g.index?g.index.count:p.count;o.parent.remove(o)});
    const bg=new THREE.BufferGeometry();bg.setAttribute('position',new THREE.BufferAttribute(P,3));bg.setAttribute('normal',new THREE.BufferAttribute(N,3));bg.setAttribute('uv',new THREE.BufferAttribute(U,2));bg.setIndex(new THREE.BufferAttribute(I,1));bg.computeBoundingSphere();
    const m=new THREE.Mesh(bg,arr[0].material);m.castShadow=arr[0].castShadow;m.receiveShadow=true;m.matrixAutoUpdate=false;m.updateMatrix();(parent||W.scene).add(m);m.updateMatrixWorld(true);m.userData.opt6=1;OPT6.list.push(m);n+=arr.length});
  if(!parent)W.townMerged=n}})();
/* ẩn khối nằm hẳn ngoài màn sương (không nhìn thấy được nữa) */
W.ticks.push(dt=>{OPT6.t+=dt;if(OPT6.t<.3||!W.ready||!W.camera||!W.scene||!W.scene.fog)return;OPT6.t=0;const f=W.scene.fog.far,c=W.camera.position,off=!opt426On()||f>5000||W.pano;
  const L=OPT6.list;for(let i=L.length-1;i>=0;i--){const m=L[i];if(!m.parent){L.splice(i,1);continue}const s=m.geometry.boundingSphere;if(!s)continue;
    const vis=off||Math.hypot(s.center.x-c.x,s.center.y-c.y,s.center.z-c.z)-s.radius<f+6;if(m.visible!==vis)m.visible=vis}});
(function(){if(typeof searchIndex!=='function')return;const _s=searchIndex;searchIndex=function(){const L=_s();
  L.push({e:'🏙️',n:'Tối ưu toà nhà (gộp theo ô, ẩn khối quá xa)',k:norm44('toi uu toa nha hieu nang muot gop khoi an xa fps'),f:()=>{const v=!opt426On();ls.set('opt426',v);toast(v?'🏙️ Đã bật tối ưu toà nhà — tải lại để áp dụng hết':'Đã tắt tối ưu toà nhà — tải lại để áp dụng');}});
  L.push({e:'🌸',n:'Đi tới Miền Tây-Bắc: Đồi hoa',k:norm44('mien tay bac doi hoa oai huong huong duong anh dao coi xay gio'),f:()=>{if(typeof S!=='undefined'&&S.tab!=='house'){S.tab='house';render()}setTimeout(()=>gotoZone('flower'),400)}});
  L.push({e:'🏮',n:'Đi tới Làng đèn lồng & hồ sen',k:norm44('lang den long ho sen hoa dang dinh tra'),f:()=>{if(S.tab!=='house'){S.tab='house';render()}setTimeout(()=>gotoZone('lantern'),400)}});
  L.push({e:'🏜️',n:'Đi tới Sa mạc ốc đảo',k:norm44('sa mac oc dao xuong rong lac da nui da do'),f:()=>{if(S.tab!=='house'){S.tab='house';render()}setTimeout(()=>gotoZone('desert'),400)}});return L}})();
