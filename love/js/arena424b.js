/* ================= 4.24 (B): 10 trò bài, xúc xắc & đố MỚI =================
   Bầu cua · Tiến lên đôi · Bài cào · Chẵn lẻ bi · Đấu giá bí mật · Xúc xắc nói dối · Xếp chữ · Hiểu nhau không · Đố vui nhanh · Đua Sudoku */
const DIE6='⚀⚁⚂⚃⚄⚅';
const sum4=o=>Object.values(o||{}).reduce((a,b)=>a+(+b||0),0);

/* 1. Bầu cua */
const BCU=['🦌','🍐','🐓','🐟','🦀','🦐'],BCUN=['Nai','Bầu','Gà','Cá','Cua','Tôm'];
arReg({k:'baucua',n:'Bầu cua',e:'🦀',cat:'card',online:1,desc:'Mỗi người 100 xu ảo. Mỗi ván cả hai bí mật đặt cược vào 6 linh vật (mỗi lần chạm +10 xu) rồi bấm Chốt. Khi cả hai đã chốt, lắc 3 xúc xắc: linh vật ra bao nhiêu mặt thì ăn gấp bấy nhiêu lần tiền cược, không ra thì mất cược. Hết số ván (hoặc một người cháy túi), ai nhiều xu hơn thắng.',
  dims:[{k:'rd',l:'Số ván',o:[[5,'5 ván'],[8,'8 ván'],[12,'12 ván']]}],init:(p,r,a,b)=>({ch:{[a]:100,[b]:100},bet:{[a]:{},[b]:{}},lk:{},rd:0,d:[],res:'',lb:null,pl:[a,b],win:''}),
  act(s,a,w){if(s.win||s.lk[w]||!s.pl.includes(w))return null;s=arCl(s);const B=s.bet[w];
    if(a.b!=null){if(!(a.b>=0&&a.b<6)||sum4(B)+10>s.ch[w])return null;B[a.b]=(B[a.b]||0)+10}
    else if(a.c){s.bet[w]={}}
    else if(a.l){if(!sum4(B))return null;s.lk[w]=1;if(s.pl.every(x=>s.lk[x])){const d=[0,0,0].map(()=>Math.floor(Math.random()*6));s.d=d;const R=[];
      s.pl.forEach(x=>{let net=0;Object.entries(s.bet[x]).forEach(([k,v])=>{const c=d.filter(z=>z===+k).length;net+=c?v*c:-v});s.ch[x]+=net;R.push(`${arNm(x)} ${net>=0?'+':''}${net}`)});
      s.res=R.join(' · ');s.rd++;s.lb=s.bet;s.bet={[s.pl[0]]:{},[s.pl[1]]:{}};s.lk={};if(s.pl.some(x=>s.ch[x]<=0)||s.rd>=AR.p.rd)arCmp(s,s.ch[s.pl[0]],s.ch[s.pl[1]])}}
    else return null;return s},
  mask(s,fw){const m=arCl(s),o=arOth(s,fw);m.bet[o]={'?':sum4(s.bet[o])};return m},
  msg(s,me){return `Ván ${Math.min(s.rd+1,AR.p.rd)}/${AR.p.rd} · 💰 ${arNm(s.pl[0])} ${s.ch[s.pl[0]]} · ${arNm(s.pl[1])} ${s.ch[s.pl[1]]}${s.res?' — '+s.res:''}`},
  view(el,s,me){const B=s.bet[me]||{},o=arOth(s,me),lk=s.lk[me];
    el.innerHTML=`<div class="bc"><div class="bc-d">${s.d.length?s.d.map(i=>`<span>${BCU[i]}</span>`).join(''):'<span>🎲</span><span>🎲</span><span>🎲</span>'}</div>
      <div class="bc-g">${BCU.map((e,i)=>`<button data-b="${i}" ${lk||s.win?'disabled':''} class="${s.d.includes(i)&&!sum4(B)?'hit':''}"><b>${e}</b><small>${BCUN[i]}</small>${B[i]?`<i>${B[i]}</i>`:''}</button>`).join('')}</div>
      <div class="mu sm">Bạn cược <b>${sum4(B)}</b>/${s.ch[me]} xu · ${esc(arNm(o))}: ${s.lk[o]?'✅ đã chốt':'đang đặt…'}</div>
      ${lk?'<div class="mu">⏳ Chờ người ấy chốt cược…</div>':`<div class="row" style="gap:8px;justify-content:center"><button class="btn ghost" id="bcC">🧹 Xoá cược</button><button class="btn" id="bcL" ${sum4(B)?'':'disabled'}>✅ Chốt &amp; lắc</button></div>`}</div>`;
    el.querySelectorAll('[data-b]').forEach(x=>x.onclick=()=>arAct({b:+x.dataset.b}));const c=el.querySelector('#bcC');if(c)c.onclick=()=>arAct({c:1});const l=el.querySelector('#bcL');if(l)l.onclick=()=>arAct({l:1})}});

/* 2. Tiến lên đôi */
const TLR=['3','4','5','6','7','8','9','10','J','Q','K','A','2'],TLS=['♠','♣','♦','♥'];
function tlCombo(c){c=[...c].sort((a,b)=>a-b);const n=c.length,r=c.map(x=>x>>2),top=c[n-1];if(!n)return null;if(n===1)return {t:'1',top};
  if(r.every(x=>x===r[0]))return n<=4?{t:['','1','2','3','4'][n],top}:null;
  if(n>=3&&r[n-1]<12&&r.every((x,i)=>!i||x===r[i-1]+1))return {t:'s'+n,top};
  if(n>=6&&n%2===0&&r[n-1]<12){let ok=true;for(let i=0;i<n;i+=2){if(r[i]!==r[i+1]||(i&&r[i]!==r[i-2]+1)){ok=false;break}}if(ok)return {t:'d'+n,top}}return null}
function tlBeat(c,t){if(!t)return true;if(c.t===t.t)return c.top>t.top;const two=t.top>>2===12;
  if(t.t==='1'&&two)return ['4','d6','d8'].includes(c.t);if(t.t==='2'&&two)return ['4','d8'].includes(c.t);if(t.t==='d6')return ['4','d8'].includes(c.t);if(t.t==='4')return c.t==='d8';return false}
