/* ================= 3.9: Thị trấn mới & động vật =================
   - Quảng trường lát đá rộng gấp đôi, đường có vạch, vỉa hè, đèn đường, ghế đá, bồn hoa, cây.
   - Quán rộng, mặt tiền riêng, đi vào bên trong được: Chợ (sạp trái cây, ô sọc), Quán cà phê (quầy, bàn ghế, bàn ngoài trời),
     Rạp phim (biển đèn, poster, màn chiếu, ghế đỏ), Tiệm hoa, Tiệm kem, Vòng đu quay thật quay được. Vào quán thì mái tự ẩn.
   - Động vật chạy quanh theo khu (chó mèo, thỏ, vịt bơi ao, gà, cáo, gấu trúc, chim bồ câu, bướm); chỉnh tần suất trong menu ⋯.
   - Ảnh sắc nét hơn (độ phân giải theo màn hình). */
const T3=36,SHOPS=[];
function canvasPat(w,h,draw,rep){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rep)t.repeat.set(rep[0],rep[1]);
  try{t.anisotropy=W.renderer.capabilities.getMaxAnisotropy()}catch(e){}return t}
function stoneTex(rep){return canvasPat(256,256,(x,w,h)=>{x.fillStyle='#8f8172';x.fillRect(0,0,w,h);const r=seeded(3);for(let j=0;j<8;j++)for(let i=-1;i<8;i++){const o=j%2?16:0,c=168+Math.floor(r()*34),t=r();x.fillStyle=t<.12?`rgb(${c-10},${c-18},${c-6})`:`rgb(${c},${c-12},${c-30})`;x.fillRect(i*32+o+2,j*32+2,28,28);x.fillStyle='rgba(255,255,255,.12)';x.fillRect(i*32+o+2,j*32+2,28,3)}},rep)}
function roadTex(len){return canvasPat(64,256,(x,w,h)=>{x.fillStyle='#6f6a72';x.fillRect(0,0,w,h);x.fillStyle='#f4f1e8';x.fillRect(29,20,6,90);x.fillRect(29,150,6,90);x.fillStyle='#d8d2c4';x.fillRect(0,0,4,h);x.fillRect(w-4,0,4,h)},[1,len/8])}
function stripeTex(a,b){return canvasPat(64,64,(x,w,h)=>{for(let i=0;i<4;i++){x.fillStyle=i%2?b:a;x.fillRect(i*16,0,16,h)}})}
function plane(w,d,mat,x,y,z,ry){const p=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat);p.rotation.x=-Math.PI/2;if(ry)p.rotation.z=ry;p.position.set(x,y,z);p.receiveShadow=true;W.scene.add(p);return p}
function tWall(g,x1,z1,x2,z2,h,col,th=.22){const L=Math.hypot(x2-x1,z2-z1),m=mesh(rbox(L,h,th,.04,1),col,(x1+x2)/2,h/2,(z1+z2)/2,g);m.rotation.y=-Math.atan2(z2-z1,x2-x1);return m}
/* quán: mặt tiền quay về hướng `face` (1 = +x, -1 = -x), có tường 3 mặt + 2 mảng tường trước chừa cửa rộng */
function shop(o){const {x,z,w,d,h,face,c,trim,roof,name,emoji}=o,g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=face>0?Math.PI/2:-Math.PI/2;W.scene.add(g);
  const hw=w/2,hd=d/2,door=o.door||w*.5;
  const fl=mesh(rbox(w,.1,d,.03,1),o.floor||'#d9b892',0,.05,0,g);fl.receiveShadow=true;
  tWall(g,-hw,-hd,hw,-hd,h,c);tWall(g,-hw,-hd,-hw,hd,h,c);tWall(g,hw,-hd,hw,hd,h,c);const sw=(w-door)/2;tWall(g,-hw,hd,-hw+sw,hd,h,c);tWall(g,hw-sw,hd,hw,hd,h,c);const rf=new THREE.Group();rf.userData.dyn=1;g.add(rf);tWall(rf,-hw+sw,hd,hw-sw,hd,.5,c).position.y=h-.25;
  /* cột & viền */
  [-hw,hw].forEach(px=>mesh(rbox(.35,h+.2,.35,.08),trim,px,(h+.2)/2,hd,g));mesh(rbox(w+.4,.25,.4,.08),trim,0,h+.1,hd,g);
  /* cửa sổ hai bên */
  [-1,1].forEach(s=>{const wn=mesh(rbox(.06,1,1.6,.03),new THREE.MeshPhongMaterial({color:'#bfe3ff',shininess:90,transparent:true,opacity:.75}),s*(hw+.03),1.6,-hd*.3,g);wn.castShadow=false});
  /* mái phẳng + lan can + bảng hiệu */
  mesh(rbox(w+.5,.25,d+.5,.06),roof,0,h+.3,0,rf);[-1,1].forEach(s=>{mesh(rbox(w+.5,.4,.12,.04),trim,0,h+.6,s*(d/2+.2),rf);mesh(rbox(.12,.4,d+.5,.04),trim,s*(w/2+.2),h+.6,0,rf)});
  mesh(rbox(w*.7,.9,.15,.08),o.signC||'#fff6ec',0,h+1.05,hd+.15,rf);const st=textSprite(`${emoji} ${name}`,{bg:'rgba(0,0,0,0)',fg:o.signF||'#3d2b1f',size:40,h:.55});st.position.set(0,h+1.05,hd+.3);rf.add(st);
  /* mái hiên sọc */
  if(o.awn){const a=mesh(new THREE.BoxGeometry(door+.6,.06,1.4),new THREE.MeshToonMaterial({map:stripeTex(o.awn[0],o.awn[1]),gradientMap:gradMap()}),0,h-.35,hd+.7,rf);a.rotation.x=.28}
  /* va chạm (theo toạ độ thế giới) */
  const toW=(lx,lz)=>{const v=new THREE.Vector3(lx,0,lz).applyMatrix4(g.matrixWorld);return v};g.updateMatrixWorld(true);
  [[-hw,-hd,hw,-hd],[-hw,-hd,-hw,hd],[hw,-hd,hw,hd],[-hw,hd,-hw+sw,hd],[hw-sw,hd,hw,hd]].forEach(([a,b,c2,d2])=>{const p=toW(a,b),q=toW(c2,d2);W.walls.push({x1:p.x,z1:p.z,x2:q.x,z2:q.z,fl:0,town:1})});
  const s={g,roof:rf,x,z,w:face?d:w,d:face?w:d,in:(px,pz)=>{const v=new THREE.Vector3(px,0,pz);g.worldToLocal(v);return Math.abs(v.x)<hw&&Math.abs(v.z)<hd},local:(lx,lz)=>toW(lx,lz)};SHOPS.push(s);return s}
