/* ================= 4.0: ⚔️ Vũ khí — mua bán, nâng cấp chỉ số, chiến đấu =================
   - Lò rèn ở thị trấn (hoặc ⋯ → Vũ khí): mua bằng xu/💎, bán lại, tặng người ấy, trang bị.
   - Nâng cấp từng chỉ số (Sát thương, Tốc đánh, Tầm đánh, Chí mạng) tới cấp 10 bằng xu + 🔩 quặng + ✨ tinh thể (rơi từ quái).
   - Chỉ số nhân vật: ❤️ Máu tối đa, 🛡️ Giáp; cấp chiến binh tăng theo số quái hạ.
   - Nút ⚔️ Đánh tự nhắm quái gần nhất; cận chiến / bắn xa / lan toả; hiệu ứng choáng, bật lùi, làm chậm, đốt, hồi máu. */
const RAR={c:['Thường','#8d99ae'],r:['Hiếm','#3a86ff'],e:['Sử thi','#9d4edd'],l:['Huyền thoại','#f0a202'],d:['Nhà phát triển','#e63946']};
const ARMS=[
 {id:'stick',e:'🪵',n:'Cành cây',r:'c',t:'m',d:6,s:1.5,g:1.6,c:3,p:0,ds:'Vũ khí khởi đầu, ai cũng có'},
 {id:'wsword',e:'🗡️',n:'Kiếm gỗ',r:'c',t:'m',d:10,s:1.4,g:1.8,c:5,p:300,ds:'Nhẹ, dễ dùng'},
 {id:'pan',e:'🍳',n:'Chảo thần thánh',r:'c',t:'m',d:13,s:1.1,g:1.6,c:8,p:450,fx:'stun',ds:'Đánh trúng làm quái choáng 1 giây'},
 {id:'bat',e:'🏏',n:'Gậy bóng chày',r:'c',t:'m',d:15,s:1.2,g:1.9,c:6,p:650,fx:'knock',ds:'Đánh bật lùi quái'},
 {id:'water',e:'🔫',n:'Súng nước',r:'c',t:'r',d:6,s:3,g:7,c:4,p:800,fx:'slow',pj:'💧',ds:'Bắn liên thanh, làm chậm quái'},
 {id:'axe',e:'🪓',n:'Rìu tiều phu',r:'r',t:'m',d:24,s:.9,g:1.9,c:10,p:1300,ds:'Chém mạnh, chậm'},
 {id:'bow',e:'🏹',n:'Cung thợ săn',r:'r',t:'r',d:15,s:1.3,g:9,c:12,p:1600,pj:'➶',ds:'Bắn xa, chí mạng tốt'},
 {id:'hammer',e:'🔨',n:'Búa sấm',r:'r',t:'m',d:30,s:.7,g:2.3,c:8,p:2000,fx:'aoe',ds:'Đập lan toả trúng mọi quái quanh mình'},
 {id:'katana',e:'⚔️',n:'Song kiếm',r:'e',t:'m',d:26,s:1.9,g:2,c:15,p:12,cur:'gem',ds:'Chém cực nhanh'},
 {id:'trident',e:'🔱',n:'Đinh ba thuỷ thần',r:'e',t:'m',d:36,s:1,g:2.7,c:12,p:18,cur:'gem',fx:'aoe',ds:'Quét rộng, trúng nhiều quái'},
 {id:'wand',e:'🪄',n:'Đũa phép tinh tú',r:'e',t:'r',d:25,s:1.2,g:10,c:14,p:20,cur:'gem',fx:'burn',pj:'✨',ds:'Đốt cháy quái 3 giây'},
 {id:'cupid',e:'💘',n:'Cung tình yêu',r:'l',t:'r',d:40,s:1.4,g:12,c:20,p:40,cur:'gem',fx:'heal',pj:'💗',ds:'Mỗi phát trúng hồi máu cho mình'},
 {id:'star',e:'🌟',n:'Thánh kiếm sao băng',r:'l',t:'m',d:58,s:1.1,g:2.8,c:22,p:60,cur:'gem',fx:'aoe',ds:'Huyền thoại: chém lan toả, chí mạng cao'},
 {id:'devh',e:'🛠️',n:'Búa Nhà Sáng Lập',r:'d',t:'m',d:300,s:2,g:3.6,c:40,p:0,fx:'aoe',dev:1,ds:'Đặc quyền nhà phát triển'}];
