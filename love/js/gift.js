/* ================= 🎁 QUÀ TRAO TAY (4.2) =================
   Mua ở tiệm hoa / tiệm kem / quán cà phê / bảng 🎁 → người ấy NHẬN được thật: hộp quà hiện lên, chọn ăn, uống, ngửi, ôm,
   cầm trên tay (hai người đều thấy trong 3D) hoặc cất vào 🎁 Túi quà. Người tặng được báo khi quà đã được nhận.
   Đứng cạnh người ấy khi đang cầm quà → nút “Trao tận tay”. Trứng rồng 🥚 → nở thành rồng bay của người nhận. */
const HGI=[
 ['rose','🌹','Hoa hồng',30,'flower'],['tulip','🌷','Tulip',30,'flower'],['sunf','🌻','Hướng dương',30,'flower'],['bouq','💐','Bó hoa lớn',80,'flower'],['sakura','🌸','Cành hoa anh đào',45,'flower'],
 ['ice1','🍦','Kem ốc quế',20,'ice'],['ice2','🍨','Kem ly',20,'ice'],['ice3','🍧','Kem tuyết',20,'ice'],['cupc','🧁','Bánh kem nhỏ',20,'ice'],
 ['choc','🍫','Socola',25,'sweet'],['cake','🎂','Bánh sinh nhật',60,'sweet'],['cookie','🍪','Bánh quy',15,'sweet'],['candy','🍬','Kẹo ngọt',10,'sweet'],['donut','🍩','Bánh donut',18,'sweet'],
 ['milkt','🧋','Trà sữa',25,'drink'],['coffee','☕','Cà phê sữa',20,'drink'],['juice','🥤','Sinh tố',20,'drink'],['matcha','🍵','Trà xanh',18,'drink'],
 ['teddy','🧸','Gấu bông',90,'toy'],['balloon','🎈','Bóng bay',15,'toy'],['letter','💌','Thư tình',5,'toy'],['star','⭐','Ngôi sao may mắn',40,'toy'],['crown','👑','Vương miện',300,'toy'],['ring','💍','Nhẫn kim cương',500,'toy'],
 ['degg','🥚','Trứng rồng',1200,'pet']];
const HG_BY=Object.fromEntries(HGI.map(([k,e,n,p,g])=>[k,{k,e,n,p,g}]));
const HGG={flower:'💐 Hoa',ice:'🍦 Kem',sweet:'🍫 Đồ ngọt',drink:'🧋 Đồ uống',toy:'🧸 Quà tặng',pet:'🐉 Thú cưng'};
const HG={tab:'shop',grp:'',sel:'',showing:'',me:{},pt:{}};
function hgAll(){return Object.entries((S.state&&S.state.hg)||{}).filter(([,g])=>g&&g.k&&HG_BY[g.k]).map(([id,g])=>({id,...g}))}
function hgSet(id,p){setState({hg:{[id]:p}},{silent:true})}
function hgMine(){return hgAll().filter(g=>g.to===S.me&&(g.st==='bag'||g.st==='held')).sort((a,b)=>b.t-a.t)}
function hgHeld(){const id=ls.get('hgHold','');if(!id)return null;const g=hgAll().find(x=>x.id===id&&x.to===S.me&&x.st==='held');return g||null}
function hgNearPt(r){const me=LV.me,pt=LV.pt;return !!(me&&pt&&LV.ptPrev&&ptOn(LV.ptPrev)&&(pt.fl||0)===(me.fl||0)&&Math.hypot(pt.x-me.x,pt.z-me.z)<(r||5))}
function hgFly(e){if(!W.ready||!LV.me||!LV.pt)return;const a=LV.me,b=LV.pt,s=emojiSprite(e,.5);W.scene.add(s);const t0=performance.now();
  const f=()=>{const t=Math.min(1,(performance.now()-t0)/900);s.position.set(a.x+(b.x-a.x)*t,(a.y||0)+1.3+Math.sin(t*Math.PI)*1.1,a.z+(b.z-a.z)*t);if(t<1)requestAnimationFrame(f);else{W.scene.remove(s);s.material.dispose();try{puff(b.x,(b.y||0)+1.5,b.z,'💗',5,.3)}catch(x){}}};f()}
