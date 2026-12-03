/* ================= THƯ VIỆN 3D: vật liệu hoạt hình, khối bo tròn, nhân vật chibi, thú cưng ================= */
const THREE_URL='https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js';
let THREE_P=null;
function loadThree(){if(window.THREE)return Promise.resolve();if(!THREE_P)THREE_P=loadScript(THREE_URL).catch(e=>{THREE_P=null;throw new Error('Không tải được bộ đồ họa 3D — kiểm tra mạng rồi thử lại')});return THREE_P}

const G3={grad:null,mats:new Map(),geos:new Map(),sprites:new Map()};
function gradMap(){if(!G3.grad){const t=new THREE.DataTexture(new Uint8Array([95,175,255]),3,1,THREE.RedFormat);t.minFilter=t.magFilter=THREE.NearestFilter;t.needsUpdate=true;G3.grad=t}return G3.grad}
function M(color,opt){const k=color+JSON.stringify(opt||{});let m=G3.mats.get(k);if(!m){m=new THREE.MeshToonMaterial(Object.assign({color,gradientMap:gradMap()},opt||{}));G3.mats.set(k,m)}return m}
function geo(k,fn){let g=G3.geos.get(k);if(!g){g=fn();G3.geos.set(k,g)}return g}
/* hộp bo tròn: đẩy đỉnh của hộp chia lưới ra mặt cầu bán kính r */
function rbox(w,h,d,r=.08,s=3){return geo(`rb${w},${h},${d},${r},${s}`,()=>{const g=new THREE.BoxGeometry(w,h,d,s,s,s),p=g.attributes.position,v=new THREE.Vector3(),hw=w/2-r,hh=h/2-r,hd=d/2-r,inn=new THREE.Vector3();
  r=Math.min(r,w/2,h/2,d/2);for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);inn.set(clamp(v.x,-hw,hw),clamp(v.y,-hh,hh),clamp(v.z,-hd,hd));const dir=v.clone().sub(inn);if(dir.lengthSq()>1e-9){dir.normalize().multiplyScalar(r);v.copy(inn).add(dir)}p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g})}
