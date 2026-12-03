/* ================= NHÀ 3D 3.1 – ĐỢT B: sinh hoạt, tương tác đôi, chỉ số nhân vật, đồ vật sống động =================
   Nấu ăn từng bước · lau bụi nhận xu · giặt phơi đồ · tắm cho thú cưng · nắm tay đi dạo · cõng/bế · ôm ngủ · khiêu vũ chậm
   nhu cầu kiểu Sims · tâm trạng đổi hoạt ảnh · kỹ năng lên cấp · công tắc tắt chỉ số
   cửa/ngăn kéo mở có hoạt ảnh · nước chảy · lửa lò sưởi · TV chiếu ảnh album */
/* ---------- chỉ số: nhu cầu, tâm trạng, kỹ năng ---------- */
const NEEDS=[['f','🍔','No bụng',15],['e','⚡','Năng lượng',20],['j','🎈','Vui vẻ',12],['c','🫧','Sạch sẽ',18]]; // [khoá, biểu tượng, tên, số phút giảm 1 điểm]
const SKILLS=[['cook','🍳','Nấu ăn','Mỗi cấp +2🪙 khi nấu ngon'],['garden','🌱','Làm vườn','Cây nhà kính & cây hạnh phúc tốt hơn'],['fish','🎣','Câu cá','Câu được cá to hơn'],['fit','💪','Thể lực','Mỗi cấp đi nhanh hơn 3%'],
  ['music','🎵','Âm nhạc','Mở thêm bài nhạc nền'],['clean','🧹','Dọn dẹp','Lau bụi mỗi cấp +1🪙'],['charm','💞','Lãng mạn','Tương tác đôi nhận thêm xu']];
function statsOn(){return ls.get('stats',true)}
function needOf(w=S.me){const n=((S.state.needs||{})[w])||{},t=n.t||Date.now(),dt=(Date.now()-t)/60000,o={};NEEDS.forEach(([k,,,m])=>o[k]=clamp((n[k]??80)-(statsOn()?dt/m:0),0,100));return o}
function addNeed(p,w=S.me){if(!S.state)return;const cur=needOf(w),o={t:Date.now()};NEEDS.forEach(([k])=>o[k]=+clamp(cur[k]+(p[k]||0),0,100).toFixed(1));setState({needs:{[w]:o}},{silent:true});updNeedsHud()}
function moodOf(w=S.me){const n=needOf(w);const avg=(n.f+n.e+n.j+n.c)/4;return avg>=70?{k:'happy',e:'😄',n:'Rất vui'}:avg>=40?{k:'ok',e:'🙂',n:'Bình thường'}:{k:'sad',e:'😟',n:'Hơi mệt mỏi'}}
function skillLv(k,w=S.me){const xp=(((S.state.skills||{})[w]||{})[k])||0;return Math.min(10,Math.floor(Math.sqrt(xp/12)))}
function skillXp(k,n=4){if(!S.state)return;const xp=(((S.state.skills||{})[S.me]||{})[k])||0,lv=skillLv(k);setState({skills:{[S.me]:{[k]:xp+n}}},{silent:true});const nl=skillLv(k);
  if(nl>lv){const s=SKILLS.find(x=>x[0]===k);sfx('fanfare');toast(`${s[1]} Kỹ năng ${s[2]} lên cấp ${nl}! ${s[3]}`);if(k==='fit')W.spMul=1+nl*.03}}
/* gắn chỉ số vào các hoạt động có sẵn */
const QNEED={cook:[{f:20,j:4},'cook'],harvest:[{j:3},'garden'],plant:[{},'garden'],water:[{},'garden'],fish:[{j:5},'fish'],ix:[{j:6},'charm'],say:[{j:1},''],pet:[{j:5},''],game:[{j:8},''],dance:[{j:6},'music'],decor:[{j:2},''],together:[{j:5},'charm'],photo:[{j:3},'']};
const _qp5=questProg;questProg=function(k,n=1){_qp5(k,n);const q=QNEED[k];if(q){if(Object.keys(q[0]).length)addNeed(q[0]);if(q[1])skillXp(q[1],3)}};
function updNeedsHud(){const h=W.wrap&&W.wrap.querySelector('#needsHud');if(!h)return;h.hidden=!statsOn();if(!statsOn()||!S.state)return;const n=needOf(),m=moodOf();
  h.innerHTML=`<b title="Tâm trạng">${m.e}</b>${NEEDS.map(([k,e])=>`<span title="${k}"><i>${e}</i><u style="--v:${n[k]}%;--c:${n[k]<30?'#e63946':n[k]<60?'#f4a259':'#3cc9b7'}"></u></span>`).join('')}`}
