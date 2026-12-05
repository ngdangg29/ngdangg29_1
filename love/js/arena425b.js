/* ================= 4.25 (B): 8 trò bài, xúc xắc & đồng đội MỚI =================
   Xúc xắc Yatzy · Xúc xắc 10.000 · Bài đổi màu · Domino nối · Poker 5 lá · Đồng điệu (hợp sức) · Săn kho báu · Chọn số 15 */
const shuf5=(A,R)=>{R=R||Math.random;A=A.slice();for(let i=A.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[A[i],A[j]]=[A[j],A[i]]}return A};
const roll5=()=>1+Math.floor(Math.random()*6);
const hideArr=a=>Array.isArray(a)?a.map(()=>-1):a;

/* 1. Yatzy */
const YZ=[['3k','Ba giống','tổng 5 xúc xắc'],['4k','Bốn giống','tổng 5 xúc xắc'],['fh','Cù lũ','3+2 → 25'],['ss','Sảnh nhỏ','4 số liền → 30'],['ls','Sảnh lớn','5 số liền → 40'],['yz','Yatzy','5 giống → 50'],['ev','Chẵn','tổng mặt chẵn'],['od','Lẻ','tổng mặt lẻ'],['ch','Cơ hội','tổng 5 xúc xắc']];
function yzSc(k,d){const c=[0,0,0,0,0,0,0];d.forEach(v=>c[v]++);const sum=d.reduce((a,b)=>a+b,0),mx=Math.max(...c),run=n=>{for(let s=1;s<=7-n;s++){let ok=true;for(let v=s;v<s+n;v++)if(!c[v])ok=false;if(ok)return true}return false};
  return {'3k':mx>=3?sum:0,'4k':mx>=4?sum:0,fh:c.includes(3)&&c.includes(2)?25:0,ss:run(4)?30:0,ls:run(5)?40:0,yz:mx===5?50:0,ev:d.filter(v=>v%2===0).reduce((a,b)=>a+b,0),od:d.filter(v=>v%2).reduce((a,b)=>a+b,0),ch:sum}[k]}
const yzTot=c=>Object.values(c).reduce((a,b)=>a+b,0);
arReg({k:'yatzy',n:'Xúc xắc Yatzy',e:'🎲',cat:'card',desc:'Mỗi lượt được lắc 5 xúc xắc tối đa 3 lần: sau mỗi lần lắc, chạm vào xúc xắc muốn GIỮ lại rồi lắc tiếp các viên còn lại. Cuối lượt phải ghi điểm vào 1 ô còn trống trên bảng (Ba giống, Cù lũ, Sảnh, Yatzy…). Mỗi ô chỉ ghi được 1 lần, có thể ghi 0 nếu không đạt. Điền hết bảng, ai tổng điểm cao hơn thắng.',
  dims:[],init:(p,r,a,b)=>({d:[0,0,0,0,0],hd:[0,0,0,0,0],rl:0,cd:{[a]:{},[b]:{}},pl:[a,b],turn:a,win:'',last:''}),
  act(s,a,w){if(!arMy(s,w))return null;s=arCl(s);
    if(a.r){if(s.rl>=3)return null;s.d=s.d.map((v,i)=>s.rl&&s.hd[i]?v:roll5());s.rl++;return s}
    if(a.h!=null){if(!s.rl||s.rl>=3||!(a.h>=0&&a.h<5))return null;s.hd[a.h]^=1;return s}
    if(a.c){if(!s.rl||!YZ.some(q=>q[0]===a.c)||s.cd[w][a.c]!=null)return null;const v=yzSc(a.c,s.d);s.cd[w][a.c]=v;s.last=`${arNm(w)} ghi ${YZ.find(q=>q[0]===a.c)[1]}: ${v}`;s.d=[0,0,0,0,0];s.hd=[0,0,0,0,0];s.rl=0;
      if(s.pl.every(p=>Object.keys(s.cd[p]).length>=YZ.length)){arCmp(s,yzTot(s.cd[s.pl[0]]),yzTot(s.cd[s.pl[1]]));return s}s.turn=arOth(s,w);return s}return null},
  msg(s,me){return `${arNm(s.pl[0])} ${yzTot(s.cd[s.pl[0]])} · ${arNm(s.pl[1])} ${yzTot(s.cd[s.pl[1]])} — ${arMy(s,me)?(s.rl?`👉 lắc tiếp (còn ${3-s.rl}) hoặc chọn ô ghi điểm`:'👉 lắc xúc xắc'):'lượt '+arNm(s.turn)}${s.last?' · '+s.last:''}`},
  view(el,s,me){const my=arMy(s,me),o=arOth(s,me);
    el.innerHTML=`<div class="yz"><div class="yz-d">${s.d.map((v,i)=>`<button data-h="${i}" class="${s.hd[i]?'hd':''}" ${my&&s.rl&&s.rl<3?'':'disabled'}>${v?DIE6[v-1]:'🎲'}${s.hd[i]?'<i>giữ</i>':''}</button>`).join('')}</div>
      ${my?`<button class="btn" id="yzR" ${s.rl>=3?'disabled':''}>🎲 ${s.rl?'Lắc lại':'Lắc'} (${3-s.rl} lần)</button>`:''}
      <table class="yz-t"><tr><th></th><th>${esc(arNm(me))}</th><th>${esc(arNm(o))}</th></tr>${YZ.map(([k,n,h])=>{const mv=s.cd[me][k],ov=s.cd[o][k],can=my&&s.rl&&mv==null;return `<tr><td><b>${n}</b><small>${h}</small></td><td>${mv!=null?mv:can?`<button class="chip" data-c="${k}">+${yzSc(k,s.d)}</button>`:'—'}</td><td>${ov!=null?ov:'—'}</td></tr>`}).join('')}
      <tr class="tt"><td>Tổng</td><td>${yzTot(s.cd[me])}</td><td>${yzTot(s.cd[o])}</td></tr></table></div>`;
    el.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>arAct({h:+b.dataset.h}));const r=el.querySelector('#yzR');if(r)r.onclick=()=>arAct({r:1});el.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>arAct({c:b.dataset.c}))}});

