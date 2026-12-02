/* ================= TRANG TRẠI: trồng trọt, chăn nuôi, câu cá, rừng, biển, chợ, mua đất, nấu ăn ================= */
const CROPS={lettuce:{n:'Xà lách',e:'🥬',seed:10,min:30,sell:25},carrot:{n:'Cà rốt',e:'🥕',seed:15,min:60,sell:40},sunflower:{n:'Hướng dương',e:'🌻',seed:15,min:180,sell:80},
  tomato:{n:'Cà chua',e:'🍅',seed:20,min:120,sell:70},corn:{n:'Ngô',e:'🌽',seed:25,min:240,sell:110},rice:{n:'Lúa',e:'🌾',seed:20,min:480,sell:150},strawberry:{n:'Dâu tây',e:'🍓',seed:30,min:360,sell:160},pumpkin:{n:'Bí ngô',e:'🎃',seed:40,min:720,sell:260}};
const STOCK={rabbit:{n:'Thỏ',e:'🐰',sp:'bunny',p:120,land:'hutch',prod:'wool',hrs:6},chicken:{n:'Gà mái',e:'🐔',sp:'chick',p:80,land:'coop',prod:'egg',hrs:3},cow:{n:'Bò sữa',e:'🐄',sp:'cow',p:400,land:'barn',prod:'milk',hrs:4}};
const GOODS={wool:{n:'Len thỏ',e:'🧶',sell:60},egg:{n:'Trứng gà',e:'🥚',sell:30},milk:{n:'Sữa bò',e:'🥛',sell:50},mush:{n:'Nấm rừng',e:'🍄',sell:45},berry:{n:'Quả mọng',e:'🫐',sell:35},shell:{n:'Vỏ sò đẹp',e:'🐚',sell:40},
  fish1:{n:'Cá rô',e:'🐟',sell:20},fish2:{n:'Cá vàng',e:'🐠',sell:45},fish3:{n:'Cá nóc',e:'🐡',sell:70},shrimp:{n:'Tôm',e:'🦐',sell:35},crab:{n:'Cua',e:'🦀',sell:55},squid:{n:'Mực',e:'🦑',sell:90},octo:{n:'Bạch tuộc',e:'🐙',sell:140},boot:{n:'Chiếc ủng',e:'👢',sell:1},
  flan:{n:'Bánh flan',e:'🍮',sell:180},salad:{n:'Salad',e:'🥗',sell:120},soup:{n:'Canh bí',e:'🍲',sell:320},pancake:{n:'Bánh kếp dâu',e:'🥞',sell:300},bowl:{n:'Cơm gà',e:'🍛',sell:260},pie:{n:'Bánh bí ngô',e:'🥧',sell:450},sushi:{n:'Cơm cuộn cá',e:'🍣',sell:280}};
