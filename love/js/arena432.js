/* ================= 4.32: 🕹️ +50 trò chơi online — đợt 1/20 (mục tiêu 1000 trò mới) =================
   A) 31 trò ĐUA ĐÁP (📚 thể loại mới): hai người nhận CÙNG chuỗi câu hỏi, trả lời song song trên máy mình;
      đúng +1, sai −1; ai đủ điểm trước (hoặc nhiều điểm nhất sau 60 giây) thắng. Câu hỏi sinh bằng thuật toán
      (luôn đúng đáp án) hoặc từ dữ liệu phổ thông đã kiểm.
   B) 10 trò bốc sỏi & toán chiến thuật · C) 5 trò cờ bàn · D) 4 trò xúc xắc & bài. */
if(typeof ARCAT!=='undefined'&&!ARCAT.some(c=>c[0]==='quiz'))ARCAT.push(['quiz','📚 Đua đáp & kiến thức']);
const sh32=(a,r)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const ri32=(r,a,b)=>a+Math.floor(r()*(b-a+1)),pk32=(r,a)=>a[Math.floor(r()*a.length)];
const vn32=n=>{const neg=n<0;n=Math.abs(n);const [i,d]=String(n).split('.');return (neg?'−':'')+i.replace(/\B(?=(\d{3})+(?!\d))/g,'.')+(d?','+d:'')};
/* 4 lựa chọn: đáp án + nhiễu (không trùng) */
function op32(r,ans,cands,fmt){const f=fmt||(x=>String(x)),seen=new Set([f(ans)]),L=[ans];for(const c of sh32(cands,r)){if(L.length>=4)break;const k=f(c);if(c==null||seen.has(k))continue;seen.add(k);L.push(c)}const o=sh32(L,r);return {o:o.map(f),a:o.indexOf(ans)}}
const nr32=(ans,sp,pos)=>{const c=[];for(let i=1;i<=6;i++)c.push(ans+i*sp,ans-i*sp);return pos===false?c:c.filter(x=>x>=0)};
const R32=[];
function race32(d){R32.push(d);arReg({k:'q32_'+d.k,n:d.n,e:d.e,cat:'quiz',rt:1,desc:d.desc+' — Hai bạn nhận CÙNG một chuỗi câu hỏi, trả lời song song trên máy mình: đúng +1, sai −1. Ai đủ điểm trước (hoặc nhiều điểm hơn sau 60 giây) thắng. Chơi chung 1 máy thì hai người thay phiên.',
  dims:[...(d.lv?[{k:'lv',l:'Độ khó',o:[[1,'Dễ'],[2,'Vừa'],[3,'Khó']]}]:[]),{k:'n',l:'Thắng khi',o:[[5,'Đủ 5 điểm'],[10,'Đủ 10 điểm'],[15,'Đủ 15 điểm'],[0,'⏱️ 60 giây']]}],
  init:(p,r,a,b)=>({pl:[a,b],sd:Math.floor(r()*1e9),i:{[a]:0,[b]:0},pts:{[a]:0,[b]:0},last:{},win:'',end:p.n?0:Date.now()+60000,turn:AR.local?a:undefined}),
  act(s,a,w){if(s.win||!s.pl.includes(w)||a.k!==s.i[w]||!(a.o>=0&&a.o<8))return null;if(s.turn&&s.turn!==w)return null;s=arCl(s);const Q=q32(d,s,a.k,AR.p),ok=a.o===Q.a;
    s.pts[w]=Math.max(0,s.pts[w]+(ok?1:-1));s.last[w]={k:a.k,o:a.o,ok};s.i[w]++;if(s.turn)s.turn=arOth(s,w);
    if(AR.p.n&&s.pts[w]>=AR.p.n)arWin(s,w);return s},
  tick(s,dt,inp,now){if(!s.end||s.win)return false;if(now>=s.end){arCmp(s,s.pts[s.pl[0]],s.pts[s.pl[1]]);return true}return false},
  msg(s,me){return s.win?'':(s.turn?`👉 Lượt ${arNm(s.turn)} trả lời`:`⚡ Trả lời thật nhanh!${AR.p.n?' Đủ '+AR.p.n+' điểm thắng':''}`)},
  view(el,s,me,p){rcView32(d,el,s,me,p)}})}
function q32(d,s,k,p){if(!s._qc||s._qc.sd!==s.sd)Object.defineProperty(s,'_qc',{value:{sd:s.sd,m:{}},enumerable:false,configurable:true,writable:true});const m=s._qc.m;if(!m[k])m[k]=d.gen(seeded(s.sd+k*7919+1),(p&&p.lv)||2);return m[k]}
function rcView32(d,el,s,me,p){const o=arOth(s,me),k=s.i[me],Q=q32(d,s,k,p),L=s.last[me],n=p.n||0,mx=n||Math.max(10,s.pts[s.pl[0]],s.pts[s.pl[1]]);
  const bar=w=>`<div class="rc32-b ${w===me?'me':''}"><span>${esc(arNm(w))}</span><i><u style="width:${Math.min(100,100*s.pts[w]/mx)}%"></u></i><b>${s.pts[w]}</b></div>`;
  let fb='';if(L&&L.k===k-1){const P=q32(d,s,L.k,p);fb=L.ok?'<div class="rc32-f ok">✅ Đúng! +1</div>':`<div class="rc32-f bad">❌ Sai −1 · đáp án: <b>${esc(P.o[P.a])}</b></div>`}
  const dis=!!s.win||(s.turn&&s.turn!==me);
  el.innerHTML=`<div class="rc32">${bar(s.pl[0])}${bar(s.pl[1])}${s.end?`<div class="rc32-t">⏱️ <b id="rc32t">60</b> giây</div>`:''}${fb}
    <div class="rc32-q"><small>Câu ${k+1}${s.turn&&!AR.local?'':s.turn?' · lượt '+esc(arNm(s.turn)):''}</small>${Q.q}</div>
    <div class="rc32-o ${Q.o.length>4||Q.wide?'w':''}">${Q.o.map((t,i)=>`<button class="btn ghost" data-o="${i}" ${dis?'disabled':''}>${esc(t)}</button>`).join('')}</div>
    <div class="mu sm">${esc(arNm(o))} đang ở câu ${s.i[o]+1}</div></div>`;
  el.querySelectorAll('[data-o]').forEach(x=>x.onclick=()=>{el.querySelectorAll('[data-o]').forEach(y=>y.disabled=true);x.classList.add('sel');arAct({k,o:+x.dataset.o})});rcTimer32(s)}
function rcTimer32(s){const t=document.getElementById('rc32t');if(!t||!s.end)return;const f=()=>{const e=document.getElementById('rc32t');if(!e||!AR.s||!AR.s.end){clearInterval(AR.t32);return}e.textContent=Math.max(0,Math.ceil((AR.s.end-(Date.now()+(AR.off||0)))/1000))};clearInterval(AR.t32);f();AR.t32=setInterval(f,250)}
const big32=t=>`<div class="rc32-big">${t}</div>`;

/* ---------- 1–13: toán ---------- */
race32({k:'mul',n:'Bảng cửu chương',e:'✖️',lv:1,desc:'Phép nhân nhanh: Dễ là bảng 2–9, Vừa tới 12, Khó là số hai chữ số nhân một chữ số',gen(r,lv){const a=lv===3?ri32(r,11,25):ri32(r,2,lv===1?9:12),b=ri32(r,2,lv===2?12:9),x=a*b;
  return {q:big32(`${a} × ${b} = ?`),...op32(r,x,[x+a,x-a,x+b,x-b,(a+1)*b,a*(b+1),x+10,x-10,x+1,x-1])}}});
race32({k:'div',n:'Đua phép chia',e:'➗',lv:1,desc:'Phép chia hết: tìm thương thật nhanh',gen(r,lv){const a=ri32(r,2,lv===1?9:lv===2?12:19),b=ri32(r,2,lv===3?25:lv===2?12:9),x=a*b;return {q:big32(`${x} : ${a} = ?`),...op32(r,b,nr32(b,1).concat([a,b+10]).filter(v=>v>0))}}});
function rom32(n){const T=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];let s='';for(const [v,c] of T)while(n>=v){s+=c;n-=v}return s}
race32({k:'rom',n:'Số La Mã',e:'🏛️',lv:1,desc:'Đổi qua lại giữa số La Mã và số thường (Dễ: tới 20, Vừa: tới 100, Khó: tới 3999)',gen(r,lv){const n=ri32(r,1,lv===1?20:lv===2?100:3999),C=[n+1,n-1,n+5,n-5,n+10,n-10,n+4,n-4,n+9,n-9].filter(v=>v>0&&v<4000);
  return r()<.5?{q:big32(rom32(n)+' = ?'),...op32(r,n,C)}:{q:big32(n+' = ?'),...op32(r,n,C,v=>rom32(v))}}});
race32({k:'seq',n:'Số tiếp theo',e:'🔢',lv:1,desc:'Nhìn dãy số, tìm số tiếp theo (cộng đều, nhân đều, bình phương, Fibonacci, xen kẽ…)',gen(r,lv){const T=lv===1?['ar','ar','geo']:lv===2?['ar','geo','sq','fib','alt']:['geo','sq','fib','alt','tri','ar2'];const t=pk32(r,T);let L=[];
  if(t==='ar'){const a=ri32(r,1,30),d=ri32(r,2,lv===1?9:15)*(lv>1&&r()<.3?-1:1);for(let i=0;i<6;i++)L.push(a+d*i)}
  else if(t==='geo'){const a=ri32(r,1,5),q=pk32(r,lv===1?[2]:[2,3]);for(let i=0;i<6;i++)L.push(a*q**i)}
  else if(t==='sq'){const a=ri32(r,1,8);for(let i=0;i<6;i++)L.push((a+i)**2)}
  else if(t==='fib'){L=[ri32(r,1,5),ri32(r,1,6)];while(L.length<6)L.push(L[L.length-1]+L[L.length-2])}
  else if(t==='alt'){const a=ri32(r,10,40),u=ri32(r,3,9),v=ri32(r,1,u-1);L=[a];for(let i=1;i<6;i++)L.push(L[i-1]+(i%2?u:-v))}
  else if(t==='tri'){const a=ri32(r,0,5);for(let i=0;i<6;i++)L.push(((a+i)*(a+i+1))/2)}
  else {const a=ri32(r,1,10),d=ri32(r,1,4);L=[a];for(let i=1;i<6;i++)L.push(L[i-1]+d*i)}
  const x=L.pop(),dd=Math.abs(L[4]-L[3])||1;return {q:big32(L.join(', ')+', ?'),...op32(r,x,[x+1,x-1,x+2,x-2,x+dd,x-dd,L[4]+(L[4]-L[3])*2,x+10].filter(v=>v!==x),v=>vn32(v))}}});
