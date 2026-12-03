/* ================= 4.0: 🏰 Biệt thự siêu rộng — Khu vui chơi phía sau nhà =================
   - Cửa sau phòng khách mở ra khu mới 26×26 m: 🏛️ Đại sảnh (thảm đỏ, cột, đèn chùm, đài phun nước, đàn piano, bể cá âm tường),
     🎳 Bowling 2 làn, 🎤 Karaoke & sàn nhảy đèn màu, 🏀 Sân bóng rổ, 🎱 Bi-a & bóng bàn, 🛝 Khu vui chơi (cầu trượt, bể bóng, bạt nhún), 🧸 Máy gắp thú & arcade.
   - Trò chơi kỹ năng có điểm cao nhất của hai người, thưởng xu; bowling & bóng rổ có hoạt cảnh 3D.
   - Hiển thị trong nhà: 🗺️ trong nhà mở Sơ đồ nhà (chạm phòng để đến), 👁️ nhìn toàn cảnh tầng, tên phòng nổi, camera lùi xa ở phòng lớn. */
const WING={x0:-14.5,x1:12,z0:-32,z1:-6};
ROOMS3.push({k:'whall',fl:0,x0:-5.5,x1:3.5,z0:-32,z1:-6,n:'🏛️ Đại sảnh',c:'#f3e6d3',nf:1},{k:'wbowl',fl:0,x0:-14.5,x1:-5.5,z0:-14,z1:-6,n:'🎳 Bowling',c:'#e9d5b5',nf:1},
  {k:'wkara',fl:0,x0:-14.5,x1:-5.5,z0:-23,z1:-14,n:'🎤 Karaoke & sàn nhảy',c:'#3c1642',nf:1},{k:'wcourt',fl:0,x0:-14.5,x1:-5.5,z0:-32,z1:-23,n:'🏀 Sân bóng rổ',c:'#d9a066',nf:1},
  {k:'wbill',fl:0,x0:3.5,x1:12,z0:-14,z1:-6,n:'🎱 Bi-a & bóng bàn',c:'#dfe7e2',nf:1},{k:'wkids',fl:0,x0:3.5,x1:12,z0:-23,z1:-14,n:'🛝 Khu vui chơi',c:'#ffe5ec',nf:1},
  {k:'wclaw',fl:0,x0:3.5,x1:12,z0:-32,z1:-23,n:'🧸 Máy gắp thú & arcade',c:'#e2d4f0',nf:1});
