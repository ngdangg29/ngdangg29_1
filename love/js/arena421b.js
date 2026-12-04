/* ================= 4.21 (B): 10 trò đố, bài & xúc xắc MỚI =================
   Đoán chữ · Đoán mã màu · Xúc xắc liều · Xì dách · Cao hay thấp · Lô tô · Nhớ chuỗi · Nối từ · Sút phạt đền · Đoán qua emoji */
/* 18. Đoán chữ (người đặt – người đoán) */
const HG_W=['hoa hong','ca phe sua','pho bo','ha noi','sai gon','bien xanh','tinh yeu','mua xuan','con meo','banh mi','trang ram','dong ho','may bay','xe dap','ao dai','non la','sinh nhat','hen ho','ngoi sao','cau vong','dao lat','hoi an','tra sua','gau bong','ky niem','nu cuoi','ban tay','chocolate','que huong','mua thu'];
const hgN=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/[^a-z ]/g,'').replace(/\s+/g,' ').trim();
function hgSetter(s){return s.pl[s.r]}
arReg({k:'hang',n:'Đoán chữ (treo cổ)',e:'🔤',cat:'mind',online:1,desc:'Mỗi người lần lượt đặt 1 từ bí mật (không dấu) kèm gợi ý; người kia đoán từng chữ cái. Đoán sai mất 1 ❤️. Sau 2 vòng, ai giải được từ mà còn nhiều ❤️ hơn thì thắng.',
  dims:[{k:'lv',l:'Số mạng',o:[[5,'5 ❤️'],[7,'7 ❤️'],[9,'9 ❤️']]}],init:(p,r,a,b)=>({r:0,ph:'set',word:'',hint:'',pat:'',gs:[],lives:p.lv,res:{},prev:'',pl:[a,b],turn:a,win:''}),
  mask(s,f){return s.ph==='guess'&&f!==hgSetter(s)?{...s,word:''}:s},
  act(s,a,w){s=arCl(s);const st=hgSetter(s),gu=arOth(s,st);const pat=()=>s.word.split('').map(c=>c===' '||s.gs.includes(c)?c:'_').join('');
    const next=()=>{s.prev=s.word;s.r++;if(s.r>=2){arCmp(s,s.res[s.pl[0]]||0,s.res[s.pl[1]]||0);return s}s.ph='set';s.word='';s.hint='';s.pat='';s.gs=[];s.lives=AR.p.lv;s.turn=hgSetter(s);return s};
    if(s.ph==='set'){if(w!==st)return null;const t=hgN(a.wd);if(t.replace(/ /g,'').length<2||t.length>30)return null;s.word=t;s.hint=String(a.hint||'').slice(0,40);s.pat=pat();s.ph='guess';s.turn=gu;return s}
    if(w!==gu||!/^[a-z]$/.test(a.l)||s.gs.includes(a.l))return null;s.gs.push(a.l);s.pat=pat();if(s.word.includes(a.l)){if(!s.pat.includes('_')){s.res[w]=s.lives;return next()}}else{s.lives--;if(s.lives<=0){s.res[w]=0;return next()}}return s},
  msg(s,me){const st=hgSetter(s);return s.ph==='set'?(st===me?'✍️ Đặt 1 từ bí mật cho người ấy đoán':'⏳ '+arNm(st)+' đang nghĩ từ…'):(st===me?'👀 Người ấy đang đoán từ của bạn':'👉 Đoán từng chữ cái')+` · vòng ${s.r+1}/2`},
  view(el,s,me){const st=hgSetter(s),res=s.pl.map(w=>`${esc(arNm(w))}: ${s.res[w]!=null?s.res[w]+' ❤️':'–'}`).join(' · ');
    if(s.ph==='set'){el.innerHTML=st===me?`<form id="hgF" class="hgf"><input id="hgW" maxlength="30" placeholder="Từ bí mật (vd: hoa hồng)" autocomplete="off"><input id="hgH" maxlength="40" placeholder="Gợi ý (vd: loài hoa)"><div class="row" style="gap:6px"><button type="button" class="btn ghost sm" id="hgR">🎲 Từ ngẫu nhiên</button><button class="btn" style="flex:1">✅ Giao từ</button></div></form>`:`<div class="cin-empty">⏳ Đang chờ ${esc(arNm(st))} đặt từ…</div>`;
      el.insertAdjacentHTML('beforeend',`${s.prev?`<div class="mu sm">Từ vòng trước: <b>${esc(s.prev)}</b></div>`:''}<div class="mu sm">${res}</div>`);
      const f=el.querySelector('#hgF');if(f){el.querySelector('#hgR').onclick=()=>{el.querySelector('#hgW').value=HG_W[Math.floor(Math.random()*HG_W.length)]};f.onsubmit=e=>{e.preventDefault();const v=el.querySelector('#hgW').value;if(hgN(v).replace(/ /g,'').length<2){toast('Từ cần ít nhất 2 chữ cái');return}arAct({wd:v,hint:el.querySelector('#hgH').value})}}return}
    const guess=me!==st;el.innerHTML=`<div class="hg"><div class="hg-p">${s.pat.split('').map(c=>c===' '?'<i class="sp"></i>':`<i>${c==='_'?'':c}</i>`).join('')}</div>${s.hint?`<div class="sm">💡 Gợi ý: ${esc(s.hint)}</div>`:''}
      <div class="hg-l">${'❤️'.repeat(s.lives)}${'🖤'.repeat(Math.max(0,AR.p.lv-s.lives))}</div>${!guess?`<div class="mu sm">Từ của bạn: <b>${esc(s.word)}</b></div>`:''}
      <div class="hg-k">${'abcdefghijklmnopqrstuvwxyz'.split('').map(c=>`<button data-l="${c}" class="${s.gs.includes(c)?(s.pat.includes(c)?'ok':'no'):''}" ${!guess||s.gs.includes(c)?'disabled':''}>${c}</button>`).join('')}</div><div class="mu sm">${res}</div></div>`;
    if(guess)el.querySelectorAll('[data-l]').forEach(x=>x.onclick=()=>arAct({l:x.dataset.l}))}});