const isP32=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
race32({k:'prime',n:'Số nguyên tố?',e:'🔍',lv:1,desc:'Số này có phải số nguyên tố (chỉ chia hết cho 1 và chính nó) không?',gen(r,lv){const want=r()<.5,lo=lv===3?100:2,hi=lv===1?50:lv===2?150:400;let n;do{n=ri32(r,lo,hi)}while(isP32(n)!==want||(!want&&lv>1&&n%2===0&&r()<.7));
  return {q:big32(n),o:['✅ Là số nguyên tố','❌ Không phải'],a:want?0:1}}});
race32({k:'frac',n:'Phân số lớn hơn',e:'🍕',lv:1,desc:'So sánh hai phân số: phân số nào lớn hơn, hay bằng nhau?',gen(r,lv){const M=lv===1?6:lv===2?10:15;let a=ri32(r,1,M-1),b=ri32(r,a+1,M),c,d;
  if(r()<.18){const m=ri32(r,2,4);c=a*m;d=b*m}else{do{c=ri32(r,1,M-1);d=ri32(r,c+1,M)}while(a*d===b*c)}const v=a*d-b*c;return {q:big32(`${a}/${b} &nbsp;?&nbsp; ${c}/${d}`),o:[`${a}/${b} lớn hơn`,`${c}/${d} lớn hơn`,'Bằng nhau'],a:v>0?0:v<0?1:2,wide:1}}});
race32({k:'pct',n:'Phần trăm nhanh',e:'💯',lv:1,desc:'Tính phần trăm của một số',gen(r,lv){const p=pk32(r,lv===1?[10,20,25,50]:lv===2?[5,10,15,20,25,30,40,50,75]:[5,15,30,35,45,60,75,80,90]),n=ri32(r,1,lv===3?40:15)*20,x=p*n/100;
  return {q:big32(`${p}% của ${vn32(n)} = ?`),...op32(r,x,[x*2,x/2,x+n/10,x-n/10,x+5,x-5,n*p/10,x+1].filter(v=>v>0&&Number.isInteger(v)),vn32)}}});
const UN32=[['m','cm',100],['km','m',1000],['kg','g',1000],['tấn','kg',1000],['giờ','phút',60],['phút','giây',60],['lít','ml',1000],['dm','cm',10],['ngày','giờ',24],['tuần','ngày',7],['thế kỷ','năm',100],['tạ','kg',100],['yến','kg',10]];
race32({k:'unit',n:'Đổi đơn vị',e:'📏',lv:1,desc:'Đổi độ dài, khối lượng, thời gian, dung tích',gen(r,lv){const [u1,u2,f]=pk32(r,UN32);let v,x,q;
  if(lv>1&&r()<.45){const k=ri32(r,1,lv===3?30:9);q=`${vn32(k*f)} ${u2} = ? ${u1}`;x=k;return {q:big32(q),...op32(r,x,[x*10,x+1,x-1,x*f,x+2,Math.max(1,Math.round(x/10))].filter(t=>t>0&&t!==x),v=>vn32(v))}}
  v=lv===1?ri32(r,1,9):(f%2===0&&r()<.4?ri32(r,1,19)+.5:ri32(r,1,lv===3?99:20));x=Math.round(v*f*10)/10;q=`${vn32(v)} ${u1} = ? ${u2}`;
  return {q:big32(q),...op32(r,x,[x*10,x/10,x+f,x-f,v*(f===60?100:60),x+1,x*2].filter(t=>t>0&&t!==x).map(t=>Math.round(t*10)/10),v=>vn32(v))}}});
function clk32(h,m){const ha=(h%12)*30+m*.5,ma=m*6,hd=(a,l,w,c)=>`<line x1="50" y1="50" x2="${50+Math.sin(a*Math.PI/180)*l}" y2="${50-Math.cos(a*Math.PI/180)*l}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 100 100" width="150" height="150"><circle cx="50" cy="50" r="47" fill="#fff" stroke="#2b1a30" stroke-width="3"/>${[...Array(12)].map((_,i)=>{const a=i*30*Math.PI/180;return `<text x="${50+Math.sin(a)*37}" y="${54+-Math.cos(a)*37}" font-size="9" font-weight="700" text-anchor="middle" fill="#2b1a30">${i||12}</text>`}).join('')}${hd(ha,24,4.5,'#2b1a30')}${hd(ma,36,2.8,'#e0446c')}<circle cx="50" cy="50" r="3" fill="#2b1a30"/></svg>`}
const hm32=(h,m)=>`${h}:${String(m).padStart(2,'0')}`;
race32({k:'clock',n:'Đọc đồng hồ',e:'🕰️',lv:1,desc:'Nhìn kim đồng hồ, chọn đúng giờ (kim ngắn chỉ giờ, kim dài màu hồng chỉ phút)',gen(r,lv){const h=ri32(r,1,12),m=lv===1?pk32(r,[0,15,30,45]):lv===2?ri32(r,0,11)*5:ri32(r,0,59),ans=hm32(h,m);
  const C=[hm32(h%12+1,m),hm32((h+10)%12+1,m),hm32(h,(m+5)%60),hm32(h,(m+55)%60),hm32(Math.max(1,Math.round(m/5))||12,(h*5)%60),hm32(h,(m+30)%60)];return {q:clk32(h,m),...op32(r,ans,C)}}});
