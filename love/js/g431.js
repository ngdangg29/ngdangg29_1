/* ================= 4.31: 🎨 Giao diện & 🗺️ Bản đồ, khu mới (nhóm 5–6 trong 500 ý tưởng) =================
   Giao diện: ẩn/hiện từng phần HUD · sáng/tối theo hệ thống · màu tự chọn · cỡ chữ kéo thanh · tìm gần đây · menu tròn (giữ nút ⋯)
     mẹo + tiến độ khi tải · chuyển tab mượt · bố cục xoay ngang · vuốt cạnh trái để quay lại · bộ biểu tượng thống nhất
     “Có gì mới” có minh hoạ · khoảng cách tới người ấy · thẻ hồ sơ khi chạm tên người ấy · giảm chuyển động
   Bản đồ: lớp trên bản đồ lớn (ghim, ngắm cảnh, đường mòn, người ấy, lưới toạ độ, loại địa điểm) · ghim chung của đôi ta
     toạ độ · gửi vị trí vào chat (chạm để chỉ đường) · câu chuyện từng địa danh
   Khu mới phía Đông (qua cầu từ Đảo núi lửa): 🌾 Làng quê Việt (đình, chợ quê, cây đa, giếng, cánh đồng, trâu) · ✈️ Sân bay
     (bay tới các khu, nhảy dù xuống) · 🥾 đường đi bộ ven biển & đường mòn núi tuyết · 🌄 điểm ngắm cảnh có ảnh mẫu */
const G31={t:0,dT:0,tipI:0,qMax:0,tabs:[],lp:null,amb:null,trail:null,vpShot:null,zoneSeen:'',buf:null};
const g31=(k,d)=>ls.get('g31_'+k,d),g31s=(k,v)=>ls.set('g31_'+k,v);
const n31=f=>()=>{if(typeof need3D==='function'&&S.tab!=='house')need3D(f)();else f()};
const rm31=()=>!!g31('rm',!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches));

/* ---------- 81) ẩn/hiện từng phần HUD ---------- */
const HUD31=[['mmap','🗺️ Bản đồ nhỏ','#mmap'],['cmp','🧭 La bàn','.cmp47'],['zone','📍 Tên khu đang đứng','#hudZone'],['pt','💞 Thẻ người ấy','#hudPt'],['needs','❤️ Chỉ số nhân vật','#needsHud'],
  ['tr','🔘 Hàng nút góc trên','.hud-tr'],['h428','🏠 Nút về nhà, giờ, đi theo','#hud428'],['br','🎮 Nút hành động (ẩn sẽ khó chơi)','.hud-br'],['crd','📐 Toạ độ của tôi','#crd431']];
(function(){const st=document.createElement('style');st.textContent=HUD31.map(([k,,s])=>`html.h31-${k} .w3d ${s}{display:none!important}`).join('\n');document.head.appendChild(st)})();
function hud31Apply(){const r=document.documentElement;HUD31.forEach(([k])=>r.classList.toggle('h31-'+k,!!g31('hid_'+k,k==='crd')))}
hud31Apply();

/* ---------- 82) sáng/tối theo hệ thống · 83) màu tự chọn · 84) cỡ chữ · 100) giảm chuyển động · 95) biểu tượng thống nhất ---------- */
const MQ31=window.matchMedia?matchMedia('(prefers-color-scheme: dark)'):null;
(function(){const _a=applyTheme;applyTheme=function(){if(ls.get('theme','')==='system'){document.documentElement.setAttribute('data-theme',MQ31&&MQ31.matches?'dark':'light');return}return _a.apply(this,arguments)}})();
if(MQ31){const f=()=>{if(ls.get('theme','')==='system')applyTheme()};MQ31.addEventListener?MQ31.addEventListener('change',f):MQ31.addListener&&MQ31.addListener(f)}
function mix31(hex,w,t){const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const a=p(hex),b=p(w);return '#'+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')).join('')}
(function(){const _l=applyLook;applyLook=function(){const r=_l.apply(this,arguments),R=document.documentElement;
  if(ls.get('accent','rose')==='custom'){const c=g31('acc','#e0446c');if(/^#[0-9a-f]{6}$/i.test(c)){R.style.setProperty('--rose',c);R.style.setProperty('--rose2',mix31(c,'#ffffff',.42))}}
  R.classList.toggle('rm431',rm31());R.classList.toggle('emo431',!!g31('emo',false));if(g31('emo',false))emo31Load();return r}})();
function emo31Load(){if(document.getElementById('emo431f'))return;const l=document.createElement('link');l.id='emo431f';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Noto+Color+Emoji&display=swap';document.head.appendChild(l)}
try{applyTheme();applyLook()}catch(e){}

/* ---------- 85) tìm kiếm: gợi ý gần đây ---------- */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#srR [data-sr]');if(!b)return;const n=(b.textContent||'').replace(b.querySelector('b')?b.querySelector('b').textContent:'','').trim(),em=b.querySelector('b')?b.querySelector('b').textContent:'';
  if(!n)return;const L=g31('recent',[]).filter(x=>x.n!==n);L.unshift({n,e:em});g31s('recent',L.slice(0,8))},true);
(function(){if(typeof openSearch!=='function')return;const _o=openSearch;openSearch=function(q){const r=_o.apply(this,arguments);try{const inp=document.getElementById('srQ'),L=g31('recent',[]);if(!inp||!L.length)return r;
  const box=document.createElement('div');box.className='rc431';box.innerHTML=`<div class="mu sm">🕘 Gần đây <button class="lnk431" data-rcx>xoá</button></div><div class="g-chips">${L.map((x,i)=>`<button class="chip" data-rc="${i}">${esc(x.e)} ${esc(x.n)}</button>`).join('')}</div>`;
  inp.after(box);const sync=()=>{box.hidden=!!inp.value.trim()};inp.addEventListener('input',sync);sync();
  box.querySelector('[data-rcx]').onclick=()=>{g31s('recent',[]);box.remove()};
  box.querySelectorAll('[data-rc]').forEach(c=>c.onclick=()=>{const it=L[+c.dataset.rc],IX=searchIndex(),f=IX.find(x=>x.n===it.n);if(!f){toast('Mục này không còn — thử tìm lại nhé');return}closeSheet();setTimeout(()=>{try{f.f()}catch(e){toast('Chưa mở được mục này')}},80)})}catch(e){}return r}})();

/* ---------- 86) menu tròn khi giữ nút ⋯ ---------- */
function radial31Items(){return [['🗺️','Bản đồ',()=>openBigMap47()],['🔍','Tìm',()=>openSearch()],['📌','Ghim chỗ này',pinHere31],['💌','Gửi vị trí',()=>sendLoc31()],
  ['✈️','Sân bay',n31(()=>tp31('airport31'))],['🌄','Ngắm cảnh',openVP31],['🌤️','Thời tiết',()=>typeof openWx30==='function'&&openWx30()],['🎨','Giao diện',openG31]]}
function radial31(btn){closeRadial31();const cx=innerWidth/2,cy=innerHeight*.48,ov=document.createElement('div');ov.className='rad431';const I=radial31Items(),R=Math.min(128,innerWidth*.33);
  ov.innerHTML=`<div class="rad431-c" style="left:${cx}px;top:${cy}px">✕</div>`+I.map(([e,n],i)=>{const a=-Math.PI/2+i*2*Math.PI/I.length,x=cx+Math.cos(a)*R,y=cy+Math.sin(a)*R;
    return `<button class="rad431-b" data-ri="${i}" style="left:${x}px;top:${y}px;--d:${i*25}ms"><b>${e}</b><span>${n}</span></button>`}).join('');
  document.body.appendChild(ov);haptic(18);ov.onclick=e=>{const b=e.target.closest('[data-ri]');closeRadial31();if(b)setTimeout(()=>{try{I[+b.dataset.ri][2]()}catch(er){}},40)};G31.rad=ov}
function closeRadial31(){if(G31.rad){G31.rad.remove();G31.rad=null}}
(function(){let T=null,fired=false;const tgt=e=>e.target.closest&&e.target.closest('.w3d .wardbtn');
  document.addEventListener('pointerdown',e=>{const b=tgt(e);if(!b)return;fired=false;clearTimeout(T);T=setTimeout(()=>{fired=true;radial31(b)},480)},true);
  ['pointerup','pointercancel','pointerleave'].forEach(k=>document.addEventListener(k,e=>{if(tgt(e)||k!=='pointerleave')clearTimeout(T)},true));
  document.addEventListener('click',e=>{if(fired&&tgt(e)){e.stopPropagation();e.preventDefault();fired=false}},true);
  document.addEventListener('contextmenu',e=>{if(tgt(e))e.preventDefault()},true)})();

/* ---------- 88) mẹo khi tải · 91) tiến độ dựng thế giới ---------- */
const TIPS31=['Giữ nút ⋯ để mở menu tròn: bản đồ, ghim, gửi vị trí…','Chạm tên người ấy ở góc trên để xem thẻ hồ sơ và chỉ đường','Qua cầu phía Đông Đảo núi lửa là tới 🌾 Làng quê và ✈️ Sân bay',
  'Ở sân bay có thể bay tới mọi khu rồi nhảy dù xuống 🪂','Ghim 📌 trên bản đồ lớn được chia sẻ cho cả hai người','Tới 🌄 điểm ngắm cảnh để chụp ảnh mẫu, sưu tầm đủ cả bộ',
  'Vuốt từ mép trái màn hình sang phải để quay lại','Tìm 🔍 “giao diện” để chọn màu riêng, cỡ chữ, ẩn bớt nút trên màn','Bấm ? trên máy tính để xem phím tắt','Đi bộ 🥾 hết đường ven biển để nhận thưởng mỗi ngày'];
function tip31(){return TIPS31[(G31.tipI++ +Math.floor(Date.now()/1000))%TIPS31.length]}
function load31(){const ld=W.wrap&&W.wrap.querySelector('.w3d-load');if(!ld)return;if(!g31('tips',true))return;let p=ld.querySelector('.tip431');
  if(!ld.hidden){if(!p){p=document.createElement('p');p.className='tip431';(ld.firstElementChild||ld).appendChild(p);p.textContent='💡 '+tip31();p._t=Date.now()}else if(Date.now()-p._t>3600){p.textContent='💡 '+tip31();p._t=Date.now()}}}
function prog31(){const q=typeof W48!=='undefined'&&W48.q?W48.q.length:0;if(q>G31.qMax)G31.qMax=q;let el=document.getElementById('bld431');
  if(q>0&&W.ready&&S.tab==='house'&&G31.qMax>3){if(!el){el=document.createElement('div');el.id='bld431';el.className='bld431';(W.wrap||document.body).appendChild(el)}
    const pc=Math.round(100*(1-q/G31.qMax));el.innerHTML=`🏗️ Đang dựng thế giới <b>${pc}%</b><i style="width:${pc}%"></i>`}else if(el){el.classList.add('done');setTimeout(()=>el.remove(),500);if(!q)G31.qMax=0}}

/* ---------- 92) chuyển tab mượt · 94) vuốt cạnh trái để quay lại ---------- */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-tab],[data-go]');if(!b)return;const from=S.tab;setTimeout(()=>{if(S.tab!==from){G31.tabs.push(from);if(G31.tabs.length>12)G31.tabs.shift();
  if(g31('anim',true)&&!rm31()){const m=document.getElementById('main');if(m){m.classList.remove('tab431');void m.offsetWidth;m.classList.add('tab431');setTimeout(()=>m.classList.remove('tab431'),420)}}}},0)},true);
