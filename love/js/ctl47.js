/* ================= 4.7 — TỐI ƯU ĐỒ HOẠ, MỞ NHANH, ĐIỀU KHIỂN, CHỈ ĐƯỜNG ================= */
const C47={dyn:1,prBase:0,fr:[],acc:0,lt:0,fps:0,capT:0,rc:[],rcT:0,rcN:-1,vIn:null,vH:null,eL:null,eH:0,eCap:0,guide:null,mp:null,mpSeen:'',
  jh:false,jT:0,jBoost:false,jDown:0,ar:{t:0,a:0,on:false},mg:null,mgT:0,y0:null,p0:null,kRec:null,scr:new Map(),tabScr:{},lastTab:null,
  thumbs:new Map(),tq:[],tBusy:false,hidT:0,walked:0,lx:null,lz:null,bumpT:0,bumpN:0,coinT:0,vet:!!(typeof ls!=='undefined'&&ls.get('tut3d',false)),slideK:1,py:null};
function c47(k,d=true){return ls.get('c47_'+k,d)}
const ptHere47=()=>!!(LV.pt&&LV.ptPrev&&ptOn(LV.ptPrev));
const wrapA47=a=>{while(a>Math.PI)a-=Math.PI*2;while(a<-Math.PI)a+=Math.PI*2;return a};

/* ---------- 1. Nhận dạng máy lần đầu & ghi nhớ mức đồ hoạ tối ưu ---------- */
function gpuName47(){try{const gl=W.renderer.getContext(),e=gl.getExtension('WEBGL_debug_renderer_info');return String(e?gl.getParameter(e.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER)||'')}catch(e){return ''}}
function detect47(){const g=gpuName47(),c=navigator.hardwareConcurrency||4,m=navigator.deviceMemory||4;let s=0;
  if(c>=8)s++;if(c<=4)s--;if(m>=8)s++;if(m<=3)s--;
  if(/Apple (M\d|GPU)|RTX|GTX|Radeon|Arc|Adreno \(TM\) (6[4-9]\d|7\d\d|8\d\d)|Mali-G(7[1-9]|[1-9]\d\d)|Immortalis|Xclipse/i.test(g))s++;
  if(/SwiftShader|llvmpipe|Software|Mali-[4T]|Adreno \(TM\) [2-5]\d\d|PowerVR|HD Graphics [2-5]\d\d/i.test(g))s-=2;
  return {q:s>=2?'high':s<=-1?'low':'med',g,c,m,s}}
const QN47={low:'Thấp',med:'Vừa',high:'Cao'};
(function(){if(typeof applyQuality!=='function')return;const _a=applyQuality;applyQuality=function(){
  if(!C47.qInit&&W.renderer){C47.qInit=1;if((W.q||ls.get('gfx','auto'))==='auto'&&!W.autoQ){const s=ls.get('gfxAutoQ',null);if(s)W.autoQ=s;else{const d=detect47();W.autoQ=d.q;ls.set('gfxAutoQ',d.q);ls.set('gfx47det',{q:d.q,g:d.g.slice(0,70),c:d.c,m:d.m,t:Date.now()});C47.detMsg=`🔎 Đã nhận dạng máy: tự chọn đồ hoạ ${QN47[d.q]} cho mượt nhất`}}}
  const r=_a.apply(this,arguments);
  try{if(W.autoQ&&ls.get('gfx','auto')==='auto')ls.set('gfxAutoQ',W.autoQ);const R=W.renderer;C47.prBase=R.getPixelRatio();
    const sh=c47('shadow','auto');if(sh!=='auto'){const on=sh==='on';if(R.shadowMap.enabled!==on||W.sun.castShadow!==on){R.shadowMap.enabled=on;W.sun.castShadow=on;W.scene.traverse(o=>{if(o.material)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.needsUpdate=true)})}}
    blobSh47();applyPR47(true)}catch(e){}
  return r}})();
function redetect47(){const d=detect47();ls.set('gfxAutoQ',d.q);ls.set('gfx47det',{q:d.q,g:d.g.slice(0,70),c:d.c,m:d.m,t:Date.now()});ls.set('gfx','auto');W.q='auto';W.autoQ=d.q;W.upTried=false;if(W.renderer)applyQuality();toast(`🔎 Máy: ${d.c} nhân · ${d.m} GB · ${d.g.slice(0,40)||'GPU ?'} → đồ hoạ ${QN47[d.q]}`)}

/* ---------- 2. Độ phân giải động, giới hạn FPS, đo FPS ---------- */
function resScale47(){const v=c47('res','auto');return v==='auto'?C47.dyn:+v||1}
function applyPR47(quiet){const R=W.renderer;if(!R||!C47.prBase)return;const want=Math.max(.5,C47.prBase*resScale47());if(Math.abs(R.getPixelRatio()-want)>.01){R.setPixelRatio(want);if(typeof resizeW==='function')resizeW()}}
(function(){if(typeof loop3!=='function')return;const _l=loop3;loop3=function(){const cap=+c47('cap',0);
  if(cap&&W.ready){const now=performance.now();if(now-C47.capT<1000/cap-2.5){requestAnimationFrame(loop3);return}C47.capT=now}
  return _l()}})();
function fpsTick47(){const now=performance.now(),d=now-(C47.lt||now);C47.lt=now;if(d<=0||d>250)return;C47.fr.push(d);C47.acc+=d;if(C47.acc<1500)return;
  const avg=C47.fr.reduce((a,b)=>a+b,0)/C47.fr.length;C47.fps=1000/avg;C47.fr=[];C47.acc=0;const cap=+c47('cap',0),lo=cap?cap*.8:27,hi=cap?cap*.93:52;
  if(c47('res','auto')==='auto'){let s=C47.dyn;if(C47.fps<lo&&s>.6)s=+(s-.1).toFixed(2);else if(C47.fps>hi&&s<1)s=+Math.min(1,s+.05).toFixed(2);if(s!==C47.dyn){C47.dyn=s;applyPR47()}}
  if(W.autoQ==='low'&&ls.get('gfx','auto')==='auto'&&C47.fps>hi&&C47.dyn>=1&&!C47.upLow){C47.upLow=1;W.autoQ='med';applyQuality()}
}

/* ---------- 3. Tầm nhìn & sương mù xa ---------- */
const VD47={near:.7,med:1,far:1.45};
function vd47(){const k=VD47[c47('vd','med')]||1;if(typeof GX!=='undefined')GX.fogBase=[45*k,120*k];if(W.camera){const f=Math.max(300,120*k+80);if(W.camera.far!==f){W.camera.far=f;W.camera.updateProjectionMatrix()}}
  try{if(W.ready&&!(typeof inVault==='function'&&inVault())&&!W.pano){W.scene.fog.near=45*k;W.scene.fog.far=120*k;dayLight()}}catch(e){}}

/* ---------- 4. Chỉ vẽ khu đang thấy: ẩn vùng xa ngoài sương mù & bên trong Mật thất khi đứng ngoài ---------- */
function rcBuild47(){const skip=new Set([W.meObj,W.ptObj,W.entG,W.itemsG,C47.eL,C47.gPts,C47.gBeam].filter(Boolean));const fa=new Set(typeof FA!=='undefined'&&FA.list?FA.list.map(a=>a.o):[]);
  C47.rc.forEach(r=>rcShow47(r,true));C47.rc=[];const b=new THREE.Box3(),v=new THREE.Vector3();
  W.scene.children.forEach(o=>{if(skip.has(o)||fa.has(o)||o===W.vaultG||o.userData.dyn||o.userData.inner||o.userData.legs||o.isLight||o.isPoints||o.isSprite||o.isLine||o.frustumCulled===false)return;
    if(o.isMesh){if(o.matrixAutoUpdate!==false)return}else{let n=0;o.traverse(c=>{if(c.isMesh)n++});if(n<6)return}
    b.setFromObject(o);if(b.isEmpty())return;b.getSize(v);if(Math.max(v.x,v.z)>140)return;C47.rc.push({o,b:b.clone(),p:o.position.clone(),hid:false,L:null})});C47.rcN=W.scene.children.length;C47.rcT=performance.now()}
function rcShow47(r,on){if(on===!r.hid)return;if(!on){r.L=[];r.o.traverse(c=>{if(c.isMesh||c.isSprite||c.isPoints||c.isLine){r.L.push([c,c.layers.mask]);c.layers.mask=0}});r.hid=true}else{(r.L||[]).forEach(([c,m])=>{c.layers.mask=m||1});r.L=null;r.hid=false}}
function rcTick47(){if(!W.ready||!W.camera||!W.scene.fog)return;const on=c47('cull');if(!on){if(C47.rc.length){C47.rc.forEach(r=>rcShow47(r,true));C47.rc=[]}vaultCull47(false);return}
  {const el=performance.now()-C47.rcT;if(C47.rcN!==W.scene.children.length&&el>5000||el>30000)rcBuild47()}
  const c=W.camera.position,far=W.scene.fog.far*1.04+3;for(let i=C47.rc.length-1;i>=0;i--){const r=C47.rc[i];if(r.o.position.distanceToSquared(r.p)>1e-4||!r.o.parent){rcShow47(r,true);C47.rc.splice(i,1);continue}rcShow47(r,r.b.distanceToPoint(c)<far)}
  vaultCull47(true)}
function vaultCull47(on){const g=W.vaultG;if(!g||typeof VLT==='undefined')return;const c=W.camera.position,zEnd=VZ(VLT.n)-VLT.room/2;
  const out=c.z>VLT.z0+.2||c.z<zEnd-.2||Math.abs(c.x)>VLT.x-.2,dw=Math.max(0,c.z-VLT.z0,zEnd-c.z,Math.abs(c.x)-VLT.x),hide=on&&out&&c.y<3.35+dw*.06;
  let n=0;g.traverse(()=>n++);if(!C47.vIn||C47.vN!==n){if(C47.vIn&&C47.vH)C47.vIn.forEach(([o,m])=>o.layers.mask=m||1);C47.vH=false;C47.vN=n;C47.vIn=[];const b=new THREE.Box3();g.updateMatrixWorld(true);
    g.traverse(o=>{if(!(o.isMesh||o.isSprite||o.isPoints||o.isLine))return;b.setFromObject(o);if(b.isEmpty())return;if(b.min.x>-VLT.x-.01&&b.max.x<VLT.x+.01&&b.min.z>zEnd-.01&&b.max.z<VLT.z0+.01&&b.max.y<3.55)C47.vIn.push([o,o.layers.mask])})}
  if(hide!==C47.vH){C47.vH=hide;C47.vIn.forEach(([o,m])=>o.layers.mask=hide?0:(m||1))}}