const DOW32=['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];
race32({k:'wday',n:'Hôm đó thứ mấy?',e:'📅',lv:1,desc:'Tính thứ trong tuần: Dễ & Vừa là “hôm nay thứ…, N ngày nữa là thứ mấy”, Khó là một ngày cụ thể trong lịch',gen(r,lv){let q,x;
  if(lv<3){const t=ri32(r,0,6),n=ri32(r,lv===1?2:10,lv===1?14:120);q=`Hôm nay là <b>${DOW32[t]}</b>.<br>${n} ngày nữa là thứ mấy?`;x=(t+n)%7}
  else{const y=ri32(r,2020,2030),mo=ri32(r,1,12),dd=ri32(r,1,28);x=new Date(y,mo-1,dd).getDay();q=`Ngày <b>${dd}/${mo}/${y}</b> là thứ mấy?`}
  return {q:`<div class="rc32-txt">${q}</div>`,...op32(r,x,[0,1,2,3,4,5,6],v=>DOW32[v])}}});
race32({k:'bin',n:'Số nhị phân',e:'💻',lv:1,desc:'Đổi số nhị phân (hệ 2) ra số thường',gen(r,lv){const n=ri32(r,1,lv===1?15:lv===2?63:255),C=[n^1,n^2,n^4,n^8,n+1,n-1,n*2,n>>1].filter(v=>v>0&&v!==n);return {q:big32(n.toString(2)+'<sub>(2)</sub>'),...op32(r,n,C)}}});
race32({k:'miss',n:'Tìm số còn thiếu',e:'🟰',lv:1,desc:'Điền số vào dấu ? cho phép tính đúng',gen(r,lv){const t=pk32(r,lv===1?['+','-']:['+','-','x','x2']);let q,x;
  if(t==='+'){const a=ri32(r,2,lv*30),b=ri32(r,2,lv*30);q=`${a} + ? = ${a+b}`;x=b}else if(t==='-'){const c=ri32(r,1,lv*25),b=ri32(r,2,lv*25);q=`? − ${b} = ${c}`;x=b+c}
  else if(t==='x'){const a=ri32(r,2,9),b=ri32(r,2,lv===3?19:9);q=`${a} × ? = ${a*b}`;x=b}else{const a=ri32(r,2,9),b=ri32(r,2,12);q=`? : ${a} = ${b}`;x=a*b}
  return {q:big32(q),...op32(r,x,nr32(x,1).concat(nr32(x,10)).filter(v=>v>0))}}});
race32({k:'sq',n:'Bình phương & căn',e:'🔲',lv:1,desc:'Tính bình phương, căn bậc hai (và lập phương ở mức Khó)',gen(r,lv){const t=lv===1?'s':pk32(r,lv===2?['s','r']:['s','r','c']),n=ri32(r,lv===1?1:2,lv===1?12:lv===2?20:30);let q,x;
  if(t==='s'){q=`${n}² = ?`;x=n*n}else if(t==='r'){q=`√${n*n} = ?`;x=n}else{const m=ri32(r,2,10);q=`${m}³ = ?`;x=m**3}
  return {q:big32(q),...op32(r,x,[x+1,x-1,x+2*n,x-2*n,x+10,x-10,x*2,n*2,n+1,n-1].filter(v=>v>0&&v!==x))}}});
race32({k:'big',n:'Số nào lớn nhất?',e:'📊',lv:1,desc:'Chọn số lớn nhất trong bốn số (số thập phân viết dấu phẩy như sách Việt Nam)',gen(r,lv){let L;
  if(lv===1){const b=ri32(r,100,900);L=[b,b+ri32(r,1,9)*10,b+ri32(r,1,99),b-ri32(r,1,50)]}
  else if(lv===2){const i=ri32(r,1,20);L=[i+ri32(r,1,9)/10,i+ri32(r,10,99)/100,i+ri32(r,1,9)/10,i+ri32(r,1,9)/100]}
  else{const i=ri32(r,1,9),d=[ri32(r,1,9),ri32(r,0,9),ri32(r,1,9)];L=[i+(d[0]*100+d[1]*10+d[2])/1000,i+(d[0]*10+d[2])/100,i+(d[2]*100+d[1]*10+d[0])/1000,i+d[0]/10]}
  L=[...new Set(L.map(v=>Math.round(v*1000)/1000))];let g=0;while(L.length<4&&g++<50){const v=Math.round((Math.max(...L)-ri32(r,1,90)/(lv===1?1:100))*1000)/1000;if(v>0&&!L.includes(v))L.push(v)}const mx=Math.max(...L),o=sh32(L,r);return {q:big32('Số lớn nhất?'),o:o.map(vn32),a:o.indexOf(mx)}}});
race32({k:'round',n:'Làm tròn số',e:'🎯',lv:1,desc:'Làm tròn số đến hàng chục, trăm, nghìn hoặc phần mười',gen(r,lv){let n,u,x,lab;
  const T=lv===1?[[10,'chục']]:lv===2?[[10,'chục'],[100,'trăm'],[1000,'nghìn']]:[[100,'trăm'],[1000,'nghìn'],[.1,'phần mười']];[u,lab]=pk32(r,T);
  do{n=u<1?ri32(r,1000,99999)/1000:ri32(r,u*2,u*99)+ri32(r,0,u-1)}while(u<1?Math.round(n*100)%10===5:Math.floor((n%u)/(u/10))===5);
  x=u<1?Math.round(n*10)/10:Math.round(n/u)*u;const C=u<1?[x+.1,x-.1,x+.2,x-.2,Math.floor(n*10)/10===x?Math.ceil(n*10)/10:Math.floor(n*10)/10,Math.round(n)]:[x+u,x-u,Math.floor(n/u)*u===x?Math.ceil(n/u)*u:Math.floor(n/u)*u,Math.round(n/(u*10))*u*10,x+2*u,x-2*u];
  return {q:big32(`Làm tròn ${vn32(n)}<br><small>đến hàng ${lab}</small>`),...op32(r,x,C.map(v=>Math.round(v*10)/10).filter(v=>v>0),vn32)}}});
race32({k:'area',n:'Chu vi & diện tích',e:'📐',lv:1,desc:'Tính chu vi, diện tích hình vuông, chữ nhật, tam giác',gen(r,lv){const t=pk32(r,lv===1?['sq','rc']:['sq','rc','tr']),wantA=r()<.5;let a=ri32(r,2,lv===3?30:12),b=ri32(r,2,lv===3?25:10),q,x,un=pk32(r,['cm','m']);
  if(t==='sq'){q=`Hình vuông cạnh ${a} ${un}`;x=wantA?a*a:4*a}else if(t==='rc'){if(a===b)b++;q=`Hình chữ nhật dài ${Math.max(a,b)} ${un}, rộng ${Math.min(a,b)} ${un}`;x=wantA?a*b:2*(a+b)}
  else{if(a*b%2)a++;q=`Tam giác đáy ${a} ${un}, chiều cao ${b} ${un}`;x=a*b/2;return {q:`<div class="rc32-txt">${q}<br><b>Diện tích = ?</b></div>`,...op32(r,x,[a*b,x+a,x-b,a+b,x+2,x-2,x+1,x-1,x*2,x+10].filter(v=>v>0),v=>v+' '+un+'²')}}
  const C=wantA?[x+a,x-a,2*(a+b),4*a,x+b,x*2]:[a*b,a*a,x+2,x-2,a+b,x*2];return {q:`<div class="rc32-txt">${q}<br><b>${wantA?'Diện tích':'Chu vi'} = ?</b></div>`,...op32(r,x,C.filter(v=>v>0),v=>v+' '+un+(wantA?'²':''))}}});
const DIC32=['⚀','⚁','⚂','⚃','⚄','⚅'];
race32({k:'dice',n:'Tổng xúc xắc',e:'🎲',lv:1,desc:'Cộng nhanh số chấm trên các viên xúc xắc',gen(r,lv){const n=lv===1?2:lv===2?ri32(r,3,4):ri32(r,5,6),D=[...Array(n)].map(()=>ri32(r,1,6)),x=D.reduce((a,b)=>a+b,0);
  return {q:`<div class="rc32-dice">${D.map(v=>DIC32[v-1]).join('')}</div>`,...op32(r,x,nr32(x,1))}}});
const NOTE32=[1000,2000,5000,10000,20000,50000,100000,200000,500000];
race32({k:'money',n:'Đếm tiền',e:'💵',lv:1,desc:'Cộng các tờ tiền Việt Nam (đồng)',gen(r,lv){const n=lv===1?ri32(r,2,3):lv===2?ri32(r,3,4):ri32(r,4,6),pool=NOTE32.slice(0,lv===1?5:lv===2?7:9),N=[...Array(n)].map(()=>pk32(r,pool)).sort((a,b)=>b-a),x=N.reduce((a,b)=>a+b,0);
  return {q:`<div class="rc32-notes">${N.map(v=>`<span class="n${v}">${vn32(v)}</span>`).join('')}</div>`,...op32(r,x,[x+1000,x-1000,x+5000,x-5000,x+10000,x-10000,x+N[0],x-N[n-1]].filter(v=>v>0),v=>vn32(v)+' đ')}}});
race32({k:'tadd',n:'Cộng giờ',e:'⏰',lv:1,desc:'Bây giờ là … giờ, thêm … phút nữa là mấy giờ? (đồng hồ 24 giờ)',gen(r,lv){const h=ri32(r,0,23),m=ri32(r,0,11)*5,d=ri32(r,1,lv===1?11:lv===2?30:120)*5,t=(h*60+m+d)%1440,f=v=>{v=((v%1440)+1440)%1440;return `${String(Math.floor(v/60)).padStart(2,'0')}:${String(v%60).padStart(2,'0')}`};
  return {q:`<div class="rc32-txt"><b>${f(h*60+m)}</b> + ${d>=60?Math.floor(d/60)+' giờ '+(d%60?d%60+' phút':''):d+' phút'}<br>= ?</div>`,...op32(r,t,[t+5,t-5,t+10,t-10,t+60,t-60,t+30],f)}}});
const AB32='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
race32({k:'abc',n:'Bảng chữ cái',e:'🔠',lv:1,desc:'Thứ tự chữ cái tiếng Anh (26 chữ): chữ thứ mấy, đứng trước/sau chữ nào',gen(r,lv){const t=pk32(r,lv===1?['n','after']:lv===2?['n','after','before']:['pos','after2','before']),i=ri32(r,2,23);let q,x,C;
  if(t==='n'){q=`Chữ cái thứ <b>${i+1}</b> là?`;x=AB32[i];C=[AB32[i-1],AB32[i+1],AB32[i+2],AB32[i-2]]}else if(t==='after'){q=`Chữ đứng ngay SAU <b>${AB32[i]}</b>?`;x=AB32[i+1];C=[AB32[i-1],AB32[i+2],AB32[i]]}
  else if(t==='after2'){q=`Chữ đứng SAU <b>${AB32[i-2]}</b> hai bậc?`;x=AB32[i];C=[AB32[i-1],AB32[i+1],AB32[i-3]]}else if(t==='before'){q=`Chữ đứng ngay TRƯỚC <b>${AB32[i]}</b>?`;x=AB32[i-1];C=[AB32[i+1],AB32[i-2],AB32[i]]}
  else{q=`<b>${AB32[i]}</b> là chữ cái thứ mấy?`;x=i+1;C=[i,i+2,i+3,i-1]}C=C.concat(typeof x==='number'?[x+4,x-4,x+5]:[AB32[(i+3)%26],AB32[(i+21)%26],AB32[(i+5)%26],AB32[(i+19)%26]]);return {q:`<div class="rc32-txt">${q}</div>`,...op32(r,x,C.filter(v=>v!==undefined&&(typeof v!=='number'||v>0)))}}});
const DIR32=['Bắc','Đông','Nam','Tây'];
race32({k:'turn',n:'Rẽ hướng nào?',e:'🧭',lv:1,desc:'Đang quay mặt về một hướng, làm theo các lệnh rẽ — cuối cùng nhìn về hướng nào?',gen(r,lv){let d=ri32(r,0,3);const s0=d,n=lv===1?2:lv===2?ri32(r,3,4):ri32(r,5,7),T=[];for(let i=0;i<n;i++){const t=pk32(r,lv===1?[1,-1]:[1,-1,2]);T.push(t);d=(d+t+4)%4}
  return {q:`<div class="rc32-txt">Quay mặt về <b>${DIR32[s0]}</b>, rồi:<br>${T.map(t=>t===1?'↪️ rẽ phải':t===-1?'↩️ rẽ trái':'🔄 quay đầu').join(' → ')}</div>`,o:DIR32.slice(),a:d}}});

/* ---------- 14–24: kiến thức & ngôn ngữ ---------- */
const EN32=[['🍎','apple'],['🍌','banana'],['🍇','grapes'],['🍊','orange'],['🍓','strawberry'],['🍉','watermelon'],['🍍','pineapple'],['🥕','carrot'],['🐶','dog'],['🐱','cat'],['🐟','fish'],['🐦','bird'],['🐘','elephant'],['🦁','lion'],['🐯','tiger'],['🐰','rabbit'],['🐢','turtle'],['🐍','snake'],['🐴','horse'],['🐮','cow'],['🐷','pig'],['🏠','house'],['🚗','car'],['🚲','bicycle'],['✈️','airplane'],['🌞','sun'],['🌙','moon'],['⭐','star'],['❄️','snow'],['📚','books'],['✏️','pencil'],['⌚','watch'],['📱','phone'],['🔑','key'],['🌳','tree'],['🌸','flower'],['🎂','cake'],['☕','coffee'],['🥛','milk'],['🍞','bread'],['🥚','egg'],['🧀','cheese'],['🎁','gift'],['👓','glasses'],['🐻','bear'],['🐵','monkey'],['🦆','duck'],['🐔','chicken'],['🍋','lemon'],['🚌','bus'],['🚢','ship'],['⚽','ball'],['🪑','chair'],['🛏️','bed'],['🚪','door'],['☂️','umbrella']];
race32({k:'en',n:'Từ vựng tiếng Anh',e:'🔤',desc:'Nhìn hình đoán từ tiếng Anh (hoặc ngược lại)',gen(r){const i=ri32(r,0,EN32.length-1),[e,w]=EN32[i],C=sh32(EN32.filter((_,j)=>j!==i),r).slice(0,8);
  return r()<.6?{q:big32(e),...op32(r,w,C.map(c=>c[1]))}:{q:big32(w),...op32(r,e,C.map(c=>c[0]))}}});
const AN32=[['to','nhỏ'],['cao','thấp'],['dài','ngắn'],['nóng','lạnh'],['nhanh','chậm'],['vui','buồn'],['mới','cũ'],['sáng','tối'],['giàu','nghèo'],['khỏe','yếu'],['sạch','bẩn'],['béo','gầy'],['đắt','rẻ'],['xa','gần'],['trước','sau'],['trên','dưới'],['mở','đóng'],['khó','dễ'],['cứng','mềm'],['ướt','khô'],['thắng','thua'],['đúng','sai'],['nặng','nhẹ'],['rộng','hẹp'],['ngọt','đắng'],['già','trẻ'],['thức','ngủ'],['vào','ra'],['mua','bán'],['yêu','ghét'],['đầu','cuối'],['ồn ào','yên tĩnh'],['siêng năng','lười biếng'],['dũng cảm','nhút nhát'],['sâu','nông'],['đầy','vơi']];
race32({k:'anto',n:'Từ trái nghĩa',e:'↔️',desc:'Chọn từ có nghĩa trái ngược',gen(r){const i=ri32(r,0,AN32.length-1),f=r()<.5,[a,b]=f?AN32[i]:[AN32[i][1],AN32[i][0]],C=sh32(AN32.filter((_,j)=>j!==i),r).slice(0,6).map(p=>p[r()<.5?0:1]);
  return {q:`<div class="rc32-txt">Trái nghĩa với<br><b class="rc32-w">${a}</b></div>`,...op32(r,b,C)}}});
const PL32=['Sao Thủy','Sao Kim','Trái Đất','Sao Hỏa','Sao Mộc','Sao Thổ','Sao Thiên Vương','Sao Hải Vương'];
const PLQ32=[['Hành tinh lớn nhất Hệ Mặt Trời?','Sao Mộc'],['Hành tinh nhỏ nhất Hệ Mặt Trời?','Sao Thủy'],['Hành tinh gần Mặt Trời nhất?','Sao Thủy'],['Hành tinh xa Mặt Trời nhất?','Sao Hải Vương'],['Hành tinh có vành đai nổi bật nhất?','Sao Thổ'],['Hành tinh được gọi là “hành tinh đỏ”?','Sao Hỏa'],['Hành tinh nóng nhất (bề mặt)?','Sao Kim'],['Hành tinh duy nhất đã biết có sự sống?','Trái Đất'],['Hành tinh sáng nhất trên bầu trời đêm (sau Mặt Trăng), còn gọi là sao Hôm, sao Mai?','Sao Kim']];
race32({k:'planet',n:'Hệ Mặt Trời',e:'🪐',desc:'Câu hỏi về 8 hành tinh của Hệ Mặt Trời',gen(r){if(r()<.5){const k=ri32(r,0,7);return {q:`<div class="rc32-txt">Hành tinh thứ <b>${k+1}</b> tính từ Mặt Trời?</div>`,...op32(r,PL32[k],PL32)}}const [q,x]=pk32(r,PLQ32);return {q:`<div class="rc32-txt">${q}</div>`,...op32(r,x,PL32)}}});
const PG32=[[3,'tam giác','🔺'],[4,'tứ giác','🔷'],[5,'ngũ giác','⬟'],[6,'lục giác','⬢'],[7,'thất giác','7️⃣'],[8,'bát giác','🛑'],[9,'cửu giác','9️⃣'],[10,'thập giác','🔟']];
race32({k:'poly',n:'Hình mấy cạnh?',e:'🔷',desc:'Tên gọi các hình đa giác theo số cạnh',gen(r){const i=ri32(r,0,PG32.length-1),[n,nm]=PG32[i];return r()<.5?{q:`<div class="rc32-txt">Hình <b>${nm}</b> có mấy cạnh?</div>`,...op32(r,n,PG32.map(p=>p[0]))}:{q:`<div class="rc32-txt">Hình có <b>${n}</b> cạnh gọi là?</div>`,...op32(r,nm,PG32.map(p=>p[1]))}}});
const FL32=[['🇻🇳','Việt Nam','Hà Nội'],['🇯🇵','Nhật Bản','Tokyo'],['🇰🇷','Hàn Quốc','Seoul'],['🇫🇷','Pháp','Paris'],['🇩🇪','Đức','Berlin'],['🇮🇹','Ý','Rome'],['🇪🇸','Tây Ban Nha','Madrid'],['🇬🇧','Anh','London'],['🇺🇸','Mỹ','Washington, D.C.'],['🇨🇦','Canada','Ottawa'],['🇧🇷','Brazil','Brasília'],['🇦🇷','Argentina','Buenos Aires'],['🇦🇺','Úc','Canberra'],['🇨🇳','Trung Quốc','Bắc Kinh'],['🇮🇳','Ấn Độ','New Delhi'],['🇹🇭','Thái Lan','Bangkok'],['🇱🇦','Lào','Viêng Chăn'],['🇰🇭','Campuchia','Phnôm Pênh'],['🇸🇬','Singapore','Singapore'],['🇲🇾','Malaysia','Kuala Lumpur'],['🇵🇭','Philippines','Manila'],['🇷🇺','Nga','Moskva'],['🇲🇽','Mexico','Thành phố Mexico'],['🇪🇬','Ai Cập','Cairo'],['🇸🇪','Thụy Điển','Stockholm'],['🇨🇺','Cuba','La Habana'],['🇵🇹','Bồ Đào Nha','Lisbon'],['🇬🇷','Hy Lạp','Athens'],['🇳🇴','Na Uy','Oslo'],['🇫🇮','Phần Lan','Helsinki'],['🇵🇱','Ba Lan','Warszawa'],['🇦🇹','Áo','Viên']];
race32({k:'flag',n:'Đoán quốc kỳ',e:'🏳️',desc:'Nhìn lá cờ đoán tên nước (hoặc ngược lại)',gen(r){const i=ri32(r,0,FL32.length-1),[f,n]=FL32[i],C=sh32(FL32.filter((_,j)=>j!==i),r).slice(0,8);return r()<.65?{q:`<div class="rc32-flag">${f}</div>`,...op32(r,n,C.map(c=>c[1]))}:{q:big32(n),...op32(r,f,C.map(c=>c[0]))}}});
race32({k:'cap',n:'Thủ đô các nước',e:'🏙️',desc:'Chọn đúng thủ đô của mỗi nước',gen(r){const L=FL32.filter(c=>c[2]!==c[1]),i=ri32(r,0,L.length-1),[f,n,c]=L[i];return {q:`<div class="rc32-txt"><span style="font-size:40px">${f}</span><br>Thủ đô của <b>${n}</b>?</div>`,...op32(r,c,sh32(L.filter((_,j)=>j!==i),r).slice(0,8).map(x=>x[2]))}}});
const SO32=[['🐶','gâu gâu'],['🐱','meo meo'],['🐮','ụm bò'],['🐓','ò ó o'],['🐷','ụt ịt'],['🦆','cạp cạp'],['🐸','ộp ộp'],['🐐','be be'],['🐭','chít chít'],['🦟','vo ve'],['🐴','hí hí'],['🐥','chiếp chiếp']];
race32({k:'sound',n:'Con gì kêu thế?',e:'🐮',desc:'Ghép con vật với tiếng kêu quen thuộc trong tiếng Việt',gen(r){const i=ri32(r,0,SO32.length-1),[e,s]=SO32[i],C=SO32.filter((_,j)=>j!==i);return r()<.5?{q:`<div class="rc32-txt">Con nào kêu<br><b class="rc32-w">“${s}”</b>?</div>`,...op32(r,e,C.map(c=>c[0]))}:{q:big32(e),...op32(r,s,C.map(c=>c[1]))}}});
const CL32=[['red','đỏ','#e63946'],['blue','xanh dương','#1d4ed8'],['green','xanh lá','#2a9d4a'],['yellow','vàng','#ffd60a'],['orange','cam','#fb8500'],['purple','tím','#7b2cbf'],['pink','hồng','#ff70a6'],['black','đen','#111'],['white','trắng','#fff'],['brown','nâu','#7f5539'],['gray','xám','#8d99ae']];
race32({k:'color',n:'Màu sắc tiếng Anh',e:'🎨',desc:'Nhìn màu hoặc tên màu tiếng Việt, chọn từ tiếng Anh đúng',gen(r){const i=ri32(r,0,CL32.length-1),[en,vi,c]=CL32[i],C=CL32.filter((_,j)=>j!==i).map(x=>x[0]);
  return {q:r()<.5?`<div class="rc32-sw" style="background:${c}"></div>`:`<div class="rc32-txt">Màu <b>${vi}</b> tiếng Anh là?</div>`,...op32(r,en,C)}}});
const N1_32=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'],N10_32=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
function nw32(n){if(n<20)return N1_32[n];if(n<100)return N10_32[Math.floor(n/10)]+(n%10?'-'+N1_32[n%10]:'');return N1_32[Math.floor(n/100)]+' hundred'+(n%100?' '+nw32(n%100):'')}
race32({k:'num',n:'Số đếm tiếng Anh',e:'🔢',lv:1,desc:'Đọc số bằng tiếng Anh: Dễ 0–20, Vừa 21–99, Khó 100–999',gen(r,lv){const n=lv===1?ri32(r,0,20):lv===2?ri32(r,21,99):ri32(r,100,999),C=[n+1,n-1,n+10,n-10,(n%10)*10+Math.floor(n/10)%10,n+100,n-100,n+2].filter(v=>v>=0&&v<1000&&v!==n);
  return r()<.5?{q:`<div class="rc32-txt"><b class="rc32-w">${nw32(n)}</b></div>`,...op32(r,n,C)}:{q:big32(n),...op32(r,n,C,nw32),wide:1}}});
const MO32=['January','February','March','April','May','June','July','August','September','October','November','December'],WD32=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
race32({k:'month',n:'Tháng & thứ tiếng Anh',e:'🗓️',desc:'Tên các tháng và các thứ trong tuần bằng tiếng Anh',gen(r){if(r()<.6){const i=ri32(r,0,11);return r()<.5?{q:big32(MO32[i]),...op32(r,i,[...Array(12).keys()],v=>'Tháng '+(v+1))}:{q:big32('Tháng '+(i+1)),...op32(r,MO32[i],MO32)}}
  const i=ri32(r,0,6);return r()<.5?{q:big32(WD32[i]),...op32(r,i,[0,1,2,3,4,5,6],v=>DOW32[v])}:{q:big32(DOW32[i]),...op32(r,WD32[i],WD32)}}});
race32({k:'oddeven',n:'Chẵn hay lẻ?',e:'⚖️',lv:1,desc:'Kết quả phép tính là số chẵn hay số lẻ? (nghĩ nhanh, không cần tính hết)',gen(r,lv){const a=ri32(r,10,lv===3?9999:lv===2?999:99),b=ri32(r,10,lv===3?9999:lv===2?999:99),t=pk32(r,lv===1?['+']:['+','×','−']);
  const x=t==='+'?a+b:t==='×'?a*b:Math.abs(a-b);return {q:big32(t==='−'?`${Math.max(a,b)} − ${Math.min(a,b)}`:`${a} ${t} ${b}`),o:['Chẵn','Lẻ'],a:x%2}}});

/* ================= B) 🪨 Bốc sỏi & toán chiến thuật (theo lượt) ================= */
const tn32=(s,me)=>s.win?'':(s.turn===me&&!AR.local?'👉 Đến lượt bạn':AR.local?`👉 Lượt ${arNm(s.turn)}`:`⏳ Lượt của ${arNm(s.turn)}`);
const lm32=s=>s.lm?`<div class="mu sm">${esc(arNm(s.lm.w))} vừa ${s.lm.t}</div>`:'';
function pile32(d){arReg({k:'n32_'+d.k,n:d.n,e:d.e,cat:'mind',desc:d.desc,dims:d.dims,
  init:(p,r,a,b)=>({n:p.n,pl:[a,b],turn:a,win:'',tk:{[a]:0,[b]:0},lm:null,tot:0}),
  act(s,a,w){if(!arMy(s,w))return null;const k=a.k|0,L=d.moves(s,AR.p);if(!L.includes(k))return null;s=arCl(s);s.n-=k;s.tot+=k;s.tk[w]+=k;s.lm={w,t:d.up?`cộng ${k} → ${s.tot}`:`lấy ${k}`};
    if(s.n<=0){d.end(s,w);return s}s.turn=arOth(s,w);return s},
  msg:(s,me)=>tn32(s,me)+(d.info?' · '+d.info(s):''),
  view(el,s,me,p){const my=arMy(s,me),L=d.moves(s,p);
    el.innerHTML=`<div class="pl32">${d.up?`<div class="pl32-up"><b>${s.tot}</b><small>/ ${s.tot+s.n}</small></div>`:`<div class="pl32-st">${(d.ic||'🪨').repeat(Math.min(s.n,60))}</div><div class="mu sm">Còn <b>${s.n}</b></div>`}
      ${lm32(s)}<div class="pl32-b">${d.all(p).map(k=>`<button class="btn ${L.includes(k)&&my?'':'ghost'}" data-k="${k}" ${L.includes(k)&&(my||AR.local)&&!s.win?'':'disabled'}>${d.up?'+':'Lấy '}${k}</button>`).join('')}</div>${d.foot?d.foot(s,me):''}</div>`;
    el.querySelectorAll('[data-k]').forEach(x=>x.onclick=()=>arAct({k:+x.dataset.k}))}})}
const rng1=(m,n)=>[...Array(Math.min(m,n))].map((_,i)=>i+1);
pile32({k:'flag',n:'Cướp cờ',e:'🚩',ic:'🚩',desc:'Trên bàn có một dãy lá cờ. Mỗi lượt lấy từ 1 đến 3 (hoặc 4) lá. Ai lấy được lá cờ CUỐI CÙNG thì thắng — hãy tính trước để dồn người ấy vào thế bí!',
  dims:[{k:'n',l:'Số lá cờ',o:[[21,'21 lá'],[31,'31 lá'],[41,'41 lá']]},{k:'m',l:'Mỗi lượt lấy',o:[[3,'1–3 lá'],[4,'1–4 lá']]}],moves:(s,p)=>rng1(p.m,s.n),all:p=>rng1(p.m,9),end:(s,w)=>arWin(s,w)});
pile32({k:'mis',n:'Sỏi cuối thua',e:'🪨',desc:'Mỗi lượt bốc 1–3 viên sỏi. Ai phải bốc viên sỏi CUỐI CÙNG thì THUA (ngược với Cướp cờ).',
  dims:[{k:'n',l:'Số viên',o:[[15,'15 viên'],[23,'23 viên'],[33,'33 viên']]}],moves:(s)=>rng1(3,s.n),all:()=>[1,2,3],end:(s,w)=>arWin(s,arOth(s,w))});
pile32({k:'s134',n:'Bốc 1-3-4',e:'🎰',ic:'🍬',desc:'Mỗi lượt chỉ được bốc đúng 1, 3 hoặc 4 viên kẹo (không được bốc 2). Ai bốc viên cuối cùng thắng.',
  dims:[{k:'n',l:'Số viên',o:[[20,'20 viên'],[30,'30 viên'],[45,'45 viên']]}],moves:(s)=>[1,3,4].filter(k=>k<=s.n),all:()=>[1,3,4],end:(s,w)=>arWin(s,w)});
pile32({k:'even',n:'Sỏi chẵn thắng',e:'🫘',ic:'🫘',desc:'Mỗi lượt bốc 1–3 hạt đậu và giữ lại. Khi bốc hết, ai đang giữ SỐ CHẴN hạt đậu thì thắng (tổng số hạt lẻ nên luôn có người thắng).',
  dims:[{k:'n',l:'Số hạt',o:[[15,'15 hạt'],[27,'27 hạt']]}],moves:(s)=>rng1(3,s.n),all:()=>[1,2,3],info:s=>`${arNm(s.pl[0])} giữ ${s.tk[s.pl[0]]} · ${arNm(s.pl[1])} giữ ${s.tk[s.pl[1]]}`,end:(s)=>arWin(s,s.tk[s.pl[0]]%2===0?s.pl[0]:s.pl[1])});
/* Hai đống Wythoff */
arReg({k:'n32_wyth',n:'Hai đống vàng',e:'🏰',cat:'mind',desc:'Có hai đống đồng vàng. Mỗi lượt: lấy bao nhiêu tuỳ ý từ MỘT đống, HOẶC lấy cùng một số lượng từ CẢ HAI đống. Ai lấy đồng vàng cuối cùng thắng. Chạm vào một đồng xu để lấy từ đó tới cuối đống.',
  dims:[{k:'m',l:'Cỡ đống',o:[[8,'Tới 8'],[12,'Tới 12'],[16,'Tới 16']]}],init:(p,r,a,b)=>{let x=ri32(r,3,p.m),y=ri32(r,3,p.m);if(x===y)y=Math.max(1,y-1);return {h:[x,y],pl:[a,b],turn:a,win:'',lm:null}},
  act(s,a,w){if(!arMy(s,w))return null;const k=a.k|0,P=a.p;if(k<1)return null;if(P===2){if(k>Math.min(...s.h))return null}else if(!(P===0||P===1)||k>s.h[P])return null;s=arCl(s);
    if(P===2){s.h[0]-=k;s.h[1]-=k}else s.h[P]-=k;s.lm={w,t:`lấy ${k} ${P===2?'ở cả hai đống':'ở đống '+(P+1)}`};if(!s.h[0]&&!s.h[1]){arWin(s,w);return s}s.turn=arOth(s,w);return s},msg:tn32,
  view(el,s,me){const my=arMy(s,me)||AR.local,both=!!AR.w32;el.innerHTML=`<div class="pl32">${s.h.map((n,p)=>`<div class="pl32-row"><small>Đống ${p+1}</small>${[...Array(n)].map((_,j)=>`<button class="pl32-c" data-p="${p}" data-j="${j}" ${my&&!s.win?'':'disabled'}>🪙</button>`).join('')||'<span class="mu sm">trống</span>'}</div>`).join('')}
    ${lm32(s)}<label class="row sm"><input type="checkbox" id="wy32" ${both?'checked':''} style="width:auto"> Lấy CÙNG lúc ở cả hai đống</label></div>`;
    el.querySelector('#wy32').onchange=e=>{AR.w32=e.target.checked};el.querySelectorAll('[data-p]').forEach(x=>x.onclick=()=>{const p=+x.dataset.p,k=s.h[p]-(+x.dataset.j);arAct(AR.w32?{p:2,k}:{p,k})})}});
/* Ky đổ (Kayles) */
arReg({k:'n32_kay',n:'Ky đổ',e:'🎳',cat:'mind',desc:'Một hàng ky bowling. Mỗi lượt đánh đổ 1 ky, hoặc 2 ky ĐỨNG CẠNH NHAU (bật chế độ “đổ 2 ky”). Ai đánh đổ ky cuối cùng thắng.',
  dims:[{k:'n',l:'Số ky',o:[[10,'10 ky'],[13,'13 ky'],[17,'17 ky']]}],init:(p,r,a,b)=>({k:Array(p.n).fill(1),pl:[a,b],turn:a,win:'',lm:null}),
  act(s,a,w){if(!arMy(s,w))return null;const i=a.i|0;if(!s.k[i])return null;if(a.two&&!s.k[i+1])return null;s=arCl(s);s.k[i]=0;if(a.two)s.k[i+1]=0;s.lm={w,t:`đổ ${a.two?'2 ky':'1 ky'}`};if(!s.k.some(Boolean)){arWin(s,w);return s}s.turn=arOth(s,w);return s},msg:tn32,
  view(el,s,me){const my=(arMy(s,me)||AR.local)&&!s.win;el.innerHTML=`<div class="pl32"><div class="pl32-row kay">${s.k.map((v,i)=>`<button class="pl32-c ${v?'':'dn'}" data-i="${i}" ${v&&my?'':'disabled'}>${v?'🎳':'·'}</button>`).join('')}</div>${lm32(s)}
    <label class="row sm"><input type="checkbox" id="ky32" ${AR.k32?'checked':''} style="width:auto"> Đổ 2 ky liền nhau (ky được chạm + ky bên phải)</label></div>`;el.querySelector('#ky32').onchange=e=>{AR.k32=e.target.checked};
    el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>arAct({i:+x.dataset.i,two:!!AR.k32}))}});
