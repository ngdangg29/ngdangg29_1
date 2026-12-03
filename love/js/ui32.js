/* ================= 3.2: Dễ nhìn hơn — đồ hoạ, camera, giao diện, điều khiển =================
   - Đồ hoạ: ánh sáng tương phản hơn (tone mapping), có bóng đổ ở mức đồ hoạ Vừa, viền tường rõ, tường trong nhà hạ thấp kiểu “nhà búp bê”.
   - Camera: trong nhà nhìn chéo từ trên xuống thấy trọn phòng; ngoài trời lùi xa hơn; nút căn lại camera.
   - Giao diện: thẻ người ấy một dòng, nút hành động không bị bóp, cần điều khiển dễ thấy, các khung trên cùng tự xếp không đè nhau. */
/* ---------- đồ hoạ ---------- */
(function(){const _a=applyQuality;applyQuality=function(){const r=W.renderer;if(r){r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=ls.get('expo',1.12)}_a();const q=quality();if(q!=='low'&&r){r.shadowMap.enabled=true;W.sun.castShadow=true;W.sun.shadow.mapSize.set(q==='high'?2048:1024,q==='high'?2048:1024);W.sun.shadow.bias=-.0006;W.sun.shadow.normalBias=.02;if(W.sun.shadow.map){W.sun.shadow.map.dispose();W.sun.shadow.map=null}}}})();
function edgeWalls(){(W.wallMeshes||[]).forEach(m=>{if(m.userData.edged||!m.geometry)return;m.userData.edged=1;try{const e=new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry,35),new THREE.LineBasicMaterial({color:m.userData.ext?'#9c7b64':'#b8a08c',transparent:true,opacity:.55}));e.raycast=()=>{};e.userData.of=m;W.scene.add(e);(W.edges=W.edges||[]).push(e)}catch(err){}})}
function syncEdges(){(W.edges||[]).forEach(e=>{const m=e.userData.of;e.position.copy(m.position);e.rotation.copy(m.rotation);e.scale.copy(m.scale);let v=m.visible,p=m.parent;while(v&&p&&p!==W.scene){v=p.visible;p=p.parent}e.visible=v&&!!m.parent})}
/* tường trong nhà hạ thấp (cùng tầng với mình) để thấy cả căn phòng — tắt được trong menu ⋯ */
function cutOn(){return ls.get('cutWalls',true)}
function updateCutaway(){
  const me=LV.me;if(!me)return;const inH=inHouseXZ(me.x,me.z)||me.fl>=1;W.inHouse=inH;
  W.roof.visible=!inH;const top=inH?me.fl:99;if(!W.upper)W.upper=W.scene.children.filter(o=>o.userData&&o.userData.fl>=1&&!o.userData.of);W.upper.forEach(m=>m.visible=m.userData.fl<=top);
  const camDir={x:Math.sin(W.yaw),z:Math.cos(W.yaw)},low=cutOn()&&!W.edit&&W.cam!=='fp';
  (W.wallMeshes||[]).forEach(m=>{const u=m.userData;let want=1;if(inH&&u.fl===me.fl&&!u.rail){const f=u.n?u.n.x*camDir.x+u.n.z*camDir.z:0;if(u.ext?f>.3:Math.abs(f)>.3)want=.12;else if(low)want=u.ext?.55:.38}
    let v=m.scale.y+(want-m.scale.y)*.3;if(Math.abs(want-v)<.004)v=want;m.scale.y=v;m.position.y=u.fl*F2Y+(u.h||WALLH)*v/2});
  W.itemObjs.forEach(o=>{const it=o.userData.item;o.visible=(it.fl||0)<=top});
  if(W.ptObj&&LV.pt)W.ptObj.visible=(LV.pt.fl||0)<=top&&!!LV.ptPrev;
}
/* ---------- camera ---------- */
CAMS.follow.d=9.5;CAMS.follow.p=.68;CAMS.near.d=5.5;CAMS.near.p=.45;
function camAssist(dt){const me=LV.me;if(!me||W.edit)return;const fp=W.cam==='fp';if(fp)return;const inH=W.inHouse,want=inH?Math.max(CAMS[W.cam].p,cutOn()?.98:.85):CAMS[W.cam].p,wantD=inH?(cutOn()?9.5:7.5):CAMS[W.cam].d;
  if(performance.now()-(W.lastDrag||0)>2200&&W.cam!=='free'){W.pitch+=(want-W.pitch)*Math.min(1,dt*2);W.dist+=(wantD-W.dist)*Math.min(1,dt*2)}
  if(W.cam==='follow'&&me.moving&&!inH&&performance.now()-(W.lastDrag||0)>2500&&(W.target||(W.joy.y<-.6&&Math.abs(W.joy.x)<.35))){const target=me.ry+Math.PI;let d=target-W.yaw;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;if(Math.abs(d)<2.4)W.yaw+=d*Math.min(1,dt*.9)}}
