/* ================= PHÒNG THAY ĐỒ ================= */
const SHIRTS=['#e0446c','#ff8fa8','#6b8cff','#1fa595','#f0b53a','#8a5cd1','#2b1a30','#ffffff','#ff7a3d','#7cc66b','#c0392b','#a3d5ff'];
const PANTS=['#3b2a45','#2b4a7a','#6b4532','#1f2937','#f3f4f6','#c9a27a','#e0446c','#55663a'];
const SHOES=['#2b1a30','#ffffff','#e0446c','#6b4532','#6b8cff','#f0b53a'];
const FACES=['👦','👧','🧑','👨','👩','👱‍♂️','👱‍♀️','👨‍🦱','👩‍🦱','👨‍🦰','👩‍🦰','🧔','🐻','🐰','🐱','🐶','🦊','🐼','🐹','🐧'];
const STYLES=[{k:'tee',n:'Áo thun',p:0},{k:'hoodie',n:'Hoodie',p:0},{k:'shirt',n:'Sơ mi',p:0},{k:'dress',n:'Váy xòe',p:0},{k:'suit',n:'Vest',p:120},{k:'aodai',n:'Áo dài',p:100},{k:'army',n:'Quân phục',p:150}];
const HATS=[{k:'',e:'',n:'Không',p:0},{k:'bow',e:'🎀',n:'Nơ',p:0},{k:'cap',e:'🧢',n:'Mũ lưỡi trai',p:0},{k:'flower',e:'🌸',n:'Hoa cài',p:0},
  {k:'grad',e:'🎓',n:'Mũ tốt nghiệp',p:60},{k:'top',e:'🎩',n:'Mũ quý ông',p:80},{k:'crown',e:'👑',n:'Vương miện',p:150},{k:'halo',e:'😇',n:'Thiên thần',p:120},{k:'helmet',e:'🪖',n:'Mũ cối',p:80}];
const GLASSES=['','👓','🕶️','🥽'];
const HANDS=['','🌹','💐','🎈','🧋','🍦','🧸','📱','☂️','🎸','💌','🍰'];
const QUICK_W=['😍 Đẹp quá!','Thử bộ khác đi 🙈','Mặc đồ đôi nhé 👫','Hợp với bạn lắm 💕','Mình thay đồ rồi, xem đi ✨'];
const cleanEmo=s=>[...String(s||'')].filter(ch=>/\p{Extended_Pictographic}|\p{Emoji_Modifier}|\u200d|\ufe0f|\p{Regional_Indicator}/u.test(ch)).slice(0,8).join('');
const hexOk=c=>/^#[0-9a-f]{6}$/i.test(c||'');
function outfitOf(w){const o=(S.state.outfit||{})[w]||{};
  return {face:o.face||'',st:STYLES.some(s=>s.k===o.st)?o.st:'tee',c:hexOk(o.c)?o.c:(w==='A'?'#6b8cff':'#e0446c'),p:hexOk(o.p)?o.p:'#3b2a45',sh:hexOk(o.sh)?o.sh:'#2b1a30',hat:o.hat||'',hatE:o.hatE||'',gl:o.gl||'',hd:o.hd||'',sk:o.sk||'',hs:o.hs||'',hc:o.hc||''}}
function hatEmoji(o){return o.hat==='x'?o.hatE:((HATS.find(h=>h.k===o.hat)||{}).e||'')}
let NICK_PRIV=ls.get('nickPriv','');
function myNickFor(){const shared=((S.state.nick||{})[S.me])||'';return shared||NICK_PRIV}
function charLabel(w){if(w===partner()){const n=myNickFor();if(n)return n}return ((S.state.charName||{})[w])||nm(w)}
function charHtml(w,o,noTag){o=o||outfitOf(w);
  return `<div class="bub" hidden></div><div class="fig"><div class="hat">${esc(hatEmoji(o))}</div><div class="head">${esc(o.face||S.state.emoji[w])}${o.gl?`<span class="gl">${esc(o.gl)}</span>`:''}</div><div class="torso st-${o.st}" style="--sc:${o.c}">${o.hd?`<span class="hd">${esc(o.hd)}</span>`:''}</div><div class="legs" style="--pc:${o.p};--shc:${o.sh}"><i></i><i></i></div></div>${noTag?'':`<div class="tag">${esc(charLabel(w))}</div>`}`}
