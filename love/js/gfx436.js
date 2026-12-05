/* ================= 4.36: ✏️ ANIME VIỀN NÉT — đồ hoạ, nhân vật, chuyển động, camera, nút =================
   1. Tô bóng kiểu anime: 2–3 mảng sáng/tối sắc nét, phía khuất sáng ám tím mát, bóng đổ gọn (bớt cảm giác “nhựa”).
   2. Viền nét đen quanh nhân vật, thú cưng, đồ nội thất, cây & vật gần (kỹ thuật vỏ ngược), nét dày đều trên màn hình,
      vật mờ dần/khuất thì viền ẩn theo; không ảnh hưởng chạm/chọn đồ vật.
   3. Nhân vật chi tiết hơn: mắt anime (mống mắt màu theo tóc, 2 đốm sáng, viền mi đậm), tóc mái tách sợi, tóc mai,
      vòng sáng trên tóc, cổ áo, cổ tay áo, thắt lưng, đế giày; viền sáng (rim) ôm quanh người.
   4. Chuyển động mượt: hoà trộn giữa các động tác (đứng ↔ đi ↔ chạy ↔ ngồi ↔ nằm ↔ cõng…), vặn người theo bước chân,
      nhún nhẹ khi tiếp đất.
   5. Camera giữ góc cao như cũ nhưng mượt: điểm nhìn bám mềm (lò xo tắt dần), nhìn trước hướng đi một chút,
      không nảy theo cú nhảy/bậc thang, xoay mượt khi vuốt.
   6. Tự cân theo máy: đo khung hình liên tục — máy yếu/nóng tự bớt viền cảnh vật → đồ đạc → độ phân giải → thú cưng
      để giữ ~60 khung hình; máy dư sức thì tự thêm lại. Chỉnh trong ⚡ Hiệu năng: ✏️ Viền nét anime, ✒️ Độ dày viền, 🎥 Camera mượt.
   7. Nút bấm đẹp & mượt: nền kính trong hơn (bớt che tầm nhìn), nhún khi chạm, cần điều khiển bật về êm. */
const A36={L:-1,cap:4,en:{},hulls:[],mats:new Map(),rim:new Map(),HM:new WeakMap(),wb:null,
  U:{w:{value:.0021},wi:{value:.0016},mx:{value:.03},rim:{value:0}},
  a:0,b:0,c:0,fr:0,fs:0,lt:0,low:0,hi:0,lastDn:-1e9,ups:0,fps:0,walls:null};
const c36=(k,d)=>typeof c47==='function'?c47(k,d):ls.get('c47_'+k,d);
const on36=()=>c36('anime','auto')!=='off';

/* ---------- 1. Tô bóng anime ---------- */
/* màu chuẩn sRGB: trước đây mã màu bị hiểu như màu tuyến tính rồi bị làm sáng thêm → cảnh bạc, “nhựa”. Tắt chế độ anime thì trở lại kiểu cũ (sau khi mở lại) */
(function(){const fix=()=>{try{if(window.THREE&&THREE.ColorManagement&&on36())THREE.ColorManagement.legacyMode=false}catch(e){}};const _l=loadThree;loadThree=function(){return _l.apply(this,arguments).then(r=>{fix();return r})};fix()})();
function toon36(){if(typeof THREE==='undefined'||typeof gradMap!=='function')return;const t=gradMap(),d=on36()?[88,112,228,255]:[95,175,255];
  const im=t.image;if(im&&im.width===d.length&&im.data&&im.data[1]===d[1])return;t.image={data:new Uint8Array(d),width:d.length,height:1};t.needsUpdate=true}
(function(){if(typeof applyQuality!=='function')return;const _a=applyQuality;applyQuality=function(){const r=_a.apply(this,arguments);try{toon36();const R=W.renderer;
  if(R&&on36()&&R.shadowMap.type!==THREE.PCFShadowMap){R.shadowMap.type=THREE.PCFShadowMap;if(W.sun&&W.sun.shadow.map){W.sun.shadow.map.dispose();W.sun.shadow.map=null}}}catch(e){}return r}})();