(function(){let st=null;document.addEventListener('pointerdown',e=>{if(!g31('edge',true)||e.clientX>18||e.pointerType==='mouse')return;const sh=!!document.getElementById('scrim');if(!sh&&S.tab==='house')return;st={x:e.clientX,y:e.clientY,t:Date.now(),id:e.pointerId}},true);
  document.addEventListener('pointerup',e=>{const s=st;st=null;if(!s||s.id!==e.pointerId)return;const dx=e.clientX-s.x,dy=Math.abs(e.clientY-s.y);if(dx<70||dy>60||Date.now()-s.t>700)return;back31()},true)})();
function back31(){if(document.getElementById('scrim')){closeSheet();return true}const p=G31.tabs.pop();if(p&&p!==S.tab){const b=document.querySelector(`[data-tab="${p}"]`);if(b){b.click();G31.tabs.pop();return true}}return false}

/* ---------- 96) “Có gì mới” có minh hoạ ---------- */
const emo31=s=>{const m=String(s).match(/^\s*((?:\p{Extended_Pictographic}|\p{Regional_Indicator})(?:️|‍(?:\p{Extended_Pictographic})|\p{Emoji_Modifier})*)/u);return m?m[1]:''};
(function(){const _o=openSheet;openSheet=function(t){const r=_o.apply(this,arguments);try{if(typeof t==='string'&&t.indexOf('Có gì mới')>=0){const ul=document.querySelector('#sheetBody ul');if(ul&&!ul.dataset.g31){ul.dataset.g31=1;
  const it=[...ul.children].map(li=>li.textContent);const cards=document.createElement('div');cards.className='wn431';
  cards.innerHTML=`<div class="wn431-h"><span>🎉</span><b>Bản ${esc(APP_VERSION)}</b><small>${it.length} điều mới</small></div>`+it.map((x,i)=>{const e=emo31(x)||'✨',tx=x.slice(emo31(x).length).trim();return `<div class="wn431-c" style="--i:${i}"><b>${e}</b><span>${esc(tx)}</span></div>`}).join('');ul.replaceWith(cards)}}}catch(e){}return r}})();

/* ---------- 97) khoảng cách tới người ấy · 99) thẻ hồ sơ khi chạm tên ---------- */
function ptDist31(){const me=LV.me,p=LV.pt;if(!me||!p||typeof ptHere47!=='function'||!ptHere47())return null;return Math.round(Math.hypot(p.x-me.x,p.z-me.z)+(Math.abs((p.fl||0)-(me.fl||0))*3))}
function zoneAt31(x,z){let b=null,bd=1e9;(ZONES||[]).forEach(q=>{const d=Math.hypot(q.x-x,q.z-z)-q.r;if(d<bd){bd=d;b=q}});return b&&bd<25?b:null}
function hudDist31(){const el=document.getElementById('hudPt');if(!el)return;let s=el.querySelector('.d431');const d=ptDist31();
  if(d==null){if(s)s.remove();return}if(!s){s=document.createElement('span');s.className='d431';const b=el.querySelector('.pti')||el;b.appendChild(s)}const t=` · ${d>=1000?(d/1000).toFixed(1)+' km':d+' m'}`;if(s.textContent!==t)s.textContent=t}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#hudPt .pti b, #hudPt .d431');if(!b)return;e.stopPropagation();e.preventDefault();openPt31()},true);
function openPt31(){const pw=partner(),p=LV.pt,here=typeof ptHere47==='function'&&ptHere47(),d=ptDist31(),z=p&&here?zoneAt31(p.x,p.z):null;
  const act={sit:'đang ngồi',lie:'đang nằm',sleep:'đang ngủ',ride48:'đang đi tàu/cáp treo',drive:'đang lái xe',dance:'đang nhảy'}[p&&p.act]||(p&&p.moving?'đang đi dạo':'đang đứng');
  openSheet('💞 '+nm(pw),`<div class="pc431"><div class="pc431-a">${esc((charLabel(pw)||'💞').split(' ')[0])}</div><div><b style="font-size:18px">${esc(nm(pw))}</b>
    <div class="mu sm">${here?'🟢 Đang ở trong thế giới 3D':'⚪ Chưa vào nhà'}</div>${here?`<div class="sm">📍 ${z?z.e+' '+esc(z.n):'Ngoài các khu'}${(p.fl||0)?' · tầng '+(p.fl+1):''} · ${act}</div><div class="sm">📏 Cách bạn <b>${d} m</b></div>`:''}</div></div>
    <div class="ixg">${here?`<button class="btn ghost" data-pc="go"><b style="font-size:24px">🧭</b>Chỉ đường tới</button><button class="btn ghost" data-pc="tp"><b style="font-size:24px">✨</b>Tới ngay bên cạnh</button>`:''}
    <button class="btn ghost" data-pc="wave"><b style="font-size:24px">👋</b>Vẫy tay</button><button class="btn ghost" data-pc="loc"><b style="font-size:24px">💌</b>Gửi vị trí của tôi</button><button class="btn ghost" data-pc="chat"><b style="font-size:24px">💬</b>Nhắn tin</button></div>`,()=>{
    document.querySelectorAll('.sheet [data-pc]').forEach(b=>b.onclick=()=>{const k=b.dataset.pc;closeSheet();setTimeout(()=>{
      if(k==='go')guidePt47();if(k==='tp'){const m=LV.me,q=LV.pt;if(!m||!q)return;m.fl=q.fl||0;m.x=q.x+1.2;m.z=q.z+.6;m.y=groundY(m.x,m.z,m.fl);W.target=null;livePublish3D(true);sfx('open')}
      if(k==='wave'){try{emote3D('wave','👋')}catch(e){}}if(k==='loc')sendLoc31();if(k==='chat'){const c=document.querySelector('[data-tab="chat"]');if(c)c.click()}},70)})})}

/* ---------- 115) toạ độ trên màn ---------- */
const DIR31=['Bắc','Đông Bắc','Đông','Đông Nam','Nam','Tây Nam','Tây','Tây Bắc'];let V31=null;
function dir31(){/* bản đồ: −z là Bắc, +x là Đông — lấy theo hướng camera đang nhìn */if(!V31)V31=new THREE.Vector3();W.camera.getWorldDirection(V31);const a=(Math.atan2(V31.x,-V31.z)+2*Math.PI)%(2*Math.PI);return DIR31[Math.round(a/(Math.PI/4))%8]}
function crd31(){if(!W.wrap||!LV.me)return;let el=document.getElementById('crd431');if(!el){el=document.createElement('div');el.id='crd431';el.className='crd431';W.wrap.appendChild(el)}
  const m=LV.me,t=`📐 ${Math.round(m.x)}, ${Math.round(m.z)} · hướng ${dir31()}${(m.fl||0)?' · T'+(m.fl+1):''}`;if(el.textContent!==t)el.textContent=t}

/* ---------- 117) câu chuyện từng địa danh ---------- */
const STORY31={house:'Ngôi biệt thự đầu tiên của đôi ta — nơi mọi hành trình bắt đầu và luôn có đèn chờ người về.',garden:'Khu vườn và hồ bơi: chiều hè ngồi bên thành hồ thả chân, kể nhau nghe chuyện cả ngày.',
  farm:'Trang trại nhỏ trồng rau nuôi gà. Mỗi luống rau là một lần hai đứa cùng gieo hạt.',pond:'Ao câu cá yên ả — người kiên nhẫn nhất sẽ câu được con cá vàng may mắn.',town:'Thị trấn với tiệm bánh, quán cà phê và những con đường lát đá để đi dạo buổi tối.',
  beach:'Bãi biển cát trắng, nơi ngắm hoàng hôn đẹp nhất. Hãy thử viết tên hai người lên cát.',forest:'Rừng thông xào xạc gió, mùa thu lá rơi vàng cả lối đi.',city:'Khu đô thị sáng đèn: trung tâm thương mại, ngân hàng, tàu điện — nhịp sống hối hả mà vẫn có góc lãng mạn.',
  snow:'Núi tuyết quanh năm phủ trắng. Đi cáp treo lên đỉnh, ngắm cả thế giới Đôi Ta dưới chân.',falls:'Thác nước đổ trắng xoá, cầu vồng hiện lên những buổi sáng nắng.',camp:'Khu cắm trại: dựng lều, đốt lửa, nướng kẹo dẻo và đếm sao.',
  temple:'Đền cổ với những pho tượng xoay — giải được câu đố thì cửa bí mật sẽ mở.',island:'Đảo núi lửa giữa biển. Leo lên miệng núi để thấy khói bay, rồi xuống đầm phá tắm mát.',plaza48:'Quảng trường trung tâm với tượng đài và đài phun nước — điểm hẹn của cả thành phố.',
  fun48:'Đôi Ta Land: đu quay, tàu lượn, nhà ma… vui như ngày đầu hẹn hò.',stad48:'Sân vận động — nơi hai người cổ vũ cùng nhau những trận cầu nảy lửa.',flower:'Đồi hoa oải hương, hướng dương và anh đào; cối xay gió quay chậm trên đỉnh đồi.',
  lantern:'Làng đèn lồng bên hồ sen. Tối đến thả đèn hoa đăng, gửi một điều ước.',desert:'Sa mạc ốc đảo: đồi cát vàng, lạc đà, và một hồ nước trong vắt giữa trời nắng.',library:'Thư viện yên tĩnh — mượn một cuốn sách, đọc cùng nhau bên cửa sổ.',
  vault:'Hầm kho báu dưới lòng đất. Chỉ những người can đảm mới đi hết các mật thất.',village31:'Làng quê Việt: cổng làng, cây đa, giếng nước, mái đình rêu phong, chợ quê và cánh đồng lúa thơm mùi rạ.',
  airport31:'Sân bay Đôi Ta: mua vé, lên máy bay cánh quạt, bay qua cả thế giới rồi nhảy dù xuống nơi mình thích.'};
const story31=z=>STORY31[z.k]||`${z.n} — một góc nhỏ của thế giới Đôi Ta. Hãy cùng người ấy khám phá và chụp một tấm ảnh kỷ niệm nhé!`;
function storyCard31(z){if(!g31('story',true)||!W.wrap)return;const seen=g31('storyS',{});if(seen[z.k])return;seen[z.k]=1;g31s('storyS',seen);
  let el=document.getElementById('st431');if(el)el.remove();el=document.createElement('div');el.id='st431';el.className='st431';el.innerHTML=`<b>${z.e} ${esc(z.n)}</b><span>${esc(story31(z))}</span>`;
  el.onclick=()=>el.remove();W.wrap.appendChild(el);setTimeout(()=>{if(el.isConnected){el.classList.add('out');setTimeout(()=>el.remove(),400)}},8000)}
function zoneWatch31(){const m=LV.me;if(!m||(m.fl||0)>0)return;const z=(ZONES||[]).find(q=>Math.hypot(q.x-m.x,q.z-m.z)<q.r);const k=z?z.k:'';if(k!==G31.zoneSeen){G31.zoneSeen=k;if(z)storyCard31(z)}}

/* ---------- 102) ghim chung · 120) gửi vị trí ---------- */
function pins31(){const P=(S.state&&S.state.pins431)||{};return Object.entries(P).filter(([,v])=>v&&typeof v.x==='number').map(([id,v])=>({id,...v}))}
function addPin31(x,z,n,e){const L=pins31();if(L.length>=40){toast('Đã đủ 40 ghim — xoá bớt ghim cũ nhé');return}const id='p'+Date.now().toString(36);
  setState({pins431:{[id]:{x:Math.round(x*10)/10,z:Math.round(z*10)/10,n:String(n||'Ghim').slice(0,40),e:e||'📌',by:S.me,t:Date.now()}}},{silent:true});toast(`📌 Đã ghim “${n||'Ghim'}” — người ấy cũng thấy trên bản đồ`);haptic(12)}
