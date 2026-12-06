/* ================= 4.38: phần D — ĐẬP NHANH (sl38), CHỌN BÍ MẬT (sm38), ĐỐ VUI BỔ SUNG ================= */

/* ---------- D1. ĐẬP NHANH: thẻ lật liên tục, thấy thẻ đúng luật thì đập trước ---------- */
function slc38(d,s,i,p){if(!s._c8||s._c8.sd!==s.sd)Object.defineProperty(s,'_c8',{value:{sd:s.sd,m:[]},enumerable:false,configurable:true,writable:true});const M=s._c8.m;for(let j=M.length;j<=i;j++)M[j]=d.gen(rs38(s.sd+j*977+3),j,M,p||{});return M[i]}
function sl38(d){const k='l38_'+d.k;K38.push(k);
  arReg({k,n:d.n,e:d.e,cat:'speed',rt:1,desc:d.desc+' — Thẻ lật liên tục cho cả hai bạn. Thấy thẻ ĐÚNG LUẬT thì đập thật nhanh: ai đập trước +1, đập nhầm thẻ sai −1. Đủ điểm trước là thắng.',
    dims:[...(d.dims||[]),{k:'n',l:'Thắng khi',o:[[5,'Đủ 5 điểm'],[8,'Đủ 8 điểm'],[12,'Đủ 12 điểm']]}],
    init:(p,r,a,b)=>({pl:[a,b],sd:Math.floor(r()*1e9),i:-1,nx:Date.now()+1500,pts:{[a]:0,[b]:0},cl:-2,pen:{},last:null,win:''}),
    act(s,a,w){if(s.win||!s.pl.includes(w)||a.i!==s.i||s.i<0||s.cl===s.i||s.pen[w]===s.i)return null;const c=slc38(d,s,s.i,AR.p);s=arCl(s);
      if(c.ok){s.pts[w]++;s.cl=s.i;s.last={w,ok:1,i:s.i};s.nx=Math.min(s.nx,Date.now()+650);if(s.pts[w]>=(AR.p.n||8))arWin(s,w)}else{s.pts[w]=Math.max(0,s.pts[w]-1);s.pen[w]=s.i;s.last={w,ok:0,i:s.i}}return s},
    tick(s,dt,inp,now){if(s.win||now<s.nx)return false;s.i++;s.pen={};s.nx=now+Math.max(850,(d.ms||1700)-s.i*12);return true},
    key(kk){if(!AR.s||AR.s.i<0)return false;const w=AR.local?(kk==='a'||kk==='A'?AR.s.pl[0]:kk==='l'||kk==='L'?AR.s.pl[1]:null):(kk===' '?S.me:null);if(!w)return false;arAct({i:AR.s.i,who:w});return true},
    view(el,s,me,p){const c=s.i>=0?slc38(d,s,s.i,p):null,n=p.n||8,[A,B]=s.pl;
      const bar=w=>`<div class="rc32-b ${w===me&&!AR.local?'me':''}"><span>${esc(arNm(w))}</span><i><u style="width:${Math.min(100,100*s.pts[w]/n)}%"></u></i><b>${s.pts[w]}</b></div>`;
      const L=s.last&&s.last.i>=s.i-1?s.last:null,fb=L?`<div class="rc32-f ${L.ok?'ok':'bad'}">${L.ok?'✅':'❌'} ${esc(arNm(L.w))} đập ${L.ok?'đúng +1':'sai −1'}</div>`:'<div class="rc32-f"> </div>';
      const bt=w=>`<button class="btn sl38-b" data-w="${w}" ${s.win||s.i<0?'disabled':''}>✋ ${AR.local?esc(arNm(w))+' ĐẬP':'ĐẬP!'}</button>`;
      el.innerHTML=`<div class="sl38">${bar(A)}${bar(B)}<div class="sl38-rule">📜 ${d.rule}</div><div class="sl38-c ${s.cl===s.i?'got':''}">${c?c.h:'<span class="mu">Chuẩn bị… 3 · 2 · 1</span>'}</div>${fb}
        <div class="sl38-bs">${AR.local?bt(A)+bt(B):bt(me)}</div>${AR.local?'<div class="mu sm">Phím tắt: A (người 1) · L (người 2)</div>':'<div class="mu sm">Phím tắt: Space</div>'}</div>`;
      el.querySelectorAll('[data-w]').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();if(b.disabled)return;b.disabled=true;arAct({i:s.i,who:b.dataset.w})}))}})}
const pick38=(r,t,f,mk)=>{for(let g=0;g<400;g++){const v=mk(r);if(!!f(v)===t)return v}return mk(r)};
const isP38=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
const bigN38=t=>`<div class="sl38-n">${t}</div>`;
sl38({k:'bum7',n:'Bùm 7',e:'7️⃣',desc:'Trò “Bùm” quen thuộc: đập khi số CHIA HẾT cho 7 hoặc CÓ CHỮ SỐ 7',rule:'Đập khi số <b>chia hết cho 7</b> hoặc <b>có chữ số 7</b>',
  gen(r){const f=n=>n%7===0||String(n).includes('7'),n=pick38(r,r()<.36,f,r=>ri32(r,1,99));return {h:bigN38(n),ok:f(n)}}});
sl38({k:'sum10',n:'Tổng bằng 10',e:'🔟',desc:'Mỗi thẻ có hai số — đập khi hai số cộng lại đúng bằng 10',rule:'Đập khi <b>hai số cộng lại = 10</b>',
  gen(r){const t=r()<.36,p=pick38(r,t,v=>v[0]+v[1]===10,r=>[ri32(r,1,9),ri32(r,1,9)]);return {h:bigN38(`${p[0]} <small>và</small> ${p[1]}`),ok:p[0]+p[1]===10}}});
sl38({k:'stroop',n:'Màu khớp chữ',e:'🌈',desc:'Tên màu được tô bằng màu mực ngẫu nhiên — chỉ đập khi màu mực TRÙNG với tên màu',rule:'Đập khi chữ được <b>tô đúng màu nó ghi</b>',
  gen(r){const C=CO38.slice(0,8),t=r()<.36,w=pk32(r,C),c=t?w:pk32(r,C.filter(x=>x!==w));return {h:`<div class="sl38-n" style="color:${c[1]};-webkit-text-stroke:1px #0003">${w[0]}</div>`,ok:t}}});
sl38({k:'mouse',n:'Bắt chuột',e:'🐭',desc:'Mỗi thẻ có 3 con vật — đập khi trong thẻ có CHUỘT 🐭 (cẩn thận các con trông na ná!)',rule:'Đập khi thẻ có <b>con chuột 🐭</b>',
  gen(r){const D=['🐹','🐰','🐱','🐨','🐼','🐻','🐶','🐯','🦊','🐷','🐸','🐵'],t=r()<.36,L=sh32(D,r).slice(0,3);if(t)L[ri32(r,0,2)]='🐭';return {h:`<div class="sl38-e">${L.join(' ')}</div>`,ok:t}}});
const HG38=['🍓','🍌','🍋','🍇'];
sl38({k:'halli',n:'Đủ 5 quả',e:'🍓',desc:'Luật kiểu Halli Galli: mỗi thẻ gồm hai lá trái cây — đập khi có MỘT LOẠI quả cộng lại đúng 5 quả',rule:'Đập khi một loại quả <b>cộng lại đúng 5</b>',
  gen(r){const f=v=>[0,1,2,3].some(q=>(v[0][0]===q?v[0][1]:0)+(v[1][0]===q?v[1][1]:0)===5),v=pick38(r,r()<.36,f,r=>[[ri32(r,0,3),ri32(r,1,5)],[ri32(r,0,3),ri32(r,1,5)]]);
    return {h:`<div class="sl38-two">${v.map(([q,n])=>`<div>${HG38[q].repeat(n)}</div>`).join('')}</div>`,ok:f(v)}}});
const TW38E=['🍎','⭐','🐟','🌸','🎈','⚽','🍩','🐢'];
sl38({k:'twin',n:'Trùng lá trước',e:'🃏',desc:'Ghi nhớ các thẻ vừa lật: đập khi thẻ mới GIỐNG thẻ ngay trước nó, hoặc giống thẻ cách một thẻ (kiểu “kẹp bánh mì”)',rule:'Đập khi <b>giống thẻ trước</b> hoặc <b>giống thẻ cách 1 thẻ</b>',ms:1900,
  gen(r,i,M){const p1=i>0?M[i-1].e:null,p2=i>1?M[i-2].e:null,t=i>0&&r()<.33,e=t?(p2&&r()<.4?p2:p1):pk32(r,TW38E.filter(x=>x!==p1&&x!==p2));return {e,h:`<div class="sl38-e big">${e}</div>`,ok:e===p1||e===p2}}});
sl38({k:'vowel',n:'Săn nguyên âm',e:'🅰️',desc:'Chữ cái tiếng Anh lật liên tục — đập khi là NGUYÊN ÂM A, E, I, O, U (chữ hoa hay chữ thường đều tính)',rule:'Đập khi là nguyên âm <b>A E I O U</b>',
  gen(r){const V='AEIOU',C='BCDFGHJKLMNPQRSTVWXYZ',t=r()<.36,c=t?pk32(r,[...V]):pk32(r,[...C]);return {h:bigN38(r()<.5?c:c.toLowerCase()),ok:t}}});
