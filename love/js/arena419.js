/* ================= 4.19–4.21: 🕹️ Sảnh trò chơi online — mỗi trò một luật chơi riêng, chơi trực tiếp máy-tới-máy =================
   Truyền tin: kênh trực tiếp P2P (WebRTC, thường 10–80 ms) — mạng chặn thì tự chuyển qua máy chủ Firebase (chậm hơn).
   Máy người mời giữ “luật” (tính điểm, va chạm), máy kia gửi thao tác → không lệch kết quả giữa hai máy.
   Trò theo lượt chơi được cả khi chỉ có 1 máy (2 người chuyền tay). */
const ARG=[],AR={on:false,g:null,p:null,host:false,s:null,id:'',seed:0,local:false,inp:null,pin:null,loop:0,lastTx:0,rcv:0,off:0,pop:{},dirty:true,need:0};
const AN={seq:0,out:[],rn:-1,rs:'',sid:Math.random().toString(36).slice(2,8),unsub:null,lastFast:0};
function arReg(g){ARG.push(g)}
function arDef(k){return ARG.find(g=>g.k===k)}
function arCombos(g){if(g._c)return g._c;let L=[{}];g.dims.forEach(d=>{const N=[];L.forEach(p=>d.o.forEach(o=>N.push({...p,[d.k]:o[0]})));L=N});g._c=g.ok?L.filter(g.ok):L;return g._c}
function arTotal(){return ARG.reduce((a,g)=>a+arCombos(g).length,0)}
function arLbl(g,p){return g.dims.map(d=>{const o=d.o.find(x=>x[0]===p[d.k]);return o?o[1]:''}).filter(Boolean).join(' · ')}
const arCl=s=>JSON.parse(JSON.stringify(s));
function arOth(s,w){return s.pl[0]===w?s.pl[1]:s.pl[0]}
function arWin(s,w){s.win=w;s.sc=s.sc||{};if(w&&w!=='draw')s.sc[w]=(s.sc[w]||0)+1}
function arNm(w){return charLabel?charLabel(w):nm(w)}
function arEmo(str){return String(str).match(/\p{Extended_Pictographic}️?(‍\p{Extended_Pictographic}️?)*/gu)||[]}
/* ---------- truyền tin ---------- */
function arVia(){return typeof P2P!=='undefined'&&P2P.state==='open'?'p2p':S.mode==='firebase'?'cloud':'local'}
function arViaTxt(){const v=arVia();return v==='p2p'?`⚡ Trực tiếp${P2P.rtt?' · '+P2P.rtt+' ms':''}`:v==='cloud'?'☁️ Qua máy chủ (chậm hơn)':'📱 Cùng một máy'}
function arTx(m,fast){m.k='ar';m.f=S.me;m.s0=AN.sid;if(arVia()==='p2p'&&(fast?p2pSendFast(m):p2pSend(m)))return;if(S.mode!=='firebase'||!S.B)return;
  if(fast){const n=Date.now();if(n-AN.lastFast<200)return;AN.lastFast=n}m.n=++AN.seq;m.ts=Date.now();AN.out=[...AN.out,m].slice(-20);try{S.B.doc('games/ar419_'+S.me).set({q:AN.out,t:Date.now()}).catch(()=>{})}catch(e){}}
function arNetInit(){if(AN.unsub||S.mode!=='firebase'||!S.B||!S.me)return;try{AN.unsub=S.B.doc('games/ar419_'+partner()).listen(s=>{if(!s.exists)return;const q=(s.data&&s.data.q)||[];
  q.forEach(m=>{if(Date.now()-(m.ts||0)>60000)return;if(m.s0!==AN.rs){AN.rs=m.s0;AN.rn=0}if(m.n>AN.rn){AN.rn=m.n;arRx(m)}})})}catch(e){}}
setInterval(arNetInit,2000);
(function(){if(typeof p2pRecv!=='function')return;const _r=p2pRecv;p2pRecv=function(m){if(m&&m.k==='ar'){P2P.lastRecv=Date.now();arRx(m);return}return _r.apply(this,arguments)}})();
function arWarm(){try{if(S.me==='A'&&typeof P2P!=='undefined'&&P2P.state!=='open'&&P2P.state!=='connecting'&&typeof p2pCall==='function'&&S.mode==='firebase')p2pCall()}catch(e){}}
function arRx(m){if(!AR.on||m.id!==AR.id)return;const g=AR.g;
  if(m.t==='a'&&AR.host)arApply(m.a,partner());
  else if(m.t==='s'&&!AR.host){AR.s=m.s;AR.rcv=performance.now();if(m.s.now)AR.off=m.s.now-Date.now();AR.dirty=true;arPaint()}
  else if(m.t==='i'&&AR.host)AR.pin=m.i;
  else if(m.t==='new'&&AR.host)arNew();
  else if(m.t==='bye'){toast(`🚪 ${arNm(partner())} đã rời trò chơi`);arClose(false)}
  else if(m.t==='hi'&&AR.host)arSync()}
/* ---------- vòng chơi ---------- */
function arMe(){return AR.local?(AR.s&&AR.s.turn)||'A':S.me}
function arAct(a){if(!AR.on||!AR.s)return;if(AR.local||AR.host)return arApply(a,AR.local?(a.who||arMe()):S.me);arTx({t:'a',id:AR.id,a})}
function arApply(a,who){const n=AR.g.act(AR.s,a,who);if(!n)return;const was=AR.s.win;AR.s=n;arSync();AR.dirty=true;arPaint();if(n.win&&!was)arDone()}
function arSync(fast){if(AR.local)return;const s=AR.g.mask?AR.g.mask(AR.s,partner()):AR.s;arTx({t:'s',id:AR.id,s:{...s,now:Date.now()}},fast)}
function arDone(){const w=AR.s.win;setTimeout(()=>{if(!AR.on)return;if(w==='draw')toast('🤝 Hoà!');else{const mine=AR.local||w===S.me;toast(mine&&!AR.local?'🏆 Bạn thắng ván này! +15 xu':`🏆 ${arNm(w)} thắng ván này!`);if(mine&&!AR.local){try{addCoins(15);lbAdd('ar_'+AR.g.k,S.me)}catch(e){}}}try{sfx('fanfare')}catch(e){}},50)}
function arNew(){if(!AR.on)return;if(!AR.host&&!AR.local){arTx({t:'new',id:AR.id});toast('🔄 Đã xin ván mới');return}const sc=(AR.s&&AR.s.sc)||{},pl=AR.s&&AR.s.pl||[S.me,partner()];AR.seed=(AR.seed*16807+7)%2147483647;
  AR.s=AR.g.init(AR.p,seeded(AR.seed),pl[1],pl[0]);AR.s.sc=sc;if(AR.s.win&&AR.s.win!=='draw')sc[AR.s.win]=(sc[AR.s.win]||0)+1;AR.pop={};arSync();AR.dirty=true;arPaint()}
function arStart(k,p,host,id,seed,local){const g=arDef(k);if(!g)return;arClose(false,true);Object.assign(AR,{on:true,g,p,host:host||local,id,seed,local:!!local,inp:null,pin:null,pop:{},off:0,dirty:true});
  const a=local?'A':(host?S.me:partner()),b=local?'B':(host?partner():S.me);AR.s=g.init(p,seeded(seed),a,b);AR.s.sc={};if(AR.s.win&&AR.s.win!=='draw')AR.s.sc[AR.s.win]=1;arUI();if(!host&&!local)arTx({t:'hi',id});else arSync();
  clearInterval(AR.loop);let last=performance.now();AR.loop=setInterval(()=>{const t=performance.now(),dt=Math.min(.1,(t-last)/1000);last=t;if(!AR.on)return;
    if(AR.host&&g.tick&&AR.s&&!AR.s.win){const inp={[AR.s.pl[0]]:AR.s.pl[0]===S.me||AR.local?AR.inp:AR.pin,[AR.s.pl[1]]:AR.s.pl[1]===S.me?AR.inp:AR.pin};const ch=g.tick(AR.s,dt,inp,Date.now());
      if(ch){AR.dirty=true;if(AR.s.win)arDone();arSync(ch==='fast');AR.lastTx=t}else if(g.cv&&t-AR.lastTx>50){arSync(true);AR.lastTx=t}}
    if(!AR.host&&g.cv&&AR.inp!=null&&t-AR.lastTx>50){arTx({t:'i',id:AR.id,i:AR.inp},true);AR.lastTx=t}
    if(g.cv||AR.dirty)arPaint();const h=document.getElementById('arVia');if(h){const v=arViaTxt();if(h.textContent!==v)h.textContent=v}},33)}
function arClose(send,quiet){if(AR.on&&send&&!AR.local)arTx({t:'bye',id:AR.id});AR.on=false;clearInterval(AR.loop);const el=document.getElementById('ar419');if(el)el.remove();document.removeEventListener('keydown',arKey)}
/* ---------- màn chơi ---------- */
function arUI(){const g=AR.g;let el=document.getElementById('ar419');if(el)el.remove();el=document.createElement('div');el.id='ar419';el.className='ar419';
  el.innerHTML=`<div class="ar-hd"><span class="ar-e">${g.e}</span><div class="sp"><b>${esc(g.n)}</b><small>${esc(arLbl(g,AR.p))}</small></div><span class="ar-via" id="arVia">${arViaTxt()}</span>${AR.local?'':'<button data-ar="call" aria-label="Gọi thoại">🎙️</button>'}<button data-ar="help" aria-label="Luật chơi">📖</button><button data-ar="x" aria-label="Thoát">✕</button></div>
    <div class="ar-sc" id="arSc"></div><div class="ar-msg" id="arMsg"></div><div class="ar-b" id="arB"></div><div class="ar-ft"><button class="btn ghost sm" data-ar="new">🔄 Ván mới</button></div>`;
  document.body.appendChild(el);el.querySelector('.ar-hd').onclick=e=>{const b=e.target.closest('[data-ar]');if(!b)return;const k=b.dataset.ar;if(k==='x')arClose(true);else if(k==='help')toast('📖 '+g.desc,6000);else if(k==='call'){if(CL.st==='off')clStart('audio');else cv9Btn()}};
  el.querySelector('[data-ar=new]').onclick=()=>arNew();document.addEventListener('keydown',arKey);if(g.cv){const c=document.createElement('canvas');c.id='arCv';c.className='ar-cv';el.querySelector('#arB').appendChild(c);arCvBind(c)}AR.dirty=true;arPaint()}