/* Nim Fibonacci */
arReg({k:'n32_fib',n:'Nim Fibonacci',e:'🌀',cat:'mind',desc:'Một đống sỏi. Lượt đầu được lấy bao nhiêu tuỳ ý nhưng KHÔNG được lấy hết. Từ đó, mỗi lượt lấy ít nhất 1 và nhiều nhất GẤP ĐÔI số người trước vừa lấy. Ai lấy viên cuối thắng.',
  dims:[{k:'n',l:'Số viên',o:[[15,'15 viên'],[21,'21 viên'],[30,'30 viên']]}],init:(p,r,a,b)=>({n:p.n,pv:0,pl:[a,b],turn:a,win:'',lm:null}),
  act(s,a,w){if(!arMy(s,w))return null;const k=a.k|0,lim=s.pv?2*s.pv:s.n-1;if(k<1||k>Math.min(lim,s.n))return null;s=arCl(s);s.n-=k;s.pv=k;s.lm={w,t:`lấy ${k}`};if(!s.n){arWin(s,w);return s}s.turn=arOth(s,w);return s},
  msg:(s,me)=>tn32(s,me)+(s.win?'':` · được lấy 1–${Math.min(s.pv?2*s.pv:s.n-1,s.n)}`),
  view(el,s,me){const my=(arMy(s,me)||AR.local)&&!s.win,lim=Math.min(s.pv?2*s.pv:s.n-1,s.n);el.innerHTML=`<div class="pl32"><div class="pl32-st">${'⚪'.repeat(s.n)}</div><div class="mu sm">Còn <b>${s.n}</b> · lượt này lấy tối đa <b>${lim}</b></div>${lm32(s)}
    <div class="pl32-b">${rng1(lim,30).map(k=>`<button class="btn ghost" data-k="${k}" ${my?'':'disabled'}>${k}</button>`).join('')}</div></div>`;el.querySelectorAll('[data-k]').forEach(x=>x.onclick=()=>arAct({k:+x.dataset.k}))}});