const AW38=['mèo','chó','gà','vịt','trâu','bò','ngựa','hổ','voi','khỉ','cá','chim','rùa','thỏ','dê','ếch','ong','kiến','rắn','cua','sóc','hươu','gấu','công'],NW38=['bàn','ghế','sách','bút','hoa','cây','nhà','xe','mây','gió','núi','sông','áo','nón','cơm','bánh','đèn','cửa','trăng','lá','cỏ','đá','bát','thìa'];
sl38({k:'animal',n:'Từ chỉ con vật',e:'🐾',desc:'Các từ tiếng Việt lật liên tục — đập khi từ đó là TÊN MỘT CON VẬT',rule:'Đập khi là <b>tên con vật</b>',gen(r){const t=r()<.36;return {h:bigN38(pk32(r,t?AW38:NW38)),ok:t}}});
sl38({k:'eq',n:'Phép tính đúng',e:'🧮',desc:'Các phép tính lật liên tục — đập khi phép tính ĐÚNG',rule:'Đập khi phép tính <b>ĐÚNG</b>',ms:2000,gen(r){const t=r()<.38;return {h:bigN38(eq38(r,2,t)),ok:t}}});
sl38({k:'prime',n:'Săn số nguyên tố',e:'🔱',desc:'Đập khi số hiện ra là SỐ NGUYÊN TỐ (chỉ chia hết cho 1 và chính nó)',rule:'Đập khi là <b>số nguyên tố</b>',ms:1900,gen(r){const n=pick38(r,r()<.36,isP38,r=>ri32(r,2,99));return {h:bigN38(n),ok:isP38(n)}}});
sl38({k:'jack',n:'Đập lá J',e:'🤴',desc:'Lá bài lật liên tục — đập khi là lá J (bồi). Cẩn thận lá Q, K trông rất giống!',rule:'Đập khi là <b>lá J</b>',
  gen(r){const t=r()<.34,ri=t?10:r()<.5?pk32(r,[11,12]):ri32(r,0,9),si=ri32(r,0,3);return {h:`<div class="sl38-card" style="color:${SU38[si][1]}">${RK38[ri]}<small>${SU38[si][0]}</small></div>`,ok:t}}});
const SH38C=[['●','tròn'],['■','vuông'],['▲','tam giác'],['★','sao']],SC38=[['#e63946','đỏ'],['#1d4ed8','xanh'],['#2a9d4f','lục'],['#f4c20d','vàng']];
sl38({k:'redc',n:'Hình tròn đỏ',e:'🔴',desc:'Hình và màu lật liên tục — chỉ đập khi thấy HÌNH TRÒN MÀU ĐỎ (không đập vuông đỏ hay tròn xanh!)',rule:'Đập khi là <b style="color:#e63946">● hình tròn ĐỎ</b>',
  gen(r){const t=r()<.34;let s,c;if(t){s=0;c=0}else{do{s=ri32(r,0,3);c=r()<.5?(s?0:ri32(r,1,3)):ri32(r,0,3)}while(s===0&&c===0)}return {h:`<div class="sl38-e big" style="color:${SC38[c][0]}">${SH38C[s][0]}</div>`,ok:t}}});

/* ---------- D2. CHỌN BÍ MẬT: hai bạn cùng chọn kín, rồi lật cùng lúc ---------- */
function sm38(d){const k='m38_'+d.k;K38.push(k);
  arReg({k,n:d.n,e:d.e,cat:'mind',sim:1,desc:d.desc+' — Mỗi lượt hai bạn chọn KÍN cùng lúc (chung máy thì lần lượt, không nhìn trộm!), rồi lật bài cùng lúc.',dims:d.dims||[],
    init:(p,r,a,b)=>{const s={pl:[a,b],r:0,ch:{},hist:[],pts:{[a]:0,[b]:0},x:{},win:'',turn:AR.local?a:undefined,sd:Math.floor(r()*1e9)};if(d.init)d.init(s,p,r);return s},
    mask(s,to){const o=arOth(s,to);if(s.ch[o]==null)return s;return {...s,ch:{...s.ch,[o]:'?'}}},
    act(s,a,w){if(s.win||!s.pl.includes(w)||s.ch[w]!=null||a.r!==s.r)return null;if(s.turn&&s.turn!==w)return null;if(!d.ok(s,w,a.c))return null;s=arCl(s);s.ch[w]=a.c;const o=arOth(s,w);
      if(s.ch[o]==null){if(s.turn)s.turn=o;return s}const [A,B]=s.pl,ca=s.ch[A],cb=s.ch[B],t=d.res(s,ca,cb);s.hist.push({[A]:ca,[B]:cb,t});s.ch={};s.r++;if(s.turn)s.turn=s.pl[s.r%2];
      const e=d.end(s);if(e)arWin(s,e);return s},
    msg(s,me){if(s.win)return '';if(s.turn)return `🙈 ${arNm(s.turn)} chọn kín — người kia quay mặt đi nhé!`;return s.ch[me]!=null?`⏳ Chờ ${arNm(arOth(s,me))} chọn…`:'🤫 Chọn bí mật của bạn'},
    view(el,s,me,p){smV38(d,el,s,me,p)}})}
function smV38(d,el,s,me,p){const [A,B]=s.pl,who=AR.local?(s.turn||A):me,H=s.hist[s.hist.length-1],sc=w=>`<span class="${w===me&&!AR.local?'me':''}">${esc(arNm(w))} <b>${d.pf?d.pf(s,w):s.pts[w]}</b></span>`;
  const lab=(c,w)=>d.lab?d.lab(c,s,w):esc(String(c));
  let h=`<div class="sm38"><div class="sm38-s">${sc(A)}<i>${d.goal?d.goal(s,p):''}</i>${sc(B)}</div>${d.st?`<div class="sm38-st">${d.st(s,who)}</div>`:''}
    ${H?`<div class="sm38-last"><small>Lượt ${s.hist.length}</small><div><b>${esc(arNm(A))}:</b> ${lab(H[A],A)}</div><div><b>${esc(arNm(B))}:</b> ${lab(H[B],B)}</div><div class="sm38-t">${H.t}</div></div>`:''}`;
  if(s.win){el.innerHTML=h+`<div class="sm38-hist">${s.hist.slice(0,-1).reverse().slice(0,6).map((x,i)=>`<div>${esc(arNm(A))}: ${lab(x[A],A)} · ${esc(arNm(B))}: ${lab(x[B],B)} → ${x.t}</div>`).join('')}</div></div>`;return}
  if(s.ch[who]!=null){el.innerHTML=h+`<div class="sm38-wait">✅ Đã chọn${AR.local?'':': <b>'+lab(s.ch[who],who)+'</b>'}<br>⏳ Chờ ${esc(arNm(arOth(s,who)))}…</div></div>`;return}
  el.innerHTML=h+`<div class="sm38-ui"><div class="sm38-who">${AR.local?'🙈 '+esc(arNm(who))+' chọn':'🤫 Bạn chọn'} — lượt ${s.r+1}</div><div class="sm38-box"></div></div></div>`;
  const send=c=>arAct({r:s.r,c,who}),box=el.querySelector('.sm38-box');
  if(d.ui){d.ui(box,s,who,send,p);return}
  box.innerHTML=`<div class="g-chips sm38-o">${d.opts(s,who,p).map(([v,l,dis])=>`<button class="chip big" data-v='${JSON.stringify(v)}' ${dis?'disabled':''}>${l}</button>`).join('')}</div>`;
  box.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{box.querySelectorAll('[data-v]').forEach(x=>x.disabled=true);send(JSON.parse(b.dataset.v))})}
const first38=n=>s=>s.pts[s.pl[0]]>=n?s.pl[0]:s.pts[s.pl[1]]>=n?s.pl[1]:'';
const most38=n=>s=>s.r<n?'':s.pts[s.pl[0]]===s.pts[s.pl[1]]?'draw':s.pts[s.pl[0]]>s.pts[s.pl[1]]?s.pl[0]:s.pl[1];
/* chọn nhiều phần rồi xác nhận */
function multi38(box,parts,send){const v={};box.innerHTML=parts.map((pt,i)=>`<div class="lbl">${pt.l}</div><div class="g-chips" data-p="${i}">${pt.o.map(o=>`<button class="chip" data-k="${pt.k}" data-v="${o}">${o}</button>`).join('')}</div>`).join('')+'<button class="btn" id="sm38ok" disabled>✅ Chốt</button>';
  box.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{v[b.dataset.k]=+b.dataset.v;b.parentElement.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===b));box.querySelector('#sm38ok').disabled=parts.some(p=>v[p.k]==null)});
  box.querySelector('#sm38ok').onclick=e=>{e.target.disabled=true;send(v)}}
sm38({k:'morra',n:'Đoán tổng ngón tay',e:'✋',desc:'Trò Morra cổ: mỗi người giơ 1–5 ngón và ĐOÁN TỔNG số ngón của cả hai. Chỉ một người đoán đúng thì người đó ghi 1 điểm. Đủ 3 điểm thắng',
  ok:(s,w,c)=>c&&c.f>=1&&c.f<=5&&c.g>=2&&c.g<=10,lab:c=>c==='?'?'đã chọn':`giơ ${c.f} ngón, đoán tổng ${c.g}`,goal:()=>'đủ 3 điểm',
  ui(box,s,w,send){multi38(box,[{k:'f',l:'✋ Bạn giơ mấy ngón?',o:[1,2,3,4,5]},{k:'g',l:'🔮 Đoán TỔNG ngón của cả hai',o:[2,3,4,5,6,7,8,9,10]}],send)},
  res(s,a,b){const t=a.f+b.f,ha=a.g===t,hb=b.g===t,[A,B]=s.pl;if(ha&&!hb){s.pts[A]++;return `Tổng ${t} — <b>${esc(arNm(A))}</b> đoán trúng +1`}if(hb&&!ha){s.pts[B]++;return `Tổng ${t} — <b>${esc(arNm(B))}</b> đoán trúng +1`}return `Tổng ${t} — ${ha?'cả hai cùng trúng':'không ai trúng'}, không tính điểm`},end:first38(3)});