/* 19. Đoán mã màu */
const MMC=['🔴','🟠','🟡','🟢','🔵','🟣','🟤','⚫'];
function mmFb(c,g){let b=0;const A={},B={};c.forEach((v,i)=>{if(g[i]===v)b++;else{A[v]=(A[v]||0)+1;B[g[i]]=(B[g[i]]||0)+1}});let w=0;for(const k in A)w+=Math.min(A[k],B[k]||0);return {b,w}}
arReg({k:'mm',n:'Đoán mã màu',e:'🟣',cat:'mind',online:1,desc:'Mỗi người đặt 1 mã màu bí mật cho người kia. Lần lượt đoán mã của nhau: ⚫ = đúng màu đúng chỗ, ⚪ = đúng màu sai chỗ. Ai giải được mã trong ít lượt hơn thì thắng (đi sau được đoán bù cho công bằng).',
  dims:[{k:'len',l:'Độ dài mã',o:[[4,'4 ô'],[5,'5 ô']]},{k:'nc',l:'Số màu',o:[[6,'6 màu'],[8,'8 màu']]}],init:(p,r,a,b)=>({code:{},ph:'set',hist:{[a]:[],[b]:[]},solved:{},pl:[a,b],turn:a,win:''}),
  mask(s,f){return {...s,code:s.code[f]?{[f]:s.code[f]}:{}}},
  act(s,a,w){const p=AR.p,ok=g=>Array.isArray(g)&&g.length===p.len&&g.every(v=>Number.isInteger(v)&&v>=0&&v<p.nc);s=arCl(s);
    if(s.ph==='set'){if(s.code[w]||!ok(a.code))return null;s.code[w]=a.code;if(s.code[s.pl[0]]&&s.code[s.pl[1]])s.ph='play';return s}
    if(!arMy(s,w)||!ok(a.g))return null;const o=arOth(s,w),fb=mmFb(s.code[o],a.g);s.hist[w].push({g:a.g,...fb});if(fb.b===p.len)s.solved[w]=s.hist[w].length;
    if(w===s.pl[1]){const A=s.solved[s.pl[0]],B=s.solved[s.pl[1]];if(A||B){arWin(s,A&&B?'draw':A?s.pl[0]:s.pl[1]);return s}if(s.hist[w].length>=10){arWin(s,'draw');return s}}s.turn=o;return s},
  msg(s,me){return s.ph==='set'?(s.code[me]?'⏳ Chờ người ấy đặt mã…':'🔐 Đặt mã bí mật cho người ấy'):arMy(s,me)?'👉 Đoán mã của người ấy':'⏳ Người ấy đang đoán'},
  view(el,s,me,p){const o=arOth(s,me),pal=MMC.slice(0,p.nc);AR.mmIn=AR.mmIn||[];const row=g=>g.map(v=>MMC[v]).join(''),fb=h=>'⚫'.repeat(h.b)+'⚪'.repeat(h.w)+'·'.repeat(p.len-h.b-h.w);
    const inp=(btn)=>`<div class="mm-in">${[...Array(p.len)].map((_,i)=>`<span>${AR.mmIn[i]!=null?MMC[AR.mmIn[i]]:'◻️'}</span>`).join('')}</div><div class="mm-p">${pal.map((c,i)=>`<button data-c="${i}">${c}</button>`).join('')}<button data-c="del">⌫</button><button data-c="rnd">🎲</button></div><button class="btn" id="mmGo" ${AR.mmIn.length===p.len?'':'disabled'}>${btn}</button>`;
    const list=(w)=>`<div class="mm-h">${s.hist[w].map((h,i)=>`<div><small>${i+1}</small><span>${row(h.g)}</span><b>${fb(h)}</b></div>`).join('')||'<div class="mu sm">Chưa đoán lần nào</div>'}</div>`;
    if(s.ph==='set')el.innerHTML=s.code[me]?`<div class="cin-empty">🔐 Mã của bạn: ${row(s.code[me])}<span>Đang chờ ${esc(arNm(o))} đặt mã…</span></div>`:inp('🔐 Đặt mã này');
    else el.innerHTML=`<div class="lbl">🎯 Bạn đoán mã của ${esc(arNm(o))}</div>${list(me)}${arMy(s,me)?inp('Đoán'):''}<div class="lbl">🛡️ ${esc(arNm(o))} đoán mã của bạn (${row(s.code[me]||[])})</div>${list(o)}`;
    el.querySelectorAll('[data-c]').forEach(x=>x.onclick=()=>{const c=x.dataset.c;if(c==='del')AR.mmIn.pop();else if(c==='rnd')AR.mmIn=[...Array(p.len)].map(()=>Math.floor(Math.random()*p.nc));else if(AR.mmIn.length<p.len)AR.mmIn.push(+c);AR.dirty=true;arPaint()});
    const g=el.querySelector('#mmGo');if(g)g.onclick=()=>{const v=AR.mmIn.slice();AR.mmIn=[];arAct(s.ph==='set'?{code:v}:{g:v})}}});