function arKey(e){if(!AR.on||!AR.g.key)return;const t=e.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'))return;if(AR.g.key(e.key))e.preventDefault()}
function arPaint(){const el=document.getElementById('ar419');if(!el||!AR.s)return;const s=AR.s,g=AR.g,me=arMe(),pl=s.pl,sc=s.sc||{};
  const scT=`<span class="${pl[0]===me&&!AR.local?'me':''}">${esc(arNm(pl[0]))} <b>${sc[pl[0]]||0}</b></span><i>–</i><span class="${pl[1]===me&&!AR.local?'me':''}"><b>${sc[pl[1]]||0}</b> ${esc(arNm(pl[1]))}</span>`;const scE=el.querySelector('#arSc');if(scE.innerHTML!==scT)scE.innerHTML=scT;
  const msg=s.win?(s.win==='draw'?'🤝 Hoà — bấm 🔄 Ván mới':`🏆 ${arNm(s.win)} thắng! Bấm 🔄 Ván mới`):(g.msg?g.msg(s,me):s.turn?(s.turn===me&&!AR.local?'👉 Đến lượt bạn':`⏳ Lượt của ${arNm(s.turn)}`):'');const mE=el.querySelector('#arMsg');if(mE.textContent!==msg)mE.textContent=msg;
  if(g.cv){const c=el.querySelector('#arCv');if(c)arCvPaint(c);return}if(!AR.dirty)return;AR.dirty=false;g.view(el.querySelector('#arB'),s,me,AR.p)}
function arCvSize(c){const b=c.parentElement.getBoundingClientRect(),ar=AR.g.ar||1.5,w=Math.min(b.width,(innerHeight-190)/ar),h=w*ar,dpr=Math.min(2,devicePixelRatio||1);if(c.width!==Math.round(w*dpr)){c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);c.style.width=w+'px';c.style.height=h+'px'}return {w:c.width,h:c.height}}
function arCvPaint(c){const {w,h}=arCvSize(c),x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);AR.g.paint(x,AR.s,arMe(),w,h,AR.p,(performance.now()-AR.rcv)/1000)}
function arCvBind(c){const pos=e=>{const r=c.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height}};let sw=null;
  c.addEventListener('pointerdown',e=>{e.preventDefault();try{c.setPointerCapture(e.pointerId)}catch(x){}const p=pos(e);sw=p;AR.g.ptr&&AR.g.ptr('down',p)});c.addEventListener('pointermove',e=>{const p=pos(e);AR.g.ptr&&AR.g.ptr('move',p,sw)});
  c.addEventListener('pointerup',e=>{const p=pos(e);AR.g.ptr&&AR.g.ptr('up',p,sw);sw=null})}
function arGrid(el,w,h,cell,html,cls){const sz=Math.max(16,Math.floor((Math.min(el.clientWidth||340,440,innerHeight-210)-14-3*(w-1))/w));/* 4.33: trừ khoảng cách ô + lề để bàn không tràn mép */el.innerHTML=`<div class="ar-g ${cls||''}" style="grid-template-columns:repeat(${w},${sz}px);grid-auto-rows:${sz}px;font-size:${Math.floor(sz*.62)}px">${html(sz)}</div>`;return sz}
/* ---------- bộ giao diện ---------- */
const PC9=[['xo','❌ ⭕',['❌','⭕']],['love','💖 💙',['💖','💙']],['pet','🐱 🐶',['🐱','🐶']],['fl','🌸 🍀',['🌸','🍀']],['sky','☀️ 🌙',['☀️','🌙']],['fr','🍓 🫐',['🍓','🫐']],['roy','👑 💎',['👑','💎']],['ele','🔥 ❄️',['🔥','❄️']],['cake','🍰 🍩',['🍰','🍩']],['boo','👻 🎃',['👻','🎃']]];
const pc9=(p,s,w)=>(PC9.find(t=>t[0]===p.th)||PC9[0])[2][s.pl.indexOf(w)];
function arLine(b,w,h,i,k){const x=i%w,y=(i/w)|0,v=b[i];if(!v)return null;for(const [dx,dy] of [[1,0],[0,1],[1,1],[1,-1]]){const L=[i];for(const sg of [1,-1]){let cx=x+dx*sg,cy=y+dy*sg;while(cx>=0&&cy>=0&&cx<w&&cy<h&&b[cy*w+cx]===v){L.push(cy*w+cx);cx+=dx*sg;cy+=dy*sg}}if(L.length>=k)return L}return null}
const ARCAT=[['board','♟️ Cờ & bàn'],['mind','🧠 Trí nhớ & suy luận'],['card','🎲 Bài, xúc xắc & đố'],['speed','⚡ Tốc độ & phản xạ'],['action','🎮 Hành động']];
const AR_RT=['tap','react','bal','math','type'];function arIsRT(g){return !!(g.cv||g.rt||AR_RT.includes(g.k))}

/* 1. Cờ caro */
arReg({k:'caro',n:'Cờ caro',e:'⭕',cat:'board',desc:'Lần lượt đặt quân; ai xếp đủ số quân liền hàng (ngang, dọc, chéo) trước thì thắng.',
  dims:[{k:'n',l:'Bàn',o:[[3,'3×3'],[5,'5×5'],[7,'7×7'],[9,'9×9'],[11,'11×11'],[13,'13×13'],[15,'15×15']]},{k:'k',l:'Thắng khi',o:[[3,'3 liền'],[4,'4 liền'],[5,'5 liền']]},{k:'th',l:'Quân',o:PC9.map(t=>[t[0],t[1]])}],
  ok:p=>p.n===3?p.k===3:p.k===3?false:p.k===4?p.n<=9:p.n>=7,
  init:(p,r,a,b)=>({b:Array(p.n*p.n).fill(''),pl:[a,b],turn:a,win:'',line:[],last:-1}),
  act(s,a,w){if(s.win||s.turn!==w||s.b[a.i]!=='')return null;s=arCl(s);s.b[a.i]=w;s.last=a.i;const n=Math.sqrt(s.b.length),L=arLine(s.b,n,n,a.i,AR.p.k);if(L){s.line=L;arWin(s,w)}else if(s.b.every(Boolean))arWin(s,'draw');else s.turn=arOth(s,w);return s},
  view(el,s,me,p){const n=p.n;arGrid(el,n,n,0,()=>s.b.map((v,i)=>`<button class="${s.line.includes(i)?'hl':''}${s.last===i?' last':''}" data-i="${i}">${v?pc9(p,s,v):''}</button>`).join(''));el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>arAct({i:+x.dataset.i}))}});
/* 2. Bốn ô liền (thả quân) */
arReg({k:'c4',n:'Thả quân 4 liền',e:'🔴',cat:'board',desc:'Chọn cột để thả quân rơi xuống đáy; ai có đủ quân liền hàng trước thì thắng.',
  dims:[{k:'sz',l:'Bàn',o:[['7x6','7×6'],['6x5','6×5'],['8x7','8×7'],['9x7','9×7'],['10x8','10×8']]},{k:'k',l:'Thắng khi',o:[[4,'4 liền'],[5,'5 liền']]},{k:'th',l:'Quân',o:PC9.map(t=>[t[0],t[1]])}],
  ok:p=>p.k===4||parseInt(p.sz)>=8,init:(p,r,a,b)=>{const [w,h]=p.sz.split('x').map(Number);return {w,h,b:Array(w*h).fill(''),pl:[a,b],turn:a,win:'',line:[],last:-1}},
  act(s,a,w){if(s.win||s.turn!==w)return null;let i=-1;for(let y=s.h-1;y>=0;y--)if(s.b[y*s.w+a.c]===''){i=y*s.w+a.c;break}if(i<0)return null;s=arCl(s);s.b[i]=w;s.last=i;const L=arLine(s.b,s.w,s.h,i,AR.p.k);if(L){s.line=L;arWin(s,w)}else if(s.b.every(Boolean))arWin(s,'draw');else s.turn=arOth(s,w);return s},
  view(el,s,me,p){arGrid(el,s.w,s.h,0,()=>s.b.map((v,i)=>`<button class="c4 ${s.line.includes(i)?'hl':''}${s.last===i?' last':''}" data-c="${i%s.w}">${v?pc9(p,s,v):''}</button>`).join(''),'c4g');el.querySelectorAll('[data-c]').forEach(x=>x.onclick=()=>arAct({c:+x.dataset.c}))}});