function inWing(x,z){return x>WING.x0&&x<WING.x1&&z>WING.z0&&z<WING.z1}
(function(){const _i=inHouseXZ;inHouseXZ=function(x,z){return _i(x,z)||inWing(x,z)}})();
const MS={tc:null,pins:[[],[]],ball:null,hb:null,tiles:null,mball:null,fish:[],tramp:{x:10,z:-21}};
(function(){const _b=buildHouse;buildHouse=function(){_b();try{buildWing()}catch(e){console.error(e)}}})();
function buildWing(){const E={ext:true,c:'#fff3e6',win:true},I={c:'#fde8ef'},WR=new THREE.Group(),G=new THREE.Group(),bm=new THREE.MeshBasicMaterial({color:'#fff1c1'}),o3=new THREE.Object3D(),cc=new THREE.Color();W.scene.add(WR);WR.add(G);MS.root=WR;MS.tc=new THREE.Color();const add=(o,x,z,ry,s)=>{o.position.set(x,0,z);if(ry)o.rotation.y=ry;if(s)o.scale.setScalar(s);G.add(o);return o};
  /* mở cửa sau phòng khách: tách tường bắc của nhà chính */
  const i=W.walls.findIndex(w=>w.fl===0&&w.mesh&&Math.abs(w.z1+6)<.01&&Math.abs(w.z2+6)<.01&&Math.abs(w.x1+8)<.01&&Math.abs(w.x2-8)<.01);
  if(i>=0){const m=W.walls[i].mesh;W.scene.remove(m);W.wallMeshes=W.wallMeshes.filter(q=>q!==m);W.walls.splice(i,1);wall(-8,-6,-3.3,-6,0,{c:'#fff3e6'});wall(-.7,-6,8,-6,0,{c:'#fff3e6'});W.wpKey=null}
  [-3.3,-.7].forEach(x=>mesh(rbox(.3,2.6,.34,.06),'#c9a227',x,1.3,-6,G));mesh(rbox(2.9,.3,.34,.06),'#c9a227',-2,2.65,-6,G);const dt=textSprite('🎡 Khu vui chơi Đôi Ta',{h:.3});dt.position.set(-2,3.05,-5.7);G.add(dt);
  /* tường & sàn */
  slab(WING.x0,WING.x1,WING.z0,WING.z1,.06,'#e7c9a0',0);
  wall(-14.5,-32,12,-32,0,E);wall(-14.5,-32,-14.5,-6,0,E);wall(12,-32,12,-6,0,E);[[8,12]].forEach(([a,b])=>{const sw=wall(a,-6,b,-6,0,E);sw.userData.n={x:0,z:1}});
  [-5.5,3.5].forEach(x=>{wall(x,-32,x,-28.7,0,I);wall(x,-26.3,x,-19.7,0,I);wall(x,-17.3,x,-11.2,0,I);wall(x,-8.8,x,-6,0,I)});
  [[-14.5,-5.5],[3.5,12]].forEach(([a,b])=>{wall(a,-14,b,-14,0,I);wall(a,-23,b,-23,0,I)});
  const rf=new THREE.Mesh(cone(18.8,4,4),M('#b5838d'));rf.rotation.y=Math.PI/4;rf.position.set(-1.25,5.05,-19);W.roof.add(rf);
  /* 🏛️ đại sảnh */
  const mt=canvasPat(128,128,(x,w,h)=>{const r=seeded(9);[[0,0,'#f4efe6'],[64,0,'#e4d8c6'],[0,64,'#e4d8c6'],[64,64,'#f4efe6']].forEach(([a,b,c])=>{x.fillStyle=c;x.fillRect(a,b,64,64);x.strokeStyle='rgba(150,130,110,.18)';x.lineWidth=1.5;
    for(let i=0;i<3;i++){x.beginPath();x.moveTo(a+r()*64,b);x.bezierCurveTo(a+r()*64,b+20,a+r()*64,b+44,a+r()*64,b+64);x.stroke()}});x.strokeStyle='#c9a227';x.lineWidth=2;x.strokeRect(1,1,126,126)},[4.5,13]);
  const hf=new THREE.Mesh(new THREE.PlaneGeometry(8.9,25.9),new THREE.MeshToonMaterial({map:mt,gradientMap:gradMap()}));hf.rotation.x=-Math.PI/2;hf.position.set(-1,.068,-19);hf.receiveShadow=true;G.add(hf);
  mesh(rbox(2.4,.02,25,.01,1),'#9d0208',-2,.075,-19,G).receiveShadow=true;[-3.25,-.75].forEach(x=>mesh(rbox(.1,.025,25,.01,1),'#f0c040',x,.078,-19,G));
  [-9,-15,-21,-27].forEach(z=>[-4.7,2.7].forEach(x=>{mesh(cyl(.28,.32,3,14),'#fbf7f0',x,1.5,z,G);mesh(rbox(.75,.18,.75,.04),'#c9a227',x,.09,z,G);mesh(rbox(.75,.18,.75,.04),'#c9a227',x,2.95,z,G);W.circles.push({x,z,r:.38,fl:0})}));
  [-12,-24].forEach(z=>{const c=new THREE.Group();c.position.set(-2,2.75,z);G.add(c);mesh(tor(.8,.05),'#c9a227',0,0,0,c).rotation.x=Math.PI/2;mesh(cyl(.02,.02,.6,4),'#c9a227',0,.3,0,c);for(let k=0;k<8;k++){const a=k/8*6.28,b=mesh(sph(.09,8,6),bm,Math.cos(a)*.8,-.05,Math.sin(a)*.8,c);b.castShadow=false}
    const cr=mesh(geo('oct',()=>new THREE.OctahedronGeometry(.45)),M('#e0fbfc',{emissive:'#8ecae6',emissiveIntensity:.4}),0,-.3,0,c);cr.scale.y=1.4});
  const sofa1=add(BUILD.sofa('#c9184a','#ffd6e7'),.9,-11,-Math.PI/2),sofa2=add(BUILD.sofa('#c9184a','#ffd6e7'),.9,-13.4,-Math.PI/2);add(BUILD.lowtable('#7a5236'),.2,-12.2,Math.PI/2);[[.9,-11],[.9,-13.4]].forEach(([x,z])=>W.circles.push({x,z,r:.8,fl:0}));
  add(BUILD.piano('#111111'),1.9,-18.5,-Math.PI/2);W.circles.push({x:1.9,z:-18.5,r:.8,fl:0});const fo=add(BUILD.fountain('#e9e6f0'),-2,-25,0,.85);W.circles.push({x:-2,z:-25,r:1.15,fl:0});
  [[-4.8,-6.8],[2.8,-6.8],[-4.8,-31.2],[2.8,-31.2]].forEach(([x,z])=>{add(BUILD.tallplant('#3c8d2f'),x,z);W.circles.push({x,z,r:.3,fl:0})});
  const aq=new THREE.Group();aq.position.set(-1,0,-31.5);G.add(aq);mesh(rbox(7,.6,.7,.05),'#3d2b1f',0,.3,0,aq);const gl=mesh(rbox(6.8,2,.6,.04,1),new THREE.MeshPhongMaterial({color:'#5fa8d3',transparent:true,opacity:.45,shininess:90,depthWrite:false}),0,1.6,0,aq);gl.castShadow=false;gl.userData.dyn=1;
  mesh(rbox(7,.15,.7,.04),'#3d2b1f',0,2.65,0,aq);for(let k=0;k<5;k++){const f=emojiSprite(['🐠','🐡','🦈','🐟','🐙'][k],.45);f.position.set(-2.8+k*1.4,1+Math.random()*1.2,.05);aq.add(f);MS.fish.push({s:f,x0:-2.8+k*1.4,ph:k*1.3,y:f.position.y})}
  W.circles.push({x:-1,z:-31.5,box:{x0:-4.5,x1:2.5,z0:-31.9,z1:-31.1},fl:0});
  /* 🎳 bowling: 2 làn */
  [-7.8,-12.2].forEach((z,li)=>{mesh(rbox(7.2,.05,1.3,.02,1),'#e9c46a',-10.4,.09,z,G);[-1,1].forEach(s=>mesh(rbox(7.2,.04,.22,.02,1),'#495057',-10.4,.08,z+s*.76,G));
    [[0,0],[-.25,-.15],[-.25,.15],[-.5,-.3],[-.5,0],[-.5,.3],[-.75,-.45],[-.75,-.15],[-.75,.15],[-.75,.45]].forEach(([a,b])=>MS.pins[li].push({x:-13.4+a,z:z+b,k:0,s:1,ry:0}));
    W.circles.push({x:-10.6,z,box:{x0:-14.4,x1:-7.2,z0:z-.85,z1:z+.85},fl:0});W.inter.push({id:'bowl'+li,x:-6.6,z,fl:0,r:1.5,label:()=>`Chơi bowling (làn ${li+1})`,icon:'🎳',act:()=>openSkill('bowl',li)})});
  MS.pinB=new THREE.InstancedMesh(cap(.07,.2),new THREE.MeshToonMaterial({color:'#ffffff',gradientMap:gradMap()}),20);MS.pinR=new THREE.InstancedMesh(cyl(.072,.072,.04,8),new THREE.MeshToonMaterial({color:'#e63946',gradientMap:gradMap()}),20);[MS.pinB,MS.pinR].forEach(q=>{q.castShadow=true;q.frustumCulled=false;WR.add(q)});pinsUpd();
  const rack=new THREE.Group();rack.position.set(-6.3,0,-13.4);G.add(rack);mesh(rbox(1.2,.5,.4,.05),'#6c757d',0,.25,0,rack);['#e63946','#4361ee','#2a9d8f','#f0c040'].forEach((c,k)=>mesh(sph(.13,10,8),c,-.4+k*.27,.6,0,rack));W.circles.push({x:-6.3,z:-13.4,r:.5,fl:0});
  const bl=mesh(sph(.13,12,10),'#4361ee',0,-5,0);bl.userData.dyn=1;WR.add(bl);MS.ball=bl;const bt=textSprite('🎳 Bowling',{h:.34});bt.position.set(-13.9,2.5,-10);G.add(bt);
  /* 🎤 karaoke & sàn nhảy */
  mesh(rbox(2.2,.12,6,.04,1),'#2b2d42',-13.2,.12,-18.5,G);const mic=new THREE.Group();mic.position.set(-12.6,.18,-18.5);G.add(mic);mesh(cyl(.02,.02,1.3,6),'#adb5bd',0,.65,0,mic);mesh(sph(.07,8,6),'#212529',0,1.35,0,mic);
  [-16,-21].forEach(z=>{mesh(rbox(.6,1.4,.6,.06),'#212529',-13.9,.75,z,G);mesh(cyl(.18,.18,.05,14),'#495057',-13.6,1,z,G).rotation.z=Math.PI/2;W.circles.push({x:-13.9,z,r:.45,fl:0})});
  const scr=mesh(rbox(.06,1.6,3.2,.02,1),new THREE.MeshBasicMaterial({color:'#3a0ca3'}),-14.35,1.9,-18.5,G);scr.userData.dyn=1;MS.kscr=scr;const ly=textSprite('♪ Nhà Của Đôi Ta ♪',{bg:'rgba(0,0,0,0)',size:30,h:.3});ly.position.set(-14.2,1.9,-18.5);G.add(ly);
  const tl=new THREE.InstancedMesh(new THREE.PlaneGeometry(.96,1.16),new THREE.MeshBasicMaterial({color:'#ffffff'}),20);tl.frustumCulled=false;let ti=0;for(let a=0;a<5;a++)for(let b=0;b<4;b++){o3.position.set(-11+a,.08,-20.3+b*1.2);o3.rotation.set(-Math.PI/2,0,0);o3.updateMatrix();tl.setMatrixAt(ti,o3.matrix);tl.setColorAt(ti++,cc.set('#ff006e'))}WR.add(tl);MS.tiles=tl;
  const mb=new THREE.Mesh(sph(.35,14,10),new THREE.MeshPhongMaterial({color:'#dee2e6',shininess:120,specular:'#ffffff',flatShading:true}));mb.position.set(-9,2.7,-18.5);WR.add(mb);MS.mball=mb;mesh(cyl(.01,.01,.4,4),'#adb5bd',-9,3.05,-18.5,G);
  W.inter.push({id:'kara',x:-12.2,z:-18.5,fl:0,r:1.6,label:()=>'Hát karaoke chấm điểm',icon:'🎤',act:()=>openSkill('kara')},{id:'disco',x:-9,z:-18.5,fl:0,r:1.4,label:()=>'Bật đèn & nhảy disco',icon:'🪩',act:()=>{partyMode();MS.party=W.t+12}});
  /* 🏀 bóng rổ */
  const ct=new THREE.Mesh(new THREE.PlaneGeometry(8.6,8.6),new THREE.MeshToonMaterial({map:courtTex(),gradientMap:gradMap()}));ct.rotation.x=-Math.PI/2;ct.position.set(-10,.072,-27.5);ct.receiveShadow=true;G.add(ct);
  mesh(cyl(.08,.08,3.2,8),'#495057',-14.1,1.6,-27.5,G);mesh(rbox(.06,1,1.5,.02,1),'#ffffff',-13.75,2.9,-27.5,G);mesh(rbox(.07,.45,.6,.01,1),'#e63946',-13.72,2.75,-27.5,G).scale.x=.5;
  const rim=mesh(tor(.28,.025),'#f77f00',-13.4,2.6,-27.5,G);rim.rotation.x=Math.PI/2;const net=mesh(cyl(.28,.18,.4,10,1,true),new THREE.MeshBasicMaterial({color:'#ffffff',wireframe:true,transparent:true,opacity:.7}),-13.4,2.38,-27.5,G);net.castShadow=false;
  W.circles.push({x:-14.1,z:-27.5,r:.3,fl:0});const hb=mesh(sph(.14,12,10),'#e85d04',0,-5,0);hb.userData.dyn=1;WR.add(hb);MS.hb=hb;
  mesh(rbox(1.4,.6,.5,.05),'#6c757d',-6.4,.3,-31.2,G);[0,1,2,3].forEach(k=>mesh(sph(.14,10,8),'#e85d04',-6.9+k*.33,.72,-31.2,G));W.circles.push({x:-6.4,z:-31.2,r:.7,fl:0});
  W.inter.push({id:'hoop',x:-9.6,z:-27.5,fl:0,r:1.6,label:()=>'Ném bóng rổ 10 quả',icon:'🏀',act:()=>openSkill('hoop')});
  /* 🎱 bi-a & 🏓 bóng bàn */
  const pt=new THREE.Group();pt.position.set(8.2,0,-8.4);G.add(pt);mesh(rbox(2.9,.22,1.7,.06),'#6b4532',0,.72,0,pt);mesh(rbox(2.6,.06,1.4,.02,1),'#1b7f4c',0,.85,0,pt);[[-1.3,-.7],[1.3,-.7],[-1.3,.7],[1.3,.7]].forEach(([a,b])=>mesh(rbox(.18,.62,.18,.04),'#4a2f1f',a,.31,b,pt));
  ['#ffffff','#f0c040','#4361ee','#e63946','#7209b7','#f77f00','#2a9d8f','#111111'].forEach((c,k)=>mesh(sph(.06,10,8),c,k?.5+(k%3)*.13:-.7,.94,k?(-.2+Math.floor(k/3)*.15):0,pt));
  W.circles.push({x:8.2,z:-8.4,box:{x0:6.7,x1:9.7,z0:-9.3,z1:-7.5},fl:0});
  const pp=new THREE.Group();pp.position.set(8.2,0,-12.1);G.add(pp);mesh(rbox(2.7,.06,1.5,.02,1),'#1d3557',0,.76,0,pp);mesh(rbox(2.7,.065,.03,.01,1),'#ffffff',0,.765,0,pp);mesh(rbox(.03,.16,1.6,.01,1),'#f1faee',0,.86,0,pp);[[-1.2,-.6],[1.2,-.6],[-1.2,.6],[1.2,.6]].forEach(([a,b])=>mesh(cyl(.04,.04,.74,6),'#212529',a,.37,b,pp));
  W.circles.push({x:8.2,z:-12.1,box:{x0:6.85,x1:9.55,z0:-12.85,z1:-11.35},fl:0});mesh(rbox(.1,1.6,1.4,.03),'#8b5a3c',11.85,1.4,-10.2,G);
  W.inter.push({id:'pool8',x:6.3,z:-8.4,fl:0,r:1.4,label:()=>'Đánh bi-a 8 cơ',icon:'🎱',act:()=>openSkill('pool')},{id:'pong',x:6.3,z:-12.1,fl:0,r:1.4,label:()=>'Đánh bóng bàn (giữ nhịp)',icon:'🏓',act:()=>openSkill('pong')});
  /* 🛝 khu vui chơi: cầu trượt, bể bóng, bạt nhún */
  const sl=new THREE.Group();sl.position.set(0,0,-15.6);G.add(sl);[[10.6,-.45],[10.6,.45]].forEach(([x,z])=>mesh(cyl(.05,.05,2,6),'#ffb703',x,1,z,sl));for(let y=.3;y<1.9;y+=.35)mesh(cyl(.03,.03,.9,6),'#ffb703',10.6,y,0,sl).rotation.x=Math.PI/2;
  mesh(rbox(1.1,.12,1.1,.04),'#fb8500',10.1,1.85,0,sl);const ramp=mesh(rbox(3.9,.08,.9,.04,1),'#8ecae6',7.75,1.02,0,sl);ramp.rotation.z=-.44;[-1,1].forEach(s=>{const r=mesh(rbox(3.9,.18,.06,.03,1),'#219ebc',7.75,1.12,s*.45,sl);r.rotation.z=-.44});
  W.circles.push({x:10.3,z:-15.6,r:.6,fl:0},{x:7.8,z:-15.6,box:{x0:6,x1:9.6,z0:-16.05,z1:-15.15},fl:0});
  const pit=new THREE.Group();pit.position.set(6.6,0,-21);G.add(pit);[[0,-1.5,3.2,.25],[0,1.5,3.2,.25],[-1.5,0,.25,3.2],[1.5,0,.25,3.2]].forEach(([a,b,w,d])=>mesh(rbox(w,.55,d,.06),'#ff006e',a,.27,b,pit));
  const bi=new THREE.InstancedMesh(sph(.13,8,6),new THREE.MeshToonMaterial({gradientMap:gradMap()}),180),mm=new THREE.Matrix4(),rr=seeded(21),PC=['#ff006e','#ffbe0b','#3a86ff','#8338ec','#06d6a0','#fb5607'];
  for(let k=0;k<180;k++){mm.makeTranslation(6.6+(rr()-.5)*2.7,.15+rr()*.32,-21+(rr()-.5)*2.7);bi.setMatrixAt(k,mm);bi.setColorAt(k,cc.set(PC[k%6]))}bi.instanceColor.needsUpdate=true;bi.frustumCulled=false;WR.add(bi);
  const tr=new THREE.Group();tr.position.set(MS.tramp.x,0,MS.tramp.z);G.add(tr);mesh(cyl(1.15,1.15,.12,24),'#3a86ff',0,.42,0,tr);mesh(cyl(1,1,.05,24),'#1b1b1e',0,.46,0,tr);for(let k=0;k<6;k++){const a=k/6*6.28;mesh(cyl(.05,.05,.42,6),'#adb5bd',Math.cos(a)*1.05,.2,Math.sin(a)*1.05,tr)}
  [['🧸',11.3,-14.6],['🐰',4.2,-22.6],['🦄',11.3,-22.6]].forEach(([e,x,z])=>{const s=emojiSprite(e,.6);s.position.set(x,.5,z);G.add(s)});
  W.inter.push({id:'slide',x:6.2,z:-15.6,fl:0,r:1.5,label:()=>'Trượt cầu trượt',icon:'🛝',act:slideRide},{id:'pit',x:6.6,z:-19.2,fl:0,r:1.4,label:()=>'Nhảy vào bể bóng',icon:'🟡',act:ballPit},{id:'tramp',x:MS.tramp.x-1.4,z:MS.tramp.z,fl:0,r:1.2,label:()=>'Bạt nhún: bước lên là nảy',icon:'🤸',act:()=>{const me=LV.me;me.x=MS.tramp.x;me.z=MS.tramp.z;W.target=null}});
  /* 🧸 máy gắp thú & arcade */
  [-25,-27.5,-30].forEach((z,k)=>{const g=new THREE.Group();g.position.set(11.1,0,z);G.add(g);mesh(rbox(1.2,.9,1.2,.06),['#ff006e','#3a86ff','#ffbe0b'][k],0,.45,0,g);const gl2=mesh(rbox(1.1,1.2,1.1,.03,1),new THREE.MeshPhongMaterial({color:'#e0fbfc',transparent:true,opacity:.3,depthWrite:false}),0,1.5,0,g);gl2.castShadow=false;
    mesh(rbox(1.2,.2,1.2,.04),'#212529',0,2.2,0,g);mesh(cone(.08,.18,4),'#adb5bd',0,1.95,0,g).rotation.x=Math.PI;const pl=emojiSprite(['🧸','🐻','🐰'][k],.55);pl.position.set(0,1.2,0);g.add(pl);
    W.circles.push({x:11.1,z,r:.75,fl:0});W.inter.push({id:'claw'+k,x:9.9,z,fl:0,r:1.2,label:()=>'Gắp thú bông (20🪙/lượt)',icon:'🧸',act:()=>openSkill('claw')})});
  [5,6.6].forEach((x,k)=>{const g=new THREE.Group();g.position.set(x,0,-31.3);G.add(g);mesh(rbox(1.1,1.9,.8,.06),k?'#7209b7':'#4361ee',0,.95,0,g);const s=mesh(rbox(.8,.6,.04,.02,1),new THREE.MeshBasicMaterial({color:k?'#06d6a0':'#ff006e'}),0,1.45,.41,g);s.userData.dyn=1;(MS.scr=MS.scr||[]).push(s);mesh(rbox(.9,.12,.4,.03),'#212529',0,1,.5,g);
    W.circles.push({x,z:-31.3,r:.6,fl:0});W.inter.push({id:'arc'+k,x,z:-30.2,fl:0,r:1.1,label:()=>'Chơi máy arcade',icon:'🕹️',act:arcadeRand})});
  const pb=new THREE.Group();pb.position.set(4.6,0,-24.5);G.add(pb);mesh(rbox(1.4,2.2,1.4,.06),'#ffbe0b',0,1.1,0,pb);mesh(rbox(1.2,1.6,.05,.02,1),'#c9184a',0,1.1,.7,pb);const ps=textSprite('📸 Photo booth',{h:.24});ps.position.set(0,2.5,0);pb.add(ps);W.circles.push({x:4.6,z:-24.5,r:.85,fl:0});
  W.inter.push({id:'booth',x:5.6,z:-25.6,fl:0,r:1.3,label:()=>'Chụp ảnh photo booth',icon:'📸',act:()=>photoMode()},{id:'wish',x:-2,z:-23.4,fl:0,r:1.6,label:()=>'Thả xu ước nguyện (10🪙)',icon:'🪙',act:wishCoin},
    {id:'fish',x:-1,z:-30.6,fl:0,r:1.8,label:()=>'Cho cá ăn',icon:'🐠',act:()=>{emote3D('happy','🐟');MS.feed=W.t+4;onceDay('wfish',()=>{addCoins(10);toast('🐠 Đàn cá vui quá! +10🪙')})}},{id:'wpiano',x:1.9,z:-17.4,fl:0,r:1.4,label:()=>'Đàn piano lớn',icon:'🎹',act:()=>openPiano()});
  if(typeof mergeStatic==='function')mergeStatic([G],WR)}