const tlCard=(id,sel)=>id<0?'<span class="cd bk">🂠</span>':`<span class="cd ${(id&3)>=2?'red':''} ${sel?'up':''}" data-c="${id}">${TLR[id>>2]}<i>${TLS[id&3]}</i></span>`;
arReg({k:'tienlen',n:'Tiến lên đôi',e:'🃏',cat:'card',online:1,desc:'Mỗi người 13 lá. Thứ tự: 3 < 4 < … < K < A < 2, chất ♠ < ♣ < ♦ < ♥. Đánh lá lẻ, đôi, sám (3 lá), sảnh (≥3 lá liên tiếp, không có 2), đôi thông (≥3 đôi liên tiếp) hoặc tứ quý; phải đánh cùng kiểu và lớn hơn bài trên bàn. Chặt heo: 3 đôi thông/tứ quý chặt 2, tứ quý chặt đôi 2… Bỏ lượt thì người kia được ra bài mới. Ai hết bài trước thắng.',
  dims:[],init:(p,r,a,b)=>{const D=[...Array(52).keys()];for(let i=51;i>0;i--){const j=Math.floor(r()*(i+1));[D[i],D[j]]=[D[j],D[i]]}const h={[a]:D.slice(0,13).sort((x,y)=>x-y),[b]:D.slice(13,26).sort((x,y)=>x-y)};
    return {h,tb:null,pl:[a,b],turn:Math.min(...h[a])<Math.min(...h[b])?a:b,win:'',last:''}},
  act(s,a,w){if(!arMy(s,w))return null;
    if(a.pass){if(!s.tb)return null;s=arCl(s);s.tb=null;s.last=`${arNm(w)} bỏ lượt`;s.turn=arOth(s,w);return s}
    const c=a.p;if(!Array.isArray(c)||!c.length||new Set(c).size!==c.length||!c.every(x=>s.h[w].includes(x)))return null;const cb=tlCombo(c);if(!cb||!tlBeat(cb,s.tb))return null;
    s=arCl(s);s.h[w]=s.h[w].filter(x=>!c.includes(x));s.tb={c:[...c].sort((x,y)=>x-y),...cb,by:w};s.last='';if(!s.h[w].length){arWin(s,w);return s}s.turn=arOth(s,w);return s},
  mask(s,fw){const m=arCl(s),o=arOth(s,fw);if(!s.win)m.h[o]=s.h[o].map(()=>-1);return m},
  msg(s,me){const o=arOth(s,me);return `${esc(arNm(o))} còn ${s.h[o].length} lá — ${arMy(s,me)?(s.tb?'👉 chặn hoặc bỏ lượt':'👉 bạn được ra bài mới'):'lượt '+arNm(s.turn)}${s.last?' · '+s.last:''}`},
  view(el,s,me){const my=arMy(s,me),sel=AR.tl=(AR.tl||[]).filter(x=>(s.h[me]||[]).includes(x)),cb=tlCombo(sel),ok=my&&cb&&tlBeat(cb,s.tb);
    el.innerHTML=`<div class="tlx"><div class="lbl">Bài trên bàn${s.tb?' — '+esc(arNm(s.tb.by)):''}</div><div class="cds">${s.tb?s.tb.c.map(x=>tlCard(x)).join(''):'<span class="mu sm">(trống — ra bài tự do)</span>'}</div>
      <div class="lbl">Bài của bạn (${s.h[me].length} lá) · chạm để chọn</div><div class="cds tl-h">${s.h[me].map(x=>tlCard(x,sel.includes(x))).join('')}</div>
      ${my?`<div class="row" style="gap:8px;justify-content:center"><button class="btn" id="tlP" ${ok?'':'disabled'}>🃏 Đánh${sel.length?' '+sel.length+' lá':''}</button><button class="btn ghost" id="tlS" ${s.tb?'':'disabled'}>🙅 Bỏ lượt</button></div>`:''}</div>`;
    el.querySelectorAll('.tl-h [data-c]').forEach(x=>x.onclick=()=>{const c=+x.dataset.c;AR.tl=sel.includes(c)?sel.filter(y=>y!==c):[...sel,c];AR.dirty=true;arPaint()});
    const p=el.querySelector('#tlP');if(p)p.onclick=()=>{const c=AR.tl;AR.tl=[];arAct({p:c})};const q=el.querySelector('#tlS');if(q)q.onclick=()=>{AR.tl=[];arAct({pass:1})}}});

/* 3. Bài cào (3 cây) */
const caoV=c=>c%13>=9?0:c%13+1,caoF=c=>c%13>=10,caoS=h=>h.every(caoF)?10:h.reduce((a,c)=>a+caoV(c),0)%10,caoN=v=>v===10?'Ba tiên 👑':v===0?'Bù (0 nút)':v+' nút';
function caoDeal(s){const D=[...Array(52).keys()].sort(()=>Math.random()-.5);s.h={[s.pl[0]]:D.slice(0,3),[s.pl[1]]:D.slice(3,6)};s.dk=D.slice(6);s.sw={};s.rv={}}
arReg({k:'cao',n:'Bài cào',e:'🎴',cat:'card',online:1,desc:'Mỗi ván chia 3 lá. Điểm = tổng nút lấy hàng đơn vị (A = 1, 10/J/Q/K = 0). Ba lá đều là J/Q/K là “Ba tiên” — to nhất. Mỗi ván được đổi 1 lá một lần, rồi bấm Lật. Ai nhiều nút hơn thắng ván; hết số ván, ai thắng nhiều ván hơn thắng chung.',
  dims:[{k:'n',l:'Số ván',o:[[3,'3 ván'],[5,'5 ván'],[7,'7 ván']]}],init:(p,r,a,b)=>{const s={pl:[a,b],pts:{},rd:0,prev:null,win:''};const D=[...Array(52).keys()];for(let i=51;i>0;i--){const j=Math.floor(r()*(i+1));[D[i],D[j]]=[D[j],D[i]]}s.h={[a]:D.slice(0,3),[b]:D.slice(3,6)};s.dk=D.slice(6);s.sw={};s.rv={};return s},
  act(s,a,w){if(s.win||s.rv[w]||!s.pl.includes(w))return null;s=arCl(s);
    if(a.sw!=null){if(s.sw[w]||!(a.sw>=0&&a.sw<3))return null;s.h[w][a.sw]=s.dk.pop();s.sw[w]=1;return s}
    if(!a.rv)return null;s.rv[w]=1;if(s.pl.every(x=>s.rv[x])){const [A,B]=s.pl,va=caoS(s.h[A]),vb=caoS(s.h[B]);const wn=va===vb?'':va>vb?A:B;if(wn)s.pts[wn]=(s.pts[wn]||0)+1;
      s.prev={h:arCl(s.h),v:{[A]:va,[B]:vb},wn};s.rd++;if(s.rd>=AR.p.n)arCmp(s,s.pts[A]||0,s.pts[B]||0);else caoDeal(s)}return s},
  mask(s,fw){const m=arCl(s),o=arOth(s,fw);if(!s.win)m.h[o]=[-1,-1,-1];delete m.dk;return m},
  msg(s,me){return `Ván ${Math.min(s.rd+1,AR.p.n)}/${AR.p.n} · ${arNm(s.pl[0])} ${s.pts[s.pl[0]]||0} – ${s.pts[s.pl[1]]||0} ${arNm(s.pl[1])}`},
  view(el,s,me){const o=arOth(s,me),h=s.h[me]||[],P=s.prev;
    el.innerHTML=`<div class="bj">${P?`<div class="cao-p"><div class="lbl">Ván trước: ${P.wn?'🏆 '+esc(arNm(P.wn))+' thắng':'🤝 Hoà'}</div>${s.pl.map(w=>`<div class="row sm" style="gap:6px;align-items:center"><b style="min-width:70px">${esc(arNm(w))}</b><div class="cds sm">${P.h[w].map(cardH).join('')}</div><span>${caoN(P.v[w])}</span></div>`).join('')}</div>`:''}
      <div class="lbl">Bài của bạn — ${h.includes(-1)?'':caoN(caoS(h))}</div><div class="cds big">${h.map((c,i)=>`<span class="cao-c" data-sw="${i}">${cardH(c)}</span>`).join('')}</div>
      ${s.rv[me]?`<div class="mu">⏳ Đã lật — chờ ${esc(arNm(o))}…</div>`:`<div class="mu sm">${s.sw[me]?'Đã dùng lượt đổi bài':'Chạm 1 lá để đổi (1 lần)'}</div><button class="btn" id="caoR">🃏 Lật bài</button>`}<div class="mu sm">${esc(arNm(o))}: ${s.rv[o]?'✅ đã lật':'đang xem bài…'}</div></div>`;
    if(!s.rv[me]&&!s.sw[me])el.querySelectorAll('[data-sw]').forEach(x=>x.onclick=()=>arAct({sw:+x.dataset.sw}));const r=el.querySelector('#caoR');if(r)r.onclick=()=>arAct({rv:1})}});