const STATK=[['d','💥','Sát thương'],['s','⚡','Tốc đánh'],['g','📏','Tầm đánh'],['c','🎯','Chí mạng']],AMAX=10;
const FXN={stun:'💫 Choáng',knock:'↩️ Bật lùi',slow:'🐌 Làm chậm',aoe:'🌀 Lan toả',burn:'🔥 Thiêu đốt',heal:'💗 Hồi máu'};
function armDef(id){return ARMS.find(x=>x.id===id)||ARMS[0]}
function armsOf(w){const a=((S.state||{}).arms||{})[w]||{},own={stick:{}};Object.entries(a.own||{}).forEach(([k,v])=>{if(v)own[k]=v});
  return {own,eq:own[a.eq]?a.eq:'stick',ore:a.ore||0,cry:a.cry||0,xp:a.xp||0,kills:a.kills||0,boss:a.boss||0,hp:a.hp||0,df:a.df||0}}
function warLv(w){return Math.floor(Math.sqrt(armsOf(w||S.me).xp/25))+1}
function armStat(id,w){w=w||S.me;const A=armDef(id),u=armsOf(w).own[id]||{};return {d:A.d*(1+.15*(u.d||0))*(1+.02*(warLv(w)-1)),s:A.s*(1+.07*(u.s||0)),g:A.g*(1+.06*(u.g||0)),c:Math.min(75,A.c+2.5*(u.c||0)),u}}
function armPow(id,w){const s=armStat(id,w);return Math.round(s.d*s.s*(1+s.c/100)*(1+s.g/12)*2)}
function upCost(id,lv){const A=armDef(id),bp=A.cur==='gem'?A.p*120:Math.max(150,A.p);return {coin:Math.round((40+bp*.1)*Math.pow(1.45,lv)),ore:lv+1,cry:lv>=5?lv-4:0}}
function plUpCost(lv){return {coin:Math.round(250*Math.pow(1.5,lv)),ore:2+lv*2,cry:lv>=6?lv-5:0}}
function setArms(p,w){setState({arms:{[w||S.me]:p}},{silent:true})}
function plMax(){return 100+25*armsOf(S.me).hp}
function fmtN(n){return Math.round(n).toLocaleString('vi-VN')}
/* ---------- mua / bán / tặng / nâng cấp ---------- */
function buyArm(id){const A=armDef(id),a=armsOf(S.me);if(a.own[id])return toast('Bạn đã có vũ khí này');if(A.dev&&!(typeof isDev==='function'&&isDev()))return toast('Chỉ nhà phát triển mới có');
  if(A.cur==='gem'){if((S.state.gems||0)<A.p)return toast(`Chưa đủ 💎 (cần ${A.p})`);setState({gems:(S.state.gems||0)-A.p},{silent:true});renderTop()}else if(A.p&&!spend(A.p))return;
  setArms({own:{[id]:{d:0,s:0,g:0,c:0,sp:0}},eq:id});sfx('coin');haptic(15);toast(`⚔️ Đã mua ${A.e} ${A.n} — đã cầm trên tay`)}
function sellPrice(id){const A=armDef(id),u=armsOf(S.me).own[id]||{};return {coin:Math.round((A.cur==='gem'?0:A.p*.5)+(u.sp||0)*.4),gem:A.cur==='gem'?Math.round(A.p*.5):0}}
function sellArm(id){const a=armsOf(S.me);if(!a.own[id]||id==='stick')return;const A=armDef(id),p=sellPrice(id);
  setState({arms:{[S.me]:{own:{[id]:null},eq:a.eq===id?'stick':a.eq}},coins:(S.state.coins||0)+p.coin,gems:(S.state.gems||0)+p.gem},{silent:true});renderTop();sfx('coin');toast(`💰 Đã bán ${A.e} ${A.n}: +${fmtN(p.coin)}🪙${p.gem?` +${p.gem}💎`:''}`)}