function pinsUpd(){if(!MS.pinB)return;const m=new THREE.Matrix4(),o=new THREE.Object3D();let i=0;MS.pins.forEach(L=>L.forEach(p=>{o.position.set(p.x,p.k?.06:.11,p.z);o.rotation.set(0,p.ry,p.k?p.s*Math.PI/2*.95:0);o.updateMatrix();
  m.makeTranslation(0,.2,0).premultiply(o.matrix);MS.pinB.setMatrixAt(i,m);m.makeTranslation(0,.27,0).premultiply(o.matrix);MS.pinR.setMatrixAt(i,m);i++}));MS.pinB.instanceMatrix.needsUpdate=MS.pinR.instanceMatrix.needsUpdate=true}
function courtTex(){return canvasPat(256,256,(x,w,h)=>{x.fillStyle='#d9a066';x.fillRect(0,0,w,h);for(let i=0;i<16;i++){x.fillStyle=i%2?'rgba(120,70,30,.08)':'rgba(255,255,255,.06)';x.fillRect(0,i*16,w,16)}
  x.strokeStyle='#ffffff';x.lineWidth=4;x.strokeRect(8,8,w-16,h-16);x.beginPath();x.arc(8,h/2,70,-Math.PI/2,Math.PI/2);x.stroke();x.strokeRect(8,h/2-36,60,72);x.beginPath();x.arc(68,h/2,36,-Math.PI/2,Math.PI/2);x.stroke();x.beginPath();x.moveTo(w-8,8);x.lineTo(w-8,h-8);x.stroke()})}
