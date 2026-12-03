/* ================= KINH TẾ: nhiệm vụ, thành tựu, vòng quay, chuỗi đăng nhập, đá quý, cấp nhà, cửa hàng ================= */
const QPOOL={checkin:{n:'Điểm danh tâm trạng',e:'😊',goal:1,r:30},water:{n:'Tưới cây tình yêu',e:'💧',goal:1,r:30},say:{n:'Nói chuyện trong nhà 3D',e:'💬',goal:3,r:40},ix:{n:'Ôm/hôn/nhảy cùng người ấy',e:'🤗',goal:2,r:50},
  farm:{n:'Thu hoạch nông sản/sản phẩm',e:'🌾',goal:3,r:60},fish:{n:'Câu được cá',e:'🎣',goal:3,r:50},sell:{n:'Bán đồ ở chợ',e:'🧺',goal:5,r:50},cook:{n:'Nấu một món ăn',e:'🍳',goal:1,r:60},
  chat:{n:'Gửi tin nhắn',e:'💌',goal:5,r:30},photo:{n:'Đăng ảnh kỷ niệm',e:'📷',goal:1,r:40},game:{n:'Chơi mini game',e:'🎮',goal:2,r:50},decor:{n:'Đặt đồ nội thất',e:'🛋️',goal:1,r:30},
  together:{n:'Cùng online 10 phút',e:'💞',goal:1,r:60},pet:{n:'Chăm thú cưng',e:'🐾',goal:2,r:40},challenge:{n:'Làm thử thách cặp đôi',e:'🎯',goal:1,r:60}};