const GN38={nap:'🔄 Nạp đạn',ban:'🔫 Bắn',khien:'🛡️ Đỡ khiên'};
sm38({k:'gun',n:'Súng – Nạp – Khiên',e:'🔫',desc:'Mỗi lượt chọn: Nạp đạn (+1 viên, tối đa 3), Bắn (tốn 1 viên) hoặc Đỡ khiên (không quá 2 lần liên tiếp). Bắn trúng lúc đối thủ đang nạp đạn là thắng trận đấu súng (+1). Hai bên cùng bắn thì đạn va nhau. Đủ 3 trận thắng',
  init(s){s.x={am:{[s.pl[0]]:0,[s.pl[1]]:0},sh:{[s.pl[0]]:0,[s.pl[1]]:0}}},goal:()=>'đủ 3 trận',
  st:(s,w)=>s.pl.map(p=>`${esc(arNm(p))}: ${'🟡'.repeat(s.x.am[p])||'—'}`).join(' · '),
  opts:(s,w)=>[['nap',GN38.nap,s.x.am[w]>=3],['ban',GN38.ban,s.x.am[w]<1],['khien',GN38.khien,s.x.sh[w]>=2]],ok:(s,w,c)=>c==='nap'&&s.x.am[w]<3||c==='ban'&&s.x.am[w]>0||c==='khien'&&s.x.sh[w]<2,lab:c=>GN38[c]||'đã chọn',
  res(s,a,b){const [A,B]=s.pl,x=s.x,C={[A]:a,[B]:b};s.pl.forEach(p=>{x.sh[p]=C[p]==='khien'?x.sh[p]+1:0;if(C[p]==='ban')x.am[p]--});
    const hit=(p,o)=>C[p]==='ban'&&C[o]==='nap';let t;if(hit(A,B)){s.pts[A]++;t=`💥 <b>${esc(arNm(A))}</b> bắn trúng! Thắng trận đấu súng`}else if(hit(B,A)){s.pts[B]++;t=`💥 <b>${esc(arNm(B))}</b> bắn trúng! Thắng trận đấu súng`}
    else{s.pl.forEach(p=>{if(C[p]==='nap')x.am[p]=Math.min(3,x.am[p]+1)});return a==='ban'&&b==='ban'?'⚡ Hai viên đạn va nhau!':(a==='ban'||b==='ban')?'🛡️ Khiên đỡ được đạn!':'Chưa ai trúng đạn…'}
    x.am={[A]:0,[B]:0};x.sh={[A]:0,[B]:0};return t},end:first38(3)});
sm38({k:'chicken',n:'Ai nhát gan?',e:'🐔',desc:'Hai xe lao vào nhau: chọn Lao thẳng hoặc Rẽ né. Một người lao, một người né: người lao +3. Cả hai né: mỗi người +1. Cả hai lao: đâm nhau, mỗi người −2. Chơi 7 lượt, ai nhiều điểm hơn thắng',
  opts:()=>[['thang','🚗💨 Lao thẳng'],['re','↪️ Rẽ né']],ok:(s,w,c)=>c==='thang'||c==='re',lab:c=>c==='thang'?'🚗💨 lao thẳng':c==='re'?'↪️ rẽ né':'đã chọn',goal:s=>`lượt ${Math.min(s.r+1,7)}/7`,
  res(s,a,b){const [A,B]=s.pl;if(a==='thang'&&b==='thang'){s.pts[A]-=2;s.pts[B]-=2;return '💥 Đâm nhau! Mỗi người −2'}if(a==='re'&&b==='re'){s.pts[A]++;s.pts[B]++;return '🤝 Cả hai cùng né, mỗi người +1'}const w=a==='thang'?A:B;s.pts[w]+=3;return `😎 <b>${esc(arNm(w))}</b> gan dạ +3, người kia “nhát gan”`},end:most38(7)});
sm38({k:'trust',n:'Tin hay phản?',e:'🤝',desc:'Thế lưỡng nan: chọn Hợp tác hoặc Phản bội. Cùng hợp tác: mỗi người +3. Một người phản bội: kẻ phản +5, người tin 0. Cùng phản bội: mỗi người +1. Chơi 8 lượt, ai nhiều điểm hơn thắng — nhưng phản bội nhiều quá thì đối phương cũng sẽ phản đấy!',
  opts:()=>[['c','🤝 Hợp tác'],['d','🗡️ Phản bội']],ok:(s,w,c)=>c==='c'||c==='d',lab:c=>c==='c'?'🤝 hợp tác':c==='d'?'🗡️ phản bội':'đã chọn',goal:s=>`lượt ${Math.min(s.r+1,8)}/8`,
  res(s,a,b){const [A,B]=s.pl;if(a==='c'&&b==='c'){s.pts[A]+=3;s.pts[B]+=3;return '🤝 Cùng hợp tác, mỗi người +3'}if(a==='d'&&b==='d'){s.pts[A]++;s.pts[B]++;return '🗡️ Cùng phản bội, mỗi người +1'}const w=a==='d'?A:B;s.pts[w]+=5;return `🗡️ <b>${esc(arNm(w))}</b> phản bội +5, người kia trắng tay`},end:most38(8)});
sm38({k:'blotto',n:'Chia quân 3 mặt trận',e:'⚔️',desc:'Mỗi lượt chia đúng 9 người lính vào 3 mặt trận. Mặt trận nào bên nhiều lính hơn thì thắng mặt trận đó. Thắng nhiều mặt trận hơn được +1. Đủ 3 điểm thắng',
  ok:(s,w,c)=>Array.isArray(c)&&c.length===3&&c.every(v=>Number.isInteger(v)&&v>=0)&&c[0]+c[1]+c[2]===9,lab:c=>c==='?'?'đã chọn':`⚔️ ${c.join(' – ')}`,goal:()=>'đủ 3 điểm',
  ui(box,s,w,send){const v=[3,3,3],dr=()=>{box.innerHTML=`<div class="sm38-bl">${v.map((n,i)=>`<div><small>Mặt trận ${i+1}</small><b>${n}</b><div><button class="chip" data-i="${i}" data-d="-1">−</button><button class="chip" data-i="${i}" data-d="1">+</button></div></div>`).join('')}</div><div class="mu sm">Đã chia ${v[0]+v[1]+v[2]}/9 lính</div><button class="btn" id="sm38ok" ${v[0]+v[1]+v[2]===9?'':'disabled'}>✅ Chốt</button>`;
    box.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,dd=+b.dataset.d,t=v[0]+v[1]+v[2];if(dd>0&&t>=9||dd<0&&v[i]<=0)return;v[i]+=dd;dr()});box.querySelector('#sm38ok').onclick=e=>{e.target.disabled=true;send(v.slice())}};dr()},
  res(s,a,b){const [A,B]=s.pl;let wa=0,wb=0;for(let i=0;i<3;i++){if(a[i]>b[i])wa++;else if(b[i]>a[i])wb++}if(wa>wb){s.pts[A]++;return `<b>${esc(arNm(A))}</b> thắng ${wa} mặt trận +1`}if(wb>wa){s.pts[B]++;return `<b>${esc(arNm(B))}</b> thắng ${wb} mặt trận +1`}return 'Bất phân thắng bại'},end:first38(3)});
sm38({k:'undercut',n:'Hớt tay trên',e:'🪤',desc:'Chọn một số 1–5. Thường thì mỗi người được cộng đúng số mình chọn — NHƯNG nếu số của bạn lớn hơn đối thủ đúng 1 đơn vị, đối thủ “hớt tay trên” và lấy TỔNG cả hai số, bạn được 0. Chọn trùng nhau: không ai được gì. Đủ 21 điểm thắng',
  opts:()=>[1,2,3,4,5].map(v=>[v,String(v)]),ok:(s,w,c)=>[1,2,3,4,5].includes(c),goal:()=>'đủ 21 điểm',
  res(s,a,b){const [A,B]=s.pl;if(a===b)return 'Trùng nhau, không ai được điểm';if(a-b===1){s.pts[B]+=a+b;return `🪤 <b>${esc(arNm(B))}</b> hớt tay trên! +${a+b}`}if(b-a===1){s.pts[A]+=a+b;return `🪤 <b>${esc(arNm(A))}</b> hớt tay trên! +${a+b}`}s.pts[A]+=a;s.pts[B]+=b;return `Mỗi người được số mình chọn (+${a} / +${b})`},
  end:s=>{const [A,B]=s.pl,a=s.pts[A],b=s.pts[B];if(a<21&&b<21)return '';return a===b?'draw':a>b?A:B}});
