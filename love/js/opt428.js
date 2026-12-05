/* ================= 4.28: ⚡ Tối ưu đợt 1 (các ý đã chọn trong 100 câu hỏi) =================
   📚 Thư viện phố mở máy đọc sách · 📊 Bảng đo FPS · 🌡️ Cảnh báo máy nặng/nóng · 🧹 Tự dọn bộ nhớ
   🎥 Camera tự tránh tường · 🗺️ Giữ bản đồ nhỏ để đi tới · 🏠 Nút về nhà nhanh · 📶 Chất lượng kết nối
   📱 Lái xe bằng nghiêng máy · 🔔 Gộp thông báo nhỏ · ⋯ Menu chia nhóm · 🖼️ Ảnh nền từ kỷ niệm
   🎤 Karaoke lời chạy (LRCLIB) · 🔉 Tự giảm nhạc khi nói · 🔄 Cập nhật ngầm · 🛟 Tự khôi phục đồ hoạ khi lỗi */
const O8={fr:0,fps:60,worst:0,lastT:0,hist:[],warned:0,playT:0,restW:0,hidAt:0,cam:1,cb:[],cbN:-1,cbT:0,lp:null,kar:null,duckOn:0,duckT:0,tilt:null,ctxLost:0};
const O8D={fps:false,heat:true,mem:true,cam:true,toast:true,net:true,home:true,wp:false,duck:true,upd:true,mmw:true,grp:true};
function o8(k){const v=ls.get('o8_'+k,null);return v==null?O8D[k]:!!v}
function o8s(k,v){ls.set('o8_'+k,!!v)}
function o8In3D(){return typeof S!=='undefined'&&S.tab==='house'&&typeof W!=='undefined'&&W.ready&&!document.hidden}

/* ---------- 📚 thư viện phố → máy đọc sách ---------- */
(function(){if(typeof read48!=='function'||typeof openLib7!=='function')return;const _r=read48;
  read48=function(){try{openLib7();if(typeof addNeed==='function')addNeed({j:4});onceDay('read48',()=>{addCoins(8);toast('📖 Đọc sách hôm nay +8🪙')})}catch(e){_r()}}})();

/* ---------- 📊 đo khung hình (luôn chạy, rất nhẹ) ---------- */
(function fr(){requestAnimationFrame(t=>{if(O8.lastT){const d=t-O8.lastT;if(d<1000)O8.worst=Math.max(O8.worst,d)}O8.lastT=t;O8.fr++;fr()})})();
setInterval(()=>{const n=O8.fr*2;O8.fr=0;O8.fps=n;const w=O8.worst;O8.worst=0;
  if(o8In3D()&&!(typeof LB!=='undefined'&&LB.open)){O8.hist.push(n);if(O8.hist.length>40)O8.hist.shift();O8.playT+=.5}else O8.hist.length=0;
  o8Fps(n,w);o8Heat()},500);
function o8Fps(n,w){let el=document.getElementById('fps428');if(!o8('fps')||!o8In3D()){if(el)el.hidden=true;return}
  if(!el){el=document.createElement('div');el.id='fps428';document.body.appendChild(el)}el.hidden=false;
  let s=`<b class="${n>=50?'ok':n>=28?'mid':'bad'}">${n}</b> FPS · ${Math.round(w)} ms`;
  try{const I=W.renderer.info;s+=`<br>🎨 ${I.render.calls} lần vẽ · ${(I.render.triangles/1000).toFixed(0)}k tam giác<br>🧩 ${I.memory.geometries} hình · ${I.memory.textures} ảnh`}catch(e){}
  try{if(performance.memory)s+=` · ${Math.round(performance.memory.usedJSHeapSize/1048576)} MB`}catch(e){}
  try{s+=`<br>⚙️ Đồ hoạ: ${({low:'Thấp',med:'Vừa',high:'Cao'})[quality()]||quality()}`}catch(e){}
  el.innerHTML=s}