(function(){if(typeof dayLight!=='function')return;const _d=dayLight;dayLight=function(){const r=_d.apply(this,arguments);try{if(W.hemi&&!(typeof vaultLight==='function'&&vaultLight()))W.hemi.groundColor.set(on36()?'#9a8fbd':'#8c7a62')}catch(e){}return r}})();

/* ---------- 2. Viền nét (vỏ ngược) ---------- */
function onorm36(g){if(g.attributes.onorm)return;const p=g.attributes.position,n=g.attributes.normal,N=p.count,map=new Map(),keys=new Array(N),out=new Float32Array(N*3);
  for(let i=0;i<N;i++){const k=Math.round(p.getX(i)*2e3)+','+Math.round(p.getY(i)*2e3)+','+Math.round(p.getZ(i)*2e3);keys[i]=k;let a=map.get(k);if(!a){a=[0,0,0];map.set(k,a)}
    if(n){a[0]+=n.getX(i);a[1]+=n.getY(i);a[2]+=n.getZ(i)}else{a[0]+=p.getX(i);a[1]+=p.getY(i);a[2]+=p.getZ(i)}}
  for(let i=0;i<N;i++){const a=map.get(keys[i]);let l=Math.hypot(a[0],a[1],a[2]),x=a[0],y=a[1],z=a[2];if(l<1e-4&&n){x=n.getX(i);y=n.getY(i);z=n.getZ(i);l=Math.hypot(x,y,z)||1}l=l||1;out[i*3]=x/l;out[i*3+1]=y/l;out[i*3+2]=z/l}
  g.setAttribute('onorm',new THREE.BufferAttribute(out,3))}
function olCol36(c){if(!c||!c.getHSL)return '#1a1016';const h={};c.getHSL(h);const q=new THREE.Color().setHSL(Math.round(h.h*24)/24,Math.round(Math.min(.6,h.s*.8)*10)/10,.012+Math.round(h.l*4)/4*.02);return '#'+q.getHexString()}
function hullMat36(cat,col){const k=cat+col;let m=A36.mats.get(k);if(m)return m;
  m=new THREE.MeshBasicMaterial({color:col,side:THREE.BackSide});m.userData.cat=cat;m.userData.h36=1;m.visible=!!A36.en[cat];const Wd=cat==='c'||cat==='n'||cat==='p'?A36.U.w:A36.U.wi;
  m.onBeforeCompile=s=>{s.uniforms.uW36=Wd;s.uniforms.uMx36=A36.U.mx;
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 onorm;\nuniform float uW36;\nuniform float uMx36;').replace('#include <project_vertex>',
`#include <project_vertex>
  vec3 on36=onorm;
  #ifdef USE_INSTANCING
  on36=mat3(instanceMatrix)*on36;
  #endif
  vec3 vn36=normalize(normalMatrix*on36);
  mvPosition.xyz+=vn36*clamp(-mvPosition.z*uW36,uW36*2.5,uMx36);
  gl_Position=projectionMatrix*mvPosition;`)};
  m.customProgramCacheKey=()=>'h36';A36.mats.set(k,m);return m}
const MIN36={c:.05,n:.07,p:.06,i:.12,s:.35},V36=[];const v36=i=>V36[i]||(V36[i]=new THREE.Vector3());
function hull36(o,cat){const u=o.userData;if(u.s36||u.h36||u.noOl)return;const mt=o.material,g=o.geometry;
  if(!g||!g.attributes||!g.attributes.position||!mt||Array.isArray(mt)){u.s36=1;return}
  if(mt.transparent&&mt.opacity<.95)return;/* đang mờ: thử lại sau */
  u.s36=1;if(!(mt.isMeshToonMaterial||mt.isMeshStandardMaterial||mt.isMeshLambertMaterial)||mt.side===THREE.BackSide||mt.wireframe)return;
  if(/^(Plane|Circle|Ring|Shape)/.test(g.type||''))return;if(cat==='s'&&A36.walls&&A36.walls.has(o))return;
  if(!g.boundingSphere)g.computeBoundingSphere();const ws=o.getWorldScale(v36(0)),r=g.boundingSphere.radius*Math.max(Math.abs(ws.x),Math.abs(ws.y),Math.abs(ws.z));
  if(r<MIN36[cat]||(cat==='s'&&r>4.5)||(cat==='i'&&r>6))return;
  try{onorm36(g)}catch(e){return}
  if((cat==='c'||cat==='n')&&mt.isMeshToonMaterial)o.material=rim36(mt);
  const hm=hullMat36(cat,olCol36(mt.color));let h;
  if(o.isInstancedMesh){h=new THREE.InstancedMesh(g,hm,o.count);h.instanceMatrix=o.instanceMatrix;h.count=o.count}else h=new THREE.Mesh(g,hm);
  h.castShadow=h.receiveShadow=false;h.raycast=()=>{};h.userData.h36=1;h.userData.cat=cat;h.renderOrder=o.renderOrder;h.frustumCulled=o.frustumCulled;h.clone=()=>new THREE.Object3D();
  if(cat==='s'&&!o.isInstancedMesh){o.updateWorldMatrix(true,false);const e=o.matrixWorld.elements;h.userData.wx=e[12];h.userData.wz=e[14]}
  o.add(h);A36.HM.set(o,h);A36.hulls.push(h)}