/* 4. Chẵn lẻ bi */
arReg({k:'chanle',n:'Chẵn lẻ bi',e:'🔮',cat:'card',online:1,desc:'Mỗi người 10 viên bi. Người giấu bí mật nắm một số bi trong tay; người đoán chọn CHẴN hay LẺ và đặt cược một số bi. Đoán đúng thì lấy số bi đã cược từ người giấu, sai thì mất số đó cho người giấu. Đổi vai liên tục. Ai hết bi trước thua.',
  dims:[],init:(p,r,a,b)=>({m:{[a]:10,[b]:10},hd:a,ph:'hide',hn:0,pl:[a,b],turn:a,win:'',last:'',n:0}),
  act(s,a,w){if(!arMy(s,w))return null;
    if(s.ph==='hide'){if(!(a.n>=1&&a.n<=s.m[w]))return null;s=arCl(s);s.hn=a.n;s.ph='guess';s.turn=arOth(s,w);return s}
    if(!['c','l'].includes(a.g)||!(a.k>=1&&a.k<=s.m[w]))return null;s=arCl(s);const h=s.hd,even=s.hn%2===0,ok=(a.g==='c')===even,amt=Math.min(a.k,ok?s.m[h]:s.m[w]);
    if(ok){s.m[w]+=amt;s.m[h]-=amt}else{s.m[w]-=amt;s.m[h]+=amt}s.last=`${arNm(h)} nắm ${s.hn} viên (${even?'chẵn':'lẻ'}) — ${arNm(w)} đoán ${a.g==='c'?'chẵn':'lẻ'} ${ok?'✅ đúng, +'+amt:'❌ sai, −'+amt}`;s.n++;
    if(s.m[h]<=0||s.m[w]<=0){arWin(s,s.m[h]>0?h:w);return s}if(s.n>=24){arCmp(s,s.m[s.pl[0]],s.m[s.pl[1]]);return s}s.hd=w;s.ph='hide';s.hn=0;s.turn=w;return s},
  mask(s,fw){const m=arCl(s);if(s.ph==='guess'&&fw!==s.hd)m.hn=-1;return m},
  msg(s,me){return `🔮 ${arNm(s.pl[0])} ${s.m[s.pl[0]]} bi · ${arNm(s.pl[1])} ${s.m[s.pl[1]]} bi`},
  view(el,s,me){const my=arMy(s,me),mx=s.m[me];AR.cl=Math.min(Math.max(1,AR.cl||1),mx);
    el.innerHTML=`<div class="pig">${s.last?`<div class="mu">${esc(s.last)}</div>`:''}<div style="font-size:42px">${s.ph==='hide'?'✊':'🤜❓'}</div>
      ${!my?`<div>⏳ ${esc(arNm(s.turn))} đang ${s.ph==='hide'?'giấu bi':'đoán'}…</div>`:s.ph==='hide'?`<div>Bạn giấu bao nhiêu viên? (1–${mx})</div><div class="g-chips">${[...Array(mx)].map((_,i)=>`<button class="chip" data-n="${i+1}">${i+1}</button>`).join('')}</div>`
      :`<div>${esc(arNm(s.hd))} đã nắm bi. Bạn cược <b>${AR.cl}</b> viên:</div><input type="range" id="clK" min="1" max="${mx}" value="${AR.cl}" style="width:220px"><div class="row" style="gap:10px;justify-content:center"><button class="btn" data-g="c">⚪ CHẴN</button><button class="btn" data-g="l">⚫ LẺ</button></div>`}</div>`;
    el.querySelectorAll('[data-n]').forEach(x=>x.onclick=()=>arAct({n:+x.dataset.n}));const k=el.querySelector('#clK');if(k)k.oninput=e=>{AR.cl=+e.target.value;e.target.previousElementSibling.querySelector('b').textContent=AR.cl};
    el.querySelectorAll('[data-g]').forEach(x=>x.onclick=()=>arAct({g:x.dataset.g,k:AR.cl}))}});

