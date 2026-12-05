/* ================= 4.30: ⚡ Hiệu năng · 🎨 Đồ hoạ · 🌦️ Thời tiết · 🎮 Điều khiển (các ý 1–80 đã chọn) =================
   ⚡ tự hạ đồ hoạ khi FPS thấp kéo dài · chế độ tiết kiệm pin bật tay · chi tiết theo khoảng cách (LOD) · không vẽ ngoài trời khi ở trong nhà
   ⚡ nén ảnh bề mặt khi đồ hoạ Thấp · đo thời gian khởi động · tìm đường chạy luồng riêng (Worker) · bóng đổ cập nhật thưa · chế độ máy yếu
   ⚡ trang chẩn đoán hiệu năng · khởi động lại đồ hoạ không tải lại trang
   🎨 cỏ & tán cây đung đưa theo gió · vệt bánh xe trên cát/tuyết · pháo hoa dịp lễ · sàn bóng TTTM · hạt bụi trong nắng · gói màu cả thế giới
   🌦️ giọt mưa trên màn khi ở ngoài trời · gió (cờ bay, cây nghiêng, diều, thuyền buồm) · tua nhanh/cố định giờ · bảng dự báo 5 ngày
   🌦️ thời tiết nơi người ấy · trang trí Tết/Trung thu/Noel/Valentine · NPC che ô, chạy trú mưa · gợi ý trang phục · thuỷ triều
   🌦️ thả diều · đêm rằm · âm thanh thiên nhiên · khoá thời tiết · đồng hồ & lịch âm · ve sầu, chuồn chuồn
   🎮 cử chỉ vuốt nhảy/ngồi/nằm · góc nhìn chéo khi xếp nhà · bảng phím tắt · khoá mục tiêu · nhảy qua vật thấp · ghi & đi lại đường · đi theo người ấy */
const G30={boot:[],lowT:0,lod:[],lodI:0,lodHid:0,lodT:0,frame:0,shPos:null,save0:null,farIn:0,farSaved:null,low0:null,setH:0,wind:{w:.25,d:.6},rec:null,ghost:null,kite:null,lock:null,fol:0,
  U:{uT:{value:0},uW:{value:.3}},sw:new WeakSet(),grass:null,tracks:[],holiK:'',holi:null,dust:null,flies:[],natT:0,moonT:0,umb:null,pal:'',fl:[],tide:[],gest:null,lastCar:null};
const G30D={autoLow:true,save:false,lod:true,inCull:true,tex:true,shadowT:true,low2d:false,path:true,sway:true,grass:true,tracks:true,holi:true,fwk:true,dust:true,mall:true,drops:true,wind:true,tide:true,nat:true,moon:true,clock:true,umb:true,bugs:true,gest:true,vault:true,lockBtn:true,fol:true,tip:true};
function g30(k){const v=ls.get('g30_'+k,null);return v==null?G30D[k]:v}
function g30s(k,v){ls.set('g30_'+k,v)}
function g30In3D(){return typeof S!=='undefined'&&S.tab==='house'&&typeof W!=='undefined'&&W.ready&&!document.hidden}
function g30Out(){const me=LV.me;return !!me&&!W.inHouse&&(me.fl||0)===0&&!(typeof W48!=='undefined'&&W48.inK)&&!(typeof vaultLight==='function'&&vaultLight())}
const g30H=()=>typeof gxHour==='function'?gxHour():new Date().getHours()+new Date().getMinutes()/60;

/* ---------- ⚡ đo thời gian khởi động ---------- */
(function bootW(){if(typeof W!=='undefined'&&W.ready&&typeof W48!=='undefined'&&W48.ready){const t=Math.round(performance.now()),L=ls.get('g30_bootL',[]);L.push({t,d:Date.now(),q:typeof quality==='function'?quality():''});while(L.length>12)L.shift();ls.set('g30_bootL',L);G30.bootMs=t;return}
  if(typeof S!=='undefined'&&S.tab==='house')setTimeout(bootW,250);else setTimeout(bootW,1500)})();

/* ---------- ⚡ tự hạ chất lượng khi FPS thấp kéo dài (kể cả khi đã chọn mức cố định) ---------- */
setInterval(()=>{try{if(!g30In3D()||typeof O8==='undefined'||(typeof LB!=='undefined'&&LB.open)){G30.lowT=0;return}
  const fps=O8.fps||60;G30.lowT=fps<22?G30.lowT+1:Math.max(0,G30.lowT-2);
  if(G30.lowT>=20&&g30('autoLow')&&ls.get('gfx','auto')!=='auto'&&quality()!=='low'){G30.lowT=0;const from=quality(),to=from==='high'?'med':'low';setQuality(to);
    g30Toast(`🔽 Máy chạy chậm (~${fps} FPS) — đã hạ đồ hoạ xuống ${to==='low'?'Thấp':'Vừa'}`,'↩️ Hoàn tác',()=>{setQuality(from);g30s('autoLow',false);toast('Đã trả lại mức cũ và tắt tự hạ')})}}catch(e){}},1000);
function g30Toast(msg,btn,fn){if(typeof o8Ask==='function')return o8Ask(msg,btn,fn);toast(msg)}

/* ---------- ⚡ chế độ tiết kiệm pin bật tay: 30 FPS, đồ hoạ thấp (tắt bóng), tầm nhìn gần ---------- */
(function(){if(typeof perfIdle!=='function')return;const _p=perfIdle;perfIdle=function(){if(g30('save')&&!(typeof W!=='undefined'&&(W.pano||W.rec)))return true;return _p.apply(this,arguments)}})();
function g30Save(on){g30s('save',on);if(on){G30.save0=ls.get('gfx','auto');ls.set('g30_save0',G30.save0);setQuality('low');toast('🔋 Đã bật tiết kiệm pin: 30 khung hình, đồ hoạ thấp, tầm nhìn gần')}
  else{const q=ls.get('g30_save0','auto');setQuality(q);toast('🔋 Đã tắt tiết kiệm pin')}}

/* ---------- ⚡ chi tiết theo khoảng cách (LOD): vật nhỏ ở xa tạm không vẽ ---------- */
function g30LodCollect(){if(!W.scene)return;const skip=new Set([W.meObj,W.ptObj].filter(Boolean)),L=[],v=new THREE.Vector3();
  W.scene.updateMatrixWorld();W.scene.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||!o.geometry)return;if(o.userData.dyn||o.material&&o.material.transparent)return;
    for(let p=o.parent;p&&p!==W.scene;p=p.parent){if(skip.has(p)||p.userData.dyn||p.userData.pet||p.userData.chr)return}
    const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();const e=o.matrixWorld.elements,s=Math.max(Math.hypot(e[0],e[1],e[2]),Math.hypot(e[4],e[5],e[6]),Math.hypot(e[8],e[9],e[10])),r=g.boundingSphere.radius*s;
    if(r<1.1)L.push({o,r,x:e[12],y:e[13],z:e[14]})});
  G30.lod.forEach(x=>{if(x.o.layers.mask===2)x.o.layers.mask=1});G30.lod=L;G30.lodI=0;
  setTimeout(()=>{G30.lod=G30.lod.filter(x=>{const e=x.o.matrixWorld.elements;return Math.abs(e[12]-x.x)+Math.abs(e[14]-x.z)<.05})},4000)}
function g30LodStep(){const L=G30.lod;if(!L.length)return;const on=g30('lod')&&!W.pano&&W.cam!=='fp',c=W.camera.position,q=quality(),D=(g30('low2d')?28:q==='high'?75:q==='med'?55:38)*(g30('save')?.8:1);
  const n=Math.min(L.length,450);let hid=G30.lodHid;for(let k=0;k<n;k++){const i=G30.lodI=(G30.lodI+1)%L.length,x=L[i],e=x.o.matrixWorld.elements;
    const d=Math.hypot(e[12]-c.x,e[13]-c.y,e[14]-c.z),far=on&&d>D*(x.r<.35?1:x.r<.7?1.7:2.6),m=far?2:1;if(x.o.layers.mask!==m){x.o.layers.mask=m;hid+=far?1:-1}}
  G30.lodHid=Math.max(0,hid)}

/* ---------- ⚡ ở trong nhà: không vẽ thế giới bên ngoài quá xa ---------- */
function g30Cull(){const cam=W.camera;if(!cam)return;const want=g30('inCull')&&W.inHouse&&!W.edit&&!W.pano;
  if(want){if(!G30.farIn){G30.farSaved=cam.far;G30.farIn=1}const f=Math.min(G30.farSaved||cam.far,42);if(cam.far!==f){cam.far=f;cam.updateProjectionMatrix()}}
  else if(G30.farIn){G30.farIn=0;if(cam.far<=42&&G30.farSaved){cam.far=G30.farSaved;cam.updateProjectionMatrix()}}}

/* ---------- ⚡ nén ảnh bề mặt khi đồ hoạ Thấp ---------- */
function g30Tex(){if(!g30('tex')||quality()!=='low'||!W.scene||G30.texDone===W.scene.children.length)return;G30.texDone=W.scene.children.length;let n=0;const seen=new Set();
  W.scene.traverse(o=>{const ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];ms.forEach(m=>['map','emissiveMap'].forEach(k=>{const t=m[k];if(!t||seen.has(t))return;seen.add(t);
    if(t.anisotropy>1){t.anisotropy=1;t.needsUpdate=true}const im=t.image;if(!im||t.userData.g30)return;const isImg=(typeof HTMLImageElement!=='undefined'&&im instanceof HTMLImageElement)||(typeof ImageBitmap!=='undefined'&&im instanceof ImageBitmap);
    const w=im.naturalWidth||im.width,h=im.naturalHeight||im.height;if(!isImg||!w||Math.max(w,h)<=512)return;const k2=512/Math.max(w,h),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*k2));c.height=Math.max(1,Math.round(h*k2));
    try{c.getContext('2d').drawImage(im,0,0,c.width,c.height);t.image=c;t.userData.g30=1;t.needsUpdate=true;n++}catch(e){}}))});G30.texN=(G30.texN||0)+n}

/* ---------- ⚡ bóng đổ cập nhật thưa (đồ hoạ Cao) ---------- */
function g30Shadow(){const r=W.renderer;if(!r||!r.shadowMap.enabled){if(r&&!r.shadowMap.autoUpdate)r.shadowMap.autoUpdate=true;return}
  if(!g30('shadowT')){r.shadowMap.autoUpdate=true;return}r.shadowMap.autoUpdate=false;G30.frame++;const me=LV.me,p=me?me.x+me.z*7:0,mv=G30.shPos==null||Math.abs(p-G30.shPos)>.02;G30.shPos=p;
  if(mv||G30.frame%2===0)r.shadowMap.needsUpdate=true}

/* ---------- ⚡ chế độ máy yếu: nhìn từ trên cao, tối giản ---------- */
function g30Low2d(on){g30s('low2d',on);if(on){ls.set('g30_l2q',ls.get('gfx','auto'));setQuality('low');toast('🪶 Chế độ máy yếu: nhìn từ trên cao, bớt chi tiết, đồ hoạ thấp')}else{setQuality(ls.get('g30_l2q','auto'));W.pitch=.45;W.dist=7;toast('Đã tắt chế độ máy yếu')}}
function g30Low2dTick(){if(!g30('low2d')||W.edit||W.cam==='fp'||!LV.me||LV.me.act==='car')return;W.pitch+=(1.22-W.pitch)*.15;if(W.dist<13)W.dist+=(15-W.dist)*.15}