/* ---------- 5. Gộp viền tường thành 1 lần vẽ ---------- */
function edges47(){const E=W.edges||[];if(!c47('edge')||!E.length||!W.scene){if(C47.eL)C47.eL.visible=false;return false}
  let h=E.length|0,nv=0;for(const e of E){const m=e.userData.of;let v=!!(m&&m.visible&&m.parent),p=m&&m.parent;while(v&&p&&p!==W.scene){v=p.visible;p=p.parent}e.visible=false;e.userData.v47=v;
    if(v){nv+=e.geometry.attributes.position.count;const P=m.position,S=m.scale;h=(Math.imul(h,31)+((P.x*7+P.y*131+P.z*17+m.rotation.y*1913+S.x*23+S.y*2917+S.z*37)*1000|0))|0}else h=(Math.imul(h,31)+7)|0}
  if(!C47.eL){const g=new THREE.BufferGeometry();C47.eL=new THREE.LineSegments(g,new THREE.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.55}));C47.eL.raycast=()=>{};C47.eL.userData.dyn=1;C47.eL.matrixAutoUpdate=false;W.scene.add(C47.eL);C47.eH=null}
  if(h!==C47.eH){C47.eH=h;const g=C47.eL.geometry;if(nv>C47.eCap){C47.eCap=Math.ceil(nv*1.25)+64;g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(C47.eCap*3),3));g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(C47.eCap*3),3))}
    const P=g.attributes.position,C=g.attributes.color,t=new THREE.Vector3();let k=0;
    for(const e of E){if(!e.userData.v47)continue;const m=e.userData.of;m.updateWorldMatrix(true,false);const a=e.geometry.attributes.position,col=e.material.color;for(let i=0;i<a.count;i++){t.fromBufferAttribute(a,i).applyMatrix4(m.matrixWorld);P.setXYZ(k,t.x,t.y,t.z);C.setXYZ(k,col.r,col.g,col.b);k++}}
    g.setDrawRange(0,k);P.needsUpdate=true;C.needsUpdate=true;g.computeBoundingSphere()}
  C47.eL.visible=true;return true}
(function(){if(typeof syncEdges!=='function')return;const _s=syncEdges;syncEdges=function(){let ok=false;try{ok=edges47()}catch(e){ok=false}if(!ok)_s()}})();

/* ---------- 6. Giảm tần suất cập nhật thú ở xa ---------- */
(function(){if(typeof faunaStep!=='function')return;const _f=faunaStep;let fr=0,acc=0;faunaStep=function(dt){
  if(!c47('npc')||typeof FA==='undefined'||!FA.list||!FA.list.length||FA.den!==faunaDen()||!W.camera)return _f(dt);
  fr++;acc+=dt;const L=FA.list,c=W.camera.position,near=[],far=[];L.forEach(a=>{const p=a.o.position,d2=(p.x-c.x)**2+(p.z-c.z)**2;(d2<22*22?near:far).push(a)});
  try{FA.list=near;if(near.length)_f(dt);if(fr%3===0&&far.length){FA.list=far;_f(acc)}}finally{FA.list=L;if(fr%3===0)acc=0}}})();

/* ---------- 7. Bóng thật chỉ cho vật lớn (vật nhỏ dùng bóng tròn) ---------- */
function blobSh47(){if(!W.scene||!W.renderer)return;const on=c47('blob')&&W.renderer.shadowMap.enabled;let n=0;
  W.scene.traverse(o=>{if(!o.isMesh||!o.geometry)return;if(on){if(o.castShadow&&!o.userData.cs47){if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();const s=o.scale,r=(o.geometry.boundingSphere?o.geometry.boundingSphere.radius:1)*Math.max(s.x,s.y,s.z);if(r<.2){o.castShadow=false;o.userData.cs47=1;n++}}}
    else if(o.userData.cs47){o.castShadow=true;delete o.userData.cs47}});C47.blobN=n;C47.blobT=performance.now()}

/* ---------- 8. Ảnh: chất lượng tải lên & ảnh thu nhỏ theo màn hình ---------- */
const IQ47={eco:[1024,120000,'Tiết kiệm'],bal:[1280,190000,'Cân bằng'],hd:[1600,330000,'Nét']};
if(typeof compressImage==='function')compressImage=async function(file){const url=URL.createObjectURL(file),Q=IQ47[c47('imgq','bal')]||IQ47.bal;
  try{const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(new Error('Không đọc được ảnh'));i.src=url});let max=Q[0],q=.84,out='';
    for(let k=0;k<12;k++){const sc=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.naturalWidth*sc));c.height=Math.max(1,Math.round(img.naturalHeight*sc));
      const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(img,0,0,c.width,c.height);out=c.toDataURL('image/jpeg',q);if(out.length<Q[1]*1.37)break;if(q>.58)q-=.07;else max=Math.round(max*.84)}
    return out}finally{URL.revokeObjectURL(url)}};
function thumbKey47(img){const b=img.closest('[data-ph]'),s=img.getAttribute('src')||'';return (b?b.dataset.ph:'')+':'+s.length+':'+s.slice(-24)}
function thumbOf47(img){if(!c47('lazy')||img.dataset.t47)return;const s=img.getAttribute('src')||'';if(!/^data:image\//.test(s)||s.length<45000)return;const k=thumbKey47(img),u=C47.thumbs.get(k);
  if(u){img.dataset.t47=1;img.src=u;return}if(!C47.tq.includes(img))C47.tq.push(img);thumbRun47()}
async function thumbRun47(){if(C47.tBusy)return;C47.tBusy=true;try{while(C47.tq.length){const img=C47.tq.shift();if(!img.isConnected||img.dataset.t47)continue;const s=img.getAttribute('src');const k=thumbKey47(img);
  try{const px=Math.min(480,Math.round(Math.max(120,img.getBoundingClientRect().width||160)*Math.min(2,devicePixelRatio||1)));const bl=await (await fetch(s)).blob();
    let bmp;try{bmp=await createImageBitmap(bl,{resizeWidth:px,resizeQuality:'medium'})}catch(e){bmp=await createImageBitmap(bl)}
    const sc=Math.min(1,px/bmp.width),c=document.createElement('canvas');c.width=Math.round(bmp.width*sc);c.height=Math.round(bmp.height*sc);c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);bmp.close&&bmp.close();
    const tb=await new Promise(r=>c.toBlob(r,'image/jpeg',.8));if(!tb)continue;const u=URL.createObjectURL(tb);C47.thumbs.set(k,u);if(C47.thumbs.size>240){const [k0,u0]=C47.thumbs.entries().next().value;C47.thumbs.delete(k0);URL.revokeObjectURL(u0)}
    if(img.isConnected&&img.getAttribute('src')===s){img.dataset.t47=1;img.src=u}}catch(e){}
  await new Promise(r=>setTimeout(r,16))}}finally{C47.tBusy=false}}
const IO47=typeof IntersectionObserver!=='undefined'?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){IO47.unobserve(e.target);thumbOf47(e.target)}}),{rootMargin:'200px'}):null;
function imgSeen47(img){if(!img.hasAttribute('decoding'))img.decoding='async';
  if(img.closest('.album')){if(!img.hasAttribute('loading'))img.loading='lazy';const s=img.getAttribute('src')||'';const u=s.length>45000&&C47.thumbs.get(thumbKey47(img));if(u&&c47('lazy')){img.dataset.t47=1;img.src=u}else if(IO47)IO47.observe(img)}}
if(typeof MutationObserver!=='undefined')new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes){if(n.nodeType!==1)continue;if(n.tagName==='IMG')imgSeen47(n);else if(n.querySelectorAll)n.querySelectorAll('img').forEach(imgSeen47)}}).observe(document.documentElement,{childList:true,subtree:true});

/* ---------- 9. Ngoại tuyến: vẫn chơi, tự đồng bộ khi có mạng ---------- */
function net47(){const on=navigator.onLine!==false;let el=document.getElementById('net47');
  if(on){if(el){el.remove();try{if(window.firebase&&firebase.apps&&firebase.apps.length&&S.mode==='firebase'){toast('📶 Có mạng lại — đang đồng bộ…');firebase.firestore().waitForPendingWrites().then(()=>toast('✅ Đã đồng bộ mọi thay đổi khi ngoại tuyến')).catch(()=>{})}else toast('📶 Đã có mạng lại')}catch(e){}}return}
  if(!el){el=document.createElement('div');el.id='net47';el.className='net47';el.innerHTML='📴 Đang ngoại tuyến · vẫn chơi bình thường, có mạng sẽ tự đồng bộ';document.body.appendChild(el)}}
addEventListener('online',net47);addEventListener('offline',net47);setTimeout(net47,2500);

/* ---------- 10. Tự cập nhật nền khi đang sạc ---------- */
document.addEventListener('visibilitychange',()=>{if(document.hidden)C47.hidT=Date.now();else if(C47.hidT&&Date.now()-C47.hidT>180000&&W.renderer){try{W.renderer.renderLists.dispose()}catch(e){}}});
async function upd47(){if(!c47('autoUpd')||!navigator.serviceWorker||!/^https?:/.test(location.protocol)||(typeof S!=='undefined'&&S.mode==='artifact'))return;
  try{const b=navigator.getBattery?await navigator.getBattery():null;if(b&&!b.charging)return;const r=await navigator.serviceWorker.getRegistration();if(!r)return;if(!r.waiting)await r.update();
    if(b&&b.charging&&r.waiting&&navigator.serviceWorker.controller&&document.hidden&&Date.now()-C47.hidT>60000){try{if(typeof flushState==='function')await flushState()}catch(e){}r.waiting.postMessage('skip');setTimeout(()=>location.reload(),500)}}catch(e){}}
setInterval(upd47,10*60e3);document.addEventListener('visibilitychange',()=>{if(document.hidden)setTimeout(upd47,65000)});

/* ---------- 11. Dọn bộ nhớ đồ hoạ ---------- */
function clean47(){let t=0;try{C47.thumbs.forEach(u=>URL.revokeObjectURL(u));t=C47.thumbs.size;C47.thumbs.clear();document.querySelectorAll('img[data-t47]').forEach(i=>delete i.dataset.t47)}catch(e){}
  try{if(W.renderer){W.renderer.renderLists.dispose();const m=W.renderer.info.memory;toast(`🧹 Đã dọn bộ nhớ · còn ${m.geometries} khối hình, ${m.textures} ảnh nền${t?` · xoá ${t} ảnh thu nhỏ`:''}`);return}}catch(e){}toast('🧹 Đã dọn bộ nhớ')}

/* ================= ĐIỀU KHIỂN ================= */
/* ---------- 12. Nhảy có lực theo thời gian giữ nút (nhấn là nhảy ngay, giữ để nhảy cao) ---------- */
(function(){if(typeof jump!=='function')return;const _j=jump;jump=function(){const g=W.onGround&&LV.me&&!LV.me.act;const r=_j.apply(this,arguments);if(g&&!W.onGround){C47.jT=W.t;C47.jBoost=true;tutHit47('jump')}return r}})();
function jumpTick47(dt){if(W.onGround||!LV.me){C47.jBoost=false;return}if(!C47.jBoost)return;const el=W.t-C47.jT,held=C47.jhT||C47.jhK||C47.jhP;
  if(!held||el>.42||!c47('jumpHold')){C47.jBoost=false;return}if(el>.1&&W.vy>0)W.vy+=12*dt}
addEventListener('keydown',e=>{if(e.code==='Space')C47.jhK=true});addEventListener('keyup',e=>{if(e.code==='Space')C47.jhK=false});

/* ---------- 13. Rung phản hồi: va tường, nhận xu, trúng đòn, tay cầm ---------- */
(function(){if(typeof haptic!=='function')return;const _h=haptic;haptic=function(p=15){_h(p);try{if(!ls.get('haptic',true))return;const pad=[...(navigator.getGamepads?navigator.getGamepads():[])].find(x=>x&&x.connected),va=pad&&pad.vibrationActuator;
  if(va&&va.playEffect){const ms=Array.isArray(p)?p.reduce((a,b)=>a+b,0):p;va.playEffect('dual-rumble',{duration:Math.min(400,ms*2),strongMagnitude:Math.min(1,ms/40),weakMagnitude:.45}).catch(()=>{})}}catch(e){}}})();
(function(){if(typeof addCoins!=='function')return;const _a=addCoins;addCoins=function(n){const r=_a.apply(this,arguments);if(n>0&&c47('hapCoin')&&performance.now()-C47.coinT>450){C47.coinT=performance.now();haptic([10,40,14])}return r}})();