/* 5. Đấu giá bí mật */
arReg({k:'goof',n:'Đấu giá bí mật',e:'💎',cat:'card',online:1,desc:'Mỗi người cầm bộ thẻ 1→N. Mỗi vòng lật một “báu vật” có giá trị; cả hai bí mật ra một thẻ để trả giá — ai ra thẻ lớn hơn lấy báu vật. Hoà thì báu vật dồn sang vòng sau. Thẻ đã ra không dùng lại. Hết thẻ, ai gom được tổng giá trị lớn hơn thắng.',
  dims:[{k:'n',l:'Số thẻ',o:[[7,'7 thẻ'],[10,'10 thẻ'],[13,'13 thẻ']]}],init:(p,r,a,b)=>{const n=p.n,H=[...Array(n)].map((_,i)=>i+1),P=H.slice();for(let i=n-1;i>0;i--){const j=Math.floor(r()*(i+1));[P[i],P[j]]=[P[j],P[i]]}return {h:{[a]:H.slice(),[b]:H.slice()},pz:P,pi:0,pot:0,bid:{},pts:{},pl:[a,b],win:'',last:''}},
  act(s,a,w){if(s.win||!s.pl.includes(w)||s.bid[w]!=null||!s.h[w].includes(a.c))return null;s=arCl(s);s.bid[w]=a.c;
    if(s.pl.every(x=>s.bid[x]!=null)){const [A,B]=s.pl,ba=s.bid[A],bb=s.bid[B],v=s.pz[s.pi]+s.pot;s.h[A]=s.h[A].filter(x=>x!==ba);s.h[B]=s.h[B].filter(x=>x!==bb);
      if(ba===bb){s.pot=v;s.last=`Cùng ra ${ba} — báu vật ${v} dồn sang vòng sau`}else{const wn=ba>bb?A:B;s.pts[wn]=(s.pts[wn]||0)+v;s.pot=0;s.last=`${arNm(A)} ${ba} · ${arNm(B)} ${bb} → 💎 ${arNm(wn)} +${v}`}
      s.bid={};s.pi++;if(s.pi>=s.pz.length)arCmp(s,s.pts[A]||0,s.pts[B]||0)}return s},
  mask(s,fw){const m=arCl(s),o=arOth(s,fw);if(s.bid[o]!=null)m.bid[o]=-1;return m},
  msg(s){return `💎 ${arNm(s.pl[0])} ${s.pts[s.pl[0]]||0} · ${arNm(s.pl[1])} ${s.pts[s.pl[1]]||0}${s.last?' — '+s.last:''}`},
  view(el,s,me){const o=arOth(s,me),v=s.win?0:s.pz[s.pi]+s.pot;
    el.innerHTML=`<div class="gf">${s.win?'':`<div class="gf-p"><small>Báu vật vòng ${s.pi+1}/${s.pz.length}</small><b>💎 ${v}</b>${s.pot?`<small>(gồm ${s.pot} dồn lại)</small>`:''}</div>`}
      <div class="mu sm">${esc(arNm(o))}: ${s.bid[o]!=null?'✅ đã ra thẻ':'đang suy nghĩ…'} · thẻ còn: ${s.h[o].join(' ')}</div>
      <div class="lbl">${s.bid[me]!=null?`Bạn đã ra ${s.bid[me]} — chờ người ấy…`:'Chọn thẻ trả giá:'}</div><div class="g-chips">${s.h[me].map(c=>`<button class="chip gf-c ${s.bid[me]===c?'on':''}" data-c="${c}" ${s.bid[me]!=null||s.win?'disabled':''}>${c}</button>`).join('')}</div></div>`;
    el.querySelectorAll('[data-c]').forEach(x=>x.onclick=()=>arAct({c:+x.dataset.c}))}});

/* 6. Xúc xắc nói dối */
const lrRoll=n=>[...Array(n)].map(()=>1+Math.floor(Math.random()*6));
arReg({k:'liar',n:'Xúc xắc nói dối',e:'🤥',cat:'card',online:1,desc:'Mỗi người úp vài viên xúc xắc, chỉ mình thấy. Lần lượt “hô”: “trên bàn có ít nhất Q viên mặt F” — lần hô sau phải cao hơn (nhiều viên hơn, hoặc cùng số viên nhưng mặt lớn hơn). Không tin thì bấm LẬT: đếm cả hai bên, hô sai thì người hô mất 1 viên, hô đúng thì người lật mất 1 viên. Hết xúc xắc là thua.',
  dims:[{k:'nd',l:'Xúc xắc mỗi người',o:[[3,'3 viên'],[5,'5 viên']]},{k:'w1',l:'Mặt ⚀ là mặt bất kỳ',o:[[0,'Không'],[1,'Có']]}],
  init:(p,r,a,b)=>({d:{[a]:[...Array(p.nd)].map(()=>1+Math.floor(r()*6)),[b]:[...Array(p.nd)].map(()=>1+Math.floor(r()*6))},bid:null,rev:null,pl:[a,b],turn:a,win:''}),
  act(s,a,w){if(!arMy(s,w))return null;const tot=s.pl.reduce((x,y)=>x+s.d[y].length,0);
    if(a.ch){if(!s.bid||s.bid.by===w)return null;s=arCl(s);const f=s.bid.f,cnt=s.pl.reduce((x,y)=>x+s.d[y].filter(v=>v===f||(AR.p.w1&&v===1&&f!==1)).length,0),lose=cnt>=s.bid.q?w:s.bid.by;
      s.rev={d:arCl(s.d),bid:s.bid,cnt,lose};s.d[lose]=s.d[lose].slice(1);if(!s.d[lose].length){arWin(s,arOth(s,lose));return s}s.pl.forEach(x=>s.d[x]=lrRoll(s.d[x].length));s.bid=null;s.turn=lose;return s}
    const q=+a.q,f=+a.f;if(!(q>=1&&q<=tot&&f>=1&&f<=6))return null;if(s.bid&&!(q>s.bid.q||(q===s.bid.q&&f>s.bid.f)))return null;s=arCl(s);s.bid={q,f,by:w};s.turn=arOth(s,w);return s},
  mask(s,fw){const m=arCl(s),o=arOth(s,fw);if(!s.win)m.d[o]=s.d[o].map(()=>0);return m},
  msg(s,me){const o=arOth(s,me);return `${esc(arNm(o))} còn ${s.d[o].length} viên · bạn còn ${s.d[me].length} viên — ${arMy(s,me)?'👉 hô cao hơn hoặc LẬT':'lượt '+arNm(s.turn)}`},
  view(el,s,me){const my=arMy(s,me),b=s.bid,tot=s.pl.reduce((x,y)=>x+s.d[y].length,0);AR.lq=Math.max(AR.lq||1,b?b.q:1);if(AR.lq>tot)AR.lq=tot;const R=s.rev;
    el.innerHTML=`<div class="lr">${R?`<div class="lr-rv">Lần lật trước: hô ${R.bid.q}×${DIE6[R.bid.f-1]} — thực có <b>${R.cnt}</b> → ${esc(arNm(R.lose))} mất 1 viên<br>${s.pl.map(w=>`${esc(arNm(w))}: ${R.d[w].map(v=>DIE6[v-1]).join('')}`).join(' · ')}</div>`:''}
      <div class="lbl">Xúc xắc của bạn</div><div class="lr-d">${s.d[me].map(v=>`<span>${DIE6[v-1]}</span>`).join('')}</div>
      <div class="lr-b">${b?`📣 ${esc(arNm(b.by))} hô: ít nhất <b>${b.q}</b> viên ${DIE6[b.f-1]}`:'Chưa ai hô'}</div>
      ${my?`<div class="row" style="gap:8px;justify-content:center;align-items:center"><button class="btn ghost sm" id="lrM">−</button><b style="min-width:58px;text-align:center">${AR.lq} viên</b><button class="btn ghost sm" id="lrP">+</button></div>
      <div class="g-chips">${[1,2,3,4,5,6].map(f=>{const ok=!b||AR.lq>b.q||(AR.lq===b.q&&f>b.f);return `<button class="chip lr-f" data-f="${f}" ${ok?'':'disabled'}>${DIE6[f-1]}</button>`}).join('')}</div>
      ${b&&b.by!==me?'<button class="btn" id="lrC">🤥 LẬT! (không tin)</button>':''}`:''}</div>`;
    const m=el.querySelector('#lrM'),p=el.querySelector('#lrP');if(m)m.onclick=()=>{AR.lq=Math.max(b?b.q:1,AR.lq-1);AR.dirty=true;arPaint()};if(p)p.onclick=()=>{AR.lq=Math.min(tot,AR.lq+1);AR.dirty=true;arPaint()};
    el.querySelectorAll('[data-f]').forEach(x=>x.onclick=()=>arAct({q:AR.lq,f:+x.dataset.f}));const c=el.querySelector('#lrC');if(c)c.onclick=()=>arAct({ch:1})}});