function dailyQuests(){const r=seeded(Number(todayKey().replace(/-/g,'')));const ks=Object.keys(QPOOL),out=['checkin'];while(out.length<5){const k=ks[Math.floor(r()*ks.length)];if(!out.includes(k))out.push(k)}return out}
function weeklyQuests(){const r=seeded(weekNo()*7);const ks=Object.keys(QPOOL).filter(k=>k!=='checkin'),out=[];while(out.length<4){const k=ks[Math.floor(r()*ks.length)];if(!out.includes(k))out.push(k)}return out}
function qState(){const q=S.state.q||{},w=S.state.qw||{};return {d:q.d===todayKey()?q:{d:todayKey(),p:{},c:{}},w:w.w===weekNo()?w:{w:weekNo(),p:{},c:{}}}}
function questProg(k,n=1){if(!S.state)return;const {d,w}=qState(),patch={};
  if(dailyQuests().includes(k)){patch.q={d:d.d,p:{...(d.p||{}),[k]:((d.p||{})[k]||0)+n},c:d.c||{}};const g=QPOOL[k].goal;if((d.p[k]||0)<g&&patch.q.p[k]>=g)toast(`🎯 Hoàn thành nhiệm vụ: ${QPOOL[k].n} — vào 🎯 nhận thưởng`)}
  if(weeklyQuests().includes(k))patch.qw={w:w.w,p:{...(w.p||{}),[k]:((w.p||{})[k]||0)+n},c:w.c||{}};
  if(Object.keys(patch).length)setState(patch,{silent:true});
}
/* ---------- thành tựu ---------- */
const ACH=[
  ['d100','100 ngày bên nhau','💯',()=>countDays()>=100,200,1],['d365','1 năm yêu nhau','🎂',()=>countDays()>=365,500,3],['d1000','1000 ngày','💍',()=>countDays()>=1000,1500,10],
  ['st7','Điểm danh 7 ngày liền','🔥',()=>streak()>=7,150,1],['st30','Điểm danh 30 ngày liền','🌟',()=>streak()>=30,600,3],
  ['tree4','Cây tình yêu lớn','🌳',()=>((S.state.tree||{}).stage||0)>=4,200,1],['tree7','Cây vĩnh cửu','💖',()=>((S.state.tree||{}).stage||0)>=7,800,5],
  ['pet5','Thú cưng cấp 5','🐾',()=>(S.state.pets||[]).some(p=>(p.lvl||1)>=5),200,1],['pet10','Thú cưng cấp 10','👑',()=>(S.state.pets||[]).some(p=>(p.lvl||1)>=10),500,3],
  ['ph20','20 ảnh kỷ niệm','📷',()=>S.photos.length>=20,200,1],['msg100','100 tin nhắn','💌',()=>S.notes.length>=100,200,1],
  ['fish50','Câu 50 con cá','🎣',()=>ls.get('fishTotal',0)>=50,300,2],['sold5k','Bán 5.000 xu nông sản','💰',()=>ls.get('soldTotal',0)>=5000,400,2],
  ['land3','Mở 3 khu đất','🗺️',()=>Object.keys(S.state.land||{}).length>=3,300,2],['landall','Mở toàn bộ đất','🏰',()=>Object.keys(LANDS).every(k=>hasLand(k)),1000,8],
  ['lv5','Nhà cấp 5','🏡',()=>houseLevel()>=5,300,2],['lv10','Nhà cấp 10','🏯',()=>houseLevel()>=10,1000,6],
  ['item60','Đặt 60 món nội thất','🛋️',()=>((S.state.h3||{}).items||[]).length>=60,300,2],['theme1','Hoàn thành 1 bộ sưu tập','🎨',()=>themesDone().length>=1,300,2],
  ['bucket10','Làm 10 điều cùng nhau','✅',()=>(S.state.bucket||[]).filter(b=>b.done).length>=10,300,2],['dates10','10 buổi hẹn hò','📍',()=>(S.dates||[]).length>=10,300,2],
];
function achCheck(){if(!S.state)return;const got=S.state.ach||{};ACH.forEach(([k,n,e,f,c,g])=>{if(got[k])return;let ok=false;try{ok=f()}catch(x){}if(ok){setState({ach:{[k]:Date.now()},coins:(S.state.coins||0)+c,gems:(S.state.gems||0)+g},{silent:true});sfx('fanfare');toast(`🏅 Thành tựu: ${e} ${n} — +${c}🪙 +${g}💎`);W.ready&&fireworks(2)}})}
/* ---------- điểm đẹp & cấp nhà ---------- */
const LV_T=[0,40,100,180,300,450,650,900,1200,1600,2100];
function beauty(){const items=((S.state.h3||{}).items||[]);let b=items.reduce((a,i)=>a+((C3[i.k]||{}).beauty||0),0);b+=new Set(items.map(i=>i.k)).size*2+themesDone().length*30+Object.keys(S.state.land||{}).length*20;return b}
function houseLevel(){const b=beauty();let l=1;LV_T.forEach((t,i)=>{if(b>=t)l=i+1});return Math.min(l,LV_T.length)}
function themesDone(){const have=new Set(((S.state.h3||{}).items||[]).map(i=>i.k));return Object.keys(THEMES).filter(t=>themeSet(t).every(c=>have.has(c.k)))}
/* ---------- chuỗi đăng nhập ---------- */
function loginReward(){if(!S.state||!S.me)return;const s=(S.state.streak||{})[S.me]||{},t=todayKey();if(s.last===t)return;const y=new Date();y.setDate(y.getDate()-1);
  const n=s.last===todayKey(y)?(s.n||0)+1:1,mul=n>=30?5:n>=7?3:n>=3?2:1,coins=30*mul,gem=n%7===0?1:0;
  setState({streak:{[S.me]:{last:t,n}},coins:(S.state.coins||0)+coins,gems:(S.state.gems||0)+gem},{silent:true});
  setTimeout(()=>{toast(`🔥 Đăng nhập ${n} ngày liên tiếp · x${mul} · +${coins}🪙${gem?' +1💎':''}`);sfx('coin')},2500)}
/* ---------- vòng quay may mắn ---------- */
const WHEEL=[['🪙 20',()=>addCoins(20)],['🪙 50',()=>addCoins(50)],['🪙 100',()=>addCoins(100)],['💎 1',()=>setState({gems:(S.state.gems||0)+1},{silent:true})],['🌱 3 hạt',()=>{['carrot','tomato','strawberry'].forEach(k=>bagAdd('seed_'+k,1))}],
  ['🪙 200',()=>addCoins(200)],['🎁 Đồ ngẫu nhiên',()=>{const c=CAT3[Math.floor(Math.random()*CAT3.length)];setState({inv3:{[c.k]:((S.state.inv3||{})[c.k]||0)+1}},{silent:true});toast(`Trúng ${c.e} ${c.n} — vào kho`)}],['🪙 30',()=>addCoins(30)]];