/* 20. Xúc xắc liều */
arReg({k:'pig',n:'Xúc xắc liều',e:'🎲',cat:'card',desc:'Đến lượt, gieo bao nhiêu lần tuỳ thích để cộng điểm tạm. Gieo ra 1 là mất sạch điểm tạm và mất lượt! Bấm “Giữ” để cất điểm tạm vào tổng. Ai đạt mốc trước thì thắng.',
  dims:[{k:'tg',l:'Mốc thắng',o:[[30,'30 điểm'],[50,'50 điểm'],[100,'100 điểm']]}],init:(p,r,a,b)=>({pts:{},tt:0,d:0,pl:[a,b],turn:a,win:'',last:''}),
  act(s,a,w){if(!arMy(s,w))return null;s=arCl(s);if(a.h){if(!s.tt)return null;s.pts[w]=(s.pts[w]||0)+s.tt;s.last=`💰 ${arNm(w)} giữ ${s.tt} điểm`;s.tt=0;if(s.pts[w]>=AR.p.tg)arWin(s,w);else s.turn=arOth(s,w);return s}
    const d=1+Math.floor(Math.random()*6);s.d=d;s.k=(s.k||0)+1;if(d===1){s.last=`💥 ${arNm(w)} gieo ra 1 — mất ${s.tt} điểm tạm`;s.tt=0;s.turn=arOth(s,w)}else{s.tt+=d;s.last=''}return s},
  msg(s,me){return `${arNm(s.pl[0])} ${s.pts[s.pl[0]]||0} · ${arNm(s.pl[1])} ${s.pts[s.pl[1]]||0} / ${AR.p.tg}${s.last?' — '+s.last:''}`},
  view(el,s,me){const my=arMy(s,me);el.innerHTML=`<div class="pig"><span class="dice ${s.d===1?'bad':''}">${s.d?'⚀⚁⚂⚃⚄⚅'[s.d-1]:'🎲'}</span><div>Điểm tạm của ${esc(arNm(s.turn))}: <b>${s.tt}</b></div>
    ${my?`<div class="row" style="gap:10px"><button class="btn" id="pgR">🎲 Gieo</button><button class="btn ghost" id="pgH" ${s.tt?'':'disabled'}>💰 Giữ ${s.tt}</button></div>`:''}</div>`;
    if(my){el.querySelector('#pgR').onclick=()=>arAct({r:1});el.querySelector('#pgH').onclick=()=>arAct({h:1})}}});
/* 21. Xì dách */
const bjV=h=>{let v=0,a=0;h.forEach(c=>{const r=c%13;v+=r===0?1:r>=9?10:r+1;if(r===0)a++});return a&&v+10<=21?v+10:v};
const bjR=h=>{if(h.length===2&&h.every(c=>c%13===0))return 5;if(h.length===2&&h.some(c=>c%13===0)&&h.some(c=>c%13>=9))return 4;if(bjV(h)>21)return 0;if(h.length>=5)return 3;return 2};
const bjN=['Quắc (quá 21)','','Điểm thường','Ngũ linh','Xì dách','Xì bàn'];
const cardH=c=>c<0?'<span class="cd bk">🂠</span>':`<span class="cd ${[1,2].includes((c/13)|0)?'red':''}">${['A','2','3','4','5','6','7','8','9','10','J','Q','K'][c%13]}<i>${'♠♥♦♣'[(c/13)|0]}</i></span>`;
arReg({k:'bj',n:'Xì dách đối kháng',e:'🃏',cat:'card',online:1,desc:'Mỗi người 2 lá, người ấy chỉ thấy lá đầu của bạn. Lần lượt rút thêm hoặc dằn bài. Gần 21 nhất mà không quá thì thắng. Xì bàn (2 lá Át) > Xì dách (Át + 10/J/Q/K) > Ngũ linh (5 lá ≤ 21) > điểm thường. Chưa đủ 16 điểm thì chưa được dằn (luật “đủ tuổi”).',
  dims:[{k:'du',l:'Luật đủ tuổi',o:[[1,'Phải đủ 16 mới dằn'],[0,'Không bắt buộc']]}],
  init:(p,r,a,b)=>{const d=shufR([...Array(52).keys()],r);const s={d,di:4,h:{[a]:[d[0],d[2]],[b]:[d[1],d[3]]},st:{[a]:'play',[b]:'play'},ph:'play',pl:[a,b],turn:a,win:''};if(bjR(s.h[a])>=4||bjR(s.h[b])>=4)bjEnd(s);return s},
  mask(s,f){if(s.ph==='end')return {...s,d:[]};const o=arOth(s,f);return {...s,d:[],h:{[f]:s.h[f],[o]:s.h[o].map((c,i)=>i?-1:c)}}},
  act(s,a,w){if(!arMy(s,w)||s.ph!=='play')return null;s=arCl(s);const h=s.h[w];if(a.s){if(AR.p.du&&bjV(h)<16)return null;s.st[w]='stand'}else{h.push(s.d[s.di++]);if(bjV(h)>21)s.st[w]='bust';else if(h.length>=5)s.st[w]='stand'}
    if(s.st[w]!=='play'){if(w===s.pl[0])s.turn=s.pl[1];else bjEnd(s)}return s},
  msg(s,me){if(s.ph==='end')return '';return arMy(s,me)?`👉 Bạn đang ${bjV(s.h[me])} điểm — rút hay dằn?`:`⏳ ${arNm(s.turn)} đang rút bài`},
  view(el,s,me){const o=arOth(s,me),my=arMy(s,me)&&s.ph==='play',v=bjV(s.h[me]);
    el.innerHTML=`<div class="bj"><div class="lbl">${esc(arNm(o))}${s.ph==='end'?` — ${bjV(s.h[o])} điểm · ${bjN[bjR(s.h[o])]}`:''}</div><div class="cds">${s.h[o].map(cardH).join('')}</div>
      <div class="lbl">Bài của bạn — ${v} điểm${s.ph==='end'?' · '+bjN[bjR(s.h[me])]:''}</div><div class="cds">${s.h[me].map(cardH).join('')}</div>
      ${my?`<div class="row" style="gap:10px;justify-content:center"><button class="btn" id="bjH">🃏 Rút</button><button class="btn ghost" id="bjS" ${AR.p.du&&v<16?'disabled':''}>✋ Dằn${AR.p.du&&v<16?' (chưa đủ 16)':''}</button></div>`:''}</div>`;
    if(my){el.querySelector('#bjH').onclick=()=>arAct({h:1});el.querySelector('#bjS').onclick=()=>arAct({s:1})}}});