function openStats(){const me=S.me,pt=partner(),row=w=>{const n=needOf(w),m=moodOf(w);return `<div class="card flat"><b>${esc(S.state.emoji[w]||'')} ${esc(charLabel(w))} · ${m.e} ${m.n}</b>${NEEDS.map(([k,e,nm])=>`<div class="nrow"><span>${e} ${nm}</span><div class="prog"><i style="width:${n[k]}%;background:${n[k]<30?'#e63946':n[k]<60?'#f4a259':'var(--mint)'}"></i></div><small>${Math.round(n[k])}</small></div>`).join('')}</div>`};
  openSheet('Chỉ số nhân vật 📊',`${statsOn()?row(me)+(LV.ptPrev?row(pt):''):'<p class="mu" style="margin:0">Đang tắt chỉ số — nhân vật luôn vui vẻ, không cần chăm sóc.</p>'}
    <b>🏅 Kỹ năng của ${esc(charLabel(me))}</b><div class="skg">${SKILLS.map(([k,e,n,p])=>`<div class="si"><div class="e">${e}</div><div class="nm">${n}</div><b>Cấp ${skillLv(k)}</b><small class="mu">${p}</small></div>`).join('')}</div>
    <p class="mu sm" style="margin:0">Ăn (nấu ăn, tủ lạnh), ngủ (giường), vui (trò chơi, tương tác, xem phim), sạch (tắm, onsen, giặt đồ). Chỉ số giảm từ từ theo thời gian thật, không bao giờ phạt nặng.</p>
    <button class="btn ${statsOn()?'ghost':''}" id="stTg">${statsOn()?'🚫 Tắt toàn bộ chỉ số':'✅ Bật lại chỉ số'}</button>`,()=>{$('#stTg').onclick=()=>{const on=!statsOn();if(!on)addNeed({});ls.set('stats',on);if(on)addNeed({});closeSheet();updNeedsHud();toast(on?'Đã bật chỉ số nhân vật':'Đã tắt chỉ số — chơi thảnh thơi nhé')}})}
/* hồi phục khi ngủ / ngồi / tắm; hoạt ảnh theo tâm trạng */
W.ticks=W.ticks||[];W.ticks.push(dt=>{const me=LV.me;if(!me||!S.state)return;
  if(!W.ndT||W.t-W.ndT>12){W.ndT=W.t;if(statsOn()){const it=me.sitOn&&W.itemObjs.get(me.sitOn),b=it&&it.userData.cat.b;
      if(me.act==='sleep')addNeed({e:6});else if(b==='bathtub'||b==='onsen')addNeed({c:8,j:2});else if(me.act==='sit')addNeed({e:1.5});else if(me.act==='run'||me.act==='lift')addNeed({e:-1,j:1});else updNeedsHud()}else updNeedsHud()}
  if(statsOn()){const m=moodOf();if(me.anim==='idle'&&!me.act&&m.k!=='ok')animChar(W.meObj,m.k==='sad'?'sad':(Math.sin(W.t*.4)>.6?'happy':'idle'),W.t);
    const c=LV.pt;if(c&&LV.ptPrev&&!c.act&&W.ptObj){const pm=moodOf(partner());const moving=Math.hypot(c.rx-c.x,c.rz-c.z)>.15;if(!moving&&pm.k==='sad')animChar(W.ptObj,'sad',W.t)}}
  stepLink(dt);stepLive(dt);stepDust();});

/* ---------- lau bụi nhận xu (robot hút bụi cũng dọn giúp) ---------- */
function dustSpots(){const day=todayKey();if(W.dustDay===day)return W.dust;const R=seeded(Number(day.replace(/-/g,''))*7+3),rooms=ROOMS3.filter(r=>!r.out&&r.fl<=2);W.dust=[];
  for(let i=0;i<10;i++){const r=rooms[Math.floor(R()*rooms.length)];W.dust.push({id:'d'+i,fl:r.fl,x:+(r.x0+.7+R()*(r.x1-r.x0-1.4)).toFixed(2),z:+(r.z0+.7+R()*(r.z1-r.z0-1.4)).toFixed(2)})}W.dustDay=day;W.dustKey=null;return W.dust}
function dustDone(){const d=S.state.dust||{};return d.d===todayKey()?(d.c||{}):{}}
function stepDust(){if(!W.ready)return;const sp=dustSpots(),done=dustDone(),key=W.dustDay+Object.keys(done).join();if(W.dustKey===key)return;W.dustKey=key;
  if(W.dustG)W.scene.remove(W.dustG);const g=new THREE.Group();W.dustG=g;sp.forEach(s=>{if(done[s.id])return;const p=new THREE.Group();p.position.set(s.x,groundY(s.x,s.z,s.fl)+.02,s.z);
    [[0,0,.16],[.14,.05,.11],[-.12,.08,.1],[.03,-.12,.09]].forEach(([x,z,r])=>{const m=new THREE.Mesh(sph(r,8,6),M('#b8b0a8'));m.position.set(x,r*.4,z);m.scale.y=.45;p.add(m)});p.userData.fl=s.fl;g.add(p)});W.scene.add(g)}
function dustAt(x,z,fl,robot){const sp=dustSpots(),done=dustDone();const s=sp.find(q=>!done[q.id]&&q.fl===fl&&Math.hypot(q.x-x,q.z-z)<(robot?.5:1.3));if(!s)return null;
  setState({dust:{d:todayKey(),c:{...done,[s.id]:1}}},{silent:true});W.dustKey=null;if(!robot){const lv=skillLv('clean');addCoins(2+lv);skillXp('clean',3);addNeed({j:1});sfx('coin');toast(`🧹 Sạch bóng! +${2+lv}🪙 (còn ${sp.length-Object.keys(dustDone()).length} chỗ bụi)`)}return s}