/* 2. Xúc xắc 10.000 (Farkle) */
function fkSc(v){if(!v.length)return 0;const c=[0,0,0,0,0,0,0];v.forEach(x=>c[x]++);if(v.length===6&&c.slice(1).every(x=>x===1))return 1500;if(v.length===6&&c.filter(x=>x===2).length===3)return 750;
  let t=0;for(let f=1;f<=6;f++){const n=c[f];if(!n)continue;if(n>=3)t+=(f===1?1000:f*100)*(n-2);else if(f===1)t+=100*n;else if(f===5)t+=50*n;else return 0}return t}
const fkAny=v=>v.some(x=>x===1||x===5)||[1,2,3,4,5,6].some(f=>v.filter(x=>x===f).length>=3)||fkSc(v)>0;
arReg({k:'fark',n:'Xúc xắc 10.000',e:'💯',cat:'card',desc:'Lắc 6 xúc xắc, mỗi lần lắc phải để riêng ít nhất 1 viên ghi điểm: 1 = 100, 5 = 50, ba viên giống = mặt×100 (ba con 1 = 1000; bốn/năm viên giống nhân thêm), sảnh 1–6 = 1500, ba đôi = 750. Sau đó chọn LẮC TIẾP các viên còn lại để kiếm thêm, hoặc CẤT điểm. Nếu lắc ra không có viên nào ghi điểm thì mất trắng điểm của lượt! Dùng hết 6 viên thì được lắc lại cả 6. Ai đạt mốc trước thắng.',
  dims:[{k:'g',l:'Mốc thắng',o:[[2000,'2.000'],[4000,'4.000'],[10000,'10.000']]}],init:(p,r,a,b)=>({tot:{[a]:0,[b]:0},tp:0,d:[],left:6,ph:'roll',pl:[a,b],turn:a,win:'',last:''}),
  act(s,a,w){if(!arMy(s,w))return null;s=arCl(s);const o=arOth(s,w);
    if(a.r){if(s.ph!=='roll')return null;s.d=[...Array(s.left)].map(roll5);if(!fkAny(s.d)){s.last=`💥 ${arNm(w)} lắc trượt — mất ${s.tp} điểm lượt này`;s.tp=0;s.left=6;s.ph='roll';s.turn=o;s.fz=s.d;s.d=[];return s}s.ph='pick';s.last='';return s}
    if(a.k){if(s.ph!=='pick'||!Array.isArray(a.k)||!a.k.length||new Set(a.k).size!==a.k.length||a.k.some(i=>!(i>=0&&i<s.d.length)))return null;const sc=fkSc(a.k.map(i=>s.d[i]));if(!sc)return null;
      s.tp+=sc;s.left-=a.k.length;if(!s.left)s.left=6;s.d=[];s.fz=null;
      if(a.b){s.tot[w]+=s.tp;s.last=`💰 ${arNm(w)} cất ${s.tp} điểm`;s.tp=0;s.left=6;s.ph='roll';if(s.tot[w]>=AR.p.g){arWin(s,w);return s}s.turn=o;return s}s.ph='roll';s.last=`+${sc} (lượt này ${s.tp})`;return s}return null},
  msg(s,me){return `${arNm(s.pl[0])} ${s.tot[s.pl[0]]} · ${arNm(s.pl[1])} ${s.tot[s.pl[1]]} / ${AR.p.g}${s.last?' — '+s.last:''}`},
  view(el,s,me){const my=arMy(s,me);AR.fk=(AR.fk||[]).filter(i=>i<s.d.length);if(s.ph!=='pick')AR.fk=[];const sel=AR.fk,sc=fkSc(sel.map(i=>s.d[i]));
    const show=s.d.length?s.d:(s.fz||[]);el.innerHTML=`<div class="yz"><div class="mu sm">Điểm lượt này: <b>${s.tp}</b> · còn ${s.left} viên</div><div class="yz-d">${show.map((v,i)=>`<button data-k="${i}" class="${sel.includes(i)?'hd':''} ${s.fz&&!s.d.length?'bust':''}" ${my&&s.ph==='pick'?'':'disabled'}>${DIE6[v-1]}</button>`).join('')||'<span class="mu">🎲🎲🎲</span>'}</div>
      ${my?(s.ph==='roll'?`<button class="btn" id="fkR">🎲 Lắc ${s.left} viên</button>`:`<div class="mu sm">Đã chọn: ${sel.length?(sc?'<b>+'+sc+'</b>':'❌ có viên không ghi điểm'):'chạm xúc xắc ghi điểm để giữ'}</div>
        <div class="row" style="gap:8px;justify-content:center"><button class="btn ghost" id="fkC" ${sc?'':'disabled'}>🎲 Giữ & lắc tiếp</button><button class="btn" id="fkB" ${sc?'':'disabled'}>💰 Giữ & cất ${sc?s.tp+sc:''}</button></div>`):''}</div>`;
    el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const i=+b.dataset.k;AR.fk=sel.includes(i)?sel.filter(x=>x!==i):[...sel,i];AR.dirty=true;arPaint()});
    const r=el.querySelector('#fkR');if(r)r.onclick=()=>arAct({r:1});const c=el.querySelector('#fkC');if(c)c.onclick=()=>{const k=AR.fk;AR.fk=[];arAct({k})};const bk=el.querySelector('#fkB');if(bk)bk.onclick=()=>{const k=AR.fk;AR.fk=[];arAct({k,b:1})}}});