function giftArm(id){const a=armsOf(S.me),u=a.own[id];if(!u||id==='stick')return;const pt=partner(),A=armDef(id),pu=armsOf(pt).own[id]||{},m={sp:(u.sp||0)+(pu.sp||0)};['d','s','g','c'].forEach(k=>m[k]=Math.max(u[k]||0,pu[k]||0));
  setState({arms:{[S.me]:{own:{[id]:null},eq:a.eq===id?'stick':a.eq},[pt]:{own:{[id]:m}}}},{silent:true});sendNote(`🎁 ${A.e} Mình tặng bạn vũ khí ${A.n}! Vào ⚔️ Lò rèn để trang bị nhé.`);sfx('love');toast(`🎁 Đã tặng ${nm(pt)} ${A.e} ${A.n}`)}
function upArm(id,k){const a=armsOf(S.me),u=a.own[id];if(!u)return;const lv=u[k]||0;if(lv>=AMAX)return toast('Chỉ số này đã tối đa');const c=upCost(id,lv);
  if(a.ore<c.ore)return toast(`Thiếu 🔩 quặng (cần ${c.ore}) — hạ quái hoặc mua ở tab Chỉ số`);if(a.cry<c.cry)return toast(`Thiếu ✨ tinh thể (cần ${c.cry}) — rơi từ quái tinh anh & boss`);if(!spend(c.coin))return;
  setArms({own:{[id]:{[k]:lv+1,sp:(u.sp||0)+c.coin}},ore:a.ore-c.ore,cry:a.cry-c.cry});sfx('fanfare');haptic(20);toast(`⬆️ ${armDef(id).e} ${STATK.find(x=>x[0]===k)[2]} lên cấp ${lv+1}!`)}
function upPl(k){const a=armsOf(S.me),lv=a[k]||0;if(lv>=AMAX)return toast('Đã tối đa');const c=plUpCost(lv);if(a.ore<c.ore)return toast(`Thiếu 🔩 quặng (cần ${c.ore})`);if(a.cry<c.cry)return toast(`Thiếu ✨ tinh thể (cần ${c.cry})`);if(!spend(c.coin))return;
  setArms({[k]:lv+1,ore:a.ore-c.ore,cry:a.cry-c.cry});if(k==='hp')CB.hp=plMax();sfx('fanfare');toast(k==='hp'?`❤️ Máu tối đa: ${100+25*(lv+1)}`:`🛡️ Giáp cấp ${lv+1}: giảm ${5*(lv+1)}% sát thương`)}