/* ---------- hoạt cảnh & tương tác ---------- */
function slideRide(){const me=LV.me;if(!me||MS.sliding)return;MS.sliding={t0:performance.now()};me.act='sit';me.seatY=1.95;me.x=10.1;me.z=-15.6;me.ry=-Math.PI/2;W.target=null;W.lockMove=true;sfx('jump');livePublish3D(true)}
function ballPit(){const me=LV.me;me.x=6.6;me.z=-21;W.target=null;me.emoAnim='swim';me.emoUntil=W.t+5;bubble3D(me,'🟡🔴🔵 Vui quá!',2500);try{for(let i=0;i<6;i++)tone(500+Math.random()*500,.05,'sine',.03,i*.07)}catch(e){}onceDay('wpit',()=>{addCoins(8);toast('🟡 Bể bóng vui ghê +8🪙')})}
function wishCoin(){if(!spend(10))return;const W1=['Mong hai đứa luôn khoẻ mạnh 💪','Mong sớm được gặp nhau 🫶','Mong chuyến đi sắp tới thật vui ✈️','Mong mình mãi bên nhau 💞','Mong cả nhà bình an 🏡','Mong người ấy luôn cười tươi 😊'];
  emote3D('happy','🪙');const w=W1[Math.floor(Math.random()*W1.length)];bubble3D(LV.me,w,4000);sendSay3D('🪙 Ước: '+w);puff(-2,1.2,-25,'💖',5);sfx('love')}