function lamp(x,z){const g=new THREE.Group();g.position.set(x,0,z);mesh(cyl(.07,.1,3,8),'#3d3540',0,1.5,0,g);mesh(rbox(.5,.08,.08,.03),'#3d3540',.2,2.95,0,g);W.lampMat=W.lampMat||new THREE.MeshBasicMaterial({color:'#e8e2d0'});mesh(sph(.16,10,8),W.lampMat,.42,2.85,0,g).castShadow=false;W.scene.add(g);W.circles.push({x,z,r:.2,fl:0});(W.lampPts=W.lampPts||[]).push([x+.42,z])}
function bench(x,z,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;mesh(rbox(1.6,.08,.45,.03),'#b98552',0,.45,0,g);mesh(rbox(1.6,.4,.06,.03),'#b98552',0,.7,-.2,g);[-.65,.65].forEach(px=>mesh(rbox(.08,.45,.45,.02),'#3d3540',px,.22,0,g));W.scene.add(g);W.circles.push({x,z,r:.6,fl:0})}
function planter(x,z,w,d,cols){const g=new THREE.Group();g.position.set(x,0,z);mesh(rbox(w,.45,d,.08),'#c9b79c',0,.22,0,g);mesh(rbox(w-.15,.1,d-.15,.04),'#6b4532',0,.46,0,g);const r=seeded(Math.round(x*7+z));
  for(let i=0;i<Math.round(w*d*3);i++){const px=(r()-.5)*(w-.4),pz=(r()-.5)*(d-.4);mesh(cyl(.02,.02,.3,4),'#3c8d2f',px,.6,pz,g);mesh(sph(.1,6,4),cols[i%cols.length],px,.78,pz,g)}W.scene.add(g);W.circles.push({x,z,r:Math.max(w,d)/2,fl:0})}
