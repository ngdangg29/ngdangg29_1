/* ================= 4.38 (H): 8 trò BÀI TÂY dân gian cho 2 người =================
   Câu cá · Tránh Bà Đầm lẻ · Ba mươi mốt · Golf 6 lá · Bắt bài 15 · Ăn nước (Whist 2 người) · Rút bài không trùng · Xếp bài con 7.
   Lá bài: 0..51, số = c%13 (0 = Át … 12 = Già), chất = c/13 (♠ ♥ ♦ ♣). Bài trên tay đối phương được che bằng mask khi chơi 2 máy. */
const K38H=[],rkN38=r=>['A','2','3','4','5','6','7','8','9','10','J','Q','K'][r],su38=c=>(c/13)|0,cN38=c=>rkN38(c%13)+'♠♥♦♣'[su38(c)];
function cr38(d){const k='h38_'+d.k;K38.push(k);K38H.push(k);arReg({cat:'card',dims:[],...d,k})}
const ck38=(c,at,cls)=>cardH(c).replace('<span class="cd',`<span ${at||''} class="${cls||''} cd`),srt38=h=>h.slice().sort((a,b)=>su38(a)-su38(b)||((a%13||13)-(b%13||13)));
const hd38=(s,f,x)=>{const o=arOth(s,f);return {...s,...(s.dk?{dk:s.dk.map(()=>-1)}:{}),h:{[f]:s.h[f],[o]:s.h[o].map(()=>-1)},...(x||{})}};
const tn38h=(s,me)=>AR.local?`Lượt ${arNm(s.turn)}`:arMy(s,me)?'👉 Lượt bạn':`⏳ Lượt ${arNm(s.turn)}`;
const rowH38=(h,f,cls)=>`<div class="cds ${cls||''}">${h.map((c,i)=>f?f(c,i):cardH(c)).join('')}</div>`;

/* 1. Câu cá */
function cfBk38(s,w){const c={};s.h[w].forEach(x=>c[x%13]=(c[x%13]||0)+1);Object.entries(c).forEach(([r,n])=>{if(n===4){s.bk[w].push(+r);s.h[w]=s.h[w].filter(x=>x%13!==+r);s.last+=` · 📚 ${arNm(w)} đủ bộ ${rkN38(+r)}!`}})}
function cfFix38(s){const [A,B]=s.pl,end=()=>arCmp(s,s.bk[A].length,s.bk[B].length);s.pl.forEach(q=>{if(!s.h[q].length&&s.dk.length)s.h[q].push(s.dk.pop())});
  if(s.bk[A].length+s.bk[B].length>=13){end();return}if(!s.h[s.turn].length){s.turn=arOth(s,s.turn);if(!s.h[s.turn].length)end()}}
cr38({k:'cauca',n:'Câu cá (hỏi bài)',e:'🎣',online:1,desc:'Mỗi người 7 lá, còn lại úp làm “ao”. Đến lượt, chạm một lá trên tay để HỎI đối phương có lá cùng số không (vd “có con 7 không?”). Có thì đối phương phải đưa HẾT lá số đó cho bạn và bạn hỏi tiếp; không có thì bạn “đi câu” — bốc 1 lá từ ao (câu trúng đúng số vừa hỏi thì được hỏi tiếp). Gom đủ 4 lá cùng số thành 1 bộ. Hết 13 bộ, ai nhiều bộ hơn thắng.',
  init:(p,r,a,b)=>{const d=shufR([...Array(52).keys()],r),s={pl:[a,b],turn:a,win:'',last:'',dk:d.slice(14),h:{[a]:d.slice(0,7),[b]:d.slice(7,14)},bk:{[a]:[],[b]:[]}};cfBk38(s,a);cfBk38(s,b);s.last='';return s},
  mask:(s,f)=>hd38(s,f),
  act(s,a,w){if(!arMy(s,w)||!s.h[w].some(c=>c%13===a.r))return null;s=arCl(s);const o=arOth(s,w),R=a.r,got=s.h[o].filter(c=>c%13===R);
    if(got.length){s.h[o]=s.h[o].filter(c=>c%13!==R);s.h[w].push(...got);s.last=`🙋 ${arNm(w)} hỏi ${rkN38(R)} — nhận ${got.length} lá, hỏi tiếp!`}
    else if(s.dk.length){const c=s.dk.pop();s.h[w].push(c);if(c%13===R)s.last=`🎣 ${arNm(w)} hỏi ${rkN38(R)} — không có; câu trúng ${rkN38(R)}, hỏi tiếp!`;else{s.last=`🎣 ${arNm(w)} hỏi ${rkN38(R)} — không có, đi câu`;s.turn=o}}
    else{s.last=`${arNm(w)} hỏi ${rkN38(R)} — không có (ao cạn)`;s.turn=o}cfBk38(s,w);cfFix38(s);return s},
  msg:(s,me)=>`Bộ: ${arNm(s.pl[0])} ${s.bk[s.pl[0]].length} · ${arNm(s.pl[1])} ${s.bk[s.pl[1]].length} · ao ${s.dk.length} lá — ${s.last||tn38h(s,me)}`,
  view(el,s,me){const o=arOth(s,me),my=arMy(s,me),H=s.h[me].slice().sort((a,b)=>(a%13)-(b%13)||a-b);
    el.innerHTML=`<div class="bj"><div class="lbl">${esc(arNm(o))} — ${s.h[o].length} lá · bộ: ${s.bk[o].map(rkN38).join(' ')||'—'}</div>${rowH38(s.h[o].map(()=>-1),null,'sm')}
      <div class="cf38"><span class="cd bk">🂠</span><b>Ao: ${s.dk.length} lá</b></div><div class="lbl">Bài của bạn — bộ: ${s.bk[me].map(rkN38).join(' ')||'—'}${my?' · 👉 chạm lá để hỏi số đó':''}</div>
      ${rowH38(H,c=>ck38(c,`data-c="${c}"`,my?'pk':''),'tl-h')}</div>`;
    if(my)el.querySelectorAll('[data-c]').forEach(x=>x.onclick=()=>arAct({r:+x.dataset.c%13}))}});