function charKey(w){return JSON.stringify(outfitOf(w))+charLabel(w)}
function initPrivNick(){
  if(S.mode!=='artifact'||!S.myId||S.privInit)return;S.privInit=true;
  try{S.B.doc(`data/users/${S.myId}/priv`).listen(s=>{if(s.exists&&typeof s.data.nick==='string'){NICK_PRIV=s.data.nick;ls.set('nickPriv',NICK_PRIV);S.wdRefresh&&S.wdRefresh()}})}catch(e){}
}
function savePrivNick(t){NICK_PRIV=t;ls.set('nickPriv',t);if(S.mode==='artifact'&&S.myId)S.B.doc(`data/users/${S.myId}/priv`).set({nick:t}).catch(()=>{})}
function owned(slot,k){return (S.state.ownWear||[]).includes(slot+':'+k)||(slot==='hat'&&(S.state.ownHats||[]).includes(k))}
function buyWear(slot,k,price,name){if(!price||owned(slot,k))return true;if(!spend(price))return false;setState({ownWear:[...(S.state.ownWear||[]),slot+':'+k]},{silent:true});toast(`Đã mua ${name} cho nhà 🛍️`);return true}
function updW(){const d=$('#wardDot');if(!d||!S.state)return;const r=ls.get('readW',0);d.hidden=!(S.wchat||[]).some(m=>m.from===partner()&&m.t>r)}