const sph=(r,ws=14,hs=10)=>geo(`s${r},${ws},${hs}`,()=>new THREE.SphereGeometry(r,ws,hs));
const cyl=(rt,rb,h,s=14)=>geo(`c${rt},${rb},${h},${s}`,()=>new THREE.CylinderGeometry(rt,rb,h,s));
const cap=(r,l)=>geo(`k${r},${l}`,()=>new THREE.CapsuleGeometry(r,l,4,10));
const cone=(r,h,s=14)=>geo(`o${r},${h},${s}`,()=>new THREE.ConeGeometry(r,h,s));
const tor=(r,t)=>geo(`t${r},${t}`,()=>new THREE.TorusGeometry(r,t,8,18));
function mesh(g,m,x=0,y=0,z=0,parent){const o=new THREE.Mesh(g,typeof m==='string'||typeof m==='number'?M(m):m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;if(parent)parent.add(o);return o}
function emojiTex(e,size=128){let t=G3.sprites.get('t'+e+size);if(!t){const c=document.createElement('canvas');c.width=c.height=size;const x=c.getContext('2d');x.font=`${size*.8}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(e,size/2,size*.56);t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;G3.sprites.set('t'+e+size,t)}return t}
function emojiSprite(e,s=.5){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:emojiTex(e),transparent:true,depthWrite:false}));sp.scale.set(s,s,s);return sp}
function textSprite(txt,{bg='rgba(43,26,48,.78)',fg='#fff',size=30,h=.22}={}){
  const c=document.createElement('canvas'),x=c.getContext('2d');x.font=`600 ${size}px "Be Vietnam Pro",sans-serif`;const w=Math.min(600,Math.ceil(x.measureText(txt).width)+size*1.2);c.width=w;c.height=size*1.7;
  x.font=`600 ${size}px "Be Vietnam Pro",sans-serif`;x.fillStyle=bg;const r=c.height/2;x.beginPath();x.moveTo(r,0);x.arcTo(w,0,w,c.height,r);x.arcTo(w,c.height,0,c.height,r);x.arcTo(0,c.height,0,0,r);x.arcTo(0,0,w,0,r);x.fill();
  x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.fillText(txt,w/2,c.height/2+1);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthTest:false}));sp.scale.set(h*w/c.height,h,1);sp.renderOrder=10;return sp}
function disposeSprite(sp){if(sp&&sp.material){sp.material.map&&sp.material.map.dispose();sp.material.dispose()}}
function shadowDisc(r=.35){const m=new THREE.Mesh(geo('sd'+r,()=>new THREE.CircleGeometry(r,20)),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.18,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.02;return m}

/* ---------- Nhân vật chibi ---------- */
const SKINS=['#ffe0c7','#f9d2b0','#eebb93','#d99f74','#b77b54','#8a5638'];
const HAIRC=['#2b1b17','#4a2f23','#7a4b2a','#b07a3c','#e6c27a','#c0392b','#f19cbb','#6b8cff','#ffffff'];
const HAIRS=[{k:'short',n:'Tóc ngắn'},{k:'long',n:'Tóc dài'},{k:'bob',n:'Tóc bob'},{k:'bun',n:'Búi tó'},{k:'twin',n:'Buộc 2 bên'},{k:'spiky',n:'Tóc dựng'},{k:'pony',n:'Đuôi ngựa'},{k:'bald',n:'Mũ len/trọc'}];
const ANIMAL_FACE={'🐻':'bear','🐰':'bunny','🐱':'cat','🐶':'dog','🦊':'fox','🐼':'panda','🐹':'hamster','🐧':'penguin'};
function makeChar(w,o){
  o=o||outfitOf(w);const root=new THREE.Group(),rig={};root.userData.w=w;
  const skin=o.sk||(w==='A'?SKINS[1]:SKINS[0]),hairC=o.hc||(w==='A'?HAIRC[0]:HAIRC[1]),hs=o.hs||(w==='A'?'short':'long');
  const shirt=o.st==='army'?'#55663a':o.c,pants=o.p,shoes=o.sh;
  root.add(shadowDisc(.34));
  // chân
  rig.legs=[-1,1].map(s=>{const hip=new THREE.Group();hip.position.set(s*.1,.4,0);root.add(hip);mesh(cap(.085,.2),pants,0,-.17,0,hip);mesh(sph(.1),shoes,0,-.34,.03,hip).scale.set(1,.7,1.3);return hip});
  // thân theo kiểu áo
  const body=new THREE.Group();body.position.y=.44;root.add(body);rig.body=body;
  if(o.st==='dress'){mesh(cone(.34,.46,18),shirt,0,.1,0,body);mesh(cap(.18,.12),shirt,0,.36,0,body)}
  else if(o.st==='aodai'){mesh(cyl(.17,.27,.62,16),shirt,0,.2,0,body);mesh(cap(.18,.1),shirt,0,.38,0,body);mesh(rbox(.04,.1,.02,.01),'#f0c040',0,.48,.17,body)}
  else{mesh(cap(.21,.2),shirt,0,.26,0,body);
    if(o.st==='hoodie'){mesh(tor(.16,.06),shirt,0,.5,-.1,body).rotation.x=1.2;mesh(rbox(.22,.08,.02,.02),'#3a3a44',0,.14,.2,body)}
    if(o.st==='shirt')mesh(rbox(.05,.32,.02,.01),'#ffffff',0,.28,.205,body);
    if(o.st==='suit'){mesh(rbox(.14,.3,.02,.02),'#ffffff',0,.3,.2,body);mesh(rbox(.05,.2,.02,.01),'#c0392b',0,.3,.215,body)}
    if(o.st==='army'){const st=emojiSprite('⭐',.09);st.position.set(-.09,.36,.22);body.add(st);mesh(rbox(.1,.07,.02,.01),'#44542c',.09,.3,.21,body)}}
  // tay
  rig.arms=[-1,1].map(s=>{const sh=new THREE.Group();sh.position.set(s*.25,.76,0);root.add(sh);mesh(cap(.065,.16),o.st==='dress'?skin:shirt,0,-.13,0,sh);const hand=mesh(sph(.07),skin,0,-.27,0,sh);sh.userData.hand=hand;return sh});
  // đầu
  const head=new THREE.Group();head.position.y=1.14;root.add(head);rig.head=head;
  const af=ANIMAL_FACE[o.face];
  if(af){const sp=emojiSprite(o.face,.78);sp.position.y=.02;head.add(sp)}
  else{
    mesh(sph(.33,20,16),skin,0,0,0,head);
    [-1,1].forEach(s=>{mesh(sph(.045,10,8),'#2b1a30',s*.11,-.01,.3,head).scale.set(1,1.25,.6);mesh(sph(.014,6,6),'#ffffff',s*.11+.015,.02,.33,head);
      const bl=mesh(geo('bl',()=>new THREE.CircleGeometry(.045,14)),new THREE.MeshBasicMaterial({color:0xff8fa8,transparent:true,opacity:.55}),s*.19,-.09,.285,head);bl.rotation.y=s*.45});
    mesh(tor(.035,.01),'#7a3b3b',0,-.1,.31,head).rotation.z=Math.PI;
    // tóc
    if(hs!=='bald'){const capH=mesh(geo('hc',()=>new THREE.SphereGeometry(.35,20,14,0,Math.PI*2,0,Math.PI*.55)),hairC,0,.02,-.015,head);capH.rotation.x=-.25;
      mesh(rbox(.5,.1,.14,.05),hairC,0,.2,.22,head).rotation.x=-.5;
      if(hs==='long'){mesh(rbox(.6,.6,.2,.1),hairC,0,-.25,-.18,head)}
      if(hs==='bob'){mesh(rbox(.72,.36,.5,.17),hairC,0,-.05,-.05,head)}
      if(hs==='bun')mesh(sph(.14),hairC,0,.36,-.08,head);
      if(hs==='twin')[-1,1].forEach(s=>mesh(sph(.12),hairC,s*.36,-.08,-.05,head).scale.set(1,1.5,1));
      if(hs==='pony'){mesh(sph(.08),hairC,0,.12,-.34,head);mesh(cap(.08,.25),hairC,0,-.12,-.4,head)}
      if(hs==='spiky')for(let i=0;i<6;i++){const c=mesh(cone(.07,.18,8),hairC,Math.cos(i)*.18,.3,Math.sin(i)*.12-.05,head);c.rotation.z=Math.cos(i)*.6}}
    else mesh(geo('beanie',()=>new THREE.SphereGeometry(.355,18,12,0,Math.PI*2,0,Math.PI*.45)),'#c0392b',0,.04,0,head);
  }
  const hatE=hatEmoji(o);if(hatE){const sp=emojiSprite(hatE,.42);sp.position.y=.42;head.add(sp)}
  if(o.gl){const sp=emojiSprite(o.gl,.34);sp.position.set(0,.02,.36);head.add(sp)}
  if(o.hd){const sp=emojiSprite(o.hd,.3);sp.position.set(0,-.3,.08);rig.arms[1].add(sp)}
  rig.base=0;root.userData.rig=rig;return root;
}
/* hoạt ảnh thủ tục: idle/walk/run/jump/sit/sleep/wave/dance/hug/kiss/swim/fish/cook/play */
function animChar(ch,anim,t,speed=1){
  const r=ch.userData.rig;if(!r)return;const sw=Math.sin(t*(anim==='run'?14:9));let by=0,lr=0,lx=0,ar=[0,0],az=[0,0],bodyRx=0,rootRx=0,headRz=0;
  if(anim==='walk'||anim==='run'){lr=sw*(anim==='run'?.9:.6);ar=[-sw*.8,sw*.8];by=Math.abs(Math.cos(t*(anim==='run'?14:9)))*.05}
  else if(anim==='sit'){lx=-1.5;by=0;ar=[-.35,-.35]}
  else if(anim==='bike'){const pd=Math.sin(t*10);r.legs[0].rotation.x=-1.2+pd*.5;r.legs[1].rotation.x=-1.2-pd*.5;ar=[-1.2,-1.2];by=.32;bodyRx=.25}
  else if(anim==='lift'){const u=Math.abs(Math.sin(t*3));az=[2.6*u+.2,-2.6*u-.2];by=-.02*u}
  else if(anim==='carry'){ar=[-1.5,-1.5];az=[-.2,.2]}
  else if(anim==='slow'){by=Math.abs(Math.sin(t*2))*.03;ar=[-1.1,-1.3];az=[-.5,.4];headRz=Math.sin(t*2)*.1}
  else if(anim==='sad'){ar=[.1,.1];bodyRx=.25;headRz=0}
  else if(anim==='happy'){by=Math.abs(Math.sin(t*5))*.06;ar=[Math.sin(t*5)*.4,-Math.sin(t*5)*.4]}
  else if(anim==='clean'){ar=[-1+Math.sin(t*9)*.5,-.3];az=[Math.sin(t*9)*.6,0];bodyRx=.2}
  else if(anim==='sleep'){rootRx=-Math.PI/2;by=0;ar=[.2,.2];headRz=Math.sin(t*1.5)*.05}
  else if(anim==='wave'){az=[0,-2.6+Math.sin(t*12)*.35];by=Math.abs(Math.sin(t*3))*.02}
  else if(anim==='dance'){by=Math.abs(Math.sin(t*6))*.12;ar=[Math.sin(t*6)*1.5,-Math.sin(t*6)*1.5];az=[.6,-.6];headRz=Math.sin(t*6)*.2}
  else if(anim==='hug'){ar=[-1.4,-1.4];az=[-.35,.35]}
  else if(anim==='kiss'){bodyRx=.2;ar=[-.6,-.6];headRz=.15}
  else if(anim==='jump'){ar=[-2.6,-2.6];lr=.3}
  else if(anim==='swim'){by=-.55+Math.sin(t*3)*.03;ar=[Math.sin(t*6)*2,-Math.sin(t*6)*2]}
  else if(anim==='fish'){ar=[-1.1,-1.1];by=0}
  else if(anim==='cook'||anim==='play'){ar=[-1.1+Math.sin(t*10)*.2,-1.1-Math.sin(t*10)*.2]}
  else{by=Math.sin(t*2)*.012;ar=[Math.sin(t*1.5)*.05,-Math.sin(t*1.5)*.05]}
  if(anim!=='bike'){r.legs[0].rotation.x=lx||lr;r.legs[1].rotation.x=lx||-lr}
  r.arms[0].rotation.x=ar[0];r.arms[1].rotation.x=ar[1];r.arms[0].rotation.z=az[0];r.arms[1].rotation.z=az[1];
  r.body.rotation.x=bodyRx;r.head.rotation.z=headRz;
  ch.userData.inner&&(ch.userData.inner.position.y=by,ch.userData.inner.rotation.x=rootRx);
}
/* bọc để có lớp "inner" xoay khi nằm, "outer" để di chuyển & xoay hướng */
function charHolder(w){const outer=new THREE.Group(),inner=makeChar(w);outer.add(inner);outer.userData.inner=inner;inner.userData.rig&&(outer.userData.rig=inner.userData.rig);return outer}
function rebuildChar(outer,w){const old=outer.userData.inner;if(old){outer.remove(old);old.traverse(o=>{if(o.isSprite)o.material.dispose()})}const n=makeChar(w);outer.add(n);outer.userData.inner=n;outer.userData.rig=n.userData.rig}

/* ---------- Động vật chibi ---------- */
const ANIMALS={
  cat:{b:'#f4a259',h:'#f4a259',ear:'tri',tail:'long',legs:4},dog:{b:'#c98d5a',h:'#c98d5a',ear:'flop',tail:'short',legs:4},
  bunny:{b:'#fbfbfb',h:'#fbfbfb',ear:'long',tail:'puff',legs:4,inner:'#ffc0cb'},ham:{b:'#f2c18d',h:'#f2c18d',ear:'round',tail:'none',legs:4,belly:'#fff4e0'},
  fox:{b:'#f07f2d',h:'#f07f2d',ear:'tri',tail:'bushy',legs:4,belly:'#ffffff'},panda:{b:'#ffffff',h:'#ffffff',ear:'round',earC:'#222',legC:'#222',tail:'none',legs:4,patch:'#222'},
  pen:{b:'#2b2d42',h:'#2b2d42',ear:'none',tail:'none',legs:2,belly:'#ffffff',beak:'#f4a259'},duck:{b:'#fff3b0',h:'#fff3b0',ear:'none',tail:'none',legs:2,beak:'#f4a259'},
  uni:{b:'#ffffff',h:'#ffffff',ear:'tri',tail:'bushy',legs:4,horn:'#f0c040',mane:'#ff8fa8'},cow:{b:'#ffffff',h:'#ffffff',ear:'flop',tail:'long',legs:4,spots:'#2b2b2b',horn:'#e8d8b0',scale:1.8},
  chick:{b:'#ffffff',h:'#ffffff',ear:'none',tail:'none',legs:2,beak:'#f4a259',comb:'#e63946',scale:.8},
};
function makeAnimal(sp,{scale=1,acc=''}={}){
  const P=ANIMALS[sp]||ANIMALS.cat,g=new THREE.Group(),inner=new THREE.Group();g.add(inner);g.userData.inner=inner;const s=(P.scale||1)*scale;inner.scale.setScalar(s*.55);
  g.add(shadowDisc(.28*s));
  const body=mesh(sph(.35,16,12),P.b,0,.45,0,inner);body.scale.set(.9,.8,1.2);
  if(P.belly)mesh(sph(.28,14,10),P.belly,0,.42,.15,inner).scale.set(.8,.75,.9);
  if(P.spots)[[.2,.55,.1],[-.18,.5,-.2],[.05,.62,-.25]].forEach(p=>mesh(sph(.12,10,8),P.spots,p[0],p[1],p[2],inner).scale.set(1,.5,1));
  const head=new THREE.Group();head.position.set(0,.8,.32);inner.add(head);g.userData.head=head;
  mesh(sph(.3,16,12),P.h,0,0,0,head);
  [-1,1].forEach(x=>{mesh(sph(.045,8,6),'#1d1d1d',x*.11,.03,.26,head);
    if(P.patch)mesh(sph(.08,10,8),P.patch,x*.11,.03,.22,head).scale.set(1,1.2,.5);
    const ec=P.earC||P.h;
    if(P.ear==='tri')mesh(cone(.1,.18,4),ec,x*.17,.27,0,head).rotation.z=-x*.3;
    if(P.ear==='long'){const e=mesh(cap(.06,.3),ec,x*.1,.38,-.02,head);e.rotation.z=-x*.15;if(P.inner)mesh(cap(.03,.25),P.inner,x*.1,.38,.03,head).rotation.z=-x*.15}
    if(P.ear==='round')mesh(sph(.08,10,8),ec,x*.2,.24,0,head);
    if(P.ear==='flop'){const e=mesh(cap(.06,.14),ec,x*.28,.05,0,head);e.rotation.z=x*.5}});
  if(P.beak)mesh(cone(.07,.14,8),P.beak,0,-.04,.32,head).rotation.x=Math.PI/2;else mesh(sph(.05,8,6),'#ff8fa8',0,-.06,.29,head);
  if(P.horn)mesh(cone(.05,.2,8),P.horn,0,.32,.1,head);
  if(P.mane)mesh(rbox(.1,.3,.3,.05),P.mane,0,.2,-.15,head);
  if(P.comb)mesh(rbox(.05,.12,.16,.03),P.comb,0,.3,0,head);
  const legs=[];const lc=P.legC||P.b;
  const lp=P.legs===4?[[.17,.25],[-.17,.25],[.17,-.25],[-.17,-.25]]:[[.12,0],[-.12,0]];
  lp.forEach(([x,z])=>{const l=mesh(cyl(.06,.06,.25,8),P.legs===2?'#f4a259':lc,x,.14,z,inner);legs.push(l)});g.userData.legs=legs;
  if(P.tail==='long')mesh(cap(.04,.35),P.b,0,.55,-.45,inner).rotation.x=-.9;
  if(P.tail==='short')mesh(cap(.05,.12),P.b,0,.55,-.42,inner).rotation.x=-.6;
  if(P.tail==='puff')mesh(sph(.1,10,8),'#ffffff',0,.45,-.42,inner);
  if(P.tail==='bushy')mesh(cap(.11,.3),P.mane||P.b,0,.55,-.5,inner).rotation.x=-1;
  if(acc){const a=emojiSprite(acc,.35);a.position.set(0,1.25,.3);inner.add(a)}
  return g;
}
function animAnimal(a,t,moving){const l=a.userData.legs||[];l.forEach((x,i)=>x.rotation.x=moving?Math.sin(t*12+(i%2)*Math.PI)*.6:0);const h=a.userData.head;if(h)h.rotation.y=moving?0:Math.sin(t*.8)*.3;a.userData.inner.position.y=moving?Math.abs(Math.sin(t*12))*.04:0}
/* tải sẵn bộ đồ họa 3D lúc máy rảnh → bấm vào Biệt thự là vào ngay, không phải chờ */
addEventListener('load',()=>setTimeout(()=>(window.requestIdleCallback||(f=>setTimeout(f,1)))(()=>loadThree().catch(()=>{})),1200));