function delPin31(id){setState({pins431:{[id]:null}},{silent:true});toast('🗑️ Đã xoá ghim')}
function pinHere31(){if(!LV.me)return n31(pinHere31)();const m=LV.me,z=zoneAt31(m.x,m.z);ask31('📌 Ghim chỗ này',`Tên ghim (ví dụ: chỗ hẹn, quán ngon…)`,z?'Gần '+z.n:'Chỗ của tôi',v=>addPin31(m.x,m.z,v,'📌'))}
function ask31(title,ph,def,cb,opt){openSheet(title,`<div class="g31a"><input id="a431" maxlength="80" placeholder="${esc(ph)}" value="${esc(def||'')}">${opt||''}<div class="row" style="gap:8px"><button class="btn" id="a431ok">Xong</button><button class="btn ghost" onclick="closeSheet()">Huỷ</button></div></div>`,()=>{
  const i=document.getElementById('a431'),ok=()=>{const v=i.value.trim();closeSheet();cb(v)};document.getElementById('a431ok').onclick=ok;i.onkeydown=e=>{if(e.key==='Enter')ok()};setTimeout(()=>{i.focus();i.select()},60)})}
function locText31(x,z,n){return `📍 ${n} (${Math.round(x)}, ${Math.round(z)})`}
function sendLoc31(x,z,n){const m=LV.me;if(x==null){if(!m){toast('Vào nhà 3D trước để lấy vị trí nhé');return}x=m.x;z=m.z;const zz=zoneAt31(x,z);n=zz?zz.e+' '+zz.n:'Chỗ của tôi'}
  ask31('💌 Gửi vị trí cho người ấy','Lời nhắn kèm theo (không bắt buộc)','Lại đây với em/anh nè 💞',v=>{const t=locText31(x,z,n)+(v?' — '+v:'');sendText(t).then(()=>toast('💌 Đã gửi vị trí vào chat')).catch(()=>{})})}
/* chạm tin nhắn có vị trí trong chat → mở 3D & chỉ đường */
document.addEventListener('click',e=>{const box=e.target.closest&&e.target.closest('#chatList,#wcList,#gcList');if(!box)return;let el=e.target,i=0;while(el&&el!==box&&i<5){const m=/📍\s*([^()\n]{0,60})\((-?\d+),\s*(-?\d+)\)/.exec(el.textContent||'');
  if(m&&(el.textContent||'').length<400){const x=+m[2],z=+m[3],n=m[1].trim()||'vị trí';e.stopPropagation();openSheet('📍 '+n,`<p class="sm">Toạ độ <b>${x}, ${z}</b></p><div class="ixg"><button class="btn ghost" data-l3="go"><b style="font-size:24px">🧭</b>Chỉ đường tới</button><button class="btn ghost" data-l3="tp"><b style="font-size:24px">✨</b>Tới ngay</button><button class="btn ghost" data-l3="pin"><b style="font-size:24px">📌</b>Ghim lên bản đồ</button></div>`,()=>{
      document.querySelectorAll('.sheet [data-l3]').forEach(b=>b.onclick=()=>{const k=b.dataset.l3;closeSheet();if(k==='pin'){addPin31(x,z,n,'📍');return}setTimeout(n31(()=>{if(k==='go')guide47({x,z,fl:0,n,e:'📍'});else tpXZ31(x,z)}),80)})});return}el=el.parentElement;i++}},true);
function tpXZ31(x,z){const m=LV.me;if(!m)return;if(typeof locked47==='function'&&locked47(x,z)){toast(locked47(x,z));return}m.fl=0;m.act='';m.x=x;m.z=z;m.y=groundY(x,z,0);W.target=null;livePublish3D(true);sfx('open');haptic(12)}
function tp31(k){const z=ZONES.find(q=>q.k===k);if(!z)return;if(typeof gotoZone==='function')gotoZone(k)}

/* ---------- 101) lớp trên bản đồ lớn · 119) ký hiệu theo loại ---------- */
const CAT31=[['eat','🍜','Ăn uống','#ff8c42',/[🍜🍹☕🍦🍰🍔🍕🍣🥤🍵🧋🍩🥐🍲🍽🍱🥖🍺🍳🥗🍡🍧🍨🥥🍿]/u],['shop','🛍️','Mua sắm','#4cc9f0',/[🛒🛍🏪👗💐🎁🏬💍🧺🏦💳👠🧸💄🏧]/u],
  ['fun','🎡','Vui chơi','#b5179e',/[🎡🎢🎠🎮🎳🎯🎬🎤⚽🏟🎪🎹🛝🏊🎣🪁🎭🎨🏀🎾🛹🎰🎲🏓]/u],['nat','🌳','Thiên nhiên','#2a9d8f',/[🌸🌲🏖🏜🌾🌋⛰🏞🌊🌴🌄🌻🌷🏕🐟🌿🍃❄🏔]/u]];
const LY31=[['pin','📌','Ghim'],['vp','🌄','Ngắm cảnh'],['tr','🥾','Đường mòn'],['pt','💞','Người ấy'],['grid','📐','Lưới toạ độ']];
function ly31(){return Object.assign({pin:1,vp:1,tr:1,pt:1,grid:0},g31('ly',{}))}
function catPts31(){const L=[];(ZONES||[]).forEach(z=>L.push({x:z.x,z:z.z,ic:z.e}));(W.inter||[]).forEach(i=>{try{if((i.fl||0)!==0||!i.icon||(i.show&&!i.show()))return;L.push({x:i.x,z:i.z,ic:i.icon})}catch(e){}});return L}
(function(){if(typeof bigMap47!=='function')return;const _b=bigMap47;bigMap47=function(b){const r=_b.apply(this,arguments);try{bm31(b)}catch(e){console.warn('bm431',e)}return r}})();
function bm31(b){const box=b&&b.querySelector('.bm47');if(!box||box.querySelector('.ov431'))return;const cv=box.querySelector('canvas'),info=box.querySelector('.bm47-i');if(!cv)return;
  box.style.position='relative';const ov=document.createElement('canvas');ov.className='ov431';cv.after(ov);
  const bar=document.createElement('div');bar.className='ly431';const L=ly31(),C=g31('cat',{});
  bar.innerHTML=LY31.map(([k,e,n])=>`<button class="chip ${L[k]?'on':''}" data-ly="${k}">${e} ${n}</button>`).join('')+CAT31.map(([k,e,n,c])=>`<button class="chip ${C[k]?'on':''}" data-ct="${k}" style="border-color:${c}">${e} ${n}</button>`).join('');
  (info||cv).before(bar);
  bar.querySelectorAll('[data-ly]').forEach(x=>x.onclick=()=>{const o=ly31();o[x.dataset.ly]=o[x.dataset.ly]?0:1;g31s('ly',o);x.classList.toggle('on',!!o[x.dataset.ly])});
  bar.querySelectorAll('[data-ct]').forEach(x=>x.onclick=()=>{const o=g31('cat',{});o[x.dataset.ct]=o[x.dataset.ct]?0:1;g31s('cat',o);x.classList.toggle('on',!!o[x.dataset.ct])});
  const CP=catPts31();let last='';
  const frame=()=>{if(!ov.isConnected)return;requestAnimationFrame(frame);const V=C47.bm;if(!V)return;const Wd=cv.clientWidth,H=cv.clientHeight,dpr=Math.min(2.5,devicePixelRatio||1);
    const key=[V.cx,V.cz,V.s,Wd,H,JSON.stringify(ly31()),JSON.stringify(g31('cat',{})),Object.keys((S.state&&S.state.pins431)||{}).length,LV.me&&Math.round(LV.me.x*2),LV.me&&Math.round(LV.me.z*2),LV.pt&&Math.round(LV.pt.x),LV.pt&&Math.round(LV.pt.z)].join('|');if(key===last)return;last=key;
    ov.style.left=cv.offsetLeft+'px';ov.style.top=cv.offsetTop+'px';ov.style.width=Wd+'px';ov.style.height=H+'px';if(ov.width!==Math.round(Wd*dpr)){ov.width=Math.round(Wd*dpr);ov.height=Math.round(H*dpr)}
    const x=ov.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,Wd,H);drawOv31(x,V,Wd,H,CP)};
  frame();
  /* chạm: nhớ toạ độ; chạm gần ghim/điểm ngắm cảnh → hiện thông tin của nó */
  let dn=null;cv.addEventListener('pointerdown',e=>{dn={x:e.clientX,y:e.clientY}},true);
  cv.addEventListener('pointerup',e=>{const d=dn;dn=null;if(!d||Math.hypot(e.clientX-d.x,e.clientY-d.y)>6)return;const V=C47.bm,r=cv.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top,Wd=cv.clientWidth,H=cv.clientHeight;
    const wx=V.cx+(px-Wd/2)/V.s,wz=V.cz+(py-H/2)/V.s;C47.tap31={x:wx,z:wz};const P=(a,c)=>[Wd/2+(a-V.cx)*V.s,H/2+(c-V.cz)*V.s];let hit=null,bd=20;
    if(ly31().pin)pins31().forEach(p=>{const [a,c]=P(p.x,p.z),q=Math.hypot(a-px,c-py);if(q<bd){bd=q;hit={pin:p}}});if(ly31().vp)VP31.forEach(v=>{const [a,c]=P(v.x,v.z),q=Math.hypot(a-px,c-py);if(q<bd){bd=q;hit={vp:v}}});
    if(hit)setTimeout(()=>pinInfo31(info,hit),0)},true);
  /* thêm nút vào ô thông tin khi chọn một điểm */
  if(info)new MutationObserver(()=>{if(info.querySelector('.x431')||!info.querySelector('[data-g=go]'))return;const t=C47.tap31||{x:LV.me.x,z:LV.me.z},nmEl=info.querySelector('b'),raw=nmEl?nmEl.textContent:'Điểm đã chọn';
    const zn=(ZONES||[]).find(q=>raw.indexOf(q.n)>=0),x0=zn?zn.x:t.x,z0=zn?zn.z:t.z,n0=raw.replace(/^\S+\s/,'').trim()||'Điểm đã chọn',e0=(raw.match(/^\S+/)||['📌'])[0];
    const d=document.createElement('div');d.className='x431 row';d.innerHTML=`<span class="mu sm">📐 ${Math.round(x0)}, ${Math.round(z0)}</span><span class="sp"></span><button class="btn ghost sm" data-x3="pin">📌 Ghim</button><button class="btn ghost sm" data-x3="send">💌 Gửi</button>${zn?'<button class="btn ghost sm" data-x3="story">📜 Chuyện</button>':''}`;
    info.appendChild(d);d.querySelectorAll('[data-x3]').forEach(bt=>bt.onclick=()=>{const k=bt.dataset.x3;if(k==='story'){toast('📜 '+story31(zn));return}closeSheet();setTimeout(()=>{if(k==='pin')ask31('📌 Ghim lên bản đồ','Tên ghim',n0,v=>addPin31(x0,z0,v,'📌'));else sendLoc31(x0,z0,e0+' '+n0)},80)})}).observe(info,{childList:true,subtree:true})}
