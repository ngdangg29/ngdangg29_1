/* ================= 4.38: 🕹️ Đủ 500 trò chơi online — phần A: bộ máy đua đáp mới + 60 trò đố =================
   race38(): giống race32 (hai người nhận CÙNG chuỗi câu hỏi, trả lời song song, đúng +1 sai −1) nhưng thêm:
   - bảng chạm dạng lưới tới 64 ô, lựa chọn dạng hình (màu, mũi tên, emoji…), tuỳ chọn riêng từng trò;
   - câu hỏi KHÔNG lặp lại trong một ván (xáo danh sách theo hạt giống của ván);
   - chọn thể loại (📚 đố / ⚡ tốc độ). Dữ liệu chỉ dùng kiến thức phổ thông đã kiểm; không dùng dữ liệu dễ thay đổi
     (địa giới hành chính, giá cả, dân số…). */
const K38=[];/* khoá các trò mới 4.38 → huy hiệu “MỚI” ở sảnh */
const pm38=(sd,n,salt)=>sh32([...Array(n).keys()],seeded(((sd>>>0)^(salt||0x5bd1))%2147483646+1));
const ql38=(L,k,sd,salt)=>L[pm38(sd,L.length,salt)[k%L.length]];
const sp38=s=>s.trim().split('\n').map(l=>l.split('|').map(x=>x.trim()));
const tx38=t=>`<div class="rc32-txt">${t}</div>`,em38=(e,t)=>`<div class="rc38-e">${e}</div>${t?`<div class="rc32-txt"><b>${t}</b></div>`:''}`;
const gcd38=(a,b)=>b?gcd38(b,a%b):Math.abs(a);
/* trộn hạt giống: tránh dãy số ngẫu nhiên liền kề bị tương quan (LCG) */
const mix38=x=>{x=(x|0)^0x9e3779b9;x=Math.imul(x^(x>>>16),0x85ebca6b);x=Math.imul(x^(x>>>13),0xc2b2ae35);x^=x>>>16;return (x>>>0)%2147483646+1},rs38=x=>seeded(mix38(x));
function q38(d,s,k,p){if(!s._q8||s._q8.sd!==s.sd)Object.defineProperty(s,'_q8',{value:{sd:s.sd,m:{}},enumerable:false,configurable:true,writable:true});const m=s._q8.m;
  if(!m[k])m[k]=d.gen(rs38(s.sd+k*7919+1),(p&&p.lv)||2,p||{},k,s.sd);return m[k]}
function race38(d){const k=(d.pre||'q38_')+d.k;K38.push(k);
  arReg({k,n:d.n,e:d.e,cat:d.cat||'quiz',rt:1,desc:d.desc+(d.tap?' — Hai bạn nhận CÙNG chuỗi bảng, chơi song song trên máy mình: chạm đúng +1, chạm sai −1 rồi sang bảng mới.':' — Hai bạn nhận CÙNG chuỗi câu hỏi, trả lời song song trên máy mình: đúng +1, sai −1.')+' Ai đủ điểm trước (hoặc nhiều điểm hơn khi hết 60 giây) thắng. Chơi chung 1 máy thì thay phiên.',
    dims:[...(d.lv?[{k:'lv',l:'Độ khó',o:[[1,'Dễ'],[2,'Vừa'],[3,'Khó']]}]:[]),...(d.dims||[]),{k:'n',l:'Thắng khi',o:[[5,'Đủ 5 điểm'],[10,'Đủ 10 điểm'],[15,'Đủ 15 điểm'],[0,'⏱️ 60 giây']]}],
    init:(p,r,a,b)=>({pl:[a,b],sd:Math.floor(r()*1e9),i:{[a]:0,[b]:0},pts:{[a]:0,[b]:0},last:{},win:'',end:p.n?0:Date.now()+60000,turn:AR.local?a:undefined}),
    act(s,a,w){if(s.win||!s.pl.includes(w)||a.k!==s.i[w]||!(a.o>=0&&a.o<64))return null;if(s.turn&&s.turn!==w)return null;const Q=q38(d,s,a.k,AR.p);if(a.o>=Q.o.length)return null;
      s=arCl(s);const ok=a.o===Q.a;s.pts[w]=Math.max(0,s.pts[w]+(ok?1:-1));s.last[w]={k:a.k,o:a.o,ok};s.i[w]++;if(s.turn)s.turn=arOth(s,w);if(AR.p.n&&s.pts[w]>=AR.p.n)arWin(s,w);return s},
    tick(s,dt,inp,now){if(!s.end||s.win)return false;if(now>=s.end){arCmp(s,s.pts[s.pl[0]],s.pts[s.pl[1]]);return true}return false},
    msg(s){return s.win?'':(s.turn?`👉 Lượt ${arNm(s.turn)}`:`⚡ ${d.tap?'Chạm':'Trả lời'} thật nhanh!${AR.p.n?' Đủ '+AR.p.n+' điểm thắng':''}`)},
    view(el,s,me,p){rc38(d,el,s,me,p)}})}
function rc38(d,el,s,me,p){const o=arOth(s,me),k=s.i[me],Q=q38(d,s,k,p),L=s.last[me],n=p.n||0,mx=n||Math.max(10,s.pts[s.pl[0]],s.pts[s.pl[1]]);
  const bar=w=>`<div class="rc32-b ${w===me?'me':''}"><span>${esc(arNm(w))}</span><i><u style="width:${Math.min(100,100*s.pts[w]/mx)}%"></u></i><b>${s.pts[w]}</b></div>`;
  let fb='';if(L&&L.k===k-1){const P=q38(d,s,L.k,p);fb=L.ok?'<div class="rc32-f ok">✅ Đúng! +1</div>':`<div class="rc32-f bad">❌ Sai −1${P.h?'':' · đáp án: <b>'+esc(P.o[P.a])+'</b>'}</div>`}
  const dis=!!s.win||(s.turn&&s.turn!==me),g=Q.g,u=d.tap?'bảng':'câu';
  el.innerHTML=`<div class="rc32 rc38">${bar(s.pl[0])}${bar(s.pl[1])}${s.end?'<div class="rc32-t">⏱️ <b id="rc32t">60</b> giây</div>':''}${fb}
    ${Q.q?`<div class="rc32-q"><small>${u[0].toUpperCase()+u.slice(1)} ${k+1}${s.turn&&AR.local?' · lượt '+esc(arNm(s.turn)):''}</small>${Q.q}</div>`:''}${Q.hint!=null?`<div class="rc38-hint">${Q.hint}<small>Bảng ${k+1}${s.turn&&AR.local?' · lượt '+esc(arNm(s.turn)):''}</small></div>`:''}
    <div class="rc32-o ${g?'rc38-g':Q.o.length>4||Q.wide?'w':''} ${Q.oc||''}" ${g?`style="grid-template-columns:repeat(${g},1fr)"`:''}>${Q.o.map((t,i)=>`<button class="btn ghost" data-o="${i}" ${dis?'disabled':''}${Q.st?` style="${Q.st[i]}"`:''}>${Q.h?t:esc(t)}</button>`).join('')}</div>
    <div class="mu sm">${esc(arNm(o))} đang ở ${u} ${s.i[o]+1}</div></div>`;
  const go=x=>{if(x.disabled)return;el.querySelectorAll('[data-o]').forEach(y=>y.disabled=true);x.classList.add('sel');arAct({k,o:+x.dataset.o})};
  el.querySelectorAll('[data-o]').forEach(x=>{if(d.tap)x.addEventListener('pointerdown',e=>{e.preventDefault();go(x)});else x.onclick=()=>go(x)});rcTimer32(s)}
/* câu hỏi từ danh sách [câu, đáp án, nhiễu…] — không lặp trong ván */
function qa38(L,fq,k,sd,r,o){const it=ql38(L,k,sd),pool=(o&&o.pool)||[...new Set(L.map(x=>x[1]))],ds=it.length>2&&it[2]?it[2].split(it[2].includes(';')?';':','):pool,R={q:fq(it),...op32(r,it[1],ds)};if(o&&o.wide)R.wide=1;return R}

/* ================= A. TOÁN & LOGIC (sinh bằng thuật toán — luôn đúng) ================= */
const FR38=['🍎','🍌','🍇','🍓','🥥','🍉','🍍','🥝','🍑','🍒'];
race38({k:'emoeq',n:'Phép tính emoji',e:'🍎',lv:1,desc:'Mỗi hình là một con số bí mật. Đọc các phép tính phía trên để suy ra giá trị từng hình, rồi tính dòng cuối',gen(r,lv){const E=sh32(FR38,r).slice(0,3),a=ri32(r,2,10),b=ri32(r,1,8),c=ri32(r,1,6);
  const L=[`${E[0]} + ${E[0]} + ${E[0]} = ${3*a}`,`${E[0]} + ${E[1]} + ${E[1]} = ${a+2*b}`,`${E[1]} + ${E[2]} + ${E[2]} = ${b+2*c}`];let q,x;
  if(lv===1){q=`${E[2]} + ${E[1]} + ${E[0]} = ?`;x=a+b+c}else if(lv===2){q=`${E[2]} + ${E[1]} × ${E[0]} = ?`;x=c+b*a}else{q=`${E[0]} × ${E[1]} + ${E[2]} = ?`;x=a*b+c}
  return {q:`<div class="rc38-eq">${L.join('<br>')}<br><b>${q}</b></div>`,...op32(r,x,[x+1,x-1,x+2,x-2,x+a,x-b,x+c,a+b+c+1,a*b,x+10].filter(v=>v!==x))}}});
race38({k:'bal',n:'Cân thăng bằng',e:'⚖️',lv:1,desc:'Nhìn các bàn cân đang thăng bằng, suy ra một vật nặng bằng bao nhiêu vật khác',gen(r,lv){const E=sh32(['🍎','🍌','🍉','🎃','🍍','🥥','🧀','🎂'],r).slice(0,4),p=ri32(r,2,3),q=ri32(r,2,lv===1?2:4),t=lv===3?ri32(r,2,3):1;
  const rep=(e,n)=>Array(n).fill(e).join('');let L=[`${E[1]} = ${rep(E[0],p)}`,`${E[2]} = ${rep(E[1],q)}`],ask=E[2],x=p*q;if(lv===3){L.push(`${E[3]} = ${rep(E[2],t)}`);ask=E[3];x=p*q*t}
  return {q:`<div class="rc38-eq">${L.map(l=>'⚖️ '+l).join('<br>')}<br><b>${ask} = ? ${E[0]}</b></div>`,...op32(r,x,[x+1,x-1,x+p,x-q,p+q,p*q+1,x*2,x+2].filter(v=>v>0&&v!==x))}}});
race38({k:'pat',n:'Quy luật hình',e:'🔁',lv:1,desc:'Tìm hình tiếp theo của dãy hình lặp lại theo quy luật',gen(r,lv){const E=sh32(['🔴','🔵','🟢','🟡','🟣','⭐','❤️','🌙','🍀','🐟'],r),U=[['A','B'],['A','A','B'],['A','B','B'],['A','B','C'],['A','B','C','B'],['A','A','B','C'],['A','B','A','C'],['A','B','C','D']];
  const u=pk32(r,lv===1?U.slice(0,3):lv===2?U.slice(1,6):U.slice(3)),M={A:E[0],B:E[1],C:E[2],D:E[3]},st=ri32(r,0,u.length-1),n=lv===1?6:lv===2?7:9,S=[];for(let i=0;i<=n;i++)S.push(M[u[(st+i)%u.length]]);
  const x=S.pop();return {q:`<div class="rc32-big">${S.join(' ')} ❓</div>`,...op32(r,x,E.slice(0,5))}}});
race38({k:'lseq',n:'Chữ cái tiếp theo',e:'🔡',lv:1,desc:'Dãy chữ cái tiếng Anh theo quy luật (cách đều, lùi, xen kẽ) — chữ tiếp theo là gì?',gen(r,lv){const A='ABCDEFGHIJKLMNOPQRSTUVWXYZ';let S,x;
  if(lv<3||r()<.5){const st=lv===1?ri32(r,1,3):ri32(r,1,4)*(lv===3&&r()<.5?-1:1),len=lv===1?4:5,a0=st>0?ri32(r,0,25-st*len):ri32(r,-st*len,25);S=[];for(let i=0;i<len;i++)S.push(A[a0+st*i]);x=A[a0+st*len]}
  else{const a0=ri32(r,0,8),b0=ri32(r,13,20);S=[A[a0],A[b0],A[a0+1],A[b0+1],A[a0+2]];x=A[b0+2]}
  const xi=A.indexOf(x);return {q:`<div class="rc32-big">${S.join(' – ')} – ?</div>`,...op32(r,x,[-2,-1,1,2,3,-3].map(d=>A[xi+d]).filter(Boolean))}}});
