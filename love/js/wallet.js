/* ================= 3.3: Đặt tên thú cưng · Ví riêng & chuyển khoản cho người ấy =================
   - Quỹ chung = S.state.coins (dùng mua sắm như cũ). Mỗi người có thêm ví riêng S.state.wallet[A|B].
   - Chuyển khoản: từ Quỹ chung hoặc Ví của mình → Ví người ấy, kèm lời nhắn; lịch sử S.state.tx (30 giao dịch).
   - Người nhận được báo ngay; có thể nạp ví riêng vào Quỹ chung để tiêu. */
function wal(w){return Math.max(0,((S.state.wallet||{})[w])||0)}
function fmtXu(n){return (n||0).toLocaleString('vi-VN')}
function txList(){try{const t=S.state.tx;return Array.isArray(t)?t:[]}catch(e){return []}}
function doTransfer(src,amt,msg){
  amt=Math.floor(+amt||0);const me=S.me,pt=partner();
  if(amt<1){toast('Nhập số xu muốn chuyển');return false}
  const have=src==='pool'?(S.state.coins||0):wal(me);
  if(amt>have){toast(`Không đủ xu — ${src==='pool'?'Quỹ chung':'Ví của bạn'} còn ${fmtXu(have)} 🪙`);return false}
  const tx={id:uid(),from:me,to:pt,src,amt,msg:(msg||'').slice(0,80),t:Date.now()};
  const patch={wallet:{[pt]:wal(pt)+amt},tx:[tx,...txList()].slice(0,30)};
  if(src==='pool')patch.coins=(S.state.coins||0)-amt;else patch.wallet[me]=wal(me)-amt;
  setState(patch);renderTop();
  sendNote(`💸 Đã chuyển ${fmtXu(amt)} 🪙 vào ví của ${nm(pt)}${tx.msg?' — “'+tx.msg+'”':''}`);
  try{sfx('coin')}catch(e){}
  return true}
function walToPool(amt){amt=Math.floor(+amt||0);const me=S.me;if(amt<1||amt>wal(me)){toast('Số xu không hợp lệ');return}
  setState({wallet:{[me]:wal(me)-amt},coins:(S.state.coins||0)+amt,tx:[{id:uid(),from:me,to:'pool',src:'wallet',amt,t:Date.now()},...txList()].slice(0,30)});renderTop();toast(`🏦 Đã nạp ${fmtXu(amt)} 🪙 vào Quỹ chung`)}