W.extraInter=W.extraInter||[];W.extraInter.push(()=>{if(!LV.me||!W.dust)return[];const done=dustDone();return W.dust.filter(s=>!done[s.id]).map(s=>({id:'dust_'+s.id,x:s.x,z:s.z,fl:s.fl,r:1.3,label:()=>'Lau bụi',icon:'🧹',act:()=>{LV.me.emoAnim='clean';LV.me.emoUntil=W.t+1.4;emote3D('clean','🧹');setTimeout(()=>dustAt(s.x,s.z,s.fl,false),700)}}))});
if(W.dustG)W.dustG.children.forEach(p=>p.visible=true);
/* ẩn bụi tầng trên khi đứng tầng dưới */
W.ticks.push(()=>{if(W.dustG&&LV.me){const top=W.inHouse?LV.me.fl:99;W.dustG.children.forEach(p=>p.visible=p.userData.fl<=top)}});

/* ---------- đồ mới: máy giặt, dây phơi, chậu tắm thú cưng ---------- */
Object.assign(BUILD,{
  washer:(c)=>{const g=new THREE.Group();mesh(rbox(.75,.9,.7,.08),c,0,.45,0,g);const dr=new THREE.Group();dr.position.set(0,.45,.36);mesh(tor(.22,.04),'#adb5bd',0,0,0,dr);const gl=mesh(cyl(.2,.2,.02,20),'#9fd8ff',0,0,0,dr);gl.rotation.x=Math.PI/2;
    const cl=mesh(rbox(.2,.06,.01,.01),'#ff8fa8',0,0,.012,dr);g.add(dr);g.userData.drum=cl;mesh(rbox(.6,.08,.04,.02),'#dee2e6',0,.8,.34,g);mesh(cyl(.04,.04,.03,10),'#3cc9b7',.22,.8,.37,g).rotation.x=Math.PI/2;return g},
  cline:(c)=>{const g=new THREE.Group();[-1.4,1.4].forEach(x=>{mesh(cyl(.04,.05,1.9,6),'#7a5236',x,.95,0,g);mesh(rbox(.5,.05,.05,.02),'#7a5236',x,1.8,0,g)});[-.2,.2].forEach(z=>mesh(cyl(.006,.006,2.8,4),'#f7f3ee',0,1.78,z,g).rotation.z=Math.PI/2);
    const cl=new THREE.Group();['#ff8fa8','#6bb6ff','#f4c95d','#80ed99','#ffffff','#c77dff'].forEach((cc,i)=>{const s=mesh(rbox(.36,.5,.02,.02),cc,-1.1+i*.44,1.5,i%2?.2:-.2,cl);s.userData.base=s.position.y});g.add(cl);g.userData.clothes=cl;cl.visible=false;return g},
  petbath:(c)=>{const g=new THREE.Group();mesh(rbox(1,.4,.65,.18),c,0,.2,0,g);mesh(rbox(.86,.04,.5,.15),'#bde0fe',0,.38,0,g);for(let i=0;i<4;i++){const s=emojiSprite('🫧',.2);s.position.set(-.3+i*.2,.5,(i%2)*.1);g.add(s)}return g},
});
[['washer','Máy giặt','washer','#f7f3ee','',260,'🧺'],['cline','Dây phơi đồ','cline','#7a5236','',80,'👕'],['petbath','Chậu tắm thú cưng','petbath','#ffc2d1','',120,'🛁']].forEach(([k,n,b,c,c2,p,e])=>{const x={k,n,b,c,c2,p,cat:'Phòng mới',th:'',e,em:'',act:'look',cr:b==='cline'?.3:.5,beauty:Math.max(1,Math.round(p/30))};CAT3.push(x);C3[k]=x});
const LAYOUT5=[['washer',7.45,-3.7,1,3],['cline',10.5,12.2,0,0],['petbath',-10.2,-3.3,0,0]];LAYOUT.push(...LAYOUT5);
function migrate5(){const h=S.state.h3;if(!h||!h.items||!h.v4||h.v5)return false;const have=new Set(h.items.map(i=>i.k));const add=LAYOUT5.filter(([k])=>!have.has(k)).map(([k,x,z,fl,r])=>({id:uid(),k,x,z,fl,r}));setState({h3:{items:[...h.items,...add],v5:1}},{silent:true});return add.length>0}
const _sync5=syncItems;syncItems=function(){_sync5();if(W.ready&&S.state.h3&&migrate5())_sync5()};
/* giặt – phơi – thu đồ */
function laundry(){return S.state.laundry||{st:''}}
function washerAct(){const L=laundry(),now=Date.now();if(!L.st||L.st==='done'){setState({laundry:{st:'wash',t:now,by:S.me}},{silent:true});sfx('tap');toast('🧺 Máy giặt đang chạy (1 phút) — xong thì mang ra dây phơi ngoài vườn');return}
  if(L.st==='wash'){const left=60-(now-L.t)/1000;if(left>0){toast(`🌀 Còn ${Math.ceil(left)} giây nữa giặt xong`);return}setState({laundry:{st:'wet',t:now}},{silent:true});emote3D('carry','🧺');toast('🧺 Đã lấy đồ ướt — ra dây phơi ngoài vườn (cạnh hồ bơi) để phơi');return}
  if(L.st==='wet')toast('🧺 Đồ đang chờ phơi ở dây phơi ngoài vườn');else toast('👕 Đồ đang phơi ngoài vườn')}
