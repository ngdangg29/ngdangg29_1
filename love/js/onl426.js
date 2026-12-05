/* ================= 4.26: 🎭 Tương tác khi chơi online (Đấu trường đôi) =================
   Nút 🎭 trên thanh trò chơi (chỉ khi chơi online hai máy):
   - Thả cảm xúc: emoji bay lớn trên màn hình CẢ HAI người (😂 😍 😘 😮 😤 👏 🔥 💗).
   - 👉 Nhắc lượt: máy người ấy rung + báo “đến lượt bạn kìa”.
   - 🏆 Chuỗi trận Bo3/Bo5/Bo7: mời → người ấy đồng ý → đếm thắng, ai đủ trước thành 👑 vô địch chuỗi.
   - 🎯 Kèo người thua: chọn (hoặc tự viết) việc người thua phải làm; hết ván hiện lên cho cả hai.
   - 🤝 Xin hoà (người ấy đồng ý) · 🏳️ Đầu hàng.
   - 🏅 Đối đầu: thành tích hai đứa theo từng trò (lưu chung, máy chủ ván ghi một lần). */
const OL6={bo:0,bw:{},dare:'',ask:null,wseen:false,rxT:0,ndT:0,id:''};
const OL6_E=['😂','😍','😘','😮','😤','👏','🔥','💗'];
const OL6_D=['Thơm má người thắng 😘','Khen người thắng 3 câu thật ngọt 💐','Đấm lưng 5 phút 💆','Đãi trà sữa 🧋','Hát tặng một bài 🎤','Rửa bát tối nay 🍽️','Gửi ảnh xấu nhất của mình 🤪','Làm theo 1 yêu cầu của người thắng 👑'];
function ol6On(){return typeof AR!=='undefined'&&AR.on&&!AR.local&&!!AR.s&&!!document.getElementById('ar419')}
function ol6Tx(o){if(!ol6On())return;arTx({t:'o6',id:AR.id,o})}
function ol6Pt(){return partner()}
/* ---------- nhận ---------- */
(function(){const _r=arRx;arRx=function(m){if(m&&m.t==='o6'&&m.o){if(ol6On()&&m.id===AR.id)try{ol6Got(m.o)}catch(e){console.warn('ol6',e)}return}return _r.apply(this,arguments)}})();
function ol6Got(o){const pn=arNm(ol6Pt());
  if(o.k==='rx')ol6Burst(o.e,ol6Pt());
  else if(o.k==='nd'){try{haptic&&haptic([30,60,30]);sfx('msg')}catch(e){}ol6Toast(`👉 ${pn} nhắc: đến lượt bạn kìa!`)}
  else if(o.k==='of')ol6Ask(o);
  else if(o.k==='ok'){ol6Agree(o.kind,o.v);ol6Toast(`✅ ${pn} đã đồng ý ${ol6Name(o.kind,o.v)}`)}
  else if(o.k==='no')ol6Toast(`🙅 ${pn} chưa đồng ý ${ol6Name(o.kind,o.v)}`);
  else if(o.k==='rs'){if(AR.host)ol6End(S.me);ol6Toast(`🏳️ ${pn} đã đầu hàng`)}
  else if(o.k==='dd')ol6Toast(`✅ ${pn} đã làm kèo: ${o.v}`)}
function ol6Name(k,v){return k==='bo'?'đấu chuỗi Bo'+v:k==='dare'?'kèo “'+v+'”':k==='draw'?'hoà ván này':''}
/* ---------- gửi lời mời / đồng ý ---------- */
function ol6Offer(kind,v){if(!ol6On())return;if((kind==='draw')&&AR.s.win)return ol6Toast('Ván đã xong rồi');ol6Tx({k:'of',kind,v});ol6Toast(`📨 Đã mời ${arNm(ol6Pt())}: ${ol6Name(kind,v)}`);ol6Close()}
function ol6Ask(o){const el=document.getElementById('ar419');if(!el)return;el.querySelector('.ol6-ask')?.remove();const d=document.createElement('div');d.className='ol6-ask';
  d.innerHTML=`<div><b>${esc(arNm(ol6Pt()))}</b> rủ: ${esc(ol6Name(o.kind,o.v))}</div><div class="row"><button class="btn sm" data-a="1">👌 Đồng ý</button><button class="btn ghost sm" data-a="0">Thôi</button></div>`;
  d.onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;e.stopPropagation();const ok=b.dataset.a==='1';ol6Tx({k:ok?'ok':'no',kind:o.kind,v:o.v});if(ok)ol6Agree(o.kind,o.v);d.remove()};
  el.appendChild(d);try{sfx('msg');haptic&&haptic(15)}catch(e){}setTimeout(()=>d.remove(),25000)}