function arcadeRand(){const L=(typeof GAMES31!=='undefined'?GAMES31:[]).filter(g=>!/3D|Tương tác đôi/.test(g.grp||''));if(!L.length)return toast('Chưa có trò arcade');const g=L[Math.floor(Math.random()*L.length)];toast(`🕹️ Máy arcade: ${g.e} ${g.n}`);setTimeout(()=>g.open(),200)}
let msT=0;W.ticks.push(dt=>{if(!W.ready||!LV.me)return;const me=LV.me,t=W.t;
  MS.fish.forEach(f=>{f.s.position.x=f.x0+Math.sin(t*.6+f.ph)*.45;f.s.position.y=f.y+Math.sin(t*1.3+f.ph)*.1+(MS.feed>t?.25:0)});
  msT+=dt;if(msT>.5){msT=0;roomLabels()}
  if(MS.root){const v=!W.roof||!W.roof.visible||inWing(me.x,me.z);if(MS.root.visible!==v)MS.root.visible=v;if(!v)return}
  if(MS.mball)MS.mball.rotation.y+=dt*1.2;const party=MS.party>t||(W.party&&performance.now()<W.party);if(MS.tiles){for(let i=0;i<20;i++)MS.tiles.setColorAt(i,MS.tc.setHSL(((t*(party?.9:.15))+i*.07)%1,party?.9:.55,party?.55:.35));MS.tiles.instanceColor.needsUpdate=true}
  if(MS.kscr)MS.kscr.material.color.setHSL((t*.05)%1,.7,.3);(MS.scr||[]).forEach((s,i)=>s.material.color.setHSL((t*.3+i*.5)%1,.9,.5));
  if(MS.sliding){const S2=MS.sliding,k=Math.min(1,(performance.now()-S2.t0)/1400);me.x=10.1-k*4.4;me.z=-15.6;me.seatY=1.95-k*1.85;if(k>=1){MS.sliding=null;me.act='';me.seatY=null;W.lockMove=false;me.x=5.3;emote3D('happy','😆');livePublish3D(true)}}
  if(Math.hypot(me.x-MS.tramp.x,me.z-MS.tramp.z)<.95&&W.onGround&&me.fl===0&&!me.act){W.onGround=false;W.vy=10.5;try{tone(220,.12,'sine',.05);tone(440,.1,'sine',.04,.05)}catch(e){}}
  /* bowling & bóng rổ: hoạt cảnh */
  const A=MS.anim;if(A){A.t+=dt;if(A.k==='bowl'){const z=A.lane?-12.2:-7.8,k=Math.min(1,A.t/.9);MS.ball.position.set(-7.2-k*6,.22,z+Math.sin(k*3)*A.curve);if(k>=1&&!A.hit){A.hit=1;MS.pins[A.lane].slice(0,A.n).forEach((p,i)=>{p.k=1;p.s=i%2?1:-1;p.ry=Math.random()*3});pinsUpd();try{noise(.4,900,'lowpass',.06)}catch(e){}}
      if(A.t>2.4){MS.pins[A.lane].forEach(p=>p.k=0);pinsUpd();MS.ball.position.y=-5;MS.anim=null}}
    else{const k=Math.min(1,A.t/.9),sx=A.x,sz=A.z,ex=-13.4,ez=-27.5+(A.ok?0:.35),x=sx+(ex-sx)*k,z=sz+(ez-sz)*k,y=1.5+(2.6-1.5)*k+Math.sin(k*Math.PI)*1.6;MS.hb.position.set(x,A.ok||k<1?y:2.6-(A.t-.9)*4,z);
      if(A.t>.9&&!A.done){A.done=1;try{A.ok?(tone(880,.1,'sine',.04),noise(.2,4000,'highpass',.03)):tone(160,.12,'square',.04)}catch(e){}}if(A.t>1.6){MS.hb.position.y=-5;MS.anim=null}}}
});
/* ---------- trò chơi kỹ năng ---------- */
const LYR=['Sáng nay nắng rơi trên hiên nhà mình','Anh pha ly cà phê, em ngồi cười xinh','Mình trồng cây chung, chơi game chung','Ngôi nhà nhỏ thôi mà ấm áp vô cùng','Dẫu xa đến đâu vẫn luôn có nhau','Nhà Của Đôi Ta — yêu mãi về sau ♥'];
const PLUSH=['🧸','🐰','🐻','🐼','🐶','🐱','🐧','🦊','🐹','🦄'];
const SKG={bowl:{n:'Bowling',e:'🎳',r:5,btn:'🎳 Ném bóng!',z:.2,v:2.3,sc:(a,i)=>i?(a>.7?10:7+Math.round(a*3)):Math.round(a*6),m:s=>s===10?'🎳 STRIKE! Đổ cả 10 ki':`🎳 Đổ ${s} ki`,max:50,coin:.8},
  hoop:{n:'Bóng rổ',e:'🏀',r:10,btn:'🏀 Ném!',z:.24,v:2.6,sc:(a,i)=>i?(a>.8?3:2):0,m:s=>s===3?'🏀 Ba điểm!':s?'🏀 Vào rổ!':'❌ Trượt vành',shrink:1,max:30,coin:1},
  pool:{n:'Bi-a 8 cơ',e:'🎱',r:8,btn:'🎱 Thụt cơ!',z:.17,v:2.4,sc:(a,i)=>i?1:0,m:s=>s?'🎱 Bi vào lỗ!':'Bi chạm băng, trượt rồi',max:8,coin:5},
  pong:{n:'Bóng bàn',e:'🏓',r:99,btn:'🏓 Đỡ bóng!',z:.28,v:2.2,sc:(a,i)=>i?1:0,m:s=>s?'🏓 Đỡ được!':'💥 Hỏng bóng',miss:1,up:1.09,max:99,coin:2},
  claw:{n:'Gắp thú',e:'🧸',r:3,btn:'🧸 Thả móc!',z:.11,v:3,sc:(a,i)=>i?1:0,m:s=>s?'🧸 Gắp trúng rồi!':'Ối, tuột mất…',cost:20,max:3,coin:0},
  kara:{n:'Karaoke',e:'🎤',r:6,btn:'🎤 Hát đúng nhịp!',z:.22,v:1.9,sc:a=>Math.round(a*100),m:s=>s>85?'🌟 Tuyệt đỉnh!':s>60?'🎶 Hay lắm!':'😅 Lệch tông rồi',max:600,coin:.06}};