function dryMs(){return (W.weather==='rain'?6:3)*60e3}
function clineAct(){const L=laundry(),now=Date.now();if(L.st==='wet'){setState({laundry:{st:'hang',t:now}},{silent:true});emote3D('wave','👕');skillXp('clean',2);toast(`👕 Đã phơi đồ — khô sau ${W.weather==='rain'?6:3} phút${W.weather==='rain'?' (trời mưa nên lâu hơn)':''}`);return}
  if(L.st==='hang'){const left=dryMs()-(now-L.t);if(left>0){toast(`☀️ Đồ chưa khô — còn khoảng ${Math.ceil(left/60000)} phút`);return}setState({laundry:{st:'done',t:now}},{silent:true});addCoins(15);addNeed({c:15,j:3});skillXp('clean',5);sfx('fanfare');toast('👕 Thu đồ thơm tho! +15🪙');return}
  toast('Dây phơi trống — giặt đồ ở máy giặt (phòng tắm tầng 2) trước nhé')}
/* tắm cho thú cưng: chạm bọt xà phòng */
function petBath(){const ps=(S.state.pets||[]).filter(p=>!(p.trip&&p.trip.until>Date.now()));if(!ps.length){toast('Chưa có thú cưng — nhận nuôi ở tab 🐾');return}
  openSheet('Tắm cho bé nào? 🛁',`<div class="shop">${ps.map(p=>`<button class="si" data-pb="${p.id}"><div class="e">${PETS.find(x=>x.k===p.k)?.e||'🐾'}</div><div class="nm">${esc(p.name)}</div><small class="mu">Sạch ${Math.round(p.clean||0)}%</small></button>`).join('')}</div>`,b=>b.querySelectorAll('[data-pb]').forEach(x=>x.onclick=()=>{const id=x.dataset.pb,p=ps.find(q=>q.id===id);let n=0;
    const show=()=>{const bx=$('#pbBox');if(!bx)return;bx.innerHTML=`<span class="pbpet">${PETS.find(q=>q.k===p.k)?.e||'🐾'}</span>`+Array.from({length:5},()=>`<button class="bub" style="left:${8+Math.random()*78}%;top:${8+Math.random()*75}%">🫧</button>`).join('');bx.querySelectorAll('.bub').forEach(q=>q.onpointerdown=()=>{q.remove();n++;tone(700+n*30,.06,'sine',.04);$('#pbN').textContent=n;if(n>=15){updPet(id,np=>{np.clean=100;np.joy=(np.joy||0)+8;np.xp=(np.xp||0)+10});addNeed({j:4});skillXp('clean',3);sfx('fanfare');questProg('pet');closeSheet();toast(`${p.name} thơm phức rồi! 🛁✨`)}else if(!bx.querySelector('.bub'))show()})};
    $('#sheetBody').innerHTML=`<p class="mu sm" style="margin:0">Chạm vào bọt xà phòng để kỳ cọ cho ${esc(p.name)} (<b id="pbN">0</b>/15)</p><div class="pbbox" id="pbBox"></div>`;show()}))}

/* ---------- nấu ăn từng bước ---------- */
const _cook5=openCooking;openCooking=function(){_cook5();document.querySelectorAll('[data-ck]').forEach(x=>{x.onclick=()=>{const k=x.dataset.ck;closeSheet();cookSteps(k,stars=>{Object.entries(RECIPES[k].need).forEach(([i,n])=>bagAdd(i,-n));bagAdd(k,1);
  const bonus=stars*5+skillLv('cook')*2;addCoins(bonus);addNeed({f:12,j:3});skillXp('cook',4+stars*2);questProg('cook');sfx('fanfare');toast(`${GOODS[k].e} ${GOODS[k].n} ${'⭐'.repeat(stars)} — món đã vào túi đồ, +${bonus}🪙`);dishOnTable(GOODS[k].e)})}})};