/* tặng: mua mới (trừ xu) hoặc trao lại món trong túi */
function giftSend(k,msg,o={}){const D=HG_BY[k];if(!D)return false;const pt=partner();if(o.from){hgSet(o.from,{st:'gave'});if(ls.get('hgHold','')===o.from)ls.set('hgHold','')}else if(!o.free&&!spend(D.p))return false;
  const id=uid();hgSet(id,{k,from:S.me,to:pt,t:Date.now(),st:'new',msg:(msg||'').slice(0,80)});
  const near=hgNearPt(6);if(near)hgFly(D.e);if(!o.quiet&&LV.me&&W.ready){try{sendSay3D(`🎁 Tặng ${charLabel(pt)} ${D.n.toLowerCase()} ${D.e}`)}catch(e){}}
  if(!(LV.ptPrev&&ptOn(LV.ptPrev)))sendNote(`${D.e} Mình tặng bạn ${D.n.toLowerCase()}${msg?` — “${msg.slice(0,80)}”`:''}! Mở app để nhận quà nhé 🎁`);
  sfx('love');haptic([10,30,10]);if(!o.quiet)toast(`🎁 Đã gửi ${D.e} ${D.n} tới ${nm(pt)}${near?'':' — người ấy sẽ nhận khi mở app'}`);
  if(D.g==='flower')onceDay('flower',()=>{addCoins(10);toast('Lãng mạn quá! +10🪙')});try{questProg('together')}catch(e){}hgPrune();return true}
function hgBuySelf(k){const D=HG_BY[k];if(!D||!spend(D.p))return;const id=uid();hgSet(id,{k,from:S.me,to:S.me,t:Date.now(),st:'bag'});sfx('coin');toast(`${D.e} Đã cất ${D.n.toLowerCase()} vào 🎁 Túi quà`);return id}
function hgPrune(){const L=hgAll();if(L.length<=140)return;const old=L.filter(g=>g.st==='used'||g.st==='gave').sort((a,b)=>a.t-b.t).slice(0,L.length-120);if(!old.length)return;const p={};old.forEach(g=>p[g.id]=null);setState({hg:p},{silent:true})}
/* dùng quà */
function hgActs(g){const D=HG_BY[g.k];return D.g==='ice'||D.g==='sweet'?[['eat','😋 Ăn ngay']]:D.g==='drink'?[['drink','🥤 Uống ngay']]:D.g==='flower'?[['smell','👃 Ngửi hoa']]:D.g==='pet'?[['hatch','🐣 Ấp nở rồng']]:[['hug',D.k==='letter'?'💌 Đọc thư':D.k==='ring'?'💍 Đeo nhẫn':'🤗 Ôm thật chặt']]}
function hgUse(id,how){const g=hgAll().find(x=>x.id===id);if(!g)return;const D=HG_BY[g.k],me=LV.me,in3=me&&W.ready;
  if(how==='hold'){const prev=ls.get('hgHold','');if(prev&&prev!==id)hgSet(prev,{st:'bag'});ls.set('hgHold',id);hgSet(id,{st:'held'});toast(`🤲 Đang cầm ${D.e} ${D.n.toLowerCase()} — ${nm(partner())} cũng thấy`);if(in3)try{livePublish3D(true)}catch(e){}hgHud();return}
  if(how==='put'){if(ls.get('hgHold','')===id)ls.set('hgHold','');hgSet(id,{st:'bag'});if(in3)try{livePublish3D(true)}catch(e){}hgHud();return}
  if(how==='eat'||how==='drink'){try{addNeed(how==='eat'?{f:14,j:6}:{f:5,e:8,j:4})}catch(e){}if(in3){me.emoAnim='eat';me.emoUntil=W.t+3;bubble3D(me,`${D.e} ${how==='eat'?'Ngon quá!':'Mát lạnh!'}`,2500);try{livePublish3D(true)}catch(e){}}
    if(ls.get('hgHold','')===id)ls.set('hgHold','');hgSet(id,{st:'used',u:how});sfx('coin');toast(`${D.e} ${how==='eat'?'Ăn':'Uống'} xong rồi — no bụng & vui hơn`);hgHud();return}
  if(how==='hatch'){if(ls.get('hgHold','')===id)ls.set('hgHold','');hgSet(id,{st:'used',u:'hatch'});dgHatch(g.from);return}
  try{addNeed({j:8})}catch(e){}if(in3)try{emote3D(how==='hug'?'hug':'happy',D.e)}catch(e){}sfx('love');toast(how==='smell'?`${D.e} Thơm quá…`:`${D.e} Thích quá đi!`)}