const SK={};
function skBest(k,w){return ((((S.state||{}).mansion||{}).best||{})[k]||{})[w]||0}
function openSkill(k,lane){const G=SKG[k];if(G.cost&&!spend(G.cost))return;Object.assign(SK,{k,G,lane:lane||0,round:0,score:0,v:G.v,z:G.z,c:.2+Math.random()*.6,t0:performance.now(),run:true,lock:false,win:[]});
  if(k==='kara'){LV.me.emoAnim='dance';LV.me.emoUntil=W.t+60;MS.party=W.t+60}
  openSheet(`${G.e} ${G.n}`,`<div class="sk"><div class="sk-top"><b id="skR"></b><span id="skS"></span></div><div class="sk-lyr" id="skL" ${k==='kara'?'':'hidden'}></div>
    <div class="sk-bar" id="skB"><i class="sk-zone" id="skZ"></i><i class="sk-ndl" id="skN"></i></div><div class="sk-msg" id="skM">Bấm khi kim nằm trong vùng xanh!</div>
    <button class="btn sk-go" id="skGo">${G.btn}</button><div class="mu sm" id="skBest">Kỷ lục: ${esc(nm(S.me))} ${skBest(k,S.me)} · ${esc(nm(partner()))} ${skBest(k,partner())}</div></div>`,()=>{$('#skGo').onclick=skPress;skDraw();requestAnimationFrame(skLoop)})}