/* 3. Nối điểm thành ô */
const DOT9=[['rb','Đỏ · Xanh',['#ef476f','#118ab2']],['pg','Hồng · Xanh lá',['#ff8fab','#06d6a0']],['po','Tím · Cam',['#7b2cbf','#f77f00']],['gb','Vàng · Lam',['#e9c46a','#264653']],['cm','Kem · Nâu',['#e76f51','#2a9d8f']],['nn','Neon',['#f72585','#4cc9f0']]];
arReg({k:'dots',n:'Nối điểm thành ô',e:'🔲',cat:'board',desc:'Lần lượt nối 2 điểm cạnh nhau. Ai khép kín một ô được ô đó và đi tiếp. Nhiều ô hơn thì thắng.',
  dims:[{k:'n',l:'Số ô',o:[[2,'2×2'],[3,'3×3'],[4,'4×4'],[5,'5×5'],[6,'6×6'],[7,'7×7']]},{k:'th',l:'Màu',o:DOT9.map(t=>[t[0],t[1]])}],
  init:(p,r,a,b)=>({n:p.n,h:Array((p.n+1)*p.n).fill(''),v:Array(p.n*(p.n+1)).fill(''),o:Array(p.n*p.n).fill(''),pl:[a,b],turn:a,win:''}),
  act(s,a,w){if(s.win||s.turn!==w)return null;const L=a.t==='h'?s.h:s.v;if(L[a.i]!=='')return null;s=arCl(s);(a.t==='h'?s.h:s.v)[a.i]=w;const n=s.n,got=[];
    const done=(x,y)=>x>=0&&y>=0&&x<n&&y<n&&s.h[y*n+x]&&s.h[(y+1)*n+x]&&s.v[y*(n+1)+x]&&s.v[y*(n+1)+x+1];
    if(a.t==='h'){const x=a.i%n,y=(a.i/n)|0;[[x,y-1],[x,y]].forEach(([bx,by])=>{if(done(bx,by)&&!s.o[by*n+bx])got.push(by*n+bx)})}else{const x=a.i%(n+1),y=(a.i/(n+1))|0;[[x-1,y],[x,y]].forEach(([bx,by])=>{if(done(bx,by)&&!s.o[by*n+bx])got.push(by*n+bx)})}
    got.forEach(i=>s.o[i]=w);if(!got.length)s.turn=arOth(s,w);if(s.o.every(Boolean)){const c=q=>s.o.filter(x=>x===q).length,A=c(s.pl[0]),B=c(s.pl[1]);arWin(s,A===B?'draw':A>B?s.pl[0]:s.pl[1])}return s},
  msg(s,me){const c=q=>s.o.filter(x=>x===q).length;return `${arNm(s.pl[0])}: ${c(s.pl[0])} ô · ${arNm(s.pl[1])}: ${c(s.pl[1])} ô — ${s.turn===me&&!AR.local?'👉 lượt bạn':'lượt '+arNm(s.turn)}`},
  view(el,s,me,p){const n=s.n,C=(DOT9.find(t=>t[0]===p.th)||DOT9[0])[2],col=w=>w?C[s.pl.indexOf(w)]:'',W=Math.min(el.clientWidth||340,420),L=Math.floor((W-(n+1)*12)/n);let h='';
    for(let y=0;y<=2*n;y++)for(let x=0;x<=2*n;x++){if(y%2===0&&x%2===0)h+='<i class="dt"></i>';else if(y%2===0){const i=(y/2)*n+(x-1)/2;h+=`<button class="ln h ${s.h[i]?'on':''}" style="${s.h[i]?'background:'+col(s.h[i]):''}" data-t="h" data-i="${i}"></button>`}
      else if(x%2===0){const i=((y-1)/2)*(n+1)+x/2;h+=`<button class="ln v ${s.v[i]?'on':''}" style="${s.v[i]?'background:'+col(s.v[i]):''}" data-t="v" data-i="${i}"></button>`}else{const i=((y-1)/2)*n+(x-1)/2;h+=`<i class="bx" style="${s.o[i]?'background:'+col(s.o[i])+'55':''}">${s.o[i]?'💗':''}</i>`}}
    const tpl=Array.from({length:2*n+1},(_,i)=>i%2?L+'px':'12px').join(' ');el.innerHTML=`<div class="ar-dots" style="grid-template-columns:${tpl};grid-template-rows:${tpl}">${h}</div>`;el.querySelectorAll('[data-t]').forEach(x=>x.onclick=()=>arAct({t:x.dataset.t,i:+x.dataset.i}))}});
/* 4. Cờ lật */
function oth9Fl(b,n,i,w){if(b[i])return [];const x0=i%n,y0=(i/n)|0,F=[];for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const L=[];let x=x0+dx,y=y0+dy;while(x>=0&&y>=0&&x<n&&y<n&&b[y*n+x]&&b[y*n+x]!==w){L.push(y*n+x);x+=dx;y+=dy}if(L.length&&x>=0&&y>=0&&x<n&&y<n&&b[y*n+x]===w)F.push(...L)}return F}
function oth9Mv(b,n,w){const M=[];for(let i=0;i<b.length;i++)if(!b[i]&&oth9Fl(b,n,i,w).length)M.push(i);return M}
arReg({k:'oth',n:'Cờ lật (Othello)',e:'⚫',cat:'board',desc:'Đặt quân kẹp quân đối phương giữa 2 quân mình (ngang, dọc, chéo) để lật chúng. Hết nước đi, ai nhiều quân hơn thắng.',
  dims:[{k:'n',l:'Bàn',o:[[6,'6×6'],[8,'8×8'],[10,'10×10']]},{k:'th',l:'Quân',o:PC9.map(t=>[t[0],t[1]])}],
  init:(p,r,a,b)=>{const n=p.n,B=Array(n*n).fill(''),m=n/2;B[(m-1)*n+m-1]=b;B[m*n+m]=b;B[(m-1)*n+m]=a;B[m*n+m-1]=a;return {n,b:B,pl:[a,b],turn:a,win:'',last:-1}},
  act(s,a,w){if(s.win||s.turn!==w)return null;const F=oth9Fl(s.b,s.n,a.i,w);if(!F.length)return null;s=arCl(s);s.b[a.i]=w;F.forEach(i=>s.b[i]=w);s.last=a.i;const o=arOth(s,w);
    if(oth9Mv(s.b,s.n,o).length)s.turn=o;else if(!oth9Mv(s.b,s.n,w).length){const c=q=>s.b.filter(x=>x===q).length,A=c(s.pl[0]),B=c(s.pl[1]);arWin(s,A===B?'draw':A>B?s.pl[0]:s.pl[1])}else s.pass=o;return s},
  msg(s,me){const c=q=>s.b.filter(x=>x===q).length;return `${arNm(s.pl[0])} ${c(s.pl[0])} · ${arNm(s.pl[1])} ${c(s.pl[1])} — ${s.turn===me&&!AR.local?'👉 lượt bạn':'lượt '+arNm(s.turn)}`},
  view(el,s,me,p){const M=s.turn===me||AR.local?oth9Mv(s.b,s.n,s.turn):[];arGrid(el,s.n,s.n,0,()=>s.b.map((v,i)=>`<button class="ot ${M.includes(i)?'mv':''}${s.last===i?' last':''}" data-i="${i}">${v?pc9(p,s,v):''}</button>`).join(''),'otg');el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>arAct({i:+x.dataset.i}))}});
/* 5. Lật hình trí nhớ */
const MEM9=[['ani','🐶 Thú cưng','🐶🐱🐭🐹🐰🦊🐻🐼🐨🐯🦁🐮🐷🐸🐵🐔🐧🐦'],['fru','🍓 Trái cây','🍎🍐🍊🍋🍌🍉🍇🍓🫐🍈🍒🍑🥭🍍🥥🥝🍅🥑'],['food','🍕 Đồ ăn','🍔🍟🍕🌭🥪🌮🌯🥗🍝🍜🍲🍛🍣🍱🥟🍤🍙🍚'],['sw','🍰 Đồ ngọt','🍦🍧🍨🍩🍪🎂🍰🧁🥧🍫🍬🍭🍮🍯🧋🍵🥛🍡'],
  ['fl','🌸 Hoa lá','🌸💮🌹🥀🌺🌻🌼🌷🌱🌲🌳🌴🌵🌾🌿🍀🍁🍄'],['sp','⚽ Thể thao','⚽🏀🏈⚾🥎🎾🏐🏉🥏🎱🏓🏸🏒🏑🥍🏏🪃🥊'],['car','🚗 Xe cộ','🚗🚕🚙🚌🚎🚓🚑🚒🚐🛻🚚🚛🚜🛵🚲🛴🚂🚁'],['sea','🐳 Biển','🐳🐋🐬🦭🐟🐠🐡🦈🐙🐚🪸🦀🦞🦐🦑🐢🦦🪼'],
  ['love','💖 Tình yêu','💖💗💓💞💕💘💝💟🧡💛💚💙💜🤎🖤🤍💌💋'],['wx','🌈 Thời tiết','🌤️⛅🌥️🌦️🌧️⛈️🌩️🌨️☃️⛄🌪️🌈☔🌙🌟💫🌞🌝'],['mus','🎵 Âm nhạc','🎵🎶🎼🎤🎧📻🎷🪗🎸🎹🎺🎻🪕🥁🪘🔔📯🎙️'],['face','😊 Mặt cười','😀😃😄😁😆🥹😅😂🤣🥲😊😇🙂🙃😉😌😍🥰']];
arReg({k:'mem',n:'Lật hình trí nhớ',e:'🃏',cat:'mind',desc:'Lần lượt lật 2 thẻ. Trùng hình thì được 1 điểm và lật tiếp; khác hình thì úp lại và đổi lượt.',
  dims:[{k:'sz',l:'Số thẻ',o:[['4x3','12 thẻ'],['4x4','16 thẻ'],['5x4','20 thẻ'],['6x4','24 thẻ'],['6x5','30 thẻ'],['6x6','36 thẻ']]},{k:'th',l:'Bộ hình',o:MEM9.map(t=>[t[0],t[1]])}],
  init:(p,r,a,b)=>{const [w,h]=p.sz.split('x').map(Number),E=arEmo((MEM9.find(t=>t[0]===p.th)||MEM9[0])[2]),N=w*h/2;let c=[];for(let i=0;i<N;i++)c.push(i,i);c=shufR(c,r);return {w,h,c,E:E.slice(0,N),open:[],got:{},pts:{},pl:[a,b],turn:a,win:'',hide:0}},
  act(s,a,w){if(s.win||s.turn!==w||s.hide||s.got[a.i]||s.open.includes(a.i)||s.open.length>=2)return null;s=arCl(s);s.open.push(a.i);if(s.open.length===2){const [x,y]=s.open;
      if(s.c[x]===s.c[y]){s.got[x]=s.got[y]=w;s.pts[w]=(s.pts[w]||0)+1;s.open=[];if(Object.keys(s.got).length===s.c.length){const A=s.pts[s.pl[0]]||0,B=s.pts[s.pl[1]]||0;arWin(s,A===B?'draw':A>B?s.pl[0]:s.pl[1])}}else s.hide=Date.now()+900}return s},
  tick(s,dt,inp,now){if(s.hide&&now>s.hide){s.hide=0;s.open=[];s.turn=arOth(s,s.turn);return true}},
  msg(s,me){return `${arNm(s.pl[0])} ${s.pts[s.pl[0]]||0} cặp · ${arNm(s.pl[1])} ${s.pts[s.pl[1]]||0} cặp — ${s.turn===me&&!AR.local?'👉 lượt bạn':'lượt '+arNm(s.turn)}`},
  view(el,s,me){arGrid(el,s.w,s.h,0,()=>s.c.map((v,i)=>{const up=s.got[i]||s.open.includes(i);return `<button class="mm ${up?'up':''} ${s.got[i]?(s.got[i]===s.pl[0]?'g0':'g1'):''}" data-i="${i}">${up?s.E[v]:'❔'}</button>`}).join(''),'mmg');el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>arAct({i:+x.dataset.i}))}});