/* ---------- ⚡ khởi động lại đồ hoạ nhẹ (không tải lại trang) ---------- */
function g30Restart(){const r=W.renderer;if(!r){toast('Mở Biệt thự 3D trước nhé');return}try{if(typeof o8Mem==='function')o8Mem(true)}catch(e){}
  const gl=r.getContext(),ext=gl&&gl.getExtension('WEBGL_lose_context');G30.lod.forEach(x=>x.o.layers.mask=1);G30.lodHid=0;
  if(!ext){try{applyQuality()}catch(e){}toast('🔄 Đã làm mới đồ hoạ');return}toast('🔄 Đang khởi động lại đồ hoạ…');ext.loseContext();setTimeout(()=>{try{ext.restoreContext()}catch(e){location.reload()}},400)}

/* ---------- ⚡ tìm đường chạy luồng riêng (Worker): tự đi vòng qua nhà, cây, tường ---------- */
function pf30Solve(d){const {w,h,g,s,t}=d,N=w*h,G=new Float32Array(N).fill(1e9),F=new Float32Array(N).fill(1e9),P=new Int32Array(N).fill(-1),C=new Uint8Array(N);
  const hx=i=>{const dx=Math.abs(i%w-t%w),dy=Math.abs((i/w|0)-(t/w|0));return Math.max(dx,dy)+.414*Math.min(dx,dy)},H=[];
  const push=i=>{H.push(i);let k=H.length-1;while(k>0){const p=(k-1)>>1;if(F[H[p]]<=F[H[k]])break;const z=H[p];H[p]=H[k];H[k]=z;k=p}};
  const pop=()=>{const r=H[0],l=H.pop();if(H.length){H[0]=l;let k=0;for(;;){const a=2*k+1,b=a+1;let m=k;if(a<H.length&&F[H[a]]<F[H[m]])m=a;if(b<H.length&&F[H[b]]<F[H[m]])m=b;if(m===k)break;const z=H[m];H[m]=H[k];H[k]=z;k=m}}return r};
  G[s]=0;F[s]=hx(s);push(s);let found=false,it=0;const D=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]];
  while(H.length&&it++<400000){const c=pop();if(c===t){found=true;break}if(C[c])continue;C[c]=1;const cx=c%w,cy=c/w|0;
    for(const [dx,dy,k] of D){const nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>=w||ny>=h)continue;const n=ny*w+nx;if(g[n]||C[n])continue;if(dx&&dy&&(g[cy*w+nx]||g[ny*w+cx]))continue;const ng=G[c]+k;if(ng<G[n]){G[n]=ng;F[n]=ng+hx(n);P[n]=c;push(n)}}}
  if(!found)return null;const path=[];for(let c=t;c>=0;c=P[c])path.push(c);path.reverse();
  const los=(a,b)=>{const ax=a%w,ay=a/w|0,bx=b%w,by=b/w|0,n=Math.max(Math.abs(bx-ax),Math.abs(by-ay))*2+1;for(let i=0;i<=n;i++){const x=Math.round(ax+(bx-ax)*i/n),y=Math.round(ay+(by-ay)*i/n);if(g[y*w+x])return false}return true};
  const out=[path[0]];let i=0;while(i<path.length-1){let j=path.length-1;while(j>i+1&&!los(path[i],path[j]))j--;out.push(path[j]);i=j}return out}
const PF30SRC='onmessage=e=>{let p=null;try{p=('+pf30Solve.toString()+')(e.data)}catch(x){}postMessage({id:e.data.id,p})}';
function pf30W(){if(G30.pfw!==undefined)return G30.pfw;try{const u=URL.createObjectURL(new Blob([PF30SRC],{type:'text/javascript'}));G30.pfw=new Worker(u);G30.pfw.onmessage=e=>pf30Done(e.data);G30.pfw.onerror=()=>{G30.pfw=null}}catch(e){G30.pfw=null}return G30.pfw}
function pf30Grid(sx,sz,tx,tz){let cs=.5;const pad=14,x0=Math.min(sx,tx)-pad,x1=Math.max(sx,tx)+pad,z0=Math.min(sz,tz)-pad,z1=Math.max(sz,tz)+pad;if((x1-x0)*(z1-z0)/(cs*cs)>170000)cs=1;if((x1-x0)*(z1-z0)/(cs*cs)>170000)return null;
  const w=Math.ceil((x1-x0)/cs),h=Math.ceil((z1-z0)/cs),g=new Uint8Array(w*h),inf=.38,mark=(ax,az,bx,bz)=>{const i0=Math.max(0,Math.floor((ax-x0)/cs)),i1=Math.min(w-1,Math.floor((bx-x0)/cs)),j0=Math.max(0,Math.floor((az-z0)/cs)),j1=Math.min(h-1,Math.floor((bz-z0)/cs));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)g[j*w+i]=1};
  const disk=(x,z,r)=>{if(x+r<x0||x-r>x1||z+r<z0||z-r>z1)return;const i0=Math.max(0,Math.floor((x-r-x0)/cs)),i1=Math.min(w-1,Math.floor((x+r-x0)/cs)),j0=Math.max(0,Math.floor((z-r-z0)/cs)),j1=Math.min(h-1,Math.floor((z+r-z0)/cs));
    for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const cx=x0+(i+.5)*cs,cz=z0+(j+.5)*cs;if((cx-x)*(cx-x)+(cz-z)*(cz-z)<=r*r)g[j*w+i]=1}};
  W.circles.concat(W.itemCircles||[]).forEach(c=>{if((c.fl||0)!==0)return;if(c.box){if(c.box.x1<x0||c.box.x0>x1||c.box.z1<z0||c.box.z0>z1)return;mark(c.box.x0-inf,c.box.z0-inf,c.box.x1+inf,c.box.z1+inf)}else disk(c.x,c.z,c.r+inf)});
  (W.walls||[]).forEach(wl=>{if(wl.fl!==0||(wl.gate!=null))return;const L=Math.hypot(wl.x2-wl.x1,wl.z2-wl.z1),n=Math.max(1,Math.ceil(L/(cs*.5)));for(let i=0;i<=n;i++)disk(wl.x1+(wl.x2-wl.x1)*i/n,wl.z1+(wl.z2-wl.z1)*i/n,.42)});
  const ix=(x,z)=>clamp(Math.floor((z-z0)/cs),0,h-1)*w+clamp(Math.floor((x-x0)/cs),0,w-1),s=ix(sx,sz),t=ix(tx,tz);
  [s,t].forEach(c=>{const cx=c%w,cy=c/w|0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const X=cx+i,Y=cy+j;if(X>=0&&Y>=0&&X<w&&Y<h)g[Y*w+X]=0}});return {w,h,g,s,t,x0,z0,cs}}
function pf30Los(G){const {w,g,s,t}=G,ax=s%w,ay=s/w|0,bx=t%w,by=t/w|0,n=Math.max(Math.abs(bx-ax),Math.abs(by-ay))*2+1;for(let i=0;i<=n;i++){const x=Math.round(ax+(bx-ax)*i/n),y=Math.round(ay+(by-ay)*i/n);if(g[y*w+x])return false}return true}
function pf30(tx,tz,cb){const me=LV.me;if(!g30('path')||!me||(me.fl||0)!==0||W.inHouse||me.act==='car'||me.act==='boat48'||Math.hypot(tx-me.x,tz-me.z)<4)return;
  const G=pf30Grid(me.x,me.z,tx,tz);if(!G||pf30Los(G))return;const id=(G30.pfId=(G30.pfId||0)+1),tg=W.target;G30.pfq={id,G,tg,cb,t:performance.now()};
  const wk=pf30W(),main=()=>{if(G30.pfq&&G30.pfq.id===id)pf30Done({id,p:pf30Solve(G)})};if(wk){const cp=new Uint8Array(G.g);wk.postMessage({w:G.w,h:G.h,g:cp,s:G.s,t:G.t,id},[cp.buffer]);setTimeout(main,1500)}else main()}
function pf30Done(r){const q=G30.pfq;if(!q||r.id!==q.id)return;G30.pfq=null;if(!r.p||W.target!==q.tg||!LV.me)return;const {G}=q,pts=r.p.slice(1,-1).map(c=>({x:G.x0+((c%G.w)+.5)*G.cs,z:G.z0+(((c/G.w)|0)+.5)*G.cs}));if(!pts.length)return;
  const fin=q.tg,cb=q.cb;let i=0;const step=()=>{if(i<pts.length){W.target=pts[i++];W.onArrive=step}else{W.target=fin;W.onArrive=cb||null}};G30.pfPts=pts.length;step()}
(function(){if(typeof walkTo!=='function')return;const _w=walkTo;walkTo=function(x,z,cb){const r=_w.apply(this,arguments);try{pf30(x,z,cb)}catch(e){}return r}})();

/* ---------- ⚡ trang chẩn đoán hiệu năng ---------- */
function openDiag30(){const I=(()=>{try{return W.renderer.info}catch(e){return null}})(),h=(typeof O8!=='undefined'&&O8.hist||[]).slice(-40),B=ls.get('g30_bootL',[]),q=typeof quality==='function'?quality():'?';
  const mx=Math.max(60,...h),bars=h.map(v=>`<i style="height:${Math.max(4,v/mx*100)}%" class="${v>=50?'ok':v>=28?'mid':'bad'}"></i>`).join('');
  const med=h.length?h.slice().sort((a,b)=>a-b)[h.length>>1]:0,tips=[];if(med&&med<28)tips.push('Hạ đồ hoạ xuống Thấp hoặc bật 🔋 Tiết kiệm pin');if(I&&I.render.calls>600)tips.push('Nhiều lần vẽ — giảm 🎚️ Mật độ thế giới (người, xe, động vật)');
  if(performance.memory&&performance.memory.usedJSHeapSize>600*1048576)tips.push('Bộ nhớ cao — bấm 🧹 Dọn bộ nhớ');if(B.length&&B[B.length-1].t>15000)tips.push('Khởi động chậm — lần sau mở sẽ nhanh hơn vì đã lưu sẵn bộ đồ hoạ');if(!tips.length)tips.push('Máy đang chạy tốt 👍');
  openSheet('📊 Chẩn đoán hiệu năng',`<div class="dg30"><div class="lbl">Khung hình 20 giây qua (trung bình ${med||'—'} FPS)</div><div class="sp30">${bars||'<span class="mu sm">Vào thế giới 3D vài giây để đo</span>'}</div>
    <table class="tb30"><tr><td>⚙️ Đồ hoạ</td><td>${({low:'Thấp',med:'Vừa',high:'Cao'})[q]||q}${g30('save')?' · 🔋 tiết kiệm pin':''}${g30('low2d')?' · 🪶 máy yếu':''}</td></tr>
    <tr><td>🎨 Lần vẽ/khung</td><td>${I?I.render.calls:'—'}</td></tr><tr><td>🔺 Tam giác</td><td>${I?(I.render.triangles/1000).toFixed(0)+'k':'—'}</td></tr>
    <tr><td>🧩 Hình · ảnh bề mặt</td><td>${I?I.memory.geometries+' · '+I.memory.textures:'—'}</td></tr><tr><td>🔭 Vật nhỏ ở xa đang ẩn</td><td>${G30.lodHid} / ${G30.lod.length}</td></tr>
    <tr><td>🧠 Bộ nhớ JS</td><td>${performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576)+' MB':'(trình duyệt không cho xem)'}</td></tr>
    <tr><td>🖥️ Độ nét</td><td>${W.renderer?W.renderer.getPixelRatio().toFixed(2)+'×':'—'} · ${navigator.hardwareConcurrency||'?'} nhân${navigator.deviceMemory?' · '+navigator.deviceMemory+' GB RAM':''}</td></tr>
    <tr><td>⏱️ Khởi động</td><td>${B.length?B.slice(-5).map(b=>(b.t/1000).toFixed(1)+'s').join(' · '):'—'}</td></tr><tr><td>🧭 Tìm đường</td><td>${G30.pfw?'Luồng riêng (Worker)':'Luồng chính'}</td></tr></table>
    <div class="lbl">💡 Gợi ý</div><ul class="sm" style="margin:0;padding-left:18px">${tips.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>
    <div class="row" style="gap:6px;flex-wrap:wrap"><button class="btn sm" data-d30="rs">🔄 Khởi động lại đồ hoạ</button><button class="btn ghost sm" data-d30="mem">🧹 Dọn bộ nhớ</button><button class="btn ghost sm" data-d30="cfg">⚙️ Tối ưu 4.30</button></div></div>`,()=>{
    document.querySelectorAll('.sheet [data-d30]').forEach(b=>b.onclick=()=>{const k=b.dataset.d30;if(k==='rs'){closeSheet();setTimeout(g30Restart,80)}if(k==='mem'&&typeof o8Mem==='function')o8Mem(false);if(k==='cfg'){closeSheet();setTimeout(openG30,60)}})})}