function buyOre(n){const p=n>=10?500:60*n;if(!spend(p))return;setArms({ore:armsOf(S.me).ore+n});sfx('coin');toast(`🔩 +${n} quặng`)}
function cryToGem(){const a=armsOf(S.me);if(a.cry<1)return toast('Chưa có ✨ tinh thể');setArms({cry:a.cry-1});setState({gems:(S.state.gems||0)+2},{silent:true});renderTop();toast('✨ → +2💎')}
/* ---------- giao diện Lò rèn ---------- */
const FG={tab:'shop',sell:null};
function statLine(id,w){const s=armStat(id,w),A=armDef(id);return `<span>💥 ${fmtN(s.d)}</span><span>⚡ ${s.s.toFixed(2)}/s</span><span>📏 ${s.g.toFixed(1)}m</span><span>🎯 ${s.c.toFixed(1)}%</span>${A.fx?`<span>${FXN[A.fx]}</span>`:''}`}
function openForge(tab){if(tab)FG.tab=tab;openSheet('⚒️ Lò rèn vũ khí','<div id="fgBody" class="fg"></div>',()=>fgRender())}
function fgRender(){const b=$('#fgBody');if(!b)return;const a=armsOf(S.me),dev=typeof isDev==='function'&&isDev();
  const head=`<div class="fg-res"><span>🪙 ${fmtN(S.state.coins||0)}</span><span>💎 ${S.state.gems||0}</span><span>🔩 ${a.ore}</span><span>✨ ${a.cry}</span><span>🎖️ Cấp ${warLv()}</span></div>
    <div class="g-chips">${[['shop','🛒 Cửa hàng'],['bag',`🎒 Kho (${Object.keys(a.own).length})`],['stat','💪 Chỉ số']].map(([k,l])=>`<button class="chip ${FG.tab===k?'on':''}" data-fg="${k}">${l}</button>`).join('')}</div>`;
  let main='';
  if(FG.tab==='shop')main=ARMS.filter(A=>!A.dev||dev).map(A=>{const has=a.own[A.id],R=RAR[A.r];return `<div class="fg-card"><div class="fg-e">${A.e}</div><div class="sp"><b style="color:${R[1]}">${esc(A.n)}</b> <span class="fg-rar" style="background:${R[1]}">${R[0]}</span>
      <div class="fg-st">${statLine(A.id)}</div><div class="mu sm">${esc(A.ds||'')} · ${A.t==='r'?'🏹 Tầm xa':'⚔️ Cận chiến'}</div></div>
      ${has?'<button class="btn ghost sm" disabled>✓ Đã có</button>':`<button class="btn sm" data-buy="${A.id}">${A.p?(A.cur==='gem'?A.p+'💎':fmtN(A.p)+'🪙'):'Nhận'}</button>`}</div>`}).join('');
  else if(FG.tab==='bag')main=Object.keys(a.own).map(id=>{const A=armDef(id),R=RAR[A.r],s=armStat(id),u=s.u,eq=a.eq===id,sp=sellPrice(id);
    return `<div class="fg-card col ${eq?'eq':''}"><div class="row" style="flex-wrap:nowrap;width:100%"><div class="fg-e">${A.e}</div><div class="sp"><b style="color:${R[1]}">${esc(A.n)}</b><div class="mu sm">Lực chiến <b>${fmtN(armPow(id))}</b>${A.fx?' · '+FXN[A.fx]:''}</div></div>
      ${eq?'<span class="pill sm">✅ Đang cầm</span>':`<button class="btn sm" data-eq="${id}">Trang bị</button>`}</div>
      ${STATK.map(([k,ic,n])=>{const lv=u[k]||0,c=upCost(id,lv),val=k==='d'?fmtN(s.d):k==='s'?s.s.toFixed(2)+'/s':k==='g'?s.g.toFixed(1)+'m':s.c.toFixed(1)+'%';
        return `<div class="fg-up"><span class="n">${ic} ${n}</span><b>${val}</b><i class="fg-lv"><u style="width:${lv*10}%"></u></i><small>${lv}/${AMAX}</small>${lv>=AMAX?'<span class="mu sm">MAX</span>':`<button class="btn ghost sm" data-up="${id}:${k}">⬆️ ${fmtN(c.coin)}🪙 ${c.ore}🔩${c.cry?` ${c.cry}✨`:''}</button>`}</div>`}).join('')}
      ${id==='stick'?'':`<div class="row" style="gap:6px;width:100%"><button class="btn ghost sm" data-gift="${id}" style="flex:1">🎁 Tặng ${esc(nm(partner()))}</button><button class="btn ghost sm" data-sell="${id}" style="flex:1">${FG.sell===id?'Bấm lần nữa để bán':`💰 Bán ${fmtN(sp.coin)}🪙${sp.gem?' '+sp.gem+'💎':''}`}</button></div>`}</div>`}).join('');
  else{const L=warLv(),nx=Math.pow(L,2)*25,pv=Math.pow(L-1,2)*25,pc=Math.round((a.xp-pv)/(nx-pv)*100);
    main=`<div class="fg-card col"><b>🎖️ Chiến binh cấp ${L}</b><i class="fg-lv big"><u style="width:${pc}%"></u></i><div class="mu sm">${fmtN(a.xp)}/${fmtN(nx)} kinh nghiệm · mỗi cấp +2% sát thương · đã hạ ${fmtN(a.kills)} quái · ${a.boss} boss</div></div>
    ${[['hp','❤️','Máu tối đa',v=>`${100+25*v}`],['df','🛡️','Giáp',v=>`-${5*v}% sát thương`]].map(([k,ic,n,f])=>{const lv=a[k]||0,c=plUpCost(lv);return `<div class="fg-up"><span class="n">${ic} ${n}</span><b>${f(lv)}</b><i class="fg-lv"><u style="width:${lv*10}%"></u></i><small>${lv}/${AMAX}</small>${lv>=AMAX?'<span class="mu sm">MAX</span>':`<button class="btn ghost sm" data-pl="${k}">⬆️ ${fmtN(c.coin)}🪙 ${c.ore}🔩${c.cry?` ${c.cry}✨`:''}</button>`}</div>`}).join('')}
    <div class="fg-card col"><b>🔩 Nguyên liệu</b><div class="mu sm">Quặng rơi từ mọi quái; ✨ tinh thể rơi từ quái tinh anh (🗿) và boss (👹).</div>
      <div class="row" style="gap:6px"><button class="btn ghost sm" data-ore="1">🔩 Mua 1 · 60🪙</button><button class="btn ghost sm" data-ore="10">🔩 Mua 10 · 500🪙</button><button class="btn ghost sm" id="fgCry">✨ Đổi 1 tinh thể → 2💎</button></div></div>`}
  b.innerHTML=head+main;
  b.querySelectorAll('[data-fg]').forEach(x=>x.onclick=()=>{FG.tab=x.dataset.fg;FG.sell=null;fgRender()});
  const re=()=>setTimeout(fgRender,60);
  b.querySelectorAll('[data-buy]').forEach(x=>x.onclick=()=>{buyArm(x.dataset.buy);re()});b.querySelectorAll('[data-eq]').forEach(x=>x.onclick=()=>{setArms({eq:x.dataset.eq});sfx('tap');toast(`✅ Đã cầm ${armDef(x.dataset.eq).e} ${armDef(x.dataset.eq).n}`);re()});
  b.querySelectorAll('[data-up]').forEach(x=>x.onclick=()=>{const [id,k]=x.dataset.up.split(':');upArm(id,k);re()});b.querySelectorAll('[data-pl]').forEach(x=>x.onclick=()=>{upPl(x.dataset.pl);re()});
  b.querySelectorAll('[data-gift]').forEach(x=>x.onclick=()=>{giftArm(x.dataset.gift);re()});b.querySelectorAll('[data-sell]').forEach(x=>x.onclick=()=>{const id=x.dataset.sell;if(FG.sell!==id){FG.sell=id;fgRender();return}FG.sell=null;sellArm(id);re()});
  b.querySelectorAll('[data-ore]').forEach(x=>x.onclick=()=>{buyOre(+x.dataset.ore);re()});const cy=$('#fgCry');if(cy)cy.onclick=()=>{cryToGem();re()}}