function ol6Agree(kind,v){if(kind==='bo'){OL6.bo=v;OL6.bw={}}else if(kind==='dare')OL6.dare=String(v).slice(0,80);else if(kind==='draw'){if(AR.host&&!AR.s.win)ol6End('draw')}ol6Bar()}
/* kết thúc ván do hoà/đầu hàng (chỉ máy chủ ván) */
function ol6End(w){if(!AR.host||!AR.s||AR.s.win)return;AR.s={...AR.s,win:w};arSync();AR.dirty=true;try{arPaint()}catch(e){}try{arDone()}catch(e){}}
function ol6Resign(){if(!ol6On()||AR.s.win)return;if(AR.host)ol6End(ol6Pt());ol6Tx({k:'rs'});ol6Close()}
/* ---------- cảm xúc bay ---------- */
function ol6Rx(e){const n=Date.now();if(n-OL6.rxT<600)return;OL6.rxT=n;ol6Tx({k:'rx',e});ol6Burst(e,S.me)}
function ol6Burst(e,who){const el=document.getElementById('ar419');if(!el)return;let f=el.querySelector('.ol6-fx');if(!f){f=document.createElement('div');f.className='ol6-fx';el.appendChild(f)}
  const me=who===S.me;for(let i=0;i<5;i++){const s=document.createElement('span');s.textContent=e;s.style.left=(me?12:58)+Math.random()*28+'%';s.style.animationDelay=(i*.12)+'s';s.style.fontSize=(30+Math.random()*26)+'px';f.appendChild(s);setTimeout(()=>s.remove(),2400)}
  const t=document.createElement('b');t.className='ol6-who '+(me?'me':'pt');t.textContent=arNm(who)+' '+e;f.appendChild(t);setTimeout(()=>t.remove(),1800);try{haptic&&haptic(8)}catch(x){}}
function ol6Nudge(){const n=Date.now();if(n-OL6.ndT<5000)return ol6Toast('Vừa nhắc rồi — đợi chút nha');OL6.ndT=n;ol6Tx({k:'nd'});ol6Toast('👉 Đã nhắc '+arNm(ol6Pt()));ol6Close()}
function ol6Toast(t){const el=document.getElementById('ar419');if(!el){toast(t);return}let d=el.querySelector('.ol6-tt');if(!d){d=document.createElement('div');d.className='ol6-tt';el.appendChild(d)}d.textContent=t;d.classList.remove('out');clearTimeout(d._t);d._t=setTimeout(()=>d.classList.add('out'),2600)}
/* ---------- kết quả ván: chuỗi, kèo, đối đầu ---------- */
setInterval(()=>{if(!ol6On()){OL6.wseen=false;return}if(OL6.id!==AR.id){OL6.id=AR.id;if(OL6.gk!==AR.g.k){OL6.bo=0;OL6.bw={}}OL6.gk=AR.g.k;OL6.dare='';OL6.wseen=!!AR.s.win;ol6Bar();return}
  const w=AR.s.win;if(w&&!OL6.wseen){OL6.wseen=true;ol6Done(w)}else if(!w)OL6.wseen=false},250);
function ol6Done(w){const msgs=[];
  if(AR.host&&S.state){try{const k=AR.g.k,cur=((S.state.h2h6||{})[k])||{},key=w==='draw'?'d':w;setState({h2h6:{[k]:{[key]:(cur[key]||0)+1,t:Date.now()}}},{silent:true})}catch(e){}}
  if(OL6.dare&&w!=='draw'){const lo=w===S.me?ol6Pt():S.me;msgs.push({e:'🎯',h:`${arNm(lo)} thua — phải:`,t:OL6.dare,me:lo===S.me});OL6.dare=''}
  if(OL6.bo&&w!=='draw'){OL6.bw[w]=(OL6.bw[w]||0)+1;const need=Math.ceil(OL6.bo/2);if(OL6.bw[w]>=need){const a=OL6.bw[S.me]||0,b=OL6.bw[ol6Pt()]||0;msgs.push({e:'👑',h:`${arNm(w)} vô địch chuỗi Bo${OL6.bo}!`,t:`Tỉ số ${arNm(S.me)} ${a} – ${b} ${arNm(ol6Pt())}`});OL6.bo=0;OL6.bw={}}}
  ol6Bar();if(msgs.length)setTimeout(()=>ol6Res(msgs),900)}