function camReset(){const me=LV.me;if(!me)return;W.yaw=me.ry+Math.PI;W.lastDrag=0;W.cam=W.cam==='fp'?'follow':W.cam;W.dist=CAMS[W.cam].d;W.pitch=CAMS[W.cam].p;toast('🎯 Camera đã căn lại sau lưng')}
/* ---------- bố cục HUD tự xếp ---------- */
function layoutHud(){const w=W.wrap;if(!w)return;const top=w.querySelector('.hud-top');if(!top)return;const wr=w.getBoundingClientRect(),tb=top.getBoundingClientRect();let y=tb.bottom-wr.top+6;
  const n=w.querySelector('#needsHud');if(n&&!n.hidden&&n.offsetParent){n.style.top=y+'px';y+=n.offsetHeight+8}const m=w.querySelector('#mmap');if(m&&!m.hidden){m.style.top=y+'px'}}
/* ---------- gắn vào vòng lặp ---------- */
let ui32T=0;W.ticks=W.ticks||[];W.ticks.push(dt=>{if(!W.ready)return;syncEdges();ui32T+=dt;if(ui32T>.3){ui32T=0;edgeWalls();layoutHud()}});
/* menu ⋯ : căn camera, bật/tắt tường thấp, độ sáng */
(function(){const _h=hud;hud=function(k,e){if(k==='cam'){const n=Date.now();if(n-(W.camTap||0)<450){W.camTap=0;camReset();return}W.camTap=n}_h(k,e);if(k!=='more')return;const g=document.querySelector('.sheet .ixg');if(!g)return;
  [['🎯','Căn lại camera',camReset],['🧱',cutOn()?'Hiện tường cao trong nhà':'Hạ thấp tường trong nhà',()=>{ls.set('cutWalls',!cutOn());toast(cutOn()?'Đã hạ thấp tường — nhìn trọn phòng':'Đã hiện tường cao')}],
   ['☀️','Độ sáng màn hình 3D',()=>openSheet('☀️ Độ sáng 3D',`<input type="range" id="expo" min="0.8" max="1.5" step="0.02" value="${ls.get('expo',1.12)}"><span class="mu sm">Kéo để chỉnh độ sáng/tương phản cảnh 3D.</span>`,()=>{$('#expo').oninput=ev=>{ls.set('expo',+ev.target.value);if(W.renderer)W.renderer.toneMappingExposure=+ev.target.value}})]]
  .forEach(([em,n,fn])=>{const bt=document.createElement('button');bt.className='btn ghost';bt.innerHTML=`<b style="font-size:26px">${em}</b>${n}`;bt.onclick=()=>{closeSheet();setTimeout(fn,60)};g.prepend(bt)})}})();