Object.entries(CROPS).forEach(([k,c])=>GOODS[k]={n:c.n,e:c.e,sell:c.sell});
const RECIPES={flan:{need:{milk:1,egg:2}},salad:{need:{lettuce:2,tomato:1}},soup:{need:{pumpkin:1,carrot:1}},pancake:{need:{milk:1,egg:1,strawberry:1}},bowl:{need:{rice:1,egg:1,carrot:1}},pie:{need:{pumpkin:1,egg:1,milk:1}},sushi:{need:{rice:1,fish2:1,lettuce:1}}};
const FARM={x:18,z:-6};
function plotPos(i){const col=i%4,row=Math.floor(i/4);return {x:FARM.x-1+col*2.4,z:FARM.z+row*2.4}}
function plotCount(){return 4+(hasLand('farm2')?4:0)}
function bagAdd(k,n=1){const b=S.state.bag||{};setState({bag:{[k]:Math.max(0,(b[k]||0)+n)}},{silent:true})}
function cropProg(p){if(!p||!p.s)return 0;const c=CROPS[p.s],tot=c.min*60e3/(hasLand('greenhouse')?2:1)*(p.w?.7:1);return clamp((Date.now()-p.t)/tot,0,1)}
/* ---------- dựng mô hình trang trại ---------- */
const FM={g:null,plots:[],animals:new Map(),forage:[]};
function farmSync(){
  if(!W.ready)return;if(!FM.g){FM.g=new THREE.Group();W.scene.add(FM.g)}
  const n=plotCount();
  while(FM.plots.length<n){const i=FM.plots.length,p=plotPos(i),g=new THREE.Group();g.position.set(p.x,0,p.z);mesh(rbox(2,.18,2,.05,1),'#8b5a3c',0,.09,0,g);for(let r=0;r<3;r++)mesh(rbox(1.8,.06,.2,.03,1),'#6b4532',0,.19,-.6+r*.6,g);
    const plant=new THREE.Group();plant.position.y=.2;g.add(plant);g.userData={i,plant,stage:-1};FM.g.add(g);FM.plots.push(g);
    W.inter.push({id:'plot'+i,x:p.x,z:p.z,fl:0,r:1.6,show:()=>i<plotCount(),label:()=>plotLabel(i),icon:'🌱',act:()=>plotAct(i)})}
  FM.plots.forEach((g,i)=>{const p=((S.state.farm||{}).plots||{})[i];const st=!p||!p.s?-1:cropProg(p)>=1?3:cropProg(p)>.5?2:1;
    if(g.userData.stage!==st||g.userData.seed!==(p&&p.s)){g.userData.stage=st;g.userData.seed=p&&p.s;const pl=g.userData.plant;while(pl.children.length)pl.remove(pl.children[0]);
      if(st>=1)for(let k=0;k<6;k++){const x=-.6+(k%3)*.6,z=-.4+Math.floor(k/3)*.8;if(st===3){const s=emojiSprite(CROPS[p.s].e,.45);s.position.set(x,.3,z);pl.add(s)}else{mesh(cone(.08*st,.25*st,6),'#4caf50',x,.12*st,z,pl)}}
      if(p&&p.w&&st<3)mesh(rbox(1.9,.01,1.9,.005,1),'#5d4037',0,.005,0,pl)}});
  // chuồng & vật nuôi
  Object.entries(STOCK).forEach(([k,s])=>{const L=LANDS[s.land];if(!hasLand(s.land)||FM['b_'+k])return;const g=s.land==='hutch'?BUILD.hutch():s.land==='coop'?BUILD.coop():barn();g.position.set(L.x+2.5,0,L.z);W.scene.add(g);FM['b_'+k]=g;
    for(let j=0;j<6;j++){const a=j/6*Math.PI*2;const f=BUILD.fence('#f7f3ee');f.position.set(L.x+Math.cos(a)*3.2,0,L.z+Math.sin(a)*3.2);f.rotation.y=-a+Math.PI/2;W.scene.add(f)}});
  const list=(S.state.farm||{}).animals||[],ids=new Set();
  list.forEach((a,j)=>{ids.add(a.id);let o=FM.animals.get(a.id);const s=STOCK[a.k];if(!o){o=makeAnimal(s.sp);const L=LANDS[s.land];o.position.set(L.x+(Math.random()-.5)*3,0,L.z+(Math.random()-.5)*3);o.userData={...o.userData,a,home:L,tgt:null};W.scene.add(o);FM.animals.set(a.id,o);
    W.inter.push({id:'an_'+a.id,get x(){return o.position.x},get z(){return o.position.z},fl:0,r:1.5,show:()=>FM.animals.has(a.id),label:()=>animalLabel(a.id),icon:s.e,act:()=>animalAct(a.id)})}else o.userData.a=a});
  FM.animals.forEach((o,id)=>{if(!ids.has(id)){W.scene.remove(o);FM.animals.delete(id)}});
  // rừng & biển: đồ hái lượm
  if(!FM.forageInit){FM.forageInit=true;[['mush',-26,-20],['berry',-20,-26],['mush',-30,-28],['berry',-16,-22],['shell',36,32],['shell',42,26],['shell',34,36]].forEach(([k,x,z],i)=>{const s=emojiSprite(GOODS[k].e,.6);s.position.set(x,.35,z);W.scene.add(s);FM.forage.push(s);
    W.inter.push({id:'fg'+i,x,z,fl:0,r:1.5,show:()=>forageReady(i)&&hasLand(k==='shell'?'beach':'forest'),label:()=>'Nhặt '+GOODS[k].n,icon:GOODS[k].e,act:()=>{if(!forageReady(i))return;ls.set('fg'+i,Date.now());bagAdd(k,1+Math.floor(Math.random()*2));toast(`+ ${GOODS[k].e} ${GOODS[k].n}`);sfx('coin');questProg('farm')}})})}
  FM.forage.forEach((s,i)=>s.visible=forageReady(i));updLandSigns&&updLandSigns();
}
function barn(){const g=new THREE.Group();mesh(rbox(3,2.2,2.4,.08,2),'#c0392b',0,1.1,0,g);const r=mesh(cone(2.2,1.2,4),'#7a2620',0,2.8,0,g);r.rotation.y=Math.PI/4;mesh(rbox(1,1.4,.06,.03,1),'#f7f3ee',0,.7,1.22,g);return g}
function forageReady(i){return Date.now()-ls.get('fg'+i,0)>2*3600e3}
function farmStep(dt){if(!FM.g)return;if(!FM.lastSync||W.t-FM.lastSync>5){FM.lastSync=W.t;farmSync()}
  FM.animals.forEach(o=>{const u=o.userData;if(!u.tgt||Math.random()<.003)u.tgt={x:u.home.x+(Math.random()-.5)*4.5,z:u.home.z+(Math.random()-.5)*4.5};const dx=u.tgt.x-o.position.x,dz=u.tgt.z-o.position.z,d=Math.hypot(dx,dz);
    const mv=d>.2;if(mv){o.position.x+=dx/d*dt*.8;o.position.z+=dz/d*dt*.8;o.rotation.y=Math.atan2(dx,dz)}animAnimal(o,W.t,mv)})}