/* 6. Bốc que (Nim) */
arReg({k:'nim',n:'Bốc que',e:'🪵',cat:'mind',desc:'Lần lượt bốc một số que ở MỘT hàng (bấm vào que: lấy que đó và các que bên phải). Luật thường: ai bốc que cuối thắng; luật ngược: ai bốc que cuối thua.',
  dims:[{k:'hp',l:'Các hàng',o:[['3-4-5','3·4·5'],['1-3-5-7','1·3·5·7'],['2-4-6-8','2·4·6·8'],['5-5-5','5·5·5'],['7-9-11','7·9·11']]},{k:'mx',l:'Tối đa mỗi lượt',o:[[0,'Không giới hạn'],[2,'2 que'],[3,'3 que']]},{k:'md',l:'Luật',o:[['n','Bốc cuối thắng'],['m','Bốc cuối thua']]},{k:'th',l:'Vật',o:[['🪵','🪵 Que'],['🍬','🍬 Kẹo'],['⭐','⭐ Sao'],['🌸','🌸 Hoa']]}],
  init:(p,r,a,b)=>({h:p.hp.split('-').map(Number),pl:[a,b],turn:a,win:'',lastT:''}),
  act(s,a,w){const p=AR.p;if(s.win||s.turn!==w||!(a.n>0)||a.n>s.h[a.h]||(p.mx&&a.n>p.mx))return null;s=arCl(s);s.h[a.h]-=a.n;s.lastT=`${arNm(w)} bốc ${a.n}`;if(s.h.every(x=>!x))arWin(s,p.md==='n'?w:arOth(s,w));else s.turn=arOth(s,w);return s},
  msg(s,me){return `${s.lastT?s.lastT+' · ':''}${s.turn===me&&!AR.local?'👉 lượt bạn':'lượt '+arNm(s.turn)}${AR.p.mx?` (tối đa ${AR.p.mx})`:''}`},
  view(el,s,me,p){el.innerHTML=`<div class="nim">${s.h.map((c,hi)=>`<div class="nr"><b>${hi+1}</b>${Array.from({length:c},(_,j)=>`<button data-h="${hi}" data-n="${c-j}">${p.th}</button>`).join('')||'<span class="mu sm">hết</span>'}</div>`).join('')}</div>`;
    el.querySelectorAll('[data-h]').forEach(x=>{x.onmouseenter=()=>{let n=x;while(n){n.classList.add('sel');n=n.nextElementSibling}};x.onmouseleave=()=>el.querySelectorAll('.sel').forEach(y=>y.classList.remove('sel'));x.onclick=()=>arAct({h:+x.dataset.h,n:+x.dataset.n})})}});
/* 7. Đoán số đối kháng */
arReg({k:'guess',n:'Đoán số đối kháng',e:'🔢',cat:'mind',desc:'Máy giấu một số bí mật. Hai bạn lần lượt đoán; ai đoán trúng trước thì thắng. Gợi ý “lớn hơn/nhỏ hơn” hoặc “nóng/lạnh”.',
  dims:[{k:'mx',l:'Khoảng số',o:[[20,'1–20'],[50,'1–50'],[100,'1–100'],[500,'1–500'],[1000,'1–1000']]},{k:'hm',l:'Gợi ý',o:[['hl','Lớn hơn / nhỏ hơn'],['hot','Nóng / lạnh']]}],
  init:(p,r,a,b)=>({sec:1+Math.floor(r()*p.mx),lo:1,hi:p.mx,hist:[],pl:[a,b],turn:a,win:''}),mask:(s)=>({...s,sec:0}),
  act(s,a,w){const g=Math.round(+a.g);if(s.win||s.turn!==w||!(g>=1&&g<=AR.p.mx))return null;s=arCl(s);let h;if(g===s.sec){h='🎯 Trúng!';arWin(s,w)}else{if(AR.p.hm==='hl'){h=g<s.sec?'⬆️ Lớn hơn':'⬇️ Nhỏ hơn';if(g<s.sec)s.lo=Math.max(s.lo,g+1);else s.hi=Math.min(s.hi,g-1)}else{const d=Math.abs(g-s.sec)/AR.p.mx;h=d<.03?'🔥 Rất nóng':d<.08?'♨️ Nóng':d<.2?'🌤️ Ấm':d<.4?'❄️ Lạnh':'🧊 Rất lạnh'}s.turn=arOth(s,w)}s.hist.unshift({w,g,h});s.hist=s.hist.slice(0,12);return s},
  view(el,s,me,p){el.innerHTML=`<div class="gs">${p.hm==='hl'?`<div class="gs-r">Số bí mật nằm trong <b>${s.lo} – ${s.hi}</b></div>`:`<div class="gs-r">Số từ <b>1 – ${p.mx}</b></div>`}
    <form id="gsF" class="row" style="gap:6px"><input id="gsI" type="number" inputmode="numeric" min="1" max="${p.mx}" placeholder="Nhập số…" ${s.turn!==me&&!AR.local||s.win?'disabled':''}><button class="btn" type="submit" ${s.turn!==me&&!AR.local||s.win?'disabled':''}>Đoán</button></form>
    <div class="gs-h">${s.hist.map(x=>`<div><b>${esc(arNm(x.w))}</b> đoán ${x.g} → ${x.h}</div>`).join('')}</div>${s.win?`<div class="gs-r">Số bí mật là <b>${s.hist[0]?s.hist[0].g:''}</b></div>`:''}</div>`;
    const f=el.querySelector('#gsF');f.onsubmit=e=>{e.preventDefault();const v=el.querySelector('#gsI').value;if(v)arAct({g:+v})};const i=el.querySelector('#gsI');if(i&&!i.disabled)setTimeout(()=>i.focus(),30)}});
/* 8. Oẳn tù tì */
const RPS9={c:[['r','✊','Búa'],['p','✋','Bao'],['s','✌️','Kéo']],x:[['r','✊','Búa'],['p','✋','Bao'],['s','✌️','Kéo'],['l','🦎','Thằn lằn'],['k','🖖','Spock']]},RPSW={r:['s','l'],p:['r','k'],s:['p','l'],l:['k','p'],k:['s','r']};
arReg({k:'rps',n:'Oẳn tù tì đối kháng',e:'✊',cat:'speed',desc:'Hai bạn chọn bí mật, cùng lộ một lúc. Bản mở rộng: Kéo cắt Bao, Bao trùm Búa, Búa đè Thằn lằn, Thằn lằn cắn Spock, Spock bẻ Kéo, Kéo chặt Thằn lằn, Thằn lằn ăn Bao, Bao bác Spock, Spock làm bốc hơi Búa, Búa đập Kéo.',
  dims:[{k:'md',l:'Kiểu',o:[['c','Kéo búa bao'],['x','Mở rộng 5 thế']]},{k:'bo',l:'Thể thức',o:[[1,'1 ván'],[3,'Chạm 2'],[5,'Chạm 3'],[7,'Chạm 4']]},{k:'th',l:'Lộ bài',o:[['fast','Lộ ngay'],['cd','Đếm 3-2-1']]}],
  init:(p,r,a,b)=>({pick:{},wins:{},last:null,pl:[a,b],win:'',r:0}),mask:(s,f)=>({...s,pick:Object.fromEntries(Object.keys(s.pick).map(k=>[k,k===f?s.pick[k]:'?']))}),
  act(s,a,w){if(s.win||s.pick[w])return null;s=arCl(s);s.pick[w]=a.pick;const [A,B]=s.pl;if(s.pick[A]&&s.pick[B]){const x=s.pick[A],y=s.pick[B],wn=x===y?'':RPSW[x].includes(y)?A:B;if(wn)s.wins[wn]=(s.wins[wn]||0)+1;s.last={[A]:x,[B]:y,w:wn};s.pick={};s.r++;
      const need=Math.ceil(AR.p.bo/2);if(wn&&s.wins[wn]>=need)arWin(s,wn)}return s},
  msg(s,me){const need=Math.ceil(AR.p.bo/2);return s.win?'':`Ván ${s.r+1} · cần thắng ${need} · ${AR.local?`👉 ${arNm(s.pl.find(w=>!s.pick[w])||s.pl[0])} chọn (người kia đừng nhìn)`:s.pick[me]?'⏳ Chờ người ấy chọn…':'👉 Chọn đi!'}`},
  view(el,s,me,p){const L=RPS9[p.md],em=k=>(L.find(x=>x[0]===k)||['','❔'])[1],who=AR.local?(s.pl.find(w=>!s.pick[w])||s.pl[0]):me,last=s.last;
    el.innerHTML=`<div class="rps">${last?`<div class="rps-l"><span>${esc(arNm(s.pl[0]))}<b>${em(last[s.pl[0]])}</b></span><i>${last.w?'🏆 '+esc(arNm(last.w)):'🤝 Hoà'}</i><span><b>${em(last[s.pl[1]])}</b>${esc(arNm(s.pl[1]))}</span></div>`:''}
    <div class="rps-b">${L.map(([k,e,n])=>`<button data-p="${k}" ${s.pick[who]||s.win?'disabled':''}><b>${e}</b>${n}</button>`).join('')}</div><div class="mu sm">Thắng: ${esc(arNm(s.pl[0]))} ${s.wins[s.pl[0]]||0} · ${esc(arNm(s.pl[1]))} ${s.wins[s.pl[1]]||0}</div></div>`;
    el.querySelectorAll('[data-p]').forEach(x=>x.onclick=()=>{const k=x.dataset.p;if(p.th==='cd'&&!AR.local){let n=3;const b=el.querySelector('.rps-b');b.innerHTML=`<div class="rps-cd">3</div>`;const t=setInterval(()=>{n--;if(n>0){b.innerHTML=`<div class="rps-cd">${n}</div>`}else{clearInterval(t);arAct({pick:k})}},350)}else arAct({pick:k,who})})}});