/* 7. Xếp chữ */
const SCW=['TRÁI TIM','HẸN HÒ','NỤ HÔN','YÊU THƯƠNG','HOA HỒNG','KỶ NIỆM','LÃNG MẠN','CÀ PHÊ','TRÀ SỮA','BÁNH KEM','DU LỊCH','BIỂN XANH','HOÀNG HÔN','BÌNH MINH','ÁNH TRĂNG','NGÔI SAO','CẦU VỒNG','MƯA RÀO','GẤU BÔNG','QUÀ TẶNG','NHẪN CƯỚI','ÔM ẤP','NHỚ NHUNG','HẠNH PHÚC','BẠN ĐỜI','TÌNH YÊU','NẮM TAY','XEM PHIM','ĐI DẠO','PHÁO HOA','SINH NHẬT','GIÁNG SINH','ÁO DÀI','PHỞ BÒ','BÁNH MÌ','KEM DÂU','HOA CÚC','MÈO CON','CÚN CON','NGÔI NHÀ','BẦU TRỜI','ĐÁM MÂY','SÓNG BIỂN','LỬA TRẠI','BÀI HÁT','THƯ TÌNH','HẠT MƯA','VƯỜN HOA','CHIẾC HÔN','LỜI HỨA'];
function scSet(s){const w=SCW[s.ord[s.rd%s.ord.length]],L=Array.from(w.replace(/ /g,''));let t=L.map((c,i)=>({c,i}));for(let k=0;k<6;k++){t.sort(()=>Math.random()-.5);if(t.some((x,i)=>x.i!==i))break}s.w=w;s.t=t.map(x=>x.c);s.tl=40}
arReg({k:'scram',n:'Xếp chữ',e:'🔤',cat:'mind',rt:1,desc:'Cả hai cùng thấy các chữ cái bị xáo trộn của một từ (chủ đề tình yêu & đời sống). Chạm các chữ theo đúng thứ tự để ghép lại từ gốc — ai ghép đúng trước được 1 điểm. Ai đạt mốc trước thắng.',
  dims:[{k:'g',l:'Mốc thắng',o:[[3,'3 điểm'],[5,'5 điểm']]}],init:(p,r,a,b)=>{const o=[...SCW.keys()];for(let i=o.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[o[i],o[j]]=[o[j],o[i]]}const s={ord:o,rd:0,pts:{},cd:0,pl:[a,b],win:'',last:''};const w=SCW[o[0]];s.w=w;const L=Array.from(w.replace(/ /g,''));s.t=L.map(c=>c);for(let i=s.t.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[s.t[i],s.t[j]]=[s.t[j],s.t[i]]}s.tl=40;return s},
  act(s,a,w){if(s.win||s.cd>0||!s.pl.includes(w)||a.g!==s.w.replace(/ /g,''))return null;s=arCl(s);s.pts[w]=(s.pts[w]||0)+1;s.last=`✅ ${arNm(w)} ghép được “${s.w}”`;if(s.pts[w]>=AR.p.g)arWin(s,w);else s.cd=1.8;return s},
  tick(s,dt){if(s.cd>0){s.cd-=dt;if(s.cd<=0){s.rd++;scSet(s);s.last='';return true}return false}const a=Math.ceil(s.tl);s.tl-=dt;if(s.tl<=0){s.last=`⌛ Hết giờ — từ đúng là “${s.w}”`;s.cd=2.2;return true}return Math.ceil(s.tl)!==a},
  msg(s){return `${arNm(s.pl[0])} ${s.pts[s.pl[0]]||0} · ${arNm(s.pl[1])} ${s.pts[s.pl[1]]||0} / ${AR.p.g}${s.cd>0?'':' · ⏱️ '+Math.max(0,Math.ceil(s.tl))+'s'}${s.last?' — '+s.last:''}`},
  view(el,s,me){if(!AR.scx||AR.scx.rd!==s.rd)AR.scx={rd:s.rd,p:[]};const P=AR.scx.p,shape=Array.from(s.w),n=s.t.length;let k=0;
    const slots=shape.map(c=>c===' '?'<i class="sc-sp"></i>':`<span class="sc-s ${P[k]!=null?'f':''}">${P[k]!=null?s.t[P[k++]]:(k++,'')}</span>`).join('');
    el.innerHTML=`<div class="sc"><div class="sc-w">${slots}</div><div class="sc-t">${s.t.map((c,i)=>`<button data-t="${i}" ${P.includes(i)||s.cd>0?'disabled':''}>${c}</button>`).join('')}</div><button class="btn ghost sm" id="scU">⌫ Xoá chữ cuối</button></div>`;
    el.querySelectorAll('[data-t]').forEach(x=>x.addEventListener('pointerdown',e=>{e.preventDefault();P.push(+x.dataset.t);if(P.length===n){const g=P.map(i=>s.t[i]).join('');if(g===s.w.replace(/ /g,''))arAct({g});else{toast('❌ Chưa đúng, thử lại');P.length=0}}AR.dirty=true;arPaint()}));
    el.querySelector('#scU').onclick=()=>{P.pop();AR.dirty=true;arPaint()}}});