/* 3. Bài đổi màu */
const CR5={r:'#e63946',g:'#2a9d8f',b:'#1d4ed8',y:'#f4a261',w:'#2b1a30'},CRN={r:'Đỏ',g:'Xanh lá',b:'Xanh dương',y:'Vàng'};
function crDeck(R){const D=[];'rgby'.split('').forEach(c=>{D.push(c+'0');for(let k=1;k<=9;k++)D.push(c+k,c+k);D.push(c+'S',c+'S',c+'D',c+'D')});for(let k=0;k<4;k++)D.push('wW','wF');return shuf5(D,R)}
const crSym=c=>({S:'⊘',D:'+2',W:'🌈',F:'+4'}[c[1]]||c[1]);
function crOk(s,c){return c[0]==='w'||c[0]===s.col||c[1]===s.top[1]}
function crDraw(s,w,n){for(let k=0;k<n;k++){if(!s.dk.length){if(!s.ds.length)return;s.dk=shuf5(s.ds);s.ds=[]}s.h[w].push(s.dk.pop())}}
arReg({k:'colr',n:'Bài đổi màu',e:'🌈',cat:'card',online:1,desc:'Mỗi người 7 lá. Đánh 1 lá CÙNG MÀU hoặc CÙNG SỐ/KÝ HIỆU với lá trên bàn. Lá đặc biệt: ⊘ Cấm lượt (bạn được đánh tiếp), +2 (người ấy bốc 2 lá, bạn đánh tiếp), 🌈 Đổi màu (đánh lúc nào cũng được, tự chọn màu), +4 (đổi màu và người ấy bốc 4). Không có lá hợp lệ thì bốc 1 lá; vẫn không đánh được thì bỏ lượt. Ai hết bài trước thắng!',
  dims:[],init:(p,r,a,b)=>{const D=crDeck(r),s={h:{[a]:D.splice(0,7),[b]:D.splice(0,7)},dk:D,ds:[],pl:[a,b],turn:a,win:'',last:'',dr:0};let t;do{t=s.dk.pop();if(t[0]==='w')s.dk.unshift(t)}while(t[0]==='w');s.top=t;s.col=t[0];return s},
  act(s,a,w){if(!arMy(s,w))return null;const o=arOth(s,w);s=arCl(s);
    if(a.p!=null){const c=s.h[w][a.p];if(!c||!crOk(s,c))return null;if(c[0]==='w'&&!'rgby'.includes(a.c||'x'))return null;s.h[w].splice(a.p,1);s.ds.push(s.top);s.top=c;s.col=c[0]==='w'?a.c:c[0];s.dr=0;
      s.last=`${arNm(w)} đánh ${crSym(c)}${c[0]==='w'?' → '+CRN[a.c]:''}`;if(!s.h[w].length){arWin(s,w);return s}
      if(c[1]==='D'){crDraw(s,o,2);s.last+=` · ${arNm(o)} bốc 2`}else if(c[1]==='F'){crDraw(s,o,4);s.last+=` · ${arNm(o)} bốc 4`}if(!'SDF'.includes(c[1]))s.turn=o;else s.last+=' · đánh tiếp';return s}
    if(a.d){if(s.dr)return null;crDraw(s,w,1);s.dr=1;s.last=`${arNm(w)} bốc 1 lá`;return s}
    if(a.x){if(!s.dr)return null;s.dr=0;s.turn=o;s.last=`${arNm(w)} bỏ lượt`;return s}return null},
  mask(s,fw){const m=arCl(s);s.pl.forEach(p=>{if(p!==fw&&!s.win)m.h[p]=hideArr(m.h[p])});m.dk=m.dk.length;m.ds=m.ds.length;return m},
  msg(s,me){const o=arOth(s,me);return `🃏 ${arNm(o)} còn ${s.h[o].length} lá — ${arMy(s,me)?'👉 lượt bạn':'lượt '+arNm(s.turn)}${s.last?' · '+s.last:''}`},
  view(el,s,me){const my=arMy(s,me),H=s.h[me]||[],can=H.map(c=>my&&crOk(s,c)),any=can.some(Boolean),cd=(c,i,ok)=>`<button class="cr5 ${ok?'ok':''}" ${i!=null?`data-p="${i}"`:''} style="--c:${CR5[c[0]]}" ${i!=null&&!ok?'disabled':''}><b>${crSym(c)}</b></button>`;
    el.innerHTML=`<div class="crx"><div class="cr-top">${cd(s.top)}<span class="cr-col" style="background:${CR5[s.col]}">${CRN[s.col]}</span><span class="mu sm">🂠 ${typeof s.dk==='number'?s.dk:s.dk.length} lá</span></div>
      ${AR.crw!=null&&my?`<div class="lbl">Chọn màu mới</div><div class="g-chips">${'rgby'.split('').map(c=>`<button class="chip" data-col="${c}" style="background:${CR5[c]};color:#fff">${CRN[c]}</button>`).join('')}<button class="chip" data-col="">Huỷ</button></div>`:''}
      <div class="lbl">Bài của bạn (${H.length})</div><div class="cr-h">${H.map((c,i)=>cd(c,i,can[i])).join('')}</div>
      ${my?`<div class="row" style="gap:8px;justify-content:center">${!s.dr?`<button class="btn ${any?'ghost':''}" id="crD">🂠 Bốc 1 lá</button>`:`<button class="btn ghost" id="crX">⏭️ Bỏ lượt</button>`}</div>`:''}</div>`;
    el.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const i=+b.dataset.p;if(H[i][0]==='w'){AR.crw=i;AR.dirty=true;arPaint();return}arAct({p:i})});
    el.querySelectorAll('[data-col]').forEach(b=>b.onclick=()=>{const c=b.dataset.col,i=AR.crw;AR.crw=null;if(c)arAct({p:i,c});else{AR.dirty=true;arPaint()}});
    const d=el.querySelector('#crD');if(d)d.onclick=()=>arAct({d:1});const x=el.querySelector('#crX');if(x)x.onclick=()=>arAct({x:1})}});