const DG38=['không','một','hai','ba','bốn','năm','sáu','bảy','tám','chín'];
function r3_38(n,full){const h=Math.floor(n/100),t=Math.floor(n/10)%10,u=n%10,W=[];if(full||h)W.push(DG38[h]+' trăm');
  if(t===0){if(u&&(full||h))W.push('linh')}else if(t===1)W.push('mười');else W.push(DG38[t]+' mươi');
  if(u){if(u===1&&t>1)W.push('mốt');else if(u===5&&t>0)W.push('lăm');else W.push(DG38[u])}return W.join(' ')}
function vnr38(n){if(!n)return 'không';const th=Math.floor(n/1000),u=n%1000;return th?r3_38(th,false)+' nghìn'+(u?' '+r3_38(u,true):''):r3_38(u,false)}
function nn38(r,x){const s=String(x),C=new Set();for(let i=0;i<s.length;i++)for(let j=i+1;j<s.length;j++){const a=s.split('');[a[i],a[j]]=[a[j],a[i]];if(a[0]!=='0')C.add(+a.join(''))}
  [1,10,100,1000,5,50].forEach(d=>{C.add(x+d);if(x-d>0)C.add(x-d)});C.delete(x);return [...C]}
const rn38=(r,lv)=>lv===1?ri32(r,11,999):lv===2?ri32(r,1001,9999):ri32(r,10001,999999);
race38({k:'readvn',n:'Đọc số tiếng Việt',e:'🗣️',lv:1,desc:'Chọn cách đọc đúng của con số (chú ý: linh, mốt, lăm, mười…)',gen(r,lv){const x=rn38(r,lv);return {q:`<div class="rc32-big">${vn32(x)}</div>`,wide:1,...op32(r,x,nn38(r,x),vnr38)}}});
race38({k:'writevn',n:'Viết số từ chữ',e:'✍️',lv:1,desc:'Nghe đọc số bằng chữ — chọn con số đúng',gen(r,lv){const x=rn38(r,lv);return {q:tx38('<b>'+vnr38(x)+'</b>'),...op32(r,x,nn38(r,x),vn32)}}});
race38({k:'eqx',n:'Tìm x',e:'❎',lv:1,desc:'Giải nhanh phương trình đơn giản: tìm x',gen(r,lv){let q,x=ri32(r,2,lv===1?12:25);const a=ri32(r,2,lv===1?9:15),b=ri32(r,2,20),f=lv===1?ri32(r,0,1):lv===2?ri32(r,0,3):ri32(r,2,5);
  if(f===0)q=`x + ${a} = ${x+a}`;else if(f===1)q=`${x+a} − x = ${a}`;else if(f===2)q=`${a} × x = ${a*x}`;else if(f===3)q=`x : ${a} = ${x}`,x=x*a;else if(f===4)q=`${a} × x + ${b} = ${a*x+b}`;else q=`${a} × (x − ${b}) = ${a*(x-b>0?x-b:1)}`,x=x-b>0?x:b+1;
  return {q:big32(q),...op32(r,x,nr32(x,1).concat([x+a,x*2,Math.max(1,x-a)]))}}});
race38({k:'order',n:'Thứ tự phép tính',e:'🧮',lv:1,desc:'Nhân chia trước, cộng trừ sau; trong ngoặc làm trước — tính thật nhanh',gen(r,lv){let a=ri32(r,2,12),b=ri32(r,2,9),c=ri32(r,2,9),d=ri32(r,2,9),f=ri32(r,0,lv===1?1:lv===2?3:5),q,x,w;if(a<c)[a,c]=[c,a];if(a*b<c*d)[a,b,c,d]=[c,d,a,b];
  if(f===0){q=`${a} + ${b} × ${c}`;x=a+b*c;w=(a+b)*c}else if(f===1){q=`${a*b+c} − ${b} × ${c}`;x=a*b+c-b*c;w=(a*b+c-b)*c}else if(f===2){q=`(${a} + ${b}) × ${c}`;x=(a+b)*c;w=a+b*c}
  else if(f===3){q=`${a} × ${b} − ${c} × ${d}`;x=a*b-c*d;w=(a*b-c)*d}else if(f===4){q=`${a} + ${b*c} : ${c} × ${d}`;x=a+b*d;w=Math.round((a+b*c)/c*d)}else{q=`${a} × (${b} + ${c}) − ${d}`;x=a*(b+c)-d;w=a*b+c-d}
  return {q:big32(q+' = ?'),...op32(r,x,[w,x+1,x-1,x+10,x-10,x+a,x-c].filter(v=>v!==x))}}});
race38({k:'chain',n:'Tính chuỗi',e:'⛓️',lv:1,desc:'Bắt đầu từ một số, làm lần lượt các phép tính theo mũi tên — kết quả cuối là bao nhiêu?',gen(r,lv){let v=ri32(r,2,12);const st=v,L=[],n=lv+2;
  for(let i=0;i<n;i++){const f=ri32(r,0,4);if(f===0){const a=ri32(r,2,15);v+=a;L.push('+'+a)}else if(f===1&&v>5){const a=ri32(r,1,Math.min(15,v-1));v-=a;L.push('−'+a)}else if(f===2&&v<60){const a=ri32(r,2,3);v*=a;L.push('×'+a)}else if(f===3&&v%2===0){v/=2;L.push(':2')}else{const a=ri32(r,1,9);v+=a;L.push('+'+a)}}
  return {q:`<div class="rc32-big">${st} ${L.map(x=>'→ '+x).join(' ')}</div>`,...op32(r,v,nr32(v,1).concat([v+10,v-10,v*2]))}}});
race38({k:'sumdig',n:'Tổng các chữ số',e:'➕',lv:1,desc:'Cộng tất cả chữ số của một số thật nhanh (ví dụ 472 → 4 + 7 + 2 = 13)',gen(r,lv){const n=lv===1?ri32(r,100,999):lv===2?ri32(r,1000,99999):ri32(r,100000,9999999),x=String(n).split('').reduce((a,b)=>a+ +b,0);return {q:big32(vn32(n)),...op32(r,x,nr32(x,1))}}});
race38({k:'temp',n:'Đổi nhiệt độ °C ↔ °F',e:'🌡️',lv:1,desc:'Đổi độ C sang độ F (°F = °C × 9/5 + 32) và ngược lại',gen(r,lv){const c=ri32(r,lv===1?0:-8,lv===1?8:20)*5,f=c*9/5+32,toF=lv===1||r()<.5;
  return toF?{q:big32(`${c} °C = ? °F`),...op32(r,f,[f+9,f-9,f+18,f-18,c+32,c*2,f+5].filter(v=>v!==f),v=>v+' °F')}:{q:big32(`${f} °F = ? °C`),...op32(r,c,[c+5,c-5,c+10,c-10,f-32,Math.round(f/2)].filter(v=>v!==c),v=>v+' °C')}}});
race38({k:'clockang',n:'Góc kim đồng hồ',e:'🕒',lv:1,desc:'Lúc đồng hồ chỉ giờ này, kim giờ và kim phút tạo góc (nhỏ hơn) bao nhiêu độ? Mẹo: mỗi giờ là 30°, kim giờ nhích 0,5° mỗi phút',gen(r,lv){const h=ri32(r,1,12),m=lv===1?0:lv===2?pk32(r,[0,30]):ri32(r,0,5)*10;let a=Math.abs(30*(h%12)-5.5*m);a=Math.min(a,360-a);
  return {q:`<div class="rc38-e">🕰️</div>${big32(h+':'+String(m).padStart(2,'0'))}`,...op32(r,a,[a+15,a-15,a+30,a-30,a+5,360-a,a+60].filter(v=>v>=0&&v<=180&&v!==a),v=>String(v).replace('.',',')+'°')}}});
race38({k:'age',n:'Tính tuổi',e:'🎂',lv:1,desc:'Sinh năm này thì đến sinh nhật năm kia tròn bao nhiêu tuổi (hoặc ngược lại)?',gen(r,lv){const y=ri32(r,1950,2020),Y=ri32(r,y+5,Math.max(y+6,2040)),a=Y-y,f=lv===1?0:ri32(r,0,1);
  return f?{q:tx38(`Đến sinh nhật năm <b>${Y}</b> bạn ấy tròn <b>${a}</b> tuổi. Bạn ấy sinh năm nào?`),...op32(r,y,[y+1,y-1,y+10,y-10,y+2,y-2])}:{q:tx38(`Sinh năm <b>${y}</b>. Đến sinh nhật năm <b>${Y}</b> tròn bao nhiêu tuổi?`),...op32(r,a,nr32(a,1).concat([a+10,a-10]))}}});
const GIAP38=['Tý (Chuột) 🐭','Sửu (Trâu) 🐃','Dần (Hổ) 🐯','Mão (Mèo) 🐱','Thìn (Rồng) 🐲','Tỵ (Rắn) 🐍','Ngọ (Ngựa) 🐴','Mùi (Dê) 🐐','Thân (Khỉ) 🐵','Dậu (Gà) 🐔','Tuất (Chó) 🐶','Hợi (Lợn) 🐷'];
const CAN38=['Giáp','Ất','Bính','Đinh','Mậu','Kỷ','Canh','Tân','Nhâm','Quý'],CHI38=['Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi','Thân','Dậu','Tuất','Hợi'];
const cz38=y=>(y+8)%12,cn38=y=>(y+6)%10;
race38({k:'giap',n:'Năm con gì?',e:'🐲',lv:1,desc:'Mười hai con giáp: năm âm lịch (bắt đầu từ Tết trong năm đó) là năm con gì?',gen(r,lv){const y=ri32(r,lv===1?2015:1950,lv===1?2035:2060);
  if(r()<.6)return {q:big32(`Năm ${y}<br><small>(âm lịch)</small>`),...op32(r,GIAP38[cz38(y)],GIAP38)};const z=cz38(y),C=[y+1,y-1,y+2,y+3,y-2,y+5,y+6].filter(v=>cz38(v)!==z);return {q:tx38(`Năm nào dưới đây là năm <b>${GIAP38[z]}</b>?`),...op32(r,y,C)}}});
race38({k:'canchi',n:'Năm Can Chi',e:'🏮',lv:1,desc:'Gọi tên năm âm lịch theo Can Chi (Giáp Thìn, Bính Ngọ…). Mẹo: chữ số cuối của năm cho biết Can (4 → Giáp, 5 → Ất, 6 → Bính…)',gen(r,lv){const y=ri32(r,lv===1?2000:1900,lv===1?2040:2080),f=y=>CAN38[cn38(y)]+' '+CHI38[cz38(y)],x=f(y);
  const C=[];for(const dy of [1,-1,2,12,-12,10,-10,6,24])C.push(f(y+dy));C.push(CAN38[(cn38(y)+1)%10]+' '+CHI38[cz38(y)],CAN38[cn38(y)]+' '+CHI38[(cz38(y)+1)%12]);return {q:big32(`Năm ${y}`),...op32(r,x,C)}}});
const ZD38=[['Bạch Dương ♈',3,21],['Kim Ngưu ♉',4,20],['Song Tử ♊',5,21],['Cự Giải ♋',6,22],['Sư Tử ♌',7,23],['Xử Nữ ♍',8,23],['Thiên Bình ♎',9,23],['Bọ Cạp ♏',10,24],['Nhân Mã ♐',11,23],['Ma Kết ♑',12,22],['Bảo Bình ♒',1,20],['Song Ngư ♓',2,19]];
race38({k:'zodiac',n:'Cung hoàng đạo',e:'♈',desc:'Sinh nhật ngày này thuộc cung hoàng đạo nào? (chỉ hỏi những ngày nằm giữa cung, không hỏi ngày giáp ranh)',gen(r){const i=ri32(r,0,11),[nm,m,d]=ZD38[i],dt=new Date(2023,m-1,d+ri32(r,3,24));
  return {q:big32(`🎂 ${dt.getDate()}/${dt.getMonth()+1}`),...op32(r,nm,ZD38.map(z=>z[0]))}}});