sm38({k:'bid',n:'Đấu giá kín',e:'💰',desc:'Mỗi người có 30 xu cho cả trận. Mỗi lượt có một món đồ giá trị 1–10 điểm; hai bạn trả giá kín, ai trả cao hơn được món đồ (và mất số xu đã trả). Trả bằng nhau thì món đồ bị huỷ. Sau 7 món, ai nhiều điểm hơn thắng (bằng điểm thì ai còn nhiều xu hơn thắng)',
  init(s,p,r){s.x={bud:{[s.pl[0]]:30,[s.pl[1]]:30},it:Array.from({length:7},()=>ri32(r,1,10))}},goal:s=>s.r<7?`món ${s.r+1}/7 · giá trị <b>${s.x.it[s.r]}</b> điểm`:'',
  st:(s,w)=>`💰 ${s.pl.map(p=>`${esc(arNm(p))}: ${s.x.bud[p]} xu`).join(' · ')}${s.r<7?` · 🎁 Món này đáng <b>${s.x.it[s.r]} điểm</b>`:''}`,
  ui(box,s,w,send){const m=s.x.bud[w];box.innerHTML=`<div class="sk38-num" id="bd38">0</div><input type="range" class="sk38-rng" min="0" max="${m}" value="0"><div class="mu sm">Còn ${m} xu</div><button class="btn" id="sm38ok">✅ Trả giá</button>`;const sl=box.querySelector('input');sl.oninput=()=>box.querySelector('#bd38').textContent=sl.value;box.querySelector('#sm38ok').onclick=e=>{e.target.disabled=true;send(+sl.value)}},
  ok:(s,w,c)=>Number.isInteger(c)&&c>=0&&c<=s.x.bud[w],lab:c=>c==='?'?'đã trả giá':`trả ${c} xu`,
  res(s,a,b){const [A,B]=s.pl,v=s.x.it[s.r];if(a===b)return `Trả giá bằng nhau — món ${v} điểm bị huỷ`;const w=a>b?A:B;s.pts[w]+=v;s.x.bud[w]-=Math.max(a,b);return `<b>${esc(arNm(w))}</b> mua được món ${v} điểm với giá ${Math.max(a,b)} xu`},
  end:s=>{if(s.r<7)return '';const [A,B]=s.pl;if(s.pts[A]!==s.pts[B])return s.pts[A]>s.pts[B]?A:B;return s.x.bud[A]===s.x.bud[B]?'draw':s.x.bud[A]>s.x.bud[B]?A:B}});
sm38({k:'tug',n:'Kéo co tâm lý',e:'🪢',desc:'Mỗi người có 50 sức. Mỗi lượt bỏ ra một ít sức kín (ít nhất 1). Ai bỏ nhiều hơn kéo dây về phía mình 1 bước. Kéo được 3 bước là thắng. Hết sức thì chỉ đứng nhìn!',
  init(s){s.x={st:{[s.pl[0]]:50,[s.pl[1]]:50},pos:0}},goal:s=>`${'🟥'.repeat(Math.max(0,3+s.x.pos))}🪢${'🟦'.repeat(Math.max(0,3-s.x.pos))}`,
  st:s=>`💪 ${s.pl.map(p=>`${esc(arNm(p))}: ${s.x.st[p]} sức`).join(' · ')}`,
  ui(box,s,w,send){const m=s.x.st[w];if(!m){box.innerHTML='<div class="mu">Bạn đã hết sức 😵</div><button class="btn" id="sm38ok">Tiếp tục</button>';box.querySelector('#sm38ok').onclick=()=>send(0);return}
    box.innerHTML=`<div class="sk38-num" id="bd38">1</div><input type="range" class="sk38-rng" min="1" max="${m}" value="1"><button class="btn" id="sm38ok">💪 Kéo!</button>`;const sl=box.querySelector('input');sl.oninput=()=>box.querySelector('#bd38').textContent=sl.value;box.querySelector('#sm38ok').onclick=e=>{e.target.disabled=true;send(+sl.value)}},
  ok:(s,w,c)=>Number.isInteger(c)&&c<=s.x.st[w]&&(s.x.st[w]>0?c>=1:c===0),lab:c=>c==='?'?'đã chọn':`dùng ${c} sức`,
  res(s,a,b){const [A,B]=s.pl;s.x.st[A]-=a;s.x.st[B]-=b;if(a===b)return 'Ngang sức, dây đứng yên';const w=a>b?A:B;s.x.pos+=w===A?-1:1;return `<b>${esc(arNm(w))}</b> kéo dây về phía mình!`},
  pf:(s,w)=>w===s.pl[0]?Math.max(0,-s.x.pos):Math.max(0,s.x.pos),
  end:s=>{const [A,B]=s.pl;if(s.x.pos<=-3)return A;if(s.x.pos>=3)return B;if(!s.x.st[A]&&!s.x.st[B])return s.x.pos<0?A:s.x.pos>0?B:'draw';return ''}});
sm38({k:'hide',n:'Trốn tìm 3 cửa',e:'🚪',desc:'Một người TRỐN sau 1 trong 3 cánh cửa, người kia TÌM. Tìm đúng cửa: người tìm +1, tìm sai: người trốn +1. Đổi vai mỗi lượt. Đủ 5 điểm thắng',
  role:(s,w)=>(s.r%2===0)===(w===s.pl[0])?'trốn':'tìm',st:(s,w)=>`Lượt này: <b>${esc(arNm(w))}</b> là người ${(s.r%2===0)===(w===s.pl[0])?'🙈 TRỐN':'🔦 TÌM'}`,
  opts:()=>[1,2,3].map(v=>[v,`🚪 Cửa ${v}`]),ok:(s,w,c)=>[1,2,3].includes(c),lab:c=>c==='?'?'đã chọn':`cửa ${c}`,goal:()=>'đủ 5 điểm',
  res(s,a,b){const [A,B]=s.pl,hid=s.r%2===0?A:B,sk=arOth(s,hid),C={[A]:a,[B]:b};if(C[hid]===C[sk]){s.pts[sk]++;return `🔦 <b>${esc(arNm(sk))}</b> tìm thấy ở cửa ${C[hid]}! +1`}s.pts[hid]++;return `🙈 <b>${esc(arNm(hid))}</b> trốn thành công ở cửa ${C[hid]} +1`},end:first38(5)});

