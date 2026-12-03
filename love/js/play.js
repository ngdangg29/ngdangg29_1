/* ================= NHÀ 3D 3.1 – ĐỢT C (1/2): khách & NPC, góc kỷ niệm, trò chơi 3D trong nhà =================
   Hàng xóm tặng quà · người giao hàng · nhận nuôi mèo hoang · tủ trưng bày kỷ vật · lịch treo tường · tường giấy nhớ · hộp thời gian trong vườn
   Trốn tìm 3D · tìm đồ ẩn hằng ngày · đuổi bắt trong vườn · đua xe đạp đôi */
/* ---------- danh sách trò chơi mới (hiện ở tab Trò chơi & bảng trò chơi trong nhà) ---------- */
const GAMES31=[];
function addGame(g){GAMES31.push(g)}
function openGameHub(grp){const L=GAMES31.filter(g=>!grp||g.grp===grp);openSheet(grp||'Trò chơi mới 🎮',`<div class="ixg">${L.map((g,i)=>`<button class="btn ghost" data-gh="${GAMES31.indexOf(g)}"><b style="font-size:26px">${g.e}</b>${esc(g.n)}</button>`).join('')}</div>`,b=>b.querySelectorAll('[data-gh]').forEach(x=>x.onclick=()=>{closeSheet();const g=GAMES31[+x.dataset.gh];setTimeout(()=>g.open(),60)}))}
(function(){const _v=viewGames;viewGames=function(m){_v(m);const h=m.querySelector('h2');if(!h||!GAMES31.length)return;const grps=[...new Set(GAMES31.map(g=>g.grp))];const d=document.createElement('div');d.className='g31';
  d.innerHTML=grps.map(gr=>`<div class="card flat"><b>${esc(gr)}</b><div class="g31row">${GAMES31.filter(g=>g.grp===gr).map(g=>`<button class="si" data-g31="${GAMES31.indexOf(g)}"><div class="e">${g.e}</div><div class="nm">${esc(g.n)}</div>${g.sub?`<small class="mu">${esc(g.sub())}</small>`:''}</button>`).join('')}</div></div>`).join('');
  h.after(d);d.querySelectorAll('[data-g31]').forEach(x=>x.onclick=()=>GAMES31[+x.dataset.g31].open())}})();
function need3D(fn){return()=>{if(S.tab!=='house'){S.tab='house';ls.set('tab','house');render()}const go=()=>{if(W.ready&&LV.me)fn();else setTimeout(go,400)};setTimeout(go,300)}}
function ptHere(){return LV.ptPrev&&ptOn(LV.ptPrev)}

/* ---------- NPC chung: nhân vật đi tới điểm rồi đứng chờ ---------- */
function makeNpc(o,label){const g=new THREE.Group(),inner=makeChar('N',o);g.add(inner);g.userData.inner=inner;g.userData.rig=inner.userData.rig;const t=textSprite(label,{bg:'rgba(61,90,128,.9)',h:.2});t.position.y=1.95;g.add(t);W.entG.add(g);return g}
function npcWalk(n,dt){const u=n.userData;if(!u.to){animChar(n,'idle',W.t);return}const dx=u.to.x-n.position.x,dz=u.to.z-n.position.z,d=Math.hypot(dx,dz);if(d<.1){n.position.x=u.to.x;n.position.z=u.to.z;const cb=u.onArrive;u.to=null;u.onArrive=null;cb&&cb();animChar(n,'idle',W.t);return}
  const sp=Math.min(d,dt*2.4);n.position.x+=dx/d*sp;n.position.z+=dz/d*sp;n.rotation.y=Math.atan2(dx,dz);animChar(n,'walk',W.t)}
const NPC={};
/* hàng xóm tặng quà mỗi ngày */
const NB_GIFTS=[['coins',40,'40🪙 tiền mừng'],['gems',1,'1 💎'],['bag','egg',2,'2 quả trứng gà nhà cô'],['bag','milk',1,'1 bình sữa tươi'],['inv','dec_cake',1,'một chiếc bánh kem'],['inv','pl_pk',1,'một chậu hoa hồng']];
const NB_LINES=['Cô Lan sang chơi nè! Hai đứa dễ thương quá 😊','Hôm nay cô làm bánh, mang sang cho hai đứa nè 🧁','Nhà mình trang trí đẹp quá ta! 🏡','Nhớ ăn uống đầy đủ nha các con 🍲'];
function stepNeighbor(dt){const st=(S.state.npc||{}),today=todayKey(),h=new Date().getHours();let n=NPC.nb;
  const want=st.nb!==today&&h>=7&&h<22;if(want&&!n){n=NPC.nb=makeNpc({c:'#9b5de5',p:'#3a3a44',sh:'#5c3d26',st:'dress',hs:'bun',hc:'#5c3d26',sk:'#f9d2b0'},'👵 Cô Lan hàng xóm');n.position.set(0,0,24);n.userData.to={x:-1.2,z:7.8};n.userData.onArrive=()=>{n.rotation.y=Math.PI;bubbleNpc(n,'🎁')}}
  if(!n)return;npcWalk(n,dt);if(!want&&!n.userData.to&&!n.userData.leaving){n.userData.leaving=true;n.userData.to={x:0,z:26};n.userData.onArrive=()=>{W.entG.remove(n);NPC.nb=null}}}