race38({k:'h24',n:'Giờ 24 tiếng',e:'🕗',lv:1,desc:'Đổi giờ dạng 24 tiếng sang cách nói hằng ngày (sáng, chiều, tối) và ngược lại',gen(r,lv){const P=[[7,10,'sáng'],[14,16,'chiều'],[19,21,'tối']],[a,b,nm]=pk32(r,P),h=ri32(r,a,b),m=lv===1?pk32(r,[0,30]):ri32(r,0,11)*5,mm=String(m).padStart(2,'0');
  const say=(h,nm)=>`${h>12?h-12:h} giờ${m?' '+mm:''} ${nm}`,dig=h=>`${String(h).padStart(2,'0')}:${mm}`;
  if(lv===1||r()<.5){const C=[say(h,P.find(p=>p[2]!==nm)[2]),say(h+1,nm),say(h-1,nm),say(h+2,nm),say(h-2,nm)];return {q:big32(dig(h)),...op32(r,say(h,nm),C)}}
  return {q:big32(say(h,nm)),...op32(r,dig(h),[dig((h+12)%24),dig(h+1),dig(h-1),dig(h+2),dig((h+10)%24)])}}});
race38({k:'pie',n:'Phần tô màu',e:'🥧',lv:1,desc:'Nhìn hình tròn chia đều — phần tô màu chiếm bao nhiêu (phân số tối giản)?',gen(r,lv){const n=pk32(r,lv===1?[2,3,4]:lv===2?[4,5,6,8]:[6,8,10,12]),k=ri32(r,1,n-1),fr=(a,b)=>{const g=gcd38(a,b);return (a/g)+'/'+(b/g)},x=fr(k,n);
  const C=[fr(n-k,n),fr(k,n+1),fr(k,n-1>k?n-1:n+2),fr(k+1,n+1),'1/'+n,fr(Math.max(1,k-1),n),fr(Math.min(n-1,k+1),n)];
  return {q:`<div class="rc38-pie" style="background:repeating-conic-gradient(from 0deg,#fff 0 1.2deg,transparent 1.2deg ${360/n}deg),conic-gradient(#e0446c 0 ${k/n*360}deg,#ffe5ec 0)"></div>${tx38('Phần tô hồng chiếm bao nhiêu hình tròn?')}`,...op32(r,x,C.filter(c=>c!==x))}}});
race38({k:'coord',n:'Toạ độ ô',e:'🗺️',lv:1,desc:'Đọc toạ độ của hình trên bảng: chữ cái là cột, số là hàng (ví dụ C3)',gen(r,lv){const n=lv===1?4:lv===2?6:8,cx=ri32(r,0,n-1),cy=ri32(r,0,n-1),A='ABCDEFGH',e=pk32(r,['🍓','⭐','🐱','💎','🌸','🚗']),x=A[cx]+(cy+1);
  let h='<table class="rc38-co"><tr><th></th>'+[...A.slice(0,n)].map(c=>`<th>${c}</th>`).join('')+'</tr>';for(let y=0;y<n;y++){h+=`<tr><th>${y+1}</th>`;for(let i=0;i<n;i++)h+=`<td>${i===cx&&y===cy?e:''}</td>`;h+='</tr>'}h+='</table>';
  const C=[];for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1]]){const a=cx+dx,b=cy+dy;if(a>=0&&b>=0&&a<n&&b<n)C.push(A[a]+(b+1))}C.push(A[Math.min(n-1,cy)]+(Math.min(n-1,cx)+1));return {q:h,...op32(r,x,C.filter(c=>c!==x))}}});
const NM38=['An','Bình','Chi','Dũng','Hoa','Khoa','Lan','Minh','Nam','Phương','Quân','Thảo'];
race38({k:'tall',n:'Ai cao nhất?',e:'📏',lv:1,desc:'Đọc các câu so sánh chiều cao rồi suy ra ai cao nhất hoặc thấp nhất',gen(r,lv){const n=lv+2,P=sh32(NM38,r).slice(0,n),S=[];for(let i=0;i<n-1;i++)S.push(r()<.5?`${P[i]} cao hơn ${P[i+1]}`:`${P[i+1]} thấp hơn ${P[i]}`);
  const hi=r()<.5;return {q:tx38(sh32(S,r).map(x=>'• '+x).join('<br>')+`<br><b>Ai ${hi?'CAO':'THẤP'} nhất?</b>`),...op32(r,hi?P[0]:P[n-1],P)}}});
race38({k:'word',n:'Toán đố nhanh',e:'📝',lv:1,desc:'Bài toán đố quen thuộc: tuổi anh em, gà và chó, chia kẹo, chu vi hình chữ nhật…',gen(r,lv){const f=ri32(r,0,lv===1?2:4);let q,x;
  if(f===0){const e=ri32(r,3,15),d=ri32(r,1,9);q=`Anh hơn em <b>${d}</b> tuổi. Tổng tuổi hai anh em là <b>${2*e+d}</b>. Em bao nhiêu tuổi?`;x=e}
  else if(f===1){const k=ri32(r,3,9),m=ri32(r,3,12);q=`Có <b>${k*m}</b> cái kẹo chia đều cho <b>${k}</b> bạn. Mỗi bạn được mấy cái?`;x=m}
  else if(f===2){const w=ri32(r,2,12),l=w+ri32(r,1,10);q=`Hình chữ nhật có chu vi <b>${2*(w+l)} cm</b>, chiều dài <b>${l} cm</b>. Chiều rộng bao nhiêu cm?`;x=w}
  else if(f===3){const c=ri32(r,4,20),g=ri32(r,4,20);q=`Vừa gà vừa chó có <b>${c+g}</b> con, đếm được <b>${2*g+4*c}</b> chân. Có mấy con chó?`;x=c}
  else{const c=ri32(r,4,12),k=ri32(r,2,4),y=ri32(r,2,8),fa=k*(c+y)-y;if(fa-c<18)return this.gen(seeded(Math.floor(r()*1e9)+7),lv);q=`Bố <b>${fa}</b> tuổi, con <b>${c}</b> tuổi. Sau bao nhiêu năm nữa tuổi bố gấp <b>${k}</b> lần tuổi con?`;x=y}
  return {q:tx38(q),...op32(r,x,nr32(x,1).filter(v=>v>0))}}});
race38({k:'sale',n:'Săn giảm giá',e:'🏷️',lv:1,desc:'Món đồ giảm giá bao nhiêu phần trăm — giá còn lại bao nhiêu?',gen(r,lv){const P=ri32(r,lv===1?2:3,lv===1?10:lv===2?30:99)*50000,pc=pk32(r,lv===1?[10,20,50]:[10,15,20,25,30,40,70]),x=P*(100-pc)/100,E=pk32(r,['👗','👟','🎒','⌚','🎧','🧸','👜','🕶️']);
  return {q:tx38(`${E} Giá <b>${vn32(P)}đ</b>, giảm <b>${pc}%</b>. Giá còn lại?`),...op32(r,x,[P*pc/100,x+P/10,x-P/10,x+P/20,x-P/20,P-pc*1000].filter(v=>v>0&&v!==x),v=>vn32(v)+'đ')}}});
race38({k:'cntl',n:'Đếm chữ cái',e:'🔤',lv:1,desc:'Trong dãy chữ, chữ được hỏi xuất hiện bao nhiêu lần?',cat:'speed',gen(r,lv){const S=sh32('ABDEHMNOPRSUW'.split(''),r).slice(0,lv===1?3:4),n=lv===1?10:lv===2?14:18;let t='';for(let i=0;i<n;i++)t+=pk32(r,S);const c=pk32(r,S),x=t.split(c).length-1;
  return {q:`<div class="rc38-str">${t}</div>${tx38(`Có bao nhiêu chữ <b>${c}</b>?`)}`,...op32(r,x,nr32(x,1))}}});
const AR38={L:'⬅️',R:'➡️',U:'⬆️',D:'⬇️'},ARN38={L:'⬅️ Trái',R:'➡️ Phải',U:'⬆️ Lên',D:'⬇️ Xuống'};
race38({k:'flank',n:'Mũi tên ở giữa',e:'➡️',lv:1,cat:'speed',desc:'Chỉ nhìn mũi tên Ở GIỮA và chọn hướng của nó — các mũi tên hai bên cố tình gây nhiễu',gen(r,lv){const K=lv===1?['L','R']:['L','R','U','D'],c=pk32(r,K),f=r()<.5?c:pk32(r,K.filter(x=>x!==c)),n=lv===3?7:5,A=Array(n).fill(f);A[n>>1]=c;
  return {q:`<div class="rc38-arr">${A.map(x=>AR38[x]).join('')}</div>`,o:K.map(x=>ARN38[x]),a:K.indexOf(c)}}});
function sc38(e,n,r){return sh32([...Array(30).keys()],r).slice(0,n).map(c=>`<i style="left:${(c%6)*16+ri32(r,0,3)}%;top:${Math.floor(c/6)*19+ri32(r,0,3)}%">${e}</i>`).join('')}
race38({k:'more',n:'Bên nào nhiều hơn?',e:'⚖️',lv:1,cat:'speed',desc:'Hai ô đầy hình rải lung tung — liếc nhanh và chọn bên có NHIỀU hình hơn (hoặc bằng nhau)',gen(r,lv){const e=pk32(r,['🍓','⭐','🐟','🌸','🍬','🐞']),a=ri32(r,5,lv===1?12:20),tie=r()<.15,d=tie?0:ri32(r,1,lv===1?4:lv===2?2:1)*(r()<.5?1:-1),b=Math.max(2,a+d);
  const x=a===b?2:a>b?0:1;return {q:`<div class="rc38-two"><div>${sc38(e,a,r)}</div><div>${sc38(e,b,r)}</div></div>`,o:['⬅️ Bên trái','Bên phải ➡️','🤝 Bằng nhau'],a:x}}});

