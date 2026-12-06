/* ================= 4.40: 🎮 Trò chơi đôi — đợt 1 của 85 ý tưởng mới =================
   · ↩️ Đi lại (chung máy: đi lại ngay; trực tuyến: xin, người kia đồng ý) · 🤝 Xin hoà
   · 😀 Thả biểu cảm bay trên bàn chơi · 🤖 Chơi với máy 3 mức (Dễ/Vừa/Khó) cho trò theo lượt
   · 🎲 Bốc thăm hình phạt dễ thương cho người thua · 🪵 bộ âm thanh riêng từng loại trò (Tự nhiên / Hoạt hình / 8-bit)
   · 🗣️ Giọng đọc tiếng Việt · ⏱️ nhạc dồn nhịp 10 giây cuối · 5 trò đố bằng biểu tượng cảm xúc */
const AR4={hist:[],ai:0,aiBusy:false,aiNo:'',rq:null};
const AR4SEL='[data-d],[data-g],[data-t],[data-b],[data-h],[data-o],[data-r],[data-s],[data-i],[data-v],[data-k],[data-p],[data-c],[data-x],[data-a]';
function ar4Turn(){return !!(AR.on&&AR.g&&!AR.g.cv&&AR.s&&AR.s.turn)}

/* ---------- lịch sử nước đi (để đi lại) + âm thanh, giọng đọc khi trạng thái đổi ---------- */
(function(){const _a=arApply;arApply=function(a,who){const prev=AR.s,snap=AR.g&&!AR.g.cv&&AR.s?arCl(AR.s):null;const r=_a.apply(this,arguments);
  if(snap&&AR.s&&JSON.stringify(AR.s)!==JSON.stringify(snap)){AR4.hist.push(snap);if(AR4.hist.length>60)AR4.hist.shift();ar4Chg(snap,AR.s,who)}return r}})();
(function(){const _n=arNew;arNew=function(){const r=_n.apply(this,arguments);if(AR.host||AR.local){AR4.hist=[];ar4Pen(false)}return r}})();
(function(){const _s=arStart;arStart=function(){AR4.hist=[];AR4.aiNo='';const r=_s.apply(this,arguments);return r}})();
(function(){const _r=arRx;arRx=function(m){if(m&&AR.on&&m.id===AR.id){
    if(m.t==='s'&&!AR.host&&AR.s&&!AR.g.cv){const prev=AR.s;const r=_r.apply(this,arguments);try{ar4Chg(prev,AR.s,null)}catch(e){}return r}
    if(m.t==='emo'){ar4Fly(m.e,false);return}
    if(m.t==='rq'){ar4Ask(m.q);return}
    if(m.t==='rp'){if(m.ok){toast(m.q==='undo'?'↩️ Người ấy đồng ý cho đi lại':'🤝 Người ấy đồng ý hoà');if(AR.host)ar4Do(m.q,S.me)}else toast(m.q==='undo'?'🙅 Người ấy không cho đi lại':'🙅 Người ấy muốn đánh tiếp');return}
    if(m.t==='pen'){ar4PenShow(m.x,m.w);return}}
  return _r.apply(this,arguments)}})();
function ar4Kind(){const g=AR.g,k=g&&g.k;if(!g)return 'tap';if(typeof K38D!=='undefined'&&K38D.includes(k))return 'dice';if((typeof K38H!=='undefined'&&K38H.includes(k))||g.cat==='card')return 'card';if(g.cat==='board'||g.cat==='mind')return 'board';return 'tap'}
function ar4Chg(p,n,who){if(!p||!n||AR.g.cv)return;const me=arMe(),P0=p.pts||p.pt,P1=n.pts||n.pt;let did=false;
  if(P0&&P1&&typeof P1==='object'){const w=who||me,d=(+P1[w]||0)-(+P0[w]||0);if(d>0){ar4Snd('good');did=true}else if(d<0){ar4Snd('bad');did=true}}
  if(!did&&(p.turn!==n.turn||!n.turn))ar4Snd(ar4Kind());
  if(n.turn&&p.turn!==n.turn&&!n.win){if(!AR.local&&n.turn===S.me)tts4('Đến lượt bạn');else if(AR.local&&AR4.ai&&n.turn!=='B')tts4('Đến lượt bạn')}}