function plotLabel(i){const p=((S.state.farm||{}).plots||{})[i];if(!p||!p.s)return 'Gieo hạt';const c=CROPS[p.s],pr=cropProg(p);if(pr>=1)return 'Thu hoạch '+c.n;return `${c.n} ${Math.round(pr*100)}%${p.w?'':' · Tưới'}`}
function plotAct(i){const p=((S.state.farm||{}).plots||{})[i];
  if(!p||!p.s){openSeeds(i);return}
  const c=CROPS[p.s];if(cropProg(p)>=1){const n=2+Math.floor(Math.random()*3);bagAdd(p.s,n);setState({farm:{plots:{[i]:{s:'',t:0,w:0}}}},{silent:true});toast(`Thu hoạch ${n} ${c.e} ${c.n}!`);sfx('coin');haptic(20);questProg('farm');achCheck();farmSync();return}
  if(!p.w){setState({farm:{plots:{[i]:{w:1}}}},{silent:true});toast('Đã tưới 💧 — cây lớn nhanh hơn 30%');sfx('splash');farmSync();return}
  toast(`${c.e} còn khoảng ${Math.ceil((1-cropProg(p))*c.min/(hasLand('greenhouse')?2:1)*(p.w?.7:1))} phút`)}
function openSeeds(i){const bag=S.state.bag||{};
  openSheet('Gieo hạt 🌱',`<div class="shop">${Object.entries(CROPS).map(([k,c])=>`<div class="si"><div class="e">${c.e}</div><div class="nm">${c.n}</div><span class="mu" style="font-size:11px">${c.min>=60?c.min/60+' giờ':c.min+' phút'} · bán ${c.sell}🪙</span>${(bag['seed_'+k]||0)>0?`<button class="btn sm" data-sd="${k}">Gieo (${bag['seed_'+k]})</button>`:`<button class="btn ghost sm" data-buy="${k}">Mua hạt ${c.seed}🪙</button>`}</div>`).join('')}</div><p class="mu sm" style="margin:0">Hạt giống mua ở đây hoặc ở Chợ thị trấn. Tưới 1 lần để nhanh hơn 30%.</p>`,b=>{
    b.querySelectorAll('[data-buy]').forEach(x=>x.onclick=()=>{const c=CROPS[x.dataset.buy];if(!spend(c.seed))return;bagAdd('seed_'+x.dataset.buy,1);closeSheet();setTimeout(()=>openSeeds(i),20)});
    b.querySelectorAll('[data-sd]').forEach(x=>x.onclick=()=>{const k=x.dataset.sd;bagAdd('seed_'+k,-1);setState({farm:{plots:{[i]:{s:k,t:Date.now(),w:0}}}},{silent:true});closeSheet();toast(`Đã gieo ${CROPS[k].e}`);farmSync()})})}