/* ---------- 14. Bọc bước di chuyển: hút nhẹ về điểm tương tác, rung khi va tường, đếm quãng đi ---------- */
function mgTarget47(){const now=performance.now();if(now-C47.mgT<250)return C47.mg;C47.mgT=now;C47.mg=null;const me=LV.me;let bd=2.2;
  try{interactables().forEach(i=>{if((i.fl||0)!==(me.fl||0))return;const d=Math.hypot(i.x-me.x,i.z-me.z);if(d>.6&&d<bd){bd=d;C47.mg=i}})}catch(e){}return C47.mg}
(function(){if(typeof stepPlayer!=='function')return;const _sp=stepPlayer;stepPlayer=function(dt){const me=LV.me;if(!me||!W.meObj)return _sp(dt);
  const jx=W.joy.x,jy=W.joy.y,x0=me.x,z0=me.z,K=W.keys,keys=K.KeyW||K.KeyS||K.KeyA||K.KeyD||K.ArrowUp||K.ArrowDown||K.ArrowLeft||K.ArrowRight,mag=Math.min(1,Math.hypot(jx,jy));let mod=false;
  if(c47('magnet')&&!keys&&mag>.3&&!W.edit&&!me.act&&!W.lockMove){const t=mgTarget47();if(t){const a=Math.atan2(jx,jy)+W.yaw,b=Math.atan2(t.x-me.x,t.z-me.z),d=wrapA47(b-a);if(Math.abs(d)<.6){const na=a+d*.32-W.yaw;W.joy.x=Math.sin(na)*mag;W.joy.y=Math.cos(na)*mag;mod=true}}}
  try{_sp(dt)}finally{if(mod){W.joy.x=jx;W.joy.y=jy}}
  const want=Math.hypot(me.vx||0,me.vz||0)*dt,got=Math.hypot(me.x-x0,me.z-z0);
  if(want>.03&&me.act!=='car'&&got<want*.3){C47.bumpN+=dt;if(C47.bumpN>.12&&performance.now()-C47.bumpT>800){C47.bumpT=performance.now();C47.bumpN=0;if(c47('hapBump'))haptic(8)}}else C47.bumpN=0;
  if(got<3)C47.walked+=got}})();

/* ---------- 15. Chạm điểm/đồ vật để tự đi tới & tương tác · vòng đích đến · tự gỡ kẹt ---------- */
function tapFx47(x,z){if(!W.scene)return;if(!C47.tgt){const m=new THREE.Mesh(new THREE.RingGeometry(.22,.34,28),new THREE.MeshBasicMaterial({color:'#ff5f86',transparent:true,opacity:.85,depthWrite:false,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.raycast=()=>{};m.userData.dyn=1;m.renderOrder=2;W.scene.add(m);C47.tgt=m}
  C47.tgt.position.set(x,groundY(x,z,LV.me?LV.me.fl:0)+.05,z);C47.tgt.visible=true;C47.tgtT=W.t}
(function(){if(typeof tap3D!=='function')return;const _t=tap3D;tap3D=function(e){
  if(!W.ready||!LV.me||W.edit||!c47('tapix'))return _t(e);
  try{const cand=[W.ptObj,...W.itemObjs.values()].filter(Boolean);if(rayHit(e,cand).length)return _t(e);const me=LV.me,p=floorPoint(e,groundY(me.x,me.z,me.fl));
    if(p){let best=null,bd=1.7;interactables().forEach(i=>{if((i.fl||0)!==(me.fl||0)||i.id==='pt'||i.obj)return;const d=Math.hypot(i.x-p.x,i.z-p.z);if(d<bd){bd=d;best=i}});
      if(best){const dx=me.x-best.x,dz=me.z-best.z,dl=Math.hypot(dx,dz)||1,r=Math.min(1.2,Math.max(.7,(best.r||1.5)*.55)),tx=best.x+dx/dl*r,tz=best.z+dz/dl*r;
        walkTo(tx,tz,()=>{try{best.act()}catch(x){}findNear()});C47.tgtIx=best;tapFx47(tx,tz);return}}}catch(x){}
  const r=_t(e);if(W.target)tapFx47(W.target.x,W.target.z);return r}})();
function tgtTick47(dt){const me=LV.me;if(C47.tgt){if(W.target){C47.tgt.visible=true;C47.tgt.position.x=W.target.x;C47.tgt.position.z=W.target.z;const s=1+Math.sin(W.t*6)*.15;C47.tgt.scale.set(s,s,s)}else C47.tgt.visible=false}
  /* gỡ kẹt: đi mãi không tới đích */
  if(W.target&&me){const p=C47.stk||(C47.stk={x:me.x,z:me.z,t:0});if(Math.hypot(me.x-p.x,me.z-p.z)>.06){p.x=me.x;p.z=me.z;p.t=0}else{p.t+=dt;if(p.t>.9){p.t=0;const d=Math.hypot(W.target.x-me.x,W.target.z-me.z),cb=W.onArrive;W.target=null;W.onArrive=null;if(cb&&d<1.8)cb()}}}else if(C47.stk)C47.stk.t=0}

/* ---------- 16. Tự chạy khi giữ một hướng lâu · chế độ đi chậm · trượt nhanh khi xuống dốc ---------- */
function arOff47(){const A=C47.ar;if(A.on){A.on=false;W.run=false;const b=document.getElementById('runBtn');b&&b.classList.remove('on')}}
function arTick47(dt){const me=LV.me,A=C47.ar;if(!me)return;const mag=Math.hypot(W.joy.x,W.joy.y);
  if(!c47('autorun')||!W.joy.active||mag<.5||me.act==='car'||W.edit||c47('walk','norm')==='slow'){arOff47();A.t=0;return}
  const a=Math.atan2(W.joy.x,W.joy.y)+W.yaw,now=performance.now();if(A.t===0){A.a=a;A.s=now}if(Math.abs(wrapA47(a-A.a))>.45){A.a=a;A.t=0;arOff47();return}A.t=Math.max(.001,(now-A.s)/1000);
  if(!A.on&&!W.run&&A.t>2.2){A.on=true;W.run=true;const b=document.getElementById('runBtn');b&&b.classList.add('on');if(!ls.get('ar47tip',false)){ls.set('ar47tip',true);toast('🏃 Giữ một hướng lâu sẽ tự chạy — tắt được trong ⚡ Hiệu năng & điều khiển')}}}
function spdTick47(dt){const me=LV.me;if(!me)return;let k=1;if(c47('walk','norm')==='slow'&&!W.run&&me.act!=='car')k*=.65;
  try{const lv=typeof skillLv==='function'&&skillLv('fit');if(lv)k*=1+lv*.03}catch(e){}
  if(c47('slide')&&W.onGround&&me.moving&&me.act!=='car'&&me.fl===0&&!(typeof onStairs==='function'&&onStairs(me.x,me.z))&&me.y>-.2){if(C47.py!=null){const dh=C47.py-me.y,dd=Math.hypot(me.vx||0,me.vz||0)*dt,sl=dd>.001?dh/dd:0;C47.slideK+=((sl>.15&&sl<1.2?1.4:1)-C47.slideK)*Math.min(1,dt*4)}}
  else C47.slideK+=(1-C47.slideK)*Math.min(1,dt*6);C47.py=me.y;k*=C47.slideK;if(k!==1)W.spMul=(W.spMul||1)*k}

/* ---------- 17. Cử chỉ: xoay 2 ngón, chạm 3 ngón chụp ảnh · độ nhạy & đảo trục camera ---------- */
function wrapBind47(w){if(!w||w._c47)return;w._c47=1;const P=new Map();let ang0=null,t3=0;
  w.addEventListener('pointerdown',e=>{if(e.target.closest('.hb,.joy-zone,.edit-bar,.say-bar,.hud-pt,.lay47b,.pe47,.mp47n,.tut47,.gd47,button,input,select,textarea,.car-hud,.drv,.hw48,.rd410h,.dv5x'))return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(P.size===2){const [a,b]=[...P.values()];ang0=Math.atan2(b.y-a.y,b.x-a.x)}if(P.size===3)t3=performance.now()});
  w.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p)return;p.x=e.clientX;p.y=e.clientY;
    if(P.size===2&&ang0!=null&&c47('twist')){const [a,b]=[...P.values()],an=Math.atan2(b.y-a.y,b.x-a.x),d=wrapA47(an-ang0);ang0=an;if(Math.abs(d)<.5){W.yaw+=d;tutHit47('cam')}}});
  const up=e=>{if(P.size===3&&t3&&performance.now()-t3<650&&c47('g3')&&!W.edit){t3=0;P.clear();ang0=null;if(typeof photoMode==='function')photoMode();return}P.delete(e.pointerId);if(P.size<2)ang0=null;if(P.size<3)t3=0};
  w.addEventListener('pointerup',up);w.addEventListener('pointercancel',up);
  /* độ nhạy: đo thay đổi của mã gốc trong cùng sự kiện rồi co giãn */
  w.addEventListener('pointermove',()=>{C47.y0=W.yaw;C47.p0=W.pitch},true);
  w.addEventListener('pointermove',()=>{if(C47.y0==null)return;const dy=W.yaw-C47.y0,dp=W.pitch-C47.p0;C47.y0=null;if(!dy&&!dp)return;C47.camMv=(C47.camMv||0)+Math.abs(dy);if(C47.camMv>1.2)tutHit47('cam');
    const s=+c47('sens',1)||1,inv=c47('invY',false);if(s===1&&!inv)return;W.yaw=W.yaw-dy+dy*s;if(dp)W.pitch=clamp(W.pitch-dp+dp*s*(inv?-1:1),.15,1.3)});
  /* nút nhảy: bấm là nhảy ngay, giữ để nhảy cao */
  const jb=w.querySelector('[data-h=jump]');if(jb){jb.addEventListener('pointerdown',e=>{if(w.classList.contains('lay47e'))return;C47.jhT=true;C47.jDown=performance.now();C47.jPass=true;hud('jump')});['pointerup','pointercancel','pointerleave'].forEach(t=>jb.addEventListener(t,()=>{C47.jhT=false}))}
  layBind47(w)}

/* ---------- 18. Đổi phím tắt trên máy tính ---------- */
const KACT47=[['up','Đi tới','KeyW'],['down','Đi lùi','KeyS'],['left','Sang trái','KeyA'],['right','Sang phải','KeyD'],['jump','Nhảy (giữ để nhảy cao)','Space'],['run','Chạy (giữ)','ShiftLeft'],['act','Tương tác','KeyE'],['cam','Đổi góc nhìn','KeyC'],
  ['fp','Góc nhìn thứ nhất','KeyF'],['photo','Chụp ảnh','KeyP'],['mmap','Bản đồ nhỏ','KeyM'],['big','Bản đồ lớn','KeyB'],['guide','Chỉ đường tới người ấy','KeyN'],['pose','Tư thế','KeyG'],['fly','Bay ngắm cảnh','KeyO'],['ui','Ẩn giao diện','KeyU'],['rotL','Xoay camera trái','KeyQ'],['rotR','Xoay camera phải','KeyR']];