function bjEnd(s){s.ph='end';const [A,B]=s.pl,ra=bjR(s.h[A]),rb=bjR(s.h[B]),va=bjV(s.h[A]),vb=bjV(s.h[B]);if(ra!==rb)arWin(s,ra>rb?A:B);else if(ra===0||va===vb)arWin(s,'draw');else if(ra===3)arWin(s,va<vb?A:B);else arWin(s,va>vb?A:B)}
/* 22. Cao hay thấp */
arReg({k:'hilo',n:'Cao hay thấp',e:'🔼',cat:'card',desc:'Đoán lá bài tiếp theo CAO hơn hay THẤP hơn lá đang mở (Át nhỏ nhất, K lớn nhất; bằng thì không tính). Đoán đúng thì chuỗi điểm tăng, đoán sai mất cả chuỗi và mất lượt. Bấm “Chốt” để cất chuỗi vào tổng. Ai đạt mốc trước thắng.',
  dims:[{k:'tg',l:'Mốc thắng',o:[[10,'10 điểm'],[15,'15 điểm'],[20,'20 điểm']]}],init:(p,r,a,b)=>({cur:Math.floor(r()*52),st:0,pts:{},pl:[a,b],turn:a,win:'',last:''}),
  act(s,a,w){if(!arMy(s,w))return null;s=arCl(s);if(a.b){if(!s.st)return null;s.pts[w]=(s.pts[w]||0)+s.st;s.last=`💰 ${arNm(w)} chốt ${s.st} điểm`;s.st=0;if(s.pts[w]>=AR.p.tg)arWin(s,w);else s.turn=arOth(s,w);return s}
    const n=Math.floor(Math.random()*52),c=s.cur%13,d=n%13;s.prev=s.cur;s.cur=n;if(c===d){s.last='🟰 Bằng nhau — không tính';return s}if((a.g==='hi')===(d>c)){s.st++;s.last=`✅ Đúng! chuỗi ${s.st}`}else{s.last=`❌ ${arNm(w)} đoán sai, mất chuỗi ${s.st}`;s.st=0;s.turn=arOth(s,w)}return s},
  msg(s,me){return `${arNm(s.pl[0])} ${s.pts[s.pl[0]]||0} · ${arNm(s.pl[1])} ${s.pts[s.pl[1]]||0} / ${AR.p.tg} — ${s.last||(arMy(s,me)?'👉 lượt bạn':'lượt '+arNm(s.turn))}`},
  view(el,s,me){const my=arMy(s,me);el.innerHTML=`<div class="pig"><div class="cds big">${s.prev!=null?`<span class="old">${cardH(s.prev)}</span>`:''}${cardH(s.cur)}</div><div>Chuỗi hiện tại: <b>${s.st}</b></div>
    ${my?`<div class="row" style="gap:8px;flex-wrap:wrap;justify-content:center"><button class="btn" data-g="hi">🔼 Cao hơn</button><button class="btn" data-g="lo">🔽 Thấp hơn</button><button class="btn ghost" id="hlB" ${s.st?'':'disabled'}>💰 Chốt ${s.st}</button></div>`:''}</div>`;
    if(my){el.querySelectorAll('[data-g]').forEach(x=>x.onclick=()=>arAct({g:x.dataset.g}));el.querySelector('#hlB').onclick=()=>arAct({b:1})}}});