/* 4. Domino nối */
const dmPip=n=>['⠀','⚀','⚁','⚂','⚃','⚄','⚅'][n];
function dmCan(s,t){if(!s.ch.length)return ['L'];const R=[];if(t.includes(s.L))R.push('L');if(t.includes(s.R))R.push('R');return R}
const dmSum=h=>h.reduce((a,t)=>a+t[0]+t[1],0);
arReg({k:'dmn',n:'Domino nối',e:'🁫',cat:'card',online:1,desc:'Bộ domino 28 quân (0–6), mỗi người 7 quân giấu kín, còn lại để bốc. Lần lượt nối 1 quân vào một trong hai đầu dãy sao cho số chấm khớp nhau. Không nối được thì bốc thêm cho đến khi nối được (hết quân để bốc thì bỏ lượt). Ai hết quân trước thắng; nếu cả hai đều bí, ai còn ÍT chấm hơn thắng.',
  dims:[],init:(p,r,a,b)=>{const T=[];for(let i=0;i<=6;i++)for(let j=i;j<=6;j++)T.push([i,j]);const D=shuf5(T,r);return {h:{[a]:D.splice(0,7),[b]:D.splice(0,7)},by:D,ch:[],L:-1,R:-1,ps:0,pl:[a,b],turn:a,win:'',last:''}},
  act(s,a,w){if(!arMy(s,w))return null;const o=arOth(s,w);s=arCl(s);const H=s.h[w],can=H.some(t=>dmCan(s,t).length);
    if(a.t!=null){const t=H[a.t];if(!t||!dmCan(s,t).includes(a.e))return null;H.splice(a.t,1);if(!s.ch.length){s.ch=[t];s.L=t[0];s.R=t[1]}
      else if(a.e==='L'){const q=t[1]===s.L?t:[t[1],t[0]];s.ch.unshift(q);s.L=q[0]}else{const q=t[0]===s.R?t:[t[1],t[0]];s.ch.push(q);s.R=q[1]}
      s.ps=0;s.last='';if(!H.length){arWin(s,w);return s}s.turn=o;return s}
    if(a.d){if(can||!s.by.length)return null;H.push(s.by.pop());s.last=`${arNm(w)} bốc 1 quân`;return s}
    if(a.x){if(can||s.by.length)return null;s.ps++;s.last=`${arNm(w)} bỏ lượt`;if(s.ps>=2){arCmp(s,-dmSum(s.h[s.pl[0]]),-dmSum(s.h[s.pl[1]]));s.last=`Cả hai bí — ${s.pl.map(p=>arNm(p)+' còn '+dmSum(s.h[p])+' chấm').join(', ')}`;return s}s.turn=o;return s}return null},
  mask(s,fw){const m=arCl(s);s.pl.forEach(p=>{if(p!==fw&&!s.win)m.h[p]=hideArr(m.h[p])});m.by=m.by.length;return m},
  msg(s,me){const o=arOth(s,me);return `🁫 ${arNm(o)} còn ${s.h[o].length} quân · kho ${typeof s.by==='number'?s.by:s.by.length} — ${arMy(s,me)?'👉 lượt bạn':'lượt '+arNm(s.turn)}${s.last?' · '+s.last:''}`},
  view(el,s,me){const my=arMy(s,me),H=s.h[me]||[],nb=typeof s.by==='number'?s.by:s.by.length,can=H.map(t=>my?dmCan(s,t):[]),any=can.some(c=>c.length),tile=(t,i,c)=>`<button class="dmt ${c&&c.length?'ok':''} ${AR.dms===i?'sel':''}" ${i!=null?`data-t="${i}"`:''} ${i!=null&&!(c&&c.length)?'disabled':''}><span>${dmPip(t[0])}</span><span>${dmPip(t[1])}</span></button>`;
    el.innerHTML=`<div class="dmx"><div class="dm-ch">${s.ch.length?s.ch.map(t=>`<span class="dmt h"><span>${dmPip(t[0])}</span><span>${dmPip(t[1])}</span></span>`).join(''):'<span class="mu sm">Bàn trống — đặt quân đầu tiên</span>'}</div>
      ${AR.dms!=null&&my&&can[AR.dms]&&can[AR.dms].length>1?`<div class="row" style="gap:8px;justify-content:center"><button class="btn" data-e="L">◀ Nối đầu trái (${s.L})</button><button class="btn" data-e="R">Nối đầu phải (${s.R}) ▶</button></div>`:''}
      <div class="lbl">Quân của bạn (${H.length})</div><div class="dm-h">${H.map((t,i)=>tile(t,i,can[i])).join('')}</div>
      ${my&&!any?`<div class="row" style="justify-content:center">${nb?'<button class="btn" id="dmD">🁢 Bốc 1 quân</button>':'<button class="btn ghost" id="dmX">⏭️ Bỏ lượt</button>'}</div>`:''}</div>`;
    el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const i=+b.dataset.t,c=can[i];if(c.length===1){AR.dms=null;arAct({t:i,e:c[0]})}else{AR.dms=i;AR.dirty=true;arPaint()}});
    el.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{const i=AR.dms;AR.dms=null;arAct({t:i,e:b.dataset.e})});
    const d=el.querySelector('#dmD');if(d)d.onclick=()=>arAct({d:1});const x=el.querySelector('#dmX');if(x)x.onclick=()=>arAct({x:1})}});