function kmap47(){return ls.get('keys47',{})}
function kName47(c){return !c?'—':c==='Space'?'Cách':c.startsWith('Key')?c.slice(3):c.startsWith('Digit')?c.slice(5):c.replace('Left',' trái').replace('Right',' phải').replace('Arrow','Mũi tên ').replace('Shift','Shift').replace('Control','Ctrl')}
function kKey47(c){return c==='Space'?' ':c.startsWith('Key')?c.slice(3).toLowerCase():c.startsWith('Digit')?c.slice(5):c.replace(/Left|Right/,'')}
const kIn47=()=>/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||'')||document.activeElement?.isContentEditable;
['keydown','keyup'].forEach(tp=>addEventListener(tp,e=>{
  if(C47.kRec&&tp==='keydown'){e.preventDefault();e.stopImmediatePropagation();const a=C47.kRec;C47.kRec=null;if(e.code!=='Escape'){const m=kmap47();Object.keys(m).forEach(k=>{if(m[k]===e.code)delete m[k]});KACT47.forEach(([k,,d])=>{if(k!==a&&d===e.code&&!m[k])m[k]='';});m[a]=e.code;if(m[a]===KACT47.find(x=>x[0]===a)[2])delete m[a];ls.set('keys47',m)}openKeys47();return}
  if(!e.isTrusted||kIn47()||S.tab!=='house')return;const m=kmap47();if(!Object.keys(m).length)return;
  const a=KACT47.find(x=>m[x[0]]===e.code);if(a){if(a[2]===e.code)return;e.stopImmediatePropagation();e.preventDefault();(e.target||window).dispatchEvent(new KeyboardEvent(tp,{code:a[2],key:kKey47(a[2]),bubbles:true,cancelable:true,ctrlKey:e.ctrlKey,shiftKey:e.shiftKey,altKey:e.altKey,metaKey:e.metaKey,repeat:e.repeat}));return}
  const d=KACT47.find(x=>x[2]===e.code&&x[0] in m);if(d&&!e.ctrlKey&&!e.metaKey){e.stopImmediatePropagation()}},true));
addEventListener('keydown',e=>{if(S.tab!=='house'||kIn47()||document.getElementById('scrim')||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.code==='KeyB')openBigMap47();if(e.code==='KeyN')guidePt47();
  if(W.edit&&(e.code==='Delete'||e.code==='Backspace')&&W.sel&&typeof editAct==='function'){e.preventDefault();editAct('store')}});
addEventListener('keydown',e=>{if(!(e.ctrlKey||e.metaKey)||kIn47()||!W.edit||S.tab!=='house')return;
  if(e.code==='KeyZ'&&!e.shiftKey){e.preventDefault();typeof undo4==='function'&&undo4()}else if(e.code==='KeyY'||e.code==='KeyZ'&&e.shiftKey){e.preventDefault();redo47()}});
function openKeys47(){const m=kmap47();openSheet('⌨️ Phím tắt',`<p class="mu sm" style="margin:0">Bấm vào một phím rồi nhấn phím mới (Esc để huỷ). Phím mũi tên luôn dùng được để đi lại.</p>
  <div class="k47">${KACT47.map(([k,n,d])=>{const c=k in m?m[k]:d,rec=C47.kRec===k;return `<div class="row sm"><span>${n}</span><span class="sp"></span><button class="btn ghost sm${rec?' on':''}" data-k47="${k}">${rec?'Nhấn phím…':kName47(c)}</button></div>`}).join('')}</div>
  <div class="row"><button class="btn ghost sm" id="k47r">↺ Khôi phục mặc định</button><span class="sp"></span><span class="mu sm">Tay cầm: LB về sau lưng · RB cảm xúc · ⬆️ bản đồ · ⬇️ tới người ấy · ⬅️ nói · ➡️ lối tắt</span></div>`,b=>{
  b.querySelectorAll('[data-k47]').forEach(x=>x.onclick=()=>{C47.kRec=x.dataset.k47;x.textContent='Nhấn phím…';x.classList.add('on')});$('#k47r').onclick=()=>{ls.set('keys47',{});C47.kRec=null;openKeys47();toast('Đã khôi phục phím mặc định')}})}

/* ---------- 19. Tay cầm: thêm nút tắt, rung, điều hướng bảng bằng D-pad ---------- */
const GP47={prev:[]};
function pad47(){const p=[...(navigator.getGamepads?navigator.getGamepads():[])].find(x=>x&&x.connected);if(!p){C47.jhP=false;return}const b=i=>!!(p.buttons[i]&&p.buttons[i].pressed),pr=i=>b(i)&&!GP47.prev[i];C47.jhP=b(0);
  const sc=document.getElementById('scrim');
  if(sc&&pr(1)){closeSheet();GP47.prev=p.buttons.map(x=>x.pressed);return}
  if(sc){const F=[...sc.querySelectorAll('button:not([disabled]),input,select,[tabindex="0"]')].filter(x=>x.offsetParent);if(F.length&&(pr(12)||pr(13)||pr(14)||pr(15))){const i=F.indexOf(document.activeElement),n=pr(12)||pr(14)?(i<=0?F.length-1:i-1):(i+1)%F.length;F[n].focus();F[n].scrollIntoView({block:'nearest'})}
    if(pr(0)&&document.activeElement&&sc.contains(document.activeElement))document.activeElement.click()}
  else if(S.tab==='house'){if(pr(4)&&typeof camReset==='function')camReset();if(pr(5))hud('emo');if(pr(12))openBigMap47();if(pr(13))guidePt47();if(pr(14))hud('say');if(pr(15))openPins47();
    if(pr(11)){W.cam=W.cam==='fp'?'follow':'fp';W.dist=CAMS[W.cam].d;W.pitch=CAMS[W.cam].p;toast('🎥 '+CAMS[W.cam].n)}}
  GP47.prev=p.buttons.map(x=>x.pressed)}
function padOn47(){if(!C47.padI)C47.padI=setInterval(()=>{try{pad47()}catch(e){}},50)}addEventListener('gamepadconnected',padOn47);

/* ---------- 20. Hoàn tác / làm lại khi sắp xếp nhà (Ctrl+Z, Ctrl+Y) ---------- */
(function(){if(typeof undo4!=='function'||typeof pushUndo!=='function')return;const _u=undo4;undo4=function(){if(W.undo&&W.undo.length&&typeof snap4==='function')(W.redo=W.redo||[]).push(snap4());C47.inUndo=1;try{return _u.apply(this,arguments)}finally{C47.inUndo=0;try{renderEditBar()}catch(e){}}};
  const _p=pushUndo;pushUndo=function(){if(!C47.inUndo&&!C47.inRedo&&W.edit)W.redo=[];return _p.apply(this,arguments)}})();
function redo47(){const s=(W.redo||[]).pop();if(!s){toast('Không còn thao tác để làm lại');return}(W.undo=W.undo||[]).push(snap4());C47.inRedo=1;
  try{const o=JSON.parse(s),cur=(S.state.h3||{}).cw||{},cw={...o.cw};Object.keys(cur).forEach(k=>{if(!(k in cw))cw[k]=null});const inv={...o.inv};Object.keys(S.state.inv3||{}).forEach(k=>{if(!(k in inv))inv[k]=0});
    W.sel=null;setState({h3:{items:o.items,cw},inv3:inv},{silent:true});syncItems();renderEditBar()}finally{C47.inRedo=0}toast('↷ Đã làm lại');sfx('tap')}
(function(){if(typeof renderEditBar!=='function')return;const _r=renderEditBar;renderEditBar=function(){const r=_r.apply(this,arguments);try{const b=document.getElementById('editBar'),u=b&&b.querySelector('[data-x=undo]');
  if(u&&!b.querySelector('[data-x47=redo]')){const x=document.createElement('button');x.className='btn ghost sm';x.dataset.x47='redo';x.textContent='↷ Làm lại';x.title='Ctrl+Y';x.disabled=!(W.redo&&W.redo.length);x.onclick=()=>redo47();u.after(x);u.title='Ctrl+Z'}}catch(e){}return r}})();

/* ================= CHỈ ĐƯỜNG ================= */
/* ---------- 21. Vệt sáng chỉ đường tới địa điểm / người ấy ---------- */
function gTex47(){if(C47.gTex)return C47.gTex;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.shadowColor='rgba(255,255,255,.9)';x.shadowBlur=8;x.strokeStyle='#fff';x.lineWidth=11;x.lineCap='round';x.lineJoin='round';
  x.beginPath();x.moveTo(14,40);x.lineTo(32,20);x.lineTo(50,40);x.stroke();C47.gTex=new THREE.CanvasTexture(c);return C47.gTex}
function beamTex47(){if(C47.bTex)return C47.bTex;const c=document.createElement('canvas');c.width=4;c.height=64;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,64);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.7,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,1)');x.fillStyle=g;x.fillRect(0,0,4,64);C47.bTex=new THREE.CanvasTexture(c);return C47.bTex}
function beam47(col){const g=new THREE.Group(),m=new THREE.Mesh(new THREE.CylinderGeometry(.32,.6,22,18,1,true),new THREE.MeshBasicMaterial({color:col,map:beamTex47(),transparent:true,opacity:.7,depthWrite:false,side:THREE.DoubleSide,fog:false}));m.position.y=11;m.raycast=()=>{};g.add(m);
  const r=new THREE.Mesh(new THREE.RingGeometry(.55,.85,32),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.8,depthWrite:false,side:THREE.DoubleSide}));r.rotation.x=-Math.PI/2;r.position.y=.06;r.raycast=()=>{};g.add(r);g.userData.ring=r;g.userData.col=m;
  g.userData.dyn=1;g.visible=false;W.scene.add(g);return g}
function gBuild47(){if(C47.gPts)return;const N=40,m=new THREE.InstancedMesh(new THREE.PlaneGeometry(.78,.78),new THREE.MeshBasicMaterial({map:gTex47(),color:'#ffffff',transparent:true,depthWrite:false,side:THREE.DoubleSide}),N);
  m.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(N*3),3);m.frustumCulled=false;m.userData.dyn=1;m.renderOrder=3;m.raycast=()=>{};m.count=0;W.scene.add(m);C47.gPts=m;C47.gO=new THREE.Object3D();C47.gC=new THREE.Color();
  C47.gBeam=beam47('#ff5f86');C47.gIc=emojiSprite('📍',.9);C47.gIc.userData.dyn=1;C47.gIc.visible=false;W.scene.add(C47.gIc)}
function guide47(t){if(!W.ready||!LV.me)return;C47.guide={...t,t0:Date.now()};gBuild47();C47.gIc.material.map=emojiTex(t.e||'📍');C47.gIc.material.needsUpdate=true;sfx('open');haptic(10);toast(`🧭 Đang chỉ đường tới ${t.e||''} ${t.n} — đi theo vệt sáng`);guideTick47()}
function guidePt47(){if(!W.ready||!LV.me)return need3D(guidePt47)();if(!ptHere47()){toast(`${charLabel(partner())} chưa vào nhà 3D`);return}guide47({pt:1,n:charLabel(partner()),e:'💞'})}
function guideEnd47(msg,ok){C47.guide=null;if(C47.gPts){C47.gPts.visible=false;C47.gBeam.visible=false;C47.gIc.visible=false}if(msg)toast(msg);if(ok){sfx('coin');haptic([12,40,12]);tutHit47('guide')}gChip47()}
function guideTick47(){const g=C47.guide,me=LV.me;if(!g||!me||!W.ready){if(C47.gPts&&C47.gPts.visible){C47.gPts.visible=false;C47.gBeam.visible=false;C47.gIc.visible=false}gChip47();return}
  if(g.pt){if(!ptHere47()){guideEnd47('💞 Người ấy đã rời nhà 3D');return}g.x=LV.pt.x;g.z=LV.pt.z;g.fl=LV.pt.fl||0}
  gBuild47();const dx=g.x-me.x,dz=g.z-me.z,d=Math.hypot(dx,dz)||.001;g.d=d;
  if(d<(g.pt?2.2:2.4)&&(g.fl||0)===(me.fl||0)){guideEnd47(g.pt?'💞 Đã tới chỗ người ấy!':`📍 Đã tới ${g.e||''} ${g.n}`,true);return}
  const M=C47.gPts,O=C47.gO,Cl=C47.gC,N=40,step=1.15,n=Math.max(0,Math.min(N,Math.floor((d-1)/step))),ux=dx/d,uz=dz/d,y0=me.y+.07,y1=(g.fl||0)*F2Y+.07,t=W.t,ry=Math.atan2(ux,uz);
  for(let i=0;i<n;i++){const s=1+i*step,k=s/d;O.position.set(me.x+ux*s,y0+(y1-y0)*k,me.z+uz*s);O.rotation.set(-Math.PI/2,ry+Math.PI,0,'YXZ');O.updateMatrix();M.setMatrixAt(i,O.matrix);
    const w=Math.max(0,Math.sin(t*6-i*.6)),f=Math.min(1,(n-i)/3);Cl.setRGB(f,(.32+.4*w)*f,(.52+.33*w)*f);M.setColorAt(i,Cl)}
  M.count=n;M.instanceMatrix.needsUpdate=true;if(M.instanceColor)M.instanceColor.needsUpdate=true;M.visible=true;
  const bm=C47.gBeam;bm.visible=!g.pt;bm.position.set(g.x,y1-.07,g.z);bm.userData.col.material.opacity=.55+.15*Math.sin(t*3);const rs=1+.18*Math.sin(t*4);bm.userData.ring.scale.set(rs,rs,rs);C47.gIc.visible=!g.pt;C47.gIc.position.set(g.x,y1+2.4+Math.sin(t*2)*.15,g.z);gChip47()}