/* ---------- D3. ĐỐ VUI BỔ SUNG (dữ liệu chọn lọc, có phương án nhiễu riêng) ---------- */
const SS38=sp38(`Nhanh như ___|cắt|rùa;sên;ốc
Chậm như ___|rùa|cắt;sóc;gió
Hiền như ___|bụt|cọp;quỷ;sấm
Khỏe như ___|voi|sên;muỗi;bún
Dữ như ___|cọp|bụt;đất;cừu
Nhát như ___|cáy|cọp;voi;hổ
Đẹp như ___|tiên|ma;quỷ;than
Trắng như ___|tuyết|than;mực;gấc
Đen như ___|than|tuyết;bông;sữa
Đỏ như ___|gấc|tuyết;tàu lá;nghệ
Vàng như ___|nghệ|gấc;than;tàu lá
Xanh như ___|tàu lá|gấc;nghệ;than
Ngọt như ___|mía lùi|giấm;bồ hòn;muối
Chua như ___|giấm|mía lùi;mật;đường
Đắng như ___|bồ hòn|mía lùi;mật ong;đường phèn
Lạnh như ___|băng|lửa;than hồng;nắng
Nhẹ như ___|lông hồng|chì;đá;núi
Nặng như ___|chì|lông hồng;bông;giấy
Im như ___|thóc|chợ vỡ;sấm;ve
Thẳng như ___|ruột ngựa|ruột gà;tơ vò;bánh xe
Rối như ___|tơ vò|ruột ngựa;thước kẻ;cột cờ
Cao như ___|sếu|nấm;bí;ốc
Gầy như ___|que củi|voi;cột đình;bánh bao
Vững như ___|bàn thạch|lá rụng;bèo;bong bóng
Chắc như ___|đinh đóng cột|bèo dạt;bong bóng;sương mai
Rõ như ___|ban ngày|ban đêm;sương mù;mây mờ
Mềm như ___|bún|đá;sắt;thép
Cứng như ___|đá|bún;bông;nước
Ướt như ___|chuột lột|lá khô;ngói;bánh tráng
Run như ___|cầy sấy|bàn thạch;núi;cột đình
Mừng như ___|bắt được vàng|mất của;mất sổ gạo;mất ví
Đông như ___|kiến|chùa Bà Đanh;đảo hoang;sa mạc
Vắng như ___|chùa Bà Đanh|kiến;hội;chợ Tết
Cười như ___|nắc nẻ|mếu;khóc;mưa
Khóc như ___|mưa|nắc nẻ;nắng;hoa
Như ___ gặp nước|cá|mèo;gà;chuột
Lừ đừ như ___|ông từ vào đền|tên bắn;chớp giật;sóc chuyền`);
race38({k:'simile',n:'Thành ngữ so sánh',e:'🪞',desc:'Điền vế so sánh trong thành ngữ quen thuộc: “Nhanh như cắt”, “Hiền như bụt”…',gen(r,lv,p,k,sd){return qa38(SS38,it=>tx38(it[0].replace('___','<b class="rc32-hl">___</b>')),k,sd,r)}});
const RD38=sp38(`Con gì đầu dê mình ốc?|Con dốc|Con dê;Con ốc;Con sên
Con gì càng to càng nhỏ?|Con cua|Con voi;Con kiến;Con chuột
Cái gì càng lau càng ướt?|Cái khăn lau|Cái gương;Cái bàn;Cái cốc
Tháng nào có 28 ngày?|Tháng nào cũng có|Tháng 2;Tháng 12;Không tháng nào
Cái gì có răng mà không biết cắn?|Cái lược|Con chó;Cái miệng;Con cá mập
Cái gì có chân mà không biết đi?|Cái bàn|Con mèo;Con rết;Con gà
Đi cũng nằm, đứng cũng nằm, nằm cũng nằm — là cái gì?|Bàn chân|Cái giường;Con rắn;Cái gối
Bỏ ngoài nướng trong, ăn ngoài bỏ trong — là gì?|Bắp ngô|Củ khoai;Quả trứng;Bánh mì
Con chó quay đầu về hướng Bắc thì đuôi chỉ hướng nào?|Xuống đất|Hướng Nam;Hướng Đông;Hướng Tây
Con gì đập thì sống, không đập thì chết?|Con tim|Con muỗi;Con ruồi;Con gián
Cái gì tay trái cầm được mà tay phải không cầm được?|Tay phải|Cái bút;Cái cốc;Tay trái
Cái gì của bạn nhưng người khác dùng nhiều hơn bạn?|Tên của bạn|Cái bút;Đôi dép;Cái điện thoại
Cái gì luôn đến nhưng chẳng bao giờ tới?|Ngày mai|Hôm qua;Hôm nay;Bây giờ
Con đường nào dài nhất?|Đường đời|Đường quốc lộ;Đường cao tốc;Đường xích đạo
Cái gì đưa cho người khác rồi mà mình vẫn giữ được?|Lời hứa|Món quà;Cái bánh;Tiền
Mồm bò không phải mồm bò mà lại là mồm bò — là con gì?|Con ốc sên|Con bò;Con trâu;Con dê
Đàn chim đậu trên cành, thợ săn bắn một phát. Hỏi trên cành còn mấy con?|Không còn con nào|Còn 1 con;Còn 9 con;Còn nguyên đàn
Cái gì đen khi mua, đỏ khi dùng, xám khi vứt đi?|Than|Mực;Ớt;Cà chua
Cái gì mang được cả khúc gỗ lớn nhưng không mang nổi hòn sỏi?|Dòng sông|Con voi;Con kiến;Con ngựa
Cái gì càng nhiều thì càng không nhìn thấy gì?|Bóng tối|Ánh sáng;Đồ vật;Bạn bè
Cái gì không có chân mà vẫn chạy?|Đồng hồ|Con rắn;Con cá;Cái ghế
Hai anh em sinh cùng ngày, cùng giờ, cùng mẹ nhưng không phải sinh đôi?|Sinh ba|Anh em họ;Bạn thân;Không thể có
Cái gì có cổ mà không có đầu?|Cái áo|Con hươu;Cái mũ;Con rùa
Nắng ba năm ta chưa bỏ bạn, mưa một ngày sao bạn lại bỏ ta — là gì?|Cái bóng|Cái ô;Cái nón;Đôi dép
Cái gì đi thì đứng, đứng lại thì đổ?|Xe đạp|Con quay;Cái ghế;Cái tủ
Con gì ăn càng nhiều càng nặng, đầy bụng thì bị đập vỡ?|Con heo đất|Con lợn;Con mèo;Con ếch`);
race38({k:'riddle',n:'Câu đố mẹo',e:'🤔',desc:'Câu đố mẹo dân gian vui nhộn — nghĩ khác đi một chút mới ra đáp án!',gen(r,lv,p,k,sd){return qa38(RD38,it=>tx38(esc(it[0])),k,sd,r)}});
const AH38=sp38(`Ai đánh tan quân Nam Hán trên sông Bạch Đằng năm 938?|Ngô Quyền
Ai chỉ huy chiến thắng Bạch Đằng năm 1288 đánh tan quân Nguyên – Mông?|Trần Hưng Đạo
Ai lãnh đạo cuộc khởi nghĩa Lam Sơn (1418–1427)?|Lê Lợi
Ai đại phá quân Thanh mùa xuân Kỷ Dậu 1789?|Quang Trung
Ai dẹp loạn 12 sứ quân, lập nên nhà Đinh?|Đinh Bộ Lĩnh
Ai ban Chiếu dời đô từ Hoa Lư ra thành Đại La (Thăng Long)?|Lý Công Uẩn
Ai chỉ huy trận chiến trên phòng tuyến sông Như Nguyệt năm 1077?|Lý Thường Kiệt
Ai là tác giả “Bình Ngô đại cáo”?|Nguyễn Trãi
Hai chị em nào khởi nghĩa chống quân Hán năm 40?|Hai Bà Trưng
Nữ anh hùng nói: “Tôi muốn cưỡi cơn gió mạnh, đạp luồng sóng dữ…”?|Bà Triệu
Ai lập ra nước Vạn Xuân năm 544?|Lý Bí
Ai chỉ huy đánh thắng quân Tống năm 981?|Lê Hoàn
Thiếu niên anh hùng nào “bóp nát quả cam” thời Trần?|Trần Quốc Toản
Ai đọc bản Tuyên ngôn Độc lập ngày 2/9/1945?|Chủ tịch Hồ Chí Minh
Ai là Chỉ huy trưởng Chiến dịch Điện Biên Phủ năm 1954?|Đại tướng Võ Nguyên Giáp
Anh hùng nào lấy thân mình lấp lỗ châu mai ở Điện Biên Phủ?|Phan Đình Giót
Anh hùng nào lấy thân mình chèn pháo trong Chiến dịch Điện Biên Phủ?|Tô Vĩnh Diện
Anh hùng nào lấy thân mình làm giá súng?|Bế Văn Đàn
Ai là đội viên đầu tiên của Đội Thiếu niên Tiền phong Hồ Chí Minh?|Kim Đồng
Ai nói: “Con đường của thanh niên chỉ có thể là con đường cách mạng”?|Lý Tự Trọng
Nữ anh hùng nào hy sinh ở Côn Đảo khi chưa tròn 20 tuổi?|Võ Thị Sáu
Anh hùng nào đặt mìn ở cầu Công Lý năm 1964?|Nguyễn Văn Trỗi
Danh tướng nhà Trần nào nổi tiếng lặn sông đục thuyền giặc?|Yết Kiêu
Vị vua nào sáng lập Thiền phái Trúc Lâm Yên Tử?|Trần Nhân Tông`);
race38({k:'hero',n:'Anh hùng dân tộc',e:'🎖️',desc:'Ai là người làm nên những chiến công, câu nói nổi tiếng trong lịch sử Việt Nam?',gen(r,lv,p,k,sd){return qa38(AH38,it=>tx38(esc(it[0])),k,sd,r,{wide:1})}});
const NM38Y=sp38(`Chiến thắng Bạch Đằng của Ngô Quyền|938
Lý Công Uẩn dời đô ra Thăng Long|1010
Chiến thắng Bạch Đằng của Trần Hưng Đạo|1288
Quang Trung đại phá quân Thanh|1789
Đinh Bộ Lĩnh lên ngôi, lập nhà Đinh|968
Lý Bí lập nước Vạn Xuân|544
Lê Lợi lên ngôi, lập nhà Hậu Lê|1428
Khởi nghĩa Hai Bà Trưng|40
Bác Hồ ra đi tìm đường cứu nước|1911
Thành lập Đảng Cộng sản Việt Nam|1930
Bác Hồ về nước, ở Pác Bó (Cao Bằng)|1941
Thành lập Đội Việt Nam Tuyên truyền Giải phóng quân|1944
Cách mạng Tháng Tám thành công|1945
Chiến thắng Điện Biên Phủ|1954
Phong trào Đồng khởi ở Bến Tre|1960
Tổng tiến công và nổi dậy Tết Mậu Thân|1968
Chiến thắng “Hà Nội – Điện Biên Phủ trên không”|1972
Ký Hiệp định Pa-ri về Việt Nam|1973
Giải phóng miền Nam, thống nhất đất nước|1975`);
race38({k:'vnyear',n:'Năm của sự kiện lịch sử',e:'📅',desc:'Sự kiện lịch sử Việt Nam nổi tiếng này diễn ra vào năm nào?',gen(r,lv,p,k,sd){const it=ql38(NM38Y,k,sd),y=+it[1];return {q:tx38('<b>'+esc(it[0])+'</b>'),...op32(r,y,[y+1,y-1,y+2,y-2,y+5,y-5,y+10,y-10,y+3].filter(v=>v>0))}}});
const TP38=sp38(`Truyện Kiều|Nguyễn Du
Dế Mèn phiêu lưu ký|Tô Hoài
Vợ chồng A Phủ|Tô Hoài
Lão Hạc|Nam Cao
Chí Phèo|Nam Cao
Tắt đèn|Ngô Tất Tố
Số đỏ|Vũ Trọng Phụng
Vợ nhặt|Kim Lân
Làng|Kim Lân
Đất rừng phương Nam|Đoàn Giỏi
Tuổi thơ dữ dội|Phùng Quán
Nhật ký trong tù|Hồ Chí Minh
Bình Ngô đại cáo|Nguyễn Trãi
Hịch tướng sĩ|Trần Hưng Đạo
Chiếu dời đô|Lý Công Uẩn
Lục Vân Tiên|Nguyễn Đình Chiểu
Bánh trôi nước|Hồ Xuân Hương
Qua Đèo Ngang|Bà Huyện Thanh Quan
Tây Tiến|Quang Dũng
Việt Bắc|Tố Hữu
Đồng chí|Chính Hữu
Bài thơ về tiểu đội xe không kính|Phạm Tiến Duật
Sóng|Xuân Quỳnh
Tiếng gà trưa|Xuân Quỳnh
Vội vàng|Xuân Diệu
Tràng giang|Huy Cận
Đoàn thuyền đánh cá|Huy Cận
Đây thôn Vĩ Dạ|Hàn Mặc Tử
Mắt biếc|Nguyễn Nhật Ánh
Hai đứa trẻ|Thạch Lam
Chiếc lược ngà|Nguyễn Quang Sáng
Những ngôi sao xa xôi|Lê Minh Khuê
Lặng lẽ Sa Pa|Nguyễn Thành Long
Ánh trăng|Nguyễn Duy
Mùa xuân nho nhỏ|Thanh Hải
Viếng lăng Bác|Viễn Phương
Bếp lửa|Bằng Việt
Nhớ rừng|Thế Lữ
Ông đồ|Vũ Đình Liên
Rừng xà nu|Nguyễn Trung Thành
Những đứa con trong gia đình|Nguyễn Thi
Chiếc thuyền ngoài xa|Nguyễn Minh Châu`);
race38({k:'book',n:'Tác giả – tác phẩm',e:'📚',desc:'Tác phẩm văn học Việt Nam quen thuộc này là của nhà văn, nhà thơ nào?',gen(r,lv,p,k,sd){return qa38(TP38,it=>tx38('📖 <b>'+esc(it[0])+'</b>'),k,sd,r)}});
const BH38=sp38(`Tiến quân ca|Văn Cao
Mùa xuân đầu tiên|Văn Cao
Như có Bác trong ngày đại thắng|Phạm Tuyên
Chiếc gậy Trường Sơn|Phạm Tuyên
Đất nước trọn niềm vui|Hoàng Hà
Cô gái mở đường|Xuân Giao
Hà Nội – Huế – Sài Gòn|Hoàng Vân
Bài ca người giáo viên nhân dân|Hoàng Vân
Hò kéo pháo|Hoàng Vân
Mùa xuân trên thành phố Hồ Chí Minh|Xuân Hồng
Diễm xưa|Trịnh Công Sơn
Nối vòng tay lớn|Trịnh Công Sơn
Hát về anh|Thế Hiển
Người là niềm tin tất thắng|Chu Minh
Tình em|Huy Du
Đường chúng ta đi|Huy Du
Bóng cây Kơ-nia|Phan Huỳnh Điểu
Cô gái Sài Gòn đi tải đạn|Lưu Hữu Phước
Lên đàng|Lưu Hữu Phước
Tiếng đàn bầu|Nguyễn Đình Phúc
Nhớ về Hà Nội|Hoàng Hiệp
Câu hò bên bờ Hiền Lương|Hoàng Hiệp
Bài ca Trường Sơn|Trần Chung
Năm anh em trên một chiếc xe tăng|Doãn Nho
Tự nguyện|Trương Quốc Khánh
Màu hoa đỏ|Thuận Yến
Hành quân xa|Đỗ Nhuận
Việt Nam quê hương tôi|Đỗ Nhuận
Xa khơi|Nguyễn Tài Tuệ
Tiếng hát giữa rừng Pác Bó|Nguyễn Tài Tuệ`);
race38({k:'song',n:'Bài hát – nhạc sĩ',e:'🎼',desc:'Ca khúc Việt Nam nổi tiếng này do nhạc sĩ nào sáng tác?',gen(r,lv,p,k,sd){return qa38(BH38,it=>tx38('🎵 <b>'+esc(it[0])+'</b>'),k,sd,r)}});
const DS38T=['Di sản thiên nhiên','Di sản văn hoá (vật thể)','Di sản hỗn hợp (văn hoá & thiên nhiên)','Di sản văn hoá phi vật thể','Di sản tư liệu'];
const DS38=sp38(`Vịnh Hạ Long|0
Vườn quốc gia Phong Nha – Kẻ Bàng|0
Quần thể di tích Cố đô Huế|1
Đô thị cổ Hội An|1
Khu đền tháp Mỹ Sơn|1
Khu trung tâm Hoàng thành Thăng Long|1
Thành nhà Hồ|1
Quần thể danh thắng Tràng An|2
Nhã nhạc cung đình Huế|3
Không gian văn hoá Cồng chiêng Tây Nguyên|3
Dân ca Quan họ Bắc Ninh|3
Ca trù|3
Hội Gióng|3
Hát Xoan|3
Tín ngưỡng thờ cúng Hùng Vương|3
Đờn ca tài tử Nam Bộ|3
Dân ca Ví, Giặm Nghệ Tĩnh|3
Nghi lễ và trò chơi Kéo co|3
Thực hành Tín ngưỡng thờ Mẫu Tam phủ|3
Nghệ thuật Bài Chòi Trung Bộ|3
Thực hành Then|3
Nghệ thuật Xòe Thái|3
Nghệ thuật làm gốm của người Chăm|3
Mộc bản triều Nguyễn|4
Bia đá các khoa thi tiến sĩ (Văn Miếu – Quốc Tử Giám)|4
Châu bản triều Nguyễn|4`);
race38({k:'unesco',n:'Di sản UNESCO Việt Nam',e:'🏛️',desc:'Di sản này của Việt Nam được UNESCO ghi danh thuộc loại di sản nào?',gen(r,lv,p,k,sd){const it=ql38(DS38,k,sd);return {q:tx38('🏛️ <b>'+esc(it[0])+'</b>'),o:DS38T.slice(),a:+it[1],wide:1}}});
const DV38Z=sp38(`Động vật trên cạn lớn nhất thế giới?|Voi châu Phi|Hà mã;Tê giác;Hươu cao cổ
Động vật lớn nhất hành tinh?|Cá voi xanh|Cá mập trắng;Voi châu Phi;Mực khổng lồ
Động vật cao nhất thế giới?|Hươu cao cổ|Voi;Đà điểu;Lạc đà
Động vật chạy nhanh nhất trên cạn?|Báo săn (báo gêpa)|Sư tử;Ngựa;Linh dương
Loài chim lớn nhất?|Đà điểu|Đại bàng;Chim cánh cụt;Hồng hạc
Loài chim nhỏ nhất?|Chim ruồi|Chim sẻ;Chim sâu;Chim én
Loài thú duy nhất biết bay thật sự?|Dơi|Sóc bay;Chim;Chuồn chuồn
Con vật nuôi con trong túi trước bụng?|Chuột túi (kangaroo)|Gấu trúc;Khỉ;Hà mã
Thức ăn chủ yếu của gấu trúc?|Tre, trúc|Cá;Thịt;Mật ong
Con vật đổi màu da để ngụy trang?|Tắc kè hoa|Rùa;Ếch;Rắn
Cá heo thở bằng gì?|Phổi|Mang;Da;Vây
Nhện có mấy chân?|8 chân|6 chân;10 chân;4 chân
Côn trùng có mấy chân?|6 chân|8 chân;4 chân;10 chân
Bạch tuộc có mấy quả tim?|3 quả|1 quả;2 quả;4 quả
Ếch thuộc lớp động vật nào?|Lưỡng cư|Bò sát;Cá;Thú
Cá voi thuộc lớp động vật nào?|Thú (có vú)|Cá;Lưỡng cư;Bò sát
Rắn thuộc lớp động vật nào?|Bò sát|Lưỡng cư;Thú;Côn trùng
Loài chim không biết bay sống ở Nam Cực?|Chim cánh cụt|Đà điểu;Hải âu;Bồ nông
Con vật có sừng mọc trên mũi?|Tê giác|Hươu;Trâu;Dê
Loài linh trưởng lớn nhất?|Khỉ đột (gorilla)|Tinh tinh;Đười ươi;Vượn
Con vật nhả tơ làm kén?|Con tằm|Con ong;Con kiến;Con bướm
Con vật được gọi là “chúa sơn lâm”?|Hổ|Voi;Gấu;Sói
Lạc đà trữ gì trong bướu?|Mỡ|Nước;Sữa;Không khí
Con vật chăm chỉ trong truyện ngụ ngôn “Ve và Kiến”?|Kiến|Ve;Châu chấu;Bướm`);
race38({k:'zoo',n:'Thế giới động vật',e:'🦒',desc:'Kiến thức thú vị về các loài động vật: to nhất, nhanh nhất, sống ở đâu, thuộc lớp nào…',gen(r,lv,p,k,sd){return qa38(DV38Z,it=>tx38(esc(it[0])),k,sd,r)}});
const LC38=sp38(`Cờ vua: quân nào đi theo đường chéo?|Tượng|Xe;Mã;Tốt
Cờ vua: quân nào đi hình chữ L?|Mã|Tượng;Hậu;Xe
Cờ vua: quân nào nhảy qua được quân khác?|Mã|Hậu;Xe;Vua
Cờ vua: “nhập thành” là nước đi chung của Vua và quân nào?|Xe|Hậu;Mã;Tượng
Cờ vua: Tốt đi tới hàng cuối cùng thì được làm gì?|Phong cấp thành quân khác|Quay về chỗ cũ;Bị loại;Đi lùi
Cờ vua: quân mạnh nhất là?|Hậu|Vua;Xe;Mã
Cờ vua: bàn cờ có bao nhiêu ô?|64 ô|81 ô;90 ô;100 ô
Cờ vua: mỗi bên có bao nhiêu quân lúc đầu?|16 quân|12 quân;15 quân;20 quân
Cờ vua: bên nào đi trước?|Bên Trắng|Bên Đen;Ai cũng được;Bên nhỏ tuổi
Cờ vua: “chiếu bí” nghĩa là gì?|Vua bị chiếu, không còn đường thoát|Ăn được Hậu;Hết quân;Hoà cờ
Cờ vua: “hoà pat” xảy ra khi nào?|Đến lượt mà không có nước hợp lệ, Vua không bị chiếu|Vua bị chiếu bí;Hai bên còn mỗi Vua;Đi lặp 2 lần
Cờ tướng: bàn cờ có bao nhiêu giao điểm?|90|64;81;100
Cờ tướng: quân Tượng không được làm gì?|Qua sông|Đi chéo;Ăn quân;Đi lùi
Cờ tướng: quân Pháo muốn ăn quân phải?|Nhảy qua đúng một quân (ngòi)|Đi chéo;Đứng cạnh quân đó;Nhảy qua hai quân
Cờ tướng: quân Sĩ đi thế nào?|Chéo một ô, trong cung|Thẳng một ô;Chéo hai ô;Hình chữ L
Cờ tướng: Tốt sau khi qua sông được thêm quyền gì?|Đi ngang|Đi lùi;Đi chéo;Nhảy qua quân
Cờ tướng: quân Xe đi thế nào?|Theo hàng ngang, dọc, không giới hạn số ô|Chéo bất kỳ;Hình chữ L;Mỗi lần một ô
Cờ tướng: hai quân Tướng không được?|Đối mặt trực tiếp trên một cột|Đi ra khỏi bàn;Ăn quân;Đứng yên
Cờ tướng: quân Mã bị “cản” khi nào?|Có quân đứng sát theo hướng đi|Đối thủ chiếu tướng;Qua sông;Đi lùi
Cờ tướng: theo lệ thường bên nào đi trước?|Bên Đỏ|Bên Đen;Bên Xanh;Ai cũng được`);
race38({k:'chessq',n:'Luật cờ vua & cờ tướng',e:'♟️',desc:'Bạn có nắm vững luật cờ vua và cờ tướng không?',gen(r,lv,p,k,sd){return qa38(LC38,it=>tx38(esc(it[0])),k,sd,r,{wide:1})}});
const CT38F=sp38(`Diện tích hình tròn bán kính r?|π × r²|2 × π × r;π × r;r² : 2
Chu vi hình tròn bán kính r?|2 × π × r|π × r²;π × r × r × r;4 × r
Diện tích tam giác?|(đáy × cao) : 2|đáy × cao;(đáy + cao) × 2;đáy + cao
Diện tích hình thang?|(đáy lớn + đáy bé) × cao : 2|đáy lớn × đáy bé;(đáy lớn + đáy bé) × cao;đáy lớn × cao : 2
Diện tích hình bình hành?|đáy × cao|(đáy × cao) : 2;đáy + cao;(đáy + cao) × 2
Diện tích hình thoi (hai đường chéo m, n)?|(m × n) : 2|m × n;(m + n) × 2;m + n
Diện tích hình chữ nhật?|dài × rộng|(dài + rộng) × 2;dài + rộng;dài × rộng : 2
Chu vi hình chữ nhật?|(dài + rộng) × 2|dài × rộng;dài + rộng;dài × 2
Diện tích hình vuông cạnh a?|a × a|a × 4;a + a;a × 2
Chu vi hình vuông cạnh a?|a × 4|a × a;a × 2;a + 4
Định lý Py-ta-go (tam giác vuông, cạnh huyền c)?|a² + b² = c²|a + b = c;a² − b² = c²;a × b = c²
Thể tích hình lập phương cạnh a?|a × a × a|a × a;6 × a × a;a × 3
Diện tích toàn phần hình lập phương cạnh a?|6 × a × a|4 × a × a;a × a × a;6 × a
Thể tích hình hộp chữ nhật?|dài × rộng × cao|(dài + rộng) × cao;dài × rộng;(dài + rộng + cao) × 2
Thể tích hình trụ?|π × r² × h|2 × π × r × h;π × r × h;r² × h : 3
Thể tích hình nón?|π × r² × h : 3|π × r² × h;2 × π × r;π × r × h
Thể tích hình cầu?|4/3 × π × r³|4 × π × r²;π × r³;2 × π × r
Tổng ba góc trong một tam giác?|180°|90°;360°;270°
Tổng bốn góc trong một tứ giác?|360°|180°;270°;400°
Vận tốc khi biết quãng đường và thời gian?|quãng đường : thời gian|quãng đường × thời gian;thời gian : quãng đường;quãng đường + thời gian
(a + b)² bằng?|a² + 2ab + b²|a² + b²;a² + ab + b²;2a + 2b
(a − b)² bằng?|a² − 2ab + b²|a² − b²;a² + b²;a² − ab − b²
a² − b² bằng?|(a − b)(a + b)|(a − b)²;(a + b)²;a − b`);
race38({k:'formula',n:'Công thức toán học',e:'📐',desc:'Nhớ nhanh các công thức tính diện tích, thể tích, hằng đẳng thức quen thuộc',gen(r,lv,p,k,sd){return qa38(CT38F,it=>tx38(esc(it[0])),k,sd,r,{wide:1})}});
const FD38=[[1,2],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[1,8],[3,8],[5,8],[1,10],[3,10],[7,10],[9,10],[1,20],[3,20],[1,25],[2,25],[1,50]];
race38({k:'fdp',n:'Phân số – thập phân – %',e:'💯',desc:'Đổi qua lại giữa phân số, số thập phân và phần trăm (1/4 = 0,25 = 25%)',gen(r,lv){const F=pk32(r,FD38),dec=f=>vn32(+(f[0]/f[1]).toFixed(4)),pc=f=>vn32(+(f[0]/f[1]*100).toFixed(2))+'%',fr=f=>f[0]+'/'+f[1],M=[fr,dec,pc],a=ri32(r,0,2),b=(a+ri32(r,1,2))%3,C=sh32(FD38.filter(x=>x!==F),r);
  const ans=M[b](F),ds=[...new Set(C.map(M[b]))].filter(x=>x!==ans);return {q:big32(M[a](F)+' = ?'),...op32(r,ans,ds)}}});