/* ---------- 🪵 bộ âm thanh ---------- */
function ar4V(){return ls.get('vSfx',1)*((typeof CL!=='undefined'&&CL.st==='on'&&mx('duckC'))?.6:1)}
function ar4Snd(k){try{if(!sndOn())return;const P=mx('pack'),V=ar4V(),N=(d,f,t,v,dl)=>noise(d,f,t,v*V,dl||0),C=(a,b,d,v,dl)=>chirp(a,b,d,v*V,dl||0);
  const S4={nat:{board:()=>{N(.05,1700,'bandpass',.16);tone(190,.07,'sine',.07)},card:()=>{N(.08,5200,'highpass',.07);N(.05,2600,'bandpass',.04,.05)},dice:()=>{for(let i=0;i<5;i++)N(.025,2400+Math.random()*1500,'bandpass',.09,i*.055+Math.random()*.02)},
      tap:()=>tone(720,.05,'triangle',.05),good:()=>{tone(1047,.16,'sine',.07);tone(1568,.3,'sine',.05,.08)},bad:()=>{tone(233,.16,'triangle',.07);tone(196,.24,'triangle',.06,.1)},lose:()=>[392,349,311,262].forEach((f,i)=>tone(f,.3,'triangle',.05,i*.22))},
    toon:{board:()=>C(260,880,.1,.06),card:()=>C(1300,500,.08,.05),dice:()=>{for(let i=0;i<4;i++)C(400+i*180,900+i*120,.05,.04,i*.07)},tap:()=>C(500,900,.06,.04),
      good:()=>C(500,1600,.18,.06),bad:()=>C(420,110,.3,.06),lose:()=>C(500,90,.9,.06)},
    bit:{board:()=>tone(440,.05,'square',.04),card:()=>{tone(880,.04,'square',.03);tone(660,.04,'square',.03,.045)},dice:()=>{for(let i=0;i<5;i++)tone(300+Math.random()*700,.03,'square',.03,i*.05)},tap:()=>tone(990,.03,'square',.03),
      good:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.07,'square',.035,i*.06)),bad:()=>tone(110,.22,'square',.05),lose:()=>[392,330,262,196].forEach((f,i)=>tone(f,.14,'square',.04,i*.15))}};
  (S4[P]||S4.nat)[k]?.()}catch(e){}}