function animalLabel(id){const a=((S.state.farm||{}).animals||[]).find(x=>x.id===id);if(!a)return '';const s=STOCK[a.k],ready=Date.now()-(a.col||0)>s.hrs*3600e3;return ready?`Thu ${GOODS[s.prod].e} ${GOODS[s.prod].n}`:(todayKey(new Date(a.fed||0))===todayKey()?`Vuốt ve ${s.n}`:`Cho ${s.n} ăn`)}
function animalAct(id){const list=((S.state.farm||{}).animals||[]).map(x=>({...x}));const a=list.find(x=>x.id===id);if(!a)return;const s=STOCK[a.k];
  if(Date.now()-(a.col||0)>s.hrs*3600e3){const fed=todayKey(new Date(a.fed||0))===todayKey(),n=fed?2:1;a.col=Date.now();bagAdd(s.prod,n);toast(`+${n} ${GOODS[s.prod].e} ${GOODS[s.prod].n}${fed?' (được ăn no x2)':''}`);sfx('coin');questProg('farm')}
  else if(todayKey(new Date(a.fed||0))!==todayKey()){const bag=S.state.bag||{},food=Object.keys(CROPS).find(k=>(bag[k]||0)>0);if(!food){toast('Cần 1 nông sản (cà rốt, xà lách…) để cho ăn — trồng ở ruộng nhé');return}bagAdd(food,-1);a.fed=Date.now();toast(`${s.e} ăn ${CROPS[food].e} ngon lành! Lần thu tới x2`);sfx('love')}
  else{toast(`${s.e} rất vui 💗`);sfx('love')}
  setState({farm:{animals:list}},{silent:true})}
/* ---------- câu cá ---------- */
const FISH=[['fish1',40],['shrimp',18],['fish2',15],['crab',10],['fish3',7],['squid',5],['octo',2],['boot',3]];
function openFishing(){
  const k='fishN_'+todayKey(),used=ls.get(k,0),left=30-used;
  openSheet('Câu cá 🎣',`<div class="fishbox" id="fishBox"><div class="bob" id="bob">🎣</div><div id="fishMsg" class="fd">Bấm “Thả câu” rồi chờ phao giật!</div></div>
    <div class="row"><button class="btn" id="fCast" ${left<=0?'disabled':''}>🎣 Thả câu</button><button class="btn mint" id="fPull" disabled>❗ Giật cần!</button><span class="sp"></span><span class="mu sm">Còn ${left} lượt hôm nay</span></div>`,()=>{
    let st='idle',tm=0,bite=0;const msg=$('#fishMsg'),bob=$('#bob'),cast=$('#fCast'),pull=$('#fPull');
    cast.onclick=()=>{if(st!=='idle')return;ls.set(k,ls.get(k,0)+1);st='wait';cast.disabled=true;pull.disabled=false;msg.textContent='Đang chờ cá cắn câu…';bob.className='bob float';sfx('splash');if(LV.me){LV.me.act='fish';livePublish3D(true)}
      tm=setTimeout(()=>{st='bite';bite=performance.now();bob.className='bob bite';bob.textContent='❗';msg.textContent='CÁ CẮN! Giật ngay!';sfx('err');haptic([40,30,40]);tm=setTimeout(()=>{if(st==='bite'){st='idle';msg.textContent='Cá chạy mất rồi 😢';reset()}},900)},1500+Math.random()*3500)};
    const reset=()=>{bob.className='bob';bob.textContent='🎣';pull.disabled=true;cast.disabled=ls.get(k,0)>=30;st='idle';if(LV.me){LV.me.act='';livePublish3D(true)}};
    pull.onclick=()=>{clearTimeout(tm);if(st==='wait'){msg.textContent='Giật sớm quá, cá sợ bỏ đi 🙈';reset();return}if(st!=='bite')return;
      if(Math.random()<.02){setState({gems:(S.state.gems||0)+1},{silent:true});msg.textContent='Wow! Câu được 💎 1 đá quý!';sfx('fanfare')}
      else{const tot=FISH.reduce((a,b)=>a+b[1],0);let r=Math.random()*tot,f=FISH[0][0];for(const [kk,w] of FISH){if((r-=w)<0){f=kk;break}}bagAdd(f,1);msg.textContent=`Câu được ${GOODS[f].e} ${GOODS[f].n}!`;sfx(f==='boot'?'err':'coin');questProg('fish');ls.set('fishTotal',ls.get('fishTotal',0)+1);achCheck()}
      reset()};
  });
}
/* ---------- chợ thị trấn ---------- */
function openBag(){const bag=S.state.bag||{},items=Object.entries(bag).filter(([k,n])=>n>0&&GOODS[k]);
  openSheet('Túi đồ & tủ lạnh 🧊',items.length?`<div class="shop">${items.map(([k,n])=>`<div class="si"><div class="e">${GOODS[k].e}</div><div class="nm">${GOODS[k].n}</div><span class="mu sm">x${n} · ${GOODS[k].sell}🪙</span></div>`).join('')}</div><button class="btn" id="goMk">🧺 Ra chợ bán</button>`:'<p class="mu">Túi trống. Trồng rau, nuôi gà bò, câu cá để có nông sản.</p>',()=>{const g=$('#goMk');if(g)g.onclick=()=>{closeSheet();openMarket('sell')}})}