/* ---------- 🎨 gió: tán cây & cỏ đung đưa (một lần sửa vật liệu, chạy trên GPU) ---------- */
function g30SwayMat(m,amp){const k=m.uuid+amp;G30.swM=G30.swM||new Map();if(G30.swM.has(k))return G30.swM.get(k);const c=m.clone();c.userData.sway=1;
  c.onBeforeCompile=sh=>{sh.uniforms.uT=G30.U.uT;sh.uniforms.uW=G30.U.uW;sh.vertexShader='uniform float uT;uniform float uW;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  #ifdef USE_INSTANCING
  vec3 ip=vec3(instanceMatrix[3][0],instanceMatrix[3][1],instanceMatrix[3][2]);
  #else
  vec3 ip=vec3(0.);
  #endif
  float sw=sin(uT*1.7+ip.x*.37+ip.z*.29)+.35*sin(uT*3.1+ip.x*.9);float hk=max(0.,position.y+${amp>.5?'0.02':'0.7'});transformed.x+=sw*uW*${amp.toFixed(3)}*hk;transformed.z+=sw*uW*${(amp*.6).toFixed(3)}*hk;`)};
  c.customProgramCacheKey=()=>'sway430_'+amp;G30.swM.set(k,c);return c}
function g30SwayScan(){if(!W.scene||!g30('sway'))return;let n=0;W.scene.traverse(o=>{if(!o.isInstancedMesh||G30.sw.has(o)||o.userData.g30grass)return;G30.sw.add(o);const m=o.material;if(!m||Array.isArray(m)||!m.color||m.userData.sway)return;
    const t=o.geometry&&o.geometry.type||'';if(!/Sphere|Cone|Icosahedron|Dodecahedron|Octahedron/.test(t))return;const hsl={};m.color.getHSL(hsl);const green=hsl.h>.17&&hsl.h<.46&&hsl.s>.2,pink=(hsl.h>.88||hsl.h<.02)&&hsl.l>.7;if(!green&&!pink)return;
    o.material=g30SwayMat(m,.09);n++});G30.swN=(G30.swN||0)+n}
function g30Grass(){if(G30.grass||!g30('grass')||!W.scene)return;const N=quality()==='low'?260:quality()==='med'?520:900,geo=new THREE.ConeGeometry(.06,.42,3);geo.translate(0,.21,0);
  const mat=g30SwayMat(new THREE.MeshToonMaterial({color:'#ffffff',gradientMap:gradMap()}),1.1),im=new THREE.InstancedMesh(geo,mat,N);im.userData.g30grass=1;im.frustumCulled=false;im.castShadow=false;im.receiveShadow=true;
  const r=seeded(430),d=new THREE.Object3D(),col=new THREE.Color();let i=0,tries=0;const bad=(x,z)=>(x>HOUSE.x0-1.2&&x<HOUSE.x1+1.2&&z>HOUSE.z0-1.2&&z<HOUSE.z1+1.2)||(x>ANNEX.x0-1.2&&x<ANNEX.x1+1.2&&z>ANNEX.z0-1.2&&z<ANNEX.z1+1.2)||(x>POOL.x0-1.5&&x<POOL.x1+1.5&&z>POOL.z0-1.5&&z<POOL.z1+1.5)||(x>-4.4&&x<-.1&&z>5&&z<26)||(typeof groundY==='function'&&Math.abs(groundY(x,z,0))>.08);
  while(i<N&&tries++<N*8){const a=r()*Math.PI*2,R=8+r()*16,x=-2+Math.cos(a)*R*1.2,z=2+Math.sin(a)*R;if(bad(x,z))continue;const cx=x,cz=z;for(let k=0;k<3&&i<N;k++){d.position.set(cx+(r()-.5)*.5,0,cz+(r()-.5)*.5);d.rotation.set((r()-.5)*.3,r()*3,(r()-.5)*.3);const s=.7+r()*.8;d.scale.set(s,s*(.8+r()*.6),s);d.updateMatrix();im.setMatrixAt(i,d.matrix);
    col.setHSL(.24+r()*.08,.45+r()*.2,.32+r()*.14);im.setColorAt(i,col);i++}}
  im.count=i;im.instanceMatrix.needsUpdate=true;if(im.instanceColor)im.instanceColor.needsUpdate=true;W.scene.add(im);G30.grass=im}
function g30Wind(dt){const st=typeof GX!=='undefined'&&GX.storm,w0=st?1:W.weather==='rain'?.6:W.weather==='cloud'?.42:.25,gust=.15*Math.sin(W.t*.31)+.1*Math.sin(W.t*1.13);G30.wind.w+=(clamp(w0+gust*w0,0,1.2)-G30.wind.w)*Math.min(1,dt*.8);
  G30.wind.d=.6+Math.sin(W.t*.02)*.5;G30.U.uT.value=W.t;G30.U.uW.value=g30('sway')&&g30('wind')?G30.wind.w*(W.inHouse?.35:1):0;if(G30.grass)G30.grass.visible=g30('grass')&&!(typeof seasonNow==='function'&&seasonNow()==='snow');}
/* cờ bay */
function g30Flags(){if(!W.scene||G30.flT&&W.t-G30.flT<20)return;G30.flT=W.t;const L=[];W.scene.traverse(o=>{const f=o.userData&&o.userData.flag;if(f&&f.isObject3D){if(f.userData.ry0==null)f.userData.ry0=f.rotation.y;L.push(f)}});G30.fl=L}
function g30FlagStep(){if(!g30('wind'))return;const w=G30.wind.w;G30.fl.forEach((f,i)=>{f.rotation.y=f.userData.ry0+Math.sin(W.t*(3+w*4)+i)*(.12+w*.35);f.scale.x=1-Math.abs(Math.sin(W.t*5+i))*.12*w})}

/* ---------- 🎨 vệt bánh xe trên cát & tuyết ---------- */
function g30Tracks(dt){if(!g30('tracks'))return;const me=LV.me;if(me&&(me.act==='car'||me.act==='bike'||me.act==='moto')&&typeof surf46==='function'){const sf=surf46({x:me.x,z:me.z,fl:me.fl});
    if(sf){const l=G30.lastCar;if(!l||Math.hypot(me.x-l.x,me.z-l.z)>.45){const ry=l?Math.atan2(me.x-l.x,me.z-l.z):(me.ry||0);G30.lastCar={x:me.x,z:me.z};if(l)g30TrackAdd(me.x,me.z,ry,sf,me.act==='car'?.75:0)}}else G30.lastCar=null}else G30.lastCar=null;
  for(let i=G30.tracks.length-1;i>=0;i--){const t=G30.tracks[i];t.a+=dt;const k=t.a/24;if(k>=1){W.scene.remove(t.o);G30.tracks.splice(i,1);continue}t.o.material.opacity=.32*(1-k*k)}}
function g30TrackAdd(x,z,ry,sf,half){if(!G30.trG)G30.trG=new THREE.PlaneGeometry(.22,.5);const mk=dx=>{const m=new THREE.Mesh(G30.trG,new THREE.MeshBasicMaterial({color:sf==='snow'?'#8a97a8':'#7a5a3a',transparent:true,opacity:.32,depthWrite:false}));
    m.rotation.set(-Math.PI/2,0,ry);m.position.set(x+Math.cos(ry)*dx,.03+groundY(x,z,0),z-Math.sin(ry)*dx);m.renderOrder=1;W.scene.add(m);G30.tracks.push({o:m,a:0})};if(half)[-half,half].forEach(mk);else mk(0);
  while(G30.tracks.length>160){const t=G30.tracks.shift();W.scene.remove(t.o)}}

/* ---------- 🎨 trang trí & pháo hoa dịp lễ (tự theo lịch) ---------- */
function g30HoliK(){try{const s=typeof season==='function'?season():null;if(s&&['tet','val','tt','xmas'].includes(s.k))return s.k;const e=typeof curEvent==='function'?curEvent():null;if(e&&e.k==='ny')return 'ny'}catch(e){}return ''}
function g30Holi(){const k=g30('holi')?(ls.get('g30_holiF','')||g30HoliK()):'';if(k===G30.holiK)return;G30.holiK=k;if(G30.holi){W.scene.remove(G30.holi);G30.holi=null}if(!k)return;
  const g=new THREE.Group();g.name='holi430';const lan=(x,y,z,c)=>{const s=mesh(sph(.22,12,10),M(c,{emissive:c,emissiveIntensity:.55}),x,y,z,g);s.scale.y=1.2;mesh(cyl(.13,.13,.06,10),'#f0c040',x,y+.27,z,g);mesh(cyl(.13,.13,.06,10),'#f0c040',x,y-.27,z,g);const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:gxGlowT(),color:c,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));gl.scale.set(1.3,1.3,1);gl.position.set(x,y,z);g.add(gl);g.userData.glow=(g.userData.glow||[]).concat(gl)};
  const blossom=(x,z,c)=>{mesh(cyl(.12,.18,1.6,8),'#6b4532',x,.8,z,g);for(let i=0;i<7;i++){const a=i/7*Math.PI*2,r=.35+(i%2)*.25;mesh(sph(.42,10,8),c,x+Math.cos(a)*r,1.75+(i%3)*.18,z+Math.sin(a)*r,g)}mesh(sph(.5,10,8),c,x,2.05,z,g)};
  const spr=(e,x,y,z,s)=>{const p=emojiSprite(e,s);p.position.set(x,y,z);g.add(p);return p};
  if(k==='tet'){blossom(-6.4,8.2,'#ff9ec7');blossom(1.4,8.2,'#ffd23f');[-4.2,-.4].forEach(x=>lan(x,2.5,6.6,'#e63946'));spr('🧧',-2.25,3.1,6.4,.7);spr('🎆',-2.25,4.4,6.4,.9)}
  if(k==='tt'){[-6,-4.6,-3.2,-1.3,.1,1.5].forEach((x,i)=>{const p=spr(i%2?'🏮':'⭐',x,2.4+Math.sin(i)*.2,7.2,.55);p.userData.bob=i});spr('🌕',-2.25,4.2,7,.9);spr('🥮',1.4,.5,8,.6)}
  if(k==='xmas'){const x=-6.3,z=8.3;mesh(cyl(.15,.2,.6,8),'#6b4532',x,.3,z,g);[[1.3,1.4,.95],[1.05,1.2,1.75],[.75,1,2.45]].forEach(([r,h,y])=>mesh(cone(r,h,12),'#2b9348',x,y,z,g));
    const bc=['#ff4d6d','#ffd166','#4cc9f0','#ffffff'];for(let i=0;i<14;i++){const a=i*2.4,y=.8+i*.14,r=1.25-i*.07;mesh(sph(.09,8,6),M(bc[i%4],{emissive:bc[i%4],emissiveIntensity:.6}),x+Math.cos(a)*r,y,z+Math.sin(a)*r,g)}
    spr('⭐',x,3.25,z,.6);spr('🎁',x+.9,.3,z+.6,.5);spr('🎁',x-.8,.3,z+.7,.45);spr('⛄',1.5,.7,8.4,1.1)}
  if(k==='val'){for(let i=0;i<=8;i++){const a=Math.PI*i/8,p=spr(i%2?'💗':'🌹',-2.25+Math.cos(a)*1.6,.4+Math.sin(a)*2.6,8.2,.5);p.userData.bob=i}spr('💝',-2.25,3.4,8.2,.8)}
  if(k==='ny'){['🎉','🎊','✨'].forEach((e,i)=>spr(e,-5+i*3,2.6,7.6,.7))}
  W.scene.add(g);G30.holi=g}
function gxGlowT(){return typeof gxGlow==='function'?gxGlow('rgba(255,255,255,1)','rgba(255,255,255,.35)'):null}
function g30HoliStep(){const g=G30.holi;if(g){g.children.forEach(o=>{if(o.userData.bob!=null)o.position.y+=Math.sin(W.t*1.5+o.userData.bob)*.003});(g.userData.glow||[]).forEach(s=>s.visible=W.isNight)}
  if(!g30('fwk')||!G30.holiK||!W.isNight||!g30Out())return;const h=g30H();if(h<19.5||h>22.5)return;if(!G30.fwT||W.t-G30.fwT>28){G30.fwT=W.t;try{fireworks(3)}catch(e){}if(!G30.fwTold){G30.fwTold=1;toast('🎆 Pháo hoa mừng lễ đang bắn — ngắng lên trời nhé!')}}}

/* ---------- 🎨 sàn bóng phản chiếu trong TTTM ---------- */
function g30Mall(){if(!g30('mall')||G30.mallDone||typeof IN48==='undefined')return;const me=LV.me;if(!me||(me.fl||0)!==7||!W48||!W48.inK)return;G30.mallDone=1;try{
  const R=new THREE.WebGLCubeRenderTarget(128,{generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter}),cc=new THREE.CubeCamera(.5,80,R);cc.position.set(me.x,me.y+1.6,me.z);W.scene.add(cc);cc.update(W.renderer,W.scene);W.scene.remove(cc);
  let n=0;W.scene.traverse(o=>{if(!o.isMesh||!o.material||!o.material.map||o.userData.g30m)return;const e=o.matrixWorld.elements;if(Math.abs(e[12]-me.x)>40||Math.abs(e[14]-me.z)>40)return;
    if(o.geometry&&o.geometry.type==='PlaneGeometry'&&Math.abs(o.rotation.x+Math.PI/2)<.01&&o.material.isMeshToonMaterial){const m=new THREE.MeshPhongMaterial({map:o.material.map,envMap:R.texture,reflectivity:.22,shininess:90,specular:'#ffffff'});o.material=m;o.userData.g30m=1;n++}});G30.mallN=n}catch(e){}}

/* ---------- 🎨 hạt bụi lơ lửng trong nắng (trong nhà, ban ngày) ---------- */
function g30Dust(dt){const on=g30('dust')&&W.inHouse&&!W.isNight&&W.weather!=='rain'&&quality()!=='low';if(!on){if(G30.dust)G30.dust.visible=false;return}
  if(!G30.dust){const N=70,g=new THREE.BufferGeometry(),p=new Float32Array(N*3);for(let i=0;i<N*3;i++)p[i]=(Math.random()-.5)*6;g.setAttribute('position',new THREE.BufferAttribute(p,3));
    G30.dust=new THREE.Points(g,ptsMat(gxGlow('rgba(255,244,214,1)','rgba(255,230,180,.25)'),.09,true,{opacity:.65}));G30.dust.frustumCulled=false;W.scene.add(G30.dust)}
  const P=G30.dust,me=LV.me;P.visible=true;P.position.set(me.x,me.y+1.4,me.z);const a=P.geometry.attributes.position.array;for(let i=0;i<a.length;i+=3){a[i]+=Math.sin(W.t*.3+i)*dt*.05;a[i+1]+=Math.sin(W.t*.21+i*.7)*dt*.04-dt*.01;a[i+2]+=Math.cos(W.t*.27+i)*dt*.05;if(a[i+1]<-1.4)a[i+1]=1.4}P.geometry.attributes.position.needsUpdate=true}

/* ---------- 🎨 gói màu cả thế giới ---------- */
const PAL30=[['','🎨 Gốc'],['pastel','🍬 Pastel'],['neon','🌈 Neon'],['retro','📜 Cổ điển'],['film','🎞️ Phim'],['cool','❄️ Lạnh'],['warm','🌇 Ấm']];
const PALF30={pastel:'saturate(.72) brightness(1.08) contrast(.92)',neon:'saturate(1.65) contrast(1.12)',retro:'sepia(.38) saturate(.85) contrast(.95)',film:'contrast(1.1) saturate(.82) sepia(.12) brightness(.98)',cool:'hue-rotate(-12deg) saturate(.9) brightness(1.03)',warm:'sepia(.18) saturate(1.15) hue-rotate(-6deg)'};
function g30Pal(){const c=W.renderer&&W.renderer.domElement;if(!c)return;const k=ls.get('g30_pal','');if(G30.pal===k&&c.dataset.p30===k)return;G30.pal=k;c.dataset.p30=k;c.style.filter=PALF30[k]||''}

/* ---------- 🌦️ giọt mưa trên màn khi ở ngoài trời ---------- */
function g30Drops(){const g=W.wrap&&W.wrap.querySelector('.rainglass');if(!g)return;const out=g30('drops')&&W.weather==='rain'&&g30Out()&&!(LV.me&&LV.me.act==='car')&&W.cam!=='fp';
  if(out){g.hidden=false;g.classList.add('g30out')}else if(g.classList.contains('g30out')){g.classList.remove('g30out');if(!W.inHouse)g.hidden=true}}

/* ---------- 🌦️ ngày đêm: theo giờ thật · tua nhanh · cố định ---------- */
function g30Time(){if(typeof DEVX==='undefined')return;const m=ls.get('g30_time','real');if(m==='real'){if(G30.setH){DEVX.h=null;G30.setH=0;W.dlT=0}return}
  const h=m==='fast'?((Date.now()/60000)%24):+m;if(isNaN(h))return;DEVX.h=h;G30.setH=1}

/* ---------- 🌦️ khoá thời tiết yêu thích ---------- */
function g30Lock(){const k=ls.get('g30_wlock','');if(!k){if(G30.wl){G30.wl=0;try{const r2=seeded(Number(todayKey().replace(/-/g,'')));W.weather=r2()<.25?'rain':r2()<.4?'cloud':'sun';if(typeof GX!=='undefined')GX.realStorm=false;if(ls.get('realWx',false)&&typeof realWx==='function')realWx()}catch(e){}W.dlT=0}return}
  G30.wl=1;const w=k==='storm'?'rain':k;if(W.weather!==w){W.weather=w;W.dlT=0}if(typeof GX!=='undefined')GX.realStorm=k==='storm'}
(function(){if(typeof applyRealWx!=='function')return;const _a=applyRealWx;applyRealWx=function(){if(ls.get('g30_wlock',''))return;return _a.apply(this,arguments)}})();

/* ---------- 🌦️ lịch âm (thuật toán Hồ Ngọc Đức, múi giờ +7) ---------- */
const LN30=(()=>{const PI=Math.PI,I=Math.floor;
  const jd=(d,m,y)=>{const a=I((14-m)/12),yy=y+4800-a,mm=m+12*a-3;let j=d+I((153*mm+2)/5)+365*yy+I(yy/4)-I(yy/100)+I(yy/400)-32045;if(j<2299161)j=d+I((153*mm+2)/5)+365*yy+I(yy/4)-32083;return j};
  const nm=k=>{const T=k/1236.85,T2=T*T,T3=T2*T,dr=PI/180;let J=2415020.75933+29.53058868*k+.0001178*T2-.000000155*T3;J+=.00033*Math.sin((166.56+132.87*T-.009173*T2)*dr);
    const M=359.2242+29.10535608*k-.0000333*T2-.00000347*T3,Mp=306.0253+385.81691806*k+.0107306*T2+.00001236*T3,F=21.2964+390.67050646*k-.0016528*T2-.00000239*T3;
    let C=(.1734-.000393*T)*Math.sin(M*dr)+.0021*Math.sin(2*dr*M);C=C-.4068*Math.sin(Mp*dr)+.0161*Math.sin(dr*2*Mp);C=C-.0004*Math.sin(dr*3*Mp);C=C+.0104*Math.sin(dr*2*F)-.0051*Math.sin(dr*(M+Mp));
    C=C-.0074*Math.sin(dr*(M-Mp))+.0004*Math.sin(dr*(2*F+M));C=C-.0004*Math.sin(dr*(2*F-M))-.0006*Math.sin(dr*(2*F+Mp));C=C+.0010*Math.sin(dr*(2*F-Mp))+.0005*Math.sin(dr*(2*Mp+M));
    const dt=T<-11?.001+.000839*T+.0002261*T2-.00000845*T3-.000000081*T*T3:-.000278+.000265*T+.000262*T2;return J+C-dt};
  const NM=(k,tz)=>I(nm(k)+.5+tz/24);
  const sl=j=>{const T=(j-2451545)/36525,T2=T*T,dr=PI/180,M=357.5291+35999.0503*T-.0001559*T2-.00000048*T*T2,L0=280.46645+36000.76983*T+.0003032*T2;let DL=(1.9146-.004817*T-.000014*T2)*Math.sin(dr*M);DL+=(.019993-.000101*T)*Math.sin(dr*2*M)+.00029*Math.sin(dr*3*M);let L=(L0+DL)*dr;L-=PI*2*I(L/(PI*2));return L};
  const SL=(d,tz)=>I(sl(d-.5-tz/24)/PI*6);
  const m11=(y,tz)=>{const k=I((jd(31,12,y)-2415021)/29.530588853);let n=NM(k,tz);if(SL(n,tz)>=9)n=NM(k-1,tz);return n};
  const lo=(a11,tz)=>{const k=I((a11-2415021.076998695)/29.530588853+.5);let last=0,i=1,arc=SL(NM(k+i,tz),tz);do{last=arc;i++;arc=SL(NM(k+i,tz),tz)}while(arc!==last&&i<14);return i-1};
  return (d=new Date(),tz=7)=>{const dd=d.getDate(),mm=d.getMonth()+1,yy=d.getFullYear(),dn=jd(dd,mm,yy),k=I((dn-2415021.076998695)/29.530588853);let ms=NM(k+1,tz);if(ms>dn)ms=NM(k,tz);
    let a11=m11(yy,tz),b11=a11,ly;if(a11>=ms){ly=yy;a11=m11(yy-1,tz)}else{ly=yy+1;b11=m11(yy+1,tz)}const ld=dn-ms+1,diff=I((ms-a11)/29);let leap=0,lm=diff+11;
    if(b11-a11>365){const l=lo(a11,tz);if(diff>=l){lm=diff+10;if(diff===l)leap=1}}if(lm>12)lm-=12;if(lm>=11&&diff<4)ly-=1;return {d:ld,m:lm,y:ly,leap}}})();
const CAN30=['Canh','Tân','Nhâm','Quý','Giáp','Ất','Bính','Đinh','Mậu','Kỷ'],CHI30=['Thân','Dậu','Tuất','Hợi','Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi'];
const lunStr30=(L=LN30())=>`${L.d}/${L.m}${L.leap?' nhuận':''} âm lịch · năm ${CAN30[L.y%10]} ${CHI30[L.y%12]}`;

/* ---------- 🌦️ đồng hồ trong game + đi theo người ấy (dưới bản đồ nhỏ) ---------- */
const WXI30={sun:'☀️',cloud:'☁️',rain:'🌧️',storm:'⛈️',snow:'❄️'};
function g30WxNow(){return typeof GX!=='undefined'&&GX.storm?'storm':(typeof seasonNow==='function'&&seasonNow()==='snow'&&W.weather!=='sun')?'snow':W.weather||'sun'}
function g30Hud(){const h=W.wrap&&W.wrap.querySelector('#hud428');if(!h)return;let c=h.querySelector('.clk430'),f=h.querySelector('.fol430');
  if(!c){c=document.createElement('button');c.className='hb428 clk430';c.setAttribute('aria-label','Giờ, lịch âm & dự báo thời tiết');c.onclick=e=>{e.stopPropagation();openWx30()};h.appendChild(c)}
  if(!f){f=document.createElement('button');f.className='hb428 fol430';f.setAttribute('aria-label','Đi theo người ấy');f.textContent='👣';f.onclick=e=>{e.stopPropagation();g30Follow(!G30.fol)};h.appendChild(f)}
  c.hidden=!g30('clock')||W.edit;if(!c.hidden){const hh=g30H(),t=`${String(Math.floor(hh)).padStart(2,'0')}:${String(Math.floor(hh%1*60)).padStart(2,'0')}`,L=G30.lun||(G30.lun=LN30()),s=`${WXI30[g30WxNow()]||''} ${t} · ${L.d}/${L.m} ÂL${ls.get('g30_time','real')!=='real'?' ⏩':''}`;if(c.textContent!==s)c.textContent=s}
  const here=typeof ptHere46==='function'&&ptHere46();f.hidden=!g30('fol')||!here||W.edit;f.classList.toggle('on',!!G30.fol);if(!here&&G30.fol)g30Follow(false,true)}
setInterval(()=>{G30.lun=LN30()},60e3);
function g30Follow(on,quiet){G30.fol=on?1:0;if(!quiet)toast(on?'👣 Đang đi theo người ấy — chạm cần điều khiển để dừng':'👣 Đã thôi đi theo');if(!on&&W.target&&W.target.fol30){W.target=null}}
function g30FolStep(){if(!G30.fol)return;const me=LV.me,pt=LV.pt;if(!me||!pt){G30.fol=0;return}if(W.joy&&W.joy.active&&Math.hypot(W.joy.x,W.joy.y)>.2){g30Follow(false);return}
  if((pt.fl||0)!==(me.fl||0)||me.act==='car'){return}const d=Math.hypot(pt.x-me.x,pt.z-me.z);if(d>40){g30Follow(false);toast('👣 Người ấy ở xa quá — dùng ✨ Dịch chuyển tới người ấy nhé');return}
  if(d>2.4){const a=Math.atan2(me.x-pt.x,me.z-pt.z),t={x:pt.x+Math.sin(a)*1.4,z:pt.z+Math.cos(a)*1.4,fol30:1};if(!W.target||W.target.fol30||Math.hypot(W.target.x-t.x,W.target.z-t.z)>.8){if(me.act&&typeof standUp==='function')standUp();W.target=t;W.onArrive=null}}}

/* ---------- 🌦️ bảng dự báo 5 ngày · thời tiết nơi người ấy · gợi ý trang phục ---------- */
function wxDay30(d){const key=d.toISOString().slice(0,10),r2=seeded(Number(key.replace(/-/g,''))),w=r2()<.25?'rain':r2()<.4?'cloud':'sun',r3=seeded(Number(key.replace(/-/g,''))+77);return w==='rain'&&r3()<.4?'storm':w}
function wxTip30(w,t){const cold=t!=null?t<18:(typeof seasonNow==='function'&&seasonNow()==='snow'),hot=t!=null?t>=31:(typeof seasonNow==='function'&&seasonNow()==='firefly'&&w==='sun');
  if(w==='storm')return '⛈️ Giông: ở trong nhà, mặc ấm, tránh ra biển';if(w==='rain')return cold?'🧥 Mưa lạnh: áo khoác, ủng, nhớ mang ô ☂️':'☂️ Trời mưa: mang ô, áo mưa, dép chống trượt';
  if(cold)return '🧣 Trời lạnh: áo len, khăn quàng, mũ len';if(hot)return '👕 Trời nóng: áo phông, quần short, mũ, kính râm, uống nhiều nước';return '👗 Trời dễ chịu: áo sơ mi, váy nhẹ, giày thể thao'}
function g30WxShare(){const c=ls.get('realWxC',null);if(!c||!ls.get('realWx',false)||typeof setState!=='function')return;const old=((S.state||{}).wx430||{})[S.me];if(old&&old.t===c.t)return;
  if(Date.now()-(G30.wxPub||0)<10*60e3)return;G30.wxPub=Date.now();setState({wx430:{[S.me]:{w:c.w,temp:c.temp,t:c.t}}})}
async function wxReal30(){const ll=ls.get('g30_ll',null);if(!ll)return null;const c=ls.get('g30_fc',null);if(c&&Date.now()-c.t<3*3600e3)return c;
  try{const j=await(await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${ll[0]}&longitude=${ll[1]}&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=5&timezone=auto`)).json();
    const m=wc=>wc>=95?'storm':(wc>=51&&wc<=67)||(wc>=80&&wc<=82)?'rain':(wc>=71&&wc<=77)||wc===85||wc===86?'snow':wc>=2?'cloud':'sun';const r={t:Date.now(),d:j.daily.time.map((d,i)=>({d,w:m(j.daily.weather_code[i]),hi:Math.round(j.daily.temperature_2m_max[i]),lo:Math.round(j.daily.temperature_2m_min[i])}))};ls.set('g30_fc',r);return r}catch(e){return null}}