/* 23. Lô tô */
arReg({k:'loto',n:'Lô tô (Bingo)',e:'🎱',cat:'card',online:1,rt:1,desc:'Mỗi người một tấm vé 5×5. Máy xướng số liên tục — có số trên vé thì chạm để đánh dấu. Đủ 1 hàng ngang, dọc hoặc chéo thì bấm “KINH!” trước người ấy là thắng. Kinh sai bị khoá 5 giây.',
  dims:[{k:'iv',l:'Tốc độ xướng',o:[[4,'4 giây/số'],[3,'3 giây/số'],[2,'2 giây/số']]}],
  init:(p,r,a,b)=>{const card=()=>{const C=Array(25).fill(0);for(let c=0;c<5;c++){const N=shufR([...Array(15)].map((_,i)=>c*15+i+1),r).slice(0,5);N.forEach((n,k)=>C[k*5+c]=n)}C[12]=0;return C},mk=()=>{const M=Array(25).fill(0);M[12]=1;return M};
    return {cd:{[a]:card(),[b]:card()},mk:{[a]:mk(),[b]:mk()},q:shufR([...Array(75)].map((_,i)=>i+1),r),dr:[],t:3,lk:{},pl:[a,b],win:'',last:''}},
  mask:s=>({...s,q:[]}),
  act(s,a,w){if(s.win||(s.lk[w]||0)>Date.now())return null;s=arCl(s);if(a.k){const M=s.mk[w],L=[];for(let i=0;i<5;i++){L.push([0,1,2,3,4].map(k=>i*5+k));L.push([0,1,2,3,4].map(k=>k*5+i))}L.push([0,6,12,18,24],[4,8,12,16,20]);
      if(L.some(l=>l.every(j=>M[j])))arWin(s,w);else{s.lk[w]=Date.now()+5000;s.last=`❌ ${arNm(w)} kinh sai — khoá 5 giây`}return s}
    const n=s.cd[w][a.m];if(a.m===12||!s.dr.includes(n)||s.mk[w][a.m])return null;s.mk[w][a.m]=1;return s},
  tick(s,dt){s.t-=dt;if(s.t>0)return false;if(s.dr.length>=75){arWin(s,'draw');return true}s.t=AR.p.iv;s.dr.push(s.q[s.dr.length]);return true},
  msg(s){const o=s.pl;return `Đã xướng ${s.dr.length} số · ${arNm(o[0])} đánh ${s.mk[o[0]].filter(Boolean).length-1} · ${arNm(o[1])} đánh ${s.mk[o[1]].filter(Boolean).length-1}${s.last?' — '+s.last:''}`},
  view(el,s,me){const C=s.cd[me],M=s.mk[me],last=s.dr[s.dr.length-1],lk=(s.lk[me]||0)>Date.now();
    el.innerHTML=`<div class="lt"><div class="lt-n">${last||'…'}</div><div class="lt-h">${s.dr.slice(-8,-1).reverse().map(n=>`<span>${n}</span>`).join('')}</div>
      <div class="lt-c"><b>B</b><b>I</b><b>N</b><b>G</b><b>O</b>${C.map((n,i)=>`<button data-m="${i}" class="${M[i]?'on':''} ${n&&s.dr.includes(n)&&!M[i]?'can':''}">${i===12?'⭐':n}</button>`).join('')}</div>
      <button class="btn lt-k" id="ltK" ${lk||s.win?'disabled':''}>📣 KINH!</button></div>`;
    el.querySelectorAll('[data-m]').forEach(x=>x.onclick=()=>arAct({m:+x.dataset.m}));el.querySelector('#ltK').onclick=()=>arAct({k:1})}});
/* 24. Nhớ chuỗi */
const SMC=['#e63946','#2b9348','#1d4ed8','#e9c46a','#7b2cbf','#f77f00','#06d6a0','#ff8fab','#8d99ae'];
arReg({k:'simon',n:'Nhớ chuỗi màu',e:'🎨',cat:'mind',desc:'Mỗi lượt: bấm lại ĐÚNG toàn bộ chuỗi màu từ đầu, rồi thêm 1 màu mới vào cuối. Người ấy nhìn thấy bạn bấm (nút sáng lên) — phải nhớ để lặp lại. Bấm sai là thua!',
  dims:[{k:'n',l:'Số nút',o:[[4,'4 nút'],[6,'6 nút'],[9,'9 nút']]}],init:(p,r,a,b)=>({seq:[],k:0,fl:{n:0},pl:[a,b],turn:a,win:''}),
  act(s,a,w){if(!arMy(s,w)||!(a.i>=0&&a.i<AR.p.n))return null;s=arCl(s);s.fl={i:a.i,n:s.fl.n+1,w};if(s.k<s.seq.length){if(s.seq[s.k]!==a.i){s.miss=s.seq[s.k];arWin(s,arOth(s,w));return s}s.k++;return s}s.seq.push(a.i);s.k=0;s.turn=arOth(s,w);return s},
  msg(s,me){return s.win?`Chuỗi dài ${s.seq.length}`:arMy(s,me)?(s.k<s.seq.length?`👉 Lặp lại chuỗi: bước ${s.k+1}/${s.seq.length}`:'✨ Đúng hết! Giờ thêm 1 màu mới'):`👀 Nhìn ${arNm(s.turn)} bấm (chuỗi dài ${s.seq.length})`},
  view(el,s,me,p){const my=arMy(s,me),cols=p.n===4?2:3;el.innerHTML=`<div class="sm-g" style="grid-template-columns:repeat(${cols},1fr)">${SMC.slice(0,p.n).map((c,i)=>`<button data-i="${i}" style="background:${c}" class="${s.win&&s.miss===i?'miss':''}"></button>`).join('')}</div>`;
    if(s.fl.n&&AR.flN!==s.fl.n){AR.flN=s.fl.n;const b=el.querySelector(`[data-i="${s.fl.i}"]`);if(b){b.classList.add('fl');setTimeout(()=>b.classList.remove('fl'),380)}}
    if(my)el.querySelectorAll('[data-i]').forEach(x=>x.addEventListener('pointerdown',e=>{e.preventDefault();x.classList.add('fl');try{sfx('tap')}catch(z){}arAct({i:+x.dataset.i})}))}});