function bubbleNpc(n,t){if(n.userData.bub){n.remove(n.userData.bub);disposeSprite(n.userData.bub)}const b=textSprite(t,{bg:'rgba(255,255,255,.96)',fg:'#2b1a30',size:34,h:.3});b.position.y=2.35;n.add(b);n.userData.bub=b;setTimeout(()=>{if(n.userData.bub===b){n.remove(b);n.userData.bub=null}},5000)}
function nbGift(){const g=NB_GIFTS[Math.floor(Math.random()*NB_GIFTS.length)];setState({npc:{nb:todayKey()}},{silent:true});
  if(g[0]==='coins')addCoins(g[1]);else if(g[0]==='gems')setState({gems:(S.state.gems||0)+g[1]},{silent:true});else if(g[0]==='bag')bagAdd(g[1],g[2]);else setState({inv3:{[g[1]]:((S.state.inv3||{})[g[1]]||0)+g[2]}},{silent:true});
  sfx('fanfare');bubbleNpc(NPC.nb,'💝');toast(`👵 ${NB_LINES[Math.floor(Math.random()*NB_LINES.length)]} — cô tặng ${g[g.length-1]}`);addNeed({j:5})}
/* người giao hàng: xuất hiện sau khi mua đồ trong cửa hàng */
const _spend6=spend;spend=function(n){const ok=_spend6(n);if(ok){const h=document.querySelector('.sheet .hd h2');if(h&&/Cửa hàng/.test(h.textContent))W.delivery=(W.delivery||0)+1}return ok};
function stepDelivery(dt){let n=NPC.dl;if(W.delivery&&!n&&S.tab==='house'){n=NPC.dl=makeNpc({c:'#f4a259',p:'#3d5a80',sh:'#222',st:'shirt',hs:'short',hc:'#2b1b17',sk:'#eebb93',hd:'📦'},'🚚 Anh giao hàng');n.position.set(4,0,24);n.userData.to={x:-3.4,z:7.9};n.userData.onArrive=()=>{n.rotation.y=Math.PI;bubbleNpc(n,'📦 Có hàng!')}}
  if(!n)return;npcWalk(n,dt)}
function signDelivery(){const k=W.delivery||1;W.delivery=0;addCoins(2);sfx('coin');toast(`📦 Đã ký nhận ${k} kiện hàng — đồ đã nằm trong Kho, bấm ✏️ để đặt (+2🪙 thưởng đánh giá 5⭐)`);const n=NPC.dl;bubbleNpc(n,'Cảm ơn ạ! 🙏');n.userData.to={x:4,z:26};n.userData.onArrive=()=>{W.entG.remove(n);NPC.dl=null}}
/* mèo hoang ngoài vườn: cho ăn 3 lần (mỗi lần cách 30 phút) rồi nhận nuôi */
function catSt(){return (S.state.npc||{}).cat||{n:0,last:0,done:0}}
function stepCat(dt){const c=catSt(),show=!c.done||Date.now()-c.done>7*864e5;let a=NPC.cat;if(show&&!a){a=NPC.cat=makeAnimal('cat',{scale:.75});a.position.set(5,0,18);const t=textSprite('🐈 Mèo hoang',{h:.16});t.position.y=.95;a.add(t);W.entG.add(a);a.userData.goal={x:5,z:18}}
  if(!show&&a){W.entG.remove(a);NPC.cat=null;return}if(!a)return;const g=a.userData.goal,dx=g.x-a.position.x,dz=g.z-a.position.z,d=Math.hypot(dx,dz);
  if(d<.2){if(Math.random()<.01)a.userData.goal={x:-6+Math.random()*14,z:16+Math.random()*6};animAnimal(a,W.t,false)}else{a.position.x+=dx/d*dt*1.2;a.position.z+=dz/d*dt*1.2;a.rotation.y=Math.atan2(dx,dz);animAnimal(a,W.t,true)}}