function pinInfo31(info,h){if(!info)return;const me=LV.me;if(h.pin){const p=h.pin,mine=p.by===S.me,d=Math.round(Math.hypot(p.x-me.x,p.z-me.z));
    info.innerHTML=`<div class="row" style="gap:6px;flex-wrap:wrap"><b>${esc(p.e||'📌')} ${esc(p.n)}</b><span class="mu sm">${d} m · ${mine?'bạn ghim':'người ấy ghim'} · ${new Date(p.t).toLocaleDateString('vi-VN')}</span><span class="sp"></span><button class="btn sm" data-p3="go">🧭 Chỉ đường</button><button class="btn ghost sm" data-p3="tp">✨ Đi ngay</button><button class="btn ghost sm" data-p3="del">🗑️</button></div>`;
    info.querySelectorAll('[data-p3]').forEach(b=>b.onclick=()=>{const k=b.dataset.p3;if(k==='del'){delPin31(p.id);info.innerHTML='Đã xoá ghim.';return}closeSheet();if(k==='go')guide47({x:p.x,z:p.z,fl:0,n:p.n,e:p.e||'📌'});else tpXZ31(p.x,p.z)})}
  else if(h.vp){const v=h.vp,ok=vpDone31()[v.k];info.innerHTML=`<div class="row" style="gap:6px;flex-wrap:wrap"><b>🌄 ${esc(v.n)}</b><span class="mu sm">${ok?'✅ đã chụp ảnh mẫu':'chưa tới'}</span><span class="sp"></span><button class="btn sm" data-v3="go">🧭 Chỉ đường</button><button class="btn ghost sm" data-v3="tp">✨ Đi ngay</button></div>`;
    info.querySelectorAll('[data-v3]').forEach(b=>b.onclick=()=>{closeSheet();if(b.dataset.v3==='go')guide47({x:v.x,z:v.z,fl:0,n:v.n,e:'🌄'});else tpXZ31(v.x,v.z)})}}
const EM31='"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
function drawOv31(x,V,Wd,H,CP){const P=(a,c)=>[Wd/2+(a-V.cx)*V.s,H/2+(c-V.cz)*V.s],L=ly31(),C=g31('cat',{}),me=LV.me,inV=(a,c)=>a>-20&&a<Wd+20&&c>-20&&c<H+20;x.textAlign='center';x.textBaseline='middle';
  /* khu Đông (nếu ảnh nền chưa có) */
  {const [a,c]=P(E31.x0+6,E31.z0+6),[a2,c2]=P(E31.x1-6,E31.z1-6);if(a2>0&&a<Wd&&c2>0&&c<H){x.setLineDash([5,4]);x.strokeStyle='rgba(120,90,40,.7)';x.lineWidth=1.5;x.strokeRect(a,c,a2-a,c2-c);x.setLineDash([]);
    const [b1,b2]=P(BR31.xa||158,80),[b3]=P(E31.x0+8,80);x.strokeStyle='rgba(150,120,90,.85)';x.lineWidth=Math.max(2,5.4*V.s);x.beginPath();x.moveTo(b1,b2);x.lineTo(b3,b2);x.stroke()}}
  if(L.grid){const st=[5,10,20,50,100].find(v=>v*V.s>=46)||100,x0=V.cx-Wd/2/V.s,z0=V.cz-H/2/V.s;x.strokeStyle='rgba(43,26,48,.22)';x.lineWidth=1;x.font='600 9px system-ui,sans-serif';x.fillStyle='rgba(43,26,48,.75)';
    for(let g=Math.ceil(x0/st)*st;g<x0+Wd/V.s;g+=st){const [a]=P(g,0);x.beginPath();x.moveTo(a,0);x.lineTo(a,H);x.stroke();x.fillText(g,a,H-30)}
    for(let g=Math.ceil(z0/st)*st;g<z0+H/V.s;g+=st){const [,c]=P(0,g);x.beginPath();x.moveTo(0,c);x.lineTo(Wd,c);x.stroke();x.fillText(g,Wd-16,c)}}
  if(L.tr)TR31.forEach(t=>{x.setLineDash([4,4]);x.strokeStyle=t.c;x.lineWidth=2.5;x.beginPath();t.pts.forEach((p,i)=>{const [a,c]=P(p[0],p[1]);i?x.lineTo(a,c):x.moveTo(a,c)});if(t.loop)x.closePath();x.stroke();x.setLineDash([]);
    const [a,c]=P(t.pts[0][0],t.pts[0][1]);if(inV(a,c)){x.font=`15px ${EM31}`;x.fillText('🥾',a,c)}});
  const on=CAT31.filter(c=>C[c[0]]);if(on.length)CP.forEach(p=>{const k=on.find(c=>c[4].test(p.ic));if(!k)return;const [a,c]=P(p.x,p.z);if(!inV(a,c))return;x.strokeStyle=k[3];x.lineWidth=3;x.fillStyle=k[3]+'33';x.beginPath();x.arc(a,c,13,0,7);x.fill();x.stroke()});
  if(L.vp){const D=vpDone31();VP31.forEach(v=>{const [a,c]=P(v.x,v.z);if(!inV(a,c))return;x.fillStyle=D[v.k]?'rgba(42,157,143,.9)':'rgba(255,255,255,.9)';x.beginPath();x.arc(a,c,10,0,7);x.fill();x.font=`12px ${EM31}`;x.fillText(D[v.k]?'📷':'🌄',a,c+1)})}
  if(L.pin)pins31().forEach(p=>{const [a,c]=P(p.x,p.z);if(!inV(a,c))return;x.font=`18px ${EM31}`;x.fillText(p.e||'📌',a,c-8);if(V.s>1.1){x.font='700 10px system-ui,sans-serif';const w=x.measureText(p.n).width+8;x.fillStyle=p.by===S.me?'rgba(224,68,108,.85)':'rgba(31,120,209,.85)';x.fillRect(a-w/2,c+3,w,14);x.fillStyle='#fff';x.fillText(p.n,a,c+10)}});
  if(L.pt&&me&&typeof ptHere47==='function'&&ptHere47()&&(LV.pt.fl||0)===0){const [a,c]=P(me.x,me.z),[b,d]=P(LV.pt.x,LV.pt.z);x.strokeStyle='rgba(255,95,134,.8)';x.lineWidth=2;x.setLineDash([3,4]);x.beginPath();x.moveTo(a,c);x.lineTo(b,d);x.stroke();x.setLineDash([]);
    const m=[(a+b)/2,(c+d)/2],t=Math.round(Math.hypot(LV.pt.x-me.x,LV.pt.z-me.z))+' m';x.font='700 10px system-ui,sans-serif';const w=x.measureText(t).width+10;x.fillStyle='rgba(255,95,134,.92)';x.fillRect(m[0]-w/2,m[1]-8,w,16);x.fillStyle='#fff';x.fillText(t,m[0],m[1])}
  if(me){const t=`📐 Tôi: ${Math.round(me.x)}, ${Math.round(me.z)}   Giữa: ${Math.round(V.cx)}, ${Math.round(V.cz)}`;x.font='600 10px system-ui,sans-serif';const w=x.measureText(t).width+12;x.fillStyle='rgba(255,255,255,.85)';x.fillRect(Wd-w-8,H-22,w,15);x.fillStyle='#2b1a30';x.textAlign='left';x.fillText(t,Wd-w-2,H-14.5);x.textAlign='center'}}

/* ================= 🌾 Khu Đông: Làng quê & ✈️ Sân bay (qua cầu từ Đảo núi lửa) ================= */
const E31={x0:250,x1:350,z0:-64,z1:150},BR31={xa:0,xb:262,ya:0,yb:0,z0:77.3,z1:82.7},POND31={x:272,z:-4,r:5.5},PAD31={x0:314,x1:344,z0:-54,z1:8},RW31={x0:266,x1:338,z:125,w:10};
const inE31=(x,z)=>x>E31.x0-4&&x<E31.x1+4&&z>E31.z0-4&&z<E31.z1+4,inPad31=(x,z)=>x>PAD31.x0&&x<PAD31.x1&&z>PAD31.z0&&z<PAD31.z1;
function hE31(x,z){const d=Math.min(x-E31.x0,E31.x1-x,z-E31.z0,E31.z1-z);if(d<=0)return -1.6;let b=.1+vn48(x/11,z/11)*.22;
  if(inPad31(x,z))b=.04;else if(z>30)b=.07+vn48(x/15,z/15)*.05;
  const dp=Math.hypot(x-POND31.x,z-POND31.z);if(dp<POND31.r+3)b=b*sm48((dp-POND31.r)/3)-.6*(1-sm48((dp-POND31.r+.5)/2));
  return d<10?-1.6+(b+1.6)*sm48(d/10):b}
function brY31(x){const t=clamp((x-BR31.xa)/(BR31.xb-BR31.xa),0,1);return BR31.ya+(BR31.yb-BR31.ya)*t+Math.sin(Math.PI*t)*3.2}
const onBr31=(x,z)=>BR31.xa&&z>BR31.z0-.4&&z<BR31.z1+.4&&x>=BR31.xa&&x<=BR31.xb;
(function(){const _g=groundY;groundY=function(x,z,fl){if(!fl){if(onBr31(x,z)){const u=inE31(x,z)?hE31(x,z):_g.call(this,x,z,0);return Math.max(brY31(x),u)}if(inE31(x,z))return hE31(x,z)}return _g.apply(this,arguments)};
  G31.g0=_g})();
/* tìm mép bờ Đông của đảo trên trục z=80 để nối cầu (chạy khi dựng khu) */
function br31Init(){if(BR31.xa)return;const _g=G31.g0;for(let x=160;x>130;x-=.5){let h=-9;try{h=_g(x,80,0)}catch(e){}if(h>.25){BR31.xa=x;BR31.ya=h;break}}if(!BR31.xa){BR31.xa=150;BR31.ya=.3}BR31.yb=hE31(BR31.xb,80);
  if(typeof RG48!=='undefined')RG48.br31=[BR31.xa-2,BR31.xb+1,BR31.z0,BR31.z1]}
if(typeof RG48!=='undefined'){RG48.east31=[E31.x0+6,E31.x1-6,E31.z0+6,E31.z1-6];RG48.br31=[1,0,1,0]}
(function(){if(typeof ok48!=='function')return;const _o=ok48;ok48=function(x,z){return _o(x,z)||inR48(RG48.east31,x,z)||(inR48(RG48.br31,x,z)&&open48('isl'))}})();
(function(){if(typeof wBound!=='function')return;const _w=wBound;wBound=function(p){if(ok48(p.x,p.z))return;const q={x:p.x,z:p.z};_w(q);const R=[RG48.east31];if(open48('isl'))R.push(RG48.br31);
  let bx=q.x,bz=q.z,bd=(q.x-p.x)**2+(q.z-p.z)**2;R.forEach(r=>{const nx=clamp(p.x,r[0],r[1]),nz=clamp(p.z,r[2],r[3]),d=(nx-p.x)**2+(nz-p.z)**2;if(d<bd){bd=d;bx=nx;bz=nz}});p.x=bx;p.z=bz}})();
if(typeof ZONES!=='undefined')ZONES.push({k:'village31',n:'Làng quê',e:'🌾',x:300,z:-18,r:36},{k:'airport31',n:'Sân bay',e:'✈️',x:302,z:92,r:42});

/* điểm ngắm cảnh & đường mòn (dùng chung cho bản đồ) */
const VP31=[{k:'brg',n:'Cầu dây văng lúc hoàng hôn',x:79,z:80,look:[128,80]},{k:'snow',n:'Đỉnh núi tuyết',x:typeof CB48!=='undefined'?CB48.t.x+2:-101,z:typeof CB48!=='undefined'?CB48.t.z+2:1,look:[0,10]},
  {k:'banyan',n:'Gốc đa nhìn ra đồng lúa',x:310,z:18,look:[336,-30]},{k:'runway',n:'Đầu đường băng',x:262,z:118,look:[338,125]},{k:'bridge31',n:'Giữa cầu sang làng',x:206,z:80,look:[300,40]},
  {k:'lotus',n:'Hồ sen làng đèn lồng',x:DX6+2,z:-90,look:[DX6,-104]},{k:'plaza',n:'Quảng trường trung tâm',x:0,z:126,look:[0,140]}];