/* 25. Nối từ */
const CH_START=['tình yêu','mùa xuân','bạn bè','học sinh','gia đình','quê hương','hoa hồng','trăng tròn','bầu trời','cà phê','ngôi nhà','con đường','mặt trời','biển cả','cây xanh'];
const chN=t=>String(t||'').normalize('NFC').toLowerCase().trim().replace(/\s+/g,' ');
function chOk(s,t){const S2=t.split(' ');if(S2.length!==2||!S2.every(x=>/^\p{L}+$/u.test(x)))return 'Từ phải gồm đúng 2 tiếng';const last=s.words[s.words.length-1].w.split(' ')[1];if(S2[0]!==last)return `Từ phải bắt đầu bằng “${last}”`;if(s.words.some(x=>x.w===t))return 'Từ này dùng rồi';return ''}
arReg({k:'chain',n:'Nối từ',e:'🔗',cat:'mind',rt:1,desc:'Nối từ tiếng Việt 2 tiếng: tiếng đầu của từ bạn phải trùng tiếng cuối của từ trước (vd: tình yêu → yêu thương → thương nhớ…). Hết giờ hoặc bó tay mất 1 ❤️. Thấy từ vô nghĩa thì bấm “Phản đối” — người kia mất 1 ❤️ và phải nối lại. Hết ❤️ là thua.',
  dims:[{k:'T',l:'Thời gian mỗi lượt',o:[[20,'20 giây'],[30,'30 giây'],[45,'45 giây']]},{k:'lv',l:'Số mạng',o:[[2,'2 ❤️'],[3,'3 ❤️']]}],
  init:(p,r,a,b)=>({words:[{w:CH_START[Math.floor(r()*CH_START.length)],by:''}],lv:{[a]:p.lv,[b]:p.lv},dl:Date.now()+p.T*1000+3000,pl:[a,b],turn:a,win:'',last:''}),
  act(s,a,w){if(!arMy(s,w))return null;s=arCl(s);const o=arOth(s,w),T=AR.p.T*1000,lose=x=>{s.lv[x]--;if(s.lv[x]<=0){arWin(s,arOth(s,x));return true}return false};
    if(a.ch){const L=s.words[s.words.length-1];if(L.by!==o)return null;s.words.pop();s.last=`🙅 ${arNm(w)} phản đối “${L.w}” — ${arNm(o)} mất 1 ❤️`;if(!lose(o)){s.turn=o;s.dl=Date.now()+T}return s}
    if(a.sk){s.last=`🏳️ ${arNm(w)} bó tay`;if(!lose(w)){s.turn=o;s.dl=Date.now()+T}return s}
    const t=chN(a.wd);if(chOk(s,t))return null;s.words.push({w:t,by:w});s.last='';s.turn=o;s.dl=Date.now()+T;return s},
  tick(s,dt,inp,now){const rem=Math.ceil((s.dl-now)/1000);if(rem<=0){s.lv[s.turn]--;s.last=`⏰ ${arNm(s.turn)} hết giờ — mất 1 ❤️`;if(s.lv[s.turn]<=0)arWin(s,arOth(s,s.turn));else{s.turn=arOth(s,s.turn);s.dl=now+AR.p.T*1000}return true}if(rem!==s.rs){s.rs=rem;return true}return false},
  msg(s){return `${arNm(s.pl[0])} ${'❤️'.repeat(Math.max(0,s.lv[s.pl[0]]))} · ${arNm(s.pl[1])} ${'❤️'.repeat(Math.max(0,s.lv[s.pl[1]]))}${s.last?' — '+s.last:''}`},
  view(el,s,me){const my=arMy(s,me),L=s.words[s.words.length-1],need=L.w.split(' ')[1],rem=Math.max(0,Math.ceil((s.dl-(Date.now()+(AR.host?0:AR.off)))/1000)),key=s.words.length+'|'+s.turn+'|'+s.win;
    const tm=el.querySelector('#chT');if(el._k===key&&tm){tm.textContent='⏱️ '+rem+'s';tm.classList.toggle('hot',rem<=5);return}el._k=key;
    el.innerHTML=`<div class="chn"><div class="chn-l">${s.words.slice(-7).map((x,i,A)=>`<span class="${i===A.length-1?'cur':''} ${x.by?'p'+s.pl.indexOf(x.by):''}">${esc(x.w)}</span>`).join('<i>→</i>')}</div>
      <div class="row" style="gap:8px;justify-content:center;align-items:center"><b class="chn-need">${esc(need)} …</b><span id="chT" class="chn-t">⏱️ ${rem}s</span></div>
      ${my?`<form id="chF" class="row" style="gap:6px"><input id="chI" placeholder="${esc(need)} …" autocomplete="off" autocapitalize="off" spellcheck="false" style="flex:1"><button class="btn">Nối</button></form><div class="row" style="gap:6px;justify-content:center">${L.by&&L.by!==me?'<button class="btn ghost sm" id="chC">🙅 Phản đối từ vừa rồi</button>':''}<button class="btn ghost sm" id="chS">🏳️ Bó tay</button></div>`:`<div class="mu sm">⏳ ${esc(arNm(s.turn))} đang nghĩ…</div>`}</div>`;
    const f=el.querySelector('#chF');if(!f)return;const i=el.querySelector('#chI');i.value=need+' ';setTimeout(()=>{i.focus();i.setSelectionRange(i.value.length,i.value.length)},30);
    f.onsubmit=e=>{e.preventDefault();const t=chN(i.value),er=chOk(s,t);if(er){toast('⚠️ '+er);return}arAct({wd:t})};const c=el.querySelector('#chC');if(c)c.onclick=()=>arAct({ch:1});el.querySelector('#chS').onclick=()=>arAct({sk:1})}});