function feedCat(){const c=catSt();if(c.n>=3)return adoptCat();if(Date.now()-c.last<30*60e3){toast(`🐈 Mèo vừa ăn no — ${Math.ceil((30*60e3-(Date.now()-c.last))/60000)} phút nữa cho ăn tiếp nhé`);return}
  const bag=S.state.bag||{},fish=Object.keys(bag).find(k=>/fish|ca_/.test(k)&&bag[k]>0);if(fish)bagAdd(fish,-1);else if(!spend(10))return;
  setState({npc:{cat:{...c,n:c.n+1,last:Date.now()}}},{silent:true});emote3D(null,'🐟');sfx('love');toast(c.n+1>=3?'🐈 Mèo đã tin tưởng hai bạn! Lại gần để nhận nuôi':`🐈 Mèo ăn ngon lành (${c.n+1}/3) — cho ăn đủ 3 lần là nhận nuôi được`)}
function adoptCat(){openSheet('Nhận nuôi mèo hoang 🐈',`<p style="margin:0">Đặt tên cho bé mèo:</p><input id="catNm" value="Mướp" maxlength="16"><button class="btn" id="catOk">🏠 Đón bé về nhà</button>`,()=>{$('#catOk').onclick=()=>{const name=$('#catNm').value.trim()||'Mướp';closeSheet();adoptCat2(name)}})}
function adoptCat2(name){const P=PETS.find(p=>p.e==='🐱')||PETS[0];setState({pets:[...(S.state.pets||[]),{id:uid(),k:P.k,name:name.slice(0,16),hunger:70,joy:70,clean:50,t:Date.now(),xp:0,lvl:1,room:'living',by:S.me}],npc:{cat:{n:0,last:0,done:Date.now()}}},{silent:true});
  sfx('fanfare');fireworks(2);toast(`🎉 ${name} đã về nhà! Xem ở tab 🐾 — nhớ tắm cho bé ở phòng thú cưng nhé`)}
W.extraInter=W.extraInter||[];W.extraInter.push(()=>{const L=[];if(NPC.nb&&!NPC.nb.userData.to&&!NPC.nb.userData.leaving)L.push({id:'nb',x:NPC.nb.position.x,z:NPC.nb.position.z,fl:0,r:1.8,label:()=>'Nhận quà của cô Lan',icon:'🎁',act:nbGift});
  if(NPC.dl&&!NPC.dl.userData.to)L.push({id:'dl',x:NPC.dl.position.x,z:NPC.dl.position.z,fl:0,r:1.8,label:()=>'Ký nhận hàng',icon:'📦',act:signDelivery});
  if(NPC.cat)L.push({id:'cat',x:NPC.cat.position.x,z:NPC.cat.position.z,fl:0,r:1.6,label:()=>catSt().n>=3?'Nhận nuôi mèo hoang':'Cho mèo hoang ăn',icon:'🐈',act:feedCat});return L});

/* ---------- góc kỷ niệm ---------- */
Object.assign(BUILD,{
  showcase:(c)=>{const g=new THREE.Group();mesh(rbox(1.1,1.9,.5,.05),c,0,.95,0,g);const gl=new THREE.Mesh(new THREE.BoxGeometry(.95,1.6,.06),new THREE.MeshPhongMaterial({color:'#e0fbfc',transparent:true,opacity:.3,depthWrite:false}));gl.position.set(0,1,.24);g.add(gl);
    [.55,1.05,1.55].forEach(y=>mesh(rbox(.95,.03,.4,.01),'#f7f3ee',0,y-.2,0,g));const sl=new THREE.Group();g.add(sl);g.userData.slots=sl;return g},
  wcal:(c)=>{const g=new THREE.Group();mesh(rbox(.6,.75,.03,.01),c,0,1.7,0,g);mesh(rbox(.6,.16,.035,.01),'#e63946',0,2,0,g);const d=new Date();const t=textSprite(`${d.getDate()}/${d.getMonth()+1}`,{bg:'rgba(0,0,0,0)',fg:'#2b1a30',size:44,h:.26});t.position.set(0,1.65,.03);g.add(t);g.userData.wall=true;return g},
  sboard:(c)=>{const g=new THREE.Group();mesh(rbox(1.5,1,.04,.02),c,0,1.6,0,g);mesh(rbox(1.42,.92,.045,.02),'#c9a27e',0,1.6,0,g);const n=new THREE.Group();n.position.set(0,1.6,.04);g.add(n);g.userData.notes=n;g.userData.wall=true;return g},
});
[['showcase','Tủ trưng bày kỷ vật','showcase','#7a5236',420,'🏆'],['wcal','Lịch treo tường','wcal','#f7f3ee',60,'📅'],['sboard','Tường giấy nhớ','sboard','#7a5236',120,'📝']].forEach(([k,n,b,c,p,e])=>{const x={k,n,b,c,c2:'',p,cat:'Phòng mới',th:'',e,em:'',act:'look',cr:b==='showcase'?.5:0,beauty:Math.max(1,Math.round(p/30))};CAT3.push(x);C3[k]=x});
WALLB.push('wcal','sboard');
const LAYOUT6=[['showcase',-.45,2.3,0,3],['wcal',.75,-1.1,0,3],['sboard',7.85,4.4,0,3]];LAYOUT.push(...LAYOUT6);
function migrate6(){const h=S.state.h3;if(!h||!h.items||!h.v5||h.v6)return false;const have=new Set(h.items.map(i=>i.k));setState({h3:{items:[...h.items,...LAYOUT6.filter(([k])=>!have.has(k)).map(([k,x,z,fl,r])=>({id:uid(),k,x,z,fl,r}))],v6:1}},{silent:true});return true}
const _sync6=syncItems;syncItems=function(){_sync6();if(W.ready&&S.state.h3&&migrate6())_sync6();refreshMemoryDeco()};
function keepsakes(){const inv=S.state.inv3||{},placed=new Set(((S.state.h3||{}).items||[]).map(i=>i.k));const tr=CAT3.filter(c=>c.cat==='Kho báu'&&((inv[c.k]||0)>0||placed.has(c.k)));
  const ach=(typeof ACH!=='undefined'?ACH:[]).filter(a=>{try{return a[3]()}catch(e){return false}});const cups=Object.values(((S.state.cups||{})[S.me])||{}).length;return {tr,ach,cups}}