/* tiếng bấm mặc định trong bàn chơi được thay bằng bộ âm thanh trên (không kêu 2 lần) */
(function(){const _s=sfx;sfx=function(k){if(typeof AR!=='undefined'&&AR.on&&AR.g&&!AR.g.cv&&(k==='tap'||k==='pop'))return;if(typeof AR!=='undefined'&&AR.on&&k==='fanfare'&&AR.s&&!AR.local&&AR.s.win&&AR.s.win!=='draw'&&AR.s.win!==S.me)return ar4Snd('lose');return _s.apply(this,arguments)}})();
/* ---------- 🗣️ giọng đọc tiếng Việt ---------- */
function tts4(t){if(!mx('tts')||!window.speechSynthesis)return;try{const u=new SpeechSynthesisUtterance(t);u.lang='vi-VN';const v=speechSynthesis.getVoices().find(x=>/^vi/i.test(x.lang));if(v)u.voice=v;u.rate=1.05;u.volume=Math.min(1,ls.get('vSfx',1));speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
(function(){const _d=arDone;arDone=function(){const w=AR.s&&AR.s.win;const r=_d.apply(this,arguments);try{if(w){const vsAI=AR.local&&AR4.ai;tts4(w==='draw'?'Hoà rồi':AR.local&&!vsAI?arNm(w)+' thắng rồi':(vsAI?w==='A':w===S.me)?'Bạn thắng rồi!':'Bạn thua rồi, ván sau gỡ nhé')}}catch(e){}
  if(w&&w!=='draw'&&mx('pen'))setTimeout(()=>ar4Pen(true),900);return r}})();
/* ---------- ⏱️ nhạc dồn nhịp & tích tắc khi sắp hết giờ ---------- */
setInterval(()=>{let tf=1;try{if(AR.on&&AR.s&&AR.s.end&&!AR.s.win){const rem=(AR.s.end-(Date.now()+(AR.off||0)))/1000;if(rem<10&&rem>0){tf=1.3;const sec=Math.ceil(rem);if(sec<=5&&sec!==AR4.tk){AR4.tk=sec;tone(sec<=2?1320:990,.05,'square',.035)}}}}catch(e){}GM9.tf=tf},200);

/* ---------- nút trên màn chơi ---------- */
(function(){const _u=arUI;arUI=function(){const r=_u.apply(this,arguments);const el=document.getElementById('ar419');if(!el)return r;const hd=el.querySelector('.ar-hd'),ft=el.querySelector('.ar-ft');
  if(hd&&!hd.querySelector('[data-a4=emo]')){const b=document.createElement('button');b.dataset.a4='emo';b.setAttribute('aria-label','Thả biểu cảm');b.textContent='😀';b.addEventListener('click',e=>{e.stopPropagation();ar4EmoBar()});const h=hd.querySelector('[data-ar=help]');h?hd.insertBefore(b,h):hd.appendChild(b)}
  if(ft&&!ft.querySelector('[data-a4]')){ft.insertAdjacentHTML('beforeend',`<button class="btn ghost sm" data-a4="undo">↩️ Đi lại</button><button class="btn ghost sm" data-a4="draw">🤝 Xin hoà</button>${AR.local?`<button class="btn ghost sm" data-a4="ai">${ar4AiLbl()}</button>`:''}`);
    ft.addEventListener('click',e=>{const x=e.target.closest('[data-a4]');if(!x)return;const k=x.dataset.a4;if(k==='undo')ar4Req('undo');else if(k==='draw')ar4Req('draw');else if(k==='ai'){ar4AiCycle();x.textContent=ar4AiLbl()}})}
  ar4Btns();return r}})();
function ar4Btns(){const el=document.getElementById('ar419');if(!el)return;const u=el.querySelector('[data-a4=undo]'),d=el.querySelector('[data-a4=draw]');if(u)u.hidden=!ar4Turn();if(d)d.hidden=!!(AR.local&&!AR4.ai)||!!(AR.g&&AR.g.cv)}
setInterval(()=>{if(AR.on)ar4Btns()},700);
/* ---------- ↩️ đi lại / 🤝 xin hoà ---------- */
function ar4Req(q){if(!AR.on||!AR.s)return;if(AR.s.win&&q==='draw')return toast('Ván đã kết thúc');
  if(q==='undo'&&!AR4.hist.length&&(AR.host||AR.local))return toast('Chưa có nước nào để đi lại');
  if(AR.local){if(q==='undo'){ar4Do('undo',AR4.ai?'A':null);toast('↩️ Đã đi lại')}else{ar4Do('draw');toast('🤝 Hoà')}return}
  arTx({t:'rq',id:AR.id,q});toast(q==='undo'?'↩️ Đã xin đi lại — chờ người ấy đồng ý':'🤝 Đã xin hoà — chờ người ấy đồng ý')}
function ar4Ask(q){const el=document.getElementById('ar419');if(!el)return;el.querySelector('.ar4-rq')?.remove();const b=document.createElement('div');b.className='ar4-rq';
  b.innerHTML=`<b>${q==='undo'?'↩️ '+esc(arNm(partner()))+' xin đi lại nước vừa rồi':'🤝 '+esc(arNm(partner()))+' xin hoà ván này'}</b><div class="row" style="gap:6px"><button class="btn sm" data-ok="1">Đồng ý</button><button class="btn ghost sm" data-ok="0">Không</button></div>`;
  el.appendChild(b);try{sfx('msg');haptic(15)}catch(e){}const done=ok=>{b.remove();arTx({t:'rp',id:AR.id,q,ok});if(ok&&AR.host)ar4Do(q,partner())};
  b.onclick=e=>{const x=e.target.closest('[data-ok]');if(x)done(x.dataset.ok==='1')};setTimeout(()=>{if(b.isConnected)b.remove()},20000)}
function ar4Do(q,who){if(!AR.on||!AR.s)return;const sc=AR.s.sc;
  if(q==='draw'){if(AR.s.win)return;AR.s=arCl(AR.s);AR.s.sc=sc;arWin(AR.s,'draw');arSync();AR.dirty=true;arPaint();arDone();return}
  const H=AR4.hist;if(!H.length)return;let st=H.pop();if(who)while(H.length&&st.turn!==who)st=H.pop();
  if(AR.s.win&&AR.s.win!=='draw'&&sc&&sc[AR.s.win])sc[AR.s.win]--;st.sc=sc;AR.s=st;AR.pop={};arSync();AR.dirty=true;arPaint();ar4Snd('tap')}
/* ---------- 😀 thả biểu cảm ---------- */
const AR4E=['😂','😍','😘','😎','😱','😤','👏','🔥','💗','🙏'];
function ar4EmoBar(){const el=document.getElementById('ar419');if(!el)return;let b=el.querySelector('.ar4-eb');if(b){b.remove();return}b=document.createElement('div');b.className='ar4-eb';b.innerHTML=AR4E.map(e=>`<button data-e="${e}">${e}</button>`).join('');
  el.querySelector('.ar-hd').after(b);b.onclick=e=>{const x=e.target.closest('[data-e]');if(!x)return;ar4Fly(x.dataset.e,true);if(!AR.local)arTx({t:'emo',id:AR.id,e:x.dataset.e},true)}}
function ar4Fly(e,mine){const el=document.getElementById('ar419');if(!el)return;if(!AR4E.includes(e))return;for(let i=0;i<7;i++){const f=document.createElement('i');f.className='ar4-fly';f.textContent=e;
  f.style.left=(mine?55:15)+Math.random()*30+'%';f.style.animationDelay=i*.09+'s';f.style.fontSize=26+Math.random()*22+'px';el.appendChild(f);setTimeout(()=>f.remove(),2300)}if(!mine)try{ar4Snd('tap');haptic(10)}catch(x){}}
/* ---------- 🎲 hình phạt dễ thương ---------- */
const PEN4=['Bóp vai cho người thắng 3 phút','Nói 3 điều mình thích ở người thắng','Hát một đoạn bài hát người thắng chọn','Gửi một tấm ảnh mặt xấu nhất','Nấu (hoặc mua) một món người thắng thích',
  'Gọi người thắng bằng biệt danh dễ thương cả ngày hôm nay','Rửa bát bữa tới','Kể một bí mật nhỏ chưa từng kể','Viết một bài thơ 4 câu tặng người thắng','Nhảy một điệu 10 giây (quay video gửi)',
  'Khen người thắng 5 câu liền không lặp','Đấm lưng 50 cái','Pha một cốc nước/cà phê cho người thắng','Chụp ảnh tự sướng làm mặt cún con','Nói “anh/em là nhất” bằng 3 giọng khác nhau',
  'Để người thắng chọn phim tối nay','Mát-xa tay 5 phút','Nhắn tin sến nhất có thể','Làm theo một yêu cầu nhỏ của người thắng','Ôm người thắng thật lâu khi gặp nhau',
  'Ghi âm lời chúc ngủ ngon thật ngọt','Đọc to một đoạn văn bằng giọng phát thanh viên','Dọn góc phòng người thắng chỉ định','Không được cãi người thắng trong 10 phút','Đặt ảnh người thắng làm hình nền 1 ngày',
  'Bắt chước một con vật người thắng chọn','Cười thật to 10 giây','Kể chuyện cười (phải làm người thắng cười)','Chuẩn bị bất ngờ nhỏ cho lần gặp tới','Cho người thắng chọn món ăn lần hẹn tới'];
function ar4Pen(show){const el=document.getElementById('ar419');if(!el)return;el.querySelector('.ar4-pen')?.remove();if(!show||!AR.s||!AR.s.win||AR.s.win==='draw')return;
  const w=AR.s.win,lo=arOth(AR.s,w),b=document.createElement('div');b.className='ar4-pen';b.innerHTML=`<span>🎲 ${esc(AR.local&&AR4.ai&&lo==='B'?'Máy':arNm(lo))} bốc thăm hình phạt?</span><button class="btn sm" data-p="go">Bốc thăm</button><button class="btn ghost sm" data-p="x">✕</button>`;
  el.querySelector('.ar-ft').before(b);b.onclick=e=>{const x=e.target.closest('[data-p]');if(!x)return;if(x.dataset.p==='x')return b.remove();const t=PEN4[Math.floor(Math.random()*PEN4.length)];ar4PenShow(t,lo);if(!AR.local)arTx({t:'pen',id:AR.id,x:t,w:lo})}}
function ar4PenShow(t,w){const el=document.getElementById('ar419');if(!el)return;el.querySelector('.ar4-pen')?.remove();const b=document.createElement('div');b.className='ar4-pen big';
  b.innerHTML=`<span>🎲 ${esc(arNm(w))} phải:</span><b>${esc(t)}</b><button class="btn ghost sm" data-p="x">Nhận phạt 😝</button>`;el.querySelector('.ar-ft').before(b);b.onclick=e=>{if(e.target.closest('[data-p]'))b.remove()};try{ar4Snd('dice')}catch(x){}}

/* ---------- 🤖 chơi với máy: liệt kê nước đi bằng cách “bấm thử” trên bàn ảo, rồi tính trước 1–2 lượt ---------- */
const AI4L=['🤖 Chơi với máy: tắt','🤖 Máy: Dễ','🤖 Máy: Vừa','🤖 Máy: Khó'];
function ar4AiLbl(){return AI4L[AR4.ai]}
function ar4AiCycle(){if(!ar4Turn()&&AR4.ai===0)return toast('Trò này hai bên chơi cùng lúc — máy chỉ chơi được trò theo lượt');AR4.ai=(AR4.ai+1)%4;ls.set('ai440',AR4.ai);AR4.aiNo='';
  toast(AR4.ai?`🤖 Máy (${['','Dễ','Vừa','Khó'][AR4.ai]}) chơi bên ${arNm('B')} — bạn chơi bên ${arNm('A')}`:'🤖 Đã tắt chơi với máy');ar4Btns()}
function ar4Moves(s,who,budget){const T0=performance.now(),BUD=budget||700;const g=AR.g,host=document.createElement('div');host.style.cssText='position:fixed;left:-10000px;top:0;width:360px;height:640px;overflow:hidden;visibility:hidden';document.body.appendChild(host);let box=null;
  const KEEP=new Set(['on','g','p','host','id','seed','local','inp','pin','off','dirty','loop','s','lastTx','rcv']),ui0={};Object.keys(AR).forEach(k=>{if(!KEEP.has(k))ui0[k]=AR[k]});
  const sv={s:AR.s,act:arAct,sfx,toast,hap:haptic,paint:arPaint},acts=[],seen=new Set();let rec=null;const cl=v=>{try{return v&&typeof v==='object'?structuredClone(v):v}catch(e){return v}};
  const resetUI=()=>{Object.keys(AR).forEach(k=>{if(!KEEP.has(k)&&!(k in ui0))delete AR[k]});Object.keys(ui0).forEach(k=>AR[k]=cl(ui0[k]));AR.sel=null;AR.pop={}};
  const add=a=>{const k=JSON.stringify(a);if(!seen.has(k)){seen.add(k);acts.push(a)}};
  arAct=a=>{rec=a};sfx=()=>{};toast=()=>{};haptic=()=>{};arPaint=()=>{try{g.view(box,AR.s,who,AR.p)}catch(e){}};
  const fresh=()=>{resetUI();AR.s=s;box=document.createElement('div');host.replaceChildren(box);g.view(box,s,who,AR.p)},list=()=>[...box.querySelectorAll(AR4SEL)].filter(e=>!e.disabled&&!e.closest('[hidden]')),hit=e=>{try{e.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));e.click()}catch(x){}};
  try{AR.s=s;fresh();const n1=Math.min(list().length,90);
    const sig0=box.innerHTML;
    for(let i=0;i<n1;i++){if(performance.now()-T0>BUD)break;fresh();const e=list()[i];if(!e)continue;rec=null;hit(e);if(rec){add(rec);continue}if(box.innerHTML===sig0)continue;
      const L2=list().filter(x=>x.matches('.tg,.mv,.sel,.ok,.on')).slice(0,40);for(let j=0;j<L2.length;j++){if(performance.now()-T0>BUD)break;fresh();const e1=list()[i];if(!e1)break;rec=null;hit(e1);const e2=list().filter(x=>x.matches('.tg,.mv,.sel,.ok,.on'))[j];if(!e2)break;rec=null;hit(e2);if(rec)add(rec)}}}
  catch(e){}finally{Object.keys(AR).forEach(k=>{if(!KEEP.has(k)&&!(k in ui0))delete AR[k]});Object.assign(AR,ui0);AR.s=sv.s;arAct=sv.act;sfx=sv.sfx;toast=sv.toast;haptic=sv.hap;arPaint=sv.paint;host.remove()}return acts}