function cookSteps(k,done){const G=GOODS[k],need=Object.keys(RECIPES[k].need),decoy=Object.keys(GOODS).filter(i=>!need.includes(i)&&!RECIPES[i]).sort(()=>Math.random()-.5).slice(0,3);let score=0,step=0;LV.me.act='cook';livePublish3D(true);
  const steps=[
    b=>{const pool=[...need,...decoy].sort(()=>Math.random()-.5),got=new Set();b.innerHTML=`<p style="margin:0"><b>1/4 · Sơ chế:</b> chọn đúng nguyên liệu cho ${G.e} ${G.n}</p><div class="cookg">${pool.map(i=>`<button data-ci="${i}">${GOODS[i].e}<small>${GOODS[i].n}</small></button>`).join('')}</div>`;
      b.querySelectorAll('[data-ci]').forEach(x=>x.onclick=()=>{const i=x.dataset.ci;if(need.includes(i)){x.classList.add('ok');got.add(i);tone(660,.08,'triangle',.05);if(got.size===need.length){score+=1;next()}}else{x.classList.add('bad');score-=.3;sfx('err')}})},
    b=>{let n=0;const t0=Date.now();b.innerHTML=`<p style="margin:0"><b>2/4 · Thái:</b> bấm dao thật nhanh 10 lần!</p><div class="prog"><i id="ckP" style="width:0"></i></div><button class="btn big" id="ckK" style="font-size:30px">🔪</button>`;
      $('#ckK').onclick=()=>{n++;noise(.05,3000,'highpass',.04);$('#ckP').style.width=n*10+'%';if(n>=10){score+=Date.now()-t0<3500?1:.5;next()}}},
    b=>{let hits=0,tries=0,pos=0,dir=1;b.innerHTML=`<p style="margin:0"><b>3/4 · Đảo đều tay:</b> bấm khi kim nằm trong vùng xanh (3 lần)</p><div class="ckbar"><span class="gz"></span><i id="ckN"></i></div><button class="btn big" id="ckS">🥄 Đảo!</button>`;
      const iv=setInterval(()=>{pos+=dir*2.2;if(pos>100||pos<0)dir*=-1;const n=$('#ckN');if(!n){clearInterval(iv);return}n.style.left=pos+'%'},16);
      $('#ckS').onclick=()=>{tries++;const ok=pos>38&&pos<62;if(ok){hits++;tone(880,.1,'sine',.05)}else sfx('err');noise(.25,1500,'bandpass',.03);if(tries>=3){clearInterval(iv);score+=hits/3*1.2;next()}}},
    b=>{b.innerHTML=`<p style="margin:0"><b>4/4 · Bày đĩa:</b> chọn món trang trí</p><div class="cookg">${['🌿','🍅','🌸','🍋','🥬','💗'].map(e=>`<button data-cg="${e}">${e}</button>`).join('')}</div>`;
      b.querySelectorAll('[data-cg]').forEach(x=>x.onclick=()=>{score+=.5;const st=clamp(Math.round(score),1,3);closeSheet();LV.me.act='';livePublish3D(true);done(st)})}];
  const next=()=>{step++;if(step<steps.length)steps[step]($('#ckBody'))};
  openSheet(`Nấu ${G.e} ${esc(G.n)} 🍳`,'<div id="ckBody" class="ckbody"></div>',()=>steps[0]($('#ckBody')))}
function dishOnTable(e){if(!W.ready||!LV.me)return;let best=null,bd=1e9;W.itemObjs.forEach(o=>{const u=o.userData;if(!u.cat||!['table','roundtable','lowtable'].includes(u.cat.b)||(u.item.fl||0)!==LV.me.fl)return;const d=Math.hypot(u.item.x-LV.me.x,u.item.z-LV.me.z);if(d<bd){bd=d;best=o}});
  if(!best)return;const bb=new THREE.Box3().setFromObject(best),s=emojiSprite(e,.45);s.position.set((bb.min.x+bb.max.x)/2,bb.max.y+.22,(bb.min.z+bb.max.z)/2);W.scene.add(s);setTimeout(()=>{W.scene.remove(s);s.material.dispose()},10*60e3)}

/* ---------- tương tác đôi gắn kết: nắm tay, cõng, bế, ôm ngủ, khiêu vũ chậm ---------- */
IX3.push({k:'hand',e:'🤝',n:'Nắm tay đi dạo',a:'wave'},{k:'piggy',e:'🎒',n:'Cõng',a:'carry'},{k:'cuddle',e:'🛌',n:'Ôm ngủ',a:'hug'},{k:'slow',e:'🕺',n:'Khiêu vũ chậm',a:'slow'});
const LINKK={hand:'nắm tay',piggy:'cõng',carry:'bế',cuddle:'ôm ngủ cùng',slow:'mời khiêu vũ'};
const _doIx5=doIx3D;doIx3D=function(k){if(!LINKK[k])return _doIx5(k);const me=LV.me,p=LV.pt;if(!LV.ptPrev||!ptOn(LV.ptPrev)){toast(`${charLabel(partner())} cần đang online trong nhà để ${LINKK[k]}`);return}
  const send=extra=>{const ix={k,id:uid(),to:partner(),...extra};me.ix=ix;bubble3D(me,IX3.find(i=>i.k===k).e,2500);livePublish3D(true);ixFx3D(k);sfx('love');haptic([20,40,20]);if(Date.now()-LV.cool>60000){LV.cool=Date.now();addCoins(5+skillLv('charm'))}questProg('ix')};
  if(k==='cuddle'){let bed=null,bd=1e9;W.itemObjs.forEach(o=>{const it=o.userData.item;if(!['bed'].includes(o.userData.cat.b)||(it.fl||0)!==me.fl)return;const d=Math.hypot(it.x-me.x,it.z-me.z);if(d<bd){bd=d;bed=o}});
    if(!bed){toast('Cần một chiếc giường đôi ở tầng này');return}if(me.sitOn!==bed.userData.item.id){me.fl=bed.userData.item.fl||0;sitOnItem(bed,'sleep')}send({bed:bed.userData.item.id});return}
  if(k==='slow'){me.ry=Math.atan2(p.x-me.x,p.z-me.z);me.act='slow';send({});slowMusic();return}
  const dx=me.x-p.x,dz=me.z-p.z,d=Math.hypot(dx,dz)||1;me.link=k;if(me.fl!==p.fl||d>20){me.fl=p.fl;me.x=p.x+dx/d*.9;me.z=p.z+dz/d*.9;send({})}else walkTo(p.x+dx/d*.8,p.z+dz/d*.8,()=>send({}))};