/* ---------- chiến đấu ---------- */
const CB={hp:100,cd:0,swing:0,hurtT:0,dead:0,atkN:0,pj:[],fx:[],q:{coin:0,ore:0,cry:0,xp:0,kills:0,boss:0},qT:0,rig:null,spr:null,sprKey:'',pubT:0,ptAk:0,ptSwing:0,ptSpr:null,ptKey:''};
function devMul(){return (typeof DEVX!=='undefined'&&DEVX.dmg)?10:1}
function rigOf(o){if(!o)return null;let r=null;o.traverse(x=>{if(!r&&x.userData&&x.userData.rig)r=x.userData.rig});return r}
function floatTxt(x,y,z,t,col,big){const s=textSprite(t,{bg:'rgba(0,0,0,0)',fg:col||'#fff',size:big?44:34,h:big?.42:.3});s.position.set(x,y,z);s.material.depthTest=false;s.renderOrder=9;W.scene.add(s);CB.fx.push({o:s,t:0,life:.9,vy:1.4})}
function puff(x,y,z,e,n=4,s=.45){for(let i=0;i<n;i++){const p=emojiSprite(e,s);p.position.set(x+(Math.random()-.5)*.6,y+Math.random()*.4,z+(Math.random()-.5)*.6);W.scene.add(p);CB.fx.push({o:p,t:0,life:.7+Math.random()*.3,vy:.8+Math.random(),fade:1})}}
function wpVis(){const me=W.meObj;if(!me||!S.me)return;const rig=rigOf(me),id=armsOf(S.me).eq,key=id+(rig?rig.arms[1].uuid:'');if(CB.sprKey===key&&CB.spr&&CB.spr.parent)return;
  if(CB.spr&&CB.spr.parent)CB.spr.parent.remove(CB.spr);CB.spr=null;CB.sprKey=key;CB.rig=rig;if(!rig||(id==='stick'&&!mobNear(14)))return;const s=emojiSprite(armDef(id).e,.55);s.position.set(0,-.4,.12);rig.arms[1].add(s);CB.spr=s}
function ptWpVis(){const o=W.ptObj,pt=LV.pt;if(!o||!pt)return;const rig=rigOf(o),id=pt.wp||'',key=id+(rig?rig.arms[1].uuid:'');if(CB.ptKey===key&&(!id||(CB.ptSpr&&CB.ptSpr.parent)))return;
  if(CB.ptSpr&&CB.ptSpr.parent)CB.ptSpr.parent.remove(CB.ptSpr);CB.ptSpr=null;CB.ptKey=key;CB.ptRig=rig;if(!rig||!id)return;const s=emojiSprite(armDef(id).e,.55);s.position.set(0,-.4,.12);rig.arms[1].add(s);CB.ptSpr=s}