/* ---------- 🌡️ máy nặng/nóng: FPS thấp kéo dài, chơi liền quá lâu ---------- */
function o8Heat(){if(!o8('heat')||O8.hist.length<40)return;const a=O8.hist.slice().sort((x,y)=>x-y),med=a[20];
  if(!O8.warned&&med<22&&Date.now()-ls.get('o8_heatT',0)>6*3600e3){O8.warned=1;ls.set('o8_heatT',Date.now());
    const q=typeof quality==='function'?quality():'med';
    o8Ask(`🌡️ Máy đang chạy nặng (khoảng ${med} FPS) — có thể nóng & hao pin.`,q==='low'?'🧘 Giảm mật độ':'🔽 Đồ hoạ Thấp',()=>{if(q!=='low'){setQuality('low');toast('🔽 Đã chuyển đồ hoạ Thấp cho mát máy')}else if(typeof openDen426==='function')openDen426();o8Mem(true)})}
  if(O8.playT>=3600&&!O8.restW){O8.restW=1;o8Ask('⏰ Hai bạn đã chơi liền 1 giờ — nghỉ mắt 5 phút, uống nước nhé 💧','👌 Được',()=>{})}}
function o8Ask(msg,ok,fn){const old=document.getElementById('ask428');if(old)old.remove();const b=document.createElement('div');b.id='ask428';b.className='ask428';
  b.innerHTML=`<div>${esc(msg)}</div><div class="row" style="gap:6px;justify-content:flex-end"><button class="btn sm" data-a="y">${esc(ok)}</button><button class="btn ghost sm" data-a="n">Để sau</button></div>`;
  document.body.appendChild(b);b.onclick=e=>{const x=e.target.closest('[data-a]');if(!x)return;b.remove();if(x.dataset.a==='y')try{fn()}catch(er){}};setTimeout(()=>b.remove(),20000)}

/* ---------- 🧹 dọn bộ nhớ ---------- */
function o8Mem(quiet){let before=null,after=null;try{before=W.renderer&&W.renderer.info.memory.textures}catch(e){}
  try{THREE.Cache&&THREE.Cache.clear()}catch(e){}try{W.renderer&&W.renderer.renderLists&&W.renderer.renderLists.dispose()}catch(e){}
  try{if(typeof MP!=='undefined'&&MP.tiles&&MP.tiles.size>40)MP.tiles.clear()}catch(e){}
  try{if(typeof C47!=='undefined'&&C47.thumbs&&C47.thumbs.size>30)C47.thumbs.clear()}catch(e){}
  try{document.querySelectorAll('img[data-o8tmp]').forEach(i=>i.remove())}catch(e){}
  try{after=W.renderer&&W.renderer.info.memory.textures}catch(e){}
  if(!quiet)toast('🧹 Đã dọn bộ nhớ'+(performance.memory?` · đang dùng ${Math.round(performance.memory.usedJSHeapSize/1048576)} MB`:''));return {before,after}}
document.addEventListener('visibilitychange',()=>{if(document.hidden){O8.hidAt=Date.now();O8.playT=0;o8UpdHide()}else{const away=Date.now()-(O8.hidAt||Date.now());if(away>60e3&&o8('mem'))o8Mem(true)}});
setInterval(()=>{if(o8('mem')&&typeof S!=='undefined'&&S.tab!=='house')o8Mem(true)},10*60e3);

/* ---------- 🎥 camera tự tránh tường (thu lại khi bị toà nhà che) ---------- */
function o8Boxes(){if(!W.circles)return [];if(W.circles.length===O8.cbN&&performance.now()-O8.cbT<4000)return O8.cb;O8.cbN=W.circles.length;O8.cbT=performance.now();
  O8.cb=W.circles.filter(c=>c.box&&!(c.fl)&&(c.box.x1-c.box.x0)*(c.box.z1-c.box.z0)>=6&&(c.box.x1-c.box.x0)>1.2&&(c.box.z1-c.box.z0)>1.2);return O8.cb}
(function(){if(typeof stepCamera!=='function')return;const _s=stepCamera;stepCamera=function(dt){const me=LV.me;
  if(!o8('cam')||!me||W.edit||W.inHouse||(me.fl||0)!==0||W.cam==='fp'||me.act==='car'||me.act==='dragon'||(typeof W48!=='undefined'&&W48.inK)){O8.cam=1;return _s.apply(this,arguments)}
  const d0=W.dist,p=W.pitch,cp=Math.cos(p),sy=Math.sin(W.yaw),cy=Math.cos(W.yaw),h=d0*cp,L=o8Boxes();let lim=d0;
  if(L.length&&h>1.5){const near=L.filter(c=>Math.abs(c.x-me.x)<h+14&&Math.abs(c.z-me.z)<h+14);
    if(near.length)for(let t=1;t<=h;t+=.5){const x=me.x+sy*t,z=me.z+cy*t,yy=1.1+Math.tan(p)*t;if(yy>13)break;
      if(near.some(c=>x>c.box.x0-.25&&x<c.box.x1+.25&&z>c.box.z0-.25&&z<c.box.z1+.25)){lim=Math.max(2.2,(t-.6)/cp);break}}}
  const k=lim/d0;O8.cam+= (k-O8.cam)*Math.min(1,dt*(k<O8.cam?10:2.5));W.dist=d0*Math.min(1,O8.cam);try{return _s.apply(this,arguments)}finally{W.dist=d0}}})();