/* Chia đống (Grundy) */
const gmv32=h=>{const L=[];h.forEach((n,p)=>{for(let a=1;a*2<n;a++)L.push([p,a])});return L};
arReg({k:'n32_gru',n:'Chia đống',e:'✂️',cat:'mind',desc:'Bắt đầu bằng một đống que. Mỗi lượt chọn một đống và chia nó thành HAI đống KHÔNG BẰNG NHAU. Đống 1–2 que không chia được nữa. Ai không còn cách chia thì thua.',
  dims:[{k:'n',l:'Số que',o:[[9,'9 que'],[13,'13 que'],[17,'17 que'],[21,'21 que']]}],init:(p,r,a,b)=>({h:[p.n],pl:[a,b],turn:a,win:'',lm:null}),
  act(s,a,w){if(!arMy(s,w))return null;const p=a.p|0,x=a.a|0,n=s.h[p];if(!n||x<1||x*2>=n)return null;s=arCl(s);s.h.splice(p,1,x,n-x);s.h.sort((u,v)=>v-u);s.lm={w,t:`chia ${n} → ${x} + ${n-x}`};if(!gmv32(s.h).length){arWin(s,w);return s}s.turn=arOth(s,w);return s},msg:tn32,
  view(el,s,me){const my=(arMy(s,me)||AR.local)&&!s.win;el.innerHTML=`<div class="pl32">${s.h.map((n,p)=>`<div class="pl32-row"><span class="pl32-st sm">${'🥢'.repeat(n)}</span><b>${n}</b>${my?[...Array(Math.max(0,Math.ceil(n/2)-1))].map((_,i)=>`<button class="btn ghost sm" data-p="${p}" data-a="${i+1}">${i+1}+${n-i-1}</button>`).join(''):''}</div>`).join('')}${lm32(s)}</div>`;
    el.querySelectorAll('[data-p]').forEach(x=>x.onclick=()=>arAct({p:+x.dataset.p,a:+x.dataset.a}))}});