/* 26. Sút phạt đền */
arReg({k:'pen',n:'Sút phạt đền',e:'⚽',cat:'card',online:1,desc:'Thay phiên sút – bắt. Người sút chọn 1 trong 6 góc khung thành, thủ môn chọn bay sang cột trái/giữa/phải — cả hai chọn bí mật. Thủ môn bay đúng cột là cản phá. Mỗi người 5 quả; hoà thì đá luân lưu từng cặp.',
  dims:[],init:(p,r,a,b)=>({k:0,g:{},pk:{},res:[],pl:[a,b],win:''}),
  mask(s,f){return {...s,pk:Object.fromEntries(Object.entries(s.pk).map(([k,v])=>[k,k===f?v:'?']))}},
  act(s,a,w){if(s.win||s.pk[w]!=null)return null;const sh=s.pl[s.k%2];if(w===sh?!(a.z>=0&&a.z<6):!(a.c>=0&&a.c<3))return null;s=arCl(s);s.pk[w]=w===sh?a.z:a.c;const kp=arOth(s,sh);
    if(s.pk[sh]!=null&&s.pk[kp]!=null){const z=s.pk[sh],c=s.pk[kp],goal=z%3!==c;s.res.push({sh,z,c,goal});if(goal)s.g[sh]=(s.g[sh]||0)+1;s.k++;s.pk={};const [A,B]=s.pl,ga=s.g[A]||0,gb=s.g[B]||0,ka=Math.ceil(s.k/2),kb=Math.floor(s.k/2);
      if(s.k<=10){const ra=5-ka,rb=5-kb;if(ga+ra<gb)arWin(s,B);else if(gb+rb<ga)arWin(s,A);else if(s.k===10&&ga!==gb)arWin(s,ga>gb?A:B)}else if(s.k%2===0&&ga!==gb)arWin(s,ga>gb?A:B);if(!s.win&&s.k>=30)arWin(s,'draw')}return s},
  msg(s,me){const sh=s.pl[s.k%2];return s.win?'':`Quả ${Math.floor(s.k/2)+1} · ${sh===me?'⚽ Bạn SÚT — chọn góc':'🧤 Bạn BẮT — chọn cột bay'}${s.pk[me]!=null?' · ⏳ chờ người ấy…':''}`},
  view(el,s,me){const sh=s.pl[s.k%2],L=s.res[s.res.length-1],mine=s.pk[me]!=null&&s.pk[me]!=='?';const hist=w=>s.res.filter(x=>x.sh===w).map(x=>x.goal?'⚽':'❌').join('')||'–';
    el.innerHTML=`<div class="pen"><div class="pen-h"><span>${esc(arNm(s.pl[0]))}: ${hist(s.pl[0])} <b>${s.g[s.pl[0]]||0}</b></span><span>${esc(arNm(s.pl[1]))}: ${hist(s.pl[1])} <b>${s.g[s.pl[1]]||0}</b></span></div>
      ${L?`<div class="mu sm">${esc(arNm(L.sh))} sút ${['góc trên trái','chính giữa trên','góc trên phải','góc dưới trái','chính giữa dưới','góc dưới phải'][L.z]} · thủ môn bay ${['trái','giữa','phải'][L.c]} → <b>${L.goal?'⚽ VÀO!':'🧤 CẢN PHÁ!'}</b></div>`:''}
      <div class="pen-g">${[...Array(6)].map((_,z)=>`<button data-z="${z}" class="${L&&L.z===z?'lz':''} ${mine&&sh===me&&s.pk[me]===z?'pick':''}" ${sh!==me||s.pk[me]!=null||s.win?'disabled':''}>${L&&L.z===z?(L.goal?'⚽':'🧤⚽'):''}</button>`).join('')}</div>
      <div class="pen-k">${[0,1,2].map(c=>`<button data-c="${c}" class="${mine&&sh!==me&&s.pk[me]===c?'pick':''}" ${sh===me||s.pk[me]!=null||s.win?'disabled':''}>🧤 ${['Trái','Giữa','Phải'][c]}</button>`).join('')}</div></div>`;
    el.querySelectorAll('[data-z]').forEach(x=>x.onclick=()=>arAct({z:+x.dataset.z}));el.querySelectorAll('[data-c]').forEach(x=>x.onclick=()=>arAct({c:+x.dataset.c}))}});