/* ================= B. KIẾN THỨC PHỔ THÔNG (dữ liệu đã kiểm) ================= */
const TN38=sp38(`Ăn quả nhớ kẻ ___ cây|trồng|hái,bán,mua
Uống nước nhớ ___|nguồn|sông,biển,mưa
Có công mài sắt, có ngày nên ___|kim|dao,búa,vàng
Gần mực thì đen, gần đèn thì ___|sáng|tối,vàng,ấm
Một cây làm chẳng nên non, ba cây chụm lại nên hòn ___ cao|núi|tháp,đồi,nhà
Lá lành đùm lá ___|rách|khô,vàng,non
Không thầy đố mày làm ___|nên|ra,được,xong
Tốt gỗ hơn tốt nước ___|sơn|vôi,màu,men
Đi một ngày đàng học một ___ khôn|sàng|thúng,rổ,mẹt
Nước chảy đá ___|mòn|lăn,trôi,vỡ
Thương người như thể thương ___|thân|mình,nhà,con
Kiến tha lâu cũng đầy ___|tổ|tủ,hang,ổ
Tiên học lễ, hậu học ___|văn|toán,chữ,nghề
Chị ngã em ___|nâng|đỡ,cười,chạy
Ở hiền gặp ___|lành|may,phúc,vui
Gieo gió gặt ___|bão|mưa,sấm,lũ
Ăn cây nào rào cây ___|ấy|đó,này,kia
Mất bò mới lo làm ___|chuồng|rào,nhà,cổng
Tre già măng ___|mọc|non,lên,xanh
Trăm nghe không bằng một ___|thấy|lần,nhìn,biết
Lời nói chẳng mất tiền mua, lựa lời mà nói cho vừa lòng ___|nhau|người,ai,ta
Công cha như núi Thái Sơn, nghĩa mẹ như nước trong ___ chảy ra|nguồn|sông,suối,khe
Bầu ơi thương lấy ___ cùng, tuy rằng khác giống nhưng chung một giàn|bí|mướp,dưa,cà
Nhiễu điều phủ lấy giá ___, người trong một nước phải thương nhau cùng|gương|đèn,bàn,khung
Một con ngựa đau cả tàu bỏ ___|cỏ|ăn,chạy,lúa
Đói cho sạch, rách cho ___|thơm|lành,trắng,đẹp
Chuồn chuồn bay thấp thì ___, bay cao thì nắng, bay vừa thì râm|mưa|bão,gió,rét
Có chí thì ___|nên|thành,được,giàu
Học ăn, học nói, học gói, học ___|mở|buộc,cười,viết
Cái nết đánh chết cái ___|đẹp|xấu,tốt,giàu
Mưa dầm thấm ___|lâu|sâu,đất,mau
Ăn vóc học ___|hay|giỏi,nhiều,chăm
Nói có sách, mách có ___|chứng|người,tình,lý
Rút dây động ___|rừng|cây,nhà,cành
Môi hở răng ___|lạnh|đau,buốt,khô
Cháy nhà ra mặt ___|chuột|mèo,người,ma
Ếch ngồi đáy ___|giếng|ao,hồ,vũng
Đàn gảy tai ___|trâu|bò,voi,ngựa
Vẽ rắn thêm ___|chân|đuôi,cánh,sừng
Nước xa không cứu được lửa ___|gần|to,nhà,cháy
Thuận buồm xuôi ___|gió|nước,dòng,thuyền
Chân cứng đá ___|mềm|vỡ,lăn,mòn
Tháng năm chưa nằm đã sáng, tháng mười chưa cười đã ___|tối|sáng,khuya,mưa
Một nắng hai ___|sương|mưa,gió,đêm
Ăn cháo đá ___|bát|chén,nồi,mâm
Lên thác xuống ___|ghềnh|đồi,dốc,núi
Ba chìm bảy ___|nổi|trôi,lặn,mươi
Đồng cam cộng ___|khổ|sướng,cực,vui
Dục tốc bất ___|đạt|thành,ổn,nên
Một điều nhịn chín điều ___|lành|vui,hay,yên
Giấy rách phải giữ lấy ___|lề|lòng,nếp,mép
Ăn trông nồi, ngồi trông ___|hướng|người,ghế,cửa
Học thầy không tày học ___|bạn|sách,người,trò
Muốn sang thì bắc cầu ___|kiều|tre,khỉ,gỗ
Thất bại là mẹ thành ___|công|đạt,tựu,danh
Ăn có nhai, nói có ___|nghĩ|lời,lý,suy
Có làm thì mới có ___|ăn|tiền,của,lộc
Một chữ cũng là thầy, nửa chữ cũng là ___|thầy|trò,chữ,người`);
race38({k:'proverb',n:'Điền tục ngữ',e:'📜',desc:'Điền từ còn thiếu vào câu tục ngữ, thành ngữ, ca dao Việt Nam quen thuộc',gen(r,lv,p,k,sd){return qa38(TN38,it=>tx38(it[0].replace('___','<b class="rc32-hl">___</b>')),k,sd,r)}});
const CT38=sp38(`trân trọng|chân trọng
sáng suốt|sáng xuốt
xuất sắc|suất sắc
sản xuất|sản suất
chăm chỉ|trăm chỉ
dành dụm|giành dụm
giành giật|dành giật
rực rỡ|rực rở
sạch sẽ|sạch sẻ
lẽ phải|lẻ phải
bổ sung|bổ xung
chẩn đoán|chuẩn đoán
sửa chữa|sữa chữa
nghỉ ngơi|nghĩ ngơi
suy nghĩ|suy nghỉ
giản dị|dản dị
dịu dàng|dịu giàng
chia sẻ|chia sẽ
xinh xắn|sinh sắn
sung sướng|xung sướng
rộn ràng|dộn dàng
bát ngát|bát ngác
kiên trì|kiêng trì
khuyến khích|khuyếch khích
yên tĩnh|yên tỉnh
chậm trễ|chậm trể
mãi mãi|mải mãi
vững chãi|vững trãi
chính xác|chính sác
xôn xao|sôn sao
sắp xếp|sắp sếp
xao xuyến|sao xuyến
chuyên cần|truyên cần
trải nghiệm|chải nghiệm
trong trẻo|chong chẻo
tranh giành|tranh dành
dữ dội|giữ dội
lãng phí|lảng phí
ngẫm nghĩ|ngẩm nghĩ
đẹp đẽ|đẹp đẻ
vẻ vang|vẽ vang
chói chang|trói chang`);
race38({k:'spellvn',n:'Chính tả tiếng Việt',e:'✏️',desc:'Phân biệt s/x, ch/tr, d/gi/r, dấu hỏi/ngã: chọn từ viết ĐÚNG (hoặc từ viết SAI) chính tả',gen(r,lv,p,k,sd){const it=ql38(CT38,k,sd),wr=r()<.3,O=sh32(CT38.filter(x=>x!==it),r).slice(0,3);
  return wr?{q:tx38('Từ nào viết <b class="rc32-hl">SAI</b> chính tả?'),...op32(r,it[1],O.map(x=>x[0]))}:{q:tx38('Từ nào viết <b>ĐÚNG</b> chính tả?'),...op32(r,it[0],O.map(x=>x[1]))}}});