/* viền sáng ôm quanh người (rim) */
function rim36(src){if(src.userData&&src.userData.rim36)return src;let m=A36.rim.get(src.uuid);if(m)return m;m=src.clone();m.userData={rim36:1};
  m.onBeforeCompile=s=>{s.uniforms.uRim36=A36.U.rim;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uRim36;').replace('#include <output_fragment>',
`float r36=1.0-clamp(dot(normalize(normal),normalize(vViewPosition)),0.0,1.0);
  outgoingLight+=mix(diffuseColor.rgb,vec3(1.0),.35)*smoothstep(.6,.72,r36)*uRim36*(.45+.55*clamp(normal.y+.35,0.0,1.0));
  #include <output_fragment>`)};m.customProgramCacheKey=()=>'rim36';A36.rim.set(src.uuid,m);return m}
/* quét cây cảnh: nhân vật (c), người lạ (n), thú (p), đồ đạc (i), cảnh vật gần (s) */
function scan36(o,cat){if(!o.visible)return;const u=o.userData;if(u.h36)return;let c=cat;
  if(u.c36)c=u.w==='A'||u.w==='B'?'c':'n';else if(u.a36)c='p';else if(o===W.itemsG)c='i';else if(o===W.entG)c='i';
  if(o.isMesh&&!u.s36&&A36.en[c])hull36(o,c);const ch=o.children;for(let i=0;i<ch.length;i++)scan36(ch[i],c)}
function scanAll36(){if(!W.scene||A36.L<1)return;if(!A36.walls||A36.walls.size!==(W.wallMeshes||[]).length)A36.walls=new Set(W.wallMeshes||[]);
  const sc=W.scene.children;for(let i=0;i<sc.length;i++){const o=sc[i];if(o===W.entG||o===W.itemsG){scan36(o,'i');continue}if(A36.L>=4)scan36(o,'s')}
}
function vis36(){const me=LV.me,mx=me?me.x:0,mz=me?me.z:0,H=A36.hulls;let j=0;
  for(let i=0;i<H.length;i++){const h=H[i],p=h.parent;if(!p)continue;H[j++]=h;const pm=p.material;let v=!!pm&&!Array.isArray(pm)&&!(pm.transparent&&pm.opacity<.95);
    if(v&&h.userData.wx!=null){const dx=h.userData.wx-mx,dz=h.userData.wz-mz;v=dx*dx+dz*dz<900}if(h.visible!==v)h.visible=v}H.length=j}
function prune36(){const H=A36.hulls;A36.hulls=H.filter(h=>{let o=h;while(o.parent)o=o.parent;return o===W.scene})}
function lvApply36(L){if(L===A36.L)return;const up=L>A36.L;A36.L=L;A36.en={c:L>=1,n:L>=3,p:L>=2,i:L>=3,s:L>=4};A36.mats.forEach(m=>{m.visible=!!A36.en[m.userData.cat]});A36.U.rim.value=L>=1?.3:0;if(up)scanAll36()}
function level36(){if(A36.force!=null)return A36.force;const s=c36('anime','auto');if(s==='off')return 0;if(s==='on')return 4;const q=typeof quality==='function'?quality():'med';let L=q==='low'?1:4;
  if(typeof UX!=='undefined'&&UX.batLow)L=Math.min(L,1);return Math.min(L,A36.cap)}