function tree(x,z,s=1){const g=new THREE.Group();g.position.set(x,0,z);mesh(cyl(.15*s,.22*s,1.6*s,7),'#7a5236',0,.8*s,0,g);[[0,2.1,0,1.1],[.5,1.8,.2,.75],[-.45,1.9,-.2,.8],[0,2.7,0,.75]].forEach(([a,b,c,r])=>mesh(sph(r*s,10,7),'#4caf50',a*s,b*s,c*s,g));W.scene.add(g);W.circles.push({x,z,r:.4*s,fl:0})}
function table(g,x,z,c){mesh(cyl(.45,.45,.06,16),c||'#fff6ec',x,.75,z,g);mesh(cyl(.05,.05,.72,8),'#3d3540',x,.38,z,g);mesh(cyl(.25,.25,.04,12),'#3d3540',x,.02,z,g);[-1,1].forEach(s=>{const ch=new THREE.Group();ch.position.set(x+s*.75,0,z);g.add(ch);mesh(rbox(.42,.06,.42,.02),'#b98552',0,.45,0,ch);mesh(rbox(.42,.45,.06,.02),'#b98552',s*.0,.7,0,ch).position.x=s*.19;ch.children[1].rotation.y=Math.PI/2;[-.17,.17].forEach(a=>[-.17,.17].forEach(b=>mesh(cyl(.025,.025,.45,5),'#3d3540',a,.22,b,ch)))})}
/* gộp các khối tĩnh cùng vật liệu thành 1 lần vẽ → nhẹ máy */
function mergeStatic(roots,parent){const L=[],walk=o=>{if(o.userData.dyn)return;if(o.isMesh&&!o.isInstancedMesh&&o.geometry&&o.geometry.attributes.position&&!Array.isArray(o.material)&&o.visible)L.push(o);o.children.forEach(walk)};
  roots.forEach(r=>{r.updateMatrixWorld(true);walk(r)});const G=new Map();L.forEach(o=>{const k=o.material.uuid+(o.castShadow?'s':'');if(!G.has(k))G.set(k,[]);G.get(k).push(o)});let n=0;
  G.forEach(arr=>{if(arr.length<2)return;let nv=0,ni=0;arr.forEach(o=>{const g=o.geometry;nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count});
    const P=new Float32Array(nv*3),N=new Float32Array(nv*3),U=new Float32Array(nv*2),I=new Uint32Array(ni),v=new THREE.Vector3(),nm=new THREE.Matrix3();let ov=0,oi=0;
    arr.forEach(o=>{const g=o.geometry,p=g.attributes.position,q=g.attributes.normal,u=g.attributes.uv;nm.getNormalMatrix(o.matrixWorld);
      for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);P.set([v.x,v.y,v.z],(ov+i)*3);if(q){v.fromBufferAttribute(q,i).applyMatrix3(nm).normalize();N.set([v.x,v.y,v.z],(ov+i)*3)}if(u)U.set([u.getX(i),u.getY(i)],(ov+i)*2)}
      if(g.index)for(let i=0;i<g.index.count;i++)I[oi+i]=g.index.getX(i)+ov;else for(let i=0;i<p.count;i++)I[oi+i]=i+ov;ov+=p.count;oi+=g.index?g.index.count:p.count;o.parent.remove(o)});
    const bg=new THREE.BufferGeometry();bg.setAttribute('position',new THREE.BufferAttribute(P,3));bg.setAttribute('normal',new THREE.BufferAttribute(N,3));bg.setAttribute('uv',new THREE.BufferAttribute(U,2));bg.setIndex(new THREE.BufferAttribute(I,1));bg.computeBoundingSphere();
    const m=new THREE.Mesh(bg,arr[0].material);m.castShadow=arr[0].castShadow;m.receiveShadow=true;m.matrixAutoUpdate=false;(parent||W.scene).add(m);n+=arr.length});if(!parent)W.townMerged=n}