function refreshMemoryDeco(){if(!W.ready)return;const K=keepsakes(),sticky=(S.state.h3||{}).sticky||[],key=JSON.stringify([K.tr.map(c=>c.k),K.ach.length,sticky.length,sticky.slice(-9).map(s=>s.t)]);if(W.memKey===key)return;W.memKey=key;
  W.itemObjs.forEach(o=>{const u=o.userData;if(u.slots){while(u.slots.children.length)u.slots.remove(u.slots.children[0]);const es=[...K.tr.map(c=>c.e),...K.ach.slice(0,9).map(a=>a[2])].slice(0,9);es.forEach((e,i)=>{const s=emojiSprite(e,.26);s.position.set(-.3+(i%3)*.3,.5+Math.floor(i/3)*.5,.05);u.slots.add(s)})}
    if(u.notes){while(u.notes.children.length)u.notes.remove(u.notes.children[0]);sticky.slice(-9).forEach((s,i)=>{const m=mesh(rbox(.36,.24,.01,.005),s.c||'#fff59d',-.45+(i%3)*.45,.27-Math.floor(i/3)*.29,0,u.notes);m.rotation.z=(i%2?.06:-.05)})}})}
function openShowcase(){const K=keepsakes();openSheet('Tủ trưng bày kỷ vật 🏆',`<b>✨ Báu vật (${K.tr.length})</b><div class="g31row">${K.tr.map(c=>`<div class="si"><div class="e">${c.e}</div><div class="nm">${esc(c.n)}</div></div>`).join('')||'<span class="mu sm">Tìm báu vật ở hầm kho báu & gác mái</span>'}</div>
  <b>🏅 Thành tựu đã đạt (${K.ach.length})</b><div class="g31row">${K.ach.map(a=>`<div class="si"><div class="e">${a[2]}</div><div class="nm">${esc(a[1])}</div></div>`).join('')||'<span class="mu sm">Chưa có</span>'}</div>${K.cups?`<b>🏆 Cúp trò chơi: ${K.cups}</b>`:''}`)}
const STICKY_C=['#fff59d','#ffc2d1','#a2d2ff','#b9fbc0','#ffd6a5'];
function openSticky(){const L=(S.state.h3||{}).sticky||[];let col=STICKY_C[0];openSheet('Tường giấy nhớ 📝',`<div class="stk">${L.slice().reverse().map(s=>`<div style="background:${s.c}"><p>${esc(s.txt)}</p><small>${esc(S.state.emoji[s.w]||'')} ${new Date(s.t).toLocaleDateString('vi-VN')}${s.w===S.me?` <button data-sd="${s.t}" aria-label="Gỡ giấy">✕</button>`:''}</small></div>`).join('')||'<p class="mu">Chưa có tờ giấy nào</p>'}</div>
  <div class="eb-col">${STICKY_C.map(c=>`<button data-sc="${c}" style="background:${c}" aria-label="Màu giấy"></button>`).join('')}</div><textarea id="stTx" rows="2" maxlength="120" placeholder="Viết lời nhắc, lời yêu thương…"></textarea><button class="btn" id="stGo">📌 Dán lên tường</button>`,b=>{
  b.querySelectorAll('[data-sc]').forEach(x=>x.onclick=()=>{col=x.dataset.sc;b.querySelectorAll('[data-sc]').forEach(y=>y.style.outline=y===x?'3px solid #2b1a30':'')});
  b.querySelectorAll('[data-sd]').forEach(x=>x.onclick=()=>{setState({h3:{sticky:L.filter(s=>String(s.t)!==x.dataset.sd)}},{silent:true});closeSheet();setTimeout(openSticky,60);refreshMemoryDeco()});
  $('#stGo').onclick=()=>{const t=$('#stTx').value.trim();if(!t)return;setState({h3:{sticky:[...L,{w:S.me,t:Date.now(),txt:t,c:col}].slice(-30)}},{silent:true});sfx('pop');closeSheet();toast('📌 Đã dán giấy nhớ');refreshMemoryDeco()}})}