/* 5. Poker 5 lá */
const PKR=['2','3','4','5','6','7','8','9','10','J','Q','K','A'],PKN=['Mậu thầu','Đôi','Hai đôi','Sám cô','Sảnh','Thùng','Cù lũ','Tứ quý','Thùng phá sảnh'];
const pkC=(c,sel)=>c<0?'<span class="cd bk">🂠</span>':`<span class="cd ${[1,2].includes((c/13)|0)?'red':''} ${sel?'up':''}">${PKR[c%13]}<i>${'♠♥♦♣'[(c/13)|0]}</i></span>`;
function pkEv(h){const r=h.map(c=>c%13),su=h.map(c=>(c/13)|0),cnt={};r.forEach(x=>cnt[x]=(cnt[x]||0)+1);const G=Object.entries(cnt).map(([k,v])=>[v,+k]).sort((a,b)=>b[0]-a[0]||b[1]-a[1]);
  const fl=su.every(x=>x===su[0]),U=[...new Set(r)].sort((a,b)=>b-a);let st=-1;if(U.length===5){if(U[0]-U[4]===4)st=U[0];else if(U.join()==='12,3,2,1,0')st=3}
  const cat=st>=0&&fl?8:G[0][0]===4?7:G[0][0]===3&&G[1][0]===2?6:fl?5:st>=0?4:G[0][0]===3?3:G[0][0]===2&&G[1][0]===2?2:G[0][0]===2?1:0;
  const tb=st>=0?[st]:G.map(g=>g[1]);return {cat,v:tb.reduce((a,x)=>a*15+x,cat)}}