async function openWx30(){const dn=['CN','T2','T3','T4','T5','T6','T7'],days=[0,1,2,3,4].map(i=>{const d=new Date(Date.now()+i*864e5);return {d,w:i===0?g30WxNow():wxDay30(d)}}),c=ls.get('realWxC',null),pt=(((S.state||{}).wx430)||{})[S.partner||''],L=LN30();
  const lock=ls.get('g30_wlock',''),tm=ls.get('g30_time','real'),moon=typeof moonPhase==='function'?moonPhase():null;
  const body=(fc)=>`<div class="wx30"><div class="wx30h"><b style="font-size:26px">${WXI30[days[0].w]}</b><div><b>${dn[days[0].d.getDay()]} ${days[0].d.toLocaleDateString('vi-VN')}</b><div class="mu sm">🌙 ${esc(lunStr30(L))}${moon?` · trăng sáng ${Math.round(moon.ill*100)}%`:''}</div></div></div>
    <div class="lbl">🎮 Thời tiết trong game 5 ngày</div><div class="fc30">${days.map(x=>`<div><span>${x===days[0]?'Nay':dn[x.d.getDay()]}</span><b>${WXI30[x.w]}</b></div>`).join('')}</div>
    ${fc?`<div class="lbl">📍 Nơi đồng chí ở (dự báo thật)</div><div class="fc30">${fc.d.map((x,i)=>`<div><span>${i?dn[new Date(x.d).getDay()]:'Nay'}</span><b>${WXI30[x.w]}</b><small>${x.lo}–${x.hi}°</small></div>`).join('')}</div>`:''}
    ${c?`<p class="sm" style="margin:0">🌡️ Bên mình: ${WXI30[c.w]} ${c.temp}°C</p>`:''}${pt?`<p class="sm" style="margin:0">💞 Bên người ấy: ${WXI30[pt.w]||''} ${pt.temp}°C <span class="mu">(${new Date(pt.t).toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'})})</span></p>`:''}
    <div class="card flat" style="padding:8px 10px"><b class="sm">👗 Gợi ý trang phục hôm nay</b><div class="sm">${esc(wxTip30(c&&ls.get('realWx',false)?c.w:days[0].w,c&&ls.get('realWx',false)?c.temp:null))}</div><button class="btn ghost sm" data-w30="ward" style="margin-top:6px">👗 Mở tủ đồ</button></div>
    <div class="lbl">🔒 Khoá thời tiết</div><div class="g-chips">${[['','🎲 Tự nhiên'],['sun','☀️ Nắng'],['cloud','☁️ Mây'],['rain','🌧️ Mưa'],['storm','⛈️ Giông']].map(([k,n])=>`<button class="chip ${lock===k?'on':''}" data-wl="${k}">${n}</button>`).join('')}</div>
    <div class="lbl">⏱️ Ngày đêm trong game</div><div class="g-chips">${[['real','🕐 Giờ thật'],['fast','⏩ Tua nhanh (1 ngày = 24 phút)'],['7','🌅 Sáng'],['12','☀️ Trưa'],['17.6','🌇 Hoàng hôn'],['21','🌙 Đêm']].map(([k,n])=>`<button class="chip ${tm===k?'on':''}" data-tm="${k}">${n}</button>`).join('')}</div>
    <div class="row" style="gap:6px;flex-wrap:wrap">${ls.get('realWx',false)?'':'<button class="btn ghost sm" data-w30="real">🌡️ Bật thời tiết theo nơi ở thật</button>'}<button class="btn ghost sm" data-w30="fc">📍 Dự báo thật 5 ngày</button></div>
    <p class="mu sm" style="margin:0">Dự báo thật lấy từ Open-Meteo theo vị trí máy (chỉ lưu trên máy). Người ấy chỉ thấy nhiệt độ & trời nắng/mưa của đồng chí, không thấy vị trí.</p></div>`;
  openSheet('🌤️ Thời tiết & lịch',body(null),bindWx30);const fc=await wxReal30();if(fc&&document.querySelector('.sheet .wx30')){document.querySelector('.sheet .wx30').outerHTML=body(fc);bindWx30()}}
function bindWx30(){const B=document.querySelector('.sheet .wx30');if(!B)return;B.querySelectorAll('[data-wl]').forEach(b=>b.onclick=()=>{ls.set('g30_wlock',b.dataset.wl);g30Lock();try{dayLight()}catch(e){}toast(b.dataset.wl?'🔒 Đã khoá thời tiết':'🎲 Thời tiết tự nhiên trở lại');openWx30()});
  B.querySelectorAll('[data-tm]').forEach(b=>b.onclick=()=>{ls.set('g30_time',b.dataset.tm);g30Time();W.dlT=0;openWx30()});
  B.querySelectorAll('[data-w30]').forEach(b=>b.onclick=()=>{const k=b.dataset.w30;if(k==='ward'){closeSheet();setTimeout(()=>openWardrobe(),60)}
    if(k==='real'){ls.set('realWx',true);if(typeof realWx==='function')realWx(true);setTimeout(openWx30,1500)}
    if(k==='fc'){if(!navigator.geolocation){toast('Máy không hỗ trợ vị trí');return}toast('📍 Đang lấy vị trí…');navigator.geolocation.getCurrentPosition(p=>{ls.set('g30_ll',[+p.coords.latitude.toFixed(2),+p.coords.longitude.toFixed(2)]);ls.set('g30_fc',null);openWx30()},()=>toast('Cần cho phép vị trí để xem dự báo thật'),{timeout:10000,maximumAge:3600e3})}})}

/* ---------- 🌦️ người đi đường che ô, đi nhanh khi mưa ---------- */
function g30Umb(){const P=typeof LF48!=='undefined'&&LF48.pm;if(!P)return;const rain=g30('umb')&&W.weather==='rain';
  if(!G30.umb&&rain){const g=new THREE.Group(),N=P.N,top=new THREE.InstancedMesh(cone(.55,.3,10),M('#ffffff'),N),st=new THREE.InstancedMesh(cyl(.02,.02,.6,5),M('#333333'),N);top.frustumCulled=st.frustumCulled=false;
    const C=['#e63946','#ffb703','#457b9d','#2a9d8f','#ff8fab','#6a4c93','#06d6a0'];for(let i=0;i<N;i++)top.setColorAt(i,new THREE.Color(C[i%C.length]));top.instanceColor.needsUpdate=true;g.add(top,st);g.userData.dyn=1;W.scene.add(g);G30.umb={g,top,st}}
  if(!G30.umb)return;G30.umb.g.visible=rain;LF48.peds.forEach(p=>{if(p.v0==null)p.v0=p.v;p.v=rain?p.v0*1.35:p.v0});if(!rain)return;
  const m=new THREE.Matrix4(),v=new THREE.Vector3(),q=new THREE.Quaternion(),s=new THREE.Vector3(1,1,1),d=new THREE.Object3D(),U=G30.umb;
  for(let i=0;i<P.N;i++){P.head.getMatrixAt(i,m);m.decompose(v,q,s);d.position.set(v.x+.12,v.y+.72,v.z);d.rotation.set(0,0,.12);d.scale.set(1,1,1);d.updateMatrix();U.top.setMatrixAt(i,d.matrix);d.position.y-=.3;d.updateMatrix();U.st.setMatrixAt(i,d.matrix)}
  U.top.count=U.st.count=P.head.count;U.top.instanceMatrix.needsUpdate=U.st.instanceMatrix.needsUpdate=true}

/* ---------- 🌦️ thuỷ triều ở bãi biển ---------- */
function g30Tide(){if(!g30('tide')||typeof W48==='undefined'||!W48.seaMat)return;if(!G30.tide.length&&!G30.tideScan){G30.tideScan=1;W.scene.traverse(o=>{if(o.isMesh&&o.material===W48.seaMat)G30.tide.push({o,y:o.position.y})})}
  const h=Date.now()/3600e3,k=Math.sin(h/12.42*Math.PI*2);G30.tideK=k;G30.tide.forEach(t=>t.o.position.y=t.y+k*.09)}

/* ---------- 🌦️ thả diều (gió càng mạnh diều càng cao) ---------- */
function g30Kite(on){const me=LV.me;if(on){if(!g30Out()||!me){toast('🪁 Ra ngoài trời mới thả diều được nhé');return}if(me.act==='car'){toast('Xuống xe trước đã nhé');return}
    const k=emojiSprite('🪁',1.3),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([0,0,0,0,0,0],3));const ln=new THREE.Line(g,new THREE.LineBasicMaterial({color:'#ffffff',transparent:true,opacity:.7}));W.scene.add(k,ln);
    G30.kite={k,ln,t:0,x:me.x,y:me.y+2,z:me.z};toast(G30.wind.w>.5?'🪁 Gió mạnh — diều bay vút lên!':'🪁 Gió nhẹ — chạy một chút cho diều lên cao nhé');sfx&&sfx('open');return}
  if(G30.kite){W.scene.remove(G30.kite.k,G30.kite.ln);G30.kite.k.material.dispose();G30.kite=null}}
function g30KiteStep(dt){const K=G30.kite;if(!K)return;const me=LV.me;if(!me||!g30Out()||me.act==='car'){g30Kite(false);toast('🪁 Đã cuộn dây diều');return}K.t+=dt;
  const sp=W.joy&&W.joy.active?Math.hypot(W.joy.x,W.joy.y):0,lift=4+G30.wind.w*9+sp*3,d=G30.wind.d,tx=me.x-Math.sin(d)*(4+lift*.5)+Math.sin(K.t*.9)*1.2,tz=me.z-Math.cos(d)*(4+lift*.5),ty=me.y+lift+Math.sin(K.t*1.7)*.6;
  K.x+=(tx-K.x)*Math.min(1,dt*1.2);K.y+=(ty-K.y)*Math.min(1,dt*.8);K.z+=(tz-K.z)*Math.min(1,dt*1.2);K.k.position.set(K.x,K.y,K.z);K.k.material.rotation=Math.sin(K.t*2)*.3;
  const a=K.ln.geometry.attributes.position.array;a[0]=me.x;a[1]=me.y+1.15;a[2]=me.z;a[3]=K.x;a[4]=K.y-.4;a[5]=K.z;K.ln.geometry.attributes.position.needsUpdate=true;K.ln.geometry.computeBoundingSphere();
  if(K.t>45&&!K.paid){K.paid=1;onceDay('kite430',()=>{addCoins(10);toast('🪁 Thả diều thật giỏi! +10🪙')})}}
/* gió đẩy thuyền buồm */
function g30Boat(dt){const B=typeof W48!=='undefined'&&W48.boat;if(!B||!g30('wind')||!LV.me||LV.me.act!=='boat48')return;const tail=Math.cos(B.ry-G30.wind.d);if(Math.abs(B.v)>.3)B.v+=tail*G30.wind.w*dt*.55*Math.sign(B.v);
  const s=B.o&&B.o.userData.sail;if(s)s.rotation.y=clamp(Math.sin(G30.wind.d-B.ry)*.5,-.5,.5);if(!G30.bwT){G30.bwT=1;toast(`🌬️ Gió ${G30.wind.w>.6?'mạnh':'nhẹ'} — đi xuôi gió thuyền chạy nhanh hơn`)}}

/* ---------- 🌦️ đêm trăng rằm ---------- */
function g30Moon(dt){if(!g30('moon'))return;const L=G30.lun||(G30.lun=LN30()),h=g30H(),full=L.d>=14&&L.d<=16&&h>=19&&h<23.5&&W.isNight&&W.weather!=='rain';if(!full||!g30Out())return;
  onceDay('moonEv430',()=>toast(`🌕 Đêm rằm (${L.d}/${L.m} âm lịch) — ra ngoài ngắm trăng cùng người ấy, đèn trời đang bay lên đấy!`));
  G30.moonT+=dt;if(G30.moonT>2.6){G30.moonT=0;const me=LV.me,a=Math.random()*Math.PI*2,r=8+Math.random()*10,s=emojiSprite('🏮',.6);s.position.set(me.x+Math.cos(a)*r,me.y+1,me.z+Math.sin(a)*r);W.scene.add(s);(G30.lan=G30.lan||[]).push({s,t:0})}
  const pt=LV.pt,me=LV.me;if(pt&&typeof ptHere46==='function'&&ptHere46()&&Math.hypot(pt.x-me.x,pt.z-me.z)<4)onceDay('moonPair430',()=>{addCoins(30);toast('🌕 Ngắm trăng rằm cùng nhau +30🪙 💞')})}
function g30LanStep(dt){(G30.lan||[]).forEach(l=>{l.t+=dt;l.s.position.y+=dt*.9;l.s.position.x+=Math.sin(l.t)*dt*.3;l.s.material.opacity=Math.max(0,1-l.t/22)});G30.lan=(G30.lan||[]).filter(l=>{if(l.t>22){W.scene.remove(l.s);l.s.material.dispose();return false}return true})}

/* ---------- 🌦️ âm thanh thiên nhiên: chim ban ngày, dế ban đêm, gió giông, ve sầu mùa hè ---------- */
function g30Nat(dt){if(!g30('nat')||!g30Out()||typeof chirp!=='function'||typeof noise!=='function')return;G30.natT-=dt;if(G30.natT>0)return;G30.natT=2.5+Math.random()*4;
  const h=g30H(),st=typeof GX!=='undefined'&&GX.storm,sum=typeof seasonNow==='function'&&seasonNow()==='firefly';
  try{if(st){noise(2.2,380,'lowpass',.025);return}if(W.weather==='rain')return;
    if(!W.isNight&&h>5&&h<18.5){const f=2400+Math.random()*1400;chirp(f,f*1.3,.08,.012);chirp(f*1.1,f*.9,.07,.01,.12);if(Math.random()<.4)chirp(f*.8,f*1.2,.1,.01,.3);
      if(sum&&g30('bugs')&&h>10&&h<17&&Math.random()<.5)for(let i=0;i<6;i++)tone(4200+Math.random()*300,.18,'sawtooth',.004,i*.2)}
    else if(W.isNight){for(let i=0;i<4;i++)tone(4600,.04,'square',.004,i*.09);if(Math.random()<.3)for(let i=0;i<4;i++)tone(4400,.04,'square',.003,.6+i*.09)}}catch(e){}}

/* ---------- 🌦️ chuồn chuồn mùa hè & thu gần nước ---------- */
function g30Flies(dt){const want=g30('bugs')&&g30Out()&&!W.isNight&&W.weather==='sun'&&typeof seasonNow==='function'&&['firefly','leaf'].includes(seasonNow());
  if(!want){if(G30.flies.length){G30.flies.forEach(f=>W.scene.remove(f.s));G30.flies=[]}return}const me=LV.me;
  if(G30.flies.length<4){const ss=emojiSprite(['🦋','🐝','🦋','🪲'][G30.flies.length],.2);W.scene.add(ss);G30.flies.push({s:ss,a:Math.random()*6,r:2+Math.random()*3,cx:me.x,cz:me.z,h:.8+Math.random()})}
  G30.flies.forEach(f=>{f.a+=dt*(.6+f.r*.1);if(Math.hypot(f.cx-me.x,f.cz-me.z)>10){f.cx=me.x+(Math.random()-.5)*6;f.cz=me.z+(Math.random()-.5)*6}f.s.position.set(f.cx+Math.cos(f.a)*f.r,me.y+f.h+Math.sin(f.a*3)*.25,f.cz+Math.sin(f.a*1.3)*f.r)})}

/* ---------- 🎮 cử chỉ: vuốt lên nhảy · vuốt xuống ngồi · vuốt xuống 2 lần nằm ---------- */
function g30GestBind(){const c=W.renderer&&W.renderer.domElement;if(!c||c.dataset.g30)return;c.dataset.g30=1;let s=null;
  c.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;s=e.isPrimary?{x:e.clientX,y:e.clientY,t:performance.now(),n:1}:null},{passive:true,capture:true});
  c.addEventListener('pointerdown',e=>{if(!e.isPrimary&&s)s.n=2},{passive:true,capture:true});
  c.addEventListener('pointerup',e=>{if(!s||!e.isPrimary||!g30('gest'))return;const dx=e.clientX-s.x,dy=e.clientY-s.y,dt=performance.now()-s.t,n=s.n;s=null;if(n>1||dt>400||Math.abs(dx)>Math.abs(dy)*.6||Math.abs(dy)<85)return;
    const me=LV.me;if(!me||W.edit||me.act==='car'||me.act==='boat48'||me.act==='dragon')return;
    if(dy<0){if(typeof jump==='function'){if(me.act)standUp();jump();haptic&&haptic(10)}return}
    const now=performance.now(),two=G30.gDn&&now-G30.gDn<1600;G30.gDn=now;if(me.act&&me.act!=='sit'&&me.act!=='sleep')return;
    if(two&&me.act==='sit'){me.act='sleep';me.sitOn=null;emote3D(null,'😴');toast('😴 Nằm nghỉ — vuốt lên để đứng dậy')}else if(!me.act){me.act='sit';me.sitOn=null;emote3D(null,'🧘');toast('🧘 Ngồi xuống — vuốt xuống lần nữa để nằm, vuốt lên để đứng')}
    G30.gestN=(G30.gestN||0)+1;try{livePublish3D(true)}catch(x){}haptic&&haptic(10)},{passive:true,capture:true});
  c.addEventListener('pointercancel',()=>{s=null},{passive:true})}

/* ---------- 🎮 góc nhìn chéo từ trên khi xếp nhà ---------- */
function g30Iso(){const bar=W.wrap&&W.wrap.querySelector('#editBar');if(!bar||bar.hidden||!W.edit)return;if(bar.querySelector('[data-iso30]'))return;const b=document.createElement('button');b.className='btn ghost sm';b.dataset.iso30=1;b.textContent='🔷 Góc chéo';
  b.onclick=e=>{e.stopPropagation();G30.iso=!G30.iso;b.classList.toggle('on',G30.iso);toast(G30.iso?'🔷 Góc nhìn chéo từ trên — xoay 2 ngón để đổi hướng 45°':'Đã về góc nhìn thường');if(!G30.iso){W.pitch=.6;W.dist=9}};bar.appendChild(b)}
function g30IsoTick(dt){if(!G30.iso)return;if(!W.edit){G30.iso=false;return}const q=Math.PI/4,ty=Math.round((W.yaw-q)/(Math.PI/2))*(Math.PI/2)+q;W.yaw+=(ty-W.yaw)*Math.min(1,dt*6);W.pitch+=(1.0-W.pitch)*Math.min(1,dt*6);W.dist+=(15-W.dist)*Math.min(1,dt*5)}

/* ---------- 🎮 bảng phím tắt (bấm ? trên máy tính) ---------- */
function openKeys30(){const m=typeof kmap47==='function'?kmap47():{},kn=c=>typeof kName47==='function'?kName47(c):c;const L=(typeof KACT47!=='undefined'?KACT47:[]).map(([k,n,d])=>[n,kn(m[k]!=null?m[k]:d)]);
  L.push(['Đánh quái','X'],['Khoá mục tiêu','T'],['Nhắn tin khi chơi online','Enter'],['Hoàn tác / làm lại khi xếp nhà','Ctrl+Z / Ctrl+Y'],['Cất đồ đang chọn','Delete'],['Bảng phím tắt này','?']);
  openSheet('⌨️ Phím tắt',`<div class="ks30">${L.map(([n,k])=>`<div><span>${esc(n)}</span><kbd>${esc(k)}</kbd></div>`).join('')}</div><button class="btn ghost sm" id="ks30e">✏️ Đổi phím</button>`,()=>{const b=document.getElementById('ks30e');if(b)b.onclick=()=>{closeSheet();setTimeout(()=>{if(typeof openKeys47==='function')openKeys47()},60)}})}
addEventListener('keydown',e=>{if(typeof S==='undefined'||S.tab!=='house'||(typeof kIn47==='function'&&kIn47())||document.getElementById('scrim'))return;if(e.key==='?'){e.preventDefault();openKeys30()}if(e.code==='KeyT'&&!e.ctrlKey&&!e.metaKey)g30LockNext()});

/* ---------- 🎮 khoá mục tiêu khi đánh quái ---------- */
function g30LockNext(){if(typeof MOB==='undefined'||!LV.me)return;const me=LV.me,L=MOB.list.filter(m=>!m.dead&&Math.hypot(m.x-me.x,m.z-me.z)<14).sort((a,b)=>Math.hypot(a.x-me.x,a.z-me.z)-Math.hypot(b.x-me.x,b.z-me.z));
  if(!L.length){g30LockSet(null);toast('🎯 Không có quái nào gần');return}const i=G30.lock?L.indexOf(G30.lock):-1;g30LockSet(L[(i+1)%L.length])}
function g30LockSet(m){G30.lock=m;if(!G30.lockS){G30.lockS=emojiSprite('🎯',.55);G30.lockS.renderOrder=11;G30.lockS.material.depthTest=false}if(m){if(!G30.lockS.parent)W.scene.add(G30.lockS);haptic&&haptic(8)}else if(G30.lockS.parent)W.scene.remove(G30.lockS)}
(function(){if(typeof mobTarget!=='function')return;const _m=mobTarget;mobTarget=function(x,z,r){const L=G30.lock;if(L&&!L.dead&&Math.hypot(L.x-x,L.z-z)<=r+1.6)return L;return _m.apply(this,arguments)}})();
function g30LockStep(dt){const L=G30.lock,me=LV.me;if(L&&(L.dead||!me||Math.hypot(L.x-me.x,L.z-me.z)>18)){g30LockSet(null);return}if(L){const y=(L.o&&L.o.position.y||0)+(L.K&&L.K.h||1.6)+.7;G30.lockS.position.set(L.x,y+Math.sin(W.t*4)*.08,L.z);
    if(W.cam!=='fp'&&!W.edit){const want=Math.atan2(L.x-me.x,L.z-me.z)-Math.PI;let d=((want-W.yaw+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;W.yaw+=d*Math.min(1,dt*2.5)}}
  const ab=W.wrap&&W.wrap.querySelector('#atkBtn');let b=W.wrap&&W.wrap.querySelector('#lock430');const show=g30('lockBtn')&&ab&&!ab.hidden&&ab.offsetParent;
  if(!show){if(b)b.hidden=true;return}if(!b){b=document.createElement('button');b.id='lock430';b.className='lock430';b.setAttribute('aria-label','Khoá mục tiêu');b.textContent='🎯';b.addEventListener('pointerdown',e=>e.stopPropagation());b.onclick=e=>{e.stopPropagation();g30LockNext()};W.wrap.appendChild(b)}
  const r=ab.getBoundingClientRect(),w=W.wrap.getBoundingClientRect();b.hidden=false;b.style.left=(r.left-w.left-50)+'px';b.style.top=(r.top-w.top+r.height/2-21)+'px';b.classList.toggle('on',!!G30.lock)}

/* ---------- 🎮 nhảy qua vật thấp (ghế, bụi cây, cột nhỏ) ---------- */
(function(){if(typeof collide!=='function')return;const _c=collide;collide=function(p,fl,r){const me=LV.me;if(g30('vault')&&me&&!W.onGround&&me.y-groundY(me.x,me.z,me.fl||0)>.45&&!me.act){
    const k=W.circles.length+'/'+(W.itemCircles||[]).length;if(G30.vk!==k){G30.vk=k;G30.vc=W.circles.filter(c=>c.box||c.r>=.6);G30.vi=(W.itemCircles||[]).filter(c=>c.box||c.r>=.6)}
    const c0=W.circles,i0=W.itemCircles;W.circles=G30.vc;W.itemCircles=G30.vi;try{return _c.apply(this,arguments)}finally{W.circles=c0;W.itemCircles=i0}}return _c.apply(this,arguments)}})();

/* ---------- 🎮 ghi & đi lại đường đi ---------- */
function g30Rec(on){const me=LV.me;if(!me)return;if(on){G30.rec={p:[[+me.x.toFixed(2),+me.z.toFixed(2),me.fl||0]],t:0};toast('⏺ Đang ghi đường đi — đi tuỳ ý, mở lại bảng để dừng');return}
  const R=G30.rec;G30.rec=null;if(!R||R.p.length<3){toast('Đường quá ngắn — chưa lưu');return}ls.set('g30_route',R.p);toast(`⏹ Đã lưu đường đi (${R.p.length} điểm · ${Math.round(g30RouteLen(R.p))} m)`)}
function g30RouteLen(P){let s=0;for(let i=1;i<P.length;i++)s+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return s}
function g30RecStep(dt){const R=G30.rec,me=LV.me;if(!R||!me)return;R.t+=dt;const l=R.p[R.p.length-1];if(Math.hypot(me.x-l[0],me.z-l[1])>.8){R.p.push([+me.x.toFixed(2),+me.z.toFixed(2),me.fl||0]);if(R.p.length>900)g30Rec(false)}}
function g30Replay(){const P=ls.get('g30_route',null),me=LV.me;if(!P||!me){toast('Chưa có đường đi đã ghi');return}if((me.fl||0)!==P[0][2]||Math.hypot(me.x-P[0][0],me.z-P[0][1])>30){toast('📍 Hãy đến gần điểm bắt đầu của đường đã ghi');return}
  g30Trail(P);let i=0;const step=()=>{if(i<P.length){const p=P[i++];W.target={x:p[0],z:p[1]};W.onArrive=step}else{W.onArrive=null;toast('🏁 Đã đi hết đường đã ghi');g30Trail(null)}};if(me.act&&typeof standUp==='function')standUp();step();toast('▶️ Đang đi lại đường đã ghi — chạm cần điều khiển để dừng')}
function g30Trail(P){if(G30.trail){W.scene.remove(G30.trail);G30.trail.geometry.dispose();G30.trail=null}if(!P)return;const g=new THREE.BufferGeometry().setFromPoints(P.map(p=>new THREE.Vector3(p[0],groundY(p[0],p[1],p[2])+.08,p[1])));
  G30.trail=new THREE.Line(g,new THREE.LineDashedMaterial({color:'#ff5f86',dashSize:.4,gapSize:.25,transparent:true,opacity:.85}));G30.trail.computeLineDistances();W.scene.add(G30.trail);setTimeout(()=>{if(G30.trail&&!W.target)g30Trail(null)},90e3)}

/* ---------- 🌦️ gợi ý trang phục mỗi ngày ---------- */
function g30Tip(){if(!g30('tip')||!g30In3D())return;const c=ls.get('realWxC',null),real=c&&ls.get('realWx',false);onceDay('tip430',()=>setTimeout(()=>toast('👗 '+wxTip30(real?c.w:g30WxNow(),real?c.temp:null)),6000))}

/* ---------- vòng lặp ---------- */
let g30Slow=0,g30Mid=0;
(function hook(){if(typeof W==='undefined'||!W.ticks){setTimeout(hook,500);return}W.ticks.push(dt=>{try{if(!W.ready||!LV.me)return;
  g30Wind(dt);g30FlagStep();g30Tracks(dt);g30Dust(dt);g30KiteStep(dt);g30Boat(dt);g30Moon(dt);g30LanStep(dt);g30Nat(dt);g30Flies(dt);g30FolStep();g30RecStep(dt);g30LockStep(dt);g30IsoTick(dt);g30Low2dTick();g30Cull();g30Shadow();g30HoliStep();
  g30Mid+=dt;if(g30Mid>.25){g30Mid=0;g30LodStep();g30Drops();g30Hud();g30Umb();g30Iso();g30Pal();g30Time();g30Lock()}
  g30Slow+=dt;if(g30Slow>2){g30Slow=0;g30GestBind();g30Tide();g30Holi();g30Mall();g30Tex();g30Flags();g30WxShare();g30Tip();
    if(!G30.grass&&typeof W48!=='undefined'&&W48.ready)g30Grass();if(typeof W48!=='undefined'&&W48.ready&&(!G30.lodT||W.t-G30.lodT>120)){G30.lodT=W.t;setTimeout(()=>{try{g30LodCollect();g30SwayScan()}catch(e){}},G30.lodT>0&&G30.lod.length?0:8000)}}
  }catch(e){if(!G30.err){G30.err=1;console.warn('g430',e)}}})})();
(function(){if(typeof W==='undefined')return;const iv=setInterval(()=>{if(G30.mallDone&&!(typeof W48!=='undefined'&&W48.inK))G30.mallDone=0},3000)})();

/* ---------- ⚙️ bảng 🌦️ Tối ưu 4.30 ---------- */
const G30T=[['⚡ Hiệu năng & pin',[['autoLow','🔽 Tự hạ đồ hoạ khi FPS thấp kéo dài (kể cả khi đã chọn mức cố định)'],['lod','🔭 Ẩn vật nhỏ ở xa (chi tiết theo khoảng cách)'],['inCull','🏠 Ở trong nhà: không vẽ thế giới ngoài xa'],['tex','🗜️ Nén ảnh bề mặt khi đồ hoạ Thấp'],['shadowT','🌓 Bóng đổ cập nhật thưa (đồ hoạ Cao)'],['path','🧭 Tìm đường vòng qua vật cản (chạy luồng riêng)']]],
  ['🎨 Đồ hoạ',[['sway','🌳 Tán cây đung đưa theo gió'],['grass','🌱 Cỏ quanh biệt thự đung đưa'],['tracks','🛞 Vệt bánh xe trên cát & tuyết'],['holi','🎄 Trang trí 3D dịp lễ (Tết, Trung thu, Noel, Valentine)'],['fwk','🎆 Pháo hoa buổi tối dịp lễ'],['mall','✨ Sàn bóng phản chiếu trong TTTM'],['dust','🌤️ Hạt bụi lơ lửng trong nắng (trong nhà)']]],
  ['🌦️ Thời tiết',[['drops','💧 Giọt mưa đọng trên màn khi ở ngoài trời'],['wind','🌬️ Gió: cờ bay, cây nghiêng, thuyền buồm, diều'],['umb','☂️ Người đi đường che ô, đi nhanh khi mưa'],['tide','🌊 Thuỷ triều lên xuống ở biển'],['moon','🌕 Sự kiện đêm trăng rằm'],['nat','🐦 Âm thanh thiên nhiên (chim, dế, gió giông)'],['bugs','🦋 Ve sầu, bướm, ong theo mùa'],['clock','🕐 Đồng hồ, lịch âm & thời tiết dưới bản đồ'],['tip','👗 Gợi ý trang phục mỗi ngày']]],
  ['🎮 Điều khiển',[['gest','👆 Vuốt lên nhảy · vuốt xuống ngồi · vuốt 2 lần nằm'],['vault','🤸 Nhảy qua vật thấp (ghế, bụi cây)'],['lockBtn','🎯 Nút khoá mục tiêu cạnh nút Đánh (phím T)'],['fol','👣 Nút đi theo người ấy']]]];
function openG30(){const pal=ls.get('g30_pal','');
  openSheet('🌦️ Tối ưu 4.30',`<div class="o8s g30s">
    <div class="row" style="gap:6px;flex-wrap:wrap"><label class="row sm" style="gap:6px"><input type="checkbox" id="g30sv" ${g30('save')?'checked':''} style="width:auto"> 🔋 Tiết kiệm pin (30 FPS, tắt bóng, tầm nhìn gần)</label>
      <label class="row sm" style="gap:6px"><input type="checkbox" id="g30l2" ${g30('low2d')?'checked':''} style="width:auto"> 🪶 Chế độ máy yếu (nhìn từ trên cao, tối giản)</label></div>
    ${G30T.map(([h,L])=>`<div class="lbl">${h}</div>`+L.map(([k,n])=>`<label class="row sm" style="gap:8px;flex-wrap:nowrap;align-items:flex-start"><input type="checkbox" data-g30k="${k}" ${g30(k)?'checked':''} style="width:auto"> ${n}</label>`).join('')).join('')}
    <div class="lbl">🎨 Gói màu cả thế giới</div><div class="g-chips">${PAL30.map(([k,n])=>`<button class="chip ${pal===k?'on':''}" data-pal="${k}">${n}</button>`).join('')}</div>
    <div class="lbl">🧰 Công cụ</div><div class="ixg">
      <button class="btn ghost" data-g30b="wx"><b style="font-size:24px">🌤️</b>Thời tiết, lịch âm, khoá trời, tua giờ</button><button class="btn ghost" data-g30b="diag"><b style="font-size:24px">📊</b>Chẩn đoán hiệu năng</button>
      <button class="btn ghost" data-g30b="rs"><b style="font-size:24px">🔄</b>Khởi động lại đồ hoạ</button><button class="btn ghost" data-g30b="keys"><b style="font-size:24px">⌨️</b>Phím tắt</button>
      <button class="btn ghost" data-g30b="kite"><b style="font-size:24px">🪁</b>${G30.kite?'Cuộn diều':'Thả diều'}</button><button class="btn ghost" data-g30b="rec"><b style="font-size:24px">${G30.rec?'⏹':'⏺'}</b>${G30.rec?'Dừng ghi đường':'Ghi đường đi'}</button>
      <button class="btn ghost" data-g30b="play" ${ls.get('g30_route',null)?'':'disabled'}><b style="font-size:24px">▶️</b>Đi lại đường đã ghi</button><button class="btn ghost" data-g30b="fol"><b style="font-size:24px">👣</b>${G30.fol?'Thôi đi theo':'Đi theo người ấy'}</button></div>
    <p class="mu sm" style="margin:0">Mẹo: chạm ô giờ dưới bản đồ nhỏ để xem dự báo & lịch âm; trên máy tính bấm <b>?</b> để xem phím tắt.</p></div>`,()=>{
    const B=document.querySelector('.sheet .g30s');B.querySelectorAll('[data-g30k]').forEach(x=>x.onchange=e=>{const k=x.dataset.g30k;g30s(k,e.target.checked);
      if(k==='lod'&&!e.target.checked){G30.lod.forEach(o=>o.o.layers.mask=1);G30.lodHid=0}if(k==='grass'&&G30.grass)G30.grass.visible=e.target.checked;if(k==='holi'){G30.holiK='?';g30Holi()}if(k==='lockBtn'&&!e.target.checked)g30LockSet(null);if(k==='fol'&&!e.target.checked)g30Follow(false,true)});
    const sv=document.getElementById('g30sv');sv.onchange=e=>g30Save(e.target.checked);const l2=document.getElementById('g30l2');l2.onchange=e=>g30Low2d(e.target.checked);
    B.querySelectorAll('[data-pal]').forEach(b=>b.onclick=()=>{ls.set('g30_pal',b.dataset.pal);g30Pal();B.querySelectorAll('[data-pal]').forEach(x=>x.classList.toggle('on',x===b))});
    B.querySelectorAll('[data-g30b]').forEach(b=>b.onclick=()=>{const k=b.dataset.g30b;closeSheet();const go=f=>setTimeout(()=>{if(typeof need3D==='function'&&S.tab!=='house')need3D(f)();else f()},70);
      ({wx:()=>setTimeout(openWx30,60),diag:()=>setTimeout(openDiag30,60),rs:()=>go(g30Restart),keys:()=>setTimeout(openKeys30,60),kite:()=>go(()=>g30Kite(!G30.kite)),rec:()=>go(()=>g30Rec(!G30.rec)),play:()=>go(g30Replay),fol:()=>go(()=>g30Follow(!G30.fol))})[k]()})})}
(function(){if(typeof searchIndex!=='function')return;const _s=searchIndex;searchIndex=function(){const L=_s(),n3=f=>()=>{if(typeof need3D==='function')need3D(f)();else f()};
  [['🌦️','Tối ưu 4.30: tiết kiệm pin, chi tiết xa, cỏ cây theo gió, gói màu','toi uu pin tiet kiem lod gio co cay goi mau pastel neon may yeu bong do',openG30],
   ['🌤️','Thời tiết, dự báo 5 ngày, lịch âm, khoá trời, tua nhanh ngày đêm','thoi tiet du bao lich am khoa troi tua nhanh ngay dem gio trang phuc',openWx30],
   ['📊','Chẩn đoán hiệu năng','chan doan hieu nang fps khoi dong bo nho',openDiag30],['🔄','Khởi động lại đồ hoạ (không tải lại trang)','khoi dong lai do hoa nhe reset',n3(g30Restart)],['⌨️','Bảng phím tắt','phim tat ban phim may tinh',openKeys30],
   ['🪁','Thả diều','tha dieu gio bai bien doi',n3(()=>g30Kite(!G30.kite))],['⏺','Ghi & đi lại đường đi','ghi duong di phat lai lo trinh',n3(()=>g30Rec(!G30.rec))],['👣','Đi theo người ấy','di theo nguoi ay follow',n3(()=>g30Follow(!G30.fol))]]
   .forEach(([e,n,k,f])=>L.push({e,n,k:norm44(n+' '+k),f}));return L}})();
(function(){const _o=openSheet;openSheet=function(t){const r=_o.apply(this,arguments);try{if(t==='Thêm'){const g=document.querySelector('#sheetBody .ixg');if(g&&!g.querySelector('[data-g30m]')){[['🌦️','Tối ưu 4.30',openG30],['🌤️','Thời tiết & lịch',openWx30]].forEach(([e,n,f])=>{const bt=document.createElement('button');bt.className='btn ghost';bt.dataset.g30m=1;bt.innerHTML=`<b style="font-size:26px">${e}</b>${n}`;bt.onclick=()=>{closeSheet();setTimeout(f,60)};g.appendChild(bt)})}}}catch(e){}return r}})();