function vpDone31(){return g31('vp',{})}
const TR31=[{k:'coast',n:'Đường đi bộ ven biển (làng quê – sân bay)',c:'#c08552',loop:true,pts:[[258,-54],[300,-56],[342,-54],[343,0],[343,60],[342,142],[300,143],[258,142],[257,100],[257,60],[257,0]]},
  {k:'mtn',n:'Đường mòn lên núi tuyết',c:'#6d6875',pts:(()=>{if(typeof CB48==='undefined')return [[-72,36],[-103,-1]];const a=CB48.b,b=CB48.t,P=[];for(let i=0;i<=6;i++){const t=i/6,s=i%2?3.5:-3.5;P.push([a.x+(b.x-a.x)*t+(i&&i<6?s:0),a.z+(b.z-a.z)*t+(i&&i<6?-s*.6:0)])}return P})()}];

function plane31(c){const g=new THREE.Group(),b=c||'#f4f1ea';const f=mesh(cyl(.62,.42,6.2,12),b,0,.9,0,g);f.rotation.x=Math.PI/2;mesh(sph(.62,12,8),b,0,.9,3.1,g);mesh(cone(.42,1.2,12),b,0,.9,-3.7,g).rotation.x=-Math.PI/2;
  bx48(8.6,.12,1.3,c?'#e0446c':'#e0446c',0,.78,.6,g);bx48(3,.1,.8,'#e0446c',0,1.05,-3.6,g);bx48(.1,1.2,1,'#e0446c',0,1.6,-3.7,g);bx48(.04,.04,.04,'#222',0,0,0,g);
  const pr=new THREE.Group();pr.position.set(0,.9,3.72);g.add(pr);bx48(.12,1.9,.06,'#333',0,0,0,pr);mesh(sph(.14,8,6),'#ffb703',0,0,0,pr);g.userData.prop=pr;
  mesh(cyl(.05,.05,.7,6),'#555',-.9,.4,1.2,g);mesh(cyl(.05,.05,.7,6),'#555',.9,.4,1.2,g);[[-.9,1.2],[.9,1.2],[0,-3.1]].forEach(([x,z])=>{const w=mesh(cyl(.22,.22,.14,10),'#222',x,.18,z,g);w.rotation.z=Math.PI/2});
  bx48(1.1,.45,.08,'#9ad1f5',0,1.6,1.65,g);for(let i=0;i<4;i++)mesh(sph(.12,8,6),'#9ad1f5',.6,1.05,.4-i*.8,g),mesh(sph(.12,8,6),'#9ad1f5',-.6,1.05,.4-i*.8,g);return g}
function chute31(){const g=new THREE.Group(),c=mesh(sph(1.6,14,8),'#ff5f86',0,3.2,0,g);c.scale.y=.45;[0,1,2,3].forEach(i=>{const a=i*Math.PI/2+.78,l=mesh(cyl(.015,.015,2.6,4),'#fff',Math.cos(a)*.8,1.9,Math.sin(a)*.8,g);l.rotation.z=-Math.cos(a)*.35;l.rotation.x=Math.sin(a)*.35});return g}
function vhouse31(x,z,ry,g,wc,rc){const h=new THREE.Group();h.position.set(x,hE31(x,z),z);h.rotation.y=ry;g.add(h);bx48(5,2.3,4,wc||'#efe0bf',0,1.15,0,h);const r=mesh(cone(3.75,1.7,4),rc||'#8c3b24',0,3.15,0,h);r.rotation.y=Math.PI/4;r.scale.z=.82;
  bx48(.9,1.6,.08,'#6b4226',0,.8,2.02,h);bx48(.8,.7,.06,'#7ec8e3',-1.6,1.4,2.02,h);bx48(.8,.7,.06,'#7ec8e3',1.6,1.4,2.02,h);bx48(5.6,.25,4.6,'#b08d57',0,.12,0,h);
  const sw=Math.abs(Math.sin(ry))>.5;sw?box48(x-2.2,x+2.2,z-2.7,z+2.7):box48(x-2.7,x+2.7,z-2.2,z+2.2);return h}