function gChip47(){const w=W.wrap;if(!w)return;const top=w.querySelector('.hud-top');if(!top)return;let el=top.querySelector('.gd47');const g=C47.guide;if(!g){if(el)el.remove();return}
  if(!el){el=document.createElement('div');el.className='gd47';el.innerHTML='<span></span><button aria-label="Thôi chỉ đường">✕</button>';el.querySelector('button').onclick=e=>{e.stopPropagation();guideEnd47('Đã tắt chỉ đường')};top.appendChild(el)}
  const tx=`🧭 ${g.e||''} ${g.n} · ${g.d!=null?Math.round(g.d)+' m':''}`;const s=el.firstChild;if(s.textContent!==tx)s.textContent=tx}

/* ---------- 22. Điểm hẹn: đặt chỗ gặp nhau, người ấy thấy vệt sáng ---------- */
function mpSet47(){const me=LV.me;if(!me)return need3D(mpSet47)();C47.mp={x:+me.x.toFixed(2),z:+me.z.toFixed(2),fl:me.fl||0,id:Date.now().toString(36),by:S.me,t:Date.now()};livePublish3D(true);sfx('open');haptic(12);
  toast(ptHere47()?`📍 Đã đặt điểm hẹn — ${charLabel(partner())} sẽ thấy vệt sáng chỉ đường`:'📍 Đã đặt điểm hẹn — khi người ấy vào nhà 3D sẽ thấy ngay')}
(function(){if(typeof liveData!=='function')return;const _ld=liveData;liveData=function(){const d=_ld();try{const m=C47.mp;if(m&&m.by===S.me&&Date.now()-m.t<30*60e3)d.mp47={x:m.x,z:m.z,fl:m.fl,id:m.id}}catch(e){}return d}})();
(function(){if(typeof applyRemote3D!=='function')return;const _ar=applyRemote3D;applyRemote3D=function(d,f){const r=_ar.apply(this,arguments);try{if(d&&d.w===partner()&&d.mp47&&d.mp47.id&&d.mp47.id!==C47.mpSeen){C47.mpSeen=d.mp47.id;C47.mp={...d.mp47,by:d.w,t:Date.now()};mpNote47()}}catch(e){}return r}})();
function mpNote47(){const w=W.wrap;if(!w||!C47.mp)return;let el=w.querySelector('.mp47n');if(!el){el=document.createElement('div');el.className='mp47n';w.appendChild(el)}
  el.innerHTML=`<span>📍 ${esc(charLabel(C47.mp.by))} hẹn gặp ở một chỗ</span><button class="btn sm" data-m="go">🧭 Đi</button><button class="btn ghost sm" data-m="x">✕</button>`;sfx('notify');haptic([15,60,15]);
  el.querySelector('[data-m=go]').onclick=e=>{e.stopPropagation();el.remove();const m=C47.mp;if(m)guide47({x:m.x,z:m.z,fl:m.fl,n:'điểm hẹn',e:'📍'})};el.querySelector('[data-m=x]').onclick=e=>{e.stopPropagation();el.remove()}}
function mpTick47(){const m=C47.mp,me=LV.me;if(!m||!me||!W.ready){if(C47.mpBeam)C47.mpBeam.visible=false;return}
  if(Date.now()-m.t>30*60e3){C47.mp=null;return}if(!C47.mpBeam)C47.mpBeam=beam47('#ffd166');const b=C47.mpBeam;b.visible=true;b.position.set(m.x,(m.fl||0)*F2Y,m.z);b.userData.col.material.opacity=.5+.15*Math.sin(W.t*2.5);
  const dm=Math.hypot(me.x-m.x,me.z-m.z),dp=ptHere47()?Math.hypot(LV.pt.x-m.x,LV.pt.z-m.z):99;
  if(dm<3.2&&dp<3.2){C47.mp=null;b.visible=false;toast('💞 Hai bạn đã gặp nhau ở điểm hẹn!');sfx('fanfare');haptic([20,50,20]);if(typeof onceDay==='function')onceDay('mp47',()=>{addCoins(15);toast('💞 Gặp nhau đúng hẹn +15 🪙')});const n=W.wrap&&W.wrap.querySelector('.mp47n');if(n)n.remove()}}

/* ---------- 23. Thanh la bàn chỉ hướng các địa điểm ---------- */
function places47(me){const now=performance.now();if(C47.plT&&now-C47.plT<1000&&C47.pl)return C47.pl;C47.plT=now;const L=[],seen=new Set();
  (W.inter||[]).forEach(i=>{try{if((i.fl||0)!==(me.fl||0)||!i.icon||(i.show&&!i.show()))return;const d=Math.hypot(i.x-me.x,i.z-me.z);if(d<3||d>45)return;L.push({x:i.x,z:i.z,icon:i.icon,d,i})}catch(e){}});
  L.sort((a,b)=>a.d-b.d);C47.pl=L.filter(p=>{if(seen.has(p.icon))return false;seen.add(p.icon);return true}).slice(0,7);return C47.pl}
const DIR47=[['B',Math.PI],['ĐB',Math.PI*.75],['Đ',Math.PI/2],['ĐN',Math.PI/4],['N',0],['TN',-Math.PI/4],['T',-Math.PI/2],['TB',-Math.PI*.75]];
function cmpTick47(){const w=W.wrap;if(!w||!LV.me)return;const on=c47('compass')&&!w.classList.contains('noui46');w.classList.toggle('cmp47on',on);let el=w.querySelector('.cmp47');if(!on){if(el)el.hidden=true;return}
  if(!el){el=document.createElement('div');el.className='cmp47';el.innerHTML='<div class="cmp47-c"></div><i class="cmp47-m"></i>';w.appendChild(el);C47.cmpPool=new Map()}el.hidden=false;
  const me=LV.me,c=el.firstChild,half=(el.clientWidth||300)/2,f=W.yaw+Math.PI,it=[],B=(x,z)=>Math.atan2(x-me.x,z-me.z);
  DIR47.forEach(([n,b],i)=>it.push({k:'d'+i,t:n,b,cl:n.length===1?'cd':'cs'}));
  ZONES.forEach(z=>{if(Math.hypot(z.x-me.x,z.z-me.z)>z.r)it.push({k:'z'+z.k,t:z.e,b:B(z.x,z.z),cl:'ci'})});
  places47(me).forEach((p,i)=>it.push({k:'p'+p.icon,t:p.icon,b:B(p.x,p.z),cl:'ci'}));
  if(ptHere47())it.push({k:'pt',t:'💞',b:B(LV.pt.x,LV.pt.z),cl:'ci cp'});if(C47.guide&&C47.guide.d>1)it.push({k:'g',t:'🧭',b:B(C47.guide.x,C47.guide.z),cl:'ci cg'});if(C47.mp)it.push({k:'mp',t:'📍',b:B(C47.mp.x,C47.mp.z),cl:'ci cg'});
  const pool=C47.cmpPool,seen=new Set();
  it.forEach(o=>{const rel=-wrapA47(o.b-f);if(Math.abs(rel)>Math.PI*.52)return;let e=pool.get(o.k);if(!e){e=document.createElement('span');c.appendChild(e);pool.set(o.k,e)}seen.add(o.k);if(e.textContent!==o.t)e.textContent=o.t;if(e.className!==o.cl)e.className=o.cl;
    e.style.transform=`translateX(${(half+rel/(Math.PI/2)*half).toFixed(1)}px)`;e.style.display=''});pool.forEach((e,k)=>{if(!seen.has(k)&&e.style.display!=='none')e.style.display='none'})}

/* ---------- 24. Mũi tên chỉ hướng người ấy khi ở xa / khuất màn hình ---------- */
function ptArrow47(){const w=W.wrap,me=LV.me;if(!w||!me)return;let el=w.querySelector('.pe47');
  if(!c47('ptarrow')||!ptHere47()||w.classList.contains('noui46')||W.edit){if(el)el.hidden=true;return}
  const p=LV.pt,d=Math.hypot(p.x-me.x,p.z-me.z),py=(p.y!=null?p.y:groundY(p.x,p.z,p.fl||0))+1.9,v=new THREE.Vector3(p.x,py,p.z).project(W.camera),R={w:w.clientWidth,h:w.clientHeight},behind=v.z>1;
  let sx=(v.x+1)/2*R.w,sy=(1-v.y)/2*R.h;const onS=!behind&&sx>28&&sx<R.w-28&&sy>70&&sy<R.h-70,sameFl=(p.fl||0)===(me.fl||0);
  if(onS&&d<20&&sameFl){if(el)el.hidden=true;return}
  if(!el){el=document.createElement('button');el.className='pe47';el.innerHTML='<i>➤</i><b>💞</b><span></span>';el.onclick=e=>{e.stopPropagation();guidePt47()};w.appendChild(el)}el.hidden=false;
  let px,qy,ang;
  if(onS){px=sx;qy=sy-6;ang=Math.PI/2}else{const x0=56,x1=R.w-86,y0=R.h*.3,y1=R.h-210,ccx=(x0+x1)/2,ccy=(y0+y1)/2;let dx=sx-ccx,dy=sy-ccy;if(behind){dx=-dx;dy=Math.abs(dy)+R.h*.5}const s=Math.min(Math.abs((x1-x0)/2/(dx||1e-6)),Math.abs(Math.max(20,(y1-y0)/2)/(dy||1e-6)));px=ccx+dx*s;qy=ccy+dy*s;ang=Math.atan2(dy,dx)}
  el.style.transform=`translate(${px.toFixed(0)}px,${qy.toFixed(0)}px) translate(-50%,-50%)`;el.firstChild.style.transform=`rotate(${ang.toFixed(2)}rad)`;el.lastChild.textContent=sameFl?Math.round(d)+' m':`Tầng ${(p.fl||0)+1}`}