/* Nim bậc thang */
arReg({k:'n32_stair',n:'Nim bậc thang',e:'🪜',cat:'mind',desc:'Đồng xu nằm trên các bậc thang 1–5. Mỗi lượt chọn một bậc, đẩy bao nhiêu đồng tuỳ ý từ bậc đó xuống bậc ngay dưới. Khi tất cả đã xuống mặt đất (bậc 0), ai đi nước cuối thắng.',
  dims:[{k:'m',l:'Số xu mỗi bậc',o:[[3,'Tới 3'],[5,'Tới 5']]}],init:(p,r,a,b)=>{const c=[0,...[...Array(5)].map(()=>ri32(r,0,p.m))];if(c.slice(1).every(v=>!v))c[3]=2;return {c,pl:[a,b],turn:a,win:'',lm:null}},
  act(s,a,w){if(!arMy(s,w))return null;const i=a.i|0,k=a.k|0;if(i<1||i>5||k<1||k>s.c[i])return null;s=arCl(s);s.c[i]-=k;s.c[i-1]+=k;s.lm={w,t:`đẩy ${k} xu từ bậc ${i} xuống bậc ${i-1}`};if(s.c.slice(1).every(v=>!v)){arWin(s,w);return s}s.turn=arOth(s,w);return s},msg:tn32,
  view(el,s,me){const my=(arMy(s,me)||AR.local)&&!s.win;el.innerHTML=`<div class="pl32 st32">${[5,4,3,2,1,0].map(i=>`<div class="pl32-row" style="margin-left:${(5-i)*14}px"><small>Bậc ${i}</small><span>${'🪙'.repeat(s.c[i])||'—'}</span>${my&&i?[...Array(s.c[i])].map((_,k)=>`<button class="btn ghost sm" data-i="${i}" data-k="${k+1}">↓${k+1}</button>`).join(''):''}</div>`).join('')}${lm32(s)}</div>`;
    el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>arAct({i:+x.dataset.i,k:+x.dataset.k}))}});