/* 2. Tránh Bà Đầm lẻ (Old Maid) */
function odP38(h){const by={};h.forEach(c=>(by[c%13]=by[c%13]||[]).push(c));const o=[];Object.values(by).forEach(g=>{if(g.length%2)o.push(g[g.length-1])});return o}
const shM38=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
cr38({k:'damle',n:'Tránh Bà Đầm lẻ',e:'👸',online:1,desc:'Bộ bài bỏ đi 1 lá Q nên sẽ có 1 lá Đầm bị LẺ đôi. Chia hết bài, mỗi người tự bỏ ra các ĐÔI cùng số. Lần lượt rút 1 lá úp từ tay đối phương (chọn mò theo vị trí): thành đôi thì bỏ ra. Ai hết bài trước thì thắng — người cuối cùng cầm Bà Đầm lẻ là thua!',
  init:(p,r,a,b)=>{const d=shufR([...Array(52).keys()].filter(c=>c!==50),r);return {pl:[a,b],turn:a,win:'',last:'',h:{[a]:shufR(odP38(d.slice(0,26)),r),[b]:shufR(odP38(d.slice(26)),r)},lt:-1}},
  mask:(s,f)=>hd38(s,f),
  act(s,a,w){if(!arMy(s,w))return null;const o=arOth(s,w);if(!(a.i>=0&&a.i<s.h[o].length))return null;s=arCl(s);const c=s.h[o].splice(a.i,1)[0],m=s.h[w].findIndex(x=>x%13===c%13);
    if(m>=0){s.h[w].splice(m,1);s.last=`🃏 ${arNm(w)} rút được lá thành đôi ${rkN38(c%13)} — bỏ ra`}else{s.h[w].push(c);s.last=`${arNm(w)} rút 1 lá — chưa thành đôi`}
    s.h[o]=shM38(s.h[o]);s.h[w]=shM38(s.h[w]);if(!s.h[w].length)arWin(s,w);else if(!s.h[o].length)arWin(s,o);else s.turn=o;return s},
  msg:(s,me)=>`${arNm(s.pl[0])} ${s.h[s.pl[0]].length} lá · ${arNm(s.pl[1])} ${s.h[s.pl[1]].length} lá — ${s.last||tn38h(s,me)}`,
  view(el,s,me){const o=arOth(s,me),my=arMy(s,me);el.innerHTML=`<div class="bj"><div class="lbl">${esc(arNm(o))} — ${s.h[o].length} lá${my?' · 👉 chạm 1 lá để rút':''}</div>
      ${rowH38(s.h[o].map(()=>-1),(c,i)=>ck38(-1,`data-i="${i}"`,my?'pk':''),'')}<div class="lbl">Bài của bạn (${s.h[me].length} lá)</div>${rowH38(srt38(s.h[me]),null,'tl-h')}</div>`;
    if(my)el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>arAct({i:+x.dataset.i}))}});