function ar4Sim(s,a,who){try{const n=AR.g.act(arCl(s),a,who);return n&&JSON.stringify(n)!==JSON.stringify(s)?n:null}catch(e){return null}}
function ar4Val(s,me){if(s.win)return s.win===me?1e4:s.win==='draw'?0:-1e4;const P=s.pts||s.pt;let v=0;if(P&&typeof P==='object'){v+=((+P[me]||0)-(+P[arOth(s,me)]||0))*10}return v+Math.random()*.5}
function ar4Best(s,me,lv,t0){const M=ar4Moves(s,me).map(a=>({a,n:ar4Sim(s,a,me)})).filter(x=>x.n);if(!M.length)return null;
  if(lv===1&&Math.random()<.6)return M[Math.floor(Math.random()*M.length)].a;
  M.forEach(x=>x.v=ar4Val(x.n,me));const win=M.find(x=>x.v>=1e4);if(win)return win.a;
  if(lv>=2){const op=arOth(s,me),budget=lv===3?1000:400;M.sort((a,b)=>b.v-a.v);
    for(const x of M.slice(0,lv===3?6:4)){if(performance.now()-t0>budget)break;if(x.n.win||x.n.turn!==op)continue;const R=ar4Moves(x.n,op,lv===3?200:100).slice(0,lv===3?60:25);let worst=x.v;
      for(const a of R){const n=ar4Sim(x.n,a,op);if(!n)continue;const v=ar4Val(n,me);if(v<worst)worst=v;if(worst<=-1e4)break}x.v=worst}}
  M.sort((a,b)=>b.v-a.v);const top=M.filter(x=>x.v>=M[0].v-.6);const err=[0,.45,.15,.03][lv];
  if(Math.random()<err){const safe=M.filter(x=>x.v>-1e4);return (safe.length?safe:M)[Math.floor(Math.random()*(safe.length||M.length))].a}return top[Math.floor(Math.random()*top.length)].a}