/* 9. Bóng bàn đối kháng */
const PONG9=[['blue','Bàn xanh',['#0b3d91','#1e6fd9','#ffffff']],['pink','Bàn hồng',['#7a1f4b','#d63384','#fff0f6']],['night','Neon đêm',['#0b0221','#3a0ca3','#4cc9f0']],['grass','Sân cỏ',['#14532d','#22863a','#fefae0']]];
arReg({k:'pong',n:'Bóng bàn đối kháng',e:'🏓',cat:'action',cv:1,ar:1.45,desc:'Kéo ngón tay qua lại để di chuyển vợt của bạn (luôn ở dưới). Đánh bóng lọt qua vợt người ấy để ghi điểm.',
  dims:[{k:'sp',l:'Tốc độ',o:[[1,'Chậm'],[2,'Vừa'],[3,'Nhanh'],[4,'Rất nhanh'],[5,'Siêu tốc']]},{k:'pd',l:'Vợt',o:[[30,'To'],[22,'Vừa'],[15,'Nhỏ']]},{k:'gl',l:'Chạm',o:[[3,'3 điểm'],[5,'5 điểm'],[7,'7 điểm']]},{k:'th',l:'Bàn',o:PONG9.map(t=>[t[0],t[1]])}],
  init:(p,r,a,b)=>({pl:[a,b],x:{[a]:50,[b]:50},bx:50,by:72,vx:(r()<.5?-1:1)*20,vy:30,pt:{},wait:1.2,win:''}),
  tick(s,dt,inp){const p=AR.p,[A,B]=s.pl;[A,B].forEach(w=>{const v=inp[w];if(typeof v==='number')s.x[w]+=(Math.max(p.pd/2,Math.min(100-p.pd/2,v))-s.x[w])*Math.min(1,dt*18)});
    if(s.wait>0){s.wait-=dt;return 'fast'}const sp=1+(p.sp-1)*.28;s.bx+=s.vx*dt*sp;s.by+=s.vy*dt*sp;if(s.bx<2){s.bx=2;s.vx=Math.abs(s.vx)}if(s.bx>98){s.bx=98;s.vx=-Math.abs(s.vx)}
    const hit=(w,y,dir)=>{if(Math.abs(s.bx-s.x[w])<=p.pd/2+2){s.by=y;s.vy=dir*Math.min(150,Math.abs(s.vy)*1.05+2);s.vx+=(s.bx-s.x[w])*2.2;s.vx=Math.max(-90,Math.min(90,s.vx));return true}};
    if(s.vy>0&&s.by>=137&&s.by<142)hit(A,137,-1);if(s.vy<0&&s.by<=8&&s.by>3)hit(B,8,1);
    const sc=w=>{s.pt[w]=(s.pt[w]||0)+1;s.bx=50;s.by=72;s.vx=(Math.random()<.5?-1:1)*20;s.vy=w===A?-30:30;s.wait=1;if(s.pt[w]>=p.gl)arWin(s,w);return true};
    if(s.by>146)return sc(B)&&'fast';if(s.by<-1)return sc(A)&&'fast';return false},
  msg(s){return `${arNm(s.pl[0])} ${s.pt[s.pl[0]]||0} : ${s.pt[s.pl[1]]||0} ${arNm(s.pl[1])}`},
  ptr(t,p){AR.inp=p.x*100},key(k){if(k==='ArrowLeft'){AR.inp=Math.max(0,(AR.inp==null?50:AR.inp)-8);return true}if(k==='ArrowRight'){AR.inp=Math.min(100,(AR.inp==null?50:AR.inp)+8);return true}},
  paint(x,s,me,w,h,p,el){const T=(PONG9.find(t=>t[0]===p.th)||PONG9[0])[2],fl=s.pl[1]===me&&!AR.local,X=v=>v/100*w,Y=v=>(fl?150-v:v)/150*h;let bx=s.bx,by=s.by;if(!AR.host&&!s.wait&&!s.win){const sp=1+(p.sp-1)*.28;bx+=s.vx*el*sp;by+=s.vy*el*sp}
    const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,T[0]);g.addColorStop(1,T[1]);x.fillStyle=g;x.fillRect(0,0,w,h);x.strokeStyle=T[2]+'88';x.lineWidth=2;x.setLineDash([8,8]);x.beginPath();x.moveTo(0,h/2);x.lineTo(w,h/2);x.stroke();x.setLineDash([]);
    const pad=(who,y,c)=>{x.fillStyle=c;const pw=X(p.pd),px=X(s.x[who])-pw/2;x.beginPath();x.roundRect?x.roundRect(px,Y(y)-5,pw,10,5):x.rect(px,Y(y)-5,pw,10);x.fill()};pad(s.pl[0],140,fl?'#ffb3c1':'#ffd166');pad(s.pl[1],5,fl?'#ffd166':'#ffb3c1');
    x.fillStyle=T[2];x.beginPath();x.arc(X(bx),Y(by),Math.max(5,w*.022),0,7);x.fill();if(s.wait>0&&!s.win){x.fillStyle='#fff';x.font=`800 ${w*.12}px sans-serif`;x.textAlign='center';x.fillText(Math.ceil(s.wait),w/2,h/2-10)}}});
/* 10. Đua bấm nhanh */
arReg({k:'tap',n:'Đua bấm nhanh',e:'👆',cat:'speed',desc:'Sau tiếng 3-2-1, bấm thật nhanh! Ai đủ số lần trước thì thắng. Kiểu “xen kẽ”: phải bấm lần lượt nút trái, nút phải.',
  dims:[{k:'tg',l:'Đích',o:[[30,'30 lần'],[50,'50 lần'],[100,'100 lần'],[200,'200 lần']]},{k:'md',l:'Kiểu',o:[['tap','Bấm 1 nút'],['alt','Xen kẽ trái–phải']]},{k:'th',l:'Đường đua',o:[['🏃','🏃 Chạy bộ'],['🐎','🐎 Ngựa'],['🚀','🚀 Tên lửa'],['🐌','🐌 Ốc sên']]}],
  init:(p,r,a,b)=>({c:{[a]:0,[b]:0},lb:{},pl:[a,b],cd:3.4,win:''}),
  act(s,a,w){if(s.win||s.cd>0)return null;if(AR.p.md==='alt'){if(s.lb[w]===a.b)return null}s=arCl(s);s.lb[w]=a.b;s.c[w]++;if(s.c[w]>=AR.p.tg)arWin(s,w);return s},
  tick(s,dt){if(s.cd>0){const a=Math.ceil(s.cd);s.cd-=dt;return Math.ceil(s.cd)!==a||s.cd<=0}},
  msg(s){return s.cd>0?`⏱️ ${Math.ceil(s.cd)}…`:'BẤM! BẤM! BẤM!'},
  view(el,s,me,p){const bar=w=>`<div class="tp-r"><span>${esc(arNm(w))}</span><div class="tp-t"><i style="left:${Math.min(100,s.c[w]/p.tg*100)}%">${p.th}</i></div><b>${s.c[w]}</b></div>`,who=AR.local?null:me;
    el.innerHTML=`<div class="tp">${bar(s.pl[0])}${bar(s.pl[1])}${AR.local?`<div class="tp-b2">${s.pl.map(w=>`<button data-w="${w}" data-b="0" ${s.cd>0||s.win?'disabled':''}>${esc(arNm(w))}<br>👆</button>`).join('')}</div>`:p.md==='alt'?`<div class="tp-b2"><button data-b="0" ${s.cd>0||s.win?'disabled':''}>👈</button><button data-b="1" ${s.cd>0||s.win?'disabled':''}>👉</button></div>`:`<button class="tp-b" data-b="0" ${s.cd>0||s.win?'disabled':''}>👆 BẤM</button>`}</div>`;
    el.querySelectorAll('[data-b]').forEach(x=>x.addEventListener('pointerdown',e=>{e.preventDefault();const lb=s.lb[who||x.dataset.w];arAct({b:p.md==='alt'&&!AR.local?+x.dataset.b:(lb===0?1:0),who:x.dataset.w});try{navigator.vibrate&&navigator.vibrate(8)}catch(z){}}))}});
/* 11. Phản xạ */
const RE9={color:['🟢 BẤM!','🔴'],emoji:['🍓','🍋'],word:['BẤM!','KHOAN']};
arReg({k:'react',n:'Đấu phản xạ',e:'⚡',cat:'speed',desc:'Chờ tín hiệu rồi bấm thật nhanh — ai phản xạ nhanh hơn (tính theo mili-giây trên máy mỗi người, nên mạng chậm không thiệt) được điểm. Bấm sớm là thua ván. Kiểu “bẫy”: có tín hiệu giả.',
  dims:[{k:'rd',l:'Số ván',o:[[3,'Chạm 2 (3 ván)'],[5,'Chạm 3 (5 ván)'],[7,'Chạm 4 (7 ván)']]},{k:'sg',l:'Tín hiệu',o:[['color','Đổi màu'],['emoji','Hình 🍓'],['word','Chữ BẤM!']]},{k:'fk',l:'Kiểu',o:[[0,'Thường'],[1,'Có bẫy']]}],
  init:(p,r,a,b)=>({ph:'ready',t:1.5+r()*2.5,fake:0,ms:{},wins:{},pl:[a,b],r:0,res:'',win:''}),
  act(s,a,w){if(s.win||s.ms[w]!=null)return null;s=arCl(s);if(s.ph==='res')return null;const self=AR.local||w===S.me,early=self?s.ph!=='go':!!a.early;s.ms[w]=early?-1:self?Math.round(Date.now()-s.goAt):Math.max(0,Math.round(a.ms||9999));return s},
  tick(s,dt,inp,now){const [A,B]=s.pl,p=AR.p;if(s.ph==='res'){s.t-=dt;if(s.t<=0){s.ph='ready';s.t=1.5+Math.random()*2.5;s.ms={};s.fake=0;s.res='';return true}return false}
    const fs=[A,B].find(w=>s.ms[w]===-1);if(fs){const o=arOth(s,fs);s.wins[o]=(s.wins[o]||0)+1;s.res=`🙈 ${arNm(fs)} bấm sớm!`;return arR9(s)}
    if(s.ph==='ready'){s.t-=dt;if(p.fk&&!s.fake&&s.t<1&&Math.random()<.02){s.fake=1;s.ph='fake';s.t2=.6;return true}if(s.t<=0){s.ph='go';s.goAt=now;return true}return false}
    if(s.ph==='fake'){s.t2-=dt;if(s.t2<=0){s.ph='ready';return true}return false}
    if(s.ph==='go'){const done=s.ms[A]!=null&&s.ms[B]!=null;if(done||now-s.goAt>2500){const a=s.ms[A]==null?1e9:s.ms[A],b=s.ms[B]==null?1e9:s.ms[B],w=a===b?'':a<b?A:B;if(w)s.wins[w]=(s.wins[w]||0)+1;s.res=w?`⚡ ${arNm(w)} nhanh hơn (${Math.min(a,b)} ms${Math.max(a,b)<1e9?' vs '+Math.max(a,b)+' ms':''})`:'🤝 Hoà';return arR9(s)}}return false},
  msg(s){return `Thắng: ${arNm(s.pl[0])} ${s.wins[s.pl[0]]||0} · ${arNm(s.pl[1])} ${s.wins[s.pl[1]]||0}`},
  view(el,s,me,p){if(s.ph==='go'&&AR.goSeen!==s.goAt){AR.goSeen=s.goAt;AR.goLocal=Date.now()}const S9=RE9[p.sg],t=s.ph==='go'?S9[0]:s.ph==='fake'?S9[1]:s.ph==='res'?s.res:'Chờ tín hiệu…';
    el.innerHTML=`<button class="rx ${s.ph}" ${s.win?'disabled':''}>${esc(t)}${s.ph!=='res'&&s.ms[me]!=null&&!AR.local?`<small>${s.ms[me]<0?'bấm sớm':s.ms[me]+' ms'}</small>`:''}</button>${AR.local?`<div class="tp-b2">${s.pl.map(w=>`<button data-w="${w}">${esc(arNm(w))} 👆</button>`).join('')}</div>`:''}`;
    const go=w=>{if(s.ph==='res')return;arAct({ms:s.ph==='go'?Date.now()-(AR.goLocal||Date.now()):0,early:s.ph!=='go',who:w})};if(AR.local)el.querySelectorAll('[data-w]').forEach(x=>x.addEventListener('pointerdown',e=>{e.preventDefault();go(x.dataset.w)}));else el.querySelector('.rx').addEventListener('pointerdown',e=>{e.preventDefault();go(me)})}});