function hgThank(g){const D=HG_BY[g.k];hgSet(g.id,{ty:1});const t=`💗 Cảm ơn ${nm(g.from)} vì ${D.n.toLowerCase()} ${D.e} nha!`;if(LV.me&&W.ready)try{sendSay3D(t)}catch(e){}if(!(LV.ptPrev&&ptOn(LV.ptPrev)))sendNote(t);toast('Đã gửi lời cảm ơn 💗')}
/* hộp quà bật lên khi nhận */
function hgPopup(g){const D=HG_BY[g.k];HG.showing=g.id;hgSet(g.id,{st:'bag',rt:Date.now()});sfx('fanfare');haptic([20,40,20]);
  openSheet(`🎁 Quà từ ${esc(nm(g.from))}`,`<div class="hg-box"><div class="hg-e">${D.e}</div><b>${esc(D.n)}</b><div class="mu sm">${esc(HGG[D.g]||'')} · ${new Date(g.t).toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'})}</div>${g.msg?`<p class="hg-msg">“${esc(g.msg)}”</p>`:''}</div>
    <div class="hg-acts">${hgActs(g).map(([a,l])=>`<button class="btn" data-hu="${a}">${l}</button>`).join('')}${D.g!=='pet'?`<button class="btn ghost" data-hu="hold">🤲 Cầm trên tay</button>`:''}<button class="btn ghost" data-hu="bag">🎒 Cất vào túi quà</button></div>
    <button class="btn ghost sm" id="hgTy">💗 Gửi lời cảm ơn</button>`,b=>{b.querySelectorAll('[data-hu]').forEach(x=>x.onclick=()=>{closeSheet();if(x.dataset.hu!=='bag')setTimeout(()=>hgUse(g.id,x.dataset.hu),80);else toast(`${D.e} Đã cất vào 🎁 Túi quà`)});$('#hgTy').onclick=e=>{hgThank(g);e.currentTarget.disabled=true}})}
setInterval(()=>{if(!S.state||!S.me||document.hidden)return;const L=hgAll();
  if(!document.getElementById('scrim')){const g=L.filter(x=>x.to===S.me&&x.from!==S.me&&x.st==='new').sort((a,b)=>a.t-b.t)[0];if(g&&g.id!==HG.showing)hgPopup(g)}
  let N=ls.get('hgN',null);const done=L.filter(x=>x.from===S.me&&x.to!==S.me&&x.st!=='new');if(N===null){ls.set('hgN',done.map(x=>x.id));return}
  const fresh=done.filter(x=>!N.includes(x.id));if(fresh.length){fresh.slice(0,2).forEach(x=>{const D=HG_BY[x.k];toast(x.u==='eat'?`😋 ${nm(x.to)} đã ăn ${D.n.toLowerCase()} ${D.e} bạn tặng`:x.u==='drink'?`🥤 ${nm(x.to)} đã uống ${D.n.toLowerCase()} ${D.e}`:x.u==='hatch'?`🐉 Trứng rồng đã nở thành rồng của ${nm(x.to)}!`:`💗 ${nm(x.to)} đã nhận ${D.e} ${D.n.toLowerCase()}`)});
    ls.set('hgN',[...N,...fresh.map(x=>x.id)].slice(-200))}
  const ty=L.filter(x=>x.from===S.me&&x.ty&&!ls.get('hgT'+x.id,false));ty.slice(0,1).forEach(x=>{ls.set('hgT'+x.id,true);if(Date.now()-x.t<864e5)toast(`💗 ${nm(x.to)} cảm ơn bạn vì ${HG_BY[x.k].e}`)})},2000);