function buildTown(T){const n0=W.scene.children.length;
  /* nền quảng trường + đường */
  plane(52,36,new THREE.MeshToonMaterial({map:stoneTex([13,9]),gradientMap:gradMap()}),0,.012,T+2);
  plane(4.2,13,new THREE.MeshToonMaterial({map:roadTex(13),gradientMap:gradMap()}),0,.014,T-21.5);
  const plaza=new THREE.Mesh(new THREE.CircleGeometry(6,40),new THREE.MeshToonMaterial({map:stoneTex([5,5]),gradientMap:gradMap(),color:'#f3e9da'}));plaza.rotation.x=-Math.PI/2;plaza.position.set(0,.016,T);W.scene.add(plaza);
  const ring=new THREE.Mesh(new THREE.RingGeometry(5.8,6.2,48),M('#b9a68c'));ring.rotation.x=-Math.PI/2;ring.position.set(0,.018,T);W.scene.add(ring);
  /* quán */
  const mk=shop({x:-20,z:T-7,w:9,d:7,h:3.4,face:1,c:'#ffe1b8',trim:'#c76a3a',roof:'#e76f51',name:'Chợ quê',emoji:'🧺',awn:['#e63946','#fff6ec'],floor:'#d9b892',door:6});
  [[-2.6,'#e63946','#f4a261'],[0,'#2a9d8f','#e9c46a'],[2.6,'#8338ec','#ff8fa8']].forEach(([lx,a,b],i)=>{const st=new THREE.Group();st.position.set(lx,0,-1.2);mk.g.add(st);mesh(rbox(1.8,.8,1,.05),'#b98552',0,.4,0,st);
    const fr=['#e63946','#f4a261','#8bd17c','#f0c040','#9d5cff'];for(let k=0;k<12;k++)mesh(sph(.11,6,5),fr[(k+i)%5],-.7+(k%6)*.28,.88,-.25+Math.floor(k/6)*.4,st);
    [-.8,.8].forEach(px=>mesh(cyl(.03,.03,2,5),'#6b4532',px,1,.4,st));const um=mesh(cone(1.25,.6,8),i%2?b:a,0,2.2,0,st);um.castShadow=true});
  [[-3,2],[3,2]].forEach(([lx,lz])=>{const c=mesh(rbox(.9,.5,.6,.05),'#b98552',lx,.25,lz,mk.g);for(let k=0;k<4;k++)mesh(sph(.13,8,6),['#e63946','#f0c040','#8bd17c','#f4a261'][k],lx-.3+k*.2,.6,lz,mk.g)});
  [-2.6,0,2.6].forEach(lx=>{const p=mk.local(lx,-1.2);W.circles.push({x:p.x,z:p.z,r:.85,fl:0})});
  const cf=shop({x:-20,z:T+8,w:9,d:7,h:3.4,face:1,c:'#dff1ff',trim:'#457b9d',roof:'#1d3557',name:'Cà phê Đôi Ta',emoji:'☕',awn:['#457b9d','#fff6ec'],floor:'#c8a27a',door:5,signC:'#1d3557',signF:'#ffffff'});
  mesh(rbox(5,1.05,.8,.06),'#7a5236',0,.52,-2.6,cf.g);mesh(rbox(5.1,.08,.9,.03),'#2b2b33',0,1.08,-2.6,cf.g);mesh(rbox(.6,.6,.5,.06),'#c0c6cf',-1.6,1.4,-2.7,cf.g);mesh(rbox(3.6,.6,.08,.03),'#2b2b33',.6,2.3,-3.35,cf.g);
  const menu=textSprite('☕ 25 · 🧋 30 · 🍰 35',{bg:'rgba(0,0,0,0)',fg:'#ffffff',size:28,h:.26});menu.position.set(.6,2.3,-3.25);cf.g.add(menu);
  [-2,0,2].forEach(lx=>{const p=cf.local(lx,-2.6);W.circles.push({x:p.x,z:p.z,r:.7,fl:0})});
  [[-2.4,-.3],[1.8,-.3],[-.3,1.6]].forEach(([lx,lz])=>{table(cf.g,lx,lz);const p=cf.local(lx,lz);W.circles.push({x:p.x,z:p.z,r:.55,fl:0})});[-1.6,1.6].forEach(lx=>{const p=mesh(cyl(.02,.02,.8,4),'#3d3540',lx,3,0,cf.g);const s=mesh(sph(.2,10,8),'#fff4d6',lx,2.55,0,cf.g);s.material=new THREE.MeshBasicMaterial({color:'#ffe6b0'})});
  [[-3.8,-2.9],[3.8,-2.9]].forEach(([lx,lz])=>{mesh(cyl(.25,.2,.45,10),'#c76a3a',lx,.22,lz,cf.g);mesh(sph(.45,10,8),'#3c8d2f',lx,.85,lz,cf.g)});
  const outT=cf.local(0,5.3);[[-1.4],[1.4]].forEach(([dz])=>{const g=new THREE.Group();g.position.set(outT.x,0,outT.z+dz*1.3);W.scene.add(g);table(g,0,0);mesh(cyl(.03,.03,2.3,5),'#3d3540',0,1.15,0,g);const u=mesh(cone(1.1,.5,10),'#457b9d',0,2.3,0,g);W.circles.push({x:g.position.x,z:g.position.z,r:.9,fl:0})});
  const cn=shop({x:20,z:T-7,w:10,d:8,h:4,face:-1,c:'#5a3d5c',trim:'#f0c040',roof:'#2b1a30',name:'Rạp Đôi Ta',emoji:'🎬',floor:'#6d2e46',door:4,signC:'#2b1a30',signF:'#ffd166'});
  for(let i=0;i<14;i++){const b=mesh(sph(.07,6,5),'#ffd166',-3.2+i*.5,4.65,4.2,cn.g);b.material=new THREE.MeshBasicMaterial({color:'#ffe08a'});b.userData.dyn=1;b.castShadow=false;(W.marquee=W.marquee||[]).push(b)}
  [-3.4,3.4].forEach((lx,i)=>{const po=decalPlane(emojiTex(i?'🦸':'💑',128),1.1,1.5);po.position.set(lx,1.8,4.13);cn.g.add(po);mesh(rbox(1.3,1.7,.05,.02),'#f0c040',lx,1.8,4.1,cn.g)});
  const scr=mesh(rbox(7,3,.1,.03),new THREE.MeshBasicMaterial({color:'#bfe3ff'}),0,2.2,-3.85,cn.g);W.townScreen=scr;scr.userData.dyn=1;
  for(let r=0;r<3;r++)for(let k=0;k<5;k++){const sx=-2.6+k*1.3,sz=-.6+r*1.4,sy=.15+r*.18;mesh(rbox(.9,.35,.7,.1,1),'#c9184a',sx,sy+.2,sz,cn.g);mesh(rbox(.9,.7,.15,.07,1),'#c9184a',sx,sy+.55,sz+.32,cn.g)}
  mesh(rbox(1.6,1,.7,.06),'#e63946',3.6,.5,2.6,cn.g);const pc=emojiSprite('🍿',.6);pc.position.set(3.6,1.4,2.6);cn.g.add(pc);
  /* tiệm hoa & tiệm kem (ki-ốt) */
  const kiosk=(x,z,col,roofC,name,emoji,items)=>{const g=new THREE.Group();g.position.set(x,0,z);W.scene.add(g);mesh(rbox(2.6,1,1.4,.08),col,0,.5,0,g);mesh(rbox(2.8,.08,1.6,.03),'#fff6ec',0,1.04,0,g);
    [-1.2,1.2].forEach(px=>mesh(cyl(.05,.05,1.5,6),'#fff6ec',px,1.8,-.5,g));const r=mesh(new THREE.BoxGeometry(3,.08,2),new THREE.MeshToonMaterial({map:stripeTex(roofC,'#ffffff'),gradientMap:gradMap()}),0,2.55,.1,g);r.rotation.x=-.15;
    items.forEach((e,i)=>{const s=emojiSprite(e,.42);s.position.set(-.9+i*.6,1.32,.2);g.add(s)});const t=textSprite(`${emoji} ${name}`,{h:.36});t.position.set(0,3.1,0);g.add(t);W.circles.push({x,z,r:1.3,fl:0});return g};
  kiosk(-7,T+15,'#ffd6e7','#ff8fa8','Tiệm hoa','💐',['🌹','🌷','🌻','💐']);kiosk(7,T+15,'#e0f7ff','#4cc9f0','Tiệm kem','🍦',['🍦','🍨','🍧','🧁']);
  /* vòng đu quay */
  const fw=new THREE.Group();fw.position.set(18,0,T+12);fw.rotation.y=-Math.PI/2;W.scene.add(fw);[-1,1].forEach(s=>[-.1,1.1].forEach(zz=>{const l=mesh(cyl(.12,.12,7.3,6),'#c0c6cf',s*1.3,3.4,zz,fw);l.rotation.z=s*.365}));
  mesh(rbox(6,.3,2,.06),'#8d99ae',0,.15,.5,fw);const ax=mesh(cyl(.16,.16,1.5,10),'#8d99ae',0,6.8,.5,fw);ax.rotation.x=Math.PI/2;
  const wh=new THREE.Group();wh.userData.dyn=1;wh.position.set(0,6.8,.5);fw.add(wh);const rim=new THREE.Mesh(new THREE.TorusGeometry(4.6,.09,8,48),M('#ff8fa8'));wh.add(rim);for(let i=0;i<12;i++){const a=i/12*Math.PI*2,sp=mesh(cyl(.04,.04,4.6,4),'#ffffff',Math.cos(a)*2.3,Math.sin(a)*2.3,0,wh);sp.rotation.z=a+Math.PI/2}
  W.wheelCabs=[];for(let i=0;i<8;i++){const a=i/8*Math.PI*2,cb=new THREE.Group();cb.position.set(Math.cos(a)*4.6,Math.sin(a)*4.6,.3);wh.add(cb);mesh(rbox(.8,.7,.7,.12),['#e63946','#f0c040','#4cc9f0','#8bd17c'][i%4],0,-.45,0,cb);mesh(rbox(.9,.08,.8,.03),'#ffffff',0,-.05,0,cb);W.wheelCabs.push(cb)}
  W.ferris=wh;W.circles.push({x:18,z:T+12,r:2.4,fl:0});const ft=textSprite('🎡 Vòng đu quay',{h:.45});ft.position.set(18,12.6,T+12);W.scene.add(ft);
  /* trang trí: đèn, ghế, bồn hoa, cây */
  [[-8,T-9],[8,T-9],[-8,T+11],[8,T+11],[-3,T-15],[3,T-15],[-16,T+1],[16,T+1],[-16,T+14],[13,T+17]].forEach(([x,z])=>lamp(x,z));
  [[-4.5,T-6.2,0],[4.5,T-6.2,0],[-4.5,T+6.2,Math.PI],[4.5,T+6.2,Math.PI]].forEach(([x,z,r])=>bench(x,z,r));
  [[-8,T,1.6,4,['#ff8fa8','#f0c040']],[8,T,1.6,4,['#9d5cff','#ff8fa8']],[0,T+19,6,1.2,['#e63946','#fff6ec','#f0c040']]].forEach(([x,z,w,d,c])=>planter(x,z,w,d,c));
  [[-25,T-10],[25,T-12],[-25,T+18],[25,T+18],[-11,T+20],[11,T+21],[-12,T-14],[12,T-14],[-26,T+2],[26,T+3]].forEach(([x,z],i)=>tree(x,z,.9+(i%3)*.15));
  mergeStatic(W.scene.children.slice(n0))}