function buildE31(){if(W48.G.east31)return;br31Init();const g=grp48('east31'),lo=quality()==='low',R=seeded(4310),Y=hE31,mon=new Date().getMonth()+1,gold=[5,6,9,10].includes(mon);
  const ter=terrMesh48(E31.x0-2,E31.x1+2,E31.z0-2,E31.z1+2,lo?3:2,(x,z)=>Y(x,z),(x,z,h,c)=>{const n=vn48(x/6,z/6);c.set(h<-.2?'#e9d7a5':n>.6?'#93cf73':'#86c46a');
    if(inPad31(x,z))c.set(gold?(n>.5?'#e6c35c':'#d8b24a'):(n>.5?'#7cc95d':'#6dbb52'));if(z>30&&x>262&&x<338)c.lerp(new THREE.Color('#9fca7d'),.5);
    const dp=Math.hypot(x-POND31.x,z-POND31.z);if(dp<POND31.r+2)c.lerp(new THREE.Color('#c9b48a'),1-sm48((dp-POND31.r)/2));if(h<0&&h>-1.2)c.lerp(new THREE.Color('#ead9a8'),.8)});
  ter.position.y=.02;g.add(ter);
  const sea=new THREE.Mesh(new THREE.PlaneGeometry(121.4,260),W48.seaMat||waterMat48(.8));sea.rotation.x=-PI48/2;sea.position.set(303.3,.025,43);sea.renderOrder=2;sea.userData.dyn=1;g.add(sea);
  /* ---- cầu sang làng ---- */
  const bg=new THREE.Group();g.add(bg);const n=Math.ceil((BR31.xb-BR31.xa)/3);for(let i=0;i<n;i++){const xa=BR31.xa+i*(BR31.xb-BR31.xa)/n,xb=BR31.xa+(i+1)*(BR31.xb-BR31.xa)/n,ya=brY31(xa),yb=brY31(xb),m=bx48(xb-xa+.1,.32,5.6,'#d9c7ad',(xa+xb)/2,(ya+yb)/2-.16,80,bg);m.rotation.z=Math.atan2(yb-ya,xb-xa);
    if(i%2===0){[77.2,82.8].forEach(z=>{bx48(.16,1,.16,'#8d6e63',xa,ya+.5,z,bg)});if(i%6===0)[77.2,82.8].forEach(z=>{mesh(cyl(.05,.05,2.6,6),'#555',xa,ya+1.3,z,bg);const L=mesh(sph(.2,8,6),M('#fff6d5',{emissive:'#ffcf66',emissiveIntensity:.8}),xa,ya+2.7,z,bg);L.userData.lamp31=1})}
    [77.2,82.8].forEach(z=>{const r=bx48(xb-xa+.1,.1,.1,'#a1887f',(xa+xb)/2,(ya+yb)/2+.95,z,bg);r.rotation.z=Math.atan2(yb-ya,xb-xa)})}
  for(let i=1;i<6;i++){const x=BR31.xa+(BR31.xb-BR31.xa)*i/6;mesh(cyl(.6,.8,Math.max(1,brY31(x)+2.2),8),'#bfb3a5',x,(brY31(x)-2.2)/2-.2,80,bg)}
  sign48('🌾 Làng quê · ✈️ Sân bay ➡️',BR31.xa+4,BR31.ya+3,80,.55,g);sign48('🌋 Đảo núi lửa ⬅️',BR31.xb-6,BR31.yb+3,80,.5,g);
  /* ---- 🌾 làng quê ---- */
  const v=new THREE.Group();g.add(v);
  /* cổng làng */
  [[-3.2],[3.2]].forEach(([dx])=>{bx48(1.1,4.2,1.1,'#d8cbb0',300+dx,2.1,24,v);col48(300+dx,24,.8)});bx48(8,.6,1.4,'#d8cbb0',300,4.4,24,v);const gr=mesh(cone(4.6,1.2,4),'#7f2a1d',300,5.3,24,v);gr.rotation.y=Math.PI/4;gr.scale.z=.3;
  sign48('🏯 LÀNG ĐÔI TA',300,3.4,24.8,.6,g);
  /* cây đa, giếng */
  const ban=new THREE.Group();ban.position.set(300,Y(300,8),8);v.add(ban);mesh(cyl(1,1.7,6.5,9),'#6d4c3d',0,3.2,0,ban);for(let i=0;i<7;i++){const a=i*.9;const rt=mesh(cyl(.12,.2,4.5,5),'#6d4c3d',Math.cos(a)*1.6,2.1,Math.sin(a)*1.6,ban);rt.rotation.z=Math.cos(a)*.3;rt.rotation.x=-Math.sin(a)*.3}
  [[0,8.4,0,4.6],[3,7.4,1.5,3.2],[-3,7.6,-1,3.4],[1,7.2,-3,3],[-1.5,7.3,3,3.1],[0,10,0,3]].forEach(([x,y,z,r])=>{const c=mesh(sph(r,10,8),'#3f8f3a',x,y,z,ban);c.scale.y=.7});col48(300,8,1.9);
  const wl=new THREE.Group();wl.position.set(307,Y(307,4),4);v.add(wl);mesh(cyl(1,1.05,.8,14),'#a8a29e',0,.4,0,wl);mesh(cyl(.85,.85,.82,14),'#2f4858',0,.42,0,wl);bx48(.15,1.8,.15,'#6d4c3d',-1,.9,0,wl);bx48(.15,1.8,.15,'#6d4c3d',1,.9,0,wl);bx48(2.3,.15,.15,'#6d4c3d',0,1.8,0,wl);col48(307,4,1.1);
  /* đình làng */
  const dn=new THREE.Group();dn.position.set(300,Y(300,-34),-34);v.add(dn);bx48(15,.7,9,'#b9a07a',0,.35,0,dn);for(let i=-3;i<=3;i++)[-3.4,3.4].forEach(z=>mesh(cyl(.25,.28,3.2,10),'#b5332e',i*2.1,2.3,z,dn));
  bx48(13,2.6,5.6,'#e8d3a6',0,2.0,-1,dn);const dr=mesh(cone(9.4,3.6,4),'#6e2a1b',0,5.4,0,dn);dr.rotation.y=Math.PI/4;dr.scale.z=.62;bx48(13.5,.3,.4,'#4a1d12',0,7.1,0,dn);
  [-6.6,6.6].forEach(x=>{const s=emojiSprite('🐉',1.4);s.position.set(x,7.3,0);dn.add(s)});const dsg=textSprite('ĐÌNH LÀNG',{h:.45,bg:'rgba(110,42,27,.9)',fg:'#ffd166'});dsg.position.set(0,4.3,4.7);dn.add(dsg);box48(292.5,307.5,-38.5,-29.6);
  /* nhà dân */
  [[276,-44,0],[288,-48,0],[276,-30,Math.PI/2],[264,-16,Math.PI/2],[284,14,Math.PI],[316,16,Math.PI],[326,-58+4,0]].forEach(([x,z,r],i)=>vhouse31(x,z,r,v,['#efe0bf','#f3e6cf','#e9d8b4'][i%3],['#8c3b24','#7a3420','#9a4a2c'][i%3]));
  /* chợ quê */
  const FR=['🍉','🥭','🍌','🐟','🌶️','🥬','🍊','🌽'];for(let i=0;i<5;i++){const sx=280+(i%3)*6,sz=-6+Math.floor(i/3)*7,s=new THREE.Group();s.position.set(sx,Y(sx,sz),sz);v.add(s);
    [[-1.3,-.9],[1.3,-.9],[-1.3,.9],[1.3,.9]].forEach(([a,b])=>bx48(.1,2.2,.1,'#7b5e3b',a,1.1,b,s));const rf=bx48(3,.08,2.3,['#e76f51','#2a9d8f','#e9c46a','#f4a261','#264653'][i],0,2.25,0,s);rf.rotation.x=.15;bx48(2.4,.7,1.2,'#a47148',0,.35,.2,s);
    [0,1].forEach(j=>{const e=emojiSprite(FR[(i*2+j)%FR.length],.55);e.position.set(-.5+j,0.95,.2);s.add(e)});box48(sx-1.3,sx+1.3,sz-.5,sz+.9)}
  sign48('🧺 Chợ quê',286,3,-9.5,.55,g);
  /* ao làng */
  {const w=new THREE.Mesh(new THREE.CircleGeometry(POND31.r+.6,36),waterMat48(.85));w.rotation.x=-PI48/2;w.position.set(POND31.x,-.12,POND31.z);w.userData.dyn=1;g.add(w);col48(POND31.x,POND31.z,POND31.r-.4);
    for(let i=0;i<7;i++){const a=i*.9,l=mesh(cyl(.45,.45,.02,10),'#3d8b40',POND31.x+Math.cos(a)*3,-.06,POND31.z+Math.sin(a)*3,g);if(i%2){const f=emojiSprite('🪷',.5);f.position.set(POND31.x+Math.cos(a)*3,.2,POND31.z+Math.sin(a)*3);g.add(f)}}}
  /* ruộng lúa: bờ ruộng + khóm lúa */
  for(let x=PAD31.x0;x<=PAD31.x1;x+=6)bx48(.5,.22,PAD31.z1-PAD31.z0,'#8a7a4f',x,.1,(PAD31.z0+PAD31.z1)/2,v);for(let z=PAD31.z0;z<=PAD31.z1;z+=6)bx48(PAD31.x1-PAD31.x0,.22,.5,'#8a7a4f',(PAD31.x0+PAD31.x1)/2,.1,z,v);
  {const N=lo?500:1400,im=inst48(cone(.13,.6,4),gold?'#e2bf52':'#64b844',N,g),o=new THREE.Object3D();im.userData.dyn=1;im.castShadow=false;let k=0;
    for(let i=0;i<N*2&&k<N;i++){const x=PAD31.x0+.6+R()*(PAD31.x1-PAD31.x0-1.2),z=PAD31.z0+.6+R()*(PAD31.z1-PAD31.z0-1.2);if(Math.abs(((x-PAD31.x0)%6))<.5||Math.abs(((z-PAD31.z0)%6))<.5)continue;
      o.position.set(x,.3,z);o.rotation.set((R()-.5)*.25,R()*6,(R()-.5)*.25);o.scale.setScalar(.8+R()*.5);o.updateMatrix();im.setMatrixAt(k++,o.matrix)}im.count=k;im.instanceMatrix.needsUpdate=true;G31.rice=im}
  /* bù nhìn */
  {const s=new THREE.Group();s.position.set(329,.1,-22);v.add(s);bx48(.12,2.4,.12,'#7b5e3b',0,1.2,0,s);bx48(1.8,.1,.1,'#7b5e3b',0,1.8,0,s);bx48(.9,.9,.4,'#4f6d7a',0,1.65,0,s);mesh(sph(.28,8,6),'#e9d8a6',0,2.35,0,s);mesh(cone(.55,.4,10),'#d4b16a',0,2.6,0,s)}
  /* lũy tre */
  {const N=lo?60:150,im=inst48(cyl(.07,.09,6,5),'#7da84a',N,g),il=inst48(sph(.7,6,5),'#5f9a3a',N,g),o=new THREE.Object3D();im.castShadow=il.castShadow=false;let k=0;
    const P=[];for(let z=-56;z<=20;z+=1.6)P.push([257.5,z]);for(let x=262;x<=346;x+=1.8)P.push([x,-59]);P.forEach(([x,z])=>{if(k>=N)return;for(let j=0;j<2&&k<N;j++){const xx=x+(R()-.5)*1.4,zz=z+(R()-.5)*1.2,h=4.5+R()*2.5;
      o.position.set(xx,hE31(xx,zz)+h/2,zz);o.rotation.set((R()-.5)*.2,0,(R()-.5)*.2);o.scale.set(1,h/6,1);o.updateMatrix();im.setMatrixAt(k,o.matrix);o.position.y=hE31(xx,zz)+h;o.scale.set(1,.8,1);o.updateMatrix();il.setMatrixAt(k,o.matrix);k++}});
    im.count=il.count=k;im.instanceMatrix.needsUpdate=il.instanceMatrix.needsUpdate=true}
  /* con trâu */
  {const t=new THREE.Group();t.userData.dyn=1;g.add(t);bx48(1,.9,2,'#4a4e57',0,1,0,t);bx48(.6,.6,.8,'#4a4e57',0,1.25,1.3,t);[-1,1].forEach(s=>{const h=mesh(cone(.09,.6,6),'#e9e3d0',s*.42,1.65,1.25,t);h.rotation.z=-s*1.1});
    [[-.35,-.7],[.35,-.7],[-.35,.7],[.35,.7]].forEach(([a,b])=>bx48(.22,.7,.22,'#3d4048',a,.35,b,t));G31.buf={g:t,a:0}}
  /* ---- ✈️ sân bay ---- */
  const ap=new THREE.Group();g.add(ap);
  bx48(RW31.x1-RW31.x0,.06,RW31.w,'#4a4e57',(RW31.x0+RW31.x1)/2,.1,RW31.z,ap);for(let x=RW31.x0+4;x<RW31.x1-2;x+=7)bx48(3.6,.02,.35,'#f1f1f1',x,.14,RW31.z,ap);
  [RW31.z-RW31.w/2+.4,RW31.z+RW31.w/2-.4].forEach(z=>bx48(RW31.x1-RW31.x0,.02,.18,'#f1f1f1',(RW31.x0+RW31.x1)/2,.14,z,ap));
  for(let x=RW31.x0;x<=RW31.x1;x+=6)[RW31.z-RW31.w/2-.3,RW31.z+RW31.w/2+.3].forEach(z=>{const l=mesh(sph(.12,6,4),M('#fff2b3',{emissive:'#ffd166',emissiveIntensity:.9}),x,.2,z,ap);l.castShadow=false;l.userData.lamp31=1});
  bx48(40,.05,22,'#6c7079',318,.09,104,ap);bx48(8,.05,14,'#6c7079',302,.09,112,ap);
  /* nhà ga */
  bx48(34,6,14,'#dfe7ee',317,3,77,ap);bx48(34.6,.5,14.6,'#9fb3c8',317,6.2,77,ap);for(let i=0;i<8;i++)bx48(3.2,3.6,.1,'#7ec8e3',302+i*4.3,2.4,69.95,ap);bx48(3,2.6,.12,'#455a64',317,1.3,69.9,ap);
  sign48('✈️ SÂN BAY ĐÔI TA',317,7.4,70,.75,g);box48(300,334,70,84);
  /* đài kiểm soát */
  mesh(cyl(1.2,1.5,13,12),'#e5e5e5',288,6.5,90,ap);mesh(cyl(2.2,2,2.2,12),'#7ec8e3',288,14.1,90,ap);mesh(cyl(2.5,2.5,.4,12),'#9fb3c8',288,15.4,90,ap);col48(288,90,1.6);
  const bc=mesh(sph(.25,8,6),M('#ff4d4d',{emissive:'#ff0000',emissiveIntensity:1}),288,15.9,90,ap);bc.userData.dyn=1;G31.beacon=bc;
  /* túi gió */
  bx48(.12,4,.12,'#888',340,2,116,ap);{const s=mesh(cone(.35,1.6,10),'#ff7b00',340,3.8,116.9,ap);s.rotation.x=Math.PI/2;s.userData.dyn=1;G31.sock=s}
  /* máy bay đậu */
  {const p=plane31();p.position.set(322,Y(322,104),104);p.rotation.y=-Math.PI/2;p.userData.dyn=1;ap.add(p);col48(322,104,3.4);G31.parked=p}
  /* đường mòn ven biển: đá lát */
  TR31.forEach(t=>{const P=t.pts.concat(t.loop?[t.pts[0]]:[]),pos=[];for(let i=1;i<P.length;i++){const [a,b]=P[i-1],[c,d]=P[i],L=Math.hypot(c-a,d-b),n=Math.max(1,Math.floor(L/2.4));for(let j=0;j<n;j++)pos.push([a+(c-a)*j/n,b+(d-b)*j/n])}
    const im=inst48(cyl(.36,.42,.1,7),t.k==='coast'?'#cbb79a':'#9a8c98',pos.length,t.k==='coast'?g:W.scene),o=new THREE.Object3D();im.castShadow=false;pos.forEach(([x,z],i)=>{o.position.set(x,groundY(x,z,0)+.05,z);o.rotation.y=i;o.updateMatrix();im.setMatrixAt(i,o.matrix)});im.instanceMatrix.needsUpdate=true;
    const [sx,sz]=t.pts[0];const f=new THREE.Group();f.position.set(sx,groundY(sx,sz,0),sz);(t.k==='coast'?g:W.scene).add(f);bx48(.12,1.6,.12,'#6d4c3d',0,.8,0,f);const s=textSprite('🥾 '+t.n,{h:.32});s.position.set(0,2,0);f.add(s);
    W.inter.push({id:'tr31_'+t.k,x:sx,z:sz,fl:0,r:2.4,label:()=>G31.trail?'⏹ Dừng đi đường mòn':`🥾 Đi ${t.n}`,icon:'🥾',act:()=>G31.trail?trailStop31():trailGo31(t)})});
  /* điểm ngắm cảnh: cột mốc */
  VP31.forEach(p=>{const y=groundY(p.x,p.z,0),f=new THREE.Group();f.position.set(p.x,y,p.z);W.scene.add(f);bx48(.5,.9,.5,'#8d99ae',0,.45,0,f);const s=emojiSprite('📷',.55);s.position.set(0,1.3,0);f.add(s);
    W.inter.push({id:'vp31_'+p.k,x:p.x,z:p.z,fl:0,r:2.2,label:()=>`🌄 Ngắm cảnh: ${p.n}${vpDone31()[p.k]?' ✅':''}`,icon:'🌄',act:()=>vpView31(p)})});
  /* tương tác làng & sân bay */
  W.inter.push({id:'v31_dinh',x:300,z:-28.4,fl:0,r:3,label:()=>'🙏 Thắp hương ở đình làng, cầu may',icon:'🏯',act:()=>{try{emote3D('happy','🙏')}catch(e){}chirp(420,300,.5,.03);onceDay('dinh31',()=>{addCoins(8);toast('🙏 Cầu cho đôi ta luôn bình an — +8🪙')})||toast('🙏 Hôm nay đã thắp hương rồi, lòng thấy bình yên')}},
    {id:'v31_cho',x:286,z:-1,fl:0,r:3.5,label:()=>'🧺 Mua quà quê ở chợ (5 🪙)',icon:'🧺',act:()=>{if(!spend(5))return;const q=['🍉 dưa hấu','🥭 xoài cát','🍌 nải chuối','🌽 bắp nướng','🍠 khoai lang','🥥 dừa xiêm','🍬 kẹo lạc','🍡 bánh đúc'][Math.floor(Math.random()*8)];try{emote3D('happy',q.split(' ')[0])}catch(e){}toast(`🧺 Mua được ${q} — mang về chia cho người ấy nhé`)}},
    {id:'v31_gieng',x:307,z:6.2,fl:0,r:2,label:()=>'🪣 Kéo nước giếng rửa mặt',icon:'🪣',act:()=>{try{emote3D('clean','💦')}catch(e){}chirp(300,600,.25,.03);toast('💦 Nước giếng mát lạnh!')}},
    {id:'v31_da',x:300,z:11,fl:0,r:2.6,label:()=>'🌳 Ngồi nghỉ dưới gốc đa',icon:'🌳',act:()=>{try{emote3D('happy','🍃')}catch(e){}toast('🍃 Gió đồng thổi mát, tiếng ve râm ran…')}},
    {id:'v31_lua',x:316,z:-20,fl:0,r:3,label:()=>gold?'🌾 Gặt lúa chín':'🌱 Thăm đồng lúa xanh',icon:'🌾',act:()=>{try{emote3D(gold?'carry':'happy',gold?'🌾':'🌱')}catch(e){}onceDay('lua31',()=>{addCoins(6);toast(gold?'🌾 Gặt được một bó lúa thơm — +6🪙':'🌱 Lúa đang thì con gái — +6🪙')})||toast('🌾 Hôm nay đã ra đồng rồi')}},
    {id:'v31_trau',x:334,z:18,fl:0,r:2.6,label:()=>'🐃 Vỗ về chú trâu',icon:'🐃',act:()=>{try{emote3D('happy','🐃')}catch(e){}chirp(120,90,.6,.05);toast('🐃 Ụm bò… chú trâu dụi đầu vào tay bạn')}},
    {id:'a31_ve',x:317,z:66.5,fl:0,r:3.2,label:()=>'✈️ Mua vé máy bay — bay tới…',icon:'✈️',act:openFly31});
  {const it=W.inter.find(i=>i.id==='v31_trau');G31.bufI=it}
  W48.q.push(()=>mergeStatic([v,ap,bg],g))}