function openWallet(tab){
  const me=S.me,pt=partner(),E=S.state.emoji||{};
  const hist=txList().slice(0,12).map(x=>{const d=new Date(x.t).toLocaleString('vi-VN',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
    const txt=x.to==='pool'?`${nm(x.from)} nạp vào Quỹ chung`:`${nm(x.from)} → ${nm(x.to)}${x.src==='pool'?' (từ Quỹ chung)':''}`;
    const sign=x.to===me?'+':x.from===me&&x.to!=='pool'?'−':'';
    return `<div class="row" style="gap:8px;padding:6px 0;border-bottom:1px dashed var(--line,#eee)"><div class="sp"><b class="sm">${esc(txt)}</b>${x.msg?`<div class="mu sm">“${esc(x.msg)}”</div>`:''}<div class="mu sm">${d}</div></div><b style="color:${sign==='+'?'var(--mint,#2a9)':sign==='−'?'var(--rose,#e57)':'inherit'}">${sign}${fmtXu(x.amt)} 🪙</b></div>`}).join('')||'<p class="mu sm">Chưa có giao dịch nào.</p>';
  const html=`<div class="row" style="gap:8px;flex-wrap:wrap">
      <div class="card" style="flex:1;min-width:120px;padding:10px"><div class="mu sm">🏦 Quỹ chung</div><b style="font-size:20px">${fmtXu(S.state.coins)} 🪙</b></div>
      <div class="card" style="flex:1;min-width:120px;padding:10px"><div class="mu sm">${E[me]||'👛'} Ví của ${esc(nm(me))}</div><b style="font-size:20px">${fmtXu(wal(me))} 🪙</b></div>
      <div class="card" style="flex:1;min-width:120px;padding:10px"><div class="mu sm">${E[pt]||'👛'} Ví của ${esc(nm(pt))}</div><b style="font-size:20px">${fmtXu(wal(pt))} 🪙</b></div></div>
    <h3 style="margin:12px 0 6px">💸 Chuyển khoản cho ${esc(nm(pt))}</h3>
    <div class="field"><label for="txSrc">Chuyển từ</label><select id="txSrc"><option value="pool">🏦 Quỹ chung (${fmtXu(S.state.coins)})</option><option value="wallet" ${tab==='wallet'?'selected':''}>👛 Ví của tôi (${fmtXu(wal(me))})</option></select></div>
    <div class="field"><label for="txAmt">Số xu</label><input id="txAmt" type="number" inputmode="numeric" min="1" placeholder="Ví dụ: 5000"></div>
    <div class="row" style="gap:6px;flex-wrap:wrap">${[500,1000,5000,10000,50000].map(v=>`<button class="btn ghost sm" data-amt="${v}">${fmtXu(v)}</button>`).join('')}<button class="btn ghost sm" data-amt="all">Tất cả</button></div>
    <div class="field"><label for="txMsg">Lời nhắn (không bắt buộc)</label><input id="txMsg" maxlength="80" placeholder="Ví dụ: Lì xì cho vợ yêu 💕"></div>
    <button class="btn" id="txGo" style="width:100%">💸 Chuyển ngay</button>
    ${wal(me)>0?`<div class="row" style="gap:6px;margin-top:8px"><span class="mu sm sp">Ví riêng của bạn: ${fmtXu(wal(me))} 🪙</span><button class="btn ghost sm" id="txPool">🏦 Nạp hết vào Quỹ chung</button></div>`:''}
    <h3 style="margin:14px 0 4px">🧾 Lịch sử</h3>${hist}
    <p class="mu sm">Quỹ chung dùng để mua sắm, nâng cấp nhà. Ví riêng là tiền “để dành” của mỗi người — muốn tiêu thì nạp vào Quỹ chung.</p>`;
  openSheet('👛 Ví & chuyển khoản',html,()=>{
    document.querySelectorAll('.sheet [data-amt]').forEach(b=>b.onclick=()=>{const src=$('#txSrc').value;$('#txAmt').value=b.dataset.amt==='all'?(src==='pool'?(S.state.coins||0):wal(me)):b.dataset.amt});
    $('#txGo').onclick=()=>{const src=$('#txSrc').value,amt=$('#txAmt').value;if(doTransfer(src,amt,$('#txMsg').value)){toast(`✅ Đã chuyển ${fmtXu(Math.floor(+amt))} 🪙 cho ${nm(pt)}`);closeSheet();setTimeout(()=>openWallet(),80)}};
    const tp=$('#txPool');if(tp)tp.onclick=()=>{walToPool(wal(me));closeSheet();setTimeout(()=>openWallet(),80)}})}
/* nhận tiền: báo khi có giao dịch mới gửi tới mình */
let txSeenT=0;
setInterval(()=>{if(!S.state||!S.me)return;const l=txList();const last=+ls.get('txSeen',0);if(!last){ls.set('txSeen',l[0]?l[0].t:Date.now());return}
  const nw=l.filter(x=>x.to===S.me&&x.t>last);if(!nw.length)return;ls.set('txSeen',Math.max(...nw.map(x=>x.t)));
  const sum=nw.reduce((a,x)=>a+x.amt,0),m=nw.find(x=>x.msg);toast(`💸 ${nm(partner())} vừa chuyển cho bạn ${fmtXu(sum)} 🪙${m?' — “'+m.msg+'”':''}`);
  try{notify('Ting ting 💸',`${nm(partner())} chuyển ${fmtXu(sum)} xu vào ví của bạn`)}catch(e){}try{sfx('coin')}catch(e){}},2500);
/* bấm vào số xu trên thanh đầu → mở ví */
(function(){const c=document.getElementById('coins');const pill=c&&c.closest('.coin');if(pill){pill.style.cursor='pointer';pill.title='Ví & chuyển khoản';pill.setAttribute('role','button');pill.onclick=()=>openWallet()}})();
/* menu ⋯ trong 3D: thêm Ví */
(function(){const _h=hud;hud=function(k,e){_h(k,e);if(k!=='more')return;const g=document.querySelector('.sheet .ixg');if(!g)return;const bt=document.createElement('button');bt.className='btn ghost';bt.innerHTML='<b style="font-size:26px">👛</b>Ví & chuyển khoản';bt.onclick=()=>{closeSheet();setTimeout(openWallet,60)};g.prepend(bt)}})();

/* ---------- đặt / đổi tên thú cưng ---------- */
function renamePet(id){const p=(S.state.pets||[]).find(x=>x.id===id);if(!p)return;
  openSheet('✏️ Đặt tên cho bé',`<div class="field"><label for="petNew">Tên mới cho ${esc(p.name)}</label><input id="petNew" maxlength="16" value="${esc(p.name)}"></div><button class="btn" id="petSave" style="width:100%">💾 Lưu tên</button>`,()=>{
    const i=$('#petNew');setTimeout(()=>{try{i.focus();i.select()}catch(e){}},80);
    const save=()=>{const n=i.value.trim().slice(0,16);if(!n){toast('Tên không được để trống');return}if(n===p.name){closeSheet();return}
      setState({pets:S.state.pets.map(x=>x.id===id?{...x,name:n}:x)});sendNote(`🐾 Đã đổi tên ${p.name} thành “${n}”`);toast(`🐾 Từ giờ bé tên là ${n}!`);closeSheet();try{requestRender()}catch(e){}};
    $('#petSave').onclick=save;i.onkeydown=ev=>{if(ev.key==='Enter')save()}})}
(function(){const _v=viewPets;viewPets=function(m){_v(m);m.querySelectorAll('.pet').forEach(el=>{const b=el.querySelector('[data-pat]'),h=el.querySelector('h3');if(!b||!h||el.querySelector('[data-rename]'))return;
  const r=document.createElement('button');r.className='btn ghost sm';r.dataset.rename=b.dataset.pat;r.textContent='✏️ Đổi tên';r.style.padding='4px 8px';r.onclick=()=>renamePet(b.dataset.pat);h.after(r)})}})();