/* dời điểm tương tác vào trong quán + thêm tiệm hoa, tiệm kem */
(function(){const _b=buildZones;buildZones=function(){_b();const T=T3,mv=(id,x,z,r)=>{const i=W.inter.find(q=>q.id===id);if(i){i.x=x;i.z=z;if(r)i.r=r}};
  mv('market',-18,T-7,2.8);mv('cafe',-18.5,T+8,2.8);mv('cinema',17.5,T-7,2.8);mv('wheel',15,T+12,2.4);
  W.inter.push({id:'flower',x:-7,z:T+13.4,fl:0,r:1.8,label:()=>'Mua hoa tặng người ấy (30 🪙)',icon:'💐',act:buyFlower},{id:'icecream',x:7,z:T+13.4,fl:0,r:1.8,label:()=>'Mua kem (20 🪙)',icon:'🍦',act:buyIce});
  const z=ZONES.find(q=>q.k==='town');if(z)z.r=24}})();
function buyFlower(){openSheet('💐 Tiệm hoa',`<div class="ixg">${[['🌹','Hoa hồng',30],['🌷','Tulip',30],['🌻','Hướng dương',30],['💐','Bó hoa lớn',80]].map(([e,n,p])=>`<button class="btn ghost" data-fl="${e}|${n}|${p}"><b style="font-size:28px">${e}</b>${n} · ${p}🪙</button>`).join('')}</div>`,b=>b.querySelectorAll('[data-fl]').forEach(x=>x.onclick=()=>{const [e,n,p]=x.dataset.fl.split('|');if(!spend(+p))return;closeSheet();
  sendSay3D(`Tặng ${charLabel(partner())} ${n} ${e}`);sendNote(`${e} Mình mua ${n.toLowerCase()} ở tiệm hoa tặng bạn nè!`);emote3D&&emote3D(null,e);sfx('love');onceDay('flower',()=>{addCoins(10);toast('Lãng mạn quá! +10🪙')})}))}