const DN38=sp38(`siêng năng|chăm chỉ
dũng cảm|can đảm
thông minh|sáng dạ
hạnh phúc|sung sướng
đất nước|tổ quốc
lợn|heo
ngô|bắp
dứa|thơm
bát|chén
quả|trái
ô tô|xe hơi
máy bay|tàu bay
chăm sóc|săn sóc
giúp đỡ|hỗ trợ
nhanh nhẹn|lanh lợi
cẩn thận|kỹ lưỡng
bao la|mênh mông
yên tĩnh|tĩnh lặng
hiền lành|hiền hậu
kiên trì|bền bỉ
giản dị|mộc mạc
trung thực|thật thà
ngăn nắp|gọn gàng
to lớn|khổng lồ
xinh đẹp|xinh xắn
vui vẻ|vui tươi
nhỏ bé|bé nhỏ
cha|bố
ốm|bệnh
chết|mất`);
race38({k:'syn',n:'Từ đồng nghĩa',e:'🟰',desc:'Chọn từ có nghĩa giống (gần giống) với từ đã cho',gen(r,lv,p,k,sd){const it=ql38(DN38,k,sd),f=r()<.5,[a,b]=f?it:[it[1],it[0]];return {q:tx38(`Từ nào <b>đồng nghĩa</b> với “<b>${a}</b>”?`),...op32(r,b,sh32(DN38.filter(x=>x!==it),r).slice(0,6).map(x=>x[r()<.5?0:1]))}}});
const DV38=sp38(`🐬 Cá heo|Thú
🐳 Cá voi|Thú
🦇 Con dơi|Thú
🦭 Hải cẩu|Thú
🦘 Chuột túi|Thú
🐘 Con voi|Thú
🦦 Rái cá|Thú
🐧 Chim cánh cụt|Chim
🦩 Hồng hạc|Chim
🦉 Cú mèo|Chim
🐔 Con gà|Chim
🦆 Con vịt|Chim
🦅 Đại bàng|Chim
🦈 Cá mập|Cá
🐡 Cá nóc|Cá
🐟 Cá chép|Cá
🐸 Con ếch|Lưỡng cư
🐊 Cá sấu|Bò sát
🐢 Con rùa|Bò sát
🐍 Con rắn|Bò sát
🦎 Thằn lằn|Bò sát
🐝 Con ong|Côn trùng
🦋 Con bướm|Côn trùng
🐞 Bọ rùa|Côn trùng
🐜 Con kiến|Côn trùng
🦗 Con dế|Côn trùng
🐙 Bạch tuộc|Thân mềm
🦑 Con mực|Thân mềm
🐌 Ốc sên|Thân mềm`);
race38({k:'animal',n:'Phân loại động vật',e:'🐬',desc:'Con vật này thuộc nhóm nào: thú, chim, cá, bò sát, lưỡng cư, côn trùng hay thân mềm? (Cá heo là thú đấy!)',gen(r,lv,p,k,sd){return qa38(DV38,it=>{const [e,...n]=it[0].split(' ');return em38(e,n.join(' '))},k,sd,r,{pool:['Thú','Chim','Cá','Bò sát','Lưỡng cư','Côn trùng','Thân mềm']})}});
const TT38=sp38(`Một đội bóng đá trên sân có mấy người?|11|5,7,9
Một đội bóng rổ trên sân có mấy người?|5|6,7,4
Một đội bóng chuyền trên sân có mấy người?|6|5,7,8
Một đội bóng chuyền bãi biển có mấy người?|2|3,4,6
Một đội futsal (bóng đá trong nhà) trên sân có mấy người?|5|6,7,4
Một đội bóng ném trên sân có mấy người?|7|6,9,11
Một đội bóng chày trên sân có mấy người?|9|7,11,10
Một đội khúc côn cầu trên băng có mấy người trên sân?|6|5,7,11
World Cup bóng đá tổ chức mấy năm một lần?|4|2,3,5
Thế vận hội (Olympic) mùa hè tổ chức mấy năm một lần?|4|2,3,5
Biểu tượng Olympic có mấy vòng tròn?|5|4,6,7
Mỗi hiệp chính của trận bóng đá dài bao nhiêu phút?|45|30,40,50
Mỗi bên cờ vua có bao nhiêu quân?|16|12,14,18
Bàn cờ vua có bao nhiêu ô?|64|49,81,100
Mỗi bên cờ tướng có bao nhiêu quân?|16|14,15,18
Chạy marathon dài khoảng bao nhiêu km?|42,195 km|21,1 km;32,5 km;50 km
Ném bóng rổ vào từ ngoài vạch ba điểm được mấy điểm?|3|2,1,4
Cầu lông: mỗi ván thắng khi được bao nhiêu điểm (khi không hoà 20–20)?|21|11,15,25
Bóng bàn: mỗi ván thắng khi được bao nhiêu điểm (khi không hoà 10–10)?|11|15,21,9
Bóng chuyền: mỗi hiệp (trừ hiệp quyết định) đến bao nhiêu điểm?|25|15,21,30
Thẻ nào khiến cầu thủ bóng đá bị đuổi khỏi sân?|Thẻ đỏ|Thẻ vàng,Thẻ xanh,Thẻ trắng
SEA Games là đại hội thể thao của khu vực nào?|Đông Nam Á|Châu Á,Đông Á,Nam Á
Môn thể thao chơi trên sân có 18 lỗ là?|Golf|Bi-a,Bowling,Cricket
Vovinam còn được gọi là gì?|Việt Võ Đạo|Thái cực quyền,Karate,Vịnh Xuân
Môn nào dùng quả cầu có lông và vợt?|Cầu lông|Quần vợt,Bóng bàn,Đá cầu`);
race38({k:'sport',n:'Thể thao vui',e:'🏅',desc:'Câu hỏi thể thao phổ thông: số người mỗi đội, luật tính điểm, sự kiện lớn',gen(r,lv,p,k,sd){return qa38(TT38,it=>tx38(it[0]),k,sd,r)}});
const EL38=sp38(`Vàng|Au
Bạc|Ag
Sắt|Fe
Đồng|Cu
Natri|Na
Kali|K
Chì|Pb
Thuỷ ngân|Hg
Oxi|O
Hiđro|H
Cacbon|C
Nitơ|N
Canxi|Ca
Kẽm|Zn
Nhôm|Al
Lưu huỳnh|S
Clo|Cl
Heli|He
Magie|Mg
Photpho|P
Thiếc|Sn
Iot|I
Neon|Ne
Bạch kim|Pt
Silic|Si
Flo|F
Liti|Li`);
race38({k:'elem',n:'Ký hiệu hoá học',e:'⚗️',desc:'Ghép tên nguyên tố với ký hiệu hoá học (vàng là Au, sắt là Fe…)',gen(r,lv,p,k,sd){const it=ql38(EL38,k,sd);return r()<.5?{q:big32(it[0]),...op32(r,it[1],EL38.map(x=>x[1]))}:{q:big32(it[1]),...op32(r,it[0],EL38.map(x=>x[0]))}}});
const TI38=sp38(`Nhật Bản 🇯🇵|Yên
Hàn Quốc 🇰🇷|Won
Trung Quốc 🇨🇳|Nhân dân tệ
Thái Lan 🇹🇭|Baht
Hoa Kỳ 🇺🇸|Đô la Mỹ
Vương quốc Anh 🇬🇧|Bảng Anh
Pháp 🇫🇷|Euro
Đức 🇩🇪|Euro
Ý 🇮🇹|Euro
Ấn Độ 🇮🇳|Rupee
Nga 🇷🇺|Rúp
Lào 🇱🇦|Kíp
Campuchia 🇰🇭|Riel
Indonesia 🇮🇩|Rupiah
Malaysia 🇲🇾|Ringgit
Mexico 🇲🇽|Peso
Thuỵ Sĩ 🇨🇭|Franc
Brazil 🇧🇷|Real
Việt Nam 🇻🇳|Đồng
Myanmar 🇲🇲|Kyat
Thổ Nhĩ Kỳ 🇹🇷|Lira
Ả Rập Xê Út 🇸🇦|Riyal
Nam Phi 🇿🇦|Rand
Thuỵ Điển 🇸🇪|Krona`);
race38({k:'money',n:'Tiền tệ các nước',e:'💱',desc:'Mỗi nước dùng đồng tiền gì? (Yên Nhật, Won Hàn, Baht Thái…)',gen(r,lv,p,k,sd){return qa38(TI38,it=>big32(it[0]),k,sd,r)}});
const NN38=sp38(`🇧🇷 Ở Brazil người ta nói tiếng gì?|Bồ Đào Nha|Tây Ban Nha,Pháp,Ý
🇲🇽 Ở Mexico người ta nói tiếng gì?|Tây Ban Nha|Bồ Đào Nha,Anh,Pháp
🇦🇷 Ở Argentina người ta nói tiếng gì?|Tây Ban Nha|Bồ Đào Nha,Ý,Anh
🇨🇱 Ở Chile người ta nói tiếng gì?|Tây Ban Nha|Bồ Đào Nha,Anh,Pháp
🇪🇬 Ở Ai Cập người ta nói tiếng gì?|Ả Rập|Ba Tư,Thổ Nhĩ Kỳ,Hy Lạp
🇦🇹 Ở Áo người ta nói tiếng gì?|Đức|Áo,Hà Lan,Pháp
🇦🇺 Ở Úc người ta nói tiếng gì?|Anh|Úc,Pháp,Hà Lan
🇮🇷 Ở Iran người ta nói tiếng gì?|Ba Tư|Ả Rập,Thổ Nhĩ Kỳ,Hindi
🇦🇴 Ở Angola người ta nói tiếng gì?|Bồ Đào Nha|Pháp,Anh,Tây Ban Nha
🇸🇳 Ở Senegal người ta nói tiếng gì (ngôn ngữ chính thức)?|Pháp|Anh,Bồ Đào Nha,Tây Ban Nha
👋 “Bonjour” là lời chào tiếng gì?|Pháp|Ý,Tây Ban Nha,Bồ Đào Nha
👋 “Hola” là lời chào tiếng gì?|Tây Ban Nha|Ý,Pháp,Bồ Đào Nha
👋 “Ciao” là lời chào tiếng gì?|Ý|Tây Ban Nha,Pháp,Đức
👋 “Konnichiwa” là lời chào tiếng gì?|Nhật|Hàn,Trung,Thái
👋 “Annyeonghaseyo” là lời chào tiếng gì?|Hàn|Nhật,Trung,Thái
👋 “Nǐ hǎo” là lời chào tiếng gì?|Trung|Nhật,Hàn,Thái
👋 “Sawasdee” là lời chào tiếng gì?|Thái|Lào,Khmer,Indonesia
👋 “Sabaidee” là lời chào tiếng gì?|Lào|Thái,Khmer,Myanmar
👋 “Namaste” là lời chào tiếng gì?|Hindi|Thái,Ba Tư,Ả Rập
👋 “Guten Tag” là lời chào tiếng gì?|Đức|Hà Lan,Thuỵ Điển,Anh
👋 “Olá” là lời chào tiếng gì?|Bồ Đào Nha|Tây Ban Nha,Ý,Pháp
👋 “Merhaba” là lời chào tiếng gì?|Thổ Nhĩ Kỳ|Hy Lạp,Ba Tư,Nga
👋 “Aloha” là lời chào của vùng nào?|Hawaii|New Zealand,Tahiti,Fiji
🙏 “Merci” nghĩa là cảm ơn trong tiếng gì?|Pháp|Ý,Tây Ban Nha,Đức
🙏 “Gracias” nghĩa là cảm ơn trong tiếng gì?|Tây Ban Nha|Ý,Bồ Đào Nha,Pháp
🙏 “Grazie” nghĩa là cảm ơn trong tiếng gì?|Ý|Tây Ban Nha,Pháp,Bồ Đào Nha
🙏 “Arigatou” nghĩa là cảm ơn trong tiếng gì?|Nhật|Hàn,Trung,Thái
🙏 “Kamsahamnida” nghĩa là cảm ơn trong tiếng gì?|Hàn|Nhật,Trung,Thái
🙏 “Xièxie” nghĩa là cảm ơn trong tiếng gì?|Trung|Nhật,Hàn,Thái
🙏 “Danke” nghĩa là cảm ơn trong tiếng gì?|Đức|Hà Lan,Thuỵ Điển,Nga
🙏 “Obrigado” nghĩa là cảm ơn trong tiếng gì?|Bồ Đào Nha|Tây Ban Nha,Ý,Pháp
🙏 “Spasibo” nghĩa là cảm ơn trong tiếng gì?|Nga|Ba Lan,Đức,Thổ Nhĩ Kỳ
🙏 “Shukran” nghĩa là cảm ơn trong tiếng gì?|Ả Rập|Ba Tư,Thổ Nhĩ Kỳ,Hindi
🙏 “Tack” nghĩa là cảm ơn trong tiếng gì?|Thuỵ Điển|Đức,Hà Lan,Nga
🙏 “Asante” nghĩa là cảm ơn trong tiếng gì?|Swahili|Ả Rập,Hindi,Hawaii`);
race38({k:'lang',n:'Ngôn ngữ thế giới',e:'🌐',desc:'Lời chào, lời cảm ơn và ngôn ngữ chính ở các nước trên thế giới',gen(r,lv,p,k,sd){return qa38(NN38,it=>tx38(it[0]),k,sd,r)}});
const KQ38=sp38(`Tháp Eiffel|Pháp
Đấu trường La Mã (Colosseum)|Ý
Tháp nghiêng Pisa|Ý
Kim tự tháp Giza|Ai Cập
Vạn Lý Trường Thành|Trung Quốc
Lăng Taj Mahal|Ấn Độ
Tháp đồng hồ Big Ben|Anh
Tượng Nữ thần Tự do|Hoa Kỳ
Cầu Cổng Vàng (Golden Gate)|Hoa Kỳ
Nhà hát Opera Sydney|Úc
Đền Angkor Wat|Campuchia
Thành cổ Machu Picchu|Peru
Tượng Chúa Cứu Thế trên núi Corcovado|Brazil
Núi Phú Sĩ|Nhật Bản
Toà tháp Burj Khalifa|UAE
Nhà thờ Sagrada Família|Tây Ban Nha
Cổng Brandenburg|Đức
Điện Kremlin|Nga
Vịnh Hạ Long|Việt Nam
Phố cổ Hội An|Việt Nam
Tháp đôi Petronas|Malaysia
Đền Borobudur|Indonesia
Vòng đá Stonehenge|Anh
Đền Parthenon trên đồi Acropolis|Hy Lạp
Tượng đá Moai trên Đảo Phục Sinh|Chile
Kim tự tháp Chichén Itzá|Mexico
Thành cổ Petra|Jordan`);
race38({k:'landmark',n:'Kỳ quan ở đâu?',e:'🗺️',desc:'Công trình, danh thắng nổi tiếng này ở nước nào?',gen(r,lv,p,k,sd){return qa38(KQ38,it=>tx38('📍 <b>'+it[0]+'</b>'),k,sd,r)}});
const MA38=sp38(`🍣 Sushi|Nhật Bản
🍤 Tempura|Nhật Bản
🥬 Kimchi|Hàn Quốc
🍚 Bibimbap (cơm trộn)|Hàn Quốc
🍕 Pizza|Ý
🌮 Taco|Mexico
🍜 Phở|Việt Nam
🥖 Bánh mì kẹp kiểu Việt|Việt Nam
🥘 Paella|Tây Ban Nha
🥐 Bánh sừng bò (croissant)|Pháp
🍲 Tom yum|Thái Lan
🍝 Pad Thai|Thái Lan
🐟 Fish and chips|Anh
🥙 Kebab Döner|Thổ Nhĩ Kỳ
🍲 Feijoada|Brazil
🍟 Poutine|Canada
🍲 Goulash|Hungary
🍆 Moussaka|Hy Lạp
🦆 Vịt quay Bắc Kinh|Trung Quốc
🥟 Dim sum (điểm tâm)|Trung Quốc
🍗 Gà tandoori|Ấn Độ
🍛 Nasi lemak|Malaysia
🍖 Adobo|Philippines
🥩 Wiener Schnitzel|Áo
🫕 Fondue phô mai|Thuỵ Sĩ
🧇 Bánh quế Brussels (waffle)|Bỉ`);
race38({k:'dish',n:'Món ăn nước nào?',e:'🍣',desc:'Món ăn nổi tiếng này là đặc sản của nước nào?',gen(r,lv,p,k,sd){return qa38(MA38,it=>{const [e,...n]=it[0].split(' ');return em38(e,n.join(' '))},k,sd,r)}});
const LE38=sp38(`Tết Dương lịch|1/1
Ngày thành lập Đảng Cộng sản Việt Nam|3/2
Lễ Tình nhân (Valentine)|14/2
Ngày Thầy thuốc Việt Nam|27/2
Ngày Biên phòng toàn dân|3/3
Ngày Quốc tế Phụ nữ|8/3
Ngày Quốc tế Hạnh phúc|20/3
Ngày thành lập Đoàn TNCS Hồ Chí Minh|26/3
Ngày Thể thao Việt Nam|27/3
Ngày Văn hoá các dân tộc Việt Nam|19/4
Ngày Sách và Văn hoá đọc Việt Nam|21/4
Ngày Trái Đất|22/4
Ngày Giải phóng miền Nam, thống nhất đất nước|30/4
Ngày Quốc tế Lao động|1/5
Ngày Chiến thắng Điện Biên Phủ|7/5
Ngày Khoa học và Công nghệ Việt Nam|18/5
Ngày sinh Chủ tịch Hồ Chí Minh|19/5
Ngày Quốc tế Thiếu nhi|1/6
Ngày Môi trường thế giới|5/6
Ngày Báo chí Cách mạng Việt Nam|21/6
Ngày Gia đình Việt Nam|28/6
Ngày Thương binh – Liệt sĩ|27/7
Ngày Cách mạng tháng Tám thành công|19/8
Ngày Quốc khánh nước CHXHCN Việt Nam|2/9
Ngày Quốc tế Người cao tuổi|1/10
Ngày Giải phóng Thủ đô|10/10
Ngày Doanh nhân Việt Nam|13/10
Ngày Phụ nữ Việt Nam|20/10
Lễ hội Halloween|31/10
Ngày Pháp luật Việt Nam|9/11
Ngày Nhà giáo Việt Nam|20/11
Ngày thành lập Quân đội nhân dân Việt Nam|22/12
Lễ Giáng sinh|25/12
Tết Nguyên đán|1/1 âm lịch
Tết Nguyên tiêu (Rằm tháng Giêng)|15/1 âm lịch
Giỗ Tổ Hùng Vương|10/3 âm lịch
Tết Đoan ngọ|5/5 âm lịch
Lễ Vu Lan|15/7 âm lịch
Tết Trung thu|15/8 âm lịch
Ông Công ông Táo về trời|23/12 âm lịch`);
race38({k:'holiday',n:'Ngày lễ trong năm',e:'🎌',desc:'Ngày lễ, ngày kỷ niệm quen thuộc rơi vào ngày nào? (có cả các ngày tính theo âm lịch)',gen(r,lv,p,k,sd){const it=ql38(LE38,k,sd),am=/âm/.test(it[1]),P=LE38.filter(x=>/âm/.test(x[1])===am).map(x=>x[1]);
  if(r()<.7)return {q:tx38('📅 <b>'+it[0]+'</b> là ngày nào?'),...op32(r,it[1],P)};return {q:big32('📅 '+it[1]),wide:1,...op32(r,it[0],LE38.filter(x=>/âm/.test(x[1])===am).map(x=>x[0]))}}});