/* 27. Đoán qua emoji */
const EMQ=[['phim','🦁👑','Vua sư tử'],['phim','❄️👸⛄','Nữ hoàng băng giá'],['phim','🧜‍♀️🌊🦀','Nàng tiên cá'],['phim','🕷️🧑🕸️','Người nhện'],['phim','🚢🧊💔','Titanic'],['phim','🦖🏝️🚙','Công viên kỷ Jura'],['phim','🧙‍♂️⚡👓','Harry Potter'],['phim','🐼🥋','Kung Fu Panda'],['phim','🤖🌱🌍','WALL-E'],['phim','🐠🔍👨‍👦','Đi tìm Nemo'],['phim','🏠🎈👴','Vút bay'],['phim','👠🎃🕛','Cô bé Lọ Lem'],['phim','🌹👸👹','Người đẹp và quái vật'],['phim','🧸🤠🚀','Câu chuyện đồ chơi'],
  ['cotich','🍉🏝️','Sự tích dưa hấu'],['cotich','🎋💯','Cây tre trăm đốt'],['cotich','🌳⭐🐦💰','Ăn khế trả vàng'],['cotich','🐢⚔️🌊','Sự tích Hồ Gươm'],['cotich','🐉🧚‍♀️🥚','Con Rồng cháu Tiên'],['cotich','👧🐟👠','Tấm Cám'],['cotich','⛰️🌊⚔️','Sơn Tinh Thủy Tinh'],['cotich','👦🐴🔥','Thánh Gióng'],['cotich','🌙🌳👦','Chú Cuội cung trăng'],
  ['thanhngu','🐸🕳️','Ếch ngồi đáy giếng'],['thanhngu','🐃🎻','Đàn gảy tai trâu'],['thanhngu','🍎🌳👨‍🌾','Ăn quả nhớ kẻ trồng cây'],['thanhngu','💧🪨','Nước chảy đá mòn'],['thanhngu','🔨⚙️🪡','Có công mài sắt có ngày nên kim'],['thanhngu','⏰💰','Thời gian là vàng bạc'],['thanhngu','🐟💧😊','Như cá gặp nước'],['thanhngu','🌳🤝⛰️','Một cây làm chẳng nên non'],['thanhngu','🍃🩹🍂','Lá lành đùm lá rách'],['thanhngu','🐢🐌','Chậm như rùa'],
  ['diadanh','🌊🏝️🐉','Vịnh Hạ Long'],['diadanh','🏮🌙🏯','Hội An'],['diadanh','🌲🌸🌫️','Đà Lạt'],['diadanh','🐉🌉🔥','Cầu Rồng Đà Nẵng'],['diadanh','🗼🥐','Paris'],['diadanh','🗽🍎','New York'],['diadanh','🗻🌸🍣','Nhật Bản'],['diadanh','🐨🦘','Úc'],['diadanh','🔺🐪☀️','Ai Cập'],['diadanh','🏔️🌾🌫️','Sa Pa'],
  ['monan','🍜🐄','Phở bò'],['monan','🥖🥩🥒','Bánh mì'],['monan','🍜🐷🔥','Bún chả'],['monan','🥞🦐🌿','Bánh xèo'],['monan','🍚🐷🥚','Cơm tấm'],['monan','🧋⚫','Trà sữa trân châu'],['monan','☕🥛🧊','Cà phê sữa đá'],['monan','🌯🦐🥬','Gỏi cuốn'],['monan','🍣🐟','Sushi'],['monan','🍕🧀','Pizza']];
const EMQC=[['all','Tất cả'],['phim','🎬 Phim'],['cotich','📜 Cổ tích'],['thanhngu','🗣️ Thành ngữ'],['diadanh','🗺️ Địa danh'],['monan','🍜 Món ăn']];
function emQ(s,i){const it=EMQ[s.L[i]],r=seeded(s.seed+i*7),same=EMQ.filter(x=>x[0]===it[0]&&x!==it);return {e:it[1],a:it[2],ch:shufR([it[2],...shufR(same,r).slice(0,3).map(x=>x[2])],r)}}
arReg({k:'emo',n:'Đoán qua emoji',e:'🤔',cat:'card',rt:1,desc:'Một dãy emoji hiện ra cho cả hai — đoán xem đó là phim, truyện cổ tích, thành ngữ, địa danh hay món ăn nào. Chọn đúng trước được điểm; chọn sai bị khoá 1,5 giây.',
  dims:[{k:'ct',l:'Chủ đề',o:EMQC},{k:'rd',l:'Số câu',o:[[5,'5 câu'],[10,'10 câu']]}],
  init:(p,r,a,b)=>{const I=EMQ.map((x,i)=>p.ct==='all'||x[0]===p.ct?i:-1).filter(i=>i>=0);return {L:shufR(I,r).slice(0,p.rd),seed:Math.floor(r()*1e9),i:0,pts:{},ok:'',nx:0,pl:[a,b],win:''}},
  act(s,a,w){if(s.win||s.ok||s.i>=s.L.length)return null;if(a.v!==emQ(s,s.i).a)return null;s=arCl(s);s.ok=w;s.pts[w]=(s.pts[w]||0)+1;s.nx=1.4;return s},
  tick(s,dt){if(!s.ok)return false;s.nx-=dt;if(s.nx>0)return false;s.ok='';s.i++;if(s.i>=s.L.length)arCmp(s,s.pts[s.pl[0]]||0,s.pts[s.pl[1]]||0);return true},
  msg(s){return `Câu ${Math.min(s.i+1,s.L.length)}/${s.L.length} · ${arNm(s.pl[0])} ${s.pts[s.pl[0]]||0} · ${arNm(s.pl[1])} ${s.pts[s.pl[1]]||0}`},
  view(el,s,me){if(s.i>=s.L.length){el.innerHTML='';return}const q=emQ(s,s.i),lock=AR.lock&&Date.now()<AR.lock;
    el.innerHTML=`<div class="mq"><div class="mq-q emq">${q.e}</div>${s.ok?`<div class="mq-ok">✅ ${esc(arNm(s.ok))} đoán đúng: ${esc(q.a)}</div>`:''}<div class="mq-c one">${q.ch.map(v=>`<button data-v="${esc(v)}" ${s.ok||s.win||lock?'disabled':''}>${esc(v)}</button>`).join('')}</div></div>`;
    el.querySelectorAll('[data-v]').forEach(x=>x.onclick=()=>{if(x.dataset.v!==q.a){AR.lock=Date.now()+1500;x.classList.add('bad');el.querySelectorAll('[data-v]').forEach(y=>y.disabled=true);setTimeout(()=>{AR.dirty=true;arPaint()},1550);return}arAct({v:x.dataset.v,who:AR.local?s.pl[0]:undefined})})}});