function buyIce(){openSheet('🍦 Tiệm kem',`<div class="ixg">${[['🍦','Kem ốc quế'],['🍨','Kem ly'],['🍧','Kem tuyết'],['🧁','Bánh kem nhỏ']].map(([e,n])=>`<button class="btn ghost" data-ic="${e}|${n}"><b style="font-size:28px">${e}</b>${n} · 20🪙</button>`).join('')}</div>`,b=>b.querySelectorAll('[data-ic]').forEach(x=>x.onclick=()=>{const [e,n]=x.dataset.ic.split('|');if(!spend(20))return;closeSheet();
  const me=LV.me;me.emoAnim='eat';me.emoUntil=W.t+3;bubble3D(me,`${e} Ngon quá!`,2500);sendSay3D(`Mời ${charLabel(partner())} ăn ${n.toLowerCase()} ${e}`);sfx('coin')}))}
/* chuyển động: đu quay, đèn biển rạp, mái tự ẩn khi vào quán, đèn đêm */
let townT=0;W.ticks.push(dt=>{if(!W.ready)return;if(W.ferris){W.ferris.rotation.z+=dt*.12;(W.wheelCabs||[]).forEach(c=>c.rotation.z=-W.ferris.rotation.z)}
  (W.marquee||[]).forEach((b,i)=>b.visible=Math.floor(W.t*4+i)%3!==0);if(W.townScreen)W.townScreen.material.color.setHSL((W.t*.05)%1,.5,.75);
  townT+=dt;if(townT<.2)return;townT=0;const me=LV.me;if(!me)return;let ins=null;SHOPS.forEach(s=>{const inside=me.fl===0&&s.in(me.x,me.z);s.roof.visible=!inside;if(inside)ins=s});W.inShop=ins;
  if(W.lampMat)W.lampMat.color.set(W.isNight?'#ffe08a':'#e8e2d0')});

/* trong quán: camera cao hơn, gần hơn để không bị tường che */
(function(){const _c=camAssist;camAssist=function(dt){_c(dt);const me=LV.me;if(W.inShop&&me&&me.act!=='car'&&performance.now()-(W.lastDrag||0)>2200){const k=Math.min(1,dt*2);W.dist+=(7.5-W.dist)*k;W.pitch+=(.95-W.pitch)*k}}})();
/* ---------- động vật chạy quanh ---------- */
const FAUNA=[
  {z:'garden',x:0,zz:15,r:9,sp:['cat','dog','bunny'],n:3},{z:'town',x:0,zz:T3+2,r:13,sp:['dog','cat','bird'],n:4},{z:'farm',x:24,zz:0,r:9,sp:['chick','duck','bunny'],n:4},
  {z:'pond',x:-22,zz:4,r:3.5,sp:['duck'],n:3,water:1},{z:'forest',x:-26,zz:-24,r:9,sp:['fox','bunny','panda','bird'],n:4},{z:'beach',x:40,zz:30,r:8,sp:['pen','bird'],n:3},{z:'yard',x:-6,zz:10,r:5,sp:['butterfly'],n:3,fly:1},{z:'park',x:0,zz:T3+18,r:6,sp:['butterfly'],n:3,fly:1}];