/* ================= C) ♟️ Cờ bàn ================= */
const FC32=['#ff595e','#ffca3a','#8ac926','#1982c4','#6a4c93','#ff924c'];
function flood32(s,w,c){const W=s.w,H=s.h,own=s.o;const Q=[];own.forEach((v,i)=>{if(v===w){s.c[i]=c;Q.push(i)}});const seen=new Set(Q);while(Q.length){const i=Q.shift(),x=i%W,y=(i/W)|0;[[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{const a=x+dx,b=y+dy;if(a<0||b<0||a>=W||b>=H)return;const j=b*W+a;if(seen.has(j)||own[j]||s.c[j]!==c)return;seen.add(j);own[j]=w;Q.push(j)})}}
arReg({k:'b32_fill',n:'Tô màu lan',e:'🟦',cat:'board',desc:'Mỗi người bắt đầu ở một góc. Mỗi lượt chọn một màu: cả vùng của bạn đổi sang màu đó và nuốt luôn các ô cùng màu sát bên. Không được chọn màu bạn đang có hoặc màu người ấy đang có. Ai chiếm được HƠN NỬA bàn thì thắng.',
  dims:[{k:'w',l:'Cỡ bàn',o:[[7,'7×6'],[9,'9×8'],[11,'11×10']]}],init:(p,r,a,b)=>{const W=p.w,H=p.w-1,c=[...Array(W*H)].map(()=>ri32(r,0,5)),o=Array(W*H).fill(''),ia=(H-1)*W,ib=W-1;if(c[ia]===c[ib])c[ib]=(c[ib]+1)%6;o[ia]=a;o[ib]=b;
    const s={w:W,h:H,c,o,pl:[a,b],turn:a,win:'',lm:null};flood32(s,a,c[ia]);flood32(s,b,c[ib]);return s},
  act(s,a,w){if(!arMy(s,w))return null;const c=a.c|0,cur=w2=>s.c[s.o.indexOf(w2)];if(c<0||c>5||c===cur(w)||c===cur(arOth(s,w)))return null;s=arCl(s);flood32(s,w,c);s.lm={w,t:'tô màu'};
    const n=x=>s.o.filter(v=>v===x).length,A=n(s.pl[0]),B=n(s.pl[1]),T=s.w*s.h;if(A*2>T)arWin(s,s.pl[0]);else if(B*2>T)arWin(s,s.pl[1]);else if(A+B===T)arCmp(s,A,B);else s.turn=arOth(s,w);return s},
  msg:(s,me)=>{const n=x=>s.o.filter(v=>v===x).length;return tn32(s,me)+` · ${arNm(s.pl[0])} ${n(s.pl[0])} ô · ${arNm(s.pl[1])} ${n(s.pl[1])} ô`},
  view(el,s,me){const my=(arMy(s,me)||AR.local)&&!s.win,cur=w2=>s.c[s.o.indexOf(w2)],bad=[cur(s.pl[0]),cur(s.pl[1])];
    arGrid(el,s.w,s.h,0,()=>s.c.map((c,i)=>`<div class="fl32" style="background:${FC32[c]}">${s.o[i]===s.pl[0]?'<i>●</i>':s.o[i]===s.pl[1]?'<i>◆</i>':''}</div>`).join(''),'fl32g');
    el.insertAdjacentHTML('beforeend',`<div class="mu sm">● ${esc(arNm(s.pl[0]))} (góc dưới trái) · ◆ ${esc(arNm(s.pl[1]))} (góc trên phải)</div><div class="fl32b">${FC32.map((c,i)=>`<button data-c="${i}" style="background:${c}" ${my&&!bad.includes(i)?'':'disabled'}></button>`).join('')}</div>`);
    el.querySelectorAll('[data-c]').forEach(x=>x.onclick=()=>arAct({c:+x.dataset.c}))}});
arReg({k:'b32_coin',n:'Nhặt xu hai đầu',e:'🪙',cat:'board',desc:'Một hàng đồng xu có mệnh giá khác nhau. Mỗi lượt nhặt MỘT đồng ở đầu bên trái hoặc đầu bên phải. Nhặt hết, ai có tổng tiền lớn hơn thắng. Đừng tham đồng to mà để lộ đồng to hơn cho người ấy!',
  dims:[{k:'n',l:'Số đồng',o:[[8,'8 đồng'],[10,'10 đồng'],[14,'14 đồng']]}],init:(p,r,a,b)=>({v:[...Array(p.n)].map(()=>ri32(r,1,9)),L:0,R:p.n-1,t:{[a]:0,[b]:0},pl:[a,b],turn:a,win:'',lm:null}),
  act(s,a,w){if(!arMy(s,w)||!['l','r'].includes(a.e))return null;s=arCl(s);const i=a.e==='l'?s.L++:s.R--,v=s.v[i];s.t[w]+=v;s.lm={w,t:`nhặt đồng ${v} bên ${a.e==='l'?'trái':'phải'}`};if(s.L>s.R){arCmp(s,s.t[s.pl[0]],s.t[s.pl[1]]);return s}s.turn=arOth(s,w);return s},
  msg:(s,me)=>tn32(s,me)+` · ${arNm(s.pl[0])} ${s.t[s.pl[0]]} · ${arNm(s.pl[1])} ${s.t[s.pl[1]]}`,
  view(el,s,me){const my=(arMy(s,me)||AR.local)&&!s.win;el.innerHTML=`<div class="pl32"><div class="pl32-row cn32">${s.v.map((v,i)=>i<s.L||i>s.R?'':`<button class="cn32c ${i===s.L||i===s.R?'end':''}" data-e="${i===s.L?'l':i===s.R?'r':''}" ${my&&(i===s.L||i===s.R)?'':'disabled'}>${v}</button>`).join('')}</div>${lm32(s)}</div>`;
    el.querySelectorAll('[data-e]').forEach(x=>x.onclick=()=>{if(x.dataset.e)arAct({e:x.dataset.e})})}});
arReg({k:'b32_cram',n:'Lát gạch',e:'🧩',cat:'board',desc:'Hai người lần lượt lát một viên gạch 1×2 (nằm ngang hoặc dọc) vào hai ô trống cạnh nhau: chạm ô thứ nhất rồi chạm ô kề bên. Ai lát được viên gạch CUỐI CÙNG thì thắng.',
  dims:[{k:'n',l:'Cỡ sân',o:[[4,'4×4'],[5,'5×5'],[6,'6×6']]}],init:(p,r,a,b)=>({n:p.n,b:Array(p.n*p.n).fill(''),pl:[a,b],turn:a,win:'',k:0}),
  act(s,a,w){if(!arMy(s,w))return null;const n=s.n,i=a.i|0,j=a.j|0,adj=(Math.abs(i-j)===1&&((i/n)|0)===((j/n)|0))||Math.abs(i-j)===n;if(!adj||s.b[i]||s.b[j]||i<0||j<0||i>=n*n||j>=n*n)return null;s=arCl(s);s.k++;s.b[i]=s.b[j]=w+':'+s.k;
    const ok=s.b.some((v,x)=>!v&&((x%n<n-1&&!s.b[x+1])||(x+n<n*n&&!s.b[x+n])));if(!ok){arWin(s,w);return s}s.turn=arOth(s,w);return s},msg:tn32,
  view(el,s,me){const my=(arMy(s,me)||AR.local)&&!s.win,sel=AR.c32;arGrid(el,s.n,s.n,0,()=>s.b.map((v,i)=>`<div class="cr32 ${v?(v.split(':')[0]===s.pl[0]?'a':'b'):''} ${sel===i?'sel':''}" data-i="${i}">${v?'':''}</div>`).join(''),'cr32g');
    if(my)el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>{const i=+x.dataset.i;if(s.b[i])return;if(AR.c32==null||AR.c32===i){AR.c32=AR.c32===i?null:i;AR.dirty=true;arPaint();return}const f=AR.c32;AR.c32=null;arAct({i:f,j:i})})}});
arReg({k:'b32_notak',n:'Caro không X',e:'❌',cat:'board',desc:'Cả hai người đều đánh dấu ✖️ (cùng một loại!). Ai tạo ra 3 dấu ✖️ thẳng hàng (ngang, dọc, chéo) thì THUA.',
  dims:[{k:'n',l:'Cỡ bàn',o:[[3,'3×3'],[4,'4×4'],[5,'5×5']]}],init:(p,r,a,b)=>({n:p.n,b:Array(p.n*p.n).fill(''),pl:[a,b],turn:a,win:'',last:-1}),
  act(s,a,w){if(!arMy(s,w))return null;const i=a.i|0;if(s.b[i]!==''||i<0||i>=s.n*s.n)return null;s=arCl(s);s.b[i]='x';s.last=i;if(lineWin(s.b,s.n,s.n,3)){arWin(s,arOth(s,w));return s}if(!s.b.includes(''))arWin(s,'draw');else s.turn=arOth(s,w);return s},msg:tn32,
  view(el,s,me){const my=(arMy(s,me)||AR.local)&&!s.win;arGrid(el,s.n,s.n,0,()=>s.b.map((v,i)=>`<div class="nk32 ${s.last===i?'ls':''}" data-i="${i}">${v?'✖️':''}</div>`).join(''),'nk32g');if(my)el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>arAct({i:+x.dataset.i}))}});
arReg({k:'b32_anti',n:'Caro ngược',e:'🙃',cat:'board',desc:'Giống cờ caro nhưng NGƯỢC: ai để 4 quân của MÌNH thẳng hàng (ngang, dọc, chéo) thì THUA. Đầy bàn mà không ai thua thì hoà.',
  dims:[{k:'n',l:'Cỡ bàn',o:[[6,'6×6'],[7,'7×7'],[8,'8×8']]},{k:'th',l:'Quân',o:PC9.slice(0,6).map(t=>[t[0],t[1]])}],init:(p,r,a,b)=>({n:p.n,b:Array(p.n*p.n).fill(''),pl:[a,b],turn:a,win:'',last:-1}),
  act(s,a,w){if(!arMy(s,w))return null;const i=a.i|0;if(s.b[i]!==''||i<0||i>=s.n*s.n)return null;s=arCl(s);s.b[i]=w;s.last=i;if(lineWin(s.b,s.n,s.n,4,w)){arWin(s,arOth(s,w));return s}if(!s.b.includes(''))arWin(s,'draw');else s.turn=arOth(s,w);return s},msg:tn32,
  view(el,s,me,p){const my=(arMy(s,me)||AR.local)&&!s.win;arGrid(el,s.n,s.n,0,()=>s.b.map((v,i)=>`<div class="nk32 ${s.last===i?'ls':''}" data-i="${i}">${v?pc9(p,s,v):''}</div>`).join(''),'nk32g');if(my)el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>arAct({i:+x.dataset.i}))}});

/* ================= D) 🎲 Xúc xắc & bài ================= */
const rn32=s=>{s.rn=s.rn*16807%2147483647;return s.rn/2147483647},d32=s=>1+Math.floor(rn32(s)*6),seed32=r=>1+Math.floor(r()*2147483645);
arReg({k:'c32_31',n:'Leo dốc 31',e:'🃏',cat:'card',desc:'24 lá bài ngửa: mỗi số 1–6 có 4 lá. Lần lượt mỗi người lấy một lá, cộng vào tổng chung. Ai đưa tổng lên ĐÚNG 31 thắng; ai đến lượt mà lá nào cũng làm tổng vượt 31 thì thua.',
  dims:[{k:'g',l:'Đích',o:[[31,'31'],[41,'41']]}],init:(p,r,a,b)=>({c:{1:4,2:4,3:4,4:4,5:4,6:4},t:0,g:p.g,pl:[a,b],turn:a,win:'',lm:null}),
  act(s,a,w){if(!arMy(s,w))return null;const v=a.v|0;if(!(s.c[v]>0)||s.t+v>s.g)return null;s=arCl(s);s.c[v]--;s.t+=v;s.lm={w,t:`lấy lá ${v} → tổng ${s.t}`};if(s.t===s.g){arWin(s,w);return s}
    if(![1,2,3,4,5,6].some(x=>s.c[x]>0&&s.t+x<=s.g)){arWin(s,w);return s}s.turn=arOth(s,w);return s},msg:(s,me)=>tn32(s,me)+` · tổng ${s.t}/${s.g}`,
  view(el,s,me){const my=(arMy(s,me)||AR.local)&&!s.win;el.innerHTML=`<div class="pl32"><div class="pl32-up"><b>${s.t}</b><small>/ ${s.g}</small></div><div class="c31">${[1,2,3,4,5,6].map(v=>`<button class="c31c" data-v="${v}" ${my&&s.c[v]>0&&s.t+v<=s.g?'':'disabled'}><b>${v}</b><small>còn ${s.c[v]}</small></button>`).join('')}</div>${lm32(s)}</div>`;
    el.querySelectorAll('[data-v]').forEach(x=>x.onclick=()=>arAct({v:+x.dataset.v}))}});