function ol6Res(L){const el=document.getElementById('ar419');if(!el)return;el.querySelector('.ol6-res')?.remove();const d=document.createElement('div');d.className='ol6-res';
  d.innerHTML=L.map(x=>`<div class="ol6-ri"><div class="ol6-re">${x.e}</div><b>${esc(x.h)}</b><div>${esc(x.t)}</div>${x.me?'<button class="btn sm" data-dd="1">✅ Mình làm rồi nha</button>':''}</div>`).join('')+'<button class="btn ghost sm" data-x="1">Đóng</button>';
  d.onclick=e=>{const b=e.target.closest('[data-dd],[data-x]');if(!b)return;e.stopPropagation();if(b.dataset.dd){const t=L.find(x=>x.me);if(t)ol6Tx({k:'dd',v:t.t});ol6Toast('💗 Đã báo người ấy')}d.remove()};
  el.appendChild(d);try{sfx('fanfare')}catch(e){}}
function ol6H2H(k){const c=((S.state&&S.state.h2h6)||{})[k]||{};return {a:c[S.me]||0,b:c[ol6Pt()]||0,d:c.d||0}}
function ol6Bar(){const el=document.getElementById('ar419');if(!el||AR.local)return;let b=el.querySelector('.ol6-st');const sc=el.querySelector('#arSc');if(!b&&sc){b=document.createElement('div');b.className='ol6-st';sc.after(b)}if(!b)return;
  const p=[];if(OL6.bo)p.push(`🏆 Bo${OL6.bo}: ${esc(arNm(S.me))} ${OL6.bw[S.me]||0} – ${OL6.bw[ol6Pt()]||0} ${esc(arNm(ol6Pt()))}`);if(OL6.dare)p.push(`🎯 Thua phải: ${esc(OL6.dare)}`);
  const h=b.innerHTML,nh=p.map(x=>`<span>${x}</span>`).join('');if(h!==nh)b.innerHTML=nh;b.hidden=!p.length}
/* ---------- bảng 🎭 ---------- */
function ol6Close(){document.querySelector('#ar419 .ol6-pn')?.remove()}
function ol6Open(){const el=document.getElementById('ar419');if(!el)return;if(el.querySelector('.ol6-pn'))return ol6Close();const g=AR.g,h=ol6H2H(g.k),myTurn=AR.s&&AR.s.turn===S.me,rt=typeof arIsRT==='function'&&arIsRT(g);
  const d=document.createElement('div');d.className='ol6-pn';
  d.innerHTML=`<div class="ol6-er">${OL6_E.map(e=>`<button data-rx="${e}">${e}</button>`).join('')}</div>
    <div class="ol6-g">${rt?'':`<button class="btn ghost sm" data-o="nd" ${myTurn?'disabled':''}>👉 Nhắc lượt</button>`}<button class="btn ghost sm" data-o="draw" ${AR.s.win?'disabled':''}>🤝 Xin hoà</button><button class="btn ghost sm" data-o="rs" ${AR.s.win?'disabled':''}>🏳️ Đầu hàng</button></div>
    <div class="lbl">🏆 Đấu chuỗi ${OL6.bo?`(đang Bo${OL6.bo})`:''}</div><div class="g-chips">${[3,5,7].map(n=>`<button class="chip ${OL6.bo===n?'on':''}" data-bo="${n}">Bo${n}</button>`).join('')}</div>
    <div class="lbl">🎯 Kèo người thua ${OL6.dare?'(đang có kèo)':''}</div><div class="g-chips">${OL6_D.map((t,i)=>`<button class="chip" data-dr="${i}">${esc(t)}</button>`).join('')}</div>
    <form class="row ol6-f"><input maxlength="80" placeholder="Tự viết kèo…" id="ol6In"><button class="btn sm" type="submit">Rủ</button></form>
    <div class="ol6-h">🏅 Đối đầu ${esc(g.n)}: <b>${esc(arNm(S.me))} ${h.a}</b> – <b>${h.b} ${esc(arNm(ol6Pt()))}</b>${h.d?` · hoà ${h.d}`:''} <button class="btn ghost sm" data-o="all">Tất cả trò</button></div>`;
  d.addEventListener('click',e=>{e.stopPropagation();const x=e.target.closest('[data-rx],[data-o],[data-bo],[data-dr]');if(!x)return;
    if(x.dataset.rx)return ol6Rx(x.dataset.rx);if(x.dataset.bo)return ol6Offer('bo',+x.dataset.bo);if(x.dataset.dr)return ol6Offer('dare',OL6_D[+x.dataset.dr]);
    const k=x.dataset.o;if(k==='nd')ol6Nudge();else if(k==='draw')ol6Offer('draw',1);else if(k==='rs'){if(x.dataset.c!=='1'){x.dataset.c='1';x.textContent='Chắc chưa? Bấm lần nữa';return}ol6Resign()}else if(k==='all'){ol6Close();openH2H426()}});
  d.querySelector('.ol6-f').onsubmit=e=>{e.preventDefault();const v=d.querySelector('#ol6In').value.trim();if(v)ol6Offer('dare',v)};
  el.appendChild(d)}
