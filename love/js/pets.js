/* ================= THÚ CƯNG ================= */
const RATE={hunger:4,joy:3,clean:2}; // điểm giảm mỗi giờ
function petNow(p){const h=(Date.now()-(p.t||Date.now()))/36e5;return {hunger:clamp(p.hunger-RATE.hunger*h,0,100),joy:clamp(p.joy-RATE.joy*h,0,100),clean:clamp(p.clean-RATE.clean*h,0,100)}}
function petMood(v){const a=(v.hunger+v.joy+v.clean)/3;return a>75?['Rất vui','😻']:a>50?['Ổn','🙂']:a>25?['Hơi buồn','😿']:['Cần chăm sóc gấp','🆘']}
function updPet(id,fn){const pets=S.state.pets.map(p=>{if(p.id!==id)return p;const v=petNow(p);const np={...p,...v,t:Date.now()};fn(np);np.hunger=clamp(np.hunger,0,100);np.joy=clamp(np.joy,0,100);np.clean=clamp(np.clean,0,100);
  while(np.xp>=np.lvl*100){np.xp-=np.lvl*100;np.lvl++;toast(`🎉 ${np.name} lên cấp ${np.lvl}! +40 🪙`);S.state.coins+=40}return np});
  setState({pets,coins:S.state.coins})}