/* ---------- 🗺️ giữ bản đồ nhỏ để đi tới chỗ đó ---------- */
function o8MmBind(){if(typeof MP==='undefined'||!MP.cv||MP.cv.dataset.o8)return;const cv=MP.cv;cv.dataset.o8=1;let lp=null,fired=false;
  cv.addEventListener('pointerdown',e=>{if(!o8('mmw'))return;fired=false;const x0=e.clientX,y0=e.clientY;lp={x0,y0,t:setTimeout(()=>{lp=null;fired=true;o8MmGo(cv,x0,y0)},450)}});
  cv.addEventListener('pointermove',e=>{if(lp&&Math.hypot(e.clientX-lp.x0,e.clientY-lp.y0)>8){clearTimeout(lp.t);lp=null}});
  const end=()=>{if(lp){clearTimeout(lp.t);lp=null}};cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);cv.addEventListener('contextmenu',e=>e.preventDefault());
  cv.addEventListener('click',e=>{if(fired){fired=false;e.stopImmediatePropagation();e.preventDefault()}},true)}
function o8MmGo(cv,px,py){const me=LV.me;if(!me||!W.ready)return;const fl=me.fl||0;if(W.inHouse||fl>0){toast('🗺️ Ra ngoài trời rồi giữ bản đồ để đi nhé');return}
  if(me.act==='car'||me.act==='dragon'){toast('🗺️ Đang lái — xuống xe để tự đi bộ tới');return}
  const r=cv.getBoundingClientRect(),c=r.width/2,big=!!ls.get('mmapBig',false),s=MPZ[MPO.z]*(big?1.1:1),rot=MPO.rot&&typeof mpRot411==='function'?mpRot411():0,cs=Math.cos(rot),sn=Math.sin(rot);
  const u=px-r.left-c,v=py-r.top-c,dx=u*cs+v*sn,dz=-u*sn+v*cs,tx=me.x+dx/s,tz=me.z+dz/s;
  if(me.act&&typeof standUp==='function')standUp();walkTo(tx,tz,()=>toast('📍 Đã tới nơi'));try{tapFx47(tx,tz)}catch(e){}haptic&&haptic(15);sfx&&sfx('tap');
  toast(`🚶 Đang đi tới điểm đã chọn · ${Math.round(Math.hypot(tx-me.x,tz-me.z))} m`)}

/* ---------- 🏠 về nhà nhanh + 📶 chất lượng kết nối ---------- */
function o8Home(){const me=LV.me;if(!me||!W.ready)return;if(me.act==='car'||me.act==='dragon'){toast('Xuống xe/rồng trước đã nhé');return}
  if(typeof MG!=='undefined'&&MG.k){toast('Đang chơi trò — kết thúc trò rồi về nhà nhé');return}
  try{if(typeof W48!=='undefined'&&W48.inK)inLeft48()}catch(e){}try{if(me.act)standUp()}catch(e){}
  me.act='';me.fl=0;me.x=-2.25;me.z=3;me.y=groundY(me.x,me.z,0);W.target=null;W.yaw=Math.PI;livePublish3D(true);sfx&&sfx('open');haptic&&haptic(12);
  try{puff(me.x,1.4,me.z,'🏠',6,.4)}catch(e){}toast('🏠 Đã về nhà')}