const AT38=sp38(`☎️ Gọi số nào khi có cháy nổ?|114|113,115,111
☎️ Gọi số nào để gọi xe cấp cứu y tế?|115|113,114,116
☎️ Gọi số nào để báo Công an?|113|114,115,112
☎️ Tổng đài quốc gia bảo vệ trẻ em là số nào?|111|112,113,119
☎️ Số khẩn cấp tìm kiếm cứu nạn là số nào?|112|111,114,118
🚦 Đèn tín hiệu giao thông màu đỏ nghĩa là gì?|Dừng lại|Được đi,Đi chậm,Rẽ phải
🚦 Đèn xanh nghĩa là gì?|Được đi|Dừng lại,Bấm còi,Quay đầu
🚦 Đèn vàng (không nhấp nháy) nghĩa là gì?|Dừng trước vạch, trừ khi đã đi quá vạch|Tăng tốc vượt qua,Được đi bình thường,Bấm còi rồi đi
🛵 Đi xe máy, xe đạp điện phải làm gì?|Đội mũ bảo hiểm cài quai|Bật đèn pha,Đi giữa đường,Chở ba người
🚶 Người đi bộ sang đường ở đâu?|Vạch kẻ đường cho người đi bộ|Giữa ngã tư,Bất kỳ chỗ nào,Dưới gầm cầu
🍺 Đã uống rượu bia thì sao?|Không được lái xe|Lái chậm là được,Lái nếu thấy tỉnh,Chỉ được đi xe máy
🔥 Có khói khi hoả hoạn, nên làm gì?|Cúi thấp người, che mũi bằng khăn ướt|Đứng thẳng chạy nhanh,Đi thang máy,Mở toang cửa sổ phòng cháy
🏢 Khi toà nhà cháy, không nên dùng gì?|Thang máy|Cầu thang bộ,Khăn ướt,Lối thoát hiểm
🌍 Động đất khi đang ở trong nhà, nên làm gì?|Núp dưới gầm bàn chắc, che đầu|Chạy ra ban công,Đứng cạnh cửa kính,Đi thang máy xuống
🩹 Bị bỏng nhẹ, sơ cứu thế nào?|Xả nước mát sạch 15–20 phút|Chườm đá trực tiếp,Bôi kem đánh răng,Bôi nước mắm
🩸 Bị chảy máu cam, nên làm gì?|Ngồi, hơi cúi đầu, bóp chặt cánh mũi|Ngửa đầu ra sau,Nằm ngửa,Nhét giấy rồi chạy nhảy
⚡ Thấy người bị điện giật, việc đầu tiên?|Ngắt nguồn điện hoặc dùng vật khô cách điện tách ra|Dùng tay kéo ngay,Tạt nước vào người,Dùng thanh sắt gạt ra
🏊 Thấy người đuối nước mà mình không biết bơi?|Hô hoạn, ném phao hoặc vật nổi|Nhảy xuống cứu ngay,Bỏ đi,Quay video`);
race38({k:'safety',n:'An toàn & khẩn cấp',e:'🚨',desc:'Số điện thoại khẩn cấp, luật giao thông cơ bản và kỹ năng an toàn ai cũng nên biết',gen(r,lv,p,k,sd){return qa38(AT38,it=>tx38(it[0]),k,sd,r,{wide:1})}});
const CT_38=sp38(`Lý Thông, chằn tinh, cây đàn thần|Thạch Sanh
Cá bống, chim vàng anh, quả thị|Tấm Cám
Voi chín ngà, gà chín cựa, ngựa chín hồng mao|Sơn Tinh, Thủy Tinh
Ngựa sắt, roi sắt, đánh giặc Ân|Thánh Gióng
“Khắc nhập, khắc xuất!”|Cây tre trăm đốt
Chim thần, túi ba gang, ăn khế trả vàng|Cây khế
Lang Liêu dâng bánh lên vua Hùng|Bánh chưng, bánh giầy
Mai An Tiêm trồng dưa trên đảo hoang|Sự tích dưa hấu
Chàng trai hình quả dừa chăn bò cho phú ông|Sọ Dừa
Lạc Long Quân, Âu Cơ, bọc trăm trứng|Con Rồng cháu Tiên
Vua Lê Lợi trả gươm cho Rùa Vàng|Sự tích Hồ Gươm
Chàng trai nghèo đóng khố gặp công chúa Tiên Dung|Chử Đồng Tử
Hai anh em Tân, Lang và người vợ|Sự tích trầu cau
Cóc, cua, gấu, hổ, ong… lên kiện ông Trời|Cóc kiện trời
Cuộc chạy thi, kẻ chậm mà chắc về nhất|Rùa và Thỏ
Chiếc giày thuỷ tinh, quả bí ngô hoá cỗ xe|Cô bé Lọ Lem
Bảy chú lùn, quả táo độc, gương thần|Bạch Tuyết
Đổi giọng hát lấy đôi chân để gặp hoàng tử|Nàng tiên cá
Chó sói giả làm bà ngoại|Cô bé quàng khăn đỏ
Nhà rơm, nhà gỗ, nhà gạch|Ba chú heo con
Bị chê xấu xí, lớn lên thành thiên nga|Vịt con xấu xí
Cây đèn thần và thần đèn|Aladdin
Cậu bé gỗ nói dối là mũi dài ra|Pinocchio
Hạt đậu mọc tới trời, con ngỗng đẻ trứng vàng|Jack và cây đậu thần
Bị kim quay sợi đâm tay, ngủ suốt trăm năm|Người đẹp ngủ trong rừng
“Vừng ơi, mở ra!”|Ali Baba và bốn mươi tên cướp
Mái tóc thật dài thả xuống từ toà tháp|Rapunzel
Xứ Neverland, thuyền trưởng Móc|Peter Pan
Thỏ trắng cầm đồng hồ, mèo Cheshire|Alice ở xứ sở thần tiên
“Nho còn xanh lắm!”|Con cáo và chùm nho`);
race38({k:'tales',n:'Truyện cổ tích nào?',e:'📚',desc:'Nhân vật, chi tiết hoặc câu nói nổi tiếng này thuộc truyện cổ tích, truyền thuyết nào?',gen(r,lv,p,k,sd){return qa38(CT_38,it=>tx38('“'+it[0].replace(/[“”]/g,'')+'”'),k,sd,r)}});
const KH38=sp38(`Định luật vạn vật hấp dẫn|Isaac Newton
Thuyết tương đối|Albert Einstein
Phát hiện thuốc kháng sinh penicillin|Alexander Fleming
Thuyết tiến hoá bằng chọn lọc tự nhiên|Charles Darwin
Bảng tuần hoàn các nguyên tố hoá học|Dmitri Mendeleev
Máy in chữ rời ở châu Âu|Johannes Gutenberg
Chuyến bay có động cơ đầu tiên (1903)|Anh em nhà Wright
Vắc xin phòng bệnh dại|Louis Pasteur
Lực đẩy của chất lỏng lên vật nhúng trong nó|Archimedes
Định lý về ba cạnh tam giác vuông|Pythagoras
Thuyết Mặt Trời là trung tâm (nhật tâm)|Nicolaus Copernicus
Người đầu tiên đặt chân lên Mặt Trăng (1969)|Neil Armstrong
Người đầu tiên bay vào vũ trụ (1961)|Yuri Gagarin
Người Việt Nam đầu tiên bay vào vũ trụ (1980)|Phạm Tuân
Nghiên cứu phóng xạ, hai lần đoạt giải Nobel|Marie Curie
Phát minh ra World Wide Web|Tim Berners-Lee
Được cấp bằng sáng chế điện thoại (1876)|Alexander Graham Bell
Bóng đèn sợi đốt dùng được lâu, đưa vào đời sống|Thomas Edison
Dùng kính thiên văn phát hiện các vệ tinh của Sao Mộc|Galileo Galilei
Cải tiến máy hơi nước|James Watt
Mã điện báo chấm – gạch|Samuel Morse
Ô tô chạy xăng đầu tiên|Karl Benz
Huy chương Fields năm 2010 (người Việt)|Ngô Bảo Châu
Danh y viết “Nam dược thần hiệu”|Tuệ Tĩnh
Danh y Lê Hữu Trác, hiệu là|Hải Thượng Lãn Ông`);
race38({k:'sci',n:'Nhà khoa học & phát minh',e:'🔬',desc:'Phát minh, khám phá hay kỷ lục này gắn với tên ai?',gen(r,lv,p,k,sd){return qa38(KH38,it=>tx38('💡 <b>'+it[0]+'</b>'),k,sd,r)}});
const KV38=sp38(`Nước nguyên chất sôi ở bao nhiêu độ C (áp suất thường)?|100 °C|90 °C,80 °C,120 °C
Nước đóng băng ở bao nhiêu độ C?|0 °C|−10 °C,4 °C,10 °C
Cây xanh hấp thụ khí gì để quang hợp?|Khí cacbonic (CO₂)|Khí oxi (O₂),Khí nitơ (N₂),Khí heli (He)
Con người cần hít khí gì để sống?|Khí oxi|Khí cacbonic,Khí heli,Khí nitơ
Kim loại nào ở thể lỏng ở nhiệt độ phòng?|Thuỷ ngân|Sắt,Nhôm,Đồng
Tốc độ ánh sáng khoảng bao nhiêu?|300.000 km/giây|300 km/giây,30.000 km/giây,3.000.000 km/giây
Người trưởng thành có khoảng bao nhiêu chiếc xương?|206|106,306,156
Người trưởng thành có đủ bao nhiêu chiếc răng (kể cả răng khôn)?|32|28,30,36
Tim người có mấy ngăn?|4|2,3,5
Cầu vồng thường có mấy màu?|7|5,6,8
Trái Đất quay quanh Mặt Trời hết khoảng bao lâu?|365 ngày|30 ngày,24 giờ,100 ngày
Trái Đất tự quay quanh mình hết khoảng bao lâu?|24 giờ|12 giờ,7 ngày,365 ngày
Công thức hoá học của nước là gì?|H₂O|CO₂,O₂,NaCl
Muối ăn có công thức hoá học là gì?|NaCl|H₂O,CO₂,CaCO₃
Trái Đất là hành tinh thứ mấy tính từ Mặt Trời?|Thứ 3|Thứ 2,Thứ 4,Thứ 5
Âm thanh có truyền được trong chân không không?|Không|Có,Truyền nhanh hơn,Chỉ ban đêm
Cái gì nhanh hơn: ánh sáng hay âm thanh?|Ánh sáng|Âm thanh,Bằng nhau,Tuỳ trời
Nam châm hút được vật nào?|Cây đinh sắt|Đồng xu nhôm,Cái cốc thuỷ tinh,Chiếc thìa nhựa
Lá cây có màu xanh là nhờ chất gì?|Diệp lục|Tinh bột,Muối khoáng,Nước
Cơ quan nào bơm máu đi khắp cơ thể?|Tim|Phổi,Gan,Thận
Cơ quan nào giúp lọc máu, tạo nước tiểu?|Thận|Tim,Phổi,Dạ dày
Cơ quan nào giúp con người hô hấp?|Phổi|Tim,Gan,Thận
Xương dài nhất cơ thể người là xương nào?|Xương đùi|Xương cánh tay,Xương sườn,Xương sống
Cơ quan lớn nhất cơ thể người là gì?|Da|Gan,Phổi,Não
Da tạo ra vitamin nào khi gặp ánh nắng?|Vitamin D|Vitamin C,Vitamin A,Vitamin B12
Tế bào máu nào giúp máu đông khi bị đứt tay?|Tiểu cầu|Hồng cầu,Bạch cầu,Huyết tương
Nhóm máu nào (hệ ABO) có thể cho các nhóm khác?|O|A,B,AB`);
race38({k:'facts',n:'Khoa học vui',e:'🧪',desc:'Kiến thức khoa học, cơ thể người và tự nhiên phổ thông',gen(r,lv,p,k,sd){return qa38(KV38,it=>tx38(it[0]),k,sd,r)}});
const KL38=sp38(`🐋 Động vật lớn nhất thế giới|Cá voi xanh|Voi châu Phi,Cá mập trắng,Mực khổng lồ
🐘 Động vật trên cạn lớn nhất|Voi châu Phi|Hà mã,Tê giác,Hươu cao cổ
🐆 Động vật trên cạn chạy nhanh nhất|Báo săn (báo gêpa)|Sư tử,Ngựa,Linh dương
🦒 Động vật cao nhất|Hươu cao cổ|Voi,Lạc đà,Đà điểu
🐦 Loài chim lớn nhất|Đà điểu|Đại bàng,Hồng hạc,Chim cánh cụt hoàng đế
🌊 Đại dương lớn nhất|Thái Bình Dương|Đại Tây Dương,Ấn Độ Dương,Bắc Băng Dương
🌏 Châu lục lớn nhất|Châu Á|Châu Phi,Châu Mỹ,Châu Âu
🏔️ Đỉnh núi cao nhất thế giới|Everest|K2,Phú Sĩ,Kilimanjaro
🗺️ Nước có diện tích lớn nhất|Nga|Canada,Trung Quốc,Hoa Kỳ
🏜️ Hoang mạc nóng lớn nhất|Sahara|Gobi,Kalahari,Atacama
🌊 Rãnh đại dương sâu nhất|Rãnh Mariana|Rãnh Java,Rãnh Puerto Rico,Rãnh Tonga
🏝️ Hòn đảo lớn nhất thế giới|Greenland|Madagascar,Borneo,Sumatra
🪐 Hành tinh lớn nhất Hệ Mặt Trời|Sao Mộc|Sao Thổ,Trái Đất,Sao Hải Vương
☀️ Ngôi sao gần Trái Đất nhất|Mặt Trời|Sao Bắc Đẩu,Sao Kim,Sao Thiên Lang
🇻🇳 Đỉnh núi cao nhất Việt Nam|Fansipan|Bà Đen,Pu Si Lung,Tây Côn Lĩnh
🏙️ Toà nhà cao nhất thế giới (đã hoàn thành)|Burj Khalifa|Landmark 81,Tháp Petronas,Empire State
💧 Thác nước cao nhất thế giới|Thác Angel|Thác Niagara,Thác Bản Giốc,Thác Victoria
⚡ Kim loại dẫn điện tốt nhất|Bạc|Đồng,Nhôm,Sắt
💎 Chất tự nhiên cứng nhất|Kim cương|Thạch anh,Sắt,Ngọc trai`);
race38({k:'records',n:'Nhất thế giới',e:'🏆',desc:'Lớn nhất, cao nhất, nhanh nhất… trong tự nhiên và thế giới',gen(r,lv,p,k,sd){return qa38(KL38,it=>tx38('<b>'+it[0]+'</b>'),k,sd,r)}});
const NH38={'trái cây':'táo,chuối,xoài,nho,dưa hấu,ổi,mít,dứa,chôm chôm,sầu riêng','rau củ':'cà rốt,bắp cải,su hào,khoai tây,củ cải,rau muống,súp lơ,hành tây,mồng tơi','loài chim':'chim sẻ,đại bàng,cú mèo,vẹt,bồ câu,chim én,cò',
  'phương tiện':'xe máy,ô tô,xe đạp,tàu hoả,máy bay,thuyền,xe buýt','đồ dùng học tập':'bút chì,thước kẻ,cục tẩy,quyển vở,cặp sách,com-pa','nhạc cụ':'đàn ghi-ta,cây sáo,cái trống,đàn bầu,đàn piano,đàn tranh','màu sắc':'đỏ,xanh lá,vàng,tím,đen,trắng,nâu',
  'môn thể thao':'bóng đá,cầu lông,bơi lội,quần vợt,bóng rổ,bóng chuyền','nghề nghiệp':'bác sĩ,giáo viên,kỹ sư,nông dân,đầu bếp,phi công,thợ may','đồ nội thất':'cái bàn,cái ghế,tủ quần áo,giường ngủ,kệ sách,ghế sofa',
  'thời tiết':'mưa,nắng,gió,bão,tuyết,sương mù','bộ phận cơ thể':'bàn tay,bàn chân,con mắt,cái mũi,cái tai,cái miệng','quần áo':'áo sơ mi,quần dài,váy,áo khoác,đôi tất,khăn quàng'};