function openH2H426(){const H=(S.state&&S.state.h2h6)||{},A=S.me,B=partner();let ta=0,tb=0,td=0;
  const rows=Object.entries(H).map(([k,c])=>{const g=typeof arDef==='function'&&arDef(k);if(!g)return null;const a=c[A]||0,b=c[B]||0,d=c.d||0;ta+=a;tb+=b;td+=d;return {g,a,b,d,t:c.t||0}}).filter(Boolean).sort((x,y)=>(y.a+y.b+y.d)-(x.a+x.b+x.d));
  openSheet('🏅 Đối đầu của hai đứa',`<div class="ol6-tot"><div><b>${ta}</b><small>${esc(nm(A))}</small></div><div class="vs">VS</div><div><b>${tb}</b><small>${esc(nm(B))}</small></div></div><div class="mu sm" style="text-align:center">Hoà ${td} · ${rows.length} trò đã chơi online</div>
    ${rows.length?`<div class="pr-list">${rows.map(r=>`<div class="pr-row ol6-hr"><span style="font-size:22px">${r.g.e}</span><div class="sp"><b class="sm">${esc(r.g.n)}</b><div class="ol6-hb"><i style="width:${Math.round(100*r.a/Math.max(1,r.a+r.b))}%"></i></div></div><span class="sm"><b>${r.a}</b> – <b>${r.b}</b>${r.d?` · ${r.d}🤝`:''}</span></div>`).join('')}</div>`:'<p class="mu">Chưa có ván online nào — rủ người ấy chơi đi!</p>'}`)}
/* gắn nút 🎭 */
(function(){const _u=arUI;arUI=function(){const r=_u.apply(this,arguments);try{const el=document.getElementById('ar419');if(el&&!AR.local){const hd=el.querySelector('.ar-hd'),hp=hd.querySelector('[data-ar=help]');
  const b=document.createElement('button');b.dataset.ar='ol6';b.setAttribute('aria-label','Tương tác: cảm xúc, nhắc lượt, đấu chuỗi, kèo');b.textContent='🎭';b.addEventListener('click',e=>{e.stopPropagation();ol6Open()});hd.insertBefore(b,hp);ol6Bar()}}catch(e){}return r}})();
document.addEventListener('pointerdown',e=>{const p=document.querySelector('#ar419 .ol6-pn');if(p&&!p.contains(e.target)&&!e.target.closest('[data-ar=ol6]'))p.remove()},true);
(function(){if(typeof searchIndex!=='function')return;const _s=searchIndex;searchIndex=function(){const L=_s();L.push({e:'🏅',n:'Đối đầu: thành tích hai đứa trong trò chơi online',k:norm44('doi dau thanh tich thang thua tro choi online dau truong'),f:openH2H426});return L}})();