let petTimer=null;
function viewPets(m){
  const st=S.state;
  const foods=Object.entries(st.foods||{}).filter(([k,c])=>c>0&&FD_BY[k]);
  m.innerHTML=`<div class="row"><h2 style="font-size:24px">Thú cưng chung</h2><span class="sp"></span><button class="btn sm" id="btnAdopt">➕ Nhận nuôi</button><button class="btn ghost sm" id="btnFood">🛒 Thức ăn</button></div>
  ${st.pets.length?'':`<div class="card" style="text-align:center"><div style="font-size:54px">🐾</div><h3>Chưa có bé nào</h3><p class="mu sm">Nhận nuôi miễn phí một bé mèo hoặc cún, cùng nhau cho ăn, chơi, tắm mỗi ngày để bé lớn lên.</p><button class="btn" id="btnAdopt2">Nhận nuôi ngay</button></div>`}
  ${st.pets.map(p=>{const v=petNow(p),[mood,me]=petMood(v),info=P_BY[p.k]||PETS[0];return `<section class="card" style="display:flex;flex-direction:column;gap:12px">
    <div class="pet"><button class="petpic" data-pat="${p.id}" aria-label="Vuốt ve ${esc(p.name)}">${info.e}</button>
      <div class="sp" style="display:flex;flex-direction:column;gap:5px">
        <div class="row" style="gap:6px"><h3 style="font-size:20px">${esc(p.name)}</h3><span class="mu sm">${esc(info.n)} · cấp ${p.lvl}</span></div>
        <div class="sm">${me} ${mood}</div>
        ${bar('🍗',v.hunger,'var(--gold)')}${bar('🎾',v.joy,'var(--rose)')}${bar('🫧',v.clean,'var(--sky)')}
        <div class="prog" title="Kinh nghiệm" style="height:5px"><i style="width:${p.xp/(p.lvl*100)*100}%;background:var(--mint)"></i></div>
      </div></div>
    <div class="row" style="gap:6px">
      ${foods.length?foods.map(([k,c])=>`<button class="btn ghost sm" data-feed="${p.id}:${k}">${FD_BY[k].e} x${c}</button>`).join(''):'<span class="mu sm">Hết thức ăn — mua ở 🛒</span>'}
    </div>
    <div class="row" style="gap:6px">
      ${p.trip&&p.trip.until>Date.now()?`<span class="pill">🧳 Đang đi chơi, về lúc ${new Date(p.trip.until).toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'})}</span>`:p.trip&&!p.trip.got?`<button class="btn sm" data-trip="${p.id}">🎁 Nhận quà đi chơi về</button>`:`<button class="btn ghost sm" data-trip="${p.id}">🧳 Cho đi chơi</button>`}<button class="btn ghost sm" data-acc="${p.id}">🎀 Phụ kiện${p.acc?' '+p.acc:''}</button>
      <button class="btn sm" data-play="${p.id}">🎾 Chơi</button><button class="btn mint sm" data-bath="${p.id}">🫧 Tắm</button>
      <select data-proom="${p.id}" style="width:auto;padding:6px 8px;font-size:13px" aria-label="Phòng của ${esc(p.name)}">${ROOMS.map(r=>`<option value="${r.k}" ${(p.room||'living')===r.k?'selected':''}>${r.e} ${r.n}</option>`).join('')}</select>
    </div></section>`}).join('')}
  <p class="mu sm" style="margin:0">Chỉ số giảm dần theo thời gian thật — cả hai đều chăm được. Mỗi lần chăm được kinh nghiệm, lên cấp nhận 40 🪙.</p>`;
  const adopt=()=>openAdopt();$('#btnAdopt').onclick=adopt;const a2=$('#btnAdopt2');if(a2)a2.onclick=adopt;
  $('#btnFood').onclick=openFoodShop;
  m.querySelectorAll('[data-feed]').forEach(b=>b.onclick=ev=>{const [id,k]=b.dataset.feed.split(':');const f=FD_BY[k];
    const p=S.state.pets.find(x=>x.id===id);if(petNow(p).hunger>=98){toast(`${p.name} no rồi!`);return}
    setState({foods:{[k]:(S.state.foods[k]||0)-1}},{silent:true});updPet(id,np=>{np.hunger+=f.h;np.joy+=(f.j||0);np.xp+=6});floatAt(ev.clientX,ev.clientY,f.e,3)});
  m.querySelectorAll('[data-acc]').forEach(b=>b.onclick=()=>openPetAcc(b.dataset.acc));m.querySelectorAll('[data-trip]').forEach(b=>b.onclick=()=>petTrip(b.dataset.trip));
  m.querySelectorAll('[data-play]').forEach(b=>b.onclick=ev=>{questProg('pet');updPet(b.dataset.play,np=>{np.joy+=18;np.hunger-=4;np.clean-=5;np.xp+=5});floatAt(ev.clientX,ev.clientY,'🎾',3)});
  m.querySelectorAll('[data-bath]').forEach(b=>b.onclick=ev=>{updPet(b.dataset.bath,np=>{np.clean=100;np.joy-=3;np.xp+=4});floatAt(ev.clientX,ev.clientY,'🫧',6)});
  m.querySelectorAll('[data-pat]').forEach(b=>b.onclick=ev=>{b.classList.remove('bounce');void b.offsetWidth;b.classList.add('bounce');floatAt(ev.clientX,ev.clientY,'💗',4)});
  m.querySelectorAll('[data-proom]').forEach(s=>s.onchange=()=>{const pets=S.state.pets.map(p=>p.id===s.dataset.proom?{...p,room:s.value}:p);setState({pets});toast('Đã chuyển phòng — xem ở tab Biệt thự')});
  clearInterval(petTimer);petTimer=setInterval(()=>{if(S.tab!=='pets'){clearInterval(petTimer);return}requestRender()},60000);
}
function bar(ic,v,c){return `<div class="stat"><span>${ic}</span><div class="bar"><i style="width:${v}%;background:${c}"></i></div><span class="mu" style="text-align:right;font-variant-numeric:tabular-nums">${Math.round(v)}</span></div>`}
function openAdopt(){
  const html=`<div class="field"><label for="petName">Đặt tên cho bé</label><input id="petName" maxlength="16" placeholder="Ví dụ: Mochi"></div>
  <div class="shop">${PETS.map(p=>`<div class="si"><div class="e">${p.e}</div><div class="nm">${esc(p.n)}</div><button class="btn sm" data-adopt="${p.k}">${p.p?'🪙 '+p.p:'Miễn phí'}</button></div>`).join('')}</div>
  <p class="mu sm" style="margin:0">Nuôi tối đa 6 bé.</p>`;
  openSheet('Nhận nuôi 🐾',html,b=>b.querySelectorAll('[data-adopt]').forEach(x=>x.onclick=()=>{
    if(S.state.pets.length>=6){toast('Nhà đã đủ 6 bé rồi');return}
    const info=P_BY[x.dataset.adopt];const name=($('#petName').value||'').trim()||info.n+' '+(S.state.pets.length+1);
    if(info.p&&!spend(info.p))return;
    setState({pets:[...S.state.pets,{id:uid(),k:info.k,name,hunger:80,joy:80,clean:90,t:Date.now(),xp:0,lvl:1,room:'living',by:S.me}]});
    closeSheet();toast(`Chào mừng ${name} về nhà ${info.e}`);
  }));
}
function openFoodShop(){
  const body=()=>`<div class="row"><span class="mu sm">Số dư:</span><span class="coin">🪙 <b>${(S.state.coins||0).toLocaleString('vi-VN')}</b></span></div><div class="shop">${FOODS.map(f=>`<div class="si"><div class="e">${f.e}</div><div class="nm">${esc(f.n)}</div><span class="mu" style="font-size:11px">+${f.h} no${f.j?' · +'+f.j+' vui':''}</span><button class="btn sm" data-bf="${f.k}">🪙 ${f.p}</button><span class="mu" style="font-size:11px">đang có ${S.state.foods[f.k]||0}</span></div>`).join('')}</div>`;
  const bind=b=>b.querySelectorAll('[data-bf]').forEach(x=>x.onclick=()=>{const f=FD_BY[x.dataset.bf];if(!spend(f.p))return;setState({foods:{[f.k]:(S.state.foods[f.k]||0)+1}});b.innerHTML=body();bind(b)});
  openSheet('Thức ăn 🛒',body(),bind);
}