race38({k:'cent',n:'Năm thuộc thế kỷ nào?',e:'⏳',lv:1,desc:'Năm này thuộc thế kỷ thứ mấy? (năm 1900 thuộc thế kỷ XIX, năm 1901 mới sang thế kỷ XX!)',gen(r,lv){const y=lv===1?ri32(r,1001,2099):lv===2?(r()<.3?ri32(r,1,20)*100:ri32(r,100,2099)):(r()<.45?ri32(r,1,20)*100+pk32(r,[0,1]):ri32(r,1,2099)),c=Math.ceil(y/100);
  return {q:big32('Năm '+y),...op32(r,'Thế kỷ '+rom32(c),[c-1,c+1,c+2,c-2].filter(x=>x>0).map(x=>'Thế kỷ '+rom32(x)))}}});
const QT38=sp38(`Việt Nam|Vietnamese
Nhật Bản (Japan)|Japanese
Trung Quốc (China)|Chinese
Hàn Quốc (Korea)|Korean
Thái Lan (Thailand)|Thai
Pháp (France)|French
Đức (Germany)|German
Anh (England)|English
Mỹ (America)|American
Tây Ban Nha (Spain)|Spanish
Ý (Italy)|Italian
Nga (Russia)|Russian
Bra-xin (Brazil)|Brazilian
Ca-na-đa (Canada)|Canadian
Ô-xtrây-li-a (Australia)|Australian
Ấn Độ (India)|Indian
Hà Lan (the Netherlands)|Dutch
Thuỵ Sĩ (Switzerland)|Swiss
Hy Lạp (Greece)|Greek
Thổ Nhĩ Kỳ (Turkey)|Turkish
Mê-hi-cô (Mexico)|Mexican
Phi-líp-pin (the Philippines)|Filipino
Ai Cập (Egypt)|Egyptian
Bồ Đào Nha (Portugal)|Portuguese
Thuỵ Điển (Sweden)|Swedish
Ba Lan (Poland)|Polish
Ai-len (Ireland)|Irish
Cam-pu-chia (Cambodia)|Cambodian`);
race38({k:'ennat',n:'Quốc tịch tiếng Anh',e:'🌏',desc:'Người nước này trong tiếng Anh gọi là gì? (Japan → Japanese, France → French…)',gen(r,lv,p,k,sd){return qa38(QT38,it=>tx38('Người <b>'+esc(it[0])+'</b> →'),k,sd,r)}});
voc38('enshape','Hình học (tiếng Anh)','🔷',`⚪ hình tròn|circle
🟥 hình vuông|square
🔺 hình tam giác|triangle
▬ hình chữ nhật|rectangle
🥚 hình bầu dục|oval
⭐ ngôi sao|star
❤️ trái tim|heart
🔷 hình thoi|diamond
⬟ hình ngũ giác|pentagon
⬢ hình lục giác|hexagon
🛑 hình bát giác|octagon
🧊 hình lập phương|cube
🔮 hình cầu|sphere
🥫 hình trụ|cylinder
🍦 hình nón|cone
🔻 hình chóp|pyramid`,'Tên các hình học bằng tiếng Anh');
voc38('enbaby','Con non của các loài (tiếng Anh)','🐣',`🐶 chó con|puppy
🐱 mèo con|kitten
🐮 bê (bò con)|calf
🐴 ngựa con|foal
🐑 cừu non|lamb
🐷 lợn con|piglet
🦆 vịt con|duckling
🐥 gà con|chick
🐸 nòng nọc (ếch non)|tadpole
🐻 gấu con|cub
🐐 dê con|kid
🦘 chuột túi con|joey
🦢 thiên nga con|cygnet
🦉 cú con|owlet
🦌 nai con|fawn
🦅 đại bàng con|eaglet
🦋 sâu bướm (bướm non)|caterpillar`,'Gọi tên con non của các con vật bằng tiếng Anh');
const DN38E=sp38(`big|large|small;quick;silent
small|little|large;wealthy;glad
happy|glad|sad;angry;sick
fast|quick|slow;quiet;heavy
begin|start|finish;stop;close
end|finish|start;open;begin
smart|clever|silly;lazy;weak
easy|simple|difficult;heavy;slow
difficult|hard|easy;simple;soft
rich|wealthy|poor;cheap;empty
beautiful|pretty|ugly;angry;dirty
shout|yell|whisper;listen;smile
buy|purchase|sell;borrow;lose
help|assist|hurt;stop;ignore
near|close|far;high;late
gift|present|price;bill;loss
sick|ill|healthy;strong;fine
quiet|silent|noisy;loud;busy
angry|mad|calm;happy;kind
correct|right|wrong;false;bad`);
race38({k:'ensyn',n:'Từ đồng nghĩa tiếng Anh',e:'🟰',desc:'Chọn từ tiếng Anh có nghĩa GIỐNG với từ đã cho (big = large, begin = start…)',gen(r,lv,p,k,sd){return qa38(DN38E,it=>`<div class="rc32-w">${esc(it[0])} = ?</div>`,k,sd,r)}});
const TN38E=sp38(`hot|cold|warm;big;early
tall|short|high;long;big
open|close|wide;start;near
up|down|over;high;top
fast|slow|quick;early;late
early|late|soon;fast;first
clean|dirty|tidy;clear;new
full|empty|heavy;big;whole
rich|poor|wealthy;cheap;sad
strong|weak|hard;big;heavy
push|pull|press;hit;kick
buy|sell|pay;spend;get
win|lose|beat;play;gain
laugh|cry|smile;shout;sing
remember|forget|recall;learn;think
arrive|leave|reach;come;stay
true|false|right;real;sure
wet|dry|cold;damp;hot
thick|thin|fat;wide;heavy
cheap|expensive|poor;low;free
noisy|quiet|loud;busy;happy
safe|dangerous|sure;secure;careful
young|old|new;small;short
inside|outside|inner;indoor;under`);
race38({k:'enant',n:'Từ trái nghĩa tiếng Anh',e:'🔀',desc:'Chọn từ tiếng Anh có nghĩa TRÁI NGƯỢC với từ đã cho (hot ↔ cold, push ↔ pull…)',gen(r,lv,p,k,sd){return qa38(TN38E,it=>`<div class="rc32-w">${esc(it[0])} ↔ ?</div>`,k,sd,r)}});
const ST38=sp38(`1|first|oneth;firstth;onest
2|second|twoth;secondth;twond
3|third|threeth;thirdth;thrid
4|fourth|forth;fourst;fourd
5|fifth|fiveth;fivth;fifeth
8|eighth|eightth;eigth;eighteth
9|ninth|nineth;ninst;nintht
12|twelfth|twelveth;twelfeth;twelth
20|twentieth|twentyth;twentith;twentyeth
21|twenty-first|twenty-oneth;twentieth-first;twenty-firth
22|twenty-second|twenty-twoth;twentieth-second;twenty-secondth
23|twenty-third|twenty-threeth;twentieth-third;twenty-thirth
30|thirtieth|thirtyth;thirtith;thirtyeth
40|fortieth|fourtieth;fortyth;fourtyth
100|hundredth|hundreth;one-hundreth;hundredeth
11|eleventh|elevenst;oneteenth;elevth
13|thirteenth|threeteenth;thirteenst;thirdteenth`);
race38({k:'enord',n:'Số thứ tự tiếng Anh',e:'🥇',desc:'Viết đúng số thứ tự tiếng Anh: 1st first, 5th fifth, 9th ninth, 12th twelfth… (cẩn thận lỗi chính tả!)',gen(r,lv,p,k,sd){return qa38(ST38,it=>big32(it[0]+(+it[0]%100>10&&+it[0]%100<14?'th':['th','st','nd','rd'][+it[0]%10]||'th')),k,sd,r)}});
const EN38N=['twelve','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'];
function enT38(h,m){const H=EN38N[h%12],nx=EN38N[h%12===0?1:(h%12)+1];if(m===0)return `${H} o'clock`;if(m===15)return `quarter past ${H}`;if(m===30)return `half past ${H}`;if(m===45)return `quarter to ${nx}`;
  const W={5:'five',10:'ten',20:'twenty',25:'twenty-five'};return m<30?`${W[m]} past ${H}`:`${W[60-m]} to ${nx}`}