function attack(){const me=LV.me;if(!me||!W.ready||CB.dead||W.edit)return;if(me.act==='car')return toast('🚗 Đang lái xe — tông thẳng vào quái để hạ chúng!');if(me.act)standUp();
  if(CB.cd>0)return;const id=armsOf(S.me).eq,A=armDef(id),st=armStat(id);CB.cd=1/st.s;CB.swing=.26;CB.atkN++;wpVis();
  const tg=typeof mobTarget==='function'?mobTarget(me.x,me.z,st.g+(A.t==='m'?.7:0),me.ry):null;if(tg)me.ry=Math.atan2(tg.x-me.x,tg.z-me.z);
  try{noise(.07,A.t==='r'?3200:1800,'highpass',.035);haptic(8)}catch(e){}
  let ax=me.x+Math.sin(me.ry)*st.g,az=me.z+Math.cos(me.ry)*st.g;if(tg){ax=tg.x;az=tg.z}
  if(A.t==='r'){const p=emojiSprite(A.pj||'•',.35);p.position.set(me.x+Math.sin(me.ry)*.4,me.y+1,me.z+Math.cos(me.ry)*.4);W.scene.add(p);CB.pj.push({o:p,tg,tx:ax,tz:az,t:0,st,A})}
  else{const L=A.fx==='aoe'?(typeof mobsNear==='function'?mobsNear(me.x,me.z,st.g+.7):[]):tg?[tg]:[];L.forEach(m=>hitMob(m,st,A));if(A.fx==='aoe'){puff(me.x,me.y+.2,me.z,'💨',5,.6)}}
  CB.ak={n:CB.atkN,x:+ax.toFixed(1),z:+az.toFixed(1),d:Math.round(st.d),a:A.fx==='aoe'?1:0};if(Date.now()-CB.pubT>250){CB.pubT=Date.now();livePublish3D(true,true)}}
function hitMob(m,st,A){if(!m||m.dead)return;const cr=Math.random()*100<st.c,dmg=st.d*(cr?2:1)*devMul()*(.9+Math.random()*.2);if(typeof mobDamage==='function')mobDamage(m,dmg,{cr,fx:A.fx,fx0:LV.me});if(A.fx==='heal')plHeal(4)}
function plHurt(d,src){if(CB.dead||(typeof DEVX!=='undefined'&&DEVX.god))return;const me=LV.me;if(!me)return;const red=Math.min(.6,armsOf(S.me).df*.05);d=Math.max(1,Math.round(d*(1-red)));CB.hp-=d;CB.hurtT=W.t;
  floatTxt(me.x,me.y+2.2,me.z,'-'+d,'#ff4d6d');try{haptic(25);tone(180,.12,'sawtooth',.04)}catch(e){}const fl=$('#hurtFx');if(fl){fl.classList.remove('on');void fl.offsetWidth;fl.classList.add('on')}
  if(CB.hp<=0){CB.hp=0;CB.dead=1;me.emoAnim='sleep';me.emoUntil=W.t+2.4;bubble3D(me,'😵 Ngất rồi…',2400);toast('😵 Bạn bị quái hạ gục! Được đưa về nhà hồi sức…');
    setTimeout(()=>{const m=LV.me;if(!m)return;m.fl=0;m.x=-2.25;m.z=3;m.y=.06;m.act='';W.target=null;CB.hp=plMax();CB.dead=0;livePublish3D(true);sfx('love');toast('❤️ Đã hồi đầy máu')},2400)}}
function plHeal(n){CB.hp=Math.min(plMax(),CB.hp+n)}
function armReward(r){const q=CB.q;Object.keys(r).forEach(k=>q[k]=(q[k]||0)+r[k])}
function armFlush(){const q=CB.q;if(!S.state||!S.me||!Object.values(q).some(v=>v))return;const a=armsOf(S.me);
  setState({coins:(S.state.coins||0)+q.coin,arms:{[S.me]:{ore:a.ore+q.ore,cry:a.cry+q.cry,xp:a.xp+q.xp,kills:a.kills+q.kills,boss:a.boss+q.boss}}},{silent:true});const L0=warLv();CB.q={coin:0,ore:0,cry:0,xp:0,kills:0,boss:0};renderTop();
  if(warLv()>L0){toast(`🎖️ Lên cấp chiến binh ${warLv()}! Sát thương +2%`);sfx('fanfare');try{emote3D('happy','🎖️')}catch(e){}}}