/* 8. Hiểu nhau không */
const HQ=[['Món ăn {X} thích nhất?',['Phở','Bún chả','Lẩu','Cơm tấm']],['Đồ uống {X} hay chọn?',['Trà sữa','Cà phê','Nước ép','Trà đá']],['Mùa {X} thích nhất?',['Xuân','Hạ','Thu','Đông']],
  ['Buổi hẹn lý tưởng của {X}?',['Xem phim','Đi ăn','Dạo phố','Ở nhà nấu ăn']],['{X} thích đi chơi ở đâu hơn?',['Biển','Núi','Thành phố','Nước ngoài']],['Màu {X} thích nhất?',['Hồng','Xanh dương','Đen','Trắng']],
  ['Khi buồn {X} thường?',['Đi ngủ','Ăn thật nhiều','Nghe nhạc','Tìm người ấy']],['{X} là?',['Cú đêm 🦉','Chim sớm 🐦','Tuỳ hôm','Ngủ cả ngày 😴']],['Món quà {X} muốn nhận nhất?',['Hoa','Gấu bông','Đồ công nghệ','Một chuyến đi']],
  ['Con vật {X} thích?',['Mèo','Chó','Thỏ','Cá']],['Thể loại phim {X} mê?',['Tình cảm','Hành động','Kinh dị','Hoạt hình']],['{X} dễ dỗi nhất khi?',['Nhắn tin trả lời chậm','Bị quên ngày quan trọng','Đi chơi không rủ','Hiếm khi dỗi 😇']],
  ['{X} thể hiện tình cảm bằng?',['Lời nói ngọt ngào','Chăm sóc','Quà tặng','Ôm ấp']],['{X} thích nghe nhạc gì?',['Ballad','Rap','Pop','Bolero']],['Điều {X} sợ nhất?',['Gián','Ma','Độ cao','Cô đơn']],
  ['Bữa sáng {X} hay ăn?',['Bánh mì','Xôi','Phở/Bún','Nhịn 😅']],['Ngày mưa {X} thích?',['Ngủ nướng','Uống trà','Xem phim','Đi dạo dưới mưa']],['Môn thể thao {X} thích?',['Bóng đá','Cầu lông','Bơi','Không thích thể thao']],
  ['Tật xấu nhất của {X}?',['Lười','Hay quên','Ngủ nhiều','Dễ cáu 😤']],['{X} muốn sau này sống ở?',['Thành phố lớn','Quê yên bình','Ven biển','Nước ngoài']],['Món ngọt {X} thích?',['Kem','Bánh ngọt','Chè','Sô-cô-la']],
  ['Ứng dụng {X} lướt nhiều nhất?',['Facebook','TikTok','Instagram','YouTube']],['{X} thích được gọi là?',['Bé','Vợ/Chồng','Em/Anh yêu','Tên riêng']],['Kỷ niệm {X} muốn sống lại nhất?',['Lần đầu gặp','Buổi hẹn đầu','Chuyến đi chung','Lần tỏ tình']],
  ['Nếu trúng số {X} sẽ?',['Mua nhà','Đi du lịch','Tiết kiệm','Mua sắm thả ga']],['{X} ngủ thích tư thế?',['Nằm ngửa','Nằm nghiêng','Nằm sấp','Ôm gối/ôm người ấy']],['Lúc rảnh {X} hay?',['Chơi game','Xem phim','Ra ngoài','Ngủ']]];