const _acts6=itemActs;itemActs=function(o){const A=_acts6(o),b=o.userData.cat&&o.userData.cat.b;const pre={showcase:{n:'Xem tủ kỷ vật',e:'🏆',fn:openShowcase},wcal:{n:'Xem ngày quan trọng',e:'📅',fn:()=>{S.tab='memo';ls.set('tab','memo');MEMO.sub='dates';ls.set('memoSub','dates');render()}},sboard:{n:'Đọc & dán giấy nhớ',e:'📝',fn:openSticky}}[b];return pre?[pre,...A.filter(a=>!/^Ngắm /.test(a.n))]:A};
/* hộp thời gian chôn trong vườn */
function buildCapsuleMound(){const g=new THREE.Group();g.position.set(-8.6,0,17.5);mesh(sph(.7,12,8),'#8d6e63',0,0,0,g).scale.set(1,.35,1);mesh(cyl(.03,.03,1,5),'#7a5236',.6,.5,0,g).rotation.z=-.3;mesh(rbox(.25,.3,.03,.02),'#adb5bd',.85,.95,0,g).rotation.z=-.3;
  const t=textSprite('⏳ Hộp thời gian',{h:.24});t.position.y=1.4;g.add(t);W.scene.add(g);W.circles.push({x:-8.6,z:17.5,r:.6,fl:0});const gb=signpost(3.2,8.6,'🎮 Trò chơi');gb.rotation.y=Math.PI;W.inter.push({id:'capsule',x:-8.6,z:17.5,fl:0,r:1.8,label:()=>`Hộp thời gian (${(S.caps||[]).length} thư)`,icon:'⏳',act:()=>openCapsules()})}

/* ---------- tìm đồ ẩn hằng ngày ---------- */
const HID_E=['💍','🧸','🍬','🔑','🎀','⭐','🌹','🍀','🐚','💌'];
function hidSpots(){const day=todayKey();if(W.hidDay===day)return W.hid;const R=seeded(Number(day.replace(/-/g,''))*13+5),rooms=ROOMS3.filter(r=>r.fl<=3&&(r.fl!==3||atticFound()));W.hid=[];
  for(let i=0;i<5;i++){const r=rooms[Math.floor(R()*rooms.length)];W.hid.push({id:'h'+i,e:HID_E[Math.floor(R()*HID_E.length)],fl:r.fl,x:+(r.x0+.6+R()*(r.x1-r.x0-1.2)).toFixed(2),z:+(r.z0+.6+R()*(r.z1-r.z0-1.2)).toFixed(2),y:R()<.4?.9:.15})}W.hidDay=day;W.hidKey=null;return W.hid}
function hidDone(){const h=S.state.hid||{};return h.d===todayKey()?(h.f||{}):{}}
function stepHidden(){const sp=hidSpots(),done=hidDone(),key=W.hidDay+Object.keys(done).join();if(W.hidKey!==key){W.hidKey=key;if(W.hidG)W.scene.remove(W.hidG);W.hidG=new THREE.Group();sp.forEach(s=>{if(done[s.id])return;const e=emojiSprite(s.e,.22);e.position.set(s.x,groundY(s.x,s.z,s.fl)+s.y,s.z);e.userData.fl=s.fl;W.hidG.add(e)});W.scene.add(W.hidG)}
  if(W.hidG&&LV.me){const top=W.inHouse?LV.me.fl:99;W.hidG.children.forEach(e=>{e.visible=e.userData.fl<=top;e.material.rotation=Math.sin(W.t*2)*.2})}}