function thick36(){const k=+c36('olw','1')||1;A36.U.w.value=.0021*k;A36.U.wi.value=.0016*k}
/* tự cân theo máy: giữ ~60 khung hình */
function gov36(){if(A36.fs<1400)return;const fps=A36.fr*1000/A36.fs;A36.fr=0;A36.fs=0;A36.fps=fps;if(c36('anime','auto')!=='auto'||(typeof UX!=='undefined'&&UX.batLow))return;
  const cap=+c36('cap',0),tgt=cap?cap*.93:58,lo=cap?cap*.8:49,now=performance.now();
  A36.low=fps<lo?A36.low+1:0;A36.hi=fps>=tgt?A36.hi+1:0;const resA=c36('res','auto')==='auto'&&typeof C47!=='undefined';
  if(A36.low>=2){A36.low=0;A36.lastDn=now;const L=Math.min(A36.L,A36.cap);
    if(L>2)A36.cap=L-1;else if(resA&&C47.dyn>.76){C47.dyn=+(C47.dyn-.1).toFixed(2);applyPR47()}else if(L>1)A36.cap=L-1}
  else if(A36.hi>=6&&now-A36.lastDn>45e3&&A36.ups<4){A36.hi=0;if(resA&&C47.dyn<1){C47.dyn=Math.min(1,+(C47.dyn+.1).toFixed(2));applyPR47()}else if(A36.cap<4){A36.cap++;A36.ups++}}}
W.ticks=W.ticks||[];W.ticks.push(dt=>{if(!W.ready)return;const n=performance.now(),d=n-(A36.lt||n);A36.lt=n;if(d>0&&d<250){A36.fr++;A36.fs+=d}
  A36.a+=dt;if(A36.a>=.5){A36.a=0;try{const am=c36('anime','auto');if(A36.am!=null&&A36.am!==am&&(A36.am==='off')!==(am==='off'))toast(am==='off'?'🎨 Đã tắt viền anime — bảng màu cũ trở lại trọn vẹn sau khi mở lại ứng dụng':'✏️ Đã bật kiểu anime viền nét — màu chuẩn áp dụng trọn vẹn sau khi mở lại ứng dụng');A36.am=am;gov36();thick36();toon36();lvApply36(level36());vis36()}catch(e){if(!A36.err){A36.err=1;console.warn('a36',e)}}}
  A36.b+=dt;if(A36.b>=2){A36.b=0;try{scanAll36()}catch(e){}}A36.c+=dt;if(A36.c>=6){A36.c=0;prune36()}});