/* bảng 🎁 quà */
function openGifts(tab,grp){if(tab)HG.tab=tab;HG.grp=grp||'';HG.sel='';openSheet('🎁 Quà trao tay','<div id="hgBody" class="hg"></div>',()=>hgRender())}
function hgRender(){const b=$('#hgBody');if(!b)return;const pt=partner(),T=HG.tab,mine=hgMine(),sent=hgAll().filter(g=>g.from===S.me&&g.to!==S.me).sort((a,b)=>b.t-a.t).slice(0,20);
  let h=`<div class="g-chips">${[['shop','🛍️ Tặng quà'],['bag',`🎒 Túi quà (${mine.length})`],['sent','📤 Đã tặng']].map(([k,l])=>`<button class="chip ${T===k?'on':''}" data-ht="${k}">${l}</button>`).join('')}</div>`;
  if(T==='shop'){const L=HGI.filter(x=>!HG.grp||HG.grp.split(',').includes(x[4]));const grps=[...new Set(L.map(x=>x[4]))];
    h+=grps.map(gp=>`<div class="mu sm" style="margin-top:4px">${HGG[gp]}</div><div class="hg-grid">${L.filter(x=>x[4]===gp).map(([k,e,n,p])=>`<button class="hg-it ${HG.sel===k?'on':''}" data-hs="${k}"><b>${e}</b><span>${esc(n)}</span><i>${p}🪙</i></button>`).join('')}</div>`).join('');
    const D=HG_BY[HG.sel];h+=D?`<div class="card flat hg-sel"><div class="row" style="gap:10px"><b style="font-size:34px">${D.e}</b><div class="sp"><b>${esc(D.n)}</b><div class="mu sm">${D.p}🪙 · Bạn có ${S.state.coins||0}🪙</div></div></div>
      <input id="hgMsg" maxlength="80" placeholder="Lời nhắn kèm quà (không bắt buộc)"><div class="row" style="gap:8px"><button class="btn" id="hgGo" style="flex:2">🎁 Tặng ${esc(nm(pt))}</button>${D.g!=='pet'?`<button class="btn ghost" id="hgSelf" style="flex:1">🙋 Mua cho mình</button>`:''}</div></div>`:`<p class="mu sm" style="margin:0">Chọn một món — ${esc(nm(pt))} sẽ nhận được hộp quà, ăn/uống/cầm trên tay hoặc cất vào túi.</p>`}
  else if(T==='bag'){h+=mine.length?`<div class="hg-list">${mine.map(g=>{const D=HG_BY[g.k];return `<div class="hg-row"><b class="hg-re">${D.e}</b><div class="sp"><b>${esc(D.n)}</b><div class="mu sm">${g.from===S.me?'Tự mua':'Từ '+esc(nm(g.from))}${g.st==='held'?' · 🤲 đang cầm':''}</div></div>
      <div class="hg-ra">${hgActs(g).map(([a,l])=>`<button class="btn sm" data-hu="${a}" data-id="${g.id}">${l.split(' ')[0]}</button>`).join('')}${D.g!=='pet'?(g.st==='held'?`<button class="btn ghost sm" data-hu="put" data-id="${g.id}">✋</button>`:`<button class="btn ghost sm" data-hu="hold" data-id="${g.id}" title="Cầm trên tay">🤲</button>`):''}<button class="btn ghost sm" data-hg="${g.id}" title="Tặng lại ${esc(nm(pt))}">🎁</button></div></div>`}).join('')}</div>`:`<div class="hg-empty">🎒<p class="mu">Túi quà trống — quà ${esc(nm(pt))} tặng sẽ nằm ở đây.</p></div>`}
  else{h+=sent.length?`<div class="hg-list">${sent.map(g=>{const D=HG_BY[g.k];return `<div class="hg-row"><b class="hg-re">${D.e}</b><div class="sp"><b>${esc(D.n)}</b><div class="mu sm">${new Date(g.t).toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit'})}${g.msg?' · “'+esc(g.msg)+'”':''}</div></div><span class="hg-st">${{new:'⏳ Chưa mở',bag:'📦 Đã nhận',held:'🤲 Đang cầm',used:g.u==='hatch'?'🐉 Đã nở':'😋 Đã dùng',gave:'🎁 Tặng lại'}[g.st]||''}${g.ty?' 💗':''}</span></div>`}).join('')}</div>`:`<div class="hg-empty">📤<p class="mu">Chưa tặng gì — chọn tab 🛍️ Tặng quà nhé.</p></div>`}
  b.innerHTML=h;b.querySelectorAll('[data-ht]').forEach(x=>x.onclick=()=>{HG.tab=x.dataset.ht;HG.sel='';hgRender()});b.querySelectorAll('[data-hs]').forEach(x=>x.onclick=()=>{HG.sel=x.dataset.hs;hgRender();const m=$('#hgMsg');if(m)m.scrollIntoView({block:'nearest',behavior:'smooth'})});
  const go=$('#hgGo');if(go)go.onclick=()=>{if(giftSend(HG.sel,$('#hgMsg').value.trim())){HG.sel='';HG.tab='sent';hgRender()}};const sf=$('#hgSelf');if(sf)sf.onclick=()=>{if(hgBuySelf(HG.sel)){HG.sel='';HG.tab='bag';hgRender()}};
  b.querySelectorAll('[data-hu]').forEach(x=>x.onclick=()=>{const a=x.dataset.hu,id=x.dataset.id;if(a==='hold'||a==='put'){hgUse(id,a);hgRender();return}closeSheet();setTimeout(()=>hgUse(id,a),80)});
  b.querySelectorAll('[data-hg]').forEach(x=>x.onclick=()=>{const g=hgAll().find(y=>y.id===x.dataset.hg);if(g&&giftSend(g.k,'',{from:g.id})){HG.tab='sent';hgRender()}})}
/* cầm quà trên tay: cả hai đều thấy */
function hgAttach(o,e,st){const rig=typeof rigOf==='function'?rigOf(o):null,arm=rig&&rig.arms&&rig.arms[0],key=(e||'')+(arm?arm.uuid:'');if(st.key===key&&(!e||(st.spr&&st.spr.parent)))return;
  if(st.spr&&st.spr.parent)st.spr.parent.remove(st.spr);st.spr=null;st.key=key;if(!arm||!e)return;const s=emojiSprite(e,.42);s.position.set(0,-.42,.14);arm.add(s);st.spr=s}
function hgHud(){const w=W.wrap;if(!w)return;let el=w.querySelector('#hgHold');const g=hgHeld();if(!g){if(el)el.remove();return}const D=HG_BY[g.k];
  if(!el){el=document.createElement('div');el.id='hgHold';el.className='hg-hold';w.appendChild(el)}const k=g.id;if(el.dataset.k===k)return;el.dataset.k=k;
  el.innerHTML=`<button class="hg-hu" aria-label="Dùng">${D.e}</button><span>Đang cầm</span><button class="hg-hx" aria-label="Cất vào túi">✕</button>`;
  el.querySelector('.hg-hu').onclick=()=>{const a=hgActs(g)[0];if(a)hgUse(g.id,a[0])};el.querySelector('.hg-hx').onclick=()=>hgUse(g.id,'put')}
(function(){const _ld=liveData;liveData=function(){const d=_ld();try{const g=hgHeld();if(g)d.hd=HG_BY[g.k].e}catch(e){}return d}})();
(function(){const _ar=applyRemote3D;applyRemote3D=function(d,f){_ar(d,f);try{if(d&&d.w===partner()&&LV.pt&&LV.ptPrev===d)LV.pt.hd=d.hd||''}catch(e){}}})();
W.ticks=W.ticks||[];let hgT=0;W.ticks.push(dt=>{hgT+=dt;if(hgT<.25)return;hgT=0;if(!S.state)return;const g=hgHeld();hgAttach(W.meObj,g?HG_BY[g.k].e:'',HG.me);if(W.ptObj&&LV.pt)hgAttach(W.ptObj,LV.ptPrev?LV.pt.hd||'':'',HG.pt);hgHud()});
/* trao tận tay khi đứng cạnh người ấy */
W.extraInter=W.extraInter||[];W.extraInter.push(()=>{const g=hgHeld();if(!g||!hgNearPt(2.6))return[];const pt=LV.pt,D=HG_BY[g.k];return [{id:'hg_give',x:pt.x,z:pt.z,fl:pt.fl||0,r:2.6,label:()=>`Trao ${D.e} cho ${charLabel(partner())}`,icon:'🎁',act:()=>giftSend(g.k,'',{from:g.id})}]});
/* tiệm hoa, tiệm kem, quán cà phê: quà tới tay người ấy thật */
function buyFlower(){openGifts('shop','flower')}
function buyIce(){openGifts('shop','ice,sweet')}
(function(){if(typeof openDateRoom!=='function')return;const M={'☕ Cà phê sữa':'coffee','🧋 Trà sữa':'milkt','🍵 Trà xanh':'matcha','🥤 Sinh tố':'juice','🍰 Bánh ngọt':'cupc','🍦 Kem':'ice1'};const _o=openDateRoom;
  openDateRoom=function(kind){_o(kind);if(kind!=='cafe')return;document.querySelectorAll('.sheet [data-dr]').forEach(x=>x.addEventListener('click',()=>{const k=M[x.dataset.dr];if(k)giftSend(k,'Mời bạn nè ☕',{free:1,quiet:1})}))}})();
(function(){const _h=hud;hud=function(k,e){_h(k,e);if(k!=='more')return;const g=document.querySelector('.sheet .ixg');if(!g)return;const n=hgMine().length;
  const bt=document.createElement('button');bt.className='btn ghost';bt.innerHTML=`<b style="font-size:26px">🎁</b>Quà trao tay${n?` (${n})`:''}`;bt.onclick=()=>{closeSheet();setTimeout(()=>openGifts(n?'bag':'shop'),60)};g.appendChild(bt)}})();