function openWheel(){const used=((S.state.wheel||{})[S.me])===todayKey();
  openSheet('Vòng quay may mắn 🎡',`<div style="position:relative;width:min(300px,100%);margin:0 auto"><canvas id="whl" width="300" height="300" style="background:none"></canvas><div style="position:absolute;left:50%;top:-8px;transform:translateX(-50%);font-size:26px">🔻</div></div>
    <div class="fd" id="whr" style="text-align:center;font-size:20px;min-height:26px"></div><button class="btn" id="whs">${used?'Quay thêm (1 💎)':'Quay miễn phí hôm nay'}</button>`,()=>{
    const cv=$('#whl'),c=cv.getContext('2d'),n=WHEEL.length,cols=['#ff8fa8','#ffd27a','#8fd8c9','#a9b8ff','#f6a3d9','#ffc0a1','#b5e48c','#cdb4db'];let ang=0;
    const draw=()=>{c.clearRect(0,0,300,300);for(let i=0;i<n;i++){const s=ang+i*2*Math.PI/n;c.beginPath();c.moveTo(150,150);c.arc(150,150,140,s,s+2*Math.PI/n);c.fillStyle=cols[i];c.fill();c.save();c.translate(150,150);c.rotate(s+Math.PI/n);c.fillStyle='#3a1838';c.font='600 13px "Be Vietnam Pro",sans-serif';c.textAlign='right';c.fillText(WHEEL[i][0],130,4);c.restore()}c.beginPath();c.arc(150,150,20,0,7);c.fillStyle='#fff';c.fill()};draw();
    $('#whs').onclick=()=>{const free=((S.state.wheel||{})[S.me])!==todayKey();if(!free){if((S.state.gems||0)<1){toast('Cần 1 💎 để quay thêm');return}setState({gems:S.state.gems-1},{silent:true})}else setState({wheel:{[S.me]:todayKey()}},{silent:true});
      const b=$('#whs');b.disabled=true;const st=ang,tg=ang+Math.PI*2*(5+Math.random()*3),t0=performance.now();sfx('tap');
      const step=t=>{const p=Math.min(1,(t-t0)/3000);ang=st+(tg-st)*(1-Math.pow(1-p,3));draw();if(p<1){if(Math.random()<.2)sfx('tap');requestAnimationFrame(step)}else{const idx=Math.floor((((-Math.PI/2-ang)%(2*Math.PI))+4*Math.PI)%(2*Math.PI)/(2*Math.PI/n));WHEEL[idx][1]();$('#whr').textContent='Trúng '+WHEEL[idx][0]+'!';sfx('fanfare');b.disabled=false;b.textContent='Quay thêm (1 💎)'}};requestAnimationFrame(step)}})}