race38({k:'entime',n:'Nói giờ tiếng Anh',e:'🕒',lv:1,desc:'Đọc giờ bằng tiếng Anh: half past, quarter to, ten past… (9:45 = quarter to ten)',gen(r,lv){const h=ri32(r,1,12),m=lv===1?pk32(r,[0,30]):lv===2?pk32(r,[0,15,30,45]):ri32(r,0,11)*5,ans=enT38(h,m);
  const C=[enT38(h,(60-m)%60),enT38(h%12+1,m),enT38((h+10)%12+1,m),enT38(h,(m+30)%60),enT38(h%12+1,(60-m)%60),enT38(h,(m+15)%60)].filter(x=>x!==ans);return {q:big32(hm38(h,m)),...op32(r,ans,[...new Set(C)])}}});
const PV38=sp38(`turn on|bật (đèn, máy)
turn off|tắt (đèn, máy)
look for|tìm kiếm
look after|chăm sóc
give up|từ bỏ
put on|mặc vào
sit down|ngồi xuống
stand up|đứng dậy
come back|quay lại
find out|phát hiện ra
go out|ra ngoài
grow up|lớn lên
wake up|thức giấc
hurry up|nhanh lên
write down|ghi lại
call back|gọi lại
run out of|hết, cạn kiệt
look up|tra cứu (từ điển)
set off|khởi hành
break down|bị hỏng (xe, máy)
get on|lên (xe buýt, tàu)
get off|xuống (xe buýt, tàu)
take care of|chăm lo
turn up|vặn to (âm lượng)`);
race38({k:'enphr',n:'Cụm động từ tiếng Anh',e:'🧩',desc:'Phrasal verbs thông dụng: turn on, look for, give up… nghĩa là gì?',gen(r,lv,p,k,sd){const it=ql38(PV38,k,sd),bad=/look after|take care of/.test(it[0])?['look after','take care of']:[];
  return {q:`<div class="rc32-w">${esc(it[0])}</div>`,...op32(r,it[1],PV38.filter(x=>x!==it&&!bad.includes(x[0])).map(x=>x[1]))}}});