/* 3. Ba mươi mốt */
const v31=h=>Math.max(...[0,1,2,3].map(u=>h.filter(c=>su38(c)===u).reduce((t,c)=>t+(c%13===0?11:c%13>=9?10:c%13+1),0)));
function e31(s,w){const [A,B]=s.pl,va=v31(s.h[A]),vb=v31(s.h[B]);s.ph='end';s.last=`${arNm(A)} ${va} điểm · ${arNm(B)} ${vb} điểm`;if(va!==vb)arWin(s,va>vb?A:B);else arWin(s,arOth(s,s.kn||w))}
cr38({k:'b31',n:'Ba mươi mốt',e:'3️⃣',online:1,desc:'Mỗi người 3 lá. Điểm = tổng các lá CÙNG CHẤT (Át 11, J/Q/K 10, còn lại theo số) — lấy chất cao nhất. Đến lượt: bốc 1 lá (từ chồng úp hoặc lá ngửa trên cùng chồng bỏ) rồi bỏ lại 1 lá. Đủ 31 điểm thì thắng ngay! Thấy bài đủ mạnh thì “Gõ bàn” thay cho bốc: đối phương được đi thêm đúng 1 lượt rồi lật bài so điểm (bằng điểm thì người gõ thua).',
  init:(p,r,a,b)=>{const d=shufR([...Array(52).keys()],r),s={pl:[a,b],turn:a,win:'',last:'',h:{[a]:d.slice(0,3),[b]:d.slice(3,6)},ds:[d[6]],dk:d.slice(7),ph:'draw',kn:''};if(v31(s.h[a])===31||v31(s.h[b])===31)e31(s,a);return s},
  mask:(s,f)=>s.ph==='end'?{...s,dk:[]}:hd38(s,f),
  act(s,a,w){if(!arMy(s,w)||s.ph==='end')return null;s=arCl(s);const o=arOth(s,w);
    if(a.d&&s.ph==='draw'){if(a.d==='d'&&!s.ds.length)return null;if(!s.dk.length){const t=s.ds.pop();s.dk=shM38(s.ds);s.ds=[t]}s.h[w].push(a.d==='d'?s.ds.pop():s.dk.pop());s.ph='disc';s.last='';return s}
    if(a.x!=null&&s.ph==='disc'){const i=s.h[w].indexOf(a.x);if(i<0)return null;s.h[w].splice(i,1);s.ds.push(a.x);if(v31(s.h[w])===31){s.last=`🎉 ${arNm(w)} đủ 31!`;s.ph='end';arWin(s,w);return s}
      if(s.kn){e31(s,w);return s}s.ph='draw';s.turn=o;return s}
    if(a.k&&s.ph==='draw'&&!s.kn){s.kn=w;s.last=`✊ ${arNm(w)} gõ bàn! ${arNm(o)} đi lượt cuối`;s.turn=o;return s}return null},
  msg:(s,me)=>s.ph==='end'?s.last:`${s.kn?'✊ '+arNm(s.kn)+' đã gõ · ':''}${s.last?s.last+' — ':''}${tn38h(s,me)}`,
  view(el,s,me){const o=arOth(s,me),my=arMy(s,me)&&s.ph!=='end',end=s.ph==='end',top=s.ds[s.ds.length-1];
    el.innerHTML=`<div class="bj"><div class="lbl">${esc(arNm(o))}${end?' — '+v31(s.h[o])+' điểm':''}</div>${rowH38(end?s.h[o]:s.h[o].map(()=>-1),null,'')}
      <div class="t31">${ck38(-1,'data-d="k"',my&&s.ph==='draw'?'pk':'')}${top!=null?ck38(top,'data-d="d"',my&&s.ph==='draw'?'pk':''):''}</div>
      <div class="lbl">Bài của bạn — <b>${v31(s.h[me])}</b> điểm${my?(s.ph==='draw'?' · bốc 1 lá (úp hoặc ngửa)':' · 👉 chạm 1 lá để bỏ'):''}</div>${rowH38(srt38(s.h[me]),c=>ck38(c,`data-x="${c}"`,my&&s.ph==='disc'?'pk':''),'big')}
      ${my&&s.ph==='draw'&&!s.kn?'<div class="row" style="justify-content:center"><button class="btn ghost" id="k31" data-a="k">✊ Gõ bàn (không bốc)</button></div>':''}</div>`;
    if(!my)return;if(s.ph==='draw'){el.querySelectorAll('[data-d]').forEach(x=>x.onclick=()=>arAct({d:x.dataset.d}));const k=el.querySelector('#k31');if(k)k.onclick=()=>arAct({k:1})}
    else el.querySelectorAll('[data-x]').forEach(x=>x.onclick=()=>arAct({x:+x.dataset.x}))}});