arReg({k:'hieu',n:'Hiểu nhau không?',e:'💞',cat:'mind',online:1,desc:'Mỗi câu hỏi về sở thích của một người: người đó bí mật chọn đáp án đúng về mình, người kia đoán. Đoán trúng được 1 điểm. Hai bạn thay phiên làm người trả lời. Xem ai hiểu người ấy hơn!',
  dims:[{k:'n',l:'Số câu',o:[[6,'6 câu'],[10,'10 câu'],[14,'14 câu']]}],init:(p,r,a,b)=>{const o=[...HQ.keys()];for(let i=o.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return {ord:o,rd:0,ph:'ans',a:-1,pts:{},pl:[a,b],turn:a,win:'',last:''}},
  act(s,a,w){if(!arMy(s,w)||!(a.o>=0&&a.o<4))return null;s=arCl(s);const ans=s.pl[s.rd%2],gs=arOth(s,ans),Q=HQ[s.ord[s.rd%s.ord.length]];
    if(s.ph==='ans'){s.a=a.o;s.ph='gs';s.turn=gs;return s}const ok=a.o===s.a;if(ok)s.pts[gs]=(s.pts[gs]||0)+1;s.last=`${Q[0].replace('{X}',arNm(ans))} — ${arNm(ans)} chọn “${Q[1][s.a]}”, ${arNm(gs)} đoán “${Q[1][a.o]}” ${ok?'✅':'❌'}`;
    s.rd++;s.a=-1;s.ph='ans';if(s.rd>=AR.p.n){arCmp(s,s.pts[s.pl[0]]||0,s.pts[s.pl[1]]||0);return s}s.turn=s.pl[s.rd%2];return s},
  mask(s,fw){const m=arCl(s);if(s.ph==='gs'&&fw!==s.pl[s.rd%2])m.a=-1;return m},
  msg(s){return `Câu ${Math.min(s.rd+1,AR.p.n)}/${AR.p.n} · ${arNm(s.pl[0])} ${s.pts[s.pl[0]]||0} · ${arNm(s.pl[1])} ${s.pts[s.pl[1]]||0}`},
  view(el,s,me){const ans=s.pl[s.rd%2],Q=HQ[s.ord[s.rd%s.ord.length]],my=arMy(s,me),q=Q[0].replace('{X}',me===ans?'bạn':arNm(ans));
    el.innerHTML=`<div class="hq">${s.last?`<div class="mu sm">${esc(s.last)}</div>`:''}${s.win?'':`<div class="hq-q">${esc(q)}</div>
      <div class="mu sm">${s.ph==='ans'?(me===ans?'👉 Chọn đáp án ĐÚNG về bạn (người ấy không thấy)':`⏳ ${esc(arNm(ans))} đang chọn…`):(me===ans?`⏳ ${esc(arNm(s.turn))} đang đoán… (bạn chọn: ${esc(Q[1][s.a]||'')})`:'👉 Đoán xem người ấy chọn gì?')}</div>
      <div class="hq-o">${Q[1].map((o,i)=>`<button class="btn ${my?'':'ghost'}" data-o="${i}" ${my?'':'disabled'}>${esc(o)}</button>`).join('')}</div>`}</div>`;
    el.querySelectorAll('[data-o]').forEach(x=>x.onclick=()=>arAct({o:+x.dataset.o}))}});

/* 9. Đố vui nhanh */
const TQ=[['Hành tinh lớn nhất trong Hệ Mặt Trời?',['Sao Thổ','Sao Mộc','Trái Đất','Sao Hải Vương'],1],['Nước sôi ở bao nhiêu °C (áp suất thường)?',['90','100','110','120'],1],['Năm nhuận có bao nhiêu ngày?',['364','365','366','367'],2],
  ['Đỉnh núi cao nhất Việt Nam?',['Bạch Mã','Phan Xi Păng','Bà Đen','Ngọc Linh'],1],['Tác giả “Truyện Kiều”?',['Nguyễn Trãi','Hồ Xuân Hương','Nguyễn Du','Nguyễn Khuyến'],2],['Chiến thắng Điện Biên Phủ diễn ra năm nào?',['1945','1954','1968','1975'],1],
  ['Ngày Quốc khánh nước CHXHCN Việt Nam?',['30/4','1/5','2/9','19/8'],2],['Đại dương lớn nhất thế giới?',['Đại Tây Dương','Ấn Độ Dương','Bắc Băng Dương','Thái Bình Dương'],3],['Kim tự tháp Giza nằm ở nước nào?',['Ai Cập','Mexico','Ấn Độ','Hy Lạp'],0],
  ['Ngôn ngữ chính thức của Brazil?',['Tây Ban Nha','Bồ Đào Nha','Anh','Pháp'],1],['Thủ đô của Nhật Bản?',['Osaka','Kyoto','Tokyo','Sapporo'],2],['Thủ đô của Úc?',['Sydney','Melbourne','Canberra','Perth'],2],
  ['Hình lục giác có bao nhiêu cạnh?',['5','6','7','8'],1],['Công thức hoá học của nước?',['CO₂','H₂O','O₂','NaCl'],1],['Con vật tượng trưng cho năm Tý?',['Trâu','Chuột','Hổ','Mèo'],1],
  ['Tết Nguyên Đán tính theo lịch nào?',['Dương lịch','Âm lịch','Lịch Maya','Lịch La Mã'],1],['Ai vẽ bức “Mona Lisa”?',['Van Gogh','Picasso','Leonardo da Vinci','Monet'],2],['Ánh sáng Mặt Trời tới Trái Đất mất khoảng?',['8 giây','8 phút','8 giờ','8 ngày'],1],
  ['1 kilôgam bằng bao nhiêu gam?',['100','1.000','10.000','100.000'],1],['Loài vật được gọi là “chúa sơn lâm”?',['Sư tử','Hổ','Gấu','Báo'],1],['Bộ phận nào bơm máu đi khắp cơ thể?',['Phổi','Gan','Tim','Thận'],2],
  ['Thủ đô của Pháp?',['Lyon','Paris','Marseille','Nice'],1],['Số nguyên tố nhỏ nhất?',['0','1','2','3'],2],['Người đầu tiên đặt chân lên Mặt Trăng?',['Yuri Gagarin','Neil Armstrong','Buzz Aldrin','Phạm Tuân'],1],
  ['Nhà du hành vũ trụ đầu tiên của Việt Nam?',['Phạm Tuân','Bùi Thanh Liêm','Trần Đại Nghĩa','Tôn Thất Tùng'],0],['Ai chỉ huy chiến dịch Điện Biên Phủ?',['Võ Nguyên Giáp','Văn Tiến Dũng','Hoàng Văn Thái','Nguyễn Chí Thanh'],0],
  ['Ngô Quyền đánh tan quân Nam Hán (năm 938) trên sông nào?',['Sông Hồng','Sông Bạch Đằng','Sông Như Nguyệt','Sông Đà'],1],['Khí chiếm tỉ lệ lớn nhất trong không khí?',['Ôxi','Nitơ','Cacbonic','Hiđrô'],1],
  ['Mỗi góc của tam giác đều bằng?',['45°','60°','90°','120°'],1],['Loài chim biểu tượng cho hoà bình?',['Đại bàng','Bồ câu','Hạc','Cò'],1],['Đơn vị đo cường độ dòng điện?',['Vôn','Oát','Ampe','Ôm'],2],
  ['Định luật vạn vật hấp dẫn gắn với tên nhà khoa học nào?',['Einstein','Newton','Galileo','Edison'],1],['“Dế Mèn phiêu lưu ký” là tác phẩm của?',['Tô Hoài','Nam Cao','Kim Lân','Nguyễn Tuân'],0],
  ['Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập (2/9/1945) tại?',['Quảng trường Ba Đình','Hồ Gươm','Nhà hát Lớn','Văn Miếu'],0],['1 thế kỷ bằng bao nhiêu năm?',['10','50','100','1.000'],2],
  ['Loài động vật lớn nhất hiện nay?',['Voi châu Phi','Cá voi xanh','Hươu cao cổ','Cá mập voi'],1],['Thủ đô của Hàn Quốc?',['Busan','Seoul','Incheon','Daegu'],1],['Đàn bầu có mấy dây?',['1','2','3','4'],0],
  ['Trong cờ tướng, quân nào đi hình chữ “Nhật”?',['Xe','Pháo','Mã','Tượng'],2],['Kim cương được tạo nên từ nguyên tố nào?',['Silic','Cacbon','Sắt','Vàng'],1],['Ngày Phụ nữ Việt Nam là ngày nào?',['8/3','20/10','1/6','20/11'],1],
  ['Năm 1010, vua nào dời đô về Thăng Long?',['Lý Thái Tổ','Trần Nhân Tông','Lê Thánh Tông','Đinh Tiên Hoàng'],0],['Một góc vuông bằng bao nhiêu độ?',['45','90','180','360'],1],['Lá cây có màu xanh nhờ chất nào?',['Diệp lục','Tinh bột','Muối khoáng','Vitamin C'],0],
  ['Ngày Nhà giáo Việt Nam?',['20/10','20/11','22/12','26/3'],1],['Trái Đất tự quay một vòng quanh trục mất khoảng?',['1 giờ','24 giờ','1 tháng','1 năm'],1],['Bàn cờ vua có bao nhiêu ô?',['36','49','64','81'],2]];
function tqNext(s){s.i++;s.ans={};s.first='';s.t=15;s.rv=0}
arReg({k:'trivia',n:'Đố vui nhanh',e:'❓',cat:'mind',rt:1,desc:'Câu hỏi kiến thức chung với 4 đáp án. Cả hai cùng trả lời trong 15 giây, mỗi người chỉ được chọn 1 lần: trả lời đúng +1 điểm, đúng NHANH NHẤT thêm +1. Hết số câu, ai nhiều điểm hơn thắng.',
  dims:[{k:'n',l:'Số câu',o:[[7,'7 câu'],[10,'10 câu'],[15,'15 câu']]}],init:(p,r,a,b)=>{const o=[...TQ.keys()];for(let i=o.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return {ord:o,i:0,ans:{},first:'',t:15,rv:0,pts:{},pl:[a,b],win:''}},
  act(s,a,w){if(s.win||s.rv>0||!s.pl.includes(w)||s.ans[w]!=null||!(a.o>=0&&a.o<4))return null;s=arCl(s);s.ans[w]=a.o;const Q=TQ[s.ord[s.i]];if(a.o===Q[2]){s.pts[w]=(s.pts[w]||0)+1;if(!s.first){s.first=w;s.pts[w]++}}if(s.pl.every(x=>s.ans[x]!=null))s.rv=2.4;return s},
  tick(s,dt){if(s.rv>0){s.rv-=dt;if(s.rv<=0){if(s.i+1>=Math.min(AR.p.n,s.ord.length)){arCmp(s,s.pts[s.pl[0]]||0,s.pts[s.pl[1]]||0);return true}tqNext(s);return true}return false}const a=Math.ceil(s.t);s.t-=dt;if(s.t<=0){s.rv=2.4;return true}return Math.ceil(s.t)!==a},
  mask(s,fw){const m=arCl(s),o=arOth(s,fw);if(!(s.rv>0)&&s.ans[o]!=null)m.ans[o]=-1;return m},
  msg(s){return `Câu ${Math.min(s.i+1,AR.p.n)}/${AR.p.n} · ${arNm(s.pl[0])} ${s.pts[s.pl[0]]||0} · ${arNm(s.pl[1])} ${s.pts[s.pl[1]]||0}${s.rv>0?'':' · ⏱️ '+Math.max(0,Math.ceil(s.t))+'s'}`},
  view(el,s,me){const Q=TQ[s.ord[s.i]],o=arOth(s,me),rv=s.rv>0||s.win,my=s.ans[me];
    el.innerHTML=`<div class="hq"><div class="hq-q">${esc(Q[0])}</div><div class="hq-o">${Q[1].map((t,i)=>`<button class="btn ${rv&&i===Q[2]?'ok':rv&&my===i?'bad':my===i?'':'ghost'}" data-o="${i}" ${my!=null||rv?'disabled':''}>${esc(t)}</button>`).join('')}</div>
      <div class="mu sm">${esc(arNm(o))}: ${s.ans[o]!=null?(rv?(s.ans[o]===Q[2]?'✅ đúng':'❌ sai'):'đã trả lời'):'đang nghĩ…'}${rv&&s.first?' · ⚡ nhanh nhất: '+esc(arNm(s.first)):''}</div></div>`;
    el.querySelectorAll('[data-o]').forEach(x=>x.onclick=()=>arAct({o:+x.dataset.o}))}});

/* 10. Đua Sudoku */
function sdGen(n,r){const br=2,bc=n/2,G=[];for(let y=0;y<n;y++)for(let x=0;x<n;x++)G.push((bc*(y%br)+Math.floor(y/br)+x)%n+1);const sh=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const dg=sh([...Array(n)].map((_,i)=>i+1)),rows=[],cols=[];sh([...Array(n/br).keys()]).forEach(b=>sh([...Array(br).keys()]).forEach(k=>rows.push(b*br+k)));sh([...Array(n/bc).keys()]).forEach(b=>sh([...Array(bc).keys()]).forEach(k=>cols.push(b*bc+k)));
  const S=[];for(let y=0;y<n;y++)for(let x=0;x<n;x++)S.push(dg[G[rows[y]*n+cols[x]]-1]);const keep=n===4?7:15,idx=sh([...Array(n*n).keys()]).slice(0,keep);return S.map((v,i)=>idx.includes(i)?v:0)}
function sdOk(g,n){const bc=n/2,ok=a=>a.length===n&&new Set(a).size===n&&a.every(v=>v>=1&&v<=n);for(let k=0;k<n;k++){const R=[],C=[],B=[];for(let j=0;j<n;j++){R.push(g[k*n+j]);C.push(g[j*n+k]);const by=Math.floor(k/(n/bc))*2,bx=(k%(n/bc))*bc;B.push(g[(by+Math.floor(j/bc))*n+bx+j%bc])}if(!ok(R)||!ok(C)||!ok(B))return false}return true}
function sdBad(g,n,i){if(!g[i])return false;const bc=n/2,x=i%n,y=(i/n)|0;for(let j=0;j<n*n;j++){if(j===i||g[j]!==g[i])continue;const X=j%n,Y=(j/n)|0;if(X===x||Y===y||(Math.floor(X/bc)===Math.floor(x/bc)&&Math.floor(Y/2)===Math.floor(y/2)))return true}return false}
arReg({k:'sudoku',n:'Đua Sudoku',e:'🔢',cat:'mind',rt:1,desc:'Hai bạn cùng giải MỘT câu đố Sudoku mini (mỗi người một bảng riêng). Điền số sao cho mỗi hàng, mỗi cột và mỗi khối đều đủ các số không lặp. Ai điền đúng hết trước thắng!',
  dims:[{k:'n',l:'Cỡ bảng',o:[[4,'4×4 (dễ)'],[6,'6×6 (khó hơn)']]}],init:(p,r,a,b)=>{const g=sdGen(p.n,r);return {n:p.n,g,v:{[a]:g.slice(),[b]:g.slice()},pl:[a,b],win:''}},
  act(s,a,w){if(s.win||!s.pl.includes(w)||s.g[a.i]||!(a.v>=0&&a.v<=s.n))return null;s=arCl(s);s.v[w][a.i]=a.v;if(!s.v[w].includes(0)&&sdOk(s.v[w],s.n))arWin(s,w);return s},
  msg(s,me){const f=w=>s.v[w].filter(Boolean).length;return `Đã điền: ${arNm(s.pl[0])} ${f(s.pl[0])}/${s.n*s.n} · ${arNm(s.pl[1])} ${f(s.pl[1])}/${s.n*s.n}`},
  view(el,s,me){const n=s.n,v=s.v[me]||s.g,bc=n/2;arGrid(el,n,n,0,()=>v.map((x,i)=>{const X=i%n,Y=(i/n)|0;return `<button class="sd ${s.g[i]?'gv':''} ${AR.sel===i?'sel':''} ${sdBad(v,n,i)?'bad':''} ${X%bc===bc-1&&X<n-1?'br':''} ${Y%2===1&&Y<n-1?'bb':''}" data-i="${i}">${x||''}</button>`}).join(''),'sdg');
    const pad=document.createElement('div');pad.className='sd-pad';pad.innerHTML=[...Array(n)].map((_,i)=>`<button class="btn ghost" data-v="${i+1}">${i+1}</button>`).join('')+'<button class="btn ghost" data-v="0">⌫</button>';el.appendChild(pad);
    el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>{const i=+x.dataset.i;if(!s.g[i]){AR.sel=i;AR.dirty=true;arPaint()}});pad.querySelectorAll('[data-v]').forEach(x=>x.onclick=()=>{if(AR.sel!=null&&!s.g[AR.sel])arAct({i:AR.sel,v:+x.dataset.v})})}});