/* ---------- 3. Nhân vật chi tiết kiểu anime ---------- */
function wb36(){return A36.wb||(A36.wb=new THREE.MeshBasicMaterial({color:'#ffffff'}))}
function lineM36(){return A36.lm||(A36.lm=new THREE.MeshBasicMaterial({color:'#1a0e16'}))}
function iris36(hc){const c=new THREE.Color(hc),h={};c.getHSL(h);if(h.l<.22||h.s<.12)return '#8a4b35';if(h.l>.85)return '#5f8fd8';return '#'+new THREE.Color().setHSL(h.h,Math.min(.75,h.s+.1),.38).getHexString()}
/* tóc đen tuyền → đen ánh tím than kiểu anime (không thành khối đen khi nhìn từ sau) */
function hair36(hc,H){try{const c=new THREE.Color(hc);if(.2126*c.r+.7152*c.g+.0722*c.b>=.025)return hc;const a='#3a3247',want=c.getHex();H.traverse(x=>{const m=x.material;if(x.isMesh&&m&&m.isMeshToonMaterial&&m.color&&m.color.getHex()===want)x.material=M(a)});return a}catch(e){return hc}}
function det36(root,w,o){const r=root.userData.rig;if(!r||!r.head||!o||c36('chd36',true)===false)return;const F=r.f46||{},H=r.head,B=r.body,full=w==='A'||w==='B';
  if(!F.eyes||!F.eyes.length)return;/* mặt thú (emoji) */
  const hs=o.hs||(w==='A'?'short':'long'),hc0=o.hc||(w==='A'?HAIRC[0]:HAIRC[1]),hc=hair36(hc0,H),shirt=o.st==='army'?'#55663a':o.c,ir=M(iris36(hc)),nm=x=>{x.castShadow=false;x.userData.noOl=1;return x};
  /* mắt: to hơn, mống mắt màu, 2 đốm sáng, viền mi */
  const lash=geo('lash36',()=>new THREE.TorusGeometry(.047,.0105,5,16,Math.PI)),wing=geo('wing36',()=>new THREE.ConeGeometry(.012,.04,5));
  F.eyes.forEach((e,i)=>{if(e.userData.off)return;const s=Math.sign(e.position.x)||1;e.scale.x*=1.08;e.scale.y*=1.1;if(e.userData.s0)e.userData.s0.copy(e.scale);
    const a=nm(mesh(sph(.045,12,10),ir,0,-.016,.03,e));a.scale.set(.74,.6,.45);
    if(full){nm(mesh(sph(.011,6,5),wb36(),-s*.012,-.03,.052,e))}
    const l=nm(mesh(lash,lineM36(),0,.002,.012,e));l.scale.set(1.04,1,1);
    if(full){const wg=nm(mesh(wing,lineM36(),s*.05,.018,.014,e));wg.rotation.z=-s*1.05}
    const hl=F.hl&&F.hl[i];if(hl){hl.material=wb36();hl.scale.setScalar(1.25);hl.userData.noOl=1}});
  if(!full)return;
  /* tóc mái tách sợi, tóc mai, vòng sáng */
  if(hs!=='bald'){const N=hs==='spiky'?0:hs==='short'?6:7,bang=rbox(.5,.1,.14,.05);H.children.forEach(c=>{if(c.isMesh&&c.geometry===bang&&N)c.visible=false});
    for(let i=0;i<N;i++){const t=N>1?i/(N-1)-.5:0,x=t*.5,ln=.15+(i%2?.03:0)-Math.abs(t)*.03,y=.105-Math.abs(t)*.03,z=Math.sqrt(Math.max(.01,.128-x*x-y*y))-.01;
      const st=mesh(cone(.06,ln,5),hc,x,y,z,H);st.rotation.order='YXZ';st.rotation.y=Math.atan2(x,z);st.rotation.x=Math.PI-.42;st.rotation.z=t*.5+(i%2?.08:-.05);st.scale.set(1,1,.45)}
    const side=hs==='short'||hs==='spiky'?[.05,.17,.0]:[.065,.32,-.07];
    [-1,1].forEach(s=>{const m=mesh(cone(side[0],side[1],6),hc,s*.3,side[2],.11,H);m.rotation.x=Math.PI;m.rotation.z=-s*.12;m.scale.set(1,1,.6)});
    const rc=new THREE.Color(hc).lerp(new THREE.Color('#ffffff'),.42),ring=nm(mesh(geo('ring36',()=>new THREE.TorusGeometry(.3,.011,4,22,Math.PI*.78)),M('#'+rc.getHexString()),0,.17,-.015,H));ring.rotation.set(Math.PI/2,0,Math.PI*.11);
    /* tóc dài: thay khối hộp bằng các lọn nhọn xếp lớp (vẫn bay theo gió) */
    const LG=rbox(.6,.6,.2,.1);(F.hair||[]).forEach(pv=>{const box=pv.children.find(c=>c.isMesh&&c.geometry===LG);if(!box)return;box.scale.set(.86,.84,.75);box.position.y+=.03;
      for(let i=0;i<7;i++){const t=i/6-.5,x=t*.56,ln=.5+(i%2?.09:0)+(.5-Math.abs(t))*.1,m=mesh(cone(.095,ln,6),hc,x,-.12-ln/2,-.02-Math.abs(t)*.12,pv);m.rotation.x=Math.PI+.1;m.rotation.z=-t*.35;m.scale.set(1,1,.55)}})}
  /* quần áo: cổ áo, thắt lưng, cổ tay áo, đế giày */
  const dress=o.st==='dress'||o.st==='aodai';
  if(!dress){nm(mesh(tor(.13,.028),dark46(shirt,.78),0,.52,0,B)).rotation.x=Math.PI/2;
    if(o.st!=='hoodie'){mesh(tor(.205,.022),'#3d2b30',0,.12,0,B).rotation.x=Math.PI/2;nm(mesh(rbox(.06,.045,.02,.008),'#f0c040',0,.12,.222,B))}}
  if(o.st!=='dress')r.arms.forEach(a=>{nm(mesh(tor(.064,.014),dark46(shirt,.78),0,-.205,0,a)).rotation.x=Math.PI/2});
  r.legs.forEach(l=>{const s=mesh(cyl(.092,.092,.03,12),'#f3ece4',0,-.395,.03,l);s.scale.set(1,1,1.3)})}