/* 4. Golf 6 lá */
const gs38=c=>{const r=c%13;return r===0?1:r===1?-2:r===12?0:r>=10?10:r+1},gt38=g=>[0,1,2].reduce((t,i)=>t+(g[i]%13===g[i+3]%13?0:gs38(g[i])+gs38(g[i+3])),0);
function gE38(s,w){const o=arOth(s,w);s.ph='';if(s.fin){if(s.fin!==w){s.pl.forEach(q=>s.up[q]=s.up[q].map(()=>1));const [A,B]=s.pl,a=gt38(s.g[A]),b=gt38(s.g[B]);s.last=`Lật bài: ${arNm(A)} ${a} điểm · ${arNm(B)} ${b} điểm (ít hơn thắng)`;arWin(s,a===b?'draw':a<b?A:B);return s}}
  else if(s.up[w].every(Boolean)){s.fin=w;s.last=`${arNm(w)} đã lật hết — ${arNm(o)} đi lượt cuối!`}s.turn=o;return s}
cr38({k:'golf',n:'Golf 6 lá',e:'⛳',desc:'Mỗi người 6 lá úp xếp 2 hàng × 3 cột (lật sẵn 2 lá). Đến lượt: bốc lá úp trên chồng bài hoặc lấy lá ngửa trên chồng bỏ, rồi ĐỔI với 1 lá của mình (lá bị đổi ra bỏ ngửa) — hoặc bỏ luôn lá vừa bốc và lật 1 lá úp của mình. Điểm: Át 1, số 2 được −2, 3–10 theo số, J/Q 10, K 0; hai lá CÙNG SỐ trong một cột được 0 điểm. Ai lật hết 6 lá trước thì người kia đi thêm 1 lượt rồi tính điểm — ÍT điểm hơn thì thắng.',
  init:(p,r,a,b)=>{const d=shufR([...Array(52).keys()],r);return {pl:[a,b],turn:a,win:'',last:'',g:{[a]:d.slice(0,6),[b]:d.slice(6,12)},up:{[a]:[1,0,0,0,0,1],[b]:[1,0,0,0,0,1]},ds:[d[12]],dk:d.slice(13),hold:-1,hs:'',ph:'',fin:''}},
  mask(s){return {...s,dk:s.dk.map(()=>-1),g:Object.fromEntries(s.pl.map(q=>[q,s.g[q].map((c,i)=>s.up[q][i]?c:-1)]))}},
  act(s,a,w){if(!arMy(s,w))return null;s=arCl(s);
    if(a.d&&!s.ph){if(a.d==='d'&&!s.ds.length)return null;if(a.d==='k'&&!s.dk.length){const t=s.ds.pop();s.dk=shM38(s.ds);s.ds=[t]}s.hold=a.d==='d'?s.ds.pop():s.dk.pop();s.hs=a.d;s.ph='h';s.last='';return s}
    if(a.sw!=null&&s.ph==='h'&&a.sw>=0&&a.sw<6){const old=s.g[w][a.sw];s.g[w][a.sw]=s.hold;s.up[w][a.sw]=1;s.ds.push(old);s.hold=-1;s.last=`${arNm(w)} đổi lá, bỏ ${cN38(old)}`;return gE38(s,w)}
    if(a.x&&s.ph==='h'&&s.hs==='k'){s.ds.push(s.hold);s.hold=-1;s.ph='f';return s}
    if(a.f!=null&&s.ph==='f'&&!s.up[w][a.f]){s.up[w][a.f]=1;s.last=`${arNm(w)} lật 1 lá`;return gE38(s,w)}return null},
  msg:(s,me)=>(s.last?s.last+' — ':'')+(s.win?'':tn38h(s,me))+(s.fin&&!s.win?' (lượt cuối)':''),
  view(el,s,me){const o=arOth(s,me),my=arMy(s,me),G=(q,clk)=>`<div class="gf38">${s.g[q].map((c,i)=>ck38(s.up[q][i]?c:-1,clk?`data-g="${i}"`:'',clk&&(s.ph==='h'||(s.ph==='f'&&!s.up[q][i]))?'pk':'')).join('')}</div>`;
    el.innerHTML=`<div class="bj"><div class="lbl">${esc(arNm(o))}</div>${G(o,0)}<div class="t31">${ck38(-1,'data-d="k"',my&&!s.ph?'pk':'')}${s.ds.length?ck38(s.ds[s.ds.length-1],'data-d="d"',my&&!s.ph?'pk':''):''}${s.hold>=0?`<span class="hl38">✋</span>${ck38(s.hold,'','up')}`:''}</div>
      <div class="lbl">Bài của bạn${my?(s.ph==='h'?' · 👉 chạm 1 lá để đổi'+(s.hs==='k'?' (hoặc bỏ lá vừa bốc)':''):s.ph==='f'?' · 👉 chạm 1 lá úp để lật':' · bốc 1 lá'):''}</div>${G(me,my)}
      ${my&&s.ph==='h'&&s.hs==='k'?'<div class="row" style="justify-content:center"><button class="btn ghost" id="gX" data-a="x">🗑️ Bỏ lá vừa bốc & lật 1 lá</button></div>':''}</div>`;
    if(!my)return;el.querySelectorAll('[data-d]').forEach(x=>x.onclick=()=>{if(!s.ph)arAct({d:x.dataset.d})});const X=el.querySelector('#gX');if(X)X.onclick=()=>arAct({x:1});
    el.querySelectorAll('[data-g]').forEach(x=>x.onclick=()=>{const i=+x.dataset.g;if(s.ph==='h')arAct({sw:i});else if(s.ph==='f')arAct({f:i})})}});