/* ---------- trung tâm 🎯 ---------- */
function openQuests(){openEcoHub('quest')}
function openEcoHub(tab='quest'){
  const body=()=>{const {d,w}=qState(),lv=houseLevel(),b=beauty(),nx=LV_T[lv]||null;let h=`<div class="row"><span class="coin">🪙 <b>${(S.state.coins||0).toLocaleString('vi-VN')}</b></span><span class="coin">💎 <b>${S.state.gems||0}</b></span><span class="coin">🏡 Cấp ${lv}</span><span class="coin">🔥 ${(((S.state.streak||{})[S.me])||{}).n||0} ngày</span></div>
    <div class="chips">${[['quest','🎯 Nhiệm vụ'],['ach','🏅 Thành tựu'],['house','🏡 Cấp nhà & đất'],['more','🎡 Vòng quay & túi']].map(([k,n])=>`<button data-eh="${k}" aria-pressed="${tab===k}">${n}</button>`).join('')}</div>`;
    const qrow=(k,p,c,kind)=>{const q=QPOOL[k],v=Math.min(p[k]||0,q.goal*(kind==='w'?5:1)),goal=q.goal*(kind==='w'?5:1),done=v>=goal;return `<div class="qrow"><span class="qe">${q.e}</span><div class="sp"><b>${q.n}${kind==='w'?' (tuần)':''}</b><div class="prog"><i style="width:${v/goal*100}%"></i></div></div><span class="mu sm">${v}/${goal}</span>${c[k]?'<span class="pill" style="background:var(--mint)">✓</span>':`<button class="btn sm" data-qc="${kind}:${k}" ${done?'':'disabled'}>+${q.r*(kind==='w'?4:1)}🪙</button>`}</div>`};
    if(tab==='quest'){const dq=dailyQuests(),all=dq.every(k=>(d.c||{})[k]);h+=`<div class="lbl">Hôm nay (cả hai cùng làm)</div>${dq.map(k=>qrow(k,d.p||{},d.c||{},'d')).join('')}
      <button class="btn ${all&&!(d.c||{}).chest?'':'ghost'}" id="qChest" ${all&&!(d.c||{}).chest?'':'disabled'}>🎁 Rương hoàn thành ngày: +100🪙 +1💎${(d.c||{}).chest?' (đã nhận)':''}</button>
      <div class="lbl">Tuần này</div>${weeklyQuests().map(k=>qrow(k,w.p||{},w.c||{},'w')).join('')}`}
    if(tab==='ach'){const got=S.state.ach||{};h+=`<div class="achg">${ACH.map(([k,n,e,f,c,g])=>`<div class="ach ${got[k]?'on':''}"><b>${e}</b><span>${esc(n)}</span><small>${got[k]?'Đã đạt '+fmtD(new Date(got[k])):`+${c}🪙 +${g}💎`}</small></div>`).join('')}</div>`}
    if(tab==='house'){h+=`<div class="card flat" style="display:flex;flex-direction:column;gap:6px"><b>🏡 Nhà cấp ${lv} · ${b} điểm đẹp</b><div class="prog"><i style="width:${nx?Math.min(100,(b-LV_T[lv-1])/(nx-LV_T[lv-1])*100):100}%"></i></div><span class="mu sm">${nx?`Còn ${nx-b} điểm lên cấp ${lv+1}`:'Cấp tối đa!'} · Điểm đẹp tăng khi đặt nhiều đồ, đồ đắt, đa dạng, đủ bộ sưu tập, mở đất.</span></div>
      <div class="lbl">Mở rộng đất</div>${Object.entries(LANDS).map(([k,L])=>`<div class="qrow"><span class="qe">${hasLand(k)?'✅':'🪧'}</span><div class="sp"><b>${esc(L.n)}</b><div class="mu sm">Cần cấp ${L.lv} · ${L.cur==='gem'?'💎 '+L.p:'🪙 '+L.p}</div></div>${hasLand(k)?'':`<button class="btn sm" data-land="${k}">Xem</button>`}</div>`).join('')}`}
    if(tab==='more')h+=`<div class="grid2"><button class="gcard" id="ehW"><b>🎡</b><h3>Vòng quay</h3><span class="mu sm">Miễn phí mỗi ngày</span></button><button class="gcard" id="ehB"><b>🎒</b><h3>Túi đồ</h3><span class="mu sm">Nông sản, cá, món ăn</span></button><button class="gcard" id="ehM"><b>🧺</b><h3>Chợ</h3><span class="mu sm">Bán & mua hạt, vật nuôi</span></button><button class="gcard" id="ehC"><b>🎯</b><h3>Thử thách đôi</h3><span class="mu sm">Mỗi ngày một thử thách</span></button></div>`;
    return h};
  const bind=b=>{b.querySelectorAll('[data-eh]').forEach(x=>x.onclick=()=>{tab=x.dataset.eh;b.innerHTML=body();bind(b)});
    b.querySelectorAll('[data-qc]').forEach(x=>x.onclick=()=>{const [kind,k]=x.dataset.qc.split(':'),{d,w}=qState(),q=QPOOL[k];const r=q.r*(kind==='w'?4:1);
      if(kind==='d')setState({q:{d:d.d,p:d.p||{},c:{...(d.c||{}),[k]:true}},coins:(S.state.coins||0)+r},{silent:true});else setState({qw:{w:w.w,p:w.p||{},c:{...(w.c||{}),[k]:true}},coins:(S.state.coins||0)+r},{silent:true});sfx('coin');toast(`+${r}🪙`);b.innerHTML=body();bind(b)});
    const ch=$('#qChest');if(ch)ch.onclick=()=>{const {d}=qState();setState({q:{d:d.d,p:d.p,c:{...d.c,chest:true}},coins:(S.state.coins||0)+100,gems:(S.state.gems||0)+1},{silent:true});sfx('fanfare');toast('🎁 +100🪙 +1💎');b.innerHTML=body();bind(b)};
    b.querySelectorAll('[data-land]').forEach(x=>x.onclick=()=>openLand(x.dataset.land));
    const g=(id,f)=>{const e=$('#'+id);if(e)e.onclick=f};g('ehW',openWheel);g('ehB',openBag);g('ehM',()=>openMarket());g('ehC',()=>openChallenge())};
  achCheck();openSheet('Nhiệm vụ & kinh tế 🎯',body(),bind)}