function findHidden(s){const done={...hidDone(),[s.id]:1};setState({hid:{d:todayKey(),f:done}},{silent:true});W.hidKey=null;const n=Object.keys(done).length;addCoins(8);sfx('coin');addNeed({j:3});
  if(n>=5){addCoins(20);sfx('fanfare');toast('🔍 Tìm đủ 5 món ẩn hôm nay! +8🪙 +20🪙 thưởng');questProg('game')}else toast(`🔍 Tìm thấy ${s.e}! +8🪙 (${n}/5 hôm nay)`)}
W.extraInter.push(()=>{if(!W.hid)return[];const done=hidDone();return W.hid.filter(s=>!done[s.id]).map(s=>({id:'hid_'+s.id,x:s.x,z:s.z,fl:s.fl,r:1,label:()=>'Nhặt món đồ ẩn '+s.e,icon:'🔍',act:()=>findHidden(s)}))});
addGame({grp:'Trò chơi trong nhà 3D',e:'🔍',n:'Tìm đồ ẩn hằng ngày',sub:()=>`${Object.keys(hidDone()).length}/5 hôm nay`,open:need3D(()=>{hidSpots();const left=W.hid.filter(s=>!hidDone()[s.id]);toast(left.length?`🔍 Còn ${left.length} món ẩn trong nhà (cả tầng trên và gác mái). Gợi ý: ${ROOMS3.find(r=>roomRec(left[0].x,left[0].z,left[0].fl)===r)?.n||'trong nhà'}`:'🔍 Hôm nay tìm đủ rồi — mai có món mới!')})});

/* ---------- mini game 3D: trạng thái chung + HUD ---------- */
const MG={k:'',t0:0,dur:0};
function mgHud(txt){let h=W.wrap&&W.wrap.querySelector('#mgHud');if(!h&&W.wrap){h=document.createElement('div');h.id='mgHud';h.className='mg-hud';W.wrap.appendChild(h)}if(h){h.hidden=!txt;if(txt)h.innerHTML=txt}}
function mgEnd(msg){MG.k='';mgHud('');if(MG.obj){W.scene.remove(MG.obj);MG.obj=null}(MG.rings||[]).forEach(r=>W.scene.remove(r));MG.rings=null;if(msg)toast(msg)}
function mgBest(k,v,lower){const b=(S.state.best31||{})[k]||{},cur=b[S.me];if(cur==null||(lower?v<cur:v>cur)){setState({best31:{[k]:{[S.me]:v}}},{silent:true});return true}return false}
/* trốn tìm: tìm gấu Bông (một mình) hoặc trốn tìm với người ấy */
function hideSeek(){if(ptHere()){openSheet('Trốn tìm 3D 🙈',`<p style="margin:0">Chọn vai:</p><div class="row"><button class="btn" id="hsSeek">🔎 Mình đi tìm</button><button class="btn ghost" id="hsHide">🙈 Mình đi trốn</button></div><button class="btn ghost" id="hsBear">🧸 Tìm gấu Bông (chơi một mình)</button>`,()=>{
    $('#hsSeek').onclick=()=>{closeSheet();setState({hs:{seek:S.me,t0:Date.now(),found:0}},{silent:true});hsStart()};$('#hsHide').onclick=()=>{closeSheet();setState({hs:{seek:partner(),t0:Date.now(),found:0}},{silent:true});hsStart()};$('#hsBear').onclick=()=>{closeSheet();bearSeek()}});return}bearSeek()}
function hsStart(){MG.k='hs';MG.t0=(S.state.hs||{}).t0||Date.now()}
function stepHS(){const hs=S.state.hs||{};if(!hs.t0||hs.found||Date.now()-hs.t0>140e3){if(MG.k==='hs')mgEnd();return}if(MG.k!=='hs')hsStart();const me=LV.me,el=(Date.now()-hs.t0)/1000,seeker=hs.seek===S.me;
  const cover=W.wrap&&W.wrap.querySelector('#hsCover');if(el<20&&seeker){if(!cover){const c=document.createElement('div');c.id='hsCover';c.className='hs-cover';W.wrap.appendChild(c)}W.wrap.querySelector('#hsCover').innerHTML=`🙈<b>${Math.ceil(20-el)}</b><span>Nhắm mắt đếm… ${charLabel(partner())} đang đi trốn</span>`;W.lockMove=true;return}
  if(cover)cover.remove();W.lockMove=false;
  if(el<20){mgHud(`🙈 Trốn nhanh! Người tìm bắt đầu sau <b>${Math.ceil(20-el)}</b>s`);return}
  const d=Math.hypot(LV.pt.x-me.x,LV.pt.z-me.z)+(LV.pt.fl!==me.fl?8:0);mgHud(seeker?`🔎 Tìm ${charLabel(partner())} · ${Math.ceil(140-el)}s · ${d<3?'🔥 Rất nóng!':d<7?'♨️ Ấm':d<14?'🌤️ Hơi ấm':'❄️ Lạnh'}`:`🙈 Đang trốn · ${Math.ceil(140-el)}s`);
  if(seeker&&d<1.3){const sec=Math.round(el-20);setState({hs:{found:1}},{silent:true});addCoins(20);sfx('fanfare');fireworks(2);mgEnd(`🎉 Tìm thấy ${charLabel(partner())} sau ${sec} giây! +20🪙`);mgBest('hs',sec,true);questProg('game')}}