function arR9(s){s.ph='res';s.t=1.8;s.r++;const need=Math.ceil(AR.p.rd/2);const w=s.pl.find(x=>(s.wins[x]||0)>=need);if(w)arWin(s,w);return true}
/* 12. Bắn bóng bay */
const BAL9=[['bal','🎈 Bóng bay','🎈'],['heart','💖 Trái tim','💖💗💓'],['fish','🐟 Cá','🐟🐠🐡'],['star','⭐ Ngôi sao','⭐🌟'],['fruit','🍓 Trái cây','🍓🍊🍇🍉'],['bug','🦋 Bươm bướm','🦋🐝🐞']];
arReg({k:'bal',n:'Tranh bắt bóng bay',e:'🎈',cat:'action',cv:1,ar:1.4,desc:'Bóng bay lên chung một màn hình cho cả hai — chạm trúng trước thì được điểm. Hết giờ ai nhiều điểm hơn thắng. ⭐ vàng = 3 điểm, 💣 = trừ 2 điểm.',
  dims:[{k:'du',l:'Thời gian',o:[[30,'30 giây'],[60,'60 giây'],[90,'90 giây']]},{k:'sp',l:'Tốc độ',o:[[1,'Chậm'],[2,'Vừa'],[3,'Nhanh']]},{k:'bm',l:'Bom',o:[[0,'Không có bom'],[1,'Có 💣 (chạm bị −2)']]},{k:'th',l:'Hình',o:BAL9.map(t=>[t[0],t[1]])}],
  init:(p,r,a,b)=>({L:[],pts:{},pl:[a,b],tl:p.du+3,nx:.2,id:0,win:''}),
  act(s,a,w){if(s.win||s.tl>p9du())return null;const b=s.L.find(x=>x.id===a.id);if(!b)return null;s=arCl(s);s.L=s.L.filter(x=>x.id!==a.id);const d=b.b?-2:b.g?3:1;s.pts[w]=(s.pts[w]||0)+d;s.lp={id:a.id,w,x:b.x,y:b.y,d};return s},
  tick(s,dt,inp,now){const p=AR.p;s.tl-=dt;const E=arEmo((BAL9.find(t=>t[0]===p.th)||BAL9[0])[2]);let ch=false;if(s.tl<=p.du){s.nx-=dt;if(s.nx<=0){s.nx=(.75-p.sp*.13)*(.6+Math.random()*.8);s.L.push({id:++s.id,x:8+Math.random()*84,y:150,v:(18+p.sp*10)*(.8+Math.random()*.5),e:E[Math.floor(Math.random()*E.length)],g:Math.random()<.08?1:0,b:p.bm&&Math.random()<.14?1:0});ch=true}}
    s.L.forEach(b=>b.y-=b.v*dt);const n=s.L.length;s.L=s.L.filter(b=>b.y>-12);if(s.tl<=0){const A=s.pts[s.pl[0]]||0,B=s.pts[s.pl[1]]||0;arWin(s,A===B?'draw':A>B?s.pl[0]:s.pl[1]);return true}return ch||n!==s.L.length?'fast':false},
  msg(s){const p=AR.p;return s.tl>p.du?`⏱️ Chuẩn bị ${Math.ceil(s.tl-p.du)}…`:`⏱️ ${Math.max(0,Math.ceil(s.tl))} giây · ${arNm(s.pl[0])} ${s.pts[s.pl[0]]||0} · ${arNm(s.pl[1])} ${s.pts[s.pl[1]]||0}`},
  ptr(t,p){if(t!=='down'||!AR.s)return;const s=AR.s,el=(performance.now()-AR.rcv)/1000;let best=null,bd=1e9;s.L.forEach(b=>{if(AR.pop[b.id])return;const y=b.y-(AR.host?0:b.v*el),d=Math.hypot(b.x-p.x*100,(y-p.y*150)*.75);if(d<10&&d<bd){bd=d;best=b}});if(best){AR.pop[best.id]=1;arAct({id:best.id});try{navigator.vibrate&&navigator.vibrate(10)}catch(e){}}},
  paint(x,s,me,w,h,p,el){const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#bde0fe');g.addColorStop(1,'#ffc8dd');x.fillStyle=g;x.fillRect(0,0,w,h);x.textAlign='center';x.textBaseline='middle';const fs=w*.1;x.font=`${fs}px "Apple Color Emoji","Segoe UI Emoji",sans-serif`;
    s.L.forEach(b=>{if(AR.pop[b.id]&&!AR.host)return;const y=b.y-(AR.host?0:b.v*el);x.fillText(b.b?'💣':b.g?'⭐':b.e,b.x/100*w,y/150*h)});if(s.lp&&AR.lpS!==s.lp.id){AR.lpS=s.lp.id;AR.lpT=performance.now();AR.lpD=s.lp}
    if(AR.lpD&&performance.now()-AR.lpT<500){x.font=`800 ${w*.06}px sans-serif`;const dd=AR.lpD.d||1,ds=(dd>0?'+':'')+dd;x.fillStyle=AR.lpD.w===me?'#2b9348':'#c9184a';x.fillText(AR.lpD.w===me&&!AR.local?ds+' bạn':ds+' '+arNm(AR.lpD.w),Math.max(.15,Math.min(.85,AR.lpD.x/100))*w,AR.lpD.y/150*h)}}});
function p9du(){return AR.p.du}
/* 13. Đua tính nhẩm */
function mq9(p,r){const lv=p.lv,op=p.op==='mix'?['+','-','×','÷'][Math.floor(r()*4)]:p.op,R=n=>1+Math.floor(r()*n),m=[10,20,50,100,1000][lv-1];let a,b,c;
  if(op==='+'){a=R(m);b=R(m);c=a+b}else if(op==='-'){a=R(m);b=R(a);c=a-b}else if(op==='×'){const t=[5,9,12,20,30][lv-1];a=R(t);b=R(t);c=a*b}else{const t=[5,9,12,20,30][lv-1];b=R(t);c=R(t);a=b*c}
  const ch=new Set([c]);while(ch.size<4){const d=c+(Math.floor(r()*11)-5)*(r()<.5?1:Math.max(1,Math.round(c*.1)));if(d>=0&&d!==c)ch.add(d)}return {t:`${a} ${op} ${b}`,c,ch:shufR([...ch],r)}}
arReg({k:'math',n:'Đua tính nhẩm',e:'🧮',cat:'speed',desc:'Cùng một phép tính hiện cho cả hai — chọn đúng đáp án trước thì được điểm. Chọn sai bị khoá 1,5 giây.',
  dims:[{k:'op',l:'Phép tính',o:[['+','Cộng'],['-','Trừ'],['×','Nhân'],['÷','Chia'],['mix','Trộn']]},{k:'lv',l:'Độ khó',o:[[1,'Dễ'],[2,'Vừa'],[3,'Khá'],[4,'Khó'],[5,'Siêu khó']]},{k:'rd',l:'Số câu',o:[[5,'5 câu'],[10,'10 câu'],[20,'20 câu']]}],
  init:(p,r,a,b)=>({seed:Math.floor(r()*1e9),i:0,pts:{},pl:[a,b],ok:'',nx:0,win:''}),
  act(s,a,w){if(s.win||s.ok)return null;const q=mq9(AR.p,seeded(s.seed+s.i));if(+a.v!==q.c)return null;s=arCl(s);s.ok=w;s.pts[w]=(s.pts[w]||0)+1;s.nx=1.1;return s},
  tick(s,dt){if(!s.ok)return false;s.nx-=dt;if(s.nx>0)return false;s.ok='';s.i++;if(s.i>=AR.p.rd){const A=s.pts[s.pl[0]]||0,B=s.pts[s.pl[1]]||0;arWin(s,A===B?'draw':A>B?s.pl[0]:s.pl[1])}return true},
  msg(s){return `Câu ${Math.min(s.i+1,AR.p.rd)}/${AR.p.rd} · ${arNm(s.pl[0])} ${s.pts[s.pl[0]]||0} · ${arNm(s.pl[1])} ${s.pts[s.pl[1]]||0}`},
  view(el,s,me,p){const q=mq9(p,seeded(s.seed+s.i)),lock=AR.lock&&Date.now()<AR.lock;
    el.innerHTML=`<div class="mq"><div class="mq-q">${q.t} = ?</div>${s.ok?`<div class="mq-ok">${s.ok===me&&!AR.local?'✅ Bạn nhanh hơn!':'✅ '+esc(arNm(s.ok))+' trả lời đúng'} · ${q.c}</div>`:''}
      <div class="mq-c">${q.ch.map(v=>`<button data-v="${v}" ${s.ok||s.win||lock?'disabled':''}>${v}</button>`).join('')}</div>${AR.local?'<div class="mu sm">Chơi chung máy: ai chạm trước tính cho người đang giữ lượt — nên chơi online.</div>':''}</div>`;
    el.querySelectorAll('[data-v]').forEach(x=>x.onclick=()=>{if(+x.dataset.v!==q.c){AR.lock=Date.now()+1500;x.classList.add('bad');el.querySelectorAll('[data-v]').forEach(y=>y.disabled=true);setTimeout(()=>{AR.dirty=true;arPaint()},1550);return}arAct({v:+x.dataset.v})})}});