race38({k:'oddword',n:'Từ nào khác nhóm?',e:'🧩',desc:'Ba từ cùng một nhóm (trái cây, nghề nghiệp, nhạc cụ…), một từ lạc loài — tìm nó!',gen(r){const K=Object.keys(NH38),[a,b]=sh32(K,r),A=sh32(NH38[a].split(','),r).slice(0,3),x=pk32(r,NH38[b].split(','));
  const o=sh32(A.concat(x),r);return {q:tx38('Từ nào <b>KHÁC nhóm</b> với ba từ còn lại?'),o,a:o.indexOf(x),why:a}}});

/* ---------- tiếng Anh theo chủ đề ---------- */
function voc38(k,n,e,raw,desc){const L=sp38(raw);race38({k,n,e,desc:desc+' — nhìn từ tiếng Việt chọn tiếng Anh, hoặc ngược lại',gen(r,lv,p,kk,sd){const it=ql38(L,kk,sd),[em,vi]=it[0].includes(' ')?[it[0].split(' ')[0],it[0].split(' ').slice(1).join(' ')]:['',it[0]],en=it[1];
  return r()<.5?{q:em38(em,vi),...op32(r,en,L.map(x=>x[1]))}:{q:`${em?`<div class="rc38-e">${em}</div>`:''}<div class="rc32-w">${esc(en)}</div>`,...op32(r,vi,L.map(x=>x[0].includes(' ')?x[0].split(' ').slice(1).join(' '):x[0]))}}})}
voc38('envfam','Gia đình (tiếng Anh)','👨‍👩‍👧',`👨 bố|father
👩 mẹ|mother
👦 anh/em trai|brother
👧 chị/em gái|sister
👴 ông|grandfather
👵 bà|grandmother
🧒 con trai (của bố mẹ)|son
👧 con gái (của bố mẹ)|daughter
🧔 chú, bác, cậu|uncle
👩 cô, dì, thím|aunt
🧑 anh chị em họ|cousin
👦 cháu trai (con của anh chị em)|nephew
👧 cháu gái (con của anh chị em)|niece
🤵 chồng|husband
👰 vợ|wife
👫 bố mẹ|parents
👴 ông bà|grandparents
👶 em bé|baby
🏡 hàng xóm|neighbor
🤝 bạn thân|best friend`,'Từ vựng gia đình, họ hàng');
voc38('envhome','Đồ vật trong nhà (tiếng Anh)','🛋️',`🛋️ ghế sofa|sofa
🛁 bồn tắm|bathtub
🚿 vòi hoa sen|shower
🪞 cái gương|mirror
🪟 cửa sổ|window
🧹 cái chổi|broom
🪣 cái xô|bucket
🍳 cái chảo|frying pan
🥄 cái thìa|spoon
🔪 con dao|knife
🥢 đôi đũa|chopsticks
🍽️ cái đĩa|plate
🫖 ấm trà|teapot
💡 bóng đèn|light bulb
📺 ti vi|television
🖼️ bức tranh|picture
⏰ đồng hồ báo thức|alarm clock
🧸 gấu bông|teddy bear
🪴 chậu cây|potted plant
🕯️ cây nến|candle
🧺 cái giỏ|basket
🧯 bình cứu hoả|fire extinguisher`,'Đồ dùng trong nhà, nhà bếp');
voc38('envschool','Đồ dùng học tập (tiếng Anh)','🎒',`🖊️ bút bi|pen
📏 thước kẻ|ruler
🎒 cặp sách|schoolbag
📓 quyển vở|notebook
📖 quyển sách|book
✂️ cái kéo|scissors
🖍️ bút sáp màu|crayon
📎 kẹp giấy|paper clip
📌 đinh ghim|pushpin
🧮 bàn tính|abacus
🔬 kính hiển vi|microscope
🌐 quả địa cầu|globe
🖥️ máy tính|computer
📅 tờ lịch|calendar
🏫 trường học|school
🧑‍🏫 giáo viên|teacher
🧑‍🎓 học sinh|student
📐 ê-ke|set square
🗑️ thùng rác|trash can`,'Đồ dùng học tập, trường lớp');
voc38('enclothes','Quần áo (tiếng Anh)','👕',`👕 áo phông|T-shirt
👖 quần bò|jeans
👗 váy liền|dress
👔 áo sơ mi|shirt
🧥 áo khoác|coat
🧦 đôi tất|socks
🧤 găng tay|gloves
🧣 khăn quàng|scarf
🧢 mũ lưỡi trai|cap
👟 giày thể thao|sneakers
👠 giày cao gót|high heels
🩳 quần đùi|shorts
🩱 đồ bơi|swimsuit
👜 túi xách|handbag
🕶️ kính râm|sunglasses
💍 chiếc nhẫn|ring
👑 vương miện|crown
🩴 dép tông|flip-flops
👢 đôi ủng|boots`,'Quần áo, phụ kiện');
voc38('enweather','Thời tiết & thiên nhiên (tiếng Anh)','🌦️',`☀️ nắng|sunny
🌧️ mưa|rainy
⛈️ giông bão|stormy
🌩️ tia sét|lightning
🌨️ có tuyết|snowy
🌫️ sương mù|foggy
🌬️ có gió|windy
🌈 cầu vồng|rainbow
☁️ nhiều mây|cloudy
🌪️ lốc xoáy|tornado
🌊 sóng biển|wave
🌋 núi lửa|volcano
🏔️ núi|mountain
🏝️ hòn đảo|island
🏜️ sa mạc|desert
🌲 rừng|forest
🌸 mùa xuân|spring
🏖️ mùa hè|summer
🍂 mùa thu|autumn
⛄ mùa đông|winter`,'Thời tiết, mùa, thiên nhiên');
voc38('enfeel','Cảm xúc (tiếng Anh)','😊',`😀 vui|happy
😢 buồn|sad
😠 tức giận|angry
😨 sợ hãi|scared
😲 ngạc nhiên|surprised
😴 buồn ngủ|sleepy
😩 mệt mỏi|tired
🤒 bị ốm|sick
😕 bối rối|confused
😳 ngượng ngùng|embarrassed
🥰 đang yêu|in love
😌 thư thái|relaxed
🤩 hào hứng|excited
😰 lo lắng|worried
🥶 lạnh cóng|freezing
🥵 nóng|hot
😑 chán|bored
😋 đói bụng|hungry
🤗 biết ơn|grateful
😤 tự hào|proud`,'Cảm xúc, trạng thái');
voc38('entown','Phương tiện & nơi chốn (tiếng Anh)','🚕',`🚕 xe taxi|taxi
🚑 xe cứu thương|ambulance
🚒 xe cứu hoả|fire engine
🚓 xe cảnh sát|police car
🚜 máy cày|tractor
🚂 tàu hoả|train
🚇 tàu điện ngầm|subway
🚁 trực thăng|helicopter
🛵 xe máy|motorbike
🚀 tên lửa|rocket
⛵ thuyền buồm|sailboat
🏥 bệnh viện|hospital
🏦 ngân hàng|bank
🏨 khách sạn|hotel
🏤 bưu điện|post office
🏟️ sân vận động|stadium
🏛️ bảo tàng|museum
🏞️ công viên|park
🛒 siêu thị|supermarket
📚 thư viện|library
🍽️ nhà hàng|restaurant
✈️ sân bay|airport`,'Phương tiện giao thông, địa điểm trong thành phố');
voc38('enfood','Đồ ăn & thức uống (tiếng Anh)','🍜',`🍚 cơm|rice
🍜 mì sợi|noodles
🍗 thịt gà|chicken
🥩 thịt bò|beef
🍲 món súp|soup
🥗 rau trộn|salad
🍔 bánh hăm-bơ-gơ|hamburger
🍟 khoai tây chiên|French fries
🍦 kem|ice cream
🍫 sô-cô-la|chocolate
🍬 kẹo|candy
🍪 bánh quy|cookie
🧃 nước ép|juice
🍵 trà|tea
🥤 nước ngọt|soft drink
🍯 mật ong|honey
🧂 muối|salt
🥜 lạc (đậu phộng)|peanuts
🥞 bánh kếp|pancake
🥪 bánh sandwich|sandwich`,'Món ăn, đồ uống');
voc38('enveg','Rau củ (tiếng Anh)','🥦',`🌽 ngô|corn
🥔 khoai tây|potato
🍅 cà chua|tomato
🥒 dưa chuột|cucumber
🧅 hành tây|onion
🧄 tỏi|garlic
🌶️ ớt|chili
🥦 súp lơ xanh|broccoli
🍄 nấm|mushroom
🥬 bắp cải|cabbage
🥕 cà rốt|carrot
🍆 cà tím|eggplant
🫑 ớt chuông|bell pepper
🎃 bí ngô|pumpkin
🍠 khoai lang|sweet potato`,'Rau, củ, quả dùng nấu ăn');
voc38('enwild','Động vật hoang dã (tiếng Anh)','🦒',`🦒 hươu cao cổ|giraffe
🦓 ngựa vằn|zebra
🦘 chuột túi|kangaroo
🐧 chim cánh cụt|penguin
🦉 con cú|owl
🐬 cá heo|dolphin
🦈 cá mập|shark
🐙 bạch tuộc|octopus
🦋 con bướm|butterfly
🐝 con ong|bee
🐌 ốc sên|snail
🐊 cá sấu|crocodile
🐑 con cừu|sheep
🐐 con dê|goat
🦌 con hươu|deer
🐪 lạc đà|camel
🦊 con cáo|fox
🐺 chó sói|wolf
🦀 con cua|crab
🐳 cá voi|whale
🦜 con vẹt|parrot
🦩 hồng hạc|flamingo
🐿️ con sóc|squirrel
🦔 con nhím|hedgehog
🐨 gấu túi|koala
🐼 gấu trúc|panda
🦛 hà mã|hippo
🦏 tê giác|rhino`,'Con vật trong rừng, dưới biển');
voc38('enhobby','Thể thao & sở thích (tiếng Anh)','🏸',`⚽ bóng đá|football
🏀 bóng rổ|basketball
🏐 bóng chuyền|volleyball
🎾 quần vợt|tennis
🏸 cầu lông|badminton
🏓 bóng bàn|table tennis
🏊 bơi lội|swimming
🚴 đạp xe|cycling
🏃 chạy bộ|running
🥋 võ thuật|martial arts
🎣 câu cá|fishing
🎨 vẽ tranh|painting
🎤 ca hát|singing
💃 nhảy múa|dancing
📷 chụp ảnh|photography
🎮 chơi điện tử|video games
📖 đọc sách|reading
🧗 leo núi|climbing
🏕️ cắm trại|camping
♟️ cờ vua|chess
🍳 nấu ăn|cooking
🧳 du lịch|travelling`,'Môn thể thao, sở thích');