function pkDeal(s){if(s.pl.some(p=>s.ch[p]<5)){arCmp(s,s.ch[s.pl[0]],s.ch[s.pl[1]]);return}const D=shuf5([...Array(52).keys()]);s.h={[s.pl[0]]:D.splice(0,5),[s.pl[1]]:D.splice(0,5)};s.dk=D;s.pot=10;s.pl.forEach(p=>s.ch[p]-=5);s.ph='swap';s.sw={};s.bt=0;s.chk=0;s.turn=s.pl[s.hn%2]}
function pkEnd(s,wn){if(wn==='split'){s.pl.forEach(p=>s.ch[p]+=s.pot/2)}else s.ch[wn]+=s.pot;s.pot=0;s.hn++;if(s.hn>=AR.p.n){arCmp(s,s.ch[s.pl[0]],s.ch[s.pl[1]]);return}pkDeal(s)}
function pkShow(s){const E={};s.pl.forEach(p=>E[p]=pkEv(s.h[p]));const [a,b]=s.pl,wn=E[a].v===E[b].v?'split':E[a].v>E[b].v?a:b;s.prev={h:{[a]:s.h[a],[b]:s.h[b]},n:{[a]:PKN[E[a].cat],[b]:PKN[E[b].cat]},wn,pot:s.pot};pkEnd(s,wn)}
arReg({k:'poker',n:'Poker 5 lá',e:'♠️',cat:'card',online:1,desc:'Mỗi người 100 xu (chỉ để chơi vui, không quy đổi). Mỗi ván góp 5 xu, chia 5 lá giấu kín. Bước 1: chọn lá muốn ĐỔI (0–5 lá) rồi bấm đổi. Bước 2: người đi trước Xem hoặc Cược; người kia Theo hoặc Bỏ. Lật bài, tay mạnh hơn ăn hết tiền giữa bàn: Thùng phá sảnh > Tứ quý > Cù lũ > Thùng > Sảnh > Sám cô > Hai đôi > Đôi > Mậu thầu. Hết số ván, ai nhiều xu hơn thắng.',
  dims:[{k:'n',l:'Số ván',o:[[5,'5 ván'],[8,'8 ván']]}],init:(p,r,a,b)=>{const s={ch:{[a]:100,[b]:100},hn:0,pl:[a,b],turn:a,win:'',prev:null};pkDeal(s);return s},
  act(s,a,w){const o=arOth(s,w);
    if(s.ph==='swap'){if(s.sw[w]||!Array.isArray(a.sw)||a.sw.length>5||new Set(a.sw).size!==a.sw.length||a.sw.some(i=>!(i>=0&&i<5)))return null;s=arCl(s);a.sw.forEach(i=>s.h[w][i]=s.dk.pop());s.sw[w]=a.sw.length+1;if(s.pl.every(p=>s.sw[p]))s.ph='bet';return s}
    if(s.ph!=='bet'||!arMy(s,w))return null;s=arCl(s);
    if(a.c==='chk'){if(s.bt)return null;if(s.chk){pkShow(s);return s}s.chk=1;s.turn=o;return s}
    if(a.c==='bet'){if(s.bt||![10,20].includes(a.v))return null;const v=Math.min(a.v,s.ch[w],s.ch[o]);if(v<=0)return null;s.ch[w]-=v;s.pot+=v;s.bt=v;s.turn=o;return s}
    if(a.c==='call'){if(!s.bt)return null;const v=Math.min(s.bt,s.ch[w]);s.ch[w]-=v;s.pot+=v;pkShow(s);return s}
    if(a.c==='fold'){s.prev={fold:w,pot:s.pot,wn:o};pkEnd(s,o);return s}return null},
  mask(s,fw){const m=arCl(s);s.pl.forEach(p=>{if(p!==fw&&!s.win)m.h[p]=hideArr(m.h[p])});m.dk=m.dk.length;return m},
  msg(s,me){return `Ván ${Math.min(s.hn+1,AR.p.n)}/${AR.p.n} · 💰 ${arNm(s.pl[0])} ${s.ch[s.pl[0]]} · ${arNm(s.pl[1])} ${s.ch[s.pl[1]]} · giữa bàn ${s.pot}`},
  view(el,s,me){const o=arOth(s,me),h=s.h[me]||[],P=s.prev,my=arMy(s,me);AR.pk=(AR.pk||[]).filter(i=>i<5);if(s.ph!=='swap'||s.sw[me])AR.pk=[];
    const prev=P?`<div class="cao-p">${P.fold?`<div class="lbl">Ván trước: ${esc(arNm(P.fold))} bỏ bài — ${esc(arNm(P.wn))} ăn ${P.pot} xu</div>`:`<div class="lbl">Ván trước: ${P.wn==='split'?'🤝 chia đôi':'🏆 '+esc(arNm(P.wn))+' ăn '+P.pot+' xu'}</div>${s.pl.map(w=>`<div class="row sm" style="gap:6px;align-items:center"><b style="min-width:64px">${esc(arNm(w))}</b><div class="cds sm">${P.h[w].map(c=>pkC(c)).join('')}</div><span>${P.n[w]}</span></div>`).join('')}`}</div>`:'';
    let ctl='';if(s.ph==='swap')ctl=s.sw[me]?`<div class="mu">⏳ Đã đổi ${s.sw[me]-1} lá — chờ ${esc(arNm(o))}…</div>`:`<div class="mu sm">Chạm lá muốn đổi (đã chọn ${AR.pk.length})</div><button class="btn" id="pkS">🔄 ${AR.pk.length?'Đổi '+AR.pk.length+' lá':'Giữ nguyên bài'}</button>`;
    else if(my)ctl=s.bt?`<div class="mu">${esc(arNm(o))} cược ${s.bt} xu</div><div class="row" style="gap:8px;justify-content:center"><button class="btn" data-c="call">✅ Theo ${s.bt}</button><button class="btn ghost" data-c="fold">🏳️ Bỏ bài</button></div>`
      :`<div class="row" style="gap:8px;justify-content:center;flex-wrap:wrap"><button class="btn ghost" data-c="chk">👀 Xem</button><button class="btn" data-c="bet" data-v="10">💰 Cược 10</button><button class="btn" data-c="bet" data-v="20">💰 Cược 20</button><button class="btn ghost" data-c="fold">🏳️ Bỏ</button></div>`;
    else ctl=`<div class="mu">⏳ ${esc(arNm(s.turn))} đang quyết định…</div>`;
    el.innerHTML=`<div class="bj">${prev}<div class="lbl">Bài của bạn — ${h.includes(-1)?'':PKN[pkEv(h).cat]}</div><div class="cds big">${h.map((c,i)=>`<span data-i="${i}" class="pk-c">${pkC(c,AR.pk.includes(i))}</span>`).join('')}</div>${ctl}</div>`;
    if(s.ph==='swap'&&!s.sw[me])el.querySelectorAll('.pk-c').forEach(x=>x.onclick=()=>{const i=+x.dataset.i;AR.pk=AR.pk.includes(i)?AR.pk.filter(y=>y!==i):[...AR.pk,i];AR.dirty=true;arPaint()});
    const sw=el.querySelector('#pkS');if(sw)sw.onclick=()=>{const k=AR.pk;AR.pk=[];arAct({sw:k})};el.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>arAct({c:b.dataset.c,v:+b.dataset.v||0}))}});