function bearSeek(){const items=[...W.itemObjs.values()].filter(o=>(o.userData.item.fl||0)<=2&&inHouseXZ(o.userData.item.x,o.userData.item.z)),o=items[Math.floor(Math.random()*items.length)],it=o.userData.item;const p=itemAt(it,0,-.5);
  MG.k='bear';MG.t0=Date.now();MG.obj=emojiSprite('🧸',.45);MG.obj.position.set(p.x,groundY(p.x,p.z,it.fl||0)+.3,p.z);MG.obj.userData.fl=it.fl||0;MG.at={x:p.x,z:p.z,fl:it.fl||0};W.scene.add(MG.obj);toast('🧸 Gấu Bông đã trốn đâu đó trong nhà (tầng 1–3). Tìm trong 90 giây!')}
function stepBear(){if(MG.k!=='bear')return;const me=LV.me,el=(Date.now()-MG.t0)/1000,a=MG.at,d=Math.hypot(a.x-me.x,a.z-me.z)+(a.fl!==me.fl?8:0);MG.obj.visible=a.fl<=(W.inHouse?me.fl:99);
  if(el>90)return mgEnd('⏰ Hết giờ — gấu Bông trốn giỏi quá!');mgHud(`🧸 Tìm gấu Bông · ${Math.ceil(90-el)}s · ${d<2.5?'🔥 Rất nóng!':d<6?'♨️ Ấm':d<12?'🌤️ Hơi ấm':'❄️ Lạnh'}`);
  if(d<1.2){const sec=Math.round(el);addCoins(15);sfx('fanfare');mgEnd(`🧸 Tìm thấy gấu Bông sau ${sec} giây! +15🪙${mgBest('bear',sec,true)?' · Kỷ lục mới!':''}`);questProg('game')}}
addGame({grp:'Trò chơi trong nhà 3D',e:'🙈',n:'Trốn tìm 3D',sub:()=>ptHere()?'Chơi cùng người ấy':'Tìm gấu Bông',open:need3D(hideSeek)});
/* đuổi bắt trong vườn: bắt gà con (một mình) hoặc đuổi bắt người ấy */
function chase(){if(ptHere()){setState({tag:{it:S.me,t0:Date.now(),sc:{A:0,B:0},last:0}},{silent:true});MG.k='tag';toast(`🏃 Đuổi bắt 60 giây! ${charLabel(S.me)} đuổi trước — chạm vào người kia để đổi lượt`);return}
  MG.k='chick';MG.t0=Date.now();MG.n=0;MG.obj=makeAnimal('chick',{scale:.8});MG.obj.position.set(0,0,17);W.scene.add(MG.obj);const me=LV.me;me.fl=0;me.x=0;me.z=13;livePublish3D(true);toast('🐥 Bắt gà con 3 lần trong 45 giây! (vườn sau hồ bơi)')}
function stepChick(dt){if(MG.k!=='chick')return;const me=LV.me,c=MG.obj,el=(Date.now()-MG.t0)/1000;if(el>45)return mgEnd(`⏰ Hết giờ — bắt được ${MG.n}/3 lần`);
  const dx=c.position.x-me.x,dz=c.position.z-me.z,d=Math.hypot(dx,dz);if(d<4){const sp=dt*(3+MG.n*.6);c.position.x=clamp(c.position.x+dx/d*sp+(Math.random()-.5)*dt*4,-9,9);c.position.z=clamp(c.position.z+dz/d*sp,9,24);c.rotation.y=Math.atan2(dx,dz);animAnimal(c,W.t,true)}else animAnimal(c,W.t,false);
  mgHud(`🐥 Bắt gà con: <b>${MG.n}/3</b> · ${Math.ceil(45-el)}s`);if(d<.8){MG.n++;sfx('pop');bubble3D(me,'🐥',800);c.position.set(-6+Math.random()*12,0,12+Math.random()*10);if(MG.n>=3){addCoins(15);sfx('fanfare');mgEnd(`🐥 Bắt được gà con sau ${Math.round(el)} giây! +15🪙${mgBest('chick',Math.round(el),true)?' · Kỷ lục mới!':''}`);questProg('game')}}}