(function(){const _m=makeChar;makeChar=function(w,o){const root=_m.apply(this,arguments);try{det36(root,w,o||outfitOf(w))}catch(e){console.warn('det36',e)}root.userData.c36=1;root.userData.w=w;return root}})();
(function(){if(typeof makeAnimal!=='function')return;const _m=makeAnimal;makeAnimal=function(){const g=_m.apply(this,arguments);if(g&&g.userData)g.userData.a36=1;return g}})();
/* nhân vật chính dựng lại: viền ngay, không đợi lượt quét */
(function(){const q=o=>{try{if(A36.L>=1&&o){o.updateMatrixWorld(true);scan36(o,'c')}}catch(e){}};const _h=charHolder;charHolder=function(){const o=_h.apply(this,arguments);q(o);return o};
  const _r=rebuildChar;rebuildChar=function(outer){const r=_r.apply(this,arguments);q(outer);return r}})();

/* ---------- 4. Hoà trộn động tác & chuyển động phụ ---------- */
const BL36=.24;
function pose36(R,inn,a,w){const J=[R.legs[0].rotation,R.legs[1].rotation,R.arms[0].rotation,R.arms[1].rotation,R.body.rotation,R.head.rotation,inn.rotation];let i=0;
  for(let j=0;j<J.length;j++){const e=J[j];if(w){e.x=a[i++];e.y=a[i++];e.z=a[i++]}else{a[i++]=e.x;a[i++]=e.y;a[i++]=e.z}}
  const p=inn.position;if(w){p.x=a[i++];p.y=a[i++];p.z=a[i++]}else{a[i++]=p.x;a[i++]=p.y;a[i++]=p.z}return a}
function blend36(ch,anim,t){const R=ch.userData.rig,inn=ch.userData.inner;if(!R||!R.legs||!R.arms||!R.body||!R.head||!inn||c36('blend36',true)===false)return;
  const u=ch.userData.b36||(ch.userData.b36={k:'',t0:-9,lt:t,cur:new Float32Array(24),out:null,from:null,land:-9,pa:''});const dt=Math.min(.1,Math.max(0,t-u.lt));u.lt=t;
  /* chuyển động phụ: vặn người theo bước, đầu giữ thăng bằng; tiếp đất nhún */
  if(anim==='walk'||anim==='run'||anim==='carryw'){const f=anim==='run'?14:9,sw=Math.sin(t*f);R.body.rotation.y+=sw*(anim==='run'?.09:.06);R.head.rotation.y-=sw*.035}
  if(u.pa==='jump'&&anim!=='jump'&&anim!=='swim')u.land=t;u.pa=anim;
  const lk=t-u.land;if(lk<.22){const s=Math.sin(Math.PI*lk/.22);R.body.scale.y*=1-.09*s;R.body.scale.x*=1+.05*s;R.body.scale.z*=1+.05*s}
  let key=anim;try{key+='|'+carriedK46(ch)+carrierK46(ch)}catch(e){}
  const cur=pose36(R,inn,u.cur,false);
  if(key!==u.k){const first=!u.k;u.k=key;u.t0=t;u.from=first||!u.out?null:Float32Array.from(u.out)}
  const k=(t-u.t0)/BL36;if(u.from&&k<1&&dt<.09){const e=k*k*(3-2*k);for(let i=0;i<cur.length;i++)cur[i]=u.from[i]+(cur[i]-u.from[i])*e;pose36(R,inn,cur,true)}
  (u.out||(u.out=new Float32Array(24))).set(cur)}
(function(){const _a=animChar;animChar=function(ch){const r=_a.apply(this,arguments);try{blend36(ch,arguments[1],arguments[2])}catch(e){if(!A36.berr){A36.berr=1;console.warn('blend36',e)}}return r}})();