function o8Hud(){const wrap=W.wrap;if(!wrap||!o8In3D())return;let h=wrap.querySelector('#hud428');
  if(!h){h=document.createElement('div');h.id='hud428';h.className='hud428';h.innerHTML='<button class="hb428" data-o8="home" aria-label="Về nhà nhanh">🏠</button><span class="net428" hidden></span>';
    h.addEventListener('pointerdown',e=>e.stopPropagation());h.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('[data-o8]');if(b&&b.dataset.o8==='home')o8Home()});wrap.appendChild(h)}
  const mm=wrap.querySelector('#mmap'),wr=wrap.getBoundingClientRect();let top=210,left=10;
  if(mm&&!mm.hidden&&mm.offsetParent){const r=mm.getBoundingClientRect();top=r.bottom-wr.top+6;left=r.left-wr.left}
  h.style.top=top+'px';h.style.left=left+'px';const me=LV.me,hb=h.querySelector('[data-o8=home]');
  hb.hidden=!o8('home')||W.edit||!me||(Math.hypot(me.x+2.25,me.z-3)<14&&(me.fl||0)===0&&!(typeof W48!=='undefined'&&W48.inK));
  const n=h.querySelector('.net428'),pt=LV.pt,on=!!(LV.ptPrev&&typeof ptOn==='function'&&ptOn(LV.ptPrev));
  if(!o8('net')||!on||navigator.onLine===false){n.hidden=true}else{n.hidden=false;let t,c;
    if(typeof P2P!=='undefined'&&P2P.state==='open'){const r=P2P.rtt||0;t=`⚡ ${r?r+' ms':'Trực tiếp'}`;c=!r||r<120?'ok':r<300?'mid':'bad'}
    else{const age=pt&&pt.recvT?(performance.now()-pt.recvT)/1000:99;t='☁️ Qua máy chủ';c=age<3?'mid':'bad';if(age>=6)t='☁️ Chậm…'}
    if(n.textContent!==t)n.textContent=t;n.className='net428 '+c}
  o8MmBind()}
setInterval(()=>{try{o8Hud()}catch(e){}},400);

/* ---------- 📱 lái xe bằng nghiêng máy ---------- */
(function(){if(typeof DCTL==='undefined')return;if(!DCTL.some(x=>x[0]==='tilt'))DCTL.push(['tilt','📱 Nghiêng máy']);
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-dctl="tilt"]');if(!b)return;O8.tilt=null;
    try{if(typeof DeviceOrientationEvent!=='undefined'&&typeof DeviceOrientationEvent.requestPermission==='function')DeviceOrientationEvent.requestPermission().then(s=>{if(s!=='granted')toast('Cần cho phép cảm biến chuyển động để lái bằng nghiêng máy')}).catch(()=>{})}catch(x){}
    toast('📱 Cầm máy thẳng rồi nghiêng trái/phải để đánh lái')},true);
  addEventListener('deviceorientation',e=>{try{if(typeof drvCtl!=='function'||drvCtl()!=='tilt'||!LV.me||LV.me.act!=='car'||typeof DRV==='undefined')return;
    const ang=(screen.orientation&&screen.orientation.angle)||window.orientation||0;let a=ang===90?e.beta:ang===-90||ang===270?-e.beta:e.gamma;if(a==null)return;
    if(O8.tilt==null)O8.tilt=a;const k=ls.get('steerK',1),d=a-O8.tilt;DRV.in.steer=Math.abs(d)<3?0:clamp((d-Math.sign(d)*3)/22*k,-1,1)}catch(x){}});
  if(typeof W!=='undefined'&&W.ticks)W.ticks.push(()=>{if(O8.tilt!=null&&(!LV.me||LV.me.act!=='car'))O8.tilt=null})})();

/* ---------- 🔔 gộp thông báo: xếp chồng tối đa 3, trùng thì đếm ×n ---------- */
(function(){const _t=toast;toast=function(msg){if(!o8('toast'))return _t.apply(this,arguments);
  const old=[...document.querySelectorAll('.toast')].filter(x=>!x.querySelector('button'));const m=String(msg);let n=1;
  const dup=old.find(x=>(x.dataset.m||x.textContent)===m);if(dup){n=(+dup.dataset.n||1)+1;dup.remove()}
  const keep=old.filter(x=>x!==dup&&x.isConnected).map(x=>({el:x,par:x.parentNode}));keep.forEach(o=>o.el.remove());
  const r=_t.apply(this,arguments);const cur=document.querySelector('.toast');
  if(cur){cur.dataset.m=m;if(n>1){cur.dataset.n=n;cur.textContent=m+'  ×'+n}
    let y=cur.offsetHeight+8;keep.slice(0,2).forEach((o,i)=>{const par=cur.parentNode||o.par;par.appendChild(o.el);o.el.classList.add('t428o');o.el.style.transform=`translate(-50%,${-y}px) scale(${.95-i*.04})`;o.el.style.opacity=String(.85-i*.2);y+=o.el.offsetHeight*(.95-i*.04)+6})}
  return r}})();