/* ---------- 25. Bản đồ lớn nhìn từ trên cao: chạm để chỉ đường hoặc đi ngay ---------- */
function openBigMap47(){need3D(()=>openMap())()}
(function(){if(typeof openMap!=='function')return;const _o=openMap;openMap=function(){const r=_o.apply(this,arguments);tutHit47('map');try{if(W.ready&&LV.me)bigMap47(document.getElementById('sheetBody'))}catch(e){console.warn('bigmap',e)}return r}})();
function locked47(x,z){if(typeof VLT!=='undefined'&&z<VLT.z0+1)return '🗝️ Mật thất phải đi qua cổng — chỉ có thể chỉ đường';const zn=ZONES.find(q=>Math.hypot(q.x-x,q.z-z)<q.r&&['pond','beach','forest'].includes(q.k)&&!hasLand(q.k));return zn?`🔒 ${zn.n} chưa mua đất`:''}
function bigMap47(b){if(!b||b.querySelector('.bm47'))return;const me=LV.me,box=document.createElement('div');box.className='bm47';
  box.innerHTML=`<canvas></canvas><div class="bm47-t"><button data-z="in" aria-label="Phóng to">➕</button><button data-z="out" aria-label="Thu nhỏ">➖</button><button data-z="me" aria-label="Về chỗ tôi">🎯</button>${ptHere47()?'<button data-z="pt" aria-label="Tới người ấy">💞</button>':''}</div><div class="bm47-i mu sm">Kéo để xem, chạm một địa điểm để 🧭 chỉ đường hoặc ✨ đi ngay.</div>`;
  b.prepend(box);const cv=box.querySelector('canvas'),info=box.querySelector('.bm47-i'),dpr=Math.min(2,devicePixelRatio||1),Wd=Math.max(260,b.clientWidth||340),H=Math.round(Wd*.82);cv.style.width=Wd+'px';cv.style.height=H+'px';cv.width=Wd*dpr;cv.height=H*dpr;
  const V=C47.bm=C47.bm&&Date.now()-C47.bm.t<120000?{...C47.bm,t:Date.now()}:{cx:me.x,cz:me.z,s:Wd/120,t:Date.now()};let sel=null;
  const P=(x,z)=>[Wd/2+(x-V.cx)*V.s,H/2+(z-V.cz)*V.s],Q=(px,py)=>[V.cx+(px-Wd/2)/V.s,V.cz+(py-H/2)/V.s];
  const pts=()=>{const L=[];ZONES.forEach(z=>L.push({x:z.x,z:z.z,ic:z.e,n:z.n,zone:z}));(W.inter||[]).forEach(i=>{try{if((i.fl||0)!==0||!i.icon||(i.show&&!i.show()))return;if(L.some(q=>q.ic===i.icon&&Math.hypot(q.x-i.x,q.z-i.z)<4))return;L.push({x:i.x,z:i.z,ic:i.icon,n:String(i.label()).slice(0,34)})}catch(e){}});return L};const PL=pts();
  const draw=()=>{const x=cv.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);x.fillStyle='#a5d88f';x.fillRect(0,0,Wd,H);
    const rect=(r,f,s)=>{const [a,c]=P(r.x0,r.z0);x.fillStyle=f;x.fillRect(a,c,(r.x1-r.x0)*V.s,(r.z1-r.z0)*V.s);if(s){x.strokeStyle=s;x.lineWidth=1.5;x.strokeRect(a,c,(r.x1-r.x0)*V.s,(r.z1-r.z0)*V.s)}};
    {const [a,c]=P(-80,-80);x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=1;for(let g=-80;g<=140;g+=20){const [p1]=P(g,0),[,q1]=P(0,g);x.beginPath();x.moveTo(p1,0);x.lineTo(p1,H);x.stroke();x.beginPath();x.moveTo(0,q1);x.lineTo(Wd,q1);x.stroke()}}
    if(typeof bmDraw48==='function')try{bmDraw48(x,P,V.s)}catch(e){}
    ZONES.forEach(z=>{const [a,c]=P(z.x,z.z);x.fillStyle=z.k==='beach'?'rgba(244,213,141,.75)':z.k==='pond'?'rgba(79,195,247,.55)':z.k==='forest'?'rgba(46,125,50,.35)':'rgba(255,255,255,.28)';x.beginPath();x.arc(a,c,z.r*V.s,0,7);x.fill()});
    if(typeof CITY!=='undefined')rect(CITY,'rgba(176,184,196,.85)','rgba(90,100,115,.6)');if(typeof VLT!=='undefined')rect({x0:-VLT.x,x1:VLT.x,z0:VZ(VLT.n)-VLT.room/2,z1:VLT.z0},'rgba(93,74,82,.75)','#3b2f36');
    rect(POOL,'#4fc3f7');rect(HOUSE,'#f3e3c8','#8d6e63');if(typeof ANNEX!=='undefined')rect(ANNEX,'#f3e3c8','#8d6e63');
    x.strokeStyle='rgba(90,60,50,.55)';x.lineWidth=Math.max(1,V.s*.12);x.beginPath();(W.walls||[]).forEach(w=>{if(w.fl!==0)return;const [a,c]=P(w.x1,w.z1),[d,e]=P(w.x2,w.z2);if(Math.max(a,d)<0||Math.min(a,d)>Wd||Math.max(c,e)<0||Math.min(c,e)>H)return;x.moveTo(a,c);x.lineTo(d,e)});x.stroke();
    if(C47.guide){const [a,c]=P(me.x,me.z),[d,e]=P(C47.guide.x,C47.guide.z);x.setLineDash([6,5]);x.strokeStyle='#ff5f86';x.lineWidth=3;x.beginPath();x.moveTo(a,c);x.lineTo(d,e);x.stroke();x.setLineDash([])}
    const fs=V.s>2.2?16:V.s>1.3?13:11;x.font=`${fs}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;x.textAlign='center';x.textBaseline='middle';
    PL.forEach(p=>{if(!p.zone&&V.s<1.2)return;const [a,c]=P(p.x,p.z);if(a<-10||a>Wd+10||c<-10||c>H+10)return;if(sel===p){x.fillStyle='rgba(255,95,134,.35)';x.beginPath();x.arc(a,c,fs,0,7);x.fill()}x.fillText(p.ic,a,c);if(p.zone&&V.s<2.6){x.font='600 10px "Be Vietnam Pro",sans-serif';x.fillStyle='#2b1a30';x.fillText(p.n,a,c+fs*.9);x.font=`${fs}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`}});
    if(C47.mp){const [a,c]=P(C47.mp.x,C47.mp.z);x.fillText('📍',a,c-6)}
    if(ptHere47()&&(LV.pt.fl||0)===0){const [a,c]=P(LV.pt.x,LV.pt.z);x.fillStyle='#2b1a30';x.beginPath();x.arc(a,c,8,0,7);x.fill();x.font='10px sans-serif';x.fillText('💞',a,c+1)}
    {const [a,c]=P(me.x,me.z);x.save();x.translate(a,c);x.rotate(-me.ry+Math.PI);x.fillStyle='#e0446c';x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.moveTo(0,11);x.lineTo(8,-8);x.lineTo(0,-3);x.lineTo(-8,-8);x.closePath();x.fill();x.stroke();x.restore()}
    if(sel&&sel.free){const [a,c]=P(sel.x,sel.z);x.fillText('📌',a,c-8)}
    x.fillStyle='rgba(255,255,255,.9)';x.font='bold 13px sans-serif';x.fillText('B ⬆',24,16)};
  const pick=(px,py)=>{let best=null,bd=22;PL.forEach(p=>{if(!p.zone&&V.s<1.2)return;const [a,c]=P(p.x,p.z),d=Math.hypot(a-px,c-py);if(d<bd){bd=d;best=p}});return best};
  const show=p=>{sel=p;draw();if(!p){info.innerHTML='Kéo để xem, chạm một địa điểm để 🧭 chỉ đường hoặc ✨ đi ngay.';return}const d=Math.round(Math.hypot(p.x-me.x,p.z-me.z)),lk=locked47(p.x,p.z);
    info.innerHTML=`<div class="row" style="gap:6px;flex-wrap:wrap"><b>${p.ic||'📌'} ${esc(p.n||'Điểm đã chọn')}</b><span class="mu sm">${d} m</span><span class="sp"></span><button class="btn sm" data-g="go">🧭 Chỉ đường</button><button class="btn ghost sm" data-g="tp" ${lk?'disabled':''}>✨ Đi ngay</button></div>${lk?`<div class="mu sm">${lk}</div>`:''}`;
    info.querySelector('[data-g=go]').onclick=()=>{closeSheet();guide47({x:p.x,z:p.z,fl:0,n:p.n||'điểm đã chọn',e:p.ic||'📌'})};
    const tp=info.querySelector('[data-g=tp]');if(tp)tp.onclick=()=>{if(locked47(p.x,p.z))return;const m=LV.me,a=Math.atan2(m.x-p.x,m.z-p.z)||0,r=p.zone?(p.zone.k==='house'?0:3):1.6;m.fl=0;m.x=p.zone&&p.zone.k==='house'?-2.25:p.x+Math.sin(a)*r;m.z=p.zone&&p.zone.k==='house'?8:p.z+Math.cos(a)*r;m.y=groundY(m.x,m.z,0);W.target=null;closeSheet();livePublish3D(true);sfx('open');haptic(12)}};
  let drag=null;cv.style.touchAction='none';
  cv.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,cx:V.cx,cz:V.cz,m:false};cv.setPointerCapture(e.pointerId)};
  cv.onpointermove=e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>6)drag.m=true;if(drag.m){V.cx=drag.cx-dx/V.s;V.cz=drag.cz-dy/V.s;draw()}};
  cv.onpointerup=e=>{const d=drag;drag=null;if(!d||d.m)return;const r=cv.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top,p=pick(px,py);if(p)show(p);else{const [x,z]=Q(px,py);show({x,z,ic:'📌',n:'Điểm đã chọn',free:1})}};
  cv.onwheel=e=>{e.preventDefault();V.s=clamp(V.s*(e.deltaY>0?.85:1.18),.6,9);draw()};
  box.querySelectorAll('[data-z]').forEach(x=>x.onclick=()=>{const k=x.dataset.z;if(k==='in')V.s=clamp(V.s*1.35,.6,9);if(k==='out')V.s=clamp(V.s/1.35,.6,9);if(k==='me'){V.cx=me.x;V.cz=me.z}if(k==='pt'){closeSheet();guidePt47();return}draw()});
  draw()}

/* ================= GIAO DIỆN ================= */
/* ---------- 26. Bố cục nút tuỳ chỉnh: kéo thả, đổi cỡ ---------- */
function lk47(b){return b.dataset.h||(b.dataset.p47?'p:'+b.dataset.p47:'')}
function layApply47(){const w=W.wrap;if(!w)return;const L=ls.get('lay47',{}),sc=ls.get('hb47s',1);if(w.style.getPropertyValue('--hb47')!==String(sc))w.style.setProperty('--hb47',sc);
  w.querySelectorAll('.hud-tr .hb,.hud-br .hb').forEach(b=>{const o=L[lk47(b)],t=o?`${o[0]}px ${o[1]}px`:'';if(b.style.translate!==t)b.style.translate=t})}
function layEdit47(on){const w=W.wrap;if(!w)return need3D(()=>layEdit47(on))();w.classList.toggle('lay47e',on);let bar=w.querySelector('.lay47b');if(!on){if(bar)bar.remove();toast('📱 Đã lưu bố cục nút');return}
  if(!bar){bar=document.createElement('div');bar.className='lay47b';bar.innerHTML=`<b>📱 Kéo các nút tới chỗ đồng chí muốn</b><div class="row sm" style="gap:8px;flex-wrap:wrap"><label class="row sm" style="gap:6px">Cỡ nút <input type="range" min=".75" max="1.35" step=".05" value="${ls.get('hb47s',1)}" style="width:110px"></label><span class="sp"></span><button class="btn ghost sm" data-l="reset">↺ Mặc định</button><button class="btn sm" data-l="ok">✓ Xong</button></div>`;w.appendChild(bar);
    bar.querySelector('input').oninput=e=>{ls.set('hb47s',+e.target.value);layApply47()};bar.querySelector('[data-l=reset]').onclick=()=>{ls.set('lay47',{});ls.set('hb47s',1);bar.querySelector('input').value=1;layApply47()};bar.querySelector('[data-l=ok]').onclick=()=>layEdit47(false)}}
function layBind47(w){w.addEventListener('pointerdown',e=>{if(!w.classList.contains('lay47e'))return;const b=e.target.closest('.hud-tr .hb,.hud-br .hb');if(!b)return;e.stopPropagation();e.preventDefault();const k=lk47(b);if(!k)return;const o=ls.get('lay47',{})[k]||[0,0];C47.drag={b,k,x:e.clientX,y:e.clientY,o};try{b.setPointerCapture(e.pointerId)}catch(x){}},true);
  w.addEventListener('pointermove',e=>{const d=C47.drag;if(!d)return;e.stopPropagation();const nx=clamp(d.o[0]+e.clientX-d.x,-600,600),ny=clamp(d.o[1]+e.clientY-d.y,-900,900);d.b.style.translate=`${nx}px ${ny}px`;d.n=[Math.round(nx),Math.round(ny)]},true);
  const end=()=>{const d=C47.drag;if(!d)return;C47.drag=null;if(d.n){const L=ls.get('lay47',{});L[d.k]=d.n;ls.set('lay47',L)}};w.addEventListener('pointerup',end,true);w.addEventListener('pointercancel',end,true);
  w.addEventListener('click',e=>{if(w.classList.contains('lay47e')&&e.target.closest('.hud-tr .hb,.hud-br .hb')){e.stopPropagation();e.preventDefault()}},true)}

/* ---------- 27. Lối tắt: ghim tính năng hay dùng lên cột nút ---------- */
function pins47(){return (ls.get('pin47',[])||[]).slice(0,4)}
function pinsRender47(){const w=W.wrap;if(!w)return;const tr=w.querySelector('.hud-tr');if(!tr)return;const P=pins47(),key=P.join('|');if(tr.dataset.p47k===key&&tr.querySelectorAll('.pin47').length===P.length)return;tr.dataset.p47k=key;tr.querySelectorAll('.pin47').forEach(x=>x.remove());
  const IX=searchIndex();P.forEach(n=>{const it=IX.find(x=>x.n===n);if(!it)return;const b=document.createElement('button');b.className='hb pin47';b.dataset.p47=n;b.title=n;b.setAttribute('aria-label',n);b.textContent=it.e;
    b.onclick=e=>{e.stopPropagation();haptic(8);sfx('tap');const f=searchIndex().find(x=>x.n===n);if(f)f.f()};tr.appendChild(b)});layApply47()}
function openPins47(q=''){const IX=searchIndex(),P=pins47(),nq=norm44(q),L=IX.filter(x=>!nq||x.k.includes(nq)).slice(0,40);
  openSheet('⭐ Lối tắt của tôi',`<p class="mu sm" style="margin:0">Ghim tối đa 4 tính năng hay dùng — hiện thành nút ngay trên cột nút bên phải nhà 3D.</p>
    <div class="pin47l">${P.length?P.map(n=>{const it=IX.find(x=>x.n===n);return `<button class="btn ghost sm" data-un="${esc(n)}">${it?it.e:'⭐'} ${esc(n)} ✕</button>`}).join(''):'<span class="mu sm">Chưa ghim gì.</span>'}</div>
    <input id="pin47q" placeholder="Tìm tính năng để ghim…" value="${esc(q)}" autocomplete="off"><div class="ixg">${L.map(x=>`<button class="btn ghost" data-pin="${esc(x.n)}"><b style="font-size:24px">${x.e}</b>${esc(x.n)}${P.includes(x.n)?' ⭐':''}</button>`).join('')}</div>`,b=>{
    b.querySelectorAll('[data-un]').forEach(x=>x.onclick=()=>{ls.set('pin47',pins47().filter(n=>n!==x.dataset.un));pinsRender47();openPins47($('#pin47q').value)});
    b.querySelectorAll('[data-pin]').forEach(x=>x.onclick=()=>{const n=x.dataset.pin;let P=pins47();if(P.includes(n))P=P.filter(y=>y!==n);else{if(P.length>=4){toast('Tối đa 4 lối tắt — bỏ bớt một cái trước nhé');return}P.push(n);tutHit47('pin');toast(`⭐ Đã ghim ${n}`)}ls.set('pin47',P);pinsRender47();openPins47($('#pin47q').value)});
    const qi=$('#pin47q');let tm=0;qi.oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>{const v=qi.value;openPins47(v);const n=$('#pin47q');if(n){n.focus();n.setSelectionRange(v.length,v.length)}},250)}})}

/* ---------- 28. Hướng dẫn tân thủ từng bước có thưởng ---------- */
const TUT47=[['move','🕹️','Đi dạo 15 bước','Kéo ở nửa trái màn hình (hoặc phím W A S D) để đi',20],['jump','⤴️','Nhảy 3 lần','Bấm ⤴️ Nhảy — giữ lâu để nhảy cao hơn',20],['cam','🎥','Xoay camera','Kéo ở nửa phải màn hình, xoay hai ngón hoặc chụm để phóng to',20],
  ['sit','🪑','Ngồi lên ghế hoặc sofa','Chạm thẳng vào ghế — nhân vật tự đi tới và ngồi',30],['emo','😊','Thể hiện cảm xúc','Bấm 😊 Cảm xúc rồi chọn một biểu cảm',20],['map','🗺️','Mở bản đồ lớn','Bấm 🗺️ để xem toàn cảnh từ trên cao',20],
  ['guide','🧭','Đi theo vệt sáng chỉ đường','Trên bản đồ, chạm một địa điểm → 🧭 Chỉ đường rồi đi theo vệt sáng',40],['photo','📸','Chụp một tấm ảnh','Bấm ⋯ → 📸 Chụp ảnh, hoặc chạm 3 ngón vào màn hình',30],
  ['pin','⭐','Ghim một lối tắt','⋯ → ⭐ Lối tắt, ghim tính năng hay dùng',20],['pt','💞','Tương tác với người ấy','Lại gần người ấy, bấm 💞 rồi chọn ôm, nắm tay, nhảy…',50]];
function tut47(){let t=ls.get('tut47',null);if(!t){t={on:C47.vet?0:1,done:{},n:{}};ls.set('tut47',t)}return t}
function tutHit47(k,n=1){try{const t=tut47();if(!t.on||t.done[k])return;const st=TUT47.find(x=>x[0]===k);if(!st)return;const need=k==='jump'?3:1;t.n[k]=(t.n[k]||0)+n;if(t.n[k]<need){ls.set('tut47',t);tutChip47();return}
  t.done[k]=1;ls.set('tut47',t);addCoins(st[4]);sfx('coin');toast(`🎓 Xong: ${st[1]} ${st[2]} · +${st[4]} 🪙`);
  if(TUT47.every(x=>t.done[x[0]])){t.on=0;t.fin=1;ls.set('tut47',t);setTimeout(()=>{addCoins(100);sfx('fanfare');toast('🎓 Hoàn thành hướng dẫn tân thủ! Thưởng thêm 100 🪙')},1600)}tutChip47()}catch(e){}}
function tutChip47(){const w=W.wrap;if(!w)return;let el=w.querySelector('.tut47');const t=tut47();if(!t.on||w.classList.contains('noui46')||W.edit){if(el)el.hidden=true;return}const nx=TUT47.find(x=>!t.done[x[0]]);if(!nx){if(el)el.remove();return}
  if(!el){const top=w.querySelector('.hud-top');if(!top)return;el=document.createElement('div');el.className='tut47';el.innerHTML='<button class="t47b"></button><button class="t47x" aria-label="Ẩn hướng dẫn">✕</button>';el.querySelector('.t47b').onclick=e=>{e.stopPropagation();openTut47()};el.querySelector('.t47x').onclick=e=>{e.stopPropagation();const t=tut47();t.on=0;ls.set('tut47',t);el.remove();toast('Ẩn hướng dẫn — mở lại trong ⋯ → 🎓 Tân thủ')};top.appendChild(el)}
  el.hidden=false;const dn=TUT47.filter(x=>t.done[x[0]]).length,cnt=nx[0]==='jump'&&t.n.jump?` (${t.n.jump}/3)`:'',tx=`🎓 ${dn}/${TUT47.length} · ${nx[1]} ${nx[2]}${cnt}`;const b=el.firstChild;if(b.textContent!==tx)b.textContent=tx}
function openTut47(){const t=tut47();openSheet('🎓 Hướng dẫn tân thủ',`<p class="mu sm" style="margin:0">Làm lần lượt để quen điều khiển — mỗi bước có thưởng xu, xong hết thưởng thêm 100 🪙.</p>
  <div class="tut47l">${TUT47.map(([k,e,n,h,r])=>`<div class="row sm ${t.done[k]?'ok':''}"><b style="font-size:22px">${t.done[k]?'✅':e}</b><div style="flex:1"><b>${n}</b><div class="mu sm">${h}</div></div><span class="mu sm">+${r}🪙</span></div>`).join('')}</div>
  <div class="row"><button class="btn ghost sm" id="t47o">${t.on?'🙈 Ẩn khỏi màn hình':'👁️ Hiện trên màn hình'}</button><span class="sp"></span>${t.fin?'<span class="mu sm">🎉 Đã hoàn thành</span>':''}</div>`,()=>{
  $('#t47o').onclick=()=>{const t=tut47();t.on=t.on?0:1;if(t.fin&&t.on){t.done={};t.n={};t.fin=0}ls.set('tut47',t);closeSheet();tutChip47()}})}
function tutTick47(){const t=tut47();if(!t.on||!LV.me)return;const me=LV.me;if(C47.walked>12)tutHit47('move');if(me.act==='sit')tutHit47('sit');if(me.emoAnim&&W.t<(me.emoUntil||0)&&me.emoAnim!=='wave')tutHit47('emo');tutChip47()}
(function(){[['photoMode','photo'],['shot3D','photo'],['openIx3D','pt'],['doIx3D','pt'],['cycleCam','cam']].forEach(([f,k])=>{if(typeof window[f]!=='function')return;const _f=window[f];window[f]=function(){const r=_f.apply(this,arguments);tutHit47(k);return r}})})();

/* ---------- 29. Giữ nguyên vị trí cuộn khi quay lại danh sách ---------- */
(function(){const _o=openSheet;let sT=0;document.addEventListener('scroll',e=>{const s=e.target;if(!s||!s.classList||!s.classList.contains('sheet'))return;clearTimeout(sT);sT=setTimeout(()=>{try{const h=s.querySelector('.hd h2');if(!h||!s.isConnected)return;if(s.scrollTop>30)C47.scr.set(h.textContent,{y:s.scrollTop,t:Date.now()});else C47.scr.delete(h.textContent)}catch(x){}},120)},true);
  openSheet=function(){const r=_o.apply(this,arguments);try{if(c47('scroll')){const s=document.querySelector('#scrim .sheet'),h=s&&s.querySelector('.hd h2'),v=h&&C47.scr.get(h.textContent);if(v&&Date.now()-v.t<15*60e3)requestAnimationFrame(()=>{if(s.isConnected&&s.scrollHeight>v.y)s.scrollTop=v.y})}}catch(e){}return r}})();
(function(){if(typeof render!=='function')return;const _r=render;render=function(){const t0=C47.lastTab,se=document.scrollingElement;if(t0&&se)C47.tabScr[t0]=se.scrollTop;const r=_r.apply(this,arguments);
  try{if(S.tab!==t0){C47.lastTab=S.tab;const y=C47.tabScr[S.tab];if(c47('scroll')&&y&&S.tab!=='house')requestAnimationFrame(()=>{if(se.scrollHeight>y)se.scrollTop=y})}}catch(e){}return r}})();

/* ---------- 30. Bảng ⚡ Hiệu năng & điều khiển ---------- */
const T47=[['cull','🗺️ Chỉ vẽ khu đang thấy (ẩn vùng xa)'],['edge','🧱 Gộp viền tường thành 1 lần vẽ'],['npc','🐾 Giảm cập nhật thú ở xa'],['blob','🌑 Vật nhỏ không đổ bóng thật (nhẹ máy)'],['lazy','🖼️ Ảnh album thu nhỏ vừa màn hình'],['autoUpd','🔌 Tự tải bản mới khi đang sạc'],
  ['jumpHold','🦘 Giữ nút để nhảy cao hơn'],['tapix','🎯 Chạm đồ vật, biển để tự đi tới & dùng'],['magnet','🧲 Tự hút nhẹ về điểm tương tác'],['autorun','🏃 Tự chạy khi giữ một hướng lâu'],['slide','🛹 Lướt nhanh khi xuống dốc'],['twist','🤏 Xoay camera bằng 2 ngón'],['g3','🖐️ Chạm 3 ngón để chụp ảnh'],
  ['hapBump','📳 Rung khi va tường'],['hapCoin','📳 Rung khi nhận xu'],['compass','🧭 Thanh la bàn trên cùng'],['ptarrow','💞 Mũi tên chỉ người ấy khi ở xa'],['scroll','🧷 Nhớ vị trí cuộn danh sách']];
const SEL47=[['gfx','🎨 Mức đồ hoạ',[['auto','Tự động'],['low','Thấp'],['med','Vừa'],['high','Cao']]],['res','🔍 Độ phân giải',[['auto','Tự động'],['1','100%'],['.85','85%'],['.7','70%']]],
  ['cap','⏱️ Giới hạn khung hình',[['0','Không giới hạn'],['60','60 FPS'],['45','45 FPS'],['30','30 FPS']]],['vd','🌁 Tầm nhìn xa',[['near','Gần'],['med','Vừa'],['far','Xa']]],
  ['shadow','☀️ Bóng đổ',[['auto','Theo đồ hoạ'],['on','Luôn bật'],['off','Luôn tắt']]],['imgq','📷 Ảnh tải lên',Object.entries(IQ47).map(([k,v])=>[k,v[2]])],['walk','🚶 Tốc độ đi',[['norm','Bình thường'],['slow','Chậm (người mới)']]]];
function sel47v(k){return k==='gfx'?ls.get('gfx','auto'):String(c47(k,{res:'auto',cap:0,vd:'med',shadow:'auto',imgq:'bal',walk:'norm'}[k]))}
function perfHtml47(){const d=ls.get('gfx47det',null),fps=C47.fps?Math.round(C47.fps):0;
  return `<div class="card flat cfg47" style="display:flex;flex-direction:column;gap:8px"><h3 style="font-size:17px">⚡ Hiệu năng & điều khiển</h3>
    <p class="mu sm" style="margin:0">${d?`Máy: ${d.c} nhân · ${d.m} GB · ${esc((d.g||'').slice(0,46))} → tự chọn ${QN47[d.q]}`:'Chưa dò cấu hình máy'}${fps?` · đang ${fps} FPS, ${Math.round(resScale47()*100)}% phân giải`:''}</p>
    <div class="grid2">${SEL47.map(([k,n,o])=>`<div class="field"><label for="s47${k}">${n}</label><select id="s47${k}" data-s47="${k}">${o.map(([v,t])=>`<option value="${v}" ${sel47v(k)===String(v)?'selected':''}>${t}</option>`).join('')}</select></div>`).join('')}
      <div class="field"><label for="s47sens">🎚️ Độ nhạy xoay camera <b id="s47sv">${(+c47('sens',1)).toFixed(1)}×</b></label><input type="range" id="s47sens" min=".4" max="2" step=".1" value="${c47('sens',1)}"></div></div>
    ${T47.map(([k,n])=>`<label class="row sm" style="flex-wrap:nowrap"><input type="checkbox" data-c47="${k}" ${c47(k)?'checked':''} style="width:auto"> ${n}</label>`).join('')}
    <label class="row sm"><input type="checkbox" data-c47="invY" ${c47('invY',false)?'checked':''} style="width:auto"> 🔃 Đảo trục dọc khi xoay camera</label>
    <label class="row sm"><input type="checkbox" id="c47perf" ${ls.get('perf',false)?'checked':''} style="width:auto"> 📊 Hiện đồng hồ FPS & số lần vẽ</label>
    <div class="row" style="gap:6px;flex-wrap:wrap"><button class="btn ghost sm" data-b47="keys">⌨️ Phím tắt</button><button class="btn ghost sm" data-b47="lay">📱 Sắp xếp nút</button><button class="btn ghost sm" data-b47="pins">⭐ Lối tắt</button><button class="btn ghost sm" data-b47="tut">🎓 Tân thủ</button><button class="btn ghost sm" data-b47="det">🔎 Dò lại máy</button><button class="btn ghost sm" data-b47="clean">🧹 Dọn bộ nhớ</button></div>
    <p class="mu sm" style="margin:0">Phím: B bản đồ lớn · N chỉ đường tới người ấy · Ctrl+Z/Ctrl+Y hoàn tác khi sắp xếp nhà. Tay cầm: LB về sau lưng, RB cảm xúc, D-pad bản đồ/người ấy/nói/lối tắt.</p></div>`}
function bindPerf47(b){if(!b)return;b.querySelectorAll('[data-c47]').forEach(x=>x.onchange=e=>{const k=x.dataset.c47;ls.set('c47_'+k,e.target.checked);if(k==='cull')rcTick47();if(k==='blob')blobSh47();if(k==='compass'||k==='ptarrow'){cmpTick47();ptArrow47()}});
  b.querySelectorAll('[data-s47]').forEach(x=>x.onchange=e=>{const k=x.dataset.s47,v=e.target.value;if(k==='gfx'){if(typeof setQuality==='function')setQuality(v);else ls.set('gfx',v);return}ls.set('c47_'+k,k==='cap'?+v:v);
    if(k==='res'){C47.dyn=1;applyPR47()}if(k==='vd')vd47();if(k==='shadow'&&W.renderer)applyQuality()});
  const sr=b.querySelector('#s47sens');if(sr)sr.oninput=e=>{ls.set('c47_sens',+e.target.value);const v=b.querySelector('#s47sv');if(v)v.textContent=(+e.target.value).toFixed(1)+'×'};
  const pf=b.querySelector('#c47perf');if(pf)pf.onchange=e=>{ls.set('perf',e.target.checked);typeof perfSync==='function'&&perfSync()};
  b.querySelectorAll('[data-b47]').forEach(x=>x.onclick=()=>{const k=x.dataset.b47;if(k==='det'){if(W.renderer)redetect47();else toast('Mở nhà 3D trước để dò máy');return}if(k==='clean'){clean47();return}closeSheet();setTimeout(()=>{if(k==='keys')openKeys47();if(k==='lay')layEdit47(true);if(k==='pins')openPins47();if(k==='tut')openTut47()},80)})}
function openPerf47(){openSheet('⚡ Hiệu năng & điều khiển',perfHtml47(),b=>bindPerf47(b))}
(function(){if(typeof prefsHtml!=='function')return;const _h=prefsHtml,_b=bindPrefs;prefsHtml=function(){return perfHtml47()+_h()};bindPrefs=function(){const r=_b.apply(this,arguments);bindPerf47(document.getElementById('sheetBody'));return r}})();

/* ---------- 31. Menu ⋯, tìm kiếm, nút nhảy, phím ---------- */
(function(){const _h=hud;hud=function(k,e){if(k==='jump'){if(C47.jPass)C47.jPass=false;else if(performance.now()-C47.jDown<900)return}const r=_h(k,e);
  if(k==='more'){const g=document.querySelector('.sheet .ixg');if(g&&!g._c47){g._c47=1;[['🛰️','Bản đồ lớn (B)',openBigMap47],['🧭','Tới chỗ người ấy (N)',guidePt47],['📍','Hẹn gặp ở đây',mpSet47],['⭐','Lối tắt',()=>openPins47()],['📱','Sắp xếp nút',()=>layEdit47(true)],['⌨️','Phím tắt',openKeys47],['🎓','Tân thủ',openTut47],['⚡','Hiệu năng',openPerf47]].forEach(([em,n,f])=>{const b=document.createElement('button');b.className='btn ghost';b.innerHTML=`<b style="font-size:26px">${em}</b>${n}`;b.onclick=()=>{closeSheet();setTimeout(f,60)};g.appendChild(b)})}}
  return r}})();
(function(){if(typeof searchIndex!=='function')return;const _s=searchIndex;searchIndex=function(){const L=_s();[['🛰️','Bản đồ lớn & chỉ đường','ban do toan canh tren cao chi duong dich chuyen',need3D(()=>openMap())],['🧭','Chỉ đường tới người ấy','tim nguoi ay o dau mui ten',need3D(()=>guidePt47())],['📍','Hẹn gặp ở đây','diem hen gap nhau',need3D(()=>mpSet47())],
    ['⭐','Lối tắt của tôi','ghim tinh nang hay dung yeu thich',()=>openPins47()],['📱','Sắp xếp nút 3D','bo cuc keo tha co nut',need3D(()=>layEdit47(true))],['⌨️','Đổi phím tắt','ban phim phim may tinh',()=>openKeys47()],['🎓','Hướng dẫn tân thủ','nguoi moi nhiem vu huong dan',()=>openTut47()],
    ['⚡','Hiệu năng & điều khiển','do hoa fps phan giai bong suong mu tam nhin do nhay camera rung giat lag',()=>openPerf47()],['🧹','Dọn bộ nhớ đồ hoạ','giai phong ram nhe may',()=>clean47()]].forEach(([e,n,k,f])=>L.push({e,n,k:norm44(n+' '+k),f}));return L}})();

/* ---------- 32. Vòng cập nhật chung ---------- */
let t47a=0,t47b=0;
W.ticks.push(dt=>{if(!W.ready||!LV.me)return;try{
  fpsTick47();jumpTick47(dt);arTick47(dt);spdTick47(dt);tgtTick47(dt);guideTick47();mpTick47();
  t47a+=dt;if(t47a>.12){t47a=0;cmpTick47();ptArrow47()}
  t47b+=dt;if(t47b>.5){t47b=0;rcTick47();tutTick47();const w=W.wrap;if(w){wrapBind47(w);pinsRender47();layApply47();const cm=w.querySelector('.cmp47'),tr=w.querySelector('.hud-tr');if(cm&&tr&&tr.offsetLeft){const rr=Math.max(64,w.clientWidth-tr.offsetLeft+8)+'px';if(cm.style.right!==rr)cm.style.right=rr}}
    if(!C47.vdOk){C47.vdOk=1;vd47();if(C47.detMsg){const m=C47.detMsg;C47.detMsg=null;setTimeout(()=>toast(m),2600)}}if(performance.now()-(C47.blobT||0)>20000)blobSh47()}
}catch(e){if(!C47.err){C47.err=1;console.warn('ctl47',e)}}});