/* thẻ người ấy gọn một dòng: bỏ tên khu vực dài, giữ biểu tượng */
(function(){const _l=liveStatus3D;liveStatus3D=function(){_l();const el=$('#hudPt');if(!el)return;el.classList.add('one');const b=el.querySelector('#goPt3');if(b)b.textContent='📍 Đến'}})();
/* ánh sáng có hướng rõ hơn → đồ vật có khối, bớt “bạc màu” */
(function(){const _d=dayLight;dayLight=function(){_d();if(!W.sun||vaultLight())return;W.sun.intensity*=1.4;W.hemi.intensity*=.72;if(!W.hemiSet){W.hemiSet=1;W.hemi.color.set('#e6f1ff');W.hemi.groundColor.set('#8c7a62')}}})();
(function(){const _s=stepBeams;stepBeams=function(){_s();(W.beams||[]).forEach(b=>{if(b.visible){b.userData.mats[0].opacity*=.45;b.userData.mats[1].opacity*=.45}})}})();
/* chặn trang bị phóng to/thu nhỏ (iPhone): cử chỉ chụm, chạm đúp; ép viewport tỉ lệ 1 */
(function(){try{let m=document.querySelector('meta[name=viewport]');if(!m){m=document.createElement('meta');m.name='viewport';document.head.appendChild(m)}m.content='width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover'}catch(e){}
  ['gesturestart','gesturechange','gestureend'].forEach(t=>document.addEventListener(t,e=>e.preventDefault(),{passive:false}));
  document.addEventListener('touchmove',e=>{if(e.touches.length>1||(e.scale&&e.scale!==1))e.preventDefault()},{passive:false});
  let lastT=0;document.addEventListener('touchend',e=>{const n=Date.now();if(n-lastT<320&&!e.target.closest('input,textarea,select,[contenteditable]')){e.preventDefault();const b=e.target.closest('button,[data-h]');if(b)b.click()}lastT=n},{passive:false});
  document.addEventListener('dblclick',e=>e.preventDefault(),{passive:false})})();
/* nạp sẵn toàn bộ nhà (cả tầng 2, 3, đồ đạc đang ẩn): biên dịch shader + đẩy texture lên GPU ngay khi vào, tránh giật khi lên tầng */
function warmScene(){const r=W.renderer,sc=W.scene,cam=W.camera;if(!r||!sc||!cam)return;const hid=[],fc=[];
  sc.traverse(o=>{if(!o.visible){hid.push(o);o.visible=true}if(o.frustumCulled){fc.push(o);o.frustumCulled=false}
    const ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];ms.forEach(m=>{['map','alphaMap','emissiveMap','normalMap','gradientMap'].forEach(k=>{const t=m[k];if(t&&t.image&&r.initTexture)try{r.initTexture(t)}catch(e){}})})});
  const rt=new THREE.WebGLRenderTarget(64,64);try{r.compile(sc,cam);r.setRenderTarget(rt);r.render(sc,cam)}catch(e){}r.setRenderTarget(null);rt.dispose();
  hid.forEach(o=>o.visible=false);fc.forEach(o=>o.frustumCulled=true);W.warmN=hid.length}
let warmed=0;W.ticks.push(()=>{if(!W.ready||!W.renderer||!LV.me)return;if(!warmed){warmed=W.t;return}if(warmed>0&&W.t-warmed>.4){warmed=-1;setTimeout(warmScene,30)}});
/* dựng sẵn nhà 3D ngầm khi đang ở tab khác → bấm Biệt thự là vào ngay, mọi tầng đã nạp */
let preBuilt=false;
function preBuildWorld(){if(preBuilt||W.ready||W.loading||!S.state||!S.me||S.tab==='house')return;if(navigator.connection&&navigator.connection.saveData)return;preBuilt=true;
  try{if(!W.wrap){W.wrap=document.createElement('div');W.wrap.className='w3d';W.wrap.innerHTML=hudHtml();bindHud(W.wrap)}
    const ld=W.wrap.querySelector('.w3d-load');initWorld().then(()=>{if(ld)ld.hidden=true;W.preTut=!ls.get('tut3d',false);setTimeout(()=>{try{warmScene()}catch(e){}},300)}).catch(()=>{W.loading=false})}catch(e){}}
(window.requestIdleCallback||(f=>setTimeout(f,3000)))(()=>setTimeout(function t(){if(!W.ready&&!preBuilt){if(S.state&&S.me&&S.tab!=='house')preBuildWorld();else setTimeout(t,2000)}},2500));
(function(){const _v=viewHouse;viewHouse=function(m){const pre=W.ready&&W.preTut;W.preTut=false;_v(m);if(pre&&!ls.get('tut3d',false))setTimeout(openTut3D,600)}})();