/* ---------- ⋯ menu Thêm chia nhóm theo chủ đề (ô lọc nhanh vẫn dùng được) ---------- */
const O8G=[['🧍 Nhân vật & ảnh',['thay do','mat & phu kien','khung ten','danh hieu','hao quang','tu the','tao dang','chup anh','quay video','nhay doi','giap']],
  ['💞 Cùng người ấy',['nguoi ay','choi cung nhau','hen gap','qua trao tay','den troi','sinh nhat','chat','cham tim','ngay nay nam xua']],
  ['🚗 Xe cộ',['xe co','lai o to','gara']],['🎵 Âm nhạc & âm thanh',['nhac','piano','guitar','bo trong','am thanh']],
  ['🎮 Chơi & khám phá',['tro choi','chien dau','quai vat','vu khi','binh thuoc','ky nang','the suu tam','ve cao','dao pho','ngam canh','land','cong truong','so tay ngoc','thu vien','nhiem vu']],
  ['🏡 Nhà & thú',['giay dan tuong','hoa van','bo tri','tuong','thu cung','dong vat','ve nha']],['👛 Ví & xu',['vi ','thu chi']],
  ['⚙️ Cài đặt & bản đồ',['']]];
(function(){const _o=openSheet;openSheet=function(t){const r=_o.apply(this,arguments);try{if(t==='Thêm'&&o8('grp'))setTimeout(o8Group,0)}catch(e){}return r}})();
function o8Cat(b){const t=' '+norm44(b.textContent).replace(/[^a-z0-9& ]/g,' ').replace(/\s+/g,' ').trim()+' ';for(let i=0;i<O8G.length;i++)if(O8G[i][1].some(k=>t.includes(k)))return i;return O8G.length-1}
function o8Group(){const g=document.querySelector('#sheetBody .ixg');if(!g||g.dataset.o8)return;g.dataset.o8=1;
  const mk=(e,n,f,k)=>{const b=document.createElement('button');b.className='btn ghost';b.dataset.o8m=k;b.innerHTML=`<b style="font-size:26px">${e}</b>${n}`;b.onclick=()=>{closeSheet();setTimeout(f,60)};return b};
  g.appendChild(mk('🏠','Về nhà nhanh',o8Home,'home'));g.appendChild(mk('🧰','Tiện ích & tối ưu',openO8,'o8'));
  const box=document.createElement('div');box.className='o8g';const grids=O8G.map(([h])=>{const d=document.createElement('div');d.className='o8gs';d.innerHTML=`<div class="lbl">${h}</div>`;const gg=document.createElement('div');gg.className='ixg';d.appendChild(gg);box.appendChild(d);return gg});
  const sort=()=>{[...g.children].forEach(b=>{if(b.tagName==='BUTTON')grids[o8Cat(b)].appendChild(b)});grids.forEach(gg=>gg.parentNode.hidden=!gg.querySelector('button:not([hidden])'))};
  g.after(box);g.style.display='none';sort();new MutationObserver(sort).observe(g,{childList:true});
  const q=document.getElementById('moreQ');if(q)q.addEventListener('input',()=>{const t=norm44(q.value.trim());box.querySelectorAll('button').forEach(b=>b.hidden=!!t&&!norm44(b.textContent).includes(t));grids.forEach(gg=>gg.parentNode.hidden=!gg.querySelector('button:not([hidden])'))})}

/* ---------- 🖼️ ảnh nền từ kỷ niệm ---------- */
function o8Wp(){let el=document.getElementById('wp428');const ps=(typeof S!=='undefined'&&S.photos||[]).filter(p=>p&&p.img);
  const on=o8('wp')&&ps.length&&S.tab!=='house';if(!on){if(el)el.hidden=true;document.body.classList.remove('wp428on');return}
  const day=Math.floor(Date.now()/864e5),pick=ls.get('o8_wpPick','')||'',ph=ps.find(p=>p.id===pick)||ps[day%ps.length];
  if(!el){el=document.createElement('div');el.id='wp428';document.body.prepend(el)}el.hidden=false;document.body.classList.add('wp428on');
  if(el.dataset.id!==ph.id){el.dataset.id=ph.id;el.style.backgroundImage=`url("${String(ph.img).replace(/"/g,'%22')}")`}}
setInterval(()=>{try{o8Wp()}catch(e){}},1500);