const _gotIx5=gotIx3D;gotIx3D=function(ix){if(!LINKK[ix.k])return _gotIx5(ix);const me=LV.me,p=LV.pt,x=IX3.find(i=>i.k===ix.k);const msg=`${S.state.emoji[partner()]} ${charLabel(partner())} ${LINKK[ix.k]} bạn ${x.e}`;notify('Nhà Của Đôi Ta',msg);sfx('love');haptic([30,50,30]);
  const inH=W.ready&&S.tab==='house'&&me;toast(msg+(inH?(ix.k==='cuddle'||ix.k==='slow'?'':' · chạm joystick để buông'):''));if(!inH)return;ixFx3D(ix.k);
  if(ix.k==='cuddle'){const o=W.itemObjs.get(ix.bed);if(o){me.fl=o.userData.item.fl||0;sitOnItem(o,'sleep');emote3D(null,'💞');W.link={k:'cuddle'}}return}
  if(ix.k==='slow'){me.fl=p.fl;me.x=p.x+Math.sin(p.ry||0)*.6;me.z=p.z+Math.cos(p.ry||0)*.6;me.ry=Math.atan2(p.x-me.x,p.z-me.z);me.act='slow';W.link={k:'slow'};livePublish3D(true);slowMusic();return}
  if(ix.k==='hand'){me.fl=p.fl;W.link={k:'hand'};return}
  me.fl=p.fl;me.act='sit';me.sitOn=null;me.link='carried';W.link={k:ix.k};livePublish3D(true)};
function endLink(msg){if(!W.link)return;const k=W.link.k;W.link=null;const me=LV.me;me.link='';if((k==='piggy'||k==='carry')&&me.act==='sit'){me.act='';me.seatY=null;me.x+=.7;me.y=groundY(me.x,me.z,me.fl)}W.target=null;livePublish3D(true);if(msg)toast(msg)}
function stepLink(dt){const me=LV.me,p=LV.pt;
  if(me.link&&me.link!=='carried'&&(me.link==='piggy'||me.link==='carry')){const near=p&&p.act==='sit'&&Math.hypot(p.x-me.x,p.z-me.z)<1.2;if(near)animChar(W.meObj,me.moving?'carryw':'carry',W.t);else if(W.t-(W.lkT||0)>8&&!near){me.link=''}if(near)W.lkT=W.t}
  if(me.link==='hand'&&p&&Math.hypot(p.x-me.x,p.z-me.z)<1.3&&me.moving&&W.t-(W.hdT||0)>7){W.hdT=W.t;bubble3D(me,'💞',1500);onceDay('hand',()=>{addCoins(10);toast('Nắm tay đi dạo cùng nhau 🤝 +10🪙')})}
  const L=W.link;if(!L)return;if(!LV.ptPrev||!ptOn(LV.ptPrev)){endLink('Người ấy đã rời nhà');return}
  const joy=W.joy.active&&Math.hypot(W.joy.x,W.joy.y)>.3;
  if(L.k==='hand'){if(joy){endLink('🤝 Đã buông tay');return}const sx=Math.cos(p.ry||0)*.65,sz=-Math.sin(p.ry||0)*.65,tx=p.x+sx,tz=p.z+sz;if(me.fl!==p.fl){me.fl=p.fl;me.x=tx;me.z=tz}
    if(Math.hypot(tx-me.x,tz-me.z)>.25)W.target={x:tx,z:tz};else{W.target=null;me.ry=p.ry||0}return}
  if(L.k==='piggy'||L.k==='carry'){if(me.act!=='sit'){endLink();return}const off=L.k==='piggy'?-.32:.3;me.fl=p.fl;me.x=p.x+Math.sin(p.ry||0)*off;me.z=p.z+Math.cos(p.ry||0)*off;me.ry=(p.ry||0)+(L.k==='carry'?Math.PI/2:0);me.seatY=p.y+(L.k==='piggy'?.62:.42);
    if(W.t-(W.lpT||0)>(P2P.state==='open'?.2:1)){W.lpT=W.t;livePublish3D(true,true)}return}
  if(L.k==='slow'&&me.act!=='slow')endLink();if(L.k==='cuddle'&&me.act!=='sleep')endLink()}
/* nhạc khiêu vũ chậm */
function slowMusic(){if(SND.slow)return;const mel=[392,440,494,523,494,440,392,330,349,392,440,392,330,294,330,349],bass=[131,165,196,131,175,220,147,196];let i=0;W.party=performance.now()+40000;
  SND.slow=setInterval(()=>{const on=LV.me&&LV.me.act==='slow';if(!on||i>96){clearInterval(SND.slow);SND.slow=null;W.party=0;W.hemi&&W.hemi.color.set('#ffffff');return}if(sndOn()){tone(mel[i%16],.9,'sine',.035);if(i%3===0)tone(bass[(i/3|0)%8],1.6,'triangle',.025)}if(W.hemi)W.hemi.color.set('#ffd6e0');i++},520)}