function stepTag(){const tg=S.state.tag||{};if(!tg.t0||Date.now()-tg.t0>60e3){if(MG.k==='tag'){const sc=tg.sc||{},w=(sc[S.me]||0)>(sc[partner()]||0);mgEnd(`🏁 Hết giờ! ${charLabel(S.me)} ${sc[S.me]||0} – ${sc[partner()]||0} ${charLabel(partner())}${w?' · Bạn thắng! +15🪙':''}`);if(w)addCoins(15)}return}
  if(!ptHere())return;MG.k='tag';const me=LV.me,el=(Date.now()-tg.t0)/1000,iAmIt=tg.it===S.me,d=Math.hypot(LV.pt.x-me.x,LV.pt.z-me.z);
  mgHud(`🏃 Đuổi bắt · ${Math.ceil(60-el)}s · ${iAmIt?'<b>Bạn đang đuổi!</b>':'Chạy đi!'} · ${tg.sc[S.me]||0}–${tg.sc[partner()]||0}`);
  if(iAmIt&&d<1&&Date.now()-(tg.last||0)>2500){setState({tag:{it:partner(),last:Date.now(),sc:{...tg.sc,[S.me]:(tg.sc[S.me]||0)+1}}},{silent:true});sfx('pop');bubble3D(me,'🙌',1000)}}
addGame({grp:'Trò chơi trong nhà 3D',e:'🏃',n:'Đuổi bắt trong vườn',sub:()=>ptHere()?'Đuổi bắt người ấy':'Bắt gà con',open:need3D(chase)});
/* đua xe đạp đôi: vượt 10 vòng mốc quanh vườn và thị trấn */
const BIKE_CP=[[-6,8],[0,11],[7,17],[2,22],[-4,27],[-8,33],[0,40],[9,33],[5,25],[-2,9]];
function bikeRace(){const me=LV.me;me.fl=0;me.x=-9.3;me.z=7.4;me.act='bike';me.ry=Math.PI;livePublish3D(true);MG.k='bike';MG.t0=Date.now()+3000;MG.i=0;
  MG.rings=BIKE_CP.map(([x,z],i)=>{const r=new THREE.Mesh(tor(1.3,.12),new THREE.MeshBasicMaterial({color:i===0?'#ff5f86':'#f4c95d',transparent:true,opacity:.85}));r.position.set(x,1.3,z);W.scene.add(r);return r});toast('🚲 3… 2… 1… Đạp qua 10 vòng mốc thật nhanh!')}
function stepBike(){if(MG.k!=='bike')return;const me=LV.me,el=(Date.now()-MG.t0)/1000;if(el<0){mgHud(`🚲 Chuẩn bị… <b>${Math.ceil(-el)}</b>`);W.lockMove=true;return}W.lockMove=false;if(me.act!=='bike')return mgEnd('🚲 Đã xuống xe — huỷ cuộc đua');
  if(el>150)return mgEnd('⏰ Quá giờ — thử lại nhé');const [x,z]=BIKE_CP[MG.i];MG.rings.forEach((r,i)=>{r.visible=i>=MG.i;r.material.color.set(i===MG.i?'#ff5f86':'#f4c95d');r.lookAt(me.x,1.3,me.z)});
  mgHud(`🚲 Mốc <b>${MG.i+1}/10</b> · ${el.toFixed(1)}s`);if(Math.hypot(x-me.x,z-me.z)<1.8){MG.i++;sfx('coin');if(MG.i>=BIKE_CP.length){const s=+el.toFixed(1),rec=mgBest('bike',s,true);addCoins(20);sfx('fanfare');fireworks(2);mgEnd(`🏁 Về đích sau ${s} giây! +20🪙${rec?' · Kỷ lục mới!':''}`);questProg('game')}}}
addGame({grp:'Trò chơi trong nhà 3D',e:'🚲',n:'Đua xe đạp đôi',sub:()=>{const b=(S.state.best31||{}).bike||{};return `Kỷ lục: ${b[S.me]!=null?b[S.me]+'s':'—'} / ${b[partner()]!=null?b[partner()]+'s':'—'}`},open:need3D(bikeRace)});

W.ticks=W.ticks||[];W.ticks.push(dt=>{if(!LV.me||!S.state)return;if(!W.capMound){W.capMound=1;buildCapsuleMound()}stepNeighbor(dt);stepDelivery(dt);stepCat(dt);stepHidden();stepHS();stepBear();stepChick(dt);stepTag();stepBike()});
/* bảng trò chơi trong nhà (cạnh cửa) */
W.extraInter.push(()=>[{id:'ghub',x:3.2,z:8.4,fl:0,r:1.4,label:()=>'Bảng trò chơi',icon:'🎮',act:()=>openGameHub()}]);