/* 5. Bắt bài 15 (Escoba) */
const ESC38=[...Array(52).keys()].filter(c=>c%13<=6||c%13>=10),ev38=c=>{const r=c%13;return r<=6?r+1:r-2},ES38={c:null,t:[]};
function esS38(s){const [A,B]=s.pl,C=s.cap,n=q=>C[q].length,dm=q=>C[q].filter(c=>su38(c)===2).length,sv=q=>C[q].filter(c=>c%13===6).length,P={[A]:s.esc[A],[B]:s.esc[B]},br=[];
  const one=(f,lb)=>{if(f(A)!==f(B)){const w=f(A)>f(B)?A:B;P[w]++;br.push(`${lb}: ${arNm(w)}`)}};one(n,'nhiều lá');one(dm,'nhiều ♦');one(sv,'nhiều con 7');const w7=s.pl.find(q=>C[q].includes(32));if(w7){P[w7]++;br.push('7♦: '+arNm(w7))}
  s.last=`Tính điểm — ${br.join(' · ')} · Escoba: ${arNm(A)} ${s.esc[A]}, ${arNm(B)} ${s.esc[B]} ⇒ ${arNm(A)} ${P[A]} – ${P[B]} ${arNm(B)}`;arCmp(s,P[A],P[B])}
cr38({k:'escoba',n:'Bắt bài 15',e:'🧹',online:1,desc:'Bộ 40 lá (bỏ 8, 9, 10). Giá trị: Át = 1, 2–7 theo số, J = 8, Q = 9, K = 10. Mỗi người 3 lá, giữa bàn 4 lá ngửa. Đến lượt đánh 1 lá: nếu lá đó cộng với một số lá trên bàn được ĐÚNG 15 thì bắt hết các lá ấy về mình; không thì để lá xuống bàn. Bắt sạch bàn là “ESCOBA” +1 điểm. Hết bài thì chia tiếp. Cuối ván cộng điểm: Escoba, nhiều lá nhất, nhiều ♦ nhất, có 7♦, nhiều con 7 nhất (mỗi mục +1).',
  init:(p,r,a,b)=>{const d=shufR(ESC38,r);return {pl:[a,b],turn:a,win:'',last:'',h:{[a]:d.slice(0,3),[b]:d.slice(3,6)},t:d.slice(6,10),dk:d.slice(10),cap:{[a]:[],[b]:[]},esc:{[a]:0,[b]:0},lc:''}},
  mask:(s,f)=>s.win?s:hd38(s,f),
  act(s,a,w){if(!arMy(s,w)||!s.h[w].includes(a.c))return null;const T=[...new Set(a.t||[])];if(T.some(i=>!(i>=0&&i<s.t.length)))return null;if(T.length&&ev38(a.c)+T.reduce((x,i)=>x+ev38(s.t[i]),0)!==15)return null;
    s=arCl(s);const o=arOth(s,w);s.h[w].splice(s.h[w].indexOf(a.c),1);
    if(T.length){const got=T.map(i=>s.t[i]);s.t=s.t.filter((_,i)=>!T.includes(i));s.cap[w].push(a.c,...got);s.lc=w;s.last=`🧹 ${arNm(w)} đánh ${cN38(a.c)} bắt ${got.map(cN38).join(' ')}`;if(!s.t.length){s.esc[w]++;s.last+=' — ESCOBA! +1'}}
    else{s.t.push(a.c);s.last=`${arNm(w)} đặt ${cN38(a.c)} xuống bàn`}
    if(!s.h[w].length&&!s.h[o].length){if(s.dk.length){s.pl.forEach(q=>s.h[q]=s.dk.splice(0,3))}else{if(s.lc)s.cap[s.lc].push(...s.t);s.t=[];esS38(s);return s}}s.turn=o;return s},
  msg:(s,me)=>s.win?s.last:`Đã bắt: ${arNm(s.pl[0])} ${s.cap[s.pl[0]].length} lá (${s.esc[s.pl[0]]} escoba) · ${arNm(s.pl[1])} ${s.cap[s.pl[1]].length} lá (${s.esc[s.pl[1]]}) — ${s.last||tn38h(s,me)}`,
  view(el,s,me){const o=arOth(s,me),my=arMy(s,me);if(!my||!s.h[me].includes(ES38.c)){ES38.c=null;ES38.t=[]}ES38.t=ES38.t.filter(i=>i<s.t.length);const sum=ES38.c!=null?ev38(ES38.c)+ES38.t.reduce((x,i)=>x+ev38(s.t[i]),0):0;
    el.innerHTML=`<div class="bj"><div class="lbl">${esc(arNm(o))} — ${s.h[o].length} lá · chồng bài còn ${s.dk.length}</div>${rowH38(s.h[o].map(()=>-1),null,'sm')}
      <div class="lbl">Giữa bàn${ES38.c!=null?` · đang cộng: <b>${sum}</b>/15`:''}</div>${rowH38(s.t,(c,i)=>ck38(c,`data-t="${i}"`,(my&&ES38.c!=null?'pk ':'')+(ES38.t.includes(i)?'up':'')),'big')}
      <div class="lbl">Bài của bạn${my?' · chọn 1 lá, rồi chạm lá trên bàn cho đủ 15':''}</div>${rowH38(s.h[me],c=>ck38(c,`data-c="${c}"`,(my?'pk ':'')+(ES38.c===c?'up':'')),'big')}
      ${my&&ES38.c!=null?`<div class="row" style="gap:8px;justify-content:center"><button class="btn" id="esB" data-a="b" ${sum===15&&ES38.t.length?'':'disabled'}>🧹 Bắt (=15)</button><button class="btn ghost" id="esD" data-a="d">⬇️ Đặt xuống bàn</button></div>`:''}</div>`;
    if(!my)return;const rp=()=>{AR.dirty=true;arPaint()};el.querySelectorAll('[data-c]').forEach(x=>x.onclick=()=>{const c=+x.dataset.c;ES38.c=ES38.c===c?null:c;ES38.t=[];rp()});
    el.querySelectorAll('[data-t]').forEach(x=>x.onclick=()=>{if(ES38.c==null)return;const i=+x.dataset.t;ES38.t=ES38.t.includes(i)?ES38.t.filter(j=>j!==i):[...ES38.t,i];rp()});
    const B=el.querySelector('#esB'),D=el.querySelector('#esD');if(B)B.onclick=()=>{const c=ES38.c,t=ES38.t;ES38.c=null;ES38.t=[];arAct({c,t})};if(D)D.onclick=()=>{const c=ES38.c;ES38.c=null;ES38.t=[];arAct({c,t:[]})}}});