const WD={tab:'me',slot:'face',draft:null};
function openWardrobe(tab){
  if(typeof tab==='string')WD.tab=tab;initPrivNick();
  const stage=()=>{const pn=(S.state.nick||{})[partner()];
    const ptO=WD.tab==='pt'&&WD.draft?WD.draft:outfitOf(partner());
    return `<div class="wd-stage"><figure><div class="ch preview">${charHtml(S.me)}</div><figcaption>Bạn</figcaption></figure>
      <figure><div class="ch preview">${charHtml(partner(),ptO)}</div><figcaption>${WD.tab==='pt'&&WD.draft?'Bản phối cho người ấy':esc(nm(partner()))+' đang mặc'}</figcaption></figure></div>
      ${pn?`<div class="sm wd-nick">💕 ${esc(nm(partner()))} gọi bạn là <b>“${esc(pn)}”</b></div>`:''}`};
  const msgs=()=>{const list=(S.wchat||[]).slice(-40);
    return list.length?list.map(m=>{const mine=m.from===S.me;
      if(m.kind==='outfit'){const forMe=m.to===S.me;
        return `<div class="wmsg card-o ${mine?'me':''}"><div class="ch mini">${charHtml(m.to,{...outfitOf(m.to),...(m.o||{})},true)}</div><div class="sp"><b>${mine?`Bạn gợi ý đồ cho ${esc(nm(m.to))}`:`${esc(nm(m.from))} gợi ý đồ cho bạn`}</b>
          ${m.st==='ok'?'<div class="sm" style="color:var(--mint)">✓ Đã mặc</div>':m.st==='no'?'<div class="sm mu">Để lần sau</div>':forMe?`<div class="row" style="gap:6px;margin-top:4px"><button class="btn sm" data-wok="${esc(m.id)}">👗 Mặc luôn</button><button class="btn ghost sm" data-wno="${esc(m.id)}">Để sau</button></div>`:'<div class="sm mu">Đang chờ người ấy…</div>'}</div></div>`}
      return `<div class="wmsg ${mine?'me':''}">${esc(m.text)}<small>${esc(S.state.emoji[m.from]||'')} ${new Date(m.t).toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'})}</small></div>`}).join('')
      :`<p class="mu sm" style="margin:0">Chat ở đây khi thay đồ: khen nhau, nhờ người ấy chọn đồ, hoặc gửi bộ đồ bạn phối cho người ấy 👗</p>`};
  const editor=(target)=>{
    const o=target==='pt'?WD.draft:outfitOf(S.me),slots=[['hs','💇 Kiểu tóc'],['hc','🎨 Màu tóc'],['sk','🧑 Màu da'],['face','🙂 Mặt'],['st','👕 Kiểu áo'],['c','🎨 Màu áo'],['p','👖 Quần/váy'],['sh','👟 Giày'],['hat','🎩 Mũ'],['gl','👓 Kính'],['hd','🌹 Cầm tay'],['custom','✨ Tự thêm']];
    let opts='';
    const pick=(v,cur,label,extra='')=>`<button class="opt ${cur?'on':''}" data-set="${esc(v)}" aria-pressed="${cur}" ${extra}>${label}</button>`;
    if(WD.slot==='hs')opts=HAIRS.map(h=>pick('hs|'+h.k,(o.hs||(target==='pt'?partner():S.me)==='A'&&!o.hs?'short':o.hs)===h.k,`<b>💇</b>${esc(h.n)}`)).join('');
    if(WD.slot==='hc'||WD.slot==='sk'){const L=WD.slot==='hc'?HAIRC:SKINS;opts=`<div class="sw-row">${L.map(c=>`<button data-set="${WD.slot}|${c}" style="background:${c}" aria-label="Màu ${c}" aria-pressed="${o[WD.slot]===c}"></button>`).join('')}</div>`}
    if(WD.slot==='face')opts=[''].concat(FACES).map(f=>pick('face|'+f,o.face===f,f||esc(S.state.emoji[target==='pt'?partner():S.me])+'<small>mặc định</small>')).join('');
    if(WD.slot==='st')opts=STYLES.map(s=>pick('st|'+s.k,o.st===s.k,`<span class="ch mini">${charHtml(target==='pt'?partner():S.me,{...o,st:s.k},true)}</span>${esc(s.n)}${s.p&&!owned('st',s.k)?`<small>🪙 ${s.p}</small>`:''}`)).join('');
    if(WD.slot==='c'||WD.slot==='p'||WD.slot==='sh'){const L=WD.slot==='c'?SHIRTS:WD.slot==='p'?PANTS:SHOES;opts=`<div class="sw-row">${L.map(c=>`<button data-set="${WD.slot}|${c}" style="background:${c}" aria-label="Màu ${c}" aria-pressed="${o[WD.slot]===c}"></button>`).join('')}<label class="sw-pick" aria-label="Chọn màu khác"><input type="color" id="wdColor" value="${o[WD.slot]}">🎨</label></div>`}
    if(WD.slot==='hat')opts=HATS.map(h=>pick('hat|'+h.k,o.hat===h.k,`<b>${h.e||'🚫'}</b>${esc(h.n)}${h.p&&!owned('hat',h.k)?`<small>🪙 ${h.p}</small>`:''}`)).join('');
    if(WD.slot==='gl')opts=GLASSES.map(g=>pick('gl|'+g,o.gl===g,`<b>${g||'🚫'}</b>`)).join('');
    if(WD.slot==='hd')opts=HANDS.map(g=>pick('hd|'+g,o.hd===g,`<b>${g||'🚫'}</b>`)).join('');
    if(WD.slot==='custom')opts=`<div class="field" style="grid-column:1/-1"><label for="cuE">Dán hoặc gõ một biểu tượng cảm xúc bất kỳ (ví dụ 🦋 🐱 ⚽ 🌙)</label>
      <div class="row" style="flex-wrap:nowrap"><input id="cuE" maxlength="16" placeholder="🦋" style="font-size:22px;width:90px"><select id="cuS" style="width:auto"><option value="hat">Đội trên đầu</option><option value="hd">Cầm trên tay</option><option value="gl">Đeo trên mặt</option><option value="face">Làm khuôn mặt</option></select><button class="btn" id="cuGo" type="button">Mặc</button></div>
      <span class="mu sm">Muốn đồ gì cũng được — miễn là có biểu tượng cảm xúc. Màu áo, quần, giày thì chọn 🎨 ở mục màu.</span></div>`;
    return `<div class="chips">${slots.map(([k,n])=>`<button data-slot="${k}" aria-pressed="${WD.slot===k}">${n}</button>`).join('')}</div><div class="wd-opts">${opts}</div>`;
  };
  const body=()=>{
    if(WD.tab==='pt'&&!WD.draft)WD.draft=outfitOf(partner());
    let main='';
    if(WD.tab==='me')main=editor('me')+`<p class="mu sm" style="margin:0">Mỗi lần đổi, ${esc(nm(partner()))} thấy ngay nhân vật của bạn thay đồ trong biệt thự.</p>`;
    if(WD.tab==='pt')main=editor('pt')+`<div class="row"><button class="btn" id="wdSend">💌 Gửi bộ này cho ${esc(nm(partner()))}</button><button class="btn ghost sm" id="wdReset">Lấy lại đồ đang mặc</button></div><p class="mu sm" style="margin:0">Người ấy nhận thẻ gợi ý trong chat và bấm “Mặc luôn” là nhân vật thay ngay.</p>`;
    if(WD.tab==='sets'){const sets=((S.state.sets||{})[S.me])||[];
      main=`<div class="wd-sets">${sets.length?sets.map((x,i)=>`<div class="si"><div class="ch mini">${charHtml(S.me,{...outfitOf(S.me),...x.o},true)}</div><div class="nm">${esc(x.n)}</div><div class="row" style="gap:4px;justify-content:center"><button class="btn sm" data-wear="${i}">Mặc</button><button class="btn ghost sm" data-delset="${i}" aria-label="Xóa ${esc(x.n)}">✕</button></div></div>`).join(''):'<p class="mu sm" style="margin:0;grid-column:1/-1">Chưa lưu bộ nào. Lưu bộ đang mặc để đổi nhanh lần sau (Đi chơi, Ở nhà, Đi tiệc…).</p>'}</div>
        <form id="fSet2" class="row" style="flex-wrap:nowrap"><input id="setName" maxlength="20" placeholder="Tên bộ đồ, ví dụ: Đi chơi"><button class="btn" type="submit">⭐ Lưu bộ đang mặc</button></form>`}
    if(WD.tab==='name'){const shared=((S.state.nick||{})[S.me])||'',cur=shared||NICK_PRIV;
      main=`<form id="fName" style="display:flex;flex-direction:column;gap:12px">
        <div class="field"><label for="wdCn">Tên nhân vật của bạn</label><input id="wdCn" maxlength="16" value="${esc((S.state.charName||{})[S.me]||'')}" placeholder="${esc(nm(S.me))}"><span class="mu sm">Hiện trên đầu nhân vật trong biệt thự. Cả hai đều thấy.</span></div>
        <div class="field"><label for="wdNick">Biệt danh bạn đặt cho ${esc(nm(partner()))}</label><input id="wdNick" maxlength="16" value="${esc(cur)}" placeholder="Ví dụ: Mèo con, Gấu béo…"></div>
        <label class="row sm toggle"><input type="checkbox" id="wdShow" ${shared||!cur?'checked':''} style="width:auto"> <span>Cho ${esc(nm(partner()))} thấy biệt danh này</span></label>
        <span class="mu sm" id="wdHint"></span>
        <button class="btn" type="submit">Lưu</button></form>`}
    return `<div id="wdStage">${stage()}</div>
      <section class="card flat wd-chat"><div class="wd-msgs" id="wdMsgs">${msgs()}</div>
        <div class="chips">${QUICK_W.map(q=>`<button data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div>
        <form id="wdForm" class="row" style="flex-wrap:nowrap"><input id="wdIn" maxlength="200" placeholder="Nhắn ${esc(nm(partner()))}: “mặc áo dài đỏ đi”…" autocomplete="off"><button class="btn" type="submit">Gửi</button></form></section>
      <div class="chips wd-tabs">${[['me','👕 Đồ của tôi'],['pt','🎁 Chọn đồ cho '+nm(partner())],['sets','⭐ Bộ đã lưu'],['name','🏷️ Tên & biệt danh']].map(([k,n])=>`<button data-tab2="${k}" aria-pressed="${WD.tab===k}">${esc(n)}</button>`).join('')}</div>
      <div id="wdMain" style="display:flex;flex-direction:column;gap:10px">${main}</div>`;
  };
  const sendMsg=async m=>{try{await S.B.col('wchat').add({from:S.me,t:Date.now(),...m})}catch(e){toast('Chưa gửi được, thử lại nhé');throw e}};
  const applySet=(k,v)=>{
    if(WD.tab==='pt'){WD.draft={...WD.draft,[k]:v};return true}
    setState({outfit:{[S.me]:{...outfitOf(S.me),[k]:v}}},{silent:true});return true;
  };
  const bind=b=>{
    const re=()=>{const y=b.parentElement.scrollTop;b.innerHTML=body();bind(b);b.parentElement.scrollTop=y;const m=$('#wdMsgs');if(m)m.scrollTop=m.scrollHeight;drawChars()};
    const m=$('#wdMsgs');m.scrollTop=m.scrollHeight;
    ls.set('readW',Math.max(0,...(S.wchat||[]).map(x=>x.t||0)));updW();
    b.querySelectorAll('[data-tab2]').forEach(x=>x.onclick=()=>{WD.tab=x.dataset.tab2;if(WD.tab==='pt')WD.draft=null;re()});
    b.querySelectorAll('[data-slot]').forEach(x=>x.onclick=()=>{WD.slot=x.dataset.slot;re()});
    b.querySelectorAll('[data-set]').forEach(x=>x.onclick=()=>{const [k,v]=x.dataset.set.split('|');
      if(k==='st'){const s=STYLES.find(z=>z.k===v);if(!buyWear('st',v,s.p,s.n))return}
      if(k==='hat'){const h=HATS.find(z=>z.k===v);if(!buyWear('hat',v,h.p,h.n))return}
      applySet(k,v);re()});
    const col=$('#wdColor');if(col)col.onchange=()=>{applySet(WD.slot,col.value);re()};
    const cu=$('#cuGo');if(cu)cu.onclick=()=>{const e=cleanEmo($('#cuE').value),sl=$('#cuS').value;if(!e){toast('Hãy nhập một biểu tượng cảm xúc');return}
      if(sl==='hat'){applySet('hat','x');applySet('hatE',e)}else applySet(sl,e);toast('Đã mặc '+e);re()};
    b.querySelectorAll('[data-q]').forEach(x=>x.onclick=()=>sendMsg({text:x.dataset.q}).catch(()=>{}));
    $('#wdForm').onsubmit=ev=>{ev.preventDefault();const i=$('#wdIn'),t=i.value.trim();if(!t)return;i.value='';sendMsg({text:t}).catch(()=>{i.value=t})};
    const sd=$('#wdSend');if(sd)sd.onclick=()=>sendMsg({kind:'outfit',to:partner(),o:WD.draft,st:''}).then(()=>toast(`Đã gửi bộ đồ cho ${nm(partner())} 💌`)).catch(()=>{});
    const rs=$('#wdReset');if(rs)rs.onclick=()=>{WD.draft=outfitOf(partner());re()};
    b.querySelectorAll('[data-wok]').forEach(x=>x.onclick=()=>{const msg=(S.wchat||[]).find(z=>z.id===x.dataset.wok);if(!msg)return;
      setState({outfit:{[S.me]:{...outfitOf(S.me),...msg.o}}},{silent:true});S.B.doc('wchat/'+msg.id).update({st:'ok'}).catch(()=>{});
      sendMsg({text:'Mặc rồi nè ✨ Đẹp không?'}).catch(()=>{});showBub(LV.me||{},'✨',2000);toast('Đã thay đồ 👗');re()});
    b.querySelectorAll('[data-wno]').forEach(x=>x.onclick=()=>{S.B.doc('wchat/'+x.dataset.wno).update({st:'no'}).catch(()=>{});re()});
    b.querySelectorAll('[data-wear]').forEach(x=>x.onclick=()=>{const st=((S.state.sets||{})[S.me]||[])[+x.dataset.wear];if(st){setState({outfit:{[S.me]:{...outfitOf(S.me),...st.o}}},{silent:true});toast('Đã thay: '+st.n);re()}});
    b.querySelectorAll('[data-delset]').forEach(x=>x.onclick=()=>{const sets=[...(((S.state.sets||{})[S.me])||[])];sets.splice(+x.dataset.delset,1);setState({sets:{[S.me]:sets}},{silent:true});re()});
    const fs=$('#fSet2');if(fs)fs.onsubmit=ev=>{ev.preventDefault();const sets=[...(((S.state.sets||{})[S.me])||[])];if(sets.length>=6){toast('Tối đa 6 bộ — xóa bớt một bộ nhé');return}
      sets.push({n:$('#setName').value.trim()||'Bộ '+(sets.length+1),o:outfitOf(S.me)});setState({sets:{[S.me]:sets}},{silent:true});toast('Đã lưu bộ đồ ⭐');re()};
    const fn=$('#fName');if(fn){const hint=()=>{$('#wdHint').textContent=$('#wdShow').checked?`${nm(partner())} sẽ thấy: “${nm(S.me)} gọi bạn là ${$('#wdNick').value.trim()||'…'}”.`:`Biệt danh chỉ hiện trên máy của bạn${S.mode==='artifact'?' (lưu riêng trong tài khoản của bạn)':''} — ${nm(partner())} không thấy.`};
      hint();$('#wdShow').onchange=hint;$('#wdNick').oninput=hint;
      fn.onsubmit=ev=>{ev.preventDefault();const cn=$('#wdCn').value.trim(),nk=$('#wdNick').value.trim(),show=$('#wdShow').checked;
        setState({charName:{[S.me]:cn},nick:{[S.me]:show?nk:''}},{silent:true});savePrivNick(show?'':nk);toast('Đã lưu tên & biệt danh 🏷️');re()}}
  };
  S.wdRefresh=()=>{const st=$('#wdStage');if(!st)return;st.innerHTML=stage();const m=$('#wdMsgs');if(m){const atEnd=m.scrollHeight-m.scrollTop-m.clientHeight<40;m.innerHTML=msgs();if(atEnd)m.scrollTop=m.scrollHeight;
      m.querySelectorAll('[data-wok],[data-wno]').length&&bindChatBtns()}ls.set('readW',Math.max(0,...(S.wchat||[]).map(x=>x.t||0)));updW()};
  const bindChatBtns=()=>{const b=$('#sheetBody');if(b)bind(b)};
  openSheet('Phòng thay đồ 👗','',b=>{b.innerHTML=body();bind(b)});
}