function shipEval32(D){let k6=false,k5=false,k4=false;const L=D.slice();const tk=v=>{const i=L.indexOf(v);if(i<0)return false;L.splice(i,1);return true};if(tk(6)){k6=true;if(tk(5)){k5=true;if(tk(4))k4=true}}return {k6,k5,k4,ok:k6&&k5&&k4,cargo:k6&&k5&&k4?L.reduce((a,b)=>a+b,0):0}}
arReg({k:'c32_ship',n:'Thuyền trưởng',e:'⚓',cat:'card',desc:'Mỗi lượt được gieo 5 xúc xắc tối đa 3 lần. Phải có đủ 🚢 6 (thuyền), 👨‍✈️ 5 (thuyền trưởng), 👷 4 (thuỷ thủ) — các viên này tự giữ lại. Có đủ rồi thì 2 viên còn lại là HÀNG HOÁ (cộng điểm), có thể gieo lại 2 viên đó nếu còn lượt gieo. Sau các vòng, tổng hàng hoá nhiều hơn thắng.',
  dims:[{k:'n',l:'Số vòng',o:[[3,'3 vòng'],[5,'5 vòng']]}],init:(p,r,a,b)=>({rn:seed32(r),D:[],kp:[],rl:0,tot:{[a]:0,[b]:0},rd:{[a]:0,[b]:0},pl:[a,b],turn:a,win:'',lm:null}),
  act(s,a,w){if(!arMy(s,w))return null;s=arCl(s);const end=()=>{const e=shipEval32(s.kp.concat(s.D));const sc=e.ok?e.cargo:0;s.tot[w]+=sc;s.rd[w]++;s.lm={w,t:e.ok?`chở ${sc} hàng 📦`:'không đủ thuyền-trưởng-thuỷ thủ (0 điểm)'};s.D=[];s.kp=[];s.rl=0;
      if(s.pl.every(x=>s.rd[x]>=AR.p.n))arCmp(s,s.tot[s.pl[0]],s.tot[s.pl[1]]);else s.turn=arOth(s,w)};
    if(a.t==='roll'){if(s.rl>=3)return null;const e0=shipEval32(s.kp.concat(s.D));if(e0.ok){s.kp=[6,5,4];s.D=[d32(s),d32(s)]}else{const all=[...Array(5-s.kp.length)].map(()=>d32(s));const e=shipEval32(s.kp.concat(all));s.kp=[e.k6&&6,e.k5&&5,e.k4&&4].filter(Boolean);const L=s.kp.slice(),R=s.kp.concat(all);L.forEach(v=>{const i=R.indexOf(v);R.splice(i,1)});s.D=R}
      s.rl++;if(s.rl>=3)end();return s}
    if(a.t==='stop'){if(s.rl<1)return null;end();return s}return null},
  msg:(s,me)=>tn32(s,me)+` · ${arNm(s.pl[0])} ${s.tot[s.pl[0]]} (${s.rd[s.pl[0]]}/${AR.p.n}) · ${arNm(s.pl[1])} ${s.tot[s.pl[1]]} (${s.rd[s.pl[1]]}/${AR.p.n})`,
  view(el,s,me){const my=(arMy(s,me)||AR.local)&&!s.win,e=shipEval32(s.kp.concat(s.D)),lab={6:'🚢',5:'👨‍✈️',4:'👷'};
    el.innerHTML=`<div class="pl32"><div class="sh32">${[6,5,4].map(v=>`<span class="${s.kp.includes(v)?'on':''}">${lab[v]}<small>${v}</small></span>`).join('')}</div><div class="rc32-dice">${s.D.map(v=>DIC32[v-1]).join('')||'🎲'}</div>
      <div class="mu sm">Đã gieo ${s.rl}/3${e.ok?` · hàng hoá hiện tại: <b>${e.cargo}</b>`:''}</div>${lm32(s)}<div class="row" style="gap:8px;justify-content:center"><button class="btn" data-t="roll" ${my&&s.rl<3?'':'disabled'}>🎲 Gieo${s.rl?' lại':''}</button><button class="btn ghost" data-t="stop" ${my&&s.rl>0?'':'disabled'}>✋ Dừng, tính điểm</button></div></div>`;
    el.querySelectorAll('[data-t]').forEach(x=>x.onclick=()=>arAct({t:x.dataset.t}))}});
const kbS32=col=>{const c={};col.forEach(v=>c[v]=(c[v]||0)+1);return Object.entries(c).reduce((a,[v,k])=>a+v*k*k,0)},kbT32=B=>B.reduce((a,c)=>a+kbS32(c),0);
arReg({k:'c32_kb',n:'Ba cột xúc xắc',e:'🎲',cat:'card',desc:'Mỗi người có 3 cột, mỗi cột chứa 3 viên. Đến lượt, máy gieo 1 viên cho bạn — đặt nó vào một cột còn chỗ. Hai viên cùng số trong một cột thì nhân điểm (2 viên 4 = 4×2×2). Đặt số X vào cột nào thì mọi viên X của người ấy ở CỘT ĐỐI DIỆN bị phá! Đầy bảng thì tính điểm.',
  dims:[],init:(p,r,a,b)=>{const s={rn:seed32(r),B:{[a]:[[],[],[]],[b]:[[],[],[]]},die:0,pl:[a,b],turn:a,win:'',lm:null};s.die=d32(s);return s},
  act(s,a,w){if(!arMy(s,w))return null;const c=a.c|0;if(c<0||c>2||s.B[w][c].length>=3)return null;s=arCl(s);const o=arOth(s,w),v=s.die;s.B[w][c].push(v);const n0=s.B[o][c].length;s.B[o][c]=s.B[o][c].filter(x=>x!==v);
    s.lm={w,t:`đặt ${v} vào cột ${c+1}${n0>s.B[o][c].length?` 💥 phá ${n0-s.B[o][c].length} viên`:''}`};if(s.B[w].every(x=>x.length>=3)){arCmp(s,kbT32(s.B[s.pl[0]]),kbT32(s.B[s.pl[1]]));return s}s.turn=o;s.die=d32(s);return s},
  msg:(s,me)=>tn32(s,me)+` · ${arNm(s.pl[0])} ${kbT32(s.B[s.pl[0]])} · ${arNm(s.pl[1])} ${kbT32(s.B[s.pl[1]])}`,
  view(el,s,me){const my=(arMy(s,me)||AR.local)&&!s.win,v=AR.local?s.turn:me,o=arOth(s,v),bd=(w,top)=>`<div class="kb32 ${top?'kbt':''}"><small>${esc(arNm(w))} · ${kbT32(s.B[w])} điểm</small><div>${s.B[w].map((c,i)=>`<button class="kb32c" ${w===v&&my&&c.length<3?`data-c="${i}"`:'disabled'}>${(top?[...c].reverse():c).map(x=>`<span>${DIC32[x-1]}</span>`).join('')}<em>${kbS32(c)}</em></button>`).join('')}</div></div>`;
    el.innerHTML=`<div class="pl32">${bd(o,1)}<div class="kb32d">${s.win?'':`${esc(arNm(s.turn))}: <b>${DIC32[s.die-1]}</b>`}</div>${bd(v,0)}${lm32(s)}</div>`;el.querySelectorAll('[data-c]').forEach(x=>x.onclick=()=>arAct({c:+x.dataset.c}))}});
arReg({k:'c32_asc',n:'Xếp số tăng dần',e:'📈',cat:'card',desc:'Mỗi người có một hàng ô trống. Đến lượt, máy bốc một số từ 1 đến 40: hãy đặt vào một ô sao cho cả hàng vẫn TĂNG DẦN từ trái sang phải, hoặc bỏ đi (bị 1 gạch ❌). Ai lấp đầy hàng trước thắng; ai bị 3 gạch thì thua.',
  dims:[{k:'n',l:'Số ô',o:[[6,'6 ô'],[8,'8 ô'],[10,'10 ô']]}],init:(p,r,a,b)=>{const dk=sh32([...Array(40)].map((_,i)=>i+1),r);return {dk,di:0,row:{[a]:Array(p.n).fill(0),[b]:Array(p.n).fill(0)},x:{[a]:0,[b]:0},pl:[a,b],turn:a,win:'',lm:null}},
  act(s,a,w){if(!arMy(s,w))return null;const v=s.dk[s.di],R=s.row[w];s=arCl(s);if(a.x){s.x[w]++;s.lm={w,t:`bỏ số ${v} ❌`};if(s.x[w]>=3){arWin(s,arOth(s,w));return s}}
    else{const i=a.i|0;if(R[i]!==0||i<0||i>=R.length)return null;if(R.slice(0,i).some(u=>u&&u>v)||R.slice(i+1).some(u=>u&&u<v))return null;s.row[w][i]=v;s.lm={w,t:`đặt ${v} vào ô ${i+1}`};if(s.row[w].every(Boolean)){arWin(s,w);return s}}
    s.di++;s.turn=arOth(s,w);return s},
  msg:(s,me)=>tn32(s,me)+(s.win?'':` · số vừa bốc: ${s.dk[s.di]}`),
  view(el,s,me){const my=(arMy(s,me)||AR.local)&&!s.win,v=s.dk[s.di],cur=s.turn,ok=(R,i)=>R[i]===0&&!R.slice(0,i).some(u=>u&&u>v)&&!R.slice(i+1).some(u=>u&&u<v);
    el.innerHTML=`<div class="pl32">${s.win?'':`<div class="pl32-up"><b>${v}</b><small>${esc(arNm(cur))} đặt số này</small></div>`}${s.pl.map(w=>`<div class="as32"><small>${esc(arNm(w))} ${'❌'.repeat(s.x[w])}</small><div>${s.row[w].map((u,i)=>`<button class="as32c ${u?'f':''}" ${w===cur&&my&&ok(s.row[w],i)&&(AR.local||w===me)?`data-i="${i}"`:'disabled'}>${u||''}</button>`).join('')}</div></div>`).join('')}
      ${lm32(s)}<button class="btn ghost sm" data-x="1" ${my?'':'disabled'}>❌ Bỏ số này</button></div>`;
    el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>arAct({i:+x.dataset.i}));el.querySelector('[data-x]').onclick=()=>arAct({x:1})}});