/* 6. Ăn nước (German Whist) */
const wv38=c=>c%13===0?13:c%13;
function wOk38(s,w,c){if(s.tc.length!==1)return true;const L=su38(s.tc[0].c);return su38(c)===L||!s.h[w].some(x=>su38(x)===L)}
cr38({k:'whist',n:'Ăn nước (Whist 2 người)',e:'♣️',online:1,desc:'Mỗi người 13 lá; lá ngửa trên chồng bài quyết định chất CHỦ (át chủ bài). Mỗi nước: người dẫn đánh 1 lá, người kia phải đánh CÙNG CHẤT nếu có (không có thì đánh lá chủ để ăn hoặc lá bất kỳ). Lá chủ thắng mọi chất khác; cùng chất thì lá to thắng (Át to nhất). Giai đoạn 1 (13 nước): ai ăn nước được lấy lá NGỬA trên chồng bài, người thua lấy lá úp kế tiếp — tranh lá đẹp! Giai đoạn 2 (13 nước còn lại): ai ăn được nhiều nước hơn thì thắng.',
  init:(p,r,a,b)=>{const d=shufR([...Array(52).keys()],r),dk=d.slice(26),up=dk.pop();return {pl:[a,b],turn:a,win:'',last:'',h:{[a]:d.slice(0,13),[b]:d.slice(13,26)},dk,up,tr:su38(up),ph:1,tk:{[a]:0,[b]:0},tc:[],lt:[]}},
  mask:(s,f)=>hd38(s,f),
  act(s,a,w){if(!arMy(s,w)||!s.h[w].includes(a.c)||!wOk38(s,w,a.c))return null;s=arCl(s);const o=arOth(s,w);s.h[w].splice(s.h[w].indexOf(a.c),1);s.tc.push({w,c:a.c});
    if(s.tc.length<2){s.turn=o;return s}const [L,F]=s.tc,win=su38(F.c)===su38(L.c)?(wv38(F.c)>wv38(L.c)?F.w:L.w):su38(F.c)===s.tr?F.w:L.w,lo=arOth(s,win);s.lt=s.tc;s.tc=[];
    if(s.ph===1){s.h[win].push(s.up);s.h[lo].push(s.dk.pop());s.last=`${arNm(win)} ăn nước, lấy lá ${cN38(s.up)}`;if(s.dk.length)s.up=s.dk.pop();else{s.up=-1;s.ph=2;s.last+=' — sang giai đoạn 2: tính nước!'}}
    else{s.tk[win]++;s.last=`${arNm(win)} ăn nước`;if(!s.h[win].length){arCmp(s,s.tk[s.pl[0]],s.tk[s.pl[1]]);return s}}s.turn=win;return s},
  msg:(s,me)=>`Chủ ${'♠♥♦♣'[s.tr]} · ${s.ph===1?'GĐ 1: tranh bài':'GĐ 2: '+arNm(s.pl[0])+' '+s.tk[s.pl[0]]+' – '+s.tk[s.pl[1]]+' '+arNm(s.pl[1])} — ${s.last?s.last+' · ':''}${s.win?'':tn38h(s,me)}`,
  view(el,s,me){const o=arOth(s,me),my=arMy(s,me);el.innerHTML=`<div class="bj"><div class="lbl">${esc(arNm(o))} — ${s.h[o].length} lá</div>${rowH38(s.h[o].map(()=>-1),null,'sm')}
      <div class="t31">${s.ph===1&&s.up>=0?`<div class="wh38"><small>Lá ngửa (thưởng)</small>${cardH(s.up)}</div>`:''}<div class="wh38"><small>Nước đang đánh</small><div class="cds">${s.tc.map(x=>cardH(x.c)).join('')||'<span class="mu">—</span>'}</div></div>
      ${s.lt.length&&!s.tc.length?`<div class="wh38 old"><small>Nước vừa rồi</small><div class="cds sm">${s.lt.map(x=>cardH(x.c)).join('')}</div></div>`:''}</div>
      <div class="lbl">Bài của bạn · chủ <b>${'♠♥♦♣'[s.tr]}</b></div>${rowH38(srt38(s.h[me]),c=>ck38(c,`data-c="${c}"`,my?(wOk38(s,me,c)?'pk':'no'):''),'tl-h')}</div>`;
    if(my)el.querySelectorAll('[data-c]').forEach(x=>x.onclick=()=>{const c=+x.dataset.c;if(wOk38(s,me,c))arAct({c})})}});