function openMarket(tab='sell'){
  const body=()=>{const bag=S.state.bag||{};let h=`<div class="chips">${[['sell','💰 Bán'],['seed','🌱 Hạt giống'],['stock','🐮 Vật nuôi'],['gem','💎 Đổi đá quý']].map(([k,n])=>`<button data-mt="${k}" aria-pressed="${tab===k}">${n}</button>`).join('')}</div>`;
    if(tab==='sell'){const it=Object.entries(bag).filter(([k,n])=>n>0&&GOODS[k]);h+=it.length?`<div class="shop">${it.map(([k,n])=>`<div class="si"><div class="e">${GOODS[k].e}</div><div class="nm">${GOODS[k].n} x${n}</div><button class="btn sm" data-sell="${k}">Bán 1 · ${GOODS[k].sell}🪙</button><button class="btn ghost sm" data-sellall="${k}">Bán hết</button></div>`).join('')}</div>`:'<p class="mu sm">Chưa có gì để bán.</p>'}
    if(tab==='seed')h+=`<div class="shop">${Object.entries(CROPS).map(([k,c])=>`<div class="si"><div class="e">${c.e}</div><div class="nm">Hạt ${c.n}</div><span class="mu" style="font-size:11px">có ${bag['seed_'+k]||0}</span><button class="btn sm" data-bs="${k}">${c.seed}🪙</button></div>`).join('')}</div>`;
    if(tab==='stock')h+=`<div class="shop">${Object.entries(STOCK).map(([k,s])=>{const has=hasLand(s.land),n=((S.state.farm||{}).animals||[]).filter(a=>a.k===k).length;return `<div class="si"><div class="e">${s.e}</div><div class="nm">${s.n}</div><span class="mu" style="font-size:11px">${GOODS[s.prod].e} mỗi ${s.hrs}h · có ${n}/4</span>${has?`<button class="btn sm" data-ba="${k}" ${n>=4?'disabled':''}>${s.p}🪙</button>`:`<span class="mu sm">Cần ${LANDS[s.land].n}</span>`}</div>`}).join('')}</div>`;
    if(tab==='gem')h+=`<p style="margin:0">Đá quý dùng mở khu đặc biệt (nhà kính, rừng, biển) và đồ hiếm. Kiếm từ thành tựu, vòng quay, câu cá, hoặc đổi ở đây.</p><div class="row"><span class="coin">💎 <b>${S.state.gems||0}</b></span><button class="btn" id="gx1">Đổi 500🪙 → 1💎</button></div>`;
    return h};
  const bind=b=>{b.querySelectorAll('[data-mt]').forEach(x=>x.onclick=()=>{tab=x.dataset.mt;b.innerHTML=body();bind(b)});
    const sell=(k,n)=>{const g=GOODS[k];bagAdd(k,-n);addCoins(g.sell*n);sfx('coin');toast(`Bán ${n} ${g.e} +${g.sell*n}🪙`);questProg('sell',n);ls.set('soldTotal',ls.get('soldTotal',0)+g.sell*n);achCheck();b.innerHTML=body();bind(b)};
    b.querySelectorAll('[data-sell]').forEach(x=>x.onclick=()=>sell(x.dataset.sell,1));b.querySelectorAll('[data-sellall]').forEach(x=>x.onclick=()=>sell(x.dataset.sellall,(S.state.bag||{})[x.dataset.sellall]||0));
    b.querySelectorAll('[data-bs]').forEach(x=>x.onclick=()=>{const c=CROPS[x.dataset.bs];if(spend(c.seed)){bagAdd('seed_'+x.dataset.bs,1);b.innerHTML=body();bind(b)}});
    b.querySelectorAll('[data-ba]').forEach(x=>x.onclick=()=>{const s=STOCK[x.dataset.ba];if(!spend(s.p))return;setState({farm:{animals:[...((S.state.farm||{}).animals||[]),{id:uid(),k:x.dataset.ba,fed:0,col:Date.now()-s.hrs*3600e3*.5}]}},{silent:true});toast(`Đã mua ${s.e} ${s.n} — ở ${LANDS[s.land].n}`);farmSync();b.innerHTML=body();bind(b)});
    const g=$('#gx1');if(g)g.onclick=()=>{if(spend(500)){setState({gems:(S.state.gems||0)+1},{silent:true});toast('+1 💎');b.innerHTML=body();bind(b)}}};
  openSheet('Chợ thị trấn 🧺',body(),bind)}