(function(){const _b=build48;build48=function(){const r=_b.apply(this,arguments);try{if(W48.q&&!W48.G.east31)W48.q.push(buildE31)}catch(e){}return r}})();

/* ---------- ✈️ bay giữa các khu + 🪂 nhảy dù ---------- */
function flyList31(){return (ZONES||[]).filter(z=>!['vault','airport31','house','garden'].includes(z.k)&&!(typeof locked47==='function'&&locked47(z.x,z.z+3))).concat([(ZONES||[]).find(z=>z.k==='house')].filter(Boolean))}
function openFly31(){const L=flyList31();openSheet('✈️ Sân bay Đôi Ta — chọn nơi bay tới',`<p class="mu sm" style="margin:0">Vé 15 🪙 · máy bay cất cánh, bay ngang thế giới rồi bạn nhảy dù 🪂 xuống nơi đã chọn. Lần đầu mỗi ngày được thưởng.</p>
  <div class="ixg">${L.map(z=>`<button class="btn ghost" data-fl="${z.k}"><b style="font-size:24px">${z.e}</b>${esc(z.n)}</button>`).join('')}</div>`,()=>{
  document.querySelectorAll('.sheet [data-fl]').forEach(b=>b.onclick=()=>{const z=ZONES.find(q=>q.k===b.dataset.fl);closeSheet();setTimeout(()=>fly31(z),80)})})}
function fly31(z){const me=LV.me;if(!me||!z||typeof rideDef48!=='function')return;if(W48.r){toast('Đang trong một chuyến đi khác');return}if(!spend(15))return;
  const gx=z.k==='house'?-2.25:z.x,gz=z.k==='house'?12:z.z+3,gy=groundY(gx,gz,0),E=[236,28,112],dx=gx-E[0],dz=gz-E[2],L=Math.hypot(dx,dz)||1,ux=dx/L,uz=dz/L,cr=Math.max(38,gy+30);
  const pts=[[RW31.x1-3,.75,RW31.z],[RW31.x1-22,.75,RW31.z],[RW31.x0+20,2.4,RW31.z],[RW31.x0-6,11,RW31.z-3],[E[0],E[1],E[2]],[E[0]+dx*.5,cr,E[2]+dz*.5],[gx-ux*26,gy+26,gz-uz*26],[gx-ux*5,gy+17,gz-uz*5]];
  rideDef48('fly31',{n:'Chuyến bay tới '+z.n,e:'✈️',pts,v:21,reward:8,seats:[[0,.55,.9],[0,.55,-.4]],end:{x:gx,z:gz},veh:()=>plane31(),
    onStart:()=>{toast(`✈️ Cất cánh! Bay tới ${z.e} ${z.n}…`);noise31()},tick:()=>{const R=W48.r;if(R&&R.veh.userData.prop)R.veh.userData.prop.rotation.z+=.9},
    onEnd:()=>{rideDef48('chute31',{n:'Nhảy dù',e:'🪂',pts:[[gx,gy+16,gz],[gx+.6,gy+8,gz+.6],[gx+1,gy+.55,gz+1]],v:3.4,upright:true,reward:5,seats:[[0,.5,0]],end:{x:gx+1,z:gz+1},veh:chute31,
      onEnd:()=>{toast(`🪂 Đáp xuống ${z.e} ${z.n} an toàn!`);haptic(20)}});setTimeout(()=>{rideStart48('chute31',0,Date.now());toast('🪂 Nhảy dù!')},30)}});
  rideStart48('fly31',0)}
function noise31(){try{const c=actx();if(!c||!sndOn())return;const o=c.createOscillator(),g=c.createGain();o.type='sawtooth';o.frequency.value=70;g.gain.setValueAtTime(.0001,c.currentTime);g.gain.exponentialRampToValueAtTime(.03,c.currentTime+.8);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+5);o.connect(g).connect(c.destination);o.start();o.stop(c.currentTime+5.1)}catch(e){}}
/* máy bay cất cánh định kỳ (cảnh nền) */
function amb31(dt){const me=LV.me;if(!me||!W48.G.east31)return;const A=G31.amb;if(!A){G31.ambT=(G31.ambT||0)+dt;if(G31.ambT>50&&Math.hypot(me.x-300,me.z-100)<240&&!(W48.r&&/^fly31/.test(W48.r.k))){G31.ambT=0;const p=plane31('#cfe3ff');p.rotation.y=-Math.PI/2;W.scene.add(p);G31.amb={p,t:0}}return}
  A.t+=dt;const t=A.t,s=t<9?.9*t*t:72.9+16.2*(t-9),x=RW31.x1-4-s,y=.1+Math.max(0,s-46)**1.35*.08;A.p.position.set(x,y,RW31.z);A.p.rotation.z=0;A.p.rotation.x=-Math.min(.25,Math.max(0,s-46)*.01);if(A.p.userData.prop)A.p.userData.prop.rotation.z+=dt*40;
  if(t>16){W.scene.remove(A.p);G31.amb=null}}

/* ---------- 🥾 đi đường mòn tự động ---------- */
function trailGo31(t){const me=LV.me;if(!me)return;let bi=0,bd=1e9;t.pts.forEach((p,i)=>{const d=Math.hypot(p[0]-me.x,p[1]-me.z);if(d<bd){bd=d;bi=i}});G31.trail={t,i:bi,n:0,last:1e9,st:0,t0:Date.now()};toast(`🥾 Bắt đầu: ${t.n} — chạm cần điều khiển để dừng`);trailNext31(true)}
function trailStop31(msg){G31.trail=null;W.target=null;if(msg!==false)toast(msg||'⏹ Đã dừng đi đường mòn')}
function trailNext31(first){const T=G31.trail;if(!T)return;const P=T.t.pts;if(!first){T.n++;T.i++;if(T.i>=P.length){if(T.t.loop)T.i=0;else{trailDone31(T);return}}if(T.t.loop&&T.n>=P.length){trailDone31(T);return}}
  const p=P[T.i];T.last=1e9;T.st=0;walkTo(p[0],p[1])}