/* 7. Rút bài không trùng */
cr38({k:'nodup',n:'Rút bài không trùng',e:'🎴',desc:'Đến lượt, rút từng lá bao nhiêu tuỳ thích; điểm tạm = tổng các lá (Át 1 … J 11, Q 12, K 13). Rút trúng lá CÙNG SỐ với một lá đã rút trong lượt là “trùng” — mất hết điểm tạm! Bấm “Dừng” để cất điểm. Rút đủ 7 lá khác số liền một lượt được thưởng +15 và tự cất. Ai đạt mốc trước thì thắng.',
  dims:[{k:'tg',l:'Mốc',o:[[150,'150 điểm'],[100,'100 điểm'],[250,'250 điểm']]}],
  init:(p,r,a,b)=>({pl:[a,b],turn:a,win:'',last:'',dk:shufR([...Array(52).keys()],r),cur:[],pt:{[a]:0,[b]:0},tg:p.tg||150,bust:-1}),
  act(s,a,w){if(!arMy(s,w))return null;s=arCl(s);const o=arOth(s,w),sum=()=>s.cur.reduce((t,c)=>t+c%13+1,0),bank=x=>{const g=sum()+x;s.pt[w]+=g;s.last=`💰 ${arNm(w)} cất ${g} điểm`+(x?' (thưởng 7 lá +15)':'');s.cur=[];if(s.pt[w]>=s.tg)arWin(s,w);else s.turn=o};
    if(a.r){if(!s.dk.length)s.dk=shM38([...Array(52).keys()].filter(c=>!s.cur.includes(c)));const c=s.dk.pop();s.bust=-1;
      if(s.cur.some(x=>x%13===c%13)){s.last=`💥 ${arNm(w)} rút trùng ${rkN38(c%13)} — mất ${sum()} điểm tạm`;s.bust=c;s.cur.push(c);s.lc=s.cur;s.cur=[];s.turn=o;return s}
      s.cur.push(c);s.last='';if(s.cur.length>=7)bank(15);return s}
    if(a.s&&s.cur.length){bank(0);return s}return null},
  msg:(s,me)=>`${arNm(s.pl[0])} ${s.pt[s.pl[0]]} · ${arNm(s.pl[1])} ${s.pt[s.pl[1]]} / ${s.tg} — ${s.last||tn38h(s,me)}`,
  view(el,s,me){const my=arMy(s,me),sum=s.cur.reduce((t,c)=>t+c%13+1,0),show=s.cur.length?s.cur:(s.bust>=0&&s.lc?s.lc:[]);
    el.innerHTML=`<div class="bj"><div class="lbl">${esc(arNm(s.turn))} — điểm tạm <b>${sum}</b> · ${s.cur.length}/7 lá</div>${rowH38(show,c=>ck38(c,'',c===s.bust?'bad38':''),'big')}
      ${my?`<div class="row" style="gap:8px;justify-content:center"><button class="btn" id="ndR" data-a="r">🃏 Rút</button><button class="btn ghost" id="ndS" data-a="s" ${s.cur.length?'':'disabled'}>💰 Dừng (+${sum})</button></div>`:''}</div>`;
    if(my){el.querySelector('#ndR').onclick=()=>arAct({r:1});el.querySelector('#ndS').onclick=()=>arAct({s:1})}}});