setInterval(()=>{if(!AR4.ai||AR4.aiBusy||!AR.on||!AR.local||!ar4Turn()||AR.s.turn!=='B'||AR4.aiNo===AR.g.k)return;AR4.aiBusy=true;const s0=AR.s;
  setTimeout(()=>{try{if(AR.on&&AR.s===s0&&AR.s.turn==='B'&&!AR.s.win){const a=ar4Best(AR.s,'B',AR4.ai,performance.now());if(a)arApply(a,'B');else{AR4.aiNo=AR.g.k;toast('🤖 Máy chưa biết chơi trò này — bạn chơi tiếp bên kia nhé')}}}catch(e){console.warn('ai4',e)}AR4.aiBusy=false},450+Math.random()*350)},250);
AR4.ai=ls.get('ai440',0)||0;

/* ---------- 5 trò đố bằng biểu tượng cảm xúc (ý tưởng “Đố chữ bằng biểu tượng”) ---------- */
function emo40(k,n,e,raw,desc){const L=sp38(raw);race38({k,n,e,desc,gen(r,lv,p,kk,sd){return qa38(L,it=>`<div class="rc38-e e40">${it[0]}</div>`,kk,sd,r,{wide:1})}})}
emo40('emotn','Đố thành ngữ bằng emoji','🐘',`🐘🐭|Đầu voi đuôi chuột
🎸👂🐃|Đàn gảy tai trâu
🐸⬇️🕳️|Ếch ngồi đáy giếng
🏇🌸|Cưỡi ngựa xem hoa
💧🪨⏳|Nước chảy đá mòn
🥣🦶|Ăn cháo đá bát
😢🐊|Nước mắt cá sấu
🐭🍚|Chuột sa chĩnh gạo
🐟🐠|Cá lớn nuốt cá bé
🥚🧠🦆|Trứng khôn hơn vịt
🎋👴🌱|Tre già măng mọc
💧🧠⛰️|Uống nước nhớ nguồn
🍎🧠🌳|Ăn quả nhớ kẻ trồng cây
🍯💀🪰|Mật ngọt chết ruồi
🐅🌲|Thả hổ về rừng
🦆⚡|Như vịt nghe sấm
🪵🎨|Tốt gỗ hơn tốt nước sơn
⚒️🔩🪡|Có công mài sắt có ngày nên kim
☀️🌫️🌫️|Một nắng hai sương
🌧️⏳💧|Mưa dầm thấm lâu
🖋️⚫💡⚪|Gần mực thì đen, gần đèn thì sáng
🐈🙈🐟|Mèo mù vớ cá rán
🐕🦷👕|Chó cắn áo rách
🚶📅🧺🧠|Đi một ngày đàng học một sàng khôn`,'Nhìn chuỗi biểu tượng, đoán đúng câu thành ngữ, tục ngữ Việt Nam');
emo40('emomon','Đố món ăn bằng emoji','🍜',`🍜🐄|Phở bò
🍜🐔|Phở gà
🥖🥩|Bánh mì thịt
🥖🍳|Bánh mì ốp la
🍚🐔|Cơm gà
🍚🍖🍳|Cơm tấm sườn trứng
🍜🦀|Bún riêu cua
🌯🦐🥬|Gỏi cuốn tôm
☕🥚|Cà phê trứng
☕🥛🧊|Cà phê sữa đá
🦑🔥|Mực nướng
🍲🌶️🦐|Lẩu thái tôm
🌽🧈|Ngô xào bơ
🍚🥭|Xôi xoài
🥟🦐|Há cảo tôm
🍲🐟|Canh cá
🍗🍯|Gà nướng mật ong
🥚🦆|Trứng vịt lộn`,'Đoán tên món ăn quen thuộc qua các biểu tượng nguyên liệu');
emo40('emonghe','Đố nghề nghiệp bằng emoji','🧑‍🔧',`🔥🚒💦|Lính cứu hoả
🩺💊🏥|Bác sĩ
📚🖍️🏫|Giáo viên
✂️💇|Thợ cắt tóc
🌾🐃|Nông dân
🎣🚤🐟|Ngư dân
🔧🚗|Thợ sửa xe
🎨🖌️|Họa sĩ
🎤🎶|Ca sĩ
📸🖼️|Nhiếp ảnh gia
🧱🏗️|Thợ xây
📰✍️|Nhà báo
🍞🥐|Thợ làm bánh
🦷🪥|Nha sĩ
🐶🐱💉|Bác sĩ thú y
⚖️📜|Luật sư
💻⌨️|Lập trình viên
🧵🪡👗|Thợ may
📮✉️🛵|Người đưa thư
🪖🎖️⭐|Bộ đội
✈️🧑‍✈️☁️|Phi công
🚌🎫|Tài xế xe buýt`,'Đoán nghề nghiệp qua các biểu tượng dụng cụ, nơi làm việc');
emo40('emotruyen','Đố truyện cổ tích bằng emoji','🍉',`🍉🏝️|Sự tích dưa hấu
🐢⚔️🌊|Sự tích Hồ Gươm
⛰️🌊⚔️|Sơn Tinh, Thủy Tinh
🟩⚪🎁|Bánh chưng, bánh giầy
⭐🍏🐦💰|Ăn khế trả vàng
🎋💯|Cây tre trăm đốt
🌙👦🌳|Chú Cuội cung trăng
👠🐟👸|Tấm Cám
🐴🔥👦|Thánh Gióng
🐉🧚|Con Rồng cháu Tiên
🏹🦅🐍|Thạch Sanh
🥥👦|Sọ Dừa
🐸⚡☁️|Cóc kiện trời
🐇🐢🏁|Rùa và Thỏ
🦊🐦‍⬛🧀|Con Cáo và con Quạ
🍎👸7️⃣|Nàng Bạch Tuyết và bảy chú lùn
🔴👧🐺|Cô bé quàng khăn đỏ
👠🎃🕛|Cô bé Lọ Lem
3️⃣🐷🐺|Ba chú heo con
🦆😢🦢|Vịt con xấu xí
🪔🧞|Aladdin và cây đèn thần
🤥👃🪵|Cậu bé người gỗ Pinocchio`,'Đoán tên truyện cổ tích, ngụ ngôn qua biểu tượng');
emo40('emobh','Đố bài hát thiếu nhi bằng emoji','🎵',`1️⃣🦆|Một con vịt
🐸👶|Chú ếch con
👨‍👩‍👧❤️|Cả nhà thương nhau
🐣🐣🐣|Đàn gà con
🐘🏞️|Chú voi con ở Bản Đôn
👧❤️👵|Cháu yêu bà
🏫❤️|Em yêu trường em
3️⃣🕯️|Ba ngọn nến lung linh
⭐🏮|Chiếc đèn ông sao
🏮🌕|Rước đèn tháng tám
👶3️⃣|Bé lên ba
🖐️😇|Năm ngón tay ngoan
🐓🐱🐶|Gà trống, mèo con và cún con
✋👩|Bàn tay mẹ
👵🛒🌧️|Bà còng đi chợ trời mưa
🥁🍚|Trống cơm`,'Đoán tên bài hát thiếu nhi quen thuộc qua biểu tượng');