function skDraw(){const G=SK.G,z=$('#skZ');if(!z)return;z.style.left=((SK.c-SK.z/2)*100)+'%';z.style.width=(SK.z*100)+'%';$('#skR').textContent=G.miss?`Lượt đỡ ${SK.round+1}`:`Lượt ${Math.min(SK.round+1,G.r)}/${G.r}`;$('#skS').textContent=SK.k==='claw'?`Gắp được ${SK.score}`:`Điểm ${SK.score}`;
  const l=$('#skL');if(l&&SK.k==='kara')l.textContent='♪ '+LYR[Math.min(SK.round,LYR.length-1)]+' ♪'}
function skPos(){const t=(performance.now()-SK.t0)/1000;return (Math.sin(t*SK.v)+1)/2}
function skLoop(){if(!SK.run)return;const n=$('#skN');if(!n){SK.run=false;if(SK.k==='kara'&&LV.me){LV.me.emoUntil=0;MS.party=0}return}if(!SK.lock)n.style.left=(skPos()*100)+'%';requestAnimationFrame(skLoop)}
function skPress(){if(SK.lock||!SK.run)return;const G=SK.G,p=skPos(),d=Math.abs(p-SK.c),inz=d<=SK.z/2,acc=Math.max(0,1-d/(SK.z/2+.2)),s=G.sc(acc,inz);SK.lock=true;SK.score+=s;haptic(inz?20:8);try{inz?sfx('coin'):tone(200,.1,'triangle',.04)}catch(e){}
  $('#skM').textContent=G.m(s);$('#skM').className='sk-msg '+(s?'ok':'no');const me=LV.me;
  if(SK.k==='bowl'){MS.anim={k:'bowl',t:0,lane:SK.lane,n:s,curve:(p-SK.c)*.6}}
  if(SK.k==='hoop'&&me){MS.anim={k:'hoop',t:0,x:me.x,z:me.z,ok:!!s};me.emoAnim='jump';me.emoUntil=W.t+.5}
  if(SK.k==='kara'){sendSay3D('🎤 '+LYR[Math.min(SK.round,LYR.length-1)]);}
  if(SK.k==='claw'&&s){const pl=Math.random()<.06?'🦄':PLUSH[Math.floor(Math.random()*9)];SK.win.push(pl);const cur=(((S.state.mansion||{}).plush||{})[S.me]||{});setState({mansion:{plush:{[S.me]:{[pl]:(cur[pl]||0)+1}}}},{silent:true});$('#skM').textContent=`🧸 Gắp được ${pl}!`}
  SK.round++;const over=G.miss?!s:SK.round>=G.r;skDraw();
  setTimeout(()=>{if(!$('#skGo'))return;if(over)return skEnd();SK.lock=false;SK.c=.15+Math.random()*.7;if(G.shrink&&s)SK.z=Math.max(.08,SK.z*.9);if(G.up)SK.v*=G.up;SK.t0=performance.now()-Math.random()*2000;skDraw()},SK.k==='bowl'?1300:700)}
function skEnd(){const G=SK.G,k=SK.k,sc=SK.score,best=skBest(k,S.me),rec=sc>best&&k!=='claw';SK.run=false;if(rec)setState({mansion:{best:{[k]:{[S.me]:sc}}}},{silent:true});
  let coin=Math.round(sc*G.coin);onceDay('sk_'+k,()=>{coin+=30});if(coin)addCoins(coin);if(k==='kara'&&LV.me){LV.me.emoUntil=0;MS.party=0}
  const pl=k==='claw'?(((S.state.mansion||{}).plush||{})[S.me]||{}):null;sfx(rec?'fanfare':'tap');
  $('.sheet .sk').innerHTML=`<div class="cin-empty">${G.e}<b>${k==='claw'?(SK.win.length?`Gắp được ${SK.win.join(' ')}`:'Chưa gắp được con nào'):`${k==='kara'?'Điểm hát':'Tổng điểm'}: ${sc}`}</b><span class="mu sm">${rec?'🏆 Kỷ lục mới! ':''}${coin?`+${coin}🪙`:''}</span></div>
    ${pl?`<div class="card flat sm">Bộ sưu tập: ${Object.entries(pl).map(([e,n])=>`${e}×${n}`).join(' · ')||'trống'}</div>`:''}<div class="row" style="gap:8px"><button class="btn" id="skAgain" style="flex:1">🔁 Chơi lại${G.cost?` (${G.cost}🪙)`:''}</button><button class="btn ghost" id="skX" style="flex:1">Xong</button></div>`;
  $('#skAgain').onclick=()=>{closeSheet();setTimeout(()=>openSkill(k,SK.lane),60)};$('#skX').onclick=closeSheet;if(rec)sendNote(`${G.e} ${nm(S.me)} vừa lập kỷ lục ${G.n}: ${sc} điểm!`)}
GAMES31&&[['bowl','🎳','Bowling trong biệt thự',-6.6,-7.8],['hoop','🏀','Ném bóng rổ',-9.6,-27.5],['kara','🎤','Karaoke chấm điểm',-12.2,-18.5],['claw','🧸','Máy gắp thú',9.9,-27.5]].forEach(([k,e,n,x,z])=>addGame({grp:'Khu vui chơi biệt thự 3D',e,n,sub:()=>`Kỷ lục ${skBest(k,S.me)}`,open:need3D(()=>{const me=LV.me;me.fl=0;me.x=x;me.z=z;W.target=null;livePublish3D(true);setTimeout(()=>openSkill(k),300)})}));
/* ---------- hiển thị trong nhà: tên phòng, sơ đồ, nhìn toàn cảnh ---------- */
function roomLabels(){const me=LV.me,on=ls.get('roomLbl',true)&&W.inHouse&&!W.edit;if(!MS.lbl){if(!on)return;MS.lbl=ROOMS3.map(r=>{const s=textSprite(r.n,{bg:'rgba(255,255,255,.82)',fg:'#2b1a30',size:30,h:.3});s.position.set((r.x0+r.x1)/2,r.fl*F2Y+2.55,(r.z0+r.z1)/2);s.userData.r=r;s.visible=false;W.scene.add(s);return s})}
  const cur=roomRec(me.x,me.z,me.fl);MS.lbl.forEach(s=>{const r=s.userData.r;s.visible=on&&r.fl===me.fl&&r!==cur&&(r.fl!==3||atticFound())&&Math.hypot((r.x0+r.x1)/2-me.x,(r.z0+r.z1)/2-me.z)<22})}