/* ---------- CỬA HÀNG 3D ---------- */
let shopTab='hot',shopQ='';
function openShop(){
  const body=()=>{const inv=S.state.inv3||{},deals=weeklyDeals(),own=k=>(inv[k]||0)+((S.state.h3||{}).items||[]).filter(i=>i.k===k).length;
    const card=c=>{const p=priceOf(c),off=p<c.p;return `<div class="si"><div class="sw3" style="background:${c.c}">${c.e}</div><div class="nm">${esc(c.n)}</div>${c.th?`<span class="mu" style="font-size:10px">${THEMES[c.th].e} ${THEMES[c.th].n}</span>`:''}<button class="btn sm" data-b3="${c.k}">${off?`<s style="opacity:.6">${c.p}</s> `:''}🪙 ${p}</button>${own(c.k)?`<span class="mu" style="font-size:10px">đã có ${own(c.k)}</span>`:''}</div>`};
    let h=`<div class="row"><span class="coin">🪙 <b>${(S.state.coins||0).toLocaleString('vi-VN')}</b></span><span class="coin">💎 <b>${S.state.gems||0}</b></span><span class="sp"></span><input id="shQ" placeholder="🔎 Tìm đồ…" value="${esc(shopQ)}" style="max-width:150px;padding:6px 10px"></div>
      <div class="chips">${[['hot','🔥 Hàng hot tuần'],['theme','🎨 Bộ sưu tập'],['paint','🖌️ Sơn nhà'],...CAT_GROUPS.map(g=>[g,g])].map(([k,n])=>`<button data-st="${esc(k)}" aria-pressed="${shopTab===k}">${esc(n)}</button>`).join('')}</div>`;
    if(shopQ){const q=shopQ.toLowerCase();h+=`<div class="shop">${CAT3.filter(c=>c.cat!=='Kho báu'&&!c.ex&&c.n.toLowerCase().includes(q)).map(card).join('')||'<p class="mu sm">Không tìm thấy.</p>'}</div>`}
    else if(shopTab==='hot')h+=`<p class="mu sm" style="margin:0">Giảm 30% trong tuần này, thứ Hai đổi món mới.</p><div class="shop">${deals.map(card).join('')}</div>`;
    else if(shopTab==='theme')h+=Object.entries(THEMES).map(([k,t])=>{const set=themeSet(k),sum=set.reduce((a,c)=>a+c.p,0),done=themesDone().includes(k);return `<div class="card flat" style="display:flex;flex-direction:column;gap:8px"><div class="row"><b>${t.e} ${t.n}</b><span class="mu sm">${set.length} món</span><span class="sp"></span>${done?'<span class="pill" style="background:var(--mint)">Đủ bộ ✓</span>':`<button class="btn sm" data-set3="${k}">Mua trọn bộ ${Math.round(sum*.8)}🪙 (-20%)</button>`}</div><div class="shop">${set.map(card).join('')}</div></div>`}).join('');
    else if(shopTab==='paint'){const pt=(S.state.h3||{}).paint||{};const sw=['#fff3e6','#fde8ef','#e8f4ff','#e9f7ef','#fff8d6','#efe5ff','#f5f5f5','#ffe3d3','#d8e2dc','#2f3e74'];
      h+=[['w0','Tường tầng 1'],['w1','Tường tầng 2'],['f0','Sàn tầng 1'],['f1','Sàn tầng 2'],['roof','Mái nhà']].map(([k,n])=>`<div class="lbl">${n} (50🪙/lần)</div><div class="sw-row">${(k==='roof'?['#c75d5d','#6b8cff','#3c8d2f','#7a5236','#2b2b33','#f4a259']:k[0]==='f'?['#e7c9a0','#f3e3c8','#c79a6b','#9aa3ad','#f5f5f5','#ffd6e0']:sw).map(c=>`<button data-paint="${k}|${c}" style="background:${c}" aria-pressed="${pt[k]===c}" aria-label="${n} ${c}"></button>`).join('')}</div>`).join('')}
    else h+=`<div class="shop">${CAT3.filter(c=>c.cat===shopTab).map(card).join('')}</div>`;
    return h+`<p class="mu sm" style="margin:0">Đồ mua xong nằm trong Kho. Trong nhà 3D bấm ✏️ để đặt, xoay, đổi màu.</p>`};
  const bind=b=>{
    b.querySelectorAll('[data-st]').forEach(x=>x.onclick=()=>{shopTab=x.dataset.st;shopQ='';b.innerHTML=body();bind(b)});
    const q=$('#shQ');q.oninput=()=>{shopQ=q.value;const pos=q.selectionStart;b.innerHTML=body();bind(b);const n=$('#shQ');n.focus();n.setSelectionRange(pos,pos)};
    b.querySelectorAll('[data-b3]').forEach(x=>x.onclick=()=>{const c=C3[x.dataset.b3];if(!spend(priceOf(c)))return;setState({inv3:{[c.k]:((S.state.inv3||{})[c.k]||0)+1}},{silent:true});sfx('coin');toast(`Đã mua ${c.e} ${c.n} — bấm ✏️ trong nhà để đặt`);b.innerHTML=body();bind(b)});
    b.querySelectorAll('[data-set3]').forEach(x=>x.onclick=()=>{const set=themeSet(x.dataset.set3),cost=Math.round(set.reduce((a,c)=>a+c.p,0)*.8);if(!spend(cost))return;const inv={};set.forEach(c=>inv[c.k]=((S.state.inv3||{})[c.k]||0)+1);setState({inv3:inv},{silent:true});sfx('fanfare');toast(`Đã mua trọn bộ ${THEMES[x.dataset.set3].n}!`);b.innerHTML=body();bind(b)});
    b.querySelectorAll('[data-paint]').forEach(x=>x.onclick=()=>{const [k,c]=x.dataset.paint.split('|');if(!spend(50))return;setState({h3:{paint:{[k]:c}}},{silent:true});applyPaint();b.innerHTML=body();bind(b)})};
  openSheet('Cửa hàng nội thất 🛍️',body(),bind)}
function applyPaint(){if(!W.ready)return;const pt=(S.state.h3||{}).paint||{};(W.roomFloors||[]).forEach(f=>{const p=pt['f'+f.userData.fl];f.material=M(p||f.userData.c)});(W.wallMeshes||[]).forEach(m=>{const u=m.userData;if(u.rail)return;const k='w'+u.fl;if(pt[k]&&!u.ext)m.material=M(pt[k]);if(pt[k]&&u.ext)m.material=M(pt[k])});
  (W.slabs||[]).forEach(s=>{const k='f'+s.userData.fl;if(pt[k])s.material=M(pt[k])});if(pt.roof&&W.roof)W.roof.children[0].material=M(pt.roof)}