/* ---------- 5. Camera mượt (giữ góc cao) ---------- */
const CS36={on:false,x:0,y:0,z:0,vx:0,vy:0,vz:0,lx:0,lz:0,yaw:0};
function sd36(C,k,vk,to,dt,w){const x=w*dt,e=1/(1+x+.48*x*x+.235*x*x*x),ch=C[k]-to,tmp=(C[vk]+w*ch)*dt;C[vk]=(C[vk]-w*tmp)*e;C[k]=to+(ch+tmp)*e}
function std36(me){if(W.edit||W.pano||W.watchPt||W.cam==='fp'||W.cam==='free')return false;if(typeof C46!=='undefined'&&(C46.fly||C46.cin))return false;if(typeof RD!=='undefined'&&RD.heli)return false;
  if(/^(car|ride|dragon|dragonP|ride48|boat48|boat48P|bus48|bb48)$/.test(me.act||''))return false;if(typeof W48!=='undefined'&&W48.r)return false;return true}
(function(){const _s=stepCamera;stepCamera=function(dt){const me=LV.me;if(!me||!W.camera||String(c36('cam36','1'))==='0'||!std36(me)){CS36.on=false;return _s.apply(this,arguments)}
  const C=CS36;if(!C.on||Math.hypot(me.x-C.x,me.z-C.z)>6||Math.abs((me.y||0)-C.y)>3.5){C.x=me.x;C.y=me.y||0;C.z=me.z;C.vx=C.vy=C.vz=0;C.lx=C.lz=0;C.yaw=W.yaw;C.on=true}
  const vx=me.vx||0,vz=me.vz||0,mv=Math.hypot(vx,vz)>.5,lt=mv?.09:0;C.lx+=(vx*lt-C.lx)*Math.min(1,dt*2.5);C.lz+=(vz*lt-C.lz)*Math.min(1,dt*2.5);
  sd36(C,'x','vx',me.x+C.lx,dt,13);sd36(C,'z','vz',me.z+C.lz,dt,13);sd36(C,'y','vy',me.y||0,dt,W.onGround===false?3:7);
  let dy=W.yaw-C.yaw;while(dy>Math.PI)dy-=Math.PI*2;while(dy<-Math.PI)dy+=Math.PI*2;if(Math.abs(dy)>1.3)C.yaw=W.yaw;else C.yaw+=dy*Math.min(1,dt*15);
  const ox=me.x,oy=me.y,oz=me.z,oyaw=W.yaw,sy=C.yaw;me.x=C.x;me.y=C.y;me.z=C.z;W.yaw=sy;
  try{return _s.apply(this,arguments)}finally{const dyaw=W.yaw-sy;me.x=ox;me.y=oy;me.z=oz;W.yaw=oyaw+dyaw;C.yaw+=dyaw}}})();

/* ---------- 6. Cài đặt trong ⚡ Hiệu năng ---------- */
(function(){if(typeof SEL47==='undefined'||typeof sel47v!=='function')return;
  SEL47.push(['anime','✏️ Viền nét anime',[['auto','Theo máy'],['on','Luôn bật'],['off','Tắt']]],['olw','✒️ Độ dày viền',[['.75','Mảnh'],['1','Vừa'],['1.35','Đậm']]],['cam36','🎥 Camera mượt',[['1','Bật'],['0','Tắt']]]);
  const D={anime:'auto',olw:'1',cam36:'1'},_v=sel47v;sel47v=function(k){return k in D?String(c36(k,D[k])):_v.apply(this,arguments)}})();

/* ---------- 7. Nút bấm: nhún khi chạm (bật :active trên iOS) ---------- */
document.addEventListener('touchstart',()=>{},{passive:true});
document.addEventListener('pointerdown',e=>{const b=e.target&&e.target.closest&&e.target.closest('.w3d .hb');if(!b)return;b.classList.add('pr36');const off=()=>{b.classList.remove('pr36');removeEventListener('pointerup',off,true);removeEventListener('pointercancel',off,true)};addEventListener('pointerup',off,true);addEventListener('pointercancel',off,true);setTimeout(off,900)},true);