const FA={list:[],den:null,petT:0};
function faunaDen(){return ls.get('faunaDen',quality()==='low'?'low':'med')}
const FDEN={off:0,low:.5,med:1,high:2,max:3.2};
function birdObj(e){const g=new THREE.Group(),s=emojiSprite(e,.45);s.position.y=.3;g.add(s);g.userData.spr=s;return g}
function faunaBuild(){FA.list.forEach(a=>W.scene.remove(a.o));FA.list=[];const k=FDEN[faunaDen()]||0;if(!k)return;const r=seeded(11);
  FAUNA.forEach(Z=>{const n=Math.round(Z.n*k);for(let i=0;i<n;i++){const sp=Z.sp[i%Z.sp.length];let o;
    if(sp==='bird')o=birdObj('🕊️');else if(sp==='butterfly')o=birdObj(['🦋','🦋','🐝'][i%3]);else o=makeAnimal(sp,{scale:.75+r()*.35});
    const fl=sp==='bird'||sp==='butterfly',p0=faunaPick({Z,fly:fl})||{x:Z.x,z:Z.zz};o.position.set(p0.x,0,p0.z);W.scene.add(o);FA.list.push({o,Z,sp,to:null,wait:r()*3,spd:sp==='bird'?2.2:sp==='butterfly'?1:(sp==='panda'?.6:1.1+r()*.6),fly:sp==='bird'||sp==='butterfly',ph:r()*6})}});FA.den=faunaDen()}
function faunaStep(dt){if(FA.den!==faunaDen())faunaBuild();if(!FA.list.length)return;const me=LV.me,cam=W.camera.position;
  FA.list.forEach(a=>{const o=a.o,d2=(o.position.x-cam.x)**2+(o.position.z-cam.z)**2;o.visible=d2<48*48&&(!me||me.fl===0||!W.inHouse);if(!o.visible)return;
    if(!a.to){a.wait-=dt;if(a.wait<=0)a.to=faunaPick(a)
      /* lại gần người chơi khi đứng gần (thú cưng hoang) */
      if(me&&!a.fly&&!a.Z.water&&Math.random()<.002){const dx=me.x-o.position.x,dz=me.z-o.position.z;if(dx*dx+dz*dz<36)a.to={x:me.x-dx*.15,z:me.z-dz*.15}}
      if(!a.fly)animAnimal(o,W.t,false)}
    else{const dx=a.to.x-o.position.x,dz=a.to.z-o.position.z,d=Math.hypot(dx,dz);if(d<.15){a.to=null;a.wait=1+Math.random()*(a.fly?1:5)}else{const s=Math.min(d,a.spd*dt),nx=o.position.x+dx/d*s,nz=o.position.z+dz/d*s;if(a.fly||a.Z.water){o.position.x=nx;o.position.z=nz}else{const q={x:nx,z:nz};collide(q,0,.25);if(Math.hypot(q.x-nx,q.z-nz)>s*.5){a.stuck=(a.stuck||0)+dt;if(a.stuck>.6){a.stuck=0;a.to=null;a.wait=.3}}o.position.x=q.x;o.position.z=q.z}if(!a.to)return;const ry=Math.atan2(dx,dz);o.rotation.y+=((ry-o.rotation.y+Math.PI*3)%(Math.PI*2)-Math.PI)*Math.min(1,dt*8);if(!a.fly)animAnimal(o,W.t,true)}}
    if(a.fly){o.position.y=(a.sp==='bird'?2.2:1)+Math.sin(W.t*(a.sp==='bird'?2:5)+a.ph)*(a.sp==='bird'?.6:.35);if(a.o.userData.spr)a.o.userData.spr.material.rotation=Math.sin(W.t*12+a.ph)*.15}
    else if(a.Z.water)o.position.y=-.05+Math.sin(W.t*2+a.ph)*.03})}