/* nhịp: hồi chiêu, vung tay, đạn bay, chữ nổi, hồi máu, HUD */
W.ticks.push(dt=>{if(!W.ready||!LV.me)return;const me=LV.me;CB.cd=Math.max(0,CB.cd-dt);
  if(CB.hp>plMax())CB.hp=plMax();if(!CB.dead&&W.t-CB.hurtT>5)plHeal((W.inHouse?15:5)*dt);
  wpVis();ptWpVis();
  if(CB.swing>0){CB.swing-=dt;const k=1-Math.max(0,CB.swing)/.26,r=CB.rig;if(r){r.arms[1].rotation.x=-2.6+k*3.1;r.arms[1].rotation.z=-.3}if(CB.spr)CB.spr.material.rotation=-1.2+k*2.4}else if(CB.spr)CB.spr.material.rotation=.3;
  if(CB.ptSwing>0){CB.ptSwing-=dt;const k=1-Math.max(0,CB.ptSwing)/.26,r=CB.ptRig;if(r){r.arms[1].rotation.x=-2.6+k*3.1}}
  for(let i=CB.pj.length-1;i>=0;i--){const p=CB.pj[i],o=p.o;p.t+=dt;const tx=p.tg&&!p.tg.dead?p.tg.x:p.tx,tz=p.tg&&!p.tg.dead?p.tg.z:p.tz,ty=p.tg&&!p.tg.dead?p.tg.y+.6:1;const dx=tx-o.position.x,dy=ty-o.position.y,dz=tz-o.position.z,d=Math.hypot(dx,dy,dz),s=18*dt;
    if(d<.45||p.t>1.4){if(p.tg&&!p.tg.dead&&d<1.2)hitMob(p.tg,p.st,p.A);W.scene.remove(o);CB.pj.splice(i,1);continue}o.position.x+=dx/d*s;o.position.y+=dy/d*s;o.position.z+=dz/d*s}
  for(let i=CB.fx.length-1;i>=0;i--){const f=CB.fx[i];f.t+=dt;f.o.position.y+=f.vy*dt;if(f.fade||f.t>f.life*.5)f.o.material.opacity=Math.max(0,1-f.t/f.life);f.o.material.transparent=true;if(f.t>=f.life){W.scene.remove(f.o);f.o.material.map&&f.o.material.map.dispose();f.o.material.dispose();CB.fx.splice(i,1)}}
  CB.qT+=dt;if(CB.qT>3){CB.qT=0;armFlush()}armHud()});
function armHud(){const w=W.wrap;if(!w)return;let b=w.querySelector('#atkBtn');const near=typeof mobNear==='function'&&mobNear(22),show=!W.edit&&(near||ls.get('atkAlways',false))&&!(LV.me&&LV.me.act==='car')&&S.tab==='house';
  if(!b){b=document.createElement('button');b.id='atkBtn';b.className='atk-btn';b.innerHTML='<b></b><span>Đánh</span>';b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();attack();CB.hold=setInterval(attack,120)});
    ['pointerup','pointercancel','pointerleave'].forEach(t=>b.addEventListener(t,()=>clearInterval(CB.hold)));w.appendChild(b);
    const h=document.createElement('div');h.id='plHp';h.className='pl-hp';h.innerHTML='<i><u></u></i><span></span>';w.appendChild(h);const f=document.createElement('div');f.id='hurtFx';f.className='hurt-fx';w.appendChild(f)}
  b.hidden=!show;if(show){b.querySelector('b').textContent=armDef(armsOf(S.me).eq).e;b.style.setProperty('--cd',Math.round(CB.cd/(1/armStat(armsOf(S.me).eq).s)*100)+'%')}
  const h=w.querySelector('#plHp'),mx=plMax(),hv=CB.hp<mx-.5||near;h.hidden=!hv;if(hv){h.querySelector('u').style.width=(CB.hp/mx*100)+'%';h.querySelector('span').textContent=`❤️ ${Math.ceil(CB.hp)}/${mx}`;h.classList.toggle('low',CB.hp<mx*.3)}}