function trailDone31(T){G31.trail=null;const km=T.t.pts.reduce((a,p,i,A)=>i?a+Math.hypot(p[0]-A[i-1][0],p[1]-A[i-1][1]):a,0);onceDay('trail31_'+T.t.k,()=>{addCoins(15);toast(`🏅 Đi hết ${T.t.n} (${Math.round(km)} m) — +15🪙`)})||toast(`🏁 Xong ${T.t.n}!`)}
function trailStep31(dt){const T=G31.trail,me=LV.me;if(!T||!me)return;const k=W.keys||{},j=W.joy||{};if(j.active||Math.abs(j.x||0)+Math.abs(j.y||0)>.15||['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].some(c=>k[c])){trailStop31();return}
  const p=T.t.pts[T.i],d=Math.hypot(p[0]-me.x,p[1]-me.z);if(d<1.8){trailNext31();return}T.st+=dt;if(T.st>3){if(T.last-d<.8){/* kẹt: nhảy tới điểm mốc */tpXZ31(p[0],p[1]);trailNext31();return}T.last=d;T.st=0}if(!W.target)walkTo(p[0],p[1])}

/* ---------- 🌄 điểm ngắm cảnh có ảnh mẫu ---------- */
function vpView31(p){const me=LV.me;if(!me)return;const dx=p.look[0]-me.x,dz=p.look[1]-me.z,L=Math.hypot(dx,dz)||1;G31.cam={y0:W.yaw,p0:W.pitch,d0:W.dist,y1:Math.atan2(-dx/L,-dz/L),p1:.16,d1:5.2,t:0,p};
  let dy=G31.cam.y1-G31.cam.y0;while(dy>Math.PI)dy-=2*Math.PI;while(dy<-Math.PI)dy+=2*Math.PI;G31.cam.y1=G31.cam.y0+dy;me.ry=Math.atan2(dx,dz);toast(`🌄 ${p.n} — đứng yên ngắm nhé…`)}
function camStep31(dt){const C=G31.cam;if(!C)return;C.t+=dt;const u=sm48(C.t/1.2);W.yaw=C.y0+(C.y1-C.y0)*u;W.pitch=C.p0+(C.p1-C.p0)*u;W.dist=C.d0+(C.d1-C.d0)*u;if(C.t>1.5){G31.cam=null;setTimeout(()=>vpShot31(C.p),60)}}
function vpShot31(p){let url='';try{W.renderer.render(W.scene,W.camera);const src=W.renderer.domElement,c=document.createElement('canvas'),w=320,h=Math.round(w*src.height/Math.max(1,src.width));c.width=w;c.height=h;c.getContext('2d').drawImage(src,0,0,w,h);url=c.toDataURL('image/jpeg',.72)}catch(e){}
  const D=vpDone31(),first=!D[p.k],old=g31('vpi_'+p.k,'');if(first){D[p.k]=Date.now();g31s('vp',D);if(url)g31s('vpi_'+p.k,url);addCoins(10)}const n=Object.keys(D).length;
  openSheet('🌄 '+p.n,`${first?`<p class="sm">📷 Đã lưu <b>ảnh mẫu</b> cho điểm này (+10🪙). Bộ sưu tập: <b>${n}/${VP31.length}</b></p>`:`<p class="sm">Ảnh mẫu lần đầu bạn chụp ở đây — so với khung cảnh bây giờ nhé:</p>`}
    <div class="vp431">${old&&!first?`<figure><img src="${old}" alt=""><figcaption>Ảnh mẫu</figcaption></figure>`:''}${url?`<figure><img src="${url}" alt=""><figcaption>${first?'Ảnh mẫu':'Bây giờ'}</figcaption></figure>`:''}</div>
    <div class="row" style="gap:8px">${!first&&url?'<button class="btn ghost" data-vs="set">🔁 Dùng ảnh này làm ảnh mẫu</button>':''}<button class="btn ghost" data-vs="all">🗂️ Cả bộ sưu tập</button><button class="btn" onclick="closeSheet()">Đóng</button></div>`,()=>{
    const s=document.querySelector('.sheet [data-vs=set]');if(s)s.onclick=()=>{g31s('vpi_'+p.k,url);toast('✅ Đã thay ảnh mẫu');closeSheet()};document.querySelector('.sheet [data-vs=all]').onclick=()=>{closeSheet();setTimeout(openVP31,70)}});
  if(n===VP31.length)onceDay('vpall31',()=>toast('🏆 Đã chụp đủ mọi điểm ngắm cảnh!'))}
function openVP31(){const D=vpDone31();openSheet(`🌄 Điểm ngắm cảnh — ${Object.keys(D).length}/${VP31.length}`,`<div class="vpg431">${VP31.map(p=>{const im=g31('vpi_'+p.k,'');return `<div class="vpc431">${im?`<img src="${im}" alt="">`:'<div class="vpq431">🌄</div>'}<b>${D[p.k]?'✅ ':''}${esc(p.n)}</b><div class="row" style="gap:4px"><button class="btn ghost sm" data-vg="${p.k}">🧭</button><button class="btn ghost sm" data-vt="${p.k}">✨</button></div></div>`}).join('')}</div>`,()=>{
  document.querySelectorAll('.sheet [data-vg],.sheet [data-vt]').forEach(b=>b.onclick=()=>{const k=b.dataset.vg||b.dataset.vt,p=VP31.find(v=>v.k===k),tp=!!b.dataset.vt;closeSheet();setTimeout(n31(()=>{if(tp)tpXZ31(p.x+1,p.z+1);else guide47({x:p.x,z:p.z,fl:0,n:p.n,e:'🌄'})}),80)})})}

/* ---------- vòng lặp ---------- */
W.ticks=W.ticks||[];W.ticks.push(dt=>{if(!W.ready||!LV.me)return;G31.t+=dt;
  try{camStep31(dt);trailStep31(dt);amb31(dt);
    if(G31.buf){const B=G31.buf;B.a+=dt*.06;const x=334+Math.cos(B.a)*5,z=18+Math.sin(B.a)*2.6;B.g.position.set(x,hE31(x,z),z);B.g.rotation.y=Math.atan2(-Math.sin(B.a)*5,Math.cos(B.a)*2.6);if(G31.bufI){G31.bufI.x=x;G31.bufI.z=z}}
    if(G31.sock)G31.sock.rotation.z=Math.sin(G31.t*1.3)*.25;if(G31.beacon)G31.beacon.visible=(G31.t%1.4)<.5;
    G31.dT+=dt;if(G31.dT>.5){G31.dT=0;if(S.tab==='house'){hudDist31();if(!g31('hid_crd',true))crd31();zoneWatch31()}}}catch(e){console.warn('g431',e)}});
setInterval(()=>{try{if(typeof W!=='undefined'&&W.wrap){load31();prog31()}}catch(e){}},900);

/* ---------- 📌 danh sách ghim ---------- */
function openPins31(){const L=pins31().sort((a,b)=>b.t-a.t),me=LV.me;openSheet(`📌 Ghim của đôi ta — ${L.length}`,L.length?`<div class="pl431">${L.map(p=>`<div class="row" style="gap:6px"><b>${esc(p.e||'📌')}</b><span style="flex:1">${esc(p.n)}<br><span class="mu sm">${p.by===S.me?'bạn':'người ấy'} · ${Math.round(p.x)}, ${Math.round(p.z)}${me?' · '+Math.round(Math.hypot(p.x-me.x,p.z-me.z))+' m':''}</span></span>
    <button class="btn ghost sm" data-pg="${p.id}">🧭</button><button class="btn ghost sm" data-pt="${p.id}">✨</button><button class="btn ghost sm" data-pd="${p.id}">🗑️</button></div>`).join('')}</div>`:'<p class="mu">Chưa có ghim nào. Mở 🗺️ bản đồ lớn, chạm một chỗ rồi bấm 📌 Ghim — hoặc giữ nút ⋯ → 📌.</p>',()=>{
  document.querySelectorAll('.sheet [data-pg],.sheet [data-pt],.sheet [data-pd]').forEach(b=>b.onclick=()=>{const id=b.dataset.pg||b.dataset.pt||b.dataset.pd,p=pins31().find(q=>q.id===id);if(!p)return;
    if(b.dataset.pd){delPin31(id);b.closest('.row').remove();return}closeSheet();setTimeout(n31(()=>{if(b.dataset.pt)tpXZ31(p.x,p.z);else guide47({x:p.x,z:p.z,fl:0,n:p.n,e:p.e||'📌'})}),80)})})}

/* ---------- ⚙️ bảng cài đặt 4.31 ---------- */
function openG31(){const th=ls.get('theme',''),acc=ls.get('accent','rose'),fz=ls.get('fz',ls.get('big',false)?1.15:1),ck=(k,d,lab)=>`<label class="row sm"><input type="checkbox" data-g31k="${k}" ${g31(k,d)?'checked':''} style="width:auto"> ${lab}</label>`;
  openSheet('🎨 Giao diện & bản đồ (4.31)',`<div class="g31s">
    <div class="lbl">🌗 Sáng / tối</div><div class="g-chips">${[['','☀️ Sáng'],['dark','🌙 Tối'],['auto','🕖 Theo giờ'],['system','📱 Theo hệ thống']].map(([k,n])=>`<button class="chip ${th===k?'on':''}" data-th="${k}">${n}</button>`).join('')}</div>
    <div class="lbl">🎨 Màu chủ đạo</div><div class="g-chips">${Object.entries(ACC).map(([k,a])=>`<button class="chip ${acc===k?'on':''}" data-ac="${k}" style="border-color:${a[1]}">${a[0]}</button>`).join('')}
      <label class="chip ${acc==='custom'?'on':''}" style="display:inline-flex;align-items:center;gap:6px">🖌️ Màu riêng <input type="color" id="g31col" value="${g31('acc','#e0446c')}" style="width:34px;height:24px;padding:0;border:0;background:none"></label></div>
    <div class="lbl">🔠 Cỡ chữ: <b id="g31fzv">${Math.round(fz*100)}%</b></div><input type="range" id="g31fz" min=".85" max="1.45" step=".05" value="${fz}" style="width:100%">
    ${ck('rm',rm31(),'🧘 Giảm chuyển động (tắt hiệu ứng động của giao diện)')}${ck('anim',true,'✨ Chuyển tab mượt')}${ck('edge',true,'👈 Vuốt từ mép trái để quay lại')}${ck('tips',true,'💡 Mẹo khi đang tải')}
    ${ck('emo',false,'🔣 Bộ biểu tượng thống nhất (Noto Emoji — tải phông lần đầu)')}${ck('story',true,'📜 Hiện câu chuyện khi tới địa danh mới')}
    <div class="lbl">🧩 Hiện trên màn hình 3D</div><div class="g31h">${HUD31.map(([k,n])=>`<label class="row sm"><input type="checkbox" data-hud="${k}" ${g31('hid_'+k,k==='crd')?'':'checked'} style="width:auto"> ${n}</label>`).join('')}</div>
    <div class="lbl">🧰 Bản đồ & khám phá</div><div class="ixg">
      <button class="btn ghost" data-gb="pins"><b style="font-size:24px">📌</b>Ghim của đôi ta</button><button class="btn ghost" data-gb="vp"><b style="font-size:24px">🌄</b>Điểm ngắm cảnh</button>
      <button class="btn ghost" data-gb="fly"><b style="font-size:24px">✈️</b>Tới sân bay</button><button class="btn ghost" data-gb="vil"><b style="font-size:24px">🌾</b>Tới làng quê</button>
      <button class="btn ghost" data-gb="loc"><b style="font-size:24px">💌</b>Gửi vị trí</button><button class="btn ghost" data-gb="rs"><b style="font-size:24px">📜</b>Xem lại câu chuyện</button></div>
    <p class="mu sm" style="margin:0">Mẹo: giữ nút ⋯ trên màn 3D để mở menu tròn; chạm tên người ấy để xem thẻ hồ sơ.</p></div>`,()=>{
    const B=document.querySelector('.sheet .g31s');
    B.querySelectorAll('[data-th]').forEach(b=>b.onclick=()=>{ls.set('theme',b.dataset.th);applyTheme();B.querySelectorAll('[data-th]').forEach(x=>x.classList.toggle('on',x===b))});
    const acOn=k=>B.querySelectorAll('[data-ac]').forEach(x=>x.classList.toggle('on',x.dataset.ac===k));
    B.querySelectorAll('[data-ac]').forEach(b=>b.onclick=()=>{ls.set('accent',b.dataset.ac);applyLook();acOn(b.dataset.ac);document.getElementById('g31col').parentElement.classList.remove('on')});
    const col=document.getElementById('g31col');col.oninput=()=>{g31s('acc',col.value);ls.set('accent','custom');applyLook();acOn('');col.parentElement.classList.add('on')};
    const fr=document.getElementById('g31fz');fr.oninput=()=>{const v=+fr.value;ls.set('fz',v);if(v>=1.15)ls.set('big',true);else ls.set('big',false);document.getElementById('g31fzv').textContent=Math.round(v*100)+'%'};fr.onchange=()=>applyLook();
    B.querySelectorAll('[data-g31k]').forEach(x=>x.onchange=()=>{g31s(x.dataset.g31k,x.checked);applyLook();if(x.dataset.g31k==='rm'&&x.checked)toast('🧘 Đã giảm chuyển động')});
    B.querySelectorAll('[data-hud]').forEach(x=>x.onchange=()=>{g31s('hid_'+x.dataset.hud,!x.checked);hud31Apply()});
    B.querySelectorAll('[data-gb]').forEach(b=>b.onclick=()=>{const k=b.dataset.gb;closeSheet();setTimeout(()=>({pins:openPins31,vp:openVP31,fly:n31(()=>tp31('airport31')),vil:n31(()=>tp31('village31')),loc:()=>sendLoc31(),rs:()=>{g31s('storyS',{});G31.zoneSeen='';toast('📜 Sẽ hiện lại câu chuyện ở từng địa danh')}})[k](),70)})})}

/* ---------- tìm kiếm & menu Thêm ---------- */
(function(){if(typeof searchIndex!=='function')return;const _s=searchIndex;searchIndex=function(){const L=_s();
  [['🎨','Giao diện 4.31: sáng tối theo hệ thống, màu riêng, cỡ chữ, ẩn bớt nút','giao dien sang toi he thong mau rieng chu de co chu an hien hud nut giam chuyen dong bieu tuong',openG31],
   ['📌','Ghim của đôi ta trên bản đồ','ghim pin danh dau ban do chung',openPins31],['💌','Gửi vị trí trong game cho người ấy','gui vi tri toa do chat nhan',()=>sendLoc31()],
   ['🌄','Điểm ngắm cảnh & ảnh mẫu','ngam canh anh mau suu tap view chup',openVP31],['🌾','Làng quê Việt (đình, chợ quê, cây đa, ruộng lúa)','lang que dinh cho que cay da gieng ruong lua trau',n31(()=>tp31('village31'))],
   ['✈️','Sân bay — bay tới các khu, nhảy dù','san bay may bay bay nhay du ve',n31(()=>tp31('airport31'))],['🥾','Đường đi bộ ven biển & đường mòn núi','duong mon di bo ven bien nui tuyet trekking',n31(()=>{const t=TR31[0];tpXZ31(t.pts[0][0]+1,t.pts[0][1]+1)})],
   ['💞','Thẻ hồ sơ người ấy','ho so nguoi ay khoang cach o dau',openPt31]].forEach(([e,n,k,f])=>L.push({e,n,k:norm44(n+' '+k),f}));return L}})();
(function(){const _o=openSheet;openSheet=function(t){const r=_o.apply(this,arguments);try{if(t==='Thêm'){const g=document.querySelector('#sheetBody .ixg');if(g&&!g.querySelector('[data-g31m]')){[['🎨','Giao diện 4.31',openG31],['📌','Ghim & vị trí',openPins31],['🌄','Ngắm cảnh',openVP31]].forEach(([e,n,f])=>{const bt=document.createElement('button');bt.className='btn ghost';bt.dataset.g31m=1;bt.innerHTML=`<b style="font-size:26px">${e}</b>${n}`;bt.onclick=()=>{closeSheet();setTimeout(f,60)};g.appendChild(bt)})}}}catch(e){}return r}})();