function faunaPick(a){for(let k=0;k<6;k++){const an=Math.random()*Math.PI*2,rr=Math.random()*a.Z.r,x=a.Z.x+Math.cos(an)*rr,z=a.Z.zz+Math.sin(an)*rr;if(a.fly||a.Z.water)return{x,z};
  if(inHouseXZ(x,z)||(x>POOL.x0-.5&&x<POOL.x1+.5&&z>POOL.z0-.5&&z<POOL.z1+.5))continue;if(W.circles.some(c=>(c.fl||0)===0&&(c.box?x>c.box.x0-.3&&x<c.box.x1+.3&&z>c.box.z0-.3&&z<c.box.z1+.3:Math.hypot(x-c.x,z-c.z)<c.r+.4)))continue;return{x,z}}return null}
W.ticks.push(dt=>{if(W.ready)faunaStep(dt)});
/* vuốt ve động vật gần đó */
W.extraInter=W.extraInter||[];W.extraInter.push(()=>{const me=LV.me;if(!me||me.fl!==0)return[];let best=null,bd=2.2;FA.list.forEach(a=>{if(a.fly||!a.o.visible)return;const d=Math.hypot(a.o.position.x-me.x,a.o.position.z-me.z);if(d<bd){bd=d;best=a}});
  if(!best)return[];const nmA={cat:'mèo',dog:'cún',bunny:'thỏ',duck:'vịt',chick:'gà con',fox:'cáo',panda:'gấu trúc',pen:'chim cánh cụt'}[best.sp]||'bé';
  return [{id:'fauna',x:best.o.position.x,z:best.o.position.z,fl:0,r:2.2,label:()=>`Vuốt ve ${nmA}`,icon:'🐾',act:()=>{best.to=null;best.wait=3;const o=best.o;o.rotation.y=Math.atan2(me.x-o.position.x,me.z-o.position.z);bubble3D(me,'🥰',1500);
    const h=emojiSprite('💗',.4);h.position.set(o.position.x,1,o.position.z);W.scene.add(h);setTimeout(()=>W.scene.remove(h),1200);try{chirp(700,1100,.15,.04)}catch(e){}if(Date.now()-FA.petT>60e3){FA.petT=Date.now();onceDay('fauna_'+best.sp,()=>{addCoins(5);toast(`Bé ${nmA} quý bạn ghê +5🪙`)})}}}]});
/* menu ⋯: chỉnh tần suất động vật */
function openFauna(){const L=[['off','Tắt'],['low','Ít'],['med','Vừa'],['high','Nhiều'],['max','Rất nhiều']];openSheet('🐾 Động vật quanh bản đồ',`<p class="mu sm" style="margin:0">Chó mèo, thỏ, vịt, gà, cáo, gấu trúc, chim, bướm chạy quanh các khu. Nhiều hơn = sinh động hơn nhưng tốn pin hơn.</p>
  <div class="row" style="gap:6px;flex-wrap:wrap">${L.map(([k,n])=>`<button class="btn ${faunaDen()===k?'':'ghost'}" data-fd="${k}">${n}</button>`).join('')}</div><div class="mu sm">Đang có ${FA.list.length} con.</div>`,()=>document.querySelectorAll('.sheet [data-fd]').forEach(b=>b.onclick=()=>{ls.set('faunaDen',b.dataset.fd);faunaBuild();closeSheet();toast(`🐾 Động vật: ${b.textContent} (${FA.list.length} con)`)}))}
(function(){const _h=hud;hud=function(k,e){_h(k,e);if(k!=='more')return;const g=document.querySelector('.sheet .ixg');if(!g)return;const bt=document.createElement('button');bt.className='btn ghost';bt.innerHTML='<b style="font-size:26px">🐾</b>Động vật quanh bản đồ';bt.onclick=()=>{closeSheet();setTimeout(openFauna,60)};g.appendChild(bt)}})();
/* sắc nét hơn: độ phân giải theo màn hình */
(function(){const _a=applyQuality;applyQuality=function(){_a();const q=quality(),r=W.renderer;if(r)r.setPixelRatio(Math.min(devicePixelRatio||1,q==='high'?2.5:q==='med'?2:1.25))}})();
/* trang Cài đặt: chọn tần suất động vật */
addEventListener('DOMContentLoaded',()=>{if(typeof prefsHtml!=='function')return;const _p=prefsHtml,_b=bindPrefs;
  prefsHtml=function(){const d=faunaDen();return _p().replace('<label class="row sm"><input type="checkbox" id="pSnd"',`<div class="field"><label for="pFauna">🐾 Động vật chạy quanh bản đồ</label><select id="pFauna">${[['off','Tắt'],['low','Ít'],['med','Vừa'],['high','Nhiều'],['max','Rất nhiều']].map(([k,n])=>`<option value="${k}" ${d===k?'selected':''}>${n}</option>`).join('')}</select></div>
    <label class="row sm"><input type="checkbox" id="pSnd"`)};
  bindPrefs=function(){_b();const e=$('#pFauna');if(e)e.onchange=()=>{ls.set('faunaDen',e.value);if(W.ready)faunaBuild();toast('🐾 Đã đổi tần suất động vật')}}});