/* ---------- ngữ pháp tiếng Anh cơ bản ---------- */
const AA38=sp38(`apple|an
banana|a
egg|an
umbrella|an
university|a
hour|an
horse|a
honest man|an
uniform|a
orange|an
unicorn|a
elephant|an
ice cream|an
European country|a
one-way ticket|a
idea|an
house|a
owl|an
user|a
artist|an
year|a
eagle|an
island|an
engineer|an
onion|an
useful tool|a
interesting book|an
big apple|a
old man|an
new car|a
hour ago|an
X-ray|an
unusual day|an
cat|a`);
race38({k:'aan',n:'a hay an?',e:'🅰️',cat:'quiz',desc:'Chọn mạo từ đúng: “an” trước âm nguyên âm (an apple, an hour), “a” trước âm phụ âm (a university, a horse)',gen(r,lv,p,k,sd){const it=ql38(AA38,k,sd);return {q:`<div class="rc32-w">___ ${esc(it[0])}</div>`,o:['a','an'],a:it[1]==='a'?0:1}}});
const BE38S=[['I','am'],['You','are'],['We','are'],['They','are'],['He','is'],['She','is'],['It','is'],['My mother','is'],['My parents','are'],['The cats','are'],['This book','is'],['Lan and Minh','are'],['The weather','is'],['Our teacher','is'],['These apples','are'],['My best friend','is'],['The children','are'],['Everybody','is']],BE38C=['happy today.','at home.','very tired.','in the garden.','late again.','ready.','from Vietnam.','hungry.'];
race38({k:'be',n:'am / is / are',e:'🔠',desc:'Chọn dạng đúng của động từ “to be”: I am, he/she/it is, we/you/they are',gen(r){const [s,x]=pk32(r,BE38S);return {q:`<div class="rc32-w">${esc(s)} ___ ${esc(pk32(r,BE38C))}</div>`,o:['am','is','are'],a:['am','is','are'].indexOf(x)}}});
const PL38=sp38(`child|children|childs,childrens,childes
man|men|mans,mens,manes
woman|women|womans,womens,womanes
tooth|teeth|tooths,teeths,toothes
foot|feet|foots,feets,footes
mouse|mice|mouses,mices,mousies
person|people|persones,personen,peoplees
goose|geese|gooses,geeses,goosies
sheep|sheep|sheeps,sheepes,shoop
fish|fish|fishs,fishies,fishe
deer|deer|deers,deeres,dear
leaf|leaves|leafs,leafes,leavs
knife|knives|knifes,knifs,knivs
wife|wives|wifes,wifs,wivs
life|lives|lifes,lifs,livs
wolf|wolves|wolfs,wolfes,wolvs
potato|potatoes|potatos,potatoies,potatoe
tomato|tomatoes|tomatos,tomatoies,tomatoe
box|boxes|boxs,boxies,boxen
bus|buses|buss,busies,busen
baby|babies|babys,babyes,babis
city|cities|citys,cityes,citis
toy|toys|toies,toyes,tois
ox|oxen|oxes,oxs,oxies`);
race38({k:'plural',n:'Số nhiều tiếng Anh',e:'👣',desc:'Chọn dạng số nhiều đúng (child → children, foot → feet, box → boxes…)',gen(r,lv,p,k,sd){const it=ql38(PL38,k,sd);return {q:`<div class="rc32-w">1 ${esc(it[0])} → 2 ___</div>`,...op32(r,it[1],it[2].split(','))}}});
const CP38=sp38(`big|bigger|biger,more big,bigest
small|smaller|smallier,more small,smallest
good|better|gooder,more good,best
bad|worse|badder,more bad,worst
happy|happier|happyer,more happy,happiest
beautiful|more beautiful|beautifuler,beautifuller,most beautiful
hot|hotter|hoter,more hot,hottest
easy|easier|easyer,more easy,easiest
interesting|more interesting|interestinger,more interestinger,most interesting
tall|taller|taler,more tall,tallest
thin|thinner|thiner,more thin,thinnest
fast|faster|fastter,more fast,fastest
expensive|more expensive|expensiver,expensivest,most expensive
early|earlier|earlyer,more early,earliest
heavy|heavier|heavyer,more heavy,heaviest
large|larger|largger,more large,largest
nice|nicer|nicier,more nice,nicest
famous|more famous|famouser,famousest,most famous
busy|busier|busyer,more busy,busiest
fat|fatter|fater,more fat,fattest
wet|wetter|weter,more wet,wettest
many|more|manier,manyer,most`);
race38({k:'comp',n:'So sánh hơn tiếng Anh',e:'📈',desc:'Chọn dạng so sánh hơn đúng của tính từ (big → bigger, good → better, beautiful → more beautiful…)',gen(r,lv,p,k,sd){const it=ql38(CP38,k,sd);return {q:`<div class="rc32-w">${esc(it[0])} → ___ (than)</div>`,...op32(r,it[1],it[2].split(','))}}});
const PR38=sp38(`___ Monday|on
___ 7 o'clock|at
___ May|in
___ 2020|in
___ the morning|in
___ night|at
___ Christmas Day|on
___ summer|in
___ my birthday|on
___ noon|at
___ the evening|in
___ July 4th|on
___ midnight|at
___ the 21st century|in
___ Tuesday morning|on
___ the moment|at
___ home|at
___ the box|in
___ the table|on
___ the bus stop|at
___ Vietnam|in
___ the wall|on
___ the kitchen|in
___ the floor|on
___ the sky|in
___ the second floor|on
___ sunrise|at
___ the 1990s|in`);
race38({k:'prep',n:'in / on / at',e:'📍',desc:'Giới từ chỉ thời gian và nơi chốn: in (tháng, năm, mùa, trong), on (thứ, ngày, trên mặt), at (giờ, điểm)',gen(r,lv,p,k,sd){const it=ql38(PR38,k,sd);return {q:`<div class="rc32-w">${esc(it[0])}</div>`,o:['in','on','at'],a:['in','on','at'].indexOf(it[1])}}});
const VT38=sp38(`ASAP|As soon as possible (càng sớm càng tốt)
FYI|For your information (để bạn biết)
BTW|By the way (nhân tiện)
DIY|Do it yourself (tự làm)
VIP|Very important person (khách quan trọng)
CEO|Chief Executive Officer (tổng giám đốc)
ATM|Automated Teller Machine (máy rút tiền)
GPS|Global Positioning System (định vị toàn cầu)
UFO|Unidentified Flying Object (vật thể bay lạ)
DJ|Disc Jockey (người chỉnh nhạc)
PS|Postscript (tái bút)
AM|Ante meridiem (buổi sáng, trước 12 giờ trưa)
PM|Post meridiem (buổi chiều, sau 12 giờ trưa)
WHO|World Health Organization (Tổ chức Y tế Thế giới)
UN|United Nations (Liên Hợp Quốc)
ASEAN|Hiệp hội các quốc gia Đông Nam Á
FIFA|Liên đoàn Bóng đá Quốc tế
UNESCO|Tổ chức Giáo dục, Khoa học và Văn hoá Liên Hợp Quốc
WWW|World Wide Web (mạng toàn cầu)
SOS|Tín hiệu cấp cứu quốc tế
LOL|Laughing out loud (cười lớn)
BRB|Be right back (quay lại ngay)
IDK|I don't know (tôi không biết)
TBH|To be honest (nói thật thì)`);
race38({k:'abbr',n:'Chữ viết tắt',e:'🆗',desc:'Chữ viết tắt tiếng Anh thông dụng (ASAP, FYI, VIP, ATM, GPS…) có nghĩa là gì?',gen(r,lv,p,k,sd){return qa38(VT38,it=>big32(it[0]),k,sd,r,{wide:1})}});
const NA38=sp38(`🏛️ Lý Thái Tổ dời đô về Thăng Long|1010
⚔️ Ngô Quyền chiến thắng quân Nam Hán trên sông Bạch Đằng|938
🐎 Vua Quang Trung đại phá quân Thanh|1789
🚢 Hồ Chí Minh ra đi tìm đường cứu nước|1911
🚩 Thành lập Đảng Cộng sản Việt Nam|1930
⭐ Thành lập Đội Việt Nam Tuyên truyền Giải phóng quân|1944
🇻🇳 Cách mạng tháng Tám thành công, Tuyên ngôn Độc lập|1945
🏔️ Chiến thắng Điện Biên Phủ|1954
✈️ Chiến thắng “Hà Nội – Điện Biên Phủ trên không”|1972
🕊️ Giải phóng miền Nam, thống nhất đất nước|1975
🇺🇳 Việt Nam gia nhập Liên Hợp Quốc|1977
🚀 Phạm Tuân bay vào vũ trụ|1980
🌱 Đại hội VI của Đảng khởi xướng đường lối Đổi mới|1986
🤝 Việt Nam gia nhập ASEAN|1995
🌐 Việt Nam gia nhập WTO|2007
🏞️ Vịnh Hạ Long lần đầu được UNESCO công nhận Di sản thiên nhiên thế giới|1994
🏆 Đội tuyển Việt Nam lần đầu vô địch AFF Cup|2008
🎆 Đại lễ kỷ niệm 1000 năm Thăng Long – Hà Nội|2010
🏅 Ngô Bảo Châu nhận Huy chương Fields|2010
⛵ Columbus đến châu Mỹ|1492
🇫🇷 Cách mạng Pháp bùng nổ|1789
🇺🇸 Tuyên ngôn Độc lập của Hoa Kỳ|1776
🏟️ Thế vận hội hiện đại đầu tiên ở Athens|1896
⚽ World Cup bóng đá đầu tiên|1930
✈️ Anh em nhà Wright bay chuyến bay có động cơ đầu tiên|1903
🚢 Tàu Titanic bị chìm|1912
💥 Chiến tranh thế giới thứ nhất bắt đầu|1914
🕊️ Chiến tranh thế giới thứ hai kết thúc|1945
🛰️ Yuri Gagarin bay vào vũ trụ|1961
🌕 Con người lần đầu đặt chân lên Mặt Trăng|1969
🧱 Bức tường Berlin sụp đổ|1989
🔍 Google được thành lập|1998
👍 Facebook ra đời|2004
📱 Chiếc iPhone đầu tiên ra mắt|2007`);
race38({k:'year',n:'Đoán năm lịch sử',e:'📆',desc:'Sự kiện lịch sử Việt Nam và thế giới này diễn ra năm nào?',gen(r,lv,p,k,sd){const it=ql38(NA38,k,sd),y=+it[1];return {q:tx38('<b>'+it[0]+'</b>'),...op32(r,y,[y+1,y-1,y+2,y-2,y+5,y-5,y+10,y-10,y+3,y-3])}}});