(function(){const _c=camAssist;camAssist=function(dt){_c(dt);const me=LV.me;if(!me||W.edit||W.cam==='fp')return;if(W.ovw){if(W.joy.active||W.target){W.ovw=false;return}const k=Math.min(1,dt*2.5);W.dist+=(26-W.dist)*k;W.pitch+=(1.32-W.pitch)*k;return}
  if(inWing(me.x,me.z)&&me.fl===0&&performance.now()-(W.lastDrag||0)>2200){const k=Math.min(1,dt*2);W.dist+=(11.5-W.dist)*k}}})();
function openHousePlan(fl){const me=LV.me;if(fl==null)fl=me.fl;const F=[0,1,2].concat(atticFound()?[3]:[]),cur=roomRec(me.x,me.z,me.fl);
  openSheet('🏠 Sơ đồ biệt thự',`<div class="g-chips">${F.map(f=>`<button class="chip ${f===fl?'on':''}" data-pf="${f}">${['Tầng 1','Tầng 2','Tầng 3','Gác mái'][f]}</button>`).join('')}</div>
    <canvas id="hpC" class="hp-c"></canvas><div class="mu sm">Chạm vào phòng để đến ngay. ${cur?'Đang ở: '+esc(cur.n):''}</div>
    <div class="row" style="gap:6px;flex-wrap:wrap"><button class="btn ghost sm" id="hpOv">👁️ Nhìn toàn cảnh tầng</button><button class="btn ghost sm" id="hpLb">${ls.get('roomLbl',true)?'🏷️ Ẩn tên phòng':'🏷️ Hiện tên phòng'}</button><button class="btn ghost sm" id="hpCut">${cutOn()?'🧱 Hiện tường cao':'🧱 Hạ thấp tường'}</button><button class="btn ghost sm" id="hpW">🌍 Bản đồ thế giới</button></div>`,b=>{
    const cv=$('#hpC'),R=ROOMS3.filter(r=>r.fl===fl),X0=Math.min(...R.map(r=>r.x0))-.6,X1=Math.max(...R.map(r=>r.x1))+.6,Z0=Math.min(...R.map(r=>r.z0))-.6,Z1=Math.max(...R.map(r=>r.z1))+.6,sc=Math.min(600/(X1-X0),760/(Z1-Z0));cv.width=Math.round((X1-X0)*sc);cv.height=Math.round((Z1-Z0)*sc);const x=cv.getContext('2d'),P=(a,c)=>[(a-X0)*sc,(c-Z0)*sc];
    x.fillStyle='#a5d88f';x.fillRect(0,0,cv.width,cv.height);x.font='600 15px sans-serif';x.textAlign='center';x.textBaseline='middle';
    R.forEach(r=>{const [a,c]=P(r.x0,r.z0),w=(r.x1-r.x0)*sc,h=(r.z1-r.z0)*sc;x.fillStyle=r.c||'#f3e3c8';x.fillRect(a,c,w,h);x.strokeStyle='#5c4033';x.lineWidth=r===cur?5:2;x.strokeRect(a,c,w,h);
      const dark=['#3c1642','#4a4e69','#6d4c5a'].includes(r.c);x.fillStyle=dark?'#fff':'#2b1a30';const [e,...t]=r.n.split(' '),fs=Math.max(11,Math.min(16,w/9));x.font=Math.round(fs*1.8)+'px sans-serif';x.fillText(e,a+w/2,c+h/2-fs*.9);x.font=`600 ${Math.round(fs)}px sans-serif`;const tt=t.join(' '),mw=w-8;let ln=[tt];if(x.measureText(tt).width>mw){const ws=tt.split(' '),hf=Math.ceil(ws.length/2);ln=[ws.slice(0,hf).join(' '),ws.slice(hf).join(' ')]}ln.forEach((q,i)=>x.fillText(q,a+w/2,c+h/2+fs*.9+i*fs*1.1,mw))});
    const dot=(p,col,t)=>{if((p.fl||0)!==fl)return;const [a,c]=P(p.x,p.z);x.fillStyle=col;x.beginPath();x.arc(a,c,11,0,7);x.fill();x.fillStyle='#fff';x.font='13px sans-serif';x.fillText(t,a,c+1)};
    if(LV.pt&&LV.ptPrev)dot(LV.pt,'#2b1a30','💞');dot(me,'#e0446c','📍');
    cv.onclick=ev=>{const rc=cv.getBoundingClientRect(),px=(ev.clientX-rc.left)*cv.width/rc.width,pz=(ev.clientY-rc.top)*cv.height/rc.height,wx=px/sc+X0,wz=pz/sc+Z0,r=R.find(q=>wx>=q.x0&&wx<=q.x1&&wz>=q.z0&&wz<=q.z1);if(!r)return;closeSheet();
      const cx=(r.x0+r.x1)/2,cz=(r.z0+r.z1)/2;if(r.fl!==me.fl)goFloor(r.fl,cx,cz,r.n);else{if(me.act)standUp();me.x=cx;me.z=cz;W.target=null;livePublish3D(true);sfx('open');toast(r.n)}};
    b.querySelectorAll('[data-pf]').forEach(q=>q.onclick=()=>{closeSheet();setTimeout(()=>openHousePlan(+q.dataset.pf),40)});
    $('#hpOv').onclick=()=>{closeSheet();W.ovw=true;W.lastDrag=0;toast('👁️ Nhìn toàn cảnh — chạm cần điều khiển để thoát')};$('#hpLb').onclick=()=>{ls.set('roomLbl',!ls.get('roomLbl',true));closeSheet()};
    $('#hpCut').onclick=()=>{ls.set('cutWalls',!cutOn());closeSheet()};$('#hpW').onclick=()=>{closeSheet();setTimeout(()=>{W.planSkip=1;hud('map')},60)}})}
(function(){const _h=hud;hud=function(k,e){if(k==='map'&&!W.planSkip&&LV.me&&(W.inHouse||LV.me.fl>0)&&W.ready){openHousePlan();return}W.planSkip=0;_h(k,e)}})();