const ID38=sp38(`a piece of cake|rất dễ dàng|rất ngon;một miếng bánh;rất đắt
break a leg|chúc may mắn (trước khi biểu diễn)|bị gãy chân;chạy thật nhanh;nghỉ ngơi
it's raining cats and dogs|mưa như trút nước|chó mèo đánh nhau;trời nắng to;mưa phùn nhẹ
once in a blue moon|năm thì mười họa, rất hiếm|mỗi tối trăng tròn;thường xuyên;vào ban đêm
hit the books|học hành chăm chỉ|ném sách;đọc truyện tranh;bỏ học
under the weather|hơi mệt, không khỏe|trời đẹp;đi dưới mưa;rất vui
cost an arm and a leg|rất đắt đỏ|bị thương;rất rẻ;mua tay chân
spill the beans|để lộ bí mật|làm đổ đậu;nấu ăn;giữ bí mật
better late than never|muộn còn hơn không|đừng bao giờ muộn;càng sớm càng tốt;thà không làm
actions speak louder than words|hành động quan trọng hơn lời nói|nói to lên;im lặng là vàng;lời nói quan trọng hơn
when pigs fly|chuyện không bao giờ xảy ra|khi lợn biết bay sẽ rất vui;sắp xảy ra;ngày mai
break the ice|phá tan bầu không khí ngượng ngùng|làm vỡ đá;trời lạnh;cãi nhau
hit the sack|đi ngủ|đánh nhau;mua bao tải;thức khuya
call it a day|kết thúc công việc hôm nay|gọi điện cả ngày;bắt đầu ngày mới;làm thêm giờ
on cloud nine|vô cùng hạnh phúc|đi máy bay;rất buồn;đang ngủ
the ball is in your court|đến lượt bạn quyết định|bạn có quả bóng;bạn thua rồi;hãy chơi tennis
no pain, no gain|không vất vả thì chẳng có thành quả|không đau thì không ốm;đừng làm gì cả;may mắn là tất cả
practice makes perfect|luyện tập nhiều sẽ thành thạo|không ai hoàn hảo;học một lần là đủ;thầy giỏi là đủ`);
race38({k:'enidiom',n:'Thành ngữ tiếng Anh',e:'💬',desc:'Thành ngữ tiếng Anh thông dụng nghĩa là gì? (a piece of cake = rất dễ…)',gen(r,lv,p,k,sd){return qa38(ID38,it=>`<div class="rc32-w">“${esc(it[0])}”</div>`,k,sd,r,{wide:1})}});
const NT38=sp38(`Quân đội nhân dân Việt Nam|22/12/1944
Công an nhân dân Việt Nam|19/8/1945
Hải quân nhân dân Việt Nam|7/5/1955
Bộ đội Phòng không – Không quân|22/10/1963
Bộ đội Đặc công|19/3/1967
Bộ đội Pháo binh|29/6/1946
Bộ đội Tăng – Thiết giáp|5/10/1959
Bộ đội Thông tin liên lạc|9/9/1945
Bộ đội Công binh|25/3/1946
Bộ đội Hoá học|19/4/1958
Dân quân tự vệ|28/3/1935
Cảnh sát biển Việt Nam|28/8/1998
Bộ đội Biên phòng|3/3/1959
Ngành Hậu cần Quân đội|11/7/1950
Ngành Quân y|10/3/1946`);
race38({k:'mil',n:'Ngày truyền thống các lực lượng',e:'🎖️',desc:'Ngày truyền thống (ngày thành lập) của các quân chủng, binh chủng, lực lượng vũ trang nhân dân Việt Nam',gen(r,lv,p,k,sd){const it=ql38(NT38,k,sd);
  return r()<.6?{q:tx38('Ngày truyền thống của<br><b>'+esc(it[0])+'</b>'),...op32(r,it[1],NT38.map(x=>x[1]))}:{q:big32(it[1]),...op32(r,it[0],NT38.map(x=>x[0])),wide:1}}});