/* 6. Đồng điệu (hợp sức) */
function mdDeal(s){const N=shuf5([...Array(100)].map((_,i)=>i+1)).slice(0,s.lv*2);s.h={[s.pl[0]]:N.slice(0,s.lv).sort((a,b)=>a-b),[s.pl[1]]:N.slice(s.lv).sort((a,b)=>a-b)};s.pile=[]}
arReg({k:'mind',n:'Đồng điệu (hợp sức)',e:'🫶',cat:'mind',online:1,desc:'Trò HỢP SỨC — hai bạn cùng thắng hoặc cùng thua. Mỗi cấp, mỗi người nhận vài lá số bí mật từ 1 đến 100 (cấp 1: 1 lá, cấp 2: 2 lá…). Hai bạn phải cùng đặt TẤT CẢ các lá xuống bàn theo thứ tự TĂNG DẦN — nhưng không được nói cho nhau số của mình! Chỉ cảm nhận: số nhỏ thì đặt sớm, số lớn thì chờ. Đặt sai thứ tự mất 1 ❤️. Vượt qua đủ cấp là cả hai cùng thắng.',
  dims:[{k:'g',l:'Mục tiêu',o:[[4,'Qua 4 cấp'],[6,'Qua 6 cấp'],[8,'Qua 8 cấp']]}],init:(p,r,a,b)=>{const s={lv:1,hp:3,pl:[a,b],turn:a,win:'',last:'',end:''};mdDeal(s);return s},
  act(s,a,w){if(s.win||!a.p||!s.h[w]||!s.h[w].length)return null;s=arCl(s);const v=s.h[w].shift();s.pile.push([v,w]);const o=arOth(s,w),low=s.h[o].filter(x=>x<v);
    if(low.length){s.hp--;s.h[o]=s.h[o].filter(x=>x>v);s.last=`💥 ${arNm(w)} đặt ${v} nhưng ${arNm(o)} còn ${low.join(', ')} nhỏ hơn — mất 1 ❤️`;if(s.hp<=0){s.end='lose';arWin(s,'draw');return s}}else s.last=`✨ ${arNm(w)} đặt ${v}`;
    if(s.pl.every(p=>!s.h[p].length)){if(s.lv>=AR.p.g){s.end='win';arWin(s,'draw');return s}s.lv++;if(s.lv===3||s.lv===6)s.hp=Math.min(5,s.hp+1);s.last=`🎉 Qua cấp ${s.lv-1}! ${s.lv===3||s.lv===6?'+1 ❤️ ':''}Sang cấp ${s.lv}`;mdDeal(s)}return s},
  mask(s,fw){const m=arCl(s);s.pl.forEach(p=>{if(p!==fw&&!s.win)m.h[p]=hideArr(m.h[p])});return m},
  msg(s){return `Cấp ${s.lv}/${AR.p.g} · ${'❤️'.repeat(Math.max(0,s.hp))}${s.last?' — '+s.last:''}`},
  view(el,s,me){const o=arOth(s,me),h=s.h[me]||[],top=s.pile.length?s.pile[s.pile.length-1]:null;
    el.innerHTML=`<div class="md">${s.end?`<div class="md-end">${s.end==='win'?'🎉 Hai bạn thật đồng điệu — CÙNG THẮNG!':'💔 Hết tim rồi — cùng thử lại nhé!'}</div>`:''}
      <div class="md-pile">${top?`<b>${top[0]}</b><small>${esc(arNm(top[1]))} vừa đặt</small>`:'<small>Chưa có lá nào — ai giữ số nhỏ thì đặt trước</small>'}</div>
      <div class="mu sm">${esc(arNm(o))} còn ${s.h[o].length} lá</div><div class="lbl">Lá của bạn</div><div class="md-h">${h.map(v=>`<span>${v}</span>`).join('')||'<span class="mu sm">Hết lá — chờ người ấy</span>'}</div>
      ${h.length&&!s.win?`<button class="btn md-go" id="mdP">🫶 Đặt lá ${h[0]}</button>`:''}</div>`;const b=el.querySelector('#mdP');if(b)b.onclick=()=>arAct({p:1})}});