/* tiến hoá, phụ kiện, đi chơi mang quà về */
const PET_ACC=[['','Không',0],['🎀','Nơ hồng',0],['👑','Vương miện',80],['🎩','Mũ quý ông',60],['🧣','Khăn quàng',40],['🕶️','Kính râm',50],['🌸','Hoa cài',20],['⭐','Ngôi sao',30],['🎓','Mũ tốt nghiệp',60]];
function petStageName(l){return l>=10?'Trưởng thành 👑':l>=5?'Thiếu niên':'Bé con'}
function openPetAcc(id){const p=(S.state.pets||[]).find(x=>x.id===id);if(!p)return;const own=S.state.petAcc||[];
  openSheet('Phụ kiện cho '+esc(p.name),`<div class="shop">${PET_ACC.map(([e,n,c])=>`<div class="si"><div class="e">${e||'🚫'}</div><div class="nm">${n}</div>${p.acc===e?'<span class="mu sm">Đang đeo</span>':(!c||own.includes(e))?`<button class="btn ghost sm" data-pa="${e}">Đeo</button>`:`<button class="btn sm" data-pb="${e}">🪙 ${c}</button>`}</div>`).join('')}</div><p class="mu sm" style="margin:0">Giai đoạn: ${petStageName(p.lvl||1)} · lên cấp 5 và 10 bé sẽ lớn hơn trong nhà 3D.</p>`,b=>{
    const wear=e=>{setState({pets:S.state.pets.map(x=>x.id===id?{...x,acc:e}:x)});closeSheet()};
    b.querySelectorAll('[data-pa]').forEach(x=>x.onclick=()=>wear(x.dataset.pa));b.querySelectorAll('[data-pb]').forEach(x=>x.onclick=()=>{const a=PET_ACC.find(z=>z[0]===x.dataset.pb);if(!spend(a[2]))return;setState({petAcc:[...own,a[0]]},{silent:true});wear(a[0])})})}
function petTrip(id){const p=(S.state.pets||[]).find(x=>x.id===id);if(!p)return;
  if(p.trip&&p.trip.until<=Date.now()&&!p.trip.got){const r=Math.random(),gift=r<.1?{gem:1}:r<.5?{coins:60+Math.floor(Math.random()*80)}:{seed:['carrot','tomato','strawberry','corn','pumpkin'][Math.floor(Math.random()*5)]};
    if(gift.gem)setState({gems:(S.state.gems||0)+1},{silent:true});if(gift.coins)addCoins(gift.coins);if(gift.seed)bagAdd('seed_'+gift.seed,2);
    setState({pets:S.state.pets.map(x=>x.id===id?{...x,trip:{...x.trip,got:true},xp:(x.xp||0)+20}:x)});sfx('fanfare');toast(`${p.name} đi chơi về mang theo ${gift.gem?'💎 1 đá quý':gift.coins?gift.coins+'🪙':'2 hạt '+CROPS[gift.seed].e}!`);return}
  if(petNow(p).hunger<30){toast(p.name+' đói quá, cho ăn trước đã');return}
  setState({pets:S.state.pets.map(x=>x.id===id?{...x,trip:{until:Date.now()+3*3600e3,got:false}}:x)});toast(`🧳 ${p.name} đi chơi 3 giờ, về sẽ mang quà!`)}