/* 8. Xếp bài con 7 (Sevens) */
const sv7ok=(s,c)=>{const r=c%13,u=su38(c),R=s.row[u];return r===6?!R:!!R&&(r===R[0]-1||r===R[1]+1)};
const svCan=(s,w)=>s.h[w].some(c=>sv7ok(s,c)&&(!s.first||c===32));
cr38({k:'sevens',n:'Xếp bài con 7',e:'7️⃣',online:1,desc:'Chia hết 52 lá, mỗi người 26 lá. Người có 7♦ đánh trước và phải đánh lá đó. Mỗi chất được mở bằng con 7, sau đó chỉ được nối tiếp xuống (6, 5 … Át) hoặc lên (8, 9 … K) liền kề ở hai đầu hàng của chất ấy. Đến lượt mà không có lá nào nối được thì phải bỏ lượt. Ai đánh hết bài trước thì thắng — giữ lá chặn đường đối phương là bí quyết!',
  init:(p,r,a,b)=>{const d=shufR([...Array(52).keys()],r),h={[a]:d.slice(0,26),[b]:d.slice(26)};return {pl:[a,b],turn:h[a].includes(32)?a:b,win:'',last:'',h,row:[null,null,null,null],first:1}},
  mask:(s,f)=>hd38(s,f),
  act(s,a,w){if(!arMy(s,w))return null;const o=arOth(s,w);if(a.p){if(svCan(s,w))return null;s=arCl(s);s.last=`${arNm(w)} bỏ lượt`;s.turn=o;return s}
    if(!s.h[w].includes(a.c)||!sv7ok(s,a.c)||(s.first&&a.c!==32))return null;s=arCl(s);const r=a.c%13,u=su38(a.c);s.row[u]=r===6?[6,6]:[Math.min(s.row[u][0],r),Math.max(s.row[u][1],r)];s.h[w].splice(s.h[w].indexOf(a.c),1);s.first=0;
    s.last=`${arNm(w)} đánh ${cN38(a.c)}`;if(!s.h[w].length)arWin(s,w);else s.turn=o;return s},
  msg:(s,me)=>`${arNm(s.pl[0])} còn ${s.h[s.pl[0]].length} · ${arNm(s.pl[1])} còn ${s.h[s.pl[1]].length} — ${s.last?s.last+' · ':''}${s.win?'':tn38h(s,me)}`,
  view(el,s,me){const o=arOth(s,me),my=arMy(s,me),can=my&&svCan(s,me);
    el.innerHTML=`<div class="bj"><div class="lbl">${esc(arNm(o))} — ${s.h[o].length} lá</div><div class="sv38">${[0,1,2,3].map(u=>{const R=s.row[u];return `<div><b class="${u===1||u===2?'red':''}">${'♠♥♦♣'[u]}</b>${R?`<span class="cds sm">${cardH(u*13+R[0])}${R[1]>R[0]?`<i>…</i>${cardH(u*13+R[1])}`:''}</span><small>${rkN38(R[0])}→${rkN38(R[1])}</small>`:'<small>chưa mở (cần 7)</small>'}</div>`}).join('')}</div>
      <div class="lbl">Bài của bạn (${s.h[me].length} lá)</div>${rowH38(srt38(s.h[me]),c=>ck38(c,`data-c="${c}"`,my?(sv7ok(s,c)&&(!s.first||c===32)?'pk':'no'):''),'tl-h')}
      ${my&&!can?'<div class="row" style="justify-content:center"><button class="btn" id="svP" data-a="p">⏭️ Không có lá nối — bỏ lượt</button></div>':''}</div>`;
    if(!my)return;el.querySelectorAll('[data-c]').forEach(x=>x.onclick=()=>arAct({c:+x.dataset.c}));const P=el.querySelector('#svP');if(P)P.onclick=()=>arAct({p:1})}});