addEventListener('keydown',e=>{if(e.code==='KeyX'&&S.tab==='house'&&!e.target.closest('input,textarea'))attack()});
/* đồng bộ: người ấy thấy mình cầm vũ khí và vung tay; đòn của người ấy cũng gây sát thương lên quái trên máy mình */
(function(){const _ld=liveData;liveData=function(){const d=_ld();try{d.wp=armsOf(S.me).eq;if(d.wp==='stick'&&!mobNear(14))d.wp='';if(CB.ak)d.ak=CB.ak}catch(e){}return d}})();
(function(){const _ar=applyRemote3D;applyRemote3D=function(d,f){_ar(d,f);if(!d||d.w!==partner()||!LV.pt||LV.ptPrev!==d)return;LV.pt.wp=d.wp||'';
  if(d.ak&&d.ak.n!==CB.ptAk){const first=!CB.ptAk;CB.ptAk=d.ak.n;if(!first){CB.ptSwing=.26;if(typeof mobsNear==='function')mobsNear(d.ak.x,d.ak.z,d.ak.a?2.6:1.4).forEach(m=>mobDamage(m,d.ak.d*.8,{remote:1}))}}}})();
/* lò rèn trong thị trấn */
(function(){const _b=buildZones;buildZones=function(){_b();const x=-9.5,z=T3-13.5,g=new THREE.Group();g.position.set(x,0,z);W.scene.add(g);
  mesh(rbox(5,.25,3.6,.06),'#9a8c98',0,.12,0,g);[[-2.2,-1.5],[2.2,-1.5],[-2.2,1.5],[2.2,1.5]].forEach(([a,b])=>mesh(cyl(.1,.12,3,8),'#6b4532',a,1.6,b,g));const rf=mesh(rbox(5.4,.18,4,.05),'#5c4033',0,3.15,0,g);rf.rotation.x=.12;
  const fu=new THREE.Group();fu.position.set(-1.3,0,-1);g.add(fu);mesh(rbox(1.5,1.4,1.2,.12),'#6c757d',0,.95,0,fu);const glow=mesh(rbox(.8,.5,.05,.05),new THREE.MeshBasicMaterial({color:'#ff7b00'}),0,.75,.61,fu);glow.userData.dyn=1;W.forgeGlow=glow;mesh(cyl(.25,.3,1.8,10),'#495057',0,2.4,-.2,fu);
  const an=new THREE.Group();an.position.set(.9,0,.2);g.add(an);mesh(rbox(.4,.5,.35,.04),'#343a40',0,.5,0,an);mesh(rbox(.9,.22,.4,.06),'#212529',0,.86,0,an);mesh(cone(.12,.4,6),'#212529',.55,.86,0,an).rotation.z=-Math.PI/2;
  const rack=new THREE.Group();rack.position.set(1.4,0,-1.45);g.add(rack);mesh(rbox(2,1.6,.12,.04),'#8b5a3c',0,1.3,0,rack);['🗡️','🪓','🏹','🔨','🔱'].forEach((e,i)=>{const s=emojiSprite(e,.42);s.position.set(-.8+i*.4,1.35,.12);rack.add(s)});
  const t=textSprite('⚒️ Lò rèn vũ khí',{h:.42});t.position.set(0,3.9,0);g.add(t);W.circles.push({x:x-1.3,z:z-1,r:.9,fl:0},{x:x+.9,z:z+.2,r:.5,fl:0},{x:x+1.4,z:z-1.45,r:.8,fl:0});
  W.inter.push({id:'forge',x,z:z+1.8,fl:0,r:2.2,label:()=>'Lò rèn: mua & nâng cấp vũ khí',icon:'⚒️',act:()=>openForge()})}})();
W.ticks.push(()=>{if(W.forgeGlow)W.forgeGlow.material.color.setHSL(.07,1,.45+Math.sin(W.t*6)*.08)});
(function(){const _h=hud;hud=function(k,e){_h(k,e);if(k!=='more')return;const g=document.querySelector('.sheet .ixg');if(!g)return;const bt=document.createElement('button');bt.className='btn ghost';bt.innerHTML='<b style="font-size:26px">⚔️</b>Vũ khí & chỉ số';bt.onclick=()=>{closeSheet();setTimeout(()=>openForge(),60)};g.prepend(bt)}})();