/* ---------- 🎤 karaoke lời chạy (LRCLIB — kho lời bài hát mở, miễn phí) ---------- */
function o8Clean(t){return String(t||'').replace(/\(.*?\)|\[.*?\]|【.*?】/g,' ').replace(/official|music video|lyrics?|lyric video|audio|\bmv\b|\bm\/v\b|visualizer|4k|hd|karaoke|beat|#\S+/gi,' ').replace(/[|｜•–—\-_"“”]+/g,' ').replace(/\s+/g,' ').trim()}
function o8Lrc(s){const L=[];String(s||'').split('\n').forEach(l=>{const ts=[...l.matchAll(/\[(\d+):(\d+(?:\.\d+)?)\]/g)];const tx=l.replace(/\[[^\]]*\]/g,'').trim();ts.forEach(m=>L.push({t:+m[1]*60+ +m[2],x:tx}))});return L.sort((a,b)=>a.t-b.t)}
async function o8Kar(){if(typeof YT0==='undefined'||!YT0.p||!YT0.vid){toast('🎵 Mở một bài hát trước rồi bật Karaoke nhé');return}
  const raw=YT0.title||(typeof ytT==='function'?ytT(YT0.vid):'')||'',q=o8Clean(raw);if(!q){toast('Chưa rõ tên bài hát');return}
  o8KarUI({st:'⏳ Đang tìm lời “'+q.slice(0,40)+'”…'});let dur=0;try{dur=YT0.p.getDuration()||0}catch(e){}
  try{let r=await fetch('https://lrclib.net/api/search?q='+encodeURIComponent(q)).then(x=>x.ok?x.json():[]);
    if(!r.length&&q.split(' ').length>4)r=await fetch('https://lrclib.net/api/search?q='+encodeURIComponent(q.split(' ').slice(0,4).join(' '))).then(x=>x.ok?x.json():[]);
    const c=r.filter(x=>x.syncedLyrics).sort((a,b)=>Math.abs((a.duration||0)-dur)-Math.abs((b.duration||0)-dur));const best=c[0];
    if(!best){const pl=r.find(x=>x.plainLyrics);o8KarUI(pl?{plain:pl.plainLyrics,n:pl.trackName,a:pl.artistName}:{st:'😔 Chưa có lời cho bài này'});return}
    O8.kar={L:o8Lrc(best.syncedLyrics),n:best.trackName,a:best.artistName,off:0,vid:YT0.vid};o8KarUI({})}catch(e){o8KarUI({st:'📴 Không tải được lời (mạng?)'})}}
function o8KarUI(o){let el=document.getElementById('kar428');if(!el){el=document.createElement('div');el.id='kar428';el.className='kar428';document.body.appendChild(el);
    el.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k;if(k==='x'){O8.kar=null;el.remove();return}if(O8.kar){O8.kar.off+=k==='m'?-.5:.5;toast(`⏱️ Lệch lời ${O8.kar.off>0?'+':''}${O8.kar.off.toFixed(1)} giây`)}})}
  const K=O8.kar;el.innerHTML=`<div class="kh"><b>🎤 ${esc(K?K.n:o.n||'Karaoke')}</b><span class="mu sm">${esc(K?K.a:o.a||'')}</span><span class="sp"></span>${K?'<button data-k="m" aria-label="Lời sớm hơn">−0.5s</button><button data-k="p" aria-label="Lời muộn hơn">+0.5s</button>':''}<button data-k="x" aria-label="Đóng karaoke">✕</button></div>
    ${o.st?`<div class="kst">${esc(o.st)}</div>`:o.plain?`<div class="kpl">${esc(o.plain).replace(/\n/g,'<br>')}</div><div class="mu sm">Chỉ có lời không chạy theo nhạc</div>`:'<div class="kl"></div>'}<div class="mu sm ksrc">Lời: LRCLIB (lrclib.net)</div>`}
setInterval(()=>{const K=O8.kar,el=document.getElementById('kar428');if(el)el.classList.toggle('in3d',typeof S!=='undefined'&&S.tab==='house');if(!K||!el)return;if(typeof YT0==='undefined'||!YT0.p||YT0.vid!==K.vid){O8.kar=null;el.remove();if(typeof YT0!=='undefined'&&YT0.vid&&YT0.st===1)setTimeout(o8Kar,600);return}
  let t=0;try{t=YT0.p.getCurrentTime()+K.off}catch(e){return}const L=K.L;let i=-1;for(let j=0;j<L.length;j++){if(L[j].t<=t)i=j;else break}
  const box=el.querySelector('.kl');if(!box||box.dataset.i==i)return;box.dataset.i=i;const ln=j=>L[j]?esc(L[j].x||'♪'):'';
  box.innerHTML=`<div class="k0">${ln(i-1)}</div><div class="k1">${i<0?'♪ …':ln(i)}</div><div class="k2">${ln(i+1)}</div><div class="k2">${ln(i+2)}</div>`},150);