/* ---------- mua đất mở rộng ---------- */
function openLand(k){const L=LANDS[k],lv=houseLevel();
  openSheet('Mở rộng đất 🪧',`<div class="tour"><div class="tic">🪧</div><h3>${esc(L.n)}</h3><p>Giá: <b>${L.cur==='gem'?'💎 '+L.p+' đá quý':'🪙 '+L.p+' xu'}</b> · cần nhà cấp <b>${L.lv}</b> (hiện cấp ${lv}).</p></div>
    <button class="btn" id="lbuy" ${lv<L.lv?'disabled':''}>${lv<L.lv?'Trang trí thêm để lên cấp nhà':'Mua khu đất này'}</button>`,()=>{$('#lbuy').onclick=()=>{
      if(L.cur==='gem'){if((S.state.gems||0)<L.p){toast('Chưa đủ đá quý 💎');return}setState({gems:S.state.gems-L.p},{silent:true})}else if(!spend(L.p))return;
      setState({land:{[k]:true}},{silent:true});closeSheet();sfx('fanfare');fireworks(3);toast(`Đã mở khu ${L.n} 🎉`);farmSync();updLandSigns();achCheck()}})}
/* ---------- nấu ăn (một mình hoặc cùng nhau) ---------- */
function openCooking(){
  const bag=S.state.bag||{},co=(S.state.cook||{});const can=k=>Object.entries(RECIPES[k].need).every(([i,n])=>(bag[i]||0)>=n);
  const coop=co.r&&Date.now()-co.t<15*60e3&&!co.done;
  openSheet('Nấu ăn 🍳',`${coop?`<div class="card easy"><b>${esc(nm(co.by))} đang nấu ${GOODS[co.r].e} ${GOODS[co.r].n}</b><span class="sm">${co.by===S.me?'Chờ người ấy vào bếp phụ một tay (trong 15 phút) — món ăn x2 giá trị!':'Bấm phụ một tay để nấu cùng — món ăn x2 giá trị!'}</span>${co.by!==S.me?'<button class="btn" id="cJoin">🤝 Phụ một tay</button>':''}</div>`:''}
    <div class="shop">${Object.entries(RECIPES).map(([k,r])=>`<div class="si"><div class="e">${GOODS[k].e}</div><div class="nm">${GOODS[k].n}</div><span style="font-size:13px">${Object.entries(r.need).map(([i,n])=>`${GOODS[i].e}${n}`).join(' ')}</span><span class="mu" style="font-size:11px">bán ${GOODS[k].sell}🪙</span><button class="btn sm" data-ck="${k}" ${can(k)?'':'disabled'}>Nấu</button><button class="btn ghost sm" data-cc="${k}" ${can(k)?'':'disabled'}>Nấu cùng</button></div>`).join('')}</div>
    <p class="mu sm" style="margin:0">Nguyên liệu từ ruộng, chuồng trại, ao cá. “Nấu cùng” mời người ấy phụ, xong được gấp đôi.</p>`,b=>{
    const use=k=>Object.entries(RECIPES[k].need).forEach(([i,n])=>bagAdd(i,-n));
    b.querySelectorAll('[data-ck]').forEach(x=>x.onclick=()=>{use(x.dataset.ck);bagAdd(x.dataset.ck,1);closeSheet();toast(`Đã nấu ${GOODS[x.dataset.ck].e} ${GOODS[x.dataset.ck].n}!`);sfx('fanfare');questProg('cook')});
    b.querySelectorAll('[data-cc]').forEach(x=>x.onclick=()=>{use(x.dataset.cc);setState({cook:{r:x.dataset.cc,by:S.me,t:Date.now(),done:false}},{silent:true});closeSheet();toast('Đã mời người ấy vào bếp 🤝');S.B.col('notes').add({from:S.me,t:Date.now(),text:`🍳 Vào bếp nấu ${GOODS[x.dataset.cc].n} cùng mình nhé!`}).catch(()=>{})});
    const j=$('#cJoin');if(j)j.onclick=()=>{bagAdd(co.r,2);setState({cook:{done:true}},{silent:true});closeSheet();toast(`Hai bạn nấu xong ${GOODS[co.r].e} x2! +50 🪙`);addCoins(50);sfx('fanfare');fireworks(2);questProg('cook')}})}