/* cõng/bế: dáng người cõng vừa đi */
(function(){const _a=animChar;animChar=function(ch,anim,t,sp){if(anim==='carryw'){_a(ch,'walk',t,sp);const r=ch.userData.rig;if(r){r.arms[0].rotation.x=r.arms[1].rotation.x=-1.4;r.arms[0].rotation.z=-.25;r.arms[1].rotation.z=.25}return}_a(ch,anim,t,sp)}})();
/* tương thích: liveData gửi thêm trạng thái gắn kết */
const _ld5=liveData;liveData=function(){const d=_ld5();d.lk=LV.me&&LV.me.link||'';return d};

/* ---------- đồ vật sống động ---------- */
const _bf=BUILD.fridge,_bw=BUILD.wardrobe,_bd=BUILD.desk,_bfp=BUILD.fireplace;
BUILD.fridge=(c)=>{const g=new THREE.Group();mesh(rbox(.75,1.8,.6,.08),c,0,.9,-.05,g);const mk=(y,h)=>{const p=new THREE.Group();p.position.set(-.375,y,.26);mesh(rbox(.75,h,.08,.04),c,.375,0,0,p);mesh(rbox(.04,Math.min(.3,h*.5),.04,.02),METAL,.68,0,.06,p);g.add(p);return p};
  g.userData.doors=[{g:mk(1.5,.58),max:-1.9},{g:mk(.6,1.16),max:-1.9}];const inn=mesh(rbox(.6,1.6,.02,.01),'#e3f2fd',0,.9,.24,g);inn.userData.glow=false;return g};
BUILD.wardrobe=(c,c2)=>{const g=new THREE.Group();mesh(rbox(1.1,1.9,.5,.05),c,0,.95,-.03,g);mesh(rbox(1,1.7,.02,.01),'#6d4c41',0,.95,.22,g);['#ff8fa8','#6bb6ff','#f4c95d','#80ed99'].forEach((cc,i)=>mesh(rbox(.18,.6,.12,.04),cc,-.33+i*.22,1.25,.1,g));
  const mk=(s)=>{const p=new THREE.Group();p.position.set(s*.55,.95,.25);mesh(rbox(.55,1.85,.05,.03),c,-s*.275,0,0,p);mesh(sph(.03),METAL,-s*.48,.05,.04,p);g.add(p);return p};g.userData.doors=[{g:mk(-1),max:-1.6},{g:mk(1),max:1.6}];return g};
BUILD.desk=(c,c2)=>{const g=_bd(c,c2);const dr=new THREE.Group();dr.position.set(.38,.58,.29);mesh(rbox(.36,.18,.04,.02),c,0,0,0,dr);mesh(rbox(.12,.03,.03,.01),METAL,0,0,.03,dr);mesh(rbox(.34,.14,.4,.02),c2||c,0,0,-.2,dr);g.add(dr);g.userData.drawers=[{g:dr,z0:.29,dz:.3}];return g};
BUILD.fireplace=(c)=>{const g=_bfp(c);const fl=new THREE.Group();fl.position.set(0,.18,.18);[['#ff7a00',.14,.4,0],['#ffb703',.1,.3,-.12],['#ffd166',.08,.25,.13],['#e63946',.1,.32,.06]].forEach(([cc,r,h,x])=>{const m=new THREE.Mesh(cone(r,h,8),new THREE.MeshBasicMaterial({color:cc,transparent:true,opacity:.9}));m.position.set(x,h/2,0);fl.add(m)});fl.visible=false;g.add(fl);g.userData.flames=fl;return g};
const LIVEB=['fridge','wardrobe','desk','vanity','shelf','sink','bathtub','counter','mailbox'];
const _acts5=itemActs;itemActs=function(o){const A=_acts5(o),u=o.userData,b=u.cat&&u.cat.b,it=u.item;
  ({washer:()=>A.unshift({n:'Giặt đồ / lấy đồ',e:'🧺',fn:washerAct}),cline:()=>A.unshift({n:'Phơi / thu đồ',e:'👕',fn:clineAct}),petbath:()=>A.unshift({n:'Tắm cho thú cưng',e:'🛁',fn:petBath}),
    toilet:()=>A.push({n:'Rửa tay sau khi dùng',e:'🫧',fn:()=>{addNeed({c:4});emoFx('🫧')}}),sink:()=>{},bed:()=>{},sbed:()=>{}}[b]||(()=>{}))();
  if(b==='tv')A.push({n:'Trình chiếu ảnh album',e:'🖼️',fn:()=>{if(!o.userData.on)toggleOn(o);o.userData.slide=true;toast('📺 TV đang chiếu ảnh kỷ niệm của hai bạn')}});
  return A.map(a=>({...a,fn:()=>{u.openT=performance.now();if(b==='sink'||b==='bathtub'){u.flowT=performance.now();addNeed({c:b==='bathtub'?20:4})}if(b==='fridge')addNeed({f:6});if(b==='tv'||b==='screen')addNeed({j:3});a.fn()}}))};