setInterval(()=>{document.querySelectorAll('.m5 .g-chips').forEach(g=>{if(g.querySelector('[data-k28]')||!g.querySelector('[data-m5="gift"]'))return;const b=document.createElement('button');b.className='chip';b.dataset.k28=1;b.textContent='🎤 Karaoke lời chạy';b.onclick=()=>o8Kar();g.prepend(b)})},800);

/* ---------- 🔉 tự giảm nhạc khi đang nói chuyện (gọi thoại) — qua mu5Vol để mọi bộ chỉnh âm lượng khác cùng tôn trọng ---------- */
(function(){if(typeof mu5Vol!=='function')return;const _v=mu5Vol;mu5Vol=function(){const v=_v.apply(this,arguments);return O8.duckOn?Math.round(v*.3):v}})();
setInterval(()=>{try{if(typeof YT0==='undefined'||!YT0.p||typeof CL==='undefined'||typeof CV9==='undefined')return;
  const talk=o8('duck')&&CL.st==='on'&&YT0.st===1&&((CV9.lvPt||0)>.05||(CV9.lvMe||0)>.06),now=performance.now();if(talk)O8.duckT=now;
  const want=talk||(O8.duckOn&&CL.st==='on'&&now-O8.duckT<1200);if(want===!!O8.duckOn)return;O8.duckOn=want?1:0;if(typeof F5!=='undefined'&&F5.fading)return;if(typeof F5!=='undefined')F5.spat=-1;YT0.p.setVolume(mu5Vol())}catch(e){}},200);

/* ---------- 🔄 cập nhật ngầm: có bản mới & app ở nền ≥15 giây → tự tải lại ---------- */
function o8UpdHide(){if(!o8('upd'))return;const b=document.getElementById('updGo');if(!b)return;clearTimeout(O8.updT);
  O8.updT=setTimeout(()=>{if(!document.hidden||!document.getElementById('updGo'))return;if(typeof AR!=='undefined'&&AR.id)return;ls.set('o8_upd',APP_VERSION);b.click()},15000)}
setTimeout(()=>{const v=ls.get('o8_upd','');if(v&&v!==APP_VERSION){ls.set('o8_upd','');toast(`✨ Đã tự cập nhật lên bản ${APP_VERSION}`)}},3500);

/* ---------- 🛟 mất ngữ cảnh đồ hoạ (máy nóng, hết bộ nhớ GPU) → tự khôi phục ---------- */
setInterval(()=>{try{const cv=W.renderer&&W.renderer.domElement;if(!cv||cv.dataset.o8)return;cv.dataset.o8=1;
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();O8.ctxLost=Date.now();o8Lost(true)},false);
  cv.addEventListener('webglcontextrestored',()=>{O8.ctxLost=0;o8Lost(false);toast('🛟 Đồ hoạ đã khôi phục');try{applyQuality()}catch(x){}},false)}catch(e){}},2000);
function o8Lost(on){let el=document.getElementById('lost428');if(!on){if(el)el.remove();return}if(el)return;el=document.createElement('div');el.id='lost428';el.className='ask428';
  el.innerHTML='<div>🛟 Đồ hoạ tạm dừng (máy nóng hoặc thiếu bộ nhớ) — đang khôi phục…</div><div class="row" style="justify-content:flex-end"><button class="btn sm">🔄 Tải lại ngay</button></div>';
  el.querySelector('button').onclick=async()=>{try{livePublish3D(true)}catch(e){}try{if(typeof flushState==='function')await flushState()}catch(e){}location.reload()};document.body.appendChild(el);
  setTimeout(()=>{if(O8.ctxLost&&Date.now()-O8.ctxLost>=6000&&!document.hidden){try{livePublish3D(true)}catch(e){}if(typeof flushState==='function')Promise.resolve(flushState()).finally(()=>location.reload());else location.reload()}},6500)}