/* 14. Rắn săn mồi đôi */
const SNK9=[['cl','Cổ điển',['#1b4332','#2d6a4f','#ffd166','#ff8fab']],['nt','Đêm neon',['#0b0221','#1a0b3d','#4cc9f0','#f72585']],['sd','Bãi cát',['#e9c46a','#f4a261','#264653','#e76f51']],['ic','Băng giá',['#caf0f8','#90e0ef','#03045e','#d00000']]];
arReg({k:'snake',n:'Rắn săn mồi đôi',e:'🐍',cat:'action',cv:1,ar:1,desc:'Mỗi người điều khiển một con rắn (vuốt hoặc phím mũi tên). Ăn 🍎 để dài ra; đâm vào tường, thân mình hoặc thân người ấy là thua.',
  dims:[{k:'g',l:'Sân',o:[[12,'12×12'],[16,'16×16'],[20,'20×20'],[24,'24×24']]},{k:'sp',l:'Tốc độ',o:[[4,'Chậm'],[6,'Vừa'],[8,'Nhanh'],[11,'Rất nhanh']]},{k:'wr',l:'Tường',o:[[0,'Đâm tường là thua'],[1,'Đi xuyên tường']]},{k:'th',l:'Giao diện',o:SNK9.map(t=>[t[0],t[1]])}],
  init:(p,r,a,b)=>{const g=p.g,m=Math.floor(g/2);return {g,sn:{[a]:[[2,m-2],[1,m-2],[0,m-2]],[b]:[[g-3,m+1],[g-2,m+1],[g-1,m+1]]},d:{[a]:'r',[b]:'l'},f:[m,m],acc:0,cd:2,pl:[a,b],win:''}},
  tick(s,dt,inp){const p=AR.p;if(s.cd>0){s.cd-=dt;return s.cd<=0?true:false}const op={u:'d',d:'u',l:'r',r:'l'};s.pl.forEach(w=>{const v=inp[w];if(v&&v!==op[s.d[w]]&&'udlr'.includes(v))s.d[w]=v});s.acc+=dt;if(s.acc<1/p.sp)return false;s.acc=0;
    const D={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]},nh={},dead=[];s.pl.forEach(w=>{const h=s.sn[w][0];nh[w]=[h[0]+D[s.d[w]][0],h[1]+D[s.d[w]][1]];if(p.wr)nh[w]=[(nh[w][0]+s.g)%s.g,(nh[w][1]+s.g)%s.g]});
    s.pl.forEach(w=>{const [x,y]=nh[w];const body=[...s.sn[s.pl[0]],...s.sn[s.pl[1]]];if(x<0||y<0||x>=s.g||y>=s.g||body.some(c=>c[0]===x&&c[1]===y))dead.push(w)});if(nh[s.pl[0]]+''===nh[s.pl[1]]+'')dead.push(...s.pl);
    if(dead.length){const u=[...new Set(dead)];arWin(s,u.length>1?'draw':arOth(s,u[0]));return true}s.pl.forEach(w=>{s.sn[w].unshift(nh[w]);if(nh[w][0]===s.f[0]&&nh[w][1]===s.f[1]){let f;do{f=[Math.floor(Math.random()*s.g),Math.floor(Math.random()*s.g)]}while([...s.sn[s.pl[0]],...s.sn[s.pl[1]]].some(c=>c[0]===f[0]&&c[1]===f[1]));s.f=f}else s.sn[w].pop()});return true},
  msg(s){return s.cd>0?`⏱️ ${Math.ceil(s.cd)}…`:`${arNm(s.pl[0])} dài ${s.sn[s.pl[0]].length} · ${arNm(s.pl[1])} dài ${s.sn[s.pl[1]].length}`},
  ptr(t,p,st){if(t!=='up'||!st)return;const dx=p.x-st.x,dy=p.y-st.y;if(Math.hypot(dx,dy)<.04)return;AR.inp=Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u')},
  key(k){const m={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r'}[k];if(m){AR.inp=m;return true}},
  paint(x,s,me,w,h,p){const T=(SNK9.find(t=>t[0]===p.th)||SNK9[0])[2],c=w/s.g;for(let i=0;i<s.g;i++)for(let j=0;j<s.g;j++){x.fillStyle=(i+j)%2?T[0]:T[1];x.fillRect(i*c,j*c,c,c)}
    x.font=`${c*.9}px "Apple Color Emoji","Segoe UI Emoji",sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText('🍎',(s.f[0]+.5)*c,(s.f[1]+.55)*c);
    s.pl.forEach((w2,k)=>{x.fillStyle=k?T[3]:T[2];s.sn[w2].forEach((q,i)=>{x.globalAlpha=i?.85:1;x.fillRect(q[0]*c+1,q[1]*c+1,c-2,c-2)});x.globalAlpha=1;const hd=s.sn[w2][0];x.fillStyle='#fff';x.font=`800 ${c*.6}px sans-serif`;x.fillText(w2===me&&!AR.local?'★':'',(hd[0]+.5)*c,(hd[1]+.55)*c)});
    if(s.cd>0){x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font=`800 ${w*.12}px sans-serif`;x.fillText(Math.ceil(s.cd),w/2,h/2);x.font=`700 ${w*.045}px sans-serif`;x.fillText(AR.local?'':'Rắn của bạn có ★',w/2,h/2+w*.1)}}});
/* 15. Đua gõ chữ */
const TY9=[['love','💖 Lời yêu',['anh yêu em','em nhớ anh','thương em nhiều lắm','mãi bên nhau nhé','chúc em ngủ ngon','hôm nay em xinh quá','cùng nhau đi khắp thế gian','em là cả thế giới của anh','nắm tay nhau thật chặt','yêu em từ cái nhìn đầu tiên']],
  ['food','🍜 Món ngon',['phở bò','bún chả','bánh mì','cơm tấm','trà sữa trân châu','bánh xèo giòn rụm','gỏi cuốn tôm thịt','chè ba màu mát lạnh','bún bò Huế cay cay','cà phê sữa đá Sài Gòn']],
  ['place','🗺️ Địa danh',['Hà Nội','Đà Lạt','Hội An','Vịnh Hạ Long','Phú Quốc','Sa Pa mù sương','phố cổ Hội An','biển Nha Trang xanh','hồ Gươm buổi sáng','cầu Rồng Đà Nẵng']],
  ['song','🎵 Bài hát',['nơi này có anh','em của ngày hôm qua','hơn cả yêu','có chàng trai viết lên cây','ngày mai em đi','yêu một người có lẽ','em gái mưa','tháng tư là lời nói dối của em','chúng ta của hiện tại','hãy trao cho anh']],
  ['prov','📜 Tục ngữ',['có công mài sắt có ngày nên kim','uống nước nhớ nguồn','một cây làm chẳng nên non','gần mực thì đen gần đèn thì sáng','ăn quả nhớ kẻ trồng cây','tốt gỗ hơn tốt nước sơn','lá lành đùm lá rách','đi một ngày đàng học một sàng khôn','thương người như thể thương thân','nước chảy đá mòn']]];
function ty9n(t){return String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/\s+/g,' ').trim()}
arReg({k:'type',n:'Đua gõ chữ',e:'⌨️',cat:'speed',desc:'Cùng một câu hiện ra — gõ đúng trước thì được điểm (không cần gõ dấu).',
  dims:[{k:'pk',l:'Chủ đề',o:TY9.map(t=>[t[0],t[1]])},{k:'rd',l:'Số câu',o:[[3,'3 câu'],[5,'5 câu']]},{k:'ln',l:'Độ dài',o:[['s','Ngắn'],['l','Dài']]}],
  init:(p,r,a,b)=>{const L=(TY9.find(t=>t[0]===p.pk)||TY9[0])[2].slice().sort((x,y)=>x.length-y.length),pool=p.ln==='s'?L.slice(0,6):L.slice(4);return {L:shufR(pool,r).slice(0,p.rd),i:0,pr:{},pts:{},ok:'',nx:0,pl:[a,b],win:''}},
  act(s,a,w){if(s.win||s.ok)return null;s=arCl(s);if(a.pr!=null){s.pr[w]=a.pr;return s}if(ty9n(a.d)!==ty9n(s.L[s.i]))return null;s.ok=w;s.pts[w]=(s.pts[w]||0)+1;s.nx=1.2;return s},
  tick(s,dt){if(!s.ok)return false;s.nx-=dt;if(s.nx>0)return false;s.ok='';s.pr={};s.i++;if(s.i>=s.L.length){const A=s.pts[s.pl[0]]||0,B=s.pts[s.pl[1]]||0;arWin(s,A===B?'draw':A>B?s.pl[0]:s.pl[1])}return true},
  msg(s){return `Câu ${Math.min(s.i+1,s.L.length)}/${s.L.length} · ${arNm(s.pl[0])} ${s.pts[s.pl[0]]||0} · ${arNm(s.pl[1])} ${s.pts[s.pl[1]]||0}`},
  view(el,s,me){const t=s.L[s.i]||'',key=s.i+'|'+s.ok+'|'+s.win,W=w=>Math.min(100,(s.pr[w]||0)/Math.max(1,ty9n(t).length)*100);
    if(el._k===key&&el.querySelector('#tyI')){s.pl.forEach((w,j)=>{const u=el.querySelectorAll('.tp-t u')[j];if(u)u.style.width=W(w)+'%'});return}el._k=key;
    const bar=w=>`<div class="tp-r"><span>${esc(arNm(w))}</span><div class="tp-t"><u style="width:${W(w)}%"></u></div></div>`;
    el.innerHTML=`<div class="ty"><div class="ty-q">“${esc(t)}”</div>${s.ok?`<div class="mq-ok">✅ ${esc(arNm(s.ok))} gõ xong trước!</div>`:''}${bar(s.pl[0])}${bar(s.pl[1])}<input id="tyI" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ câu trên vào đây…" ${s.ok||s.win?'disabled':''}></div>`;
    const i=el.querySelector('#tyI');if(!i.disabled)setTimeout(()=>i.focus(),20);let lt=0;
    i.oninput=()=>{const v=ty9n(i.value),tt=ty9n(t);let k=0;while(k<v.length&&v[k]===tt[k])k++;i.classList.toggle('bad',k<v.length);if(v===tt){arAct({d:i.value});return}const n=Date.now();if(n-lt>250){lt=n;arAct({pr:k})}}}});

/* ================= lời mời & sảnh ================= */
function ar9(){return (S.state&&S.state.ar419)||{}}
function arInvite(k,p){const g=arDef(k);if(S.mode!=='firebase'){if(g.cv||g.online){toast('Trò này cần chơi online — hai máy cùng kết nối nhà chung');return}closeSheet();arStart(k,p,true,uid(),Math.floor(Math.random()*1e9),true);return}
  const inv={id:uid(),k,p,by:S.me,t:Date.now(),st:'wait',seed:Math.floor(Math.random()*2e9)};setState({ar419:{inv}},{silent:true});arWarm();closeSheet();
  setTimeout(()=>openSheet('🕹️ Đang mời…',`<div class="cin-empty">${g.e}<b>${esc(g.n)}</b><span class="mu sm">${esc(arLbl(g,p))}</span><span class="mu sm">Đang chờ ${esc(nm(partner()))} nhận lời…</span></div><button class="btn ghost" id="arCan">Huỷ lời mời</button>`,b=>{b.querySelector('#arCan').onclick=()=>{setState({ar419:{inv:{...inv,st:'cancel'}}},{silent:true});closeSheet()}}),80);
  try{sendNote(`🕹️ ${nm(S.me)} mời bạn chơi ${g.e} ${g.n} (${arLbl(g,p)}) — vào app để nhận lời nhé!`)}catch(e){}}
let arSeenInv='';setInterval(()=>{if(!S.state||!S.me)return;const i=ar9().inv;if(!i||!i.id)return;
  if(i.by!==S.me&&i.st==='wait'&&Date.now()-i.t<90000&&arSeenInv!==i.id&&!AR.on){arSeenInv=i.id;arWarm();const g=arDef(i.k);if(!g)return;const old=document.getElementById('ar9i');if(old)old.remove();const el=document.createElement('div');el.id='ar9i';el.className='cl413r ar9i';
    el.innerHTML=`<div class="av">${g.e}</div><div class="sp"><b>${esc(nm(i.by))} mời chơi ${esc(g.n)}</b><span>${esc(arLbl(g,i.p))}</span></div><button class="no" aria-label="Để sau">✕</button><button class="ok" aria-label="Chơi">▶️</button>`;document.body.appendChild(el);try{sfx('love')}catch(e){}try{navigator.vibrate&&navigator.vibrate([120,60,120])}catch(e){}
    el.querySelector('.ok').onclick=()=>{el.remove();setState({ar419:{inv:{...i,st:'acc',ta:Date.now()}}},{silent:true});closeSheet();arStart(i.k,i.p,false,i.id,i.seed)};el.querySelector('.no').onclick=()=>{el.remove();setState({ar419:{inv:{...i,st:'no'}}},{silent:true})};setTimeout(()=>el.remove(),60000)}
  if(i.st!=='wait'){const el=document.getElementById('ar9i');if(el&&arSeenInv===i.id)el.remove()}
  if(i.by===S.me&&i.st==='acc'&&!AR.on&&ls.get('ar9acc','')!==i.id){ls.set('ar9acc',i.id);closeSheet();arStart(i.k,i.p,true,i.id,i.seed)}
  if(i.by===S.me&&i.st==='no'&&ls.get('ar9no','')!==i.id){ls.set('ar9no',i.id);closeSheet();toast(`${nm(partner())} để lúc khác chơi nhé 💗`)}},1000);
const ARV={q:'',cat:''};
function openArena(){const tot=arTotal(),L=ARG.filter(g=>(!ARV.cat||g.cat===ARV.cat)&&(!ARV.q||norm44(g.n+' '+g.desc).includes(norm44(ARV.q))));
  openSheet('🕹️ Sảnh trò chơi online',`<div class="mu sm">${ARG.length} trò chơi khác nhau · Kết nối: <b>${arViaTxt()}</b></div>
   <input id="arQ" placeholder="Tìm trò chơi…" value="${esc(ARV.q)}"><div class="g-chips"><button class="chip ${!ARV.cat?'on':''}" data-ac="">Tất cả</button>${ARCAT.map(([k,l])=>`<button class="chip ${ARV.cat===k?'on':''}" data-ac="${k}">${l}</button>`).join('')}</div>
   <div class="ar-hub">${L.map(g=>`<button class="ar-gc" data-ag="${g.k}"><span class="e">${g.e}</span><b>${esc(g.n)}</b><small>${arIsRT(g)?'⚡ thời gian thực':'theo lượt'}${g.cv||g.online?' · 2 máy':''}</small></button>`).join('')||'<div class="mu sm">Không thấy trò nào.</div>'}</div>
   ${S.mode!=='firebase'?'<div class="card flat sm">📱 Chưa kết nối nhà chung: trò theo lượt chơi được trên 1 máy (2 người chuyền tay); trò ghi “2 máy” cần hai máy online.</div>':''}`,b=>{
    const q=b.querySelector('#arQ');q.oninput=()=>{ARV.q=q.value;clearTimeout(ARV.t);ARV.t=setTimeout(()=>{openArena();setTimeout(()=>{const i=document.getElementById('arQ');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}},20)},300)};
    b.querySelectorAll('[data-ac]').forEach(x=>x.onclick=()=>{ARV.cat=x.dataset.ac;openArena()});b.querySelectorAll('[data-ag]').forEach(x=>x.onclick=()=>arCfg(x.dataset.ag))})}
function arCfg(k,p){const g=arDef(k),C=arCombos(g);p=p||ls.get('ar9p_'+k,null)||C[0];if(!C.some(c=>JSON.stringify(c)===JSON.stringify(p)))p=C[0];const valid=q=>C.some(c=>JSON.stringify(c)===JSON.stringify(q));
  openSheet(`${g.e} ${g.n}`,`<div class="card flat sm">📖 ${esc(g.desc)}</div>${g.dims.map(d=>`<div class="lbl">${esc(d.l)}</div><div class="g-chips d8w">${d.o.map(o=>{const q={...p,[d.k]:o[0]};return `<button class="chip ${p[d.k]===o[0]?'on':''}" data-dk="${d.k}" data-dv='${JSON.stringify(o[0])}' ${valid(q)?'':'disabled'}>${esc(o[1])}</button>`}).join('')}</div>`).join('')}
   ${g.dims.length?`<div class="mu sm">Đang chọn: ${esc(arLbl(g,p))}</div>`:''}
   <div class="row" style="gap:6px;flex-wrap:wrap"><button class="btn" id="arGo" style="flex:1">${S.mode==='firebase'?'💌 Mời '+esc(nm(partner()))+' chơi':'▶️ Chơi trên máy này (2 người)'}</button>${C.length>1?'<button class="btn ghost" id="arRnd">🎲</button>':''}</div>
   ${S.mode==='firebase'&&!arIsRT(g)&&!g.online?'<button class="btn ghost" id="arLoc">📱 Chơi chung trên máy này</button>':''}<button class="btn ghost sm" id="arBack">← Sảnh trò chơi</button>`,b=>{
    b.querySelectorAll('[data-dk]').forEach(x=>x.onclick=()=>{const q={...p,[x.dataset.dk]:JSON.parse(x.dataset.dv)};arCfg(k,valid(q)?q:C.find(c=>c[x.dataset.dk]===q[x.dataset.dk])||p)});
    const rn=b.querySelector('#arRnd');if(rn)rn.onclick=()=>arCfg(k,C[Math.floor(Math.random()*C.length)]);b.querySelector('#arBack').onclick=()=>openArena();
    b.querySelector('#arGo').onclick=()=>{ls.set('ar9p_'+k,p);arInvite(k,p)};const lc=b.querySelector('#arLoc');if(lc)lc.onclick=()=>{ls.set('ar9p_'+k,p);closeSheet();arStart(k,p,true,uid(),Math.floor(Math.random()*1e9),true)}})}
/* lối vào */
(function(){const _v=viewGames;viewGames=function(m){_v.apply(this,arguments);const h=m.querySelector('h2');if(!h||m.querySelector('#ar9card'))return;const d=document.createElement('button');d.id='ar9card';d.className='ar9card';
  d.innerHTML=`<span class="e">🕹️</span><span class="sp"><b>Sảnh trò chơi online</b><small>${ARG.length} trò chơi khác nhau · chơi trực tiếp với ${esc(nm(partner()))}</small></span><span>›</span>`;d.onclick=openArena;h.after(d)}})();
(function(){const _h=hud;hud=function(k,e){const r=_h.apply(this,arguments);if(k==='more'){const g=document.querySelector('.sheet .ixg');if(g&&!g._ar9){g._ar9=1;const b=document.createElement('button');b.className='btn ghost';b.innerHTML='<b style="font-size:26px">🕹️</b>Sảnh trò chơi online';b.onclick=()=>{closeSheet();setTimeout(openArena,60)};g.prepend(b)}}return r}})();
(function(){if(typeof searchIndex!=='function')return;const _s=searchIndex;searchIndex=function(){const L=_s();L.push({e:'🕹️',n:'Sảnh trò chơi online',k:norm44('tro choi online choi cung game sanh caro co lat bong ban ran tinh nham go chu oan tu ti phan xa'),f:()=>openArena()});ARG.forEach(g=>L.push({e:g.e,n:g.n+' (online)',k:norm44(g.n+' '+g.desc),f:()=>arCfg(g.k)}));return L}})();