function photoTexById(id){const ph=(S.photos||[]).find(x=>x.id===id);if(!ph)return null;let t=PHOTO_TEX.get(id);if(!t){const im=new Image();t=new THREE.Texture(im);t.encoding=THREE.sRGBEncoding;im.onload=()=>{t.needsUpdate=true};im.src=ph.img;PHOTO_TEX.set(id,t)}return t}
function stepLive(dt){if(!W.ready)return;const now=performance.now(),t=W.t;
  if(W.door){W.doorA=W.doorA??0;const want=W.doorOpen?1.5:0;W.doorA+=(want-W.doorA)*Math.min(1,dt*5);W.door.rotation.y=W.doorA}
  if(W.poolWater){W.poolWater.material.color.setHSL(.55,.75,.6+Math.sin(t*1.7)*.035);W.poolWater.position.y=-.15+Math.sin(t*2)*.008}
  if(!W.townFount){W.townFount=W.scene.children.find(o=>o.isGroup&&Math.abs(o.position.z-36)<.01&&Math.abs(o.position.x)<.01)||0}
  [W.townFount,...[...W.itemObjs.values()].filter(o=>o.userData.cat&&o.userData.cat.b==='fountain')].forEach(f=>{if(!f||!f.visible)return;if(!f.userData.jets){const j=new THREE.Group();for(let i=0;i<10;i++){const d=new THREE.Mesh(sph(.06,6,5),new THREE.MeshBasicMaterial({color:'#bfe9ff',transparent:true,opacity:.85}));d.userData.p=i/10;j.add(d)}f.add(j);f.userData.jets=j}
    f.userData.jets.children.forEach((d,i)=>{const k=(t*.6+d.userData.p)%1,a=i*.63;d.position.set(Math.cos(a)*k*.75,1.35+k*.9-k*k*1.6,Math.sin(a)*k*.75)})});
  W.itemObjs.forEach(o=>{const u=o.userData,b=u.cat&&u.cat.b;if(!b||!o.visible)return;
    if(u.doors||u.drawers){const want=now-(u.openT||-1e9)<3500?1:0;u.dk=(u.dk||0)+(want-(u.dk||0))*Math.min(1,dt*5);(u.doors||[]).forEach(d=>d.g.rotation.y=d.max*u.dk);(u.drawers||[]).forEach(d=>d.g.position.z=d.z0+d.dz*u.dk)}
    if(b==='fireplace'&&u.flames){u.flames.visible=!!u.on;if(u.on)u.flames.children.forEach((f,i)=>{f.scale.set(1,.75+Math.abs(Math.sin(t*8+i*1.7))*.5,1);f.material.opacity=.7+Math.sin(t*11+i)*.2})}
    if(b==='sink'||b==='bathtub'){const on=now-(u.flowT||-1e9)<(b==='bathtub'?6000:3000);if(on&&!u.stream){const s=new THREE.Mesh(cyl(.025,.035,b==='bathtub'?.45:.22,8),new THREE.MeshBasicMaterial({color:'#bfe9ff',transparent:true,opacity:.7}));s.position.set(b==='bathtub'?-.72:0,b==='bathtub'?.55:1.0,b==='bathtub'?0:-.12);o.add(s);u.stream=s}
      if(u.stream){u.stream.visible=on;if(on)u.stream.scale.x=u.stream.scale.z=.85+Math.sin(t*30)*.15}}
    if(b==='washer'){const L=laundry();if(L.st==='wash'&&Date.now()-L.t<60000)u.drum.parent.rotation.z=t*9;}
    if(b==='cline'){const L=laundry(),show=L.st==='hang';u.clothes.visible=show;if(show)u.clothes.children.forEach((c,i)=>c.rotation.x=Math.sin(t*2+i)*.12)}
    if(b==='tv'&&u.on&&(S.photos||[]).length&&(u.slide||ls.get('tvAlbum',true))){const i=Math.floor(t/5)%S.photos.length;if(u.slideI!==i){u.slideI=i;const tx=photoTexById(S.photos[i].id);o.traverse(m=>{if(m.userData.screen&&tx)m.material=new THREE.MeshBasicMaterial({map:tx})})}}
    if(b==='tv'&&!u.on)u.slideI=-1;})}

/* ---------- HUD chỉ số ---------- */
(function(){const _v=viewHouse;viewHouse=function(m){_v(m);if(W.wrap&&!W.wrap.querySelector('#needsHud')){const h=document.createElement('button');h.className='needs-hud';h.id='needsHud';h.setAttribute('aria-label','Chỉ số nhân vật');h.onclick=e=>{e.stopPropagation();openStats()};W.wrap.appendChild(h)}updNeedsHud()}})();
const _hud5=hud;hud=function(k,e){if(k==='stats')return openStats();_hud5(k,e);if(k==='more'){const g=document.querySelector('.sheet .ixg');if(g){const bt=document.createElement('button');bt.className='btn ghost';bt.innerHTML='<b style="font-size:26px">📊</b>Chỉ số & kỹ năng';bt.onclick=()=>{closeSheet();setTimeout(openStats,60)};g.appendChild(bt)}}};
addEventListener('load',()=>{const lv=S.state&&skillLv('fit');if(lv)W.spMul=1+lv*.03});