/* ---------- ⚡ bảng cài đặt ---------- */
const O8T=[['fps','📊 Bảng đo FPS (góc màn hình)'],['heat','🌡️ Cảnh báo khi máy chạy nặng/nóng, nhắc nghỉ sau 1 giờ'],['mem','🧹 Tự dọn bộ nhớ khi để app ở nền'],['cam','🎥 Camera tự tránh tường, toà nhà'],['mmw','🗺️ Giữ bản đồ nhỏ để tự đi tới chỗ đó'],['home','🏠 Nút về nhà nhanh dưới bản đồ'],['net','📶 Hiện chất lượng kết nối với người ấy'],['toast','🔔 Gộp thông báo nhỏ (xếp chồng, đếm ×n)'],['grp','🗂️ Menu ⋯ chia nhóm theo chủ đề'],['duck','🔉 Tự giảm nhạc khi đang gọi thoại & nói'],['upd','🔄 Tự cập nhật khi app ở nền'],['wp','🖼️ Ảnh nền từ ảnh kỷ niệm (ngoài thế giới 3D)']];
function openO8(){const ps=(typeof S!=='undefined'&&S.photos||[]).filter(p=>p&&p.img);
  openSheet('🧰 Tiện ích & tối ưu',`<div class="o8s">${O8T.map(([k,n])=>`<label class="row sm" style="gap:8px"><input type="checkbox" data-o8k="${k}" ${o8(k)?'checked':''} style="width:auto"> ${n}</label>`).join('')}
    ${ps.length?`<div class="lbl">🖼️ Chọn ảnh nền (để trống: đổi theo ngày)</div><div class="o8wp">${ps.slice(0,24).map(p=>`<button data-o8p="${esc(p.id)}" class="${ls.get('o8_wpPick','')===p.id?'on':''}"><img src="${esc(p.img)}" alt="" loading="lazy"></button>`).join('')}</div>`:''}
    <div class="row" style="gap:6px;flex-wrap:wrap"><button class="btn sm" id="o8Mem">🧹 Dọn bộ nhớ ngay</button><button class="btn ghost sm" id="o8Home">🏠 Về nhà</button>${typeof openDen426==='function'?'<button class="btn ghost sm" id="o8Den">🎚️ Mật độ thế giới</button>':''}</div>
    <p class="mu sm" style="margin:0">Mẹo: lái xe bằng nghiêng máy — mở 🚗 cài đặt lái › Kiểu điều khiển › 📱 Nghiêng máy. Karaoke — mở 🎵 Nhạc › Đang phát › 🎤 Karaoke.</p></div>`,()=>{
    document.querySelectorAll('.sheet [data-o8k]').forEach(x=>x.onchange=e=>{o8s(x.dataset.o8k,e.target.checked);if(x.dataset.o8k==='fps')o8Fps(O8.fps,0);if(x.dataset.o8k==='wp')o8Wp()});
    document.querySelectorAll('.sheet [data-o8p]').forEach(x=>x.onclick=()=>{const id=x.dataset.o8p,cur=ls.get('o8_wpPick','');ls.set('o8_wpPick',cur===id?'':id);if(!o8('wp'))o8s('wp',true);o8Wp();closeSheet();setTimeout(openO8,40)});
    const m=document.getElementById('o8Mem');if(m)m.onclick=()=>o8Mem(false);const h=document.getElementById('o8Home');if(h)h.onclick=()=>{closeSheet();typeof need3D==='function'?need3D(o8Home)():o8Home()};
    const d=document.getElementById('o8Den');if(d)d.onclick=()=>{closeSheet();setTimeout(openDen426,60)}})}
(function(){if(typeof searchIndex!=='function')return;const _s=searchIndex;searchIndex=function(){const L=_s();
  L.push({e:'🧰',n:'Tiện ích & tối ưu: FPS, dọn bộ nhớ, camera tránh tường, ảnh nền',k:norm44('hieu nang fps toi uu don bo nho camera tranh tuong anh nen ky niem thong bao cap nhat mang ket noi nong may'),f:openO8});
  L.push({e:'🏠',n:'Về nhà nhanh',k:norm44('ve nha nhanh dich chuyen ve biet thu home'),f:()=>{if(typeof need3D==='function')need3D(o8Home)();else o8Home()}});
  L.push({e:'🎤',n:'Karaoke lời chạy theo nhạc',k:norm44('karaoke loi bai hat chay theo nhac hat'),f:o8Kar});return L}})();