/* 7. Săn kho báu */
arReg({k:'treas',n:'Săn kho báu',e:'🗺️',cat:'mind',online:1,desc:'Mỗi người bí mật chôn 1 💎 kho báu và 2 💣 bẫy trên bản đồ của mình. Sau đó thay phiên đào trên bản đồ của người ấy: mỗi ô đào lên sẽ hiện KHOẢNG CÁCH tới kho báu (số bước ngang + dọc) — dựa vào đó mà suy ra vị trí. Đào trúng bẫy bị mất lượt kế tiếp. Ai đào ra kho báu trước thắng!',
  dims:[{k:'n',l:'Bản đồ',o:[[6,'6×6'],[8,'8×8']]}],init:(p,r,a,b)=>({n:p.n,ph:'hide',tr:{},tp:{},dg:{[a]:[],[b]:[]},sk:{},pl:[a,b],turn:a,win:'',last:''}),
  act(s,a,w){const n=s.n,o=arOth(s,w),okI=i=>Number.isInteger(i)&&i>=0&&i<n*n;
    if(s.ph==='hide'){if(s.tr[w]!=null||!okI(a.tr)||!Array.isArray(a.tp)||a.tp.length!==2||!a.tp.every(okI)||new Set([a.tr,...a.tp]).size!==3)return null;s=arCl(s);s.tr[w]=a.tr;s.tp[w]=a.tp;if(s.pl.every(p=>s.tr[p]!=null))s.ph='dig';return s}
    if(!arMy(s,w)||!okI(a.i)||s.dg[w].some(q=>q.i===a.i))return null;s=arCl(s);const [x,y]=xy7(a.i,n),[tx,ty]=xy7(s.tr[o],n),d=Math.abs(x-tx)+Math.abs(y-ty),bm=s.tp[o].includes(a.i);
    s.dg[w].push({i:a.i,d,b:bm?1:0});if(!d){arWin(s,w);return s}s.last=bm?`💣 ${arNm(w)} đào trúng bẫy — mất lượt kế`:`${arNm(w)} đào: cách kho báu ${d} bước`;if(bm)s.sk[w]=1;
    if(s.sk[o]){s.sk[o]=0;s.turn=w;s.last+=` · ${arNm(o)} bị mất lượt`}else s.turn=o;return s},
  mask(s,fw){const m=arCl(s);if(!s.win)s.pl.forEach(p=>{if(p!==fw){m.tr[p]=m.tr[p]!=null?-1:null;m.tp[p]=m.tp[p]?[-1,-1]:null}});return m},
  msg(s,me){return s.ph==='hide'?'🗺️ Mỗi người chôn kho báu & bẫy':`${arMy(s,me)?'👉 đào một ô trên bản đồ của người ấy':'lượt '+arNm(s.turn)}${s.last?' · '+s.last:''}`},
  view(el,s,me){const n=s.n,o=arOth(s,me);
    if(s.ph==='hide'){if(s.tr[me]!=null){el.innerHTML=`<div class="pig"><div style="font-size:48px">⛏️</div><div>Đã chôn xong — chờ ${esc(arNm(o))}…</div></div>`;return}
      const H=AR.th=AR.th||{tr:null,tp:[]};arGrid(el,n,n,0,()=>[...Array(n*n)].map((_,i)=>`<button class="tsx" data-i="${i}">${H.tr===i?'💎':H.tp.includes(i)?'💣':''}</button>`).join(''),'tsg');
      const c=document.createElement('div');c.className='pig';c.style.marginTop='8px';c.innerHTML=`<div class="mu sm">${H.tr==null?'Chạm 1 ô để chôn 💎 kho báu':H.tp.length<2?`Chạm thêm ${2-H.tp.length} ô để đặt 💣 bẫy`:'Xong! (chạm lại để bỏ chọn)'}</div><button class="btn" id="tsOk" ${H.tr!=null&&H.tp.length===2?'':'disabled'}>⛏️ Chôn xong</button>`;el.appendChild(c);
      el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(H.tr===i)H.tr=null;else if(H.tp.includes(i))H.tp=H.tp.filter(x=>x!==i);else if(H.tr==null)H.tr=i;else if(H.tp.length<2)H.tp.push(i);AR.dirty=true;arPaint()});
      el.querySelector('#tsOk').onclick=()=>{const t=AR.th;AR.th=null;arAct({tr:t.tr,tp:t.tp})};return}
    const my=arMy(s,me),D={};s.dg[me].forEach(q=>D[q.i]=q);const hot=d=>d<=1?'h4':d<=2?'h3':d<=4?'h2':'h1';
    arGrid(el,n,n,0,()=>[...Array(n*n)].map((_,i)=>{const q=D[i];return `<button class="tsx ${q?(q.b?'bm':hot(q.d)):''}" data-i="${i}" ${my&&!q?'':'disabled'}>${q?(q.d===0?'💎':q.b?'💣':q.d):''}</button>`}).join(''),'tsg');
    const mine=s.dg[o].length?`<div class="mu sm" style="margin-top:6px">${esc(arNm(o))} đã đào ${s.dg[o].length} ô trên bản đồ của bạn · gần nhất cách ${Math.min(...s.dg[o].map(q=>q.d))} bước</div>`:'';el.insertAdjacentHTML('beforeend',mine);
    el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>arAct({i:+b.dataset.i}))}});

/* 8. Chọn số 15 */
arReg({k:'n15',n:'Chọn số 15',e:'🔢',cat:'mind',desc:'Có 9 lá số từ 1 đến 9. Hai người lần lượt lấy 1 lá (lấy rồi người kia không lấy được nữa). Ai có đúng 3 lá cộng lại bằng 15 trước thắng (trong số các lá mình đang giữ, chọn 3 lá bất kỳ). Hết lá mà chưa ai đạt thì hoà. Mẹo: trò này ẩn một bí mật thú vị — chơi nhiều sẽ nhận ra!',
  dims:[],init:(p,r,a,b)=>({t:{[a]:[],[b]:[]},pl:[a,b],turn:a,win:'',wn:null}),
  act(s,a,w){if(!arMy(s,w)||!(a.n>=1&&a.n<=9)||s.pl.some(p=>s.t[p].includes(a.n)))return null;s=arCl(s);s.t[w].push(a.n);const T=s.t[w];
    for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++)for(let k=j+1;k<T.length;k++)if(T[i]+T[j]+T[k]===15){s.wn=[T[i],T[j],T[k]];arWin(s,w);return s}
    if(s.pl.reduce((x,p)=>x+s.t[p].length,0)>=9){arWin(s,'draw');return s}s.turn=arOth(s,w);return s},
  msg(s,me){return arMy(s,me)?'👉 lấy một lá số':'lượt '+arNm(s.turn)},
  view(el,s,me){const my=arMy(s,me),own=n=>s.pl.findIndex(p=>s.t[p].includes(n));
    el.innerHTML=`<div class="n15"><div class="n15-g">${[1,2,3,4,5,6,7,8,9].map(n=>{const k=own(n);return `<button data-n="${n}" class="${k>=0?'t'+k:''} ${s.wn&&s.wn.includes(n)?'wn':''}" ${my&&k<0?'':'disabled'}>${n}</button>`}).join('')}</div>
      ${s.pl.map((p,k)=>`<div class="n15-r t${k}"><b>${esc(arNm(p))}</b> ${s.t[p].join(' · ')||'—'}</div>`).join('')}</div>`;el.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>arAct({n:+b.dataset.n}))}});
