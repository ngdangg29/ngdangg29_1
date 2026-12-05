/* ================= 4.25 (A): 11 trò cờ & chiến thuật MỚI =================
   Nhảy rào · Cờ nhảy bắt (Konane) · Caro 3 chiều · Tránh tam giác · Teeko · Cờ đường nối · Trật tự & Hỗn loạn · Cờ vua Viking · Cốc lồng cốc · Cờ ăn cặp (Pente) · Cờ thú */
const xy7=(i,n)=>[i%n,(i/n)|0],ix7=(x,y,n)=>y*n+x,in7=(x,y,n,m)=>x>=0&&y>=0&&x<n&&y<(m||n);
function lineWin(b,n,m,k,who){const D=[[1,0],[0,1],[1,1],[1,-1]];for(let y=0;y<m;y++)for(let x=0;x<n;x++){const v=b[y*n+x];if(!v||(who&&v!==who))continue;
  for(const [dx,dy] of D){let c=1;while(c<k&&in7(x+dx*c,y+dy*c,n,m)&&b[(y+dy*c)*n+x+dx*c]===v)c++;if(c>=k)return v}}return ''}

/* 1. Nhảy rào (Quoridor 7×7) */
const QN=7;
function qBlk(W,a,b){const [x1,y1]=xy7(a,QN),[x2,y2]=xy7(b,QN);if(x1===x2){const y=Math.min(y1,y2);return W.some(w=>w.o==='h'&&w.y===y&&(w.x===x1||w.x===x1-1))}
  const x=Math.min(x1,x2);return W.some(w=>w.o==='v'&&w.x===x&&(w.y===y1||w.y===y1-1))}
function qNb(W,i){const [x,y]=xy7(i,QN);return O4.map(([dx,dy])=>[x+dx,y+dy]).filter(([a,b])=>in7(a,b,QN)).map(([a,b])=>ix7(a,b,QN)).filter(j=>!qBlk(W,i,j))}
function qPath(W,i,gy){const seen=new Set([i]),Q=[i];while(Q.length){const c=Q.shift();if(xy7(c,QN)[1]===gy)return true;qNb(W,c).forEach(j=>{if(!seen.has(j)){seen.add(j);Q.push(j)}})}return false}
const qGoal=(s,w)=>w===s.pl[0]?0:QN-1;
function qMoves(s,w){const me=s.p[w],op=s.p[arOth(s,w)],R=[];qNb(s.W,me).forEach(j=>{if(j!==op){R.push(j);return}
  const [x1,y1]=xy7(me,QN),[x2,y2]=xy7(op,QN),bx=2*x2-x1,by=2*y2-y1;if(in7(bx,by,QN)&&!qBlk(s.W,op,ix7(bx,by,QN))){R.push(ix7(bx,by,QN));return}
  qNb(s.W,op).forEach(k=>{if(k!==me)R.push(k)})});return [...new Set(R)]}
function qWallOk(s,w){if(!(w.x>=0&&w.y>=0&&w.x<QN-1&&w.y<QN-1)||!['h','v'].includes(w.o))return false;
  if(s.W.some(q=>(q.x===w.x&&q.y===w.y)||(q.o===w.o&&(w.o==='h'?q.y===w.y&&Math.abs(q.x-w.x)===1:q.x===w.x&&Math.abs(q.y-w.y)===1))))return false;
  const W=[...s.W,w];return s.pl.every(p=>qPath(W,s.p[p],qGoal(s,p)))}
arReg({k:'quor',n:'Nhảy rào',e:'🚧',cat:'board',desc:'Đưa quân của bạn sang hàng cuối phía bên kia trước người ấy. Mỗi lượt chọn MỘT việc: đi 1 ô (có thể nhảy qua đầu quân người ấy), HOẶC đặt 1 hàng rào dài 2 ô để chặn đường. Rào không được bịt kín hoàn toàn đường đi của ai. Chọn chế độ 🚶/🧱 ngang/🧱 dọc ở dưới bàn.',
  dims:[{k:'wl',l:'Số rào mỗi người',o:[[5,'5 rào'],[7,'7 rào']]}],init:(p,r,a,b)=>({p:{[a]:ix7(3,6,QN),[b]:ix7(3,0,QN)},W:[],wl:{[a]:p.wl,[b]:p.wl},pl:[a,b],turn:a,win:'',last:-1}),
  act(s,a,w){if(!arMy(s,w))return null;s=arCl(s);
    if(a.t!=null){if(!qMoves(s,w).includes(a.t))return null;s.p[w]=a.t;s.last=a.t;if(xy7(a.t,QN)[1]===qGoal(s,w)){arWin(s,w);return s}}
    else if(a.w){if(s.wl[w]<=0)return null;const wl={x:a.w.x|0,y:a.w.y|0,o:a.w.o};if(!qWallOk(s,wl))return null;s.W.push(wl);s.wl[w]--;s.last=-1}else return null;
    s.turn=arOth(s,w);return s},
  msg(s,me){return `🧱 ${arNm(s.pl[0])} còn ${s.wl[s.pl[0]]} · ${arNm(s.pl[1])} còn ${s.wl[s.pl[1]]} — ${arMy(s,me)?'👉 lượt bạn':'lượt '+arNm(s.turn)}`},
  view(el,s,me){const rot=me===s.pl[1],my=arMy(s,me),md=AR.qm||'m',T=my&&md==='m'?qMoves(s,me):[],sh={};
    s.W.forEach(w=>{const a=ix7(w.x,w.y,QN);if(w.o==='h'){[a,a+1].forEach(i=>(sh[i]=sh[i]||[]).push('b'));[a+QN,a+QN+1].forEach(i=>(sh[i]=sh[i]||[]).push('t'))}else{[a,a+QN].forEach(i=>(sh[i]=sh[i]||[]).push('r'));[a+1,a+QN+1].forEach(i=>(sh[i]=sh[i]||[]).push('l'))}});
    const flip={b:'t',t:'b',l:'r',r:'l'},css={b:'inset 0 -5px 0 #8b5e34',t:'inset 0 5px 0 #8b5e34',l:'inset 5px 0 0 #8b5e34',r:'inset -5px 0 0 #8b5e34'};
    arGrid(el,QN,QN,0,()=>[...Array(QN*QN)].map((_,d)=>{const i=rot?QN*QN-1-d:d,[x,y]=xy7(i,QN),pc=s.pl.find(w=>s.p[w]===i),gl=y===0?'g0':y===QN-1?'g1':'';
      return `<button class="qr ${gl} ${T.includes(i)?'tg':''} ${s.last===i?'last':''}" data-i="${i}" style="box-shadow:${(sh[i]||[]).map(k=>css[rot?flip[k]:k]).join(',')||'none'}">${pc?`<span class="pc${s.pl.indexOf(pc)}"></span>`:''}</button>`}).join(''),'qrg');
    const c=document.createElement('div');c.className='g-chips';c.style.marginTop='8px';c.innerHTML=[['m','🚶 Đi'],['h','🧱 Rào ngang'],['v','🧱 Rào dọc']].map(([k,l])=>`<button class="chip ${md===k?'on':''}" data-qm="${k}">${l}</button>`).join('');el.appendChild(c);
    c.querySelectorAll('[data-qm]').forEach(b=>b.onclick=()=>{AR.qm=b.dataset.qm;AR.dirty=true;arPaint()});
    if(my)el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(md==='m'){if(T.includes(i))arAct({t:i});return}let [x,y]=xy7(i,QN);if(rot){x--;y--}
      const w={x:Math.max(0,Math.min(QN-2,x)),y:Math.max(0,Math.min(QN-2,y)),o:md};if(!qWallOk(s,w)){toast('🚫 Không đặt rào ở đây được');return}if(s.wl[me]<=0){toast('Hết rào rồi');return}arAct({w})})}});

/* 2. Konane — cờ nhảy bắt */
function knMv(s,w){const sd=s.pl.indexOf(w),n=s.n,R=[];s.b.forEach((v,i)=>{if(v!==sd+1)return;const [x,y]=xy7(i,n);O4.forEach(([dx,dy])=>{let k=1;while(true){const ox=x+dx*(2*k-1),oy=y+dy*(2*k-1),tx=x+dx*2*k,ty=y+dy*2*k;
  if(!in7(tx,ty,n)||s.b[ix7(ox,oy,n)]!==2-sd||s.b[ix7(tx,ty,n)]!==0)break;R.push([i,ix7(tx,ty,n),dx,dy,k]);k++}})});return R}
arReg({k:'kona',n:'Cờ nhảy bắt (Konane)',e:'🌺',cat:'board',desc:'Trò cờ cổ Hawaii: bàn kín quân đen–trắng xen kẽ. Mở đầu mỗi người nhấc bỏ 1 quân của mình (ở góc hoặc giữa bàn, người sau bỏ quân cạnh ô trống). Sau đó CHỈ được đi bằng cách nhảy qua đầu quân người ấy (ngang/dọc) vào ô trống ngay sau và ăn quân đó; có thể nhảy liên tiếp theo cùng hướng. Ai đến lượt mà không nhảy được là thua.',
  dims:[{k:'n',l:'Bàn',o:[[6,'6×6'],[8,'8×8']]}],init:(p,r,a,b)=>({n:p.n,b:[...Array(p.n*p.n)].map((_,i)=>{const [x,y]=xy7(i,p.n);return (x+y)%2?2:1}),ph:0,pl:[a,b],turn:a,win:'',last:[]}),
  act(s,a,w){if(!arMy(s,w))return null;const n=s.n,sd=s.pl.indexOf(w);s=arCl(s);
    if(s.ph<2){const i=a.r,[x,y]=xy7(i,n);if(!(i>=0&&i<n*n)||s.b[i]!==sd+1)return null;
      if(s.ph===0){const ok=[[0,0],[n-1,n-1],[n/2-1,n/2-1],[n/2,n/2],[0,n-1],[n-1,0],[n/2-1,n/2],[n/2,n/2-1]].some(([px,py])=>px===x&&py===y);if(!ok)return null}
      else{const e=s.b.indexOf(0),[ex,ey]=xy7(e,n);if(Math.abs(ex-x)+Math.abs(ey-y)!==1)return null}
      s.b[i]=0;s.ph++;s.last=[i]}
    else{const m=knMv(s,w).find(q=>q[0]===a.f&&q[1]===a.t);if(!m)return null;const [f,t,dx,dy,k]=m,[x,y]=xy7(f,n);for(let j=1;j<=k;j++)s.b[ix7(x+dx*(2*j-1),y+dy*(2*j-1),n)]=0;s.b[t]=s.b[f];s.b[f]=0;s.last=[f,t]}
    const o=arOth(s,w);s.turn=o;if(s.ph>=2&&!knMv(s,o).length)arWin(s,w);return s},
  msg(s,me){const c=k=>s.b.filter(v=>v===k).length;return `⚫ ${c(1)} · ⚪ ${c(2)} — ${s.ph===0?'mở đầu: bỏ 1 quân ở góc/giữa':s.ph===1?'mở đầu: bỏ 1 quân cạnh ô trống':arMy(s,me)?'👉 chọn quân rồi ô nhảy tới':'lượt '+arNm(s.turn)}`},
  view(el,s,me){const n=s.n,my=arMy(s,me),sd=s.pl.indexOf(me),M=my&&s.ph>=2?knMv(s,me):[],T=AR.sel!=null?M.filter(q=>q[0]===AR.sel).map(q=>q[1]):[];
    arGrid(el,n,n,0,()=>s.b.map((v,i)=>`<button class="dm ${((i%n)+((i/n)|0))%2?'dk':'lt'} ${AR.sel===i?'sel':''} ${T.includes(i)?'tg':''} ${s.last.includes(i)?'last':''}" data-i="${i}">${v?`<span class="kn${v}"></span>`:''}</button>`).join(''),'dmg');
    if(!my)return;if(s.ph<2)el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>arAct({r:+b.dataset.i}));else arPick(el,i=>M.some(q=>q[0]===i),f=>M.filter(q=>q[0]===f).map(q=>q[1]))}});

/* 3. Caro 3 chiều 4×4×4 */
const QB_L=(()=>{const L=[],D=[];for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++)for(let dz=-1;dz<=1;dz++)if(dx||dy||dz)D.push([dx,dy,dz]);
  const key=new Set();for(let z=0;z<4;z++)for(let y=0;y<4;y++)for(let x=0;x<4;x++)D.forEach(([dx,dy,dz])=>{const P=[0,1,2,3].map(k=>[x+dx*k,y+dy*k,z+dz*k]);if(P.every(q=>q.every(v=>v>=0&&v<4))){const l=P.map(([a,b,c])=>c*16+b*4+a),kk=[...l].sort((a,b)=>a-b).join();if(!key.has(kk)){key.add(kk);L.push(l)}}});return L})();
arReg({k:'qubic',n:'Caro 3 chiều',e:'🧊',cat:'board',desc:'Bàn cờ là khối lập phương 4×4×4, hiển thị thành 4 tầng. Lần lượt đặt quân; ai có 4 quân thẳng hàng trước thắng — thẳng hàng trong một tầng, xuyên qua 4 tầng theo cột dọc, hoặc chéo xuyên tầng đều được tính (tổng cộng 76 đường thắng).',
  dims:[],init:(p,r,a,b)=>({b:Array(64).fill(''),pl:[a,b],turn:a,win:'',last:-1,wl:null}),
  act(s,a,w){if(!arMy(s,w)||!(a.i>=0&&a.i<64)||s.b[a.i])return null;s=arCl(s);s.b[a.i]=w;s.last=a.i;const L=QB_L.find(l=>l.every(i=>s.b[i]===w));if(L){s.wl=L;arWin(s,w);return s}if(s.b.every(Boolean)){arWin(s,'draw');return s}s.turn=arOth(s,w);return s},
  msg(s,me){return arMy(s,me)?'👉 lượt bạn — chạm một ô ở tầng bất kỳ':'lượt '+arNm(s.turn)},
  view(el,s,me){const my=arMy(s,me);el.innerHTML=`<div class="qbz">${[0,1,2,3].map(z=>`<div class="qbl"><small>Tầng ${z+1}</small><div class="qbg">${[...Array(16)].map((_,k)=>{const i=z*16+k,v=s.b[i];return `<button data-i="${i}" class="${v?'p'+s.pl.indexOf(v):''} ${s.last===i?'last':''} ${s.wl&&s.wl.includes(i)?'wn':''}" ${my&&!v?'':'disabled'}>${v?(s.pl.indexOf(v)?'⭕':'❌'):''}</button>`}).join('')}</div></div>`).join('')}</div>`;
    el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>arAct({i:+b.dataset.i}))}});

/* 4. Tránh tam giác (Sim) */
const SIM_P=[...Array(6)].map((_,k)=>[.5+.42*Math.cos(k*Math.PI/3-Math.PI/2),.5+.42*Math.sin(k*Math.PI/3-Math.PI/2)]),SIM_E=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)SIM_E.push([i,j]);
function simTri(e,w){for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)for(let c=b+1;c<6;c++){const ix=(p,q)=>SIM_E.findIndex(([x,y])=>x===p&&y===q);if([ix(a,b),ix(a,c),ix(b,c)].every(k=>e[k]===w))return [ix(a,b),ix(a,c),ix(b,c)]}return null}
arReg({k:'sim',n:'Tránh tam giác',e:'🔺',cat:'board',desc:'6 điểm, 15 đường nối. Lần lượt mỗi người tô 1 đường nối bằng màu của mình. Ai tạo thành một TAM GIÁC cùng màu mình (3 đường nối 3 điểm) là THUA! Toán học chứng minh không bao giờ hoà — hãy khéo léo ép người ấy phải tô tam giác.',
  dims:[],init:(p,r,a,b)=>({e:Array(15).fill(''),pl:[a,b],turn:a,win:'',last:-1,tri:null}),
  act(s,a,w){if(!arMy(s,w)||!(a.e>=0&&a.e<15)||s.e[a.e])return null;s=arCl(s);s.e[a.e]=w;s.last=a.e;const t=simTri(s.e,w);if(t){s.tri=t;arWin(s,arOth(s,w));return s}s.turn=arOth(s,w);return s},
  msg(s,me){return s.tri?'🔺 Có tam giác cùng màu!':arMy(s,me)?'👉 chạm một đường nối còn trống (tránh tạo tam giác màu mình)':'lượt '+arNm(s.turn)},
  view(el,s,me){const my=arMy(s,me),S=Math.min(el.clientWidth||340,380),C=['#e63946','#1d4ed8'];
    el.innerHTML=`<svg class="simv" width="${S}" height="${S}" viewBox="0 0 1 1">${SIM_E.map(([i,j],k)=>{const v=s.e[k],[x1,y1]=SIM_P[i],[x2,y2]=SIM_P[j];return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${v?C[s.pl.indexOf(v)]:'#cbb8d6'}" stroke-width="${v?(s.tri&&s.tri.includes(k)?.03:.018):.008}" stroke-dasharray="${v?'':'.02 .015'}"/>${!v&&my?`<line class="hit" data-e="${k}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="transparent" stroke-width=".07"/>`:''}`}).join('')}
      ${SIM_P.map(([x,y])=>`<circle cx="${x}" cy="${y}" r=".035" fill="#2b1a30"/>`).join('')}</svg>`;
    el.querySelectorAll('[data-e]').forEach(l=>l.addEventListener('click',()=>arAct({e:+l.dataset.e})))}});

/* 5. Teeko */
function tkWin(b,w){if(lineWin(b,5,5,4,w))return true;for(let y=0;y<4;y++)for(let x=0;x<4;x++)if([0,1,5,6].every(d=>b[y*5+x+d]===w))return true;return false}
const tkNb=(b,i)=>{const [x,y]=xy7(i,5);return K8.map(([dx,dy])=>[x+dx,y+dy]).filter(([a,c])=>in7(a,c,5)).map(([a,c])=>ix7(a,c,5)).filter(j=>!b[j])};
arReg({k:'teeko',n:'Teeko',e:'🔷',cat:'board',desc:'Bàn 5×5, mỗi người 4 quân. Giai đoạn 1: lần lượt đặt quân. Khi đã đặt hết, giai đoạn 2: mỗi lượt dời 1 quân sang ô trống kề bên (cả đường chéo). Ai xếp được 4 quân thẳng hàng (ngang, dọc, chéo) HOẶC 4 quân thành một hình vuông 2×2 trước thắng.',
  dims:[],init:(p,r,a,b)=>({b:Array(25).fill(''),pl:[a,b],turn:a,win:'',last:[],n:0}),
  act(s,a,w){if(!arMy(s,w))return null;s=arCl(s);const put=s.b.filter(v=>v===w).length<4;
    if(put){if(!(a.i>=0&&a.i<25)||s.b[a.i])return null;s.b[a.i]=w;s.last=[a.i]}else{if(s.b[a.f]!==w||!tkNb(s.b,a.f).includes(a.t))return null;s.b[a.t]=w;s.b[a.f]='';s.last=[a.f,a.t]}
    s.n++;if(tkWin(s.b,w)){arWin(s,w);return s}if(s.n>=120){arWin(s,'draw');return s}s.turn=arOth(s,w);return s},
  msg(s,me){const put=s.b.filter(v=>v===s.turn).length<4;return arMy(s,me)?(put?'👉 đặt quân':'👉 chọn quân rồi chọn ô kề để dời'):'lượt '+arNm(s.turn)},
  view(el,s,me){const my=arMy(s,me),put=s.b.filter(v=>v===me).length<4,T=AR.sel!=null&&my&&!put?tkNb(s.b,AR.sel):[];
    arGrid(el,5,5,0,()=>s.b.map((v,i)=>`<button class="tk ${AR.sel===i?'sel':''} ${T.includes(i)?'tg':''} ${s.last.includes(i)?'last':''}" data-i="${i}">${v?`<span class="pc${s.pl.indexOf(v)}"></span>`:''}</button>`).join(''),'tkg');
    if(!my)return;if(put)el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(!s.b[i])arAct({i})});else arPick(el,i=>s.b[i]===me,f=>tkNb(s.b,f))}});

/* 6. Cờ đường nối (Lines of Action) */
function loaMv(b,n,f){const v=b[f];if(!v)return [];const [x,y]=xy7(f,n),R=[];[[1,0],[0,1],[1,1],[1,-1]].forEach(([dx,dy])=>{let c=0;for(let k=-n;k<=n;k++){const a=x+dx*k,q=y+dy*k;if(in7(a,q,n)&&b[ix7(a,q,n)])c++}
  [1,-1].forEach(sg=>{const tx=x+dx*sg*c,ty=y+dy*sg*c;if(!in7(tx,ty,n))return;for(let k=1;k<c;k++){const u=b[ix7(x+dx*sg*k,y+dy*sg*k,n)];if(u&&u!==v)return}const t=b[ix7(tx,ty,n)];if(t===v)return;R.push(ix7(tx,ty,n))})});return R}
function loaCon(b,n,v){const P=b.map((u,i)=>u===v?i:-1).filter(i=>i>=0);if(P.length<=1)return true;const seen=new Set([P[0]]),Q=[P[0]];while(Q.length){const c=Q.shift(),[x,y]=xy7(c,n);K8.forEach(([dx,dy])=>{const a=x+dx,q=y+dy;if(!in7(a,q,n))return;const j=ix7(a,q,n);if(b[j]===v&&!seen.has(j)){seen.add(j);Q.push(j)}})}return seen.size===P.length}
arReg({k:'loa',n:'Cờ đường nối',e:'🕸️',cat:'board',desc:'Mục tiêu: nối TẤT CẢ quân của bạn thành một khối liền (chạm nhau cả ngang, dọc, chéo). Mỗi lượt đi 1 quân theo đường thẳng (ngang/dọc/chéo) đúng bằng SỐ QUÂN đang có trên đường đó (tính cả hai màu). Được nhảy qua quân mình, không được nhảy qua quân người ấy; đáp lên quân người ấy thì ăn quân đó.',
  dims:[{k:'n',l:'Bàn',o:[[6,'6×6'],[8,'8×8']]}],init:(p,r,a,b)=>{const n=p.n,B=Array(n*n).fill(0);for(let k=1;k<n-1;k++){B[k]=B[(n-1)*n+k]=1;B[k*n]=B[k*n+n-1]=2}return {n,b:B,pl:[a,b],turn:a,win:'',last:[],c:0}},
  act(s,a,w){if(!arMy(s,w))return null;const sd=s.pl.indexOf(w)+1;if(s.b[a.f]!==sd||!loaMv(s.b,s.n,a.f).includes(a.t))return null;s=arCl(s);s.b[a.t]=sd;s.b[a.f]=0;s.last=[a.f,a.t];s.c++;
    const m=loaCon(s.b,s.n,sd),o=loaCon(s.b,s.n,3-sd);if(m){arWin(s,w);return s}if(o){arWin(s,arOth(s,w));return s}if(s.c>=200){arWin(s,'draw');return s}s.turn=arOth(s,w);return s},
  msg(s,me){return arMy(s,me)?'👉 chọn quân rồi chọn ô đến (đi đúng số quân trên đường)':'lượt '+arNm(s.turn)},
  view(el,s,me){const n=s.n,my=arMy(s,me),sd=s.pl.indexOf(me)+1,T=AR.sel!=null&&my?loaMv(s.b,n,AR.sel):[];
    arGrid(el,n,n,0,()=>s.b.map((v,i)=>`<button class="dm ${((i%n)+((i/n)|0))%2?'dk':'lt'} ${AR.sel===i?'sel':''} ${T.includes(i)?'tg':''} ${s.last.includes(i)?'last':''}" data-i="${i}">${v?`<span class="pc${v-1}"></span>`:''}</button>`).join(''),'dmg');
    if(my)arPick(el,i=>s.b[i]===sd,f=>loaMv(s.b,n,f))}});

/* 7. Trật tự & Hỗn loạn */
arReg({k:'orch',n:'Trật tự & Hỗn loạn',e:'☯️',cat:'board',desc:'Bàn 6×6, hai người dùng CHUNG cả hai loại dấu ❌ và ⭕ — mỗi lượt chọn đặt dấu nào cũng được. Người “Trật tự” thắng nếu có 5 dấu GIỐNG NHAU thẳng hàng (ngang, dọc, chéo). Người “Hỗn loạn” thắng nếu bàn đầy mà không có 5 dấu nào như vậy. Ván sau đổi vai.',
  dims:[],init:(p,r,a,b)=>({b:Array(36).fill(''),pl:[a,b],ord:r()<.5?a:b,turn:a,win:'',last:-1,wl:''}),
  act(s,a,w){if(!arMy(s,w)||!(a.i>=0&&a.i<36)||s.b[a.i]||!['X','O'].includes(a.v))return null;s=arCl(s);s.b[a.i]=a.v;s.last=a.i;
    if(lineWin(s.b,6,6,5)){arWin(s,s.ord);return s}if(s.b.every(Boolean)){arWin(s,arOth(s,s.ord));return s}s.turn=arOth(s,w);return s},
  msg(s,me){return `☯️ Trật tự: ${arNm(s.ord)} · Hỗn loạn: ${arNm(arOth(s,s.ord))} — ${arMy(s,me)?'👉 chọn ❌/⭕ rồi chạm ô':'lượt '+arNm(s.turn)}`},
  view(el,s,me){const my=arMy(s,me);AR.ltr=AR.ltr==='O'?'O':'X';arGrid(el,6,6,0,()=>s.b.map((v,i)=>`<button class="oc6 ${s.last===i?'last':''}" data-i="${i}">${v==='X'?'❌':v==='O'?'⭕':''}</button>`).join(''),'oc6g');
    const c=document.createElement('div');c.className='g-chips';c.style.marginTop='8px';c.innerHTML=`<span class="mu sm">Bạn là <b>${me===s.ord?'Trật tự 🧩':'Hỗn loạn 🌪️'}</b></span>`+['X','O'].map(v=>`<button class="chip ${AR.ltr===v?'on':''}" data-v="${v}">${v==='X'?'❌':'⭕'}</button>`).join('');el.appendChild(c);
    c.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{AR.ltr=b.dataset.v;AR.dirty=true;arPaint()});if(my)el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(!s.b[i])arAct({i,v:AR.ltr})})}});

/* 8. Cờ vua Viking (Brandubh 7×7) */
const TF=7,TF_C=[0,6,42,48],TF_T=24;
function tfMv(b,f){const v=b[f];if(!v)return [];const [x,y]=xy7(f,TF),R=[];O4.forEach(([dx,dy])=>{let a=x+dx,q=y+dy;while(in7(a,q,TF)){const j=ix7(a,q,TF);if(b[j])break;if(v==='K'||(!TF_C.includes(j)&&j!==TF_T))R.push(j);a+=dx;q+=dy}});return R}
function tfHost(b,j,side){const u=b[j];if(TF_C.includes(j)||(j===TF_T&&!u))return true;return side==='A'?u==='A':(u==='D'||u==='K')}
arReg({k:'tafl',n:'Cờ vua Viking',e:'🛡️',cat:'board',desc:'Bên PHÒNG THỦ (🛡️ 4 lính + 👑 vua ở giữa) cần đưa vua chạy tới một trong 4 GÓC bàn. Bên TẤN CÔNG (⚔️ 8 lính) cần bắt vua. Mọi quân đi thẳng như xe (ngang/dọc, không nhảy qua quân). Kẹp một quân lính địch giữa 2 quân mình (hoặc quân mình + góc/ngai trống) là ăn. Vua bị kẹp 2 bên là bị bắt — riêng khi vua ở ngai/cạnh ngai phải vây kín 4 phía.',
  dims:[],init:(p,r,a,b)=>{const B=Array(49).fill('');[3,10,21,22,26,27,38,45].forEach(i=>B[i]='A');[17,23,25,31].forEach(i=>B[i]='D');B[TF_T]='K';return {b:B,pl:[a,b],turn:a,win:'',last:[],c:0}},
  act(s,a,w){if(!arMy(s,w))return null;const atk=w===s.pl[0],v=s.b[a.f];if(!v||(atk?v!=='A':v==='A')||!tfMv(s.b,a.f).includes(a.t))return null;s=arCl(s);s.b[a.t]=v;s.b[a.f]='';s.last=[a.f,a.t];s.c++;
    if(v==='K'&&TF_C.includes(a.t)){arWin(s,w);return s}const [x,y]=xy7(a.t,TF),side=atk?'A':'D';
    O4.forEach(([dx,dy])=>{const ex=x+dx,ey=y+dy;if(!in7(ex,ey,TF))return;const e=ix7(ex,ey,TF),u=s.b[e];if(!u||(atk?u==='A':u!=='A'))return;
      if(u==='K'){const near=[TF_T,17,23,25,31].includes(e);const sides=O4.map(([px,py])=>[ex+px,ey+py]).filter(([px,py])=>in7(px,py,TF)).map(([px,py])=>ix7(px,py,TF));
        const cap=near?sides.length===4&&sides.every(j=>s.b[j]==='A'||(j===TF_T&&!s.b[j])):in7(ex+dx,ey+dy,TF)&&tfHost(s.b,ix7(ex+dx,ey+dy,TF),'A');if(cap){s.b[e]='';s.kc=e}return}
      const bx=ex+dx,by=ey+dy;if(in7(bx,by,TF)&&tfHost(s.b,ix7(bx,by,TF),side))s.b[e]=''});
    if(!s.b.includes('K')){arWin(s,s.pl[0]);return s}const o=arOth(s,w),oa=o===s.pl[0];if(!s.b.some((u,i)=>u&&(oa?u==='A':u!=='A')&&tfMv(s.b,i).length)){arWin(s,w);return s}if(s.c>=160){arWin(s,'draw');return s}s.turn=o;return s},
  msg(s,me){return `⚔️ Tấn công: ${arNm(s.pl[0])} · 🛡️ Phòng thủ: ${arNm(s.pl[1])} — ${arMy(s,me)?'👉 chọn quân rồi ô đến':'lượt '+arNm(s.turn)}`},
  view(el,s,me){const my=arMy(s,me),atk=me===s.pl[0],T=AR.sel!=null&&my?tfMv(s.b,AR.sel):[];
    arGrid(el,TF,TF,0,()=>s.b.map((v,i)=>`<button class="tf ${TF_C.includes(i)?'cn':''} ${i===TF_T?'th':''} ${AR.sel===i?'sel':''} ${T.includes(i)?'tg':''} ${s.last.includes(i)?'last':''}" data-i="${i}">${v==='A'?'<span class="tfa">⚔️</span>':v==='D'?'<span class="tfd">🛡️</span>':v==='K'?'<span class="tfd">👑</span>':''}</button>`).join(''),'tfg');
    if(my)arPick(el,i=>s.b[i]&&(atk?s.b[i]==='A':s.b[i]!=='A'),f=>tfMv(s.b,f))}});

/* 9. Cốc lồng cốc (Gobblet) */
function gbTop(c){return c.length?c[c.length-1]:null}
function gbLine(b,sd){const T=b.map(c=>{const t=gbTop(c);return t?t[0]:''});return [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]].some(l=>l.every(i=>T[i]===String(sd)))}
const GBE=['🔸','🔶','🟧'],GBE2=['🔹','🔷','🟦'];
arReg({k:'gob',n:'Cốc lồng cốc',e:'🥤',cat:'board',desc:'Caro 3×3 nâng cấp: mỗi người có 6 cốc 3 cỡ (nhỏ, vừa, lớn — mỗi cỡ 2 cái). Mỗi lượt: đặt 1 cốc từ ngoài vào, HOẶC nhấc 1 cốc của mình trên bàn sang ô khác. Cốc LỚN HƠN được úp chụp lên cốc nhỏ hơn (của ai cũng được). Ai có 3 ô thẳng hàng mà cốc trên cùng là của mình thắng. Cẩn thận: nhấc cốc lên có thể để lộ hàng của người ấy!',
  dims:[],init:(p,r,a,b)=>({b:[...Array(9)].map(()=>[]),r:{[a]:[2,2,2],[b]:[2,2,2]},pl:[a,b],turn:a,win:'',last:-1,c:0}),
  act(s,a,w){if(!arMy(s,w))return null;const sd=s.pl.indexOf(w);s=arCl(s);let sz;
    if(a.r!=null){sz=a.r;if(!(sz>=0&&sz<3)||s.r[w][sz]<=0)return null}else{const c=s.b[a.f],t=c&&gbTop(c);if(!t||+t[0]!==sd||a.f===a.t)return null;sz=+t[1]}
    if(!(a.t>=0&&a.t<9))return null;const tt=gbTop(s.b[a.t]);if(tt&&+tt[1]>=sz)return null;
    if(a.r!=null)s.r[w][sz]--;else s.b[a.f].pop();s.b[a.t].push(''+sd+sz);s.last=a.t;s.c++;const o=arOth(s,w);
    if(gbLine(s.b,1-sd)){arWin(s,o);return s}if(gbLine(s.b,sd)){arWin(s,w);return s}if(s.c>=80){arWin(s,'draw');return s}s.turn=o;return s},
  msg(s,me){return arMy(s,me)?'👉 chọn cốc (ngoài bàn hoặc trên bàn) rồi chọn ô':'lượt '+arNm(s.turn)},
  view(el,s,me){const my=arMy(s,me),sd=s.pl.indexOf(me),sel=AR.gb,can=i=>{if(!sel)return false;const sz=sel.r!=null?sel.r:+gbTop(s.b[sel.f])[1],t=gbTop(s.b[i]);return (!t||+t[1]<sz)&&sel.f!==i};
    const cup=t=>t?`<span class="gbc z${t[1]}">${(+t[0]?GBE2:GBE)[+t[1]]}</span>`:'',res=w=>{const k=s.pl.indexOf(w);return `<div class="gb-r"><small>${esc(arNm(w))}</small>${[0,1,2].map(z=>`<button data-r="${z}" class="${sel&&sel.r===z&&w===me?'sel':''}" ${w===me&&my&&s.r[w][z]>0?'':'disabled'}><span class="gbc z${z}">${(k?GBE2:GBE)[z]}</span><i>×${s.r[w][z]}</i></button>`).join('')}</div>`};
    el.innerHTML=`<div class="gb">${res(arOth(s,me))}<div class="gbg">${s.b.map((c,i)=>`<button data-c="${i}" class="${sel&&sel.f===i?'sel':''} ${can(i)?'tg':''} ${s.last===i?'last':''}">${cup(gbTop(c))}${c.length>1?`<i>${c.length}</i>`:''}</button>`).join('')}</div>${res(me)}</div>`;
    if(!my)return;el.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{AR.gb=sel&&sel.r===+b.dataset.r?null:{r:+b.dataset.r};AR.dirty=true;arPaint()});
    el.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const i=+b.dataset.c,t=gbTop(s.b[i]);if(sel&&can(i)){AR.gb=null;arAct(sel.r!=null?{r:sel.r,t:i}:{f:sel.f,t:i});return}if(t&&+t[0]===sd){AR.gb=sel&&sel.f===i?null:{f:i};AR.dirty=true;arPaint()}})}});

/* 10. Cờ ăn cặp (Pente) */
arReg({k:'pente',n:'Cờ ăn cặp (Pente)',e:'⚪',cat:'board',desc:'Giống caro nhưng có ĂN QUÂN: khi bạn đặt quân kẹp đúng 2 quân liền nhau của người ấy (mình–địch–địch–mình) thì 2 quân đó bị ăn. Thắng khi có 5 quân thẳng hàng HOẶC ăn được 5 cặp.',
  dims:[{k:'n',l:'Bàn',o:[[11,'11×11'],[13,'13×13']]}],init:(p,r,a,b)=>({n:p.n,b:Array(p.n*p.n).fill(''),cp:{[a]:0,[b]:0},pl:[a,b],turn:a,win:'',last:-1}),
  act(s,a,w){const n=s.n;if(!arMy(s,w)||!(a.i>=0&&a.i<n*n)||s.b[a.i])return null;s=arCl(s);s.b[a.i]=w;s.last=a.i;const [x,y]=xy7(a.i,n),o=arOth(s,w);
    K8.forEach(([dx,dy])=>{const P=[1,2,3].map(k=>[x+dx*k,y+dy*k]);if(!P.every(([u,v])=>in7(u,v,n)))return;const [p1,p2,p3]=P.map(([u,v])=>ix7(u,v,n));if(s.b[p1]===o&&s.b[p2]===o&&s.b[p3]===w){s.b[p1]=s.b[p2]='';s.cp[w]++}});
    if(s.cp[w]>=5||lineWin(s.b,n,n,5,w)){arWin(s,w);return s}if(s.b.every(Boolean)){arWin(s,'draw');return s}s.turn=o;return s},
  msg(s,me){return `🍡 Cặp đã ăn: ${arNm(s.pl[0])} ${s.cp[s.pl[0]]}/5 · ${arNm(s.pl[1])} ${s.cp[s.pl[1]]}/5 — ${arMy(s,me)?'👉 lượt bạn':'lượt '+arNm(s.turn)}`},
  view(el,s,me){const n=s.n,my=arMy(s,me);arGrid(el,n,n,0,()=>s.b.map((v,i)=>`<button class="pt5 ${s.last===i?'last':''}" data-i="${i}">${v?`<span class="pc${s.pl.indexOf(v)}"></span>`:''}</button>`).join(''),'pt5g');
    if(my)el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(!s.b[i])arAct({i})})}});

/* 11. Cờ thú (Đấu thú) */
const JG_E=['','🐭','🐱','🐶','🐺','🐆','🐯','🦁','🐘'],JG_W=i=>{const [x,y]=xy7(i,7);return [1,2,4,5].includes(x)&&y>=3&&y<=5},
  JG_D=[ix7(3,8,7),ix7(3,0,7)],JG_T=[[ix7(2,8,7),ix7(4,8,7),ix7(3,7,7)],[ix7(2,0,7),ix7(4,0,7),ix7(3,1,7)]];
function jgRank(b,i){const v=b[i];if(!v)return 0;const sd=+v[0];return JG_T[1-sd].includes(i)?0:+v[1]}
function jgCan(b,f,t){const a=b[f],d=b[t];if(!d)return true;if(a[0]===d[0])return false;const ra=+a[1],rd=jgRank(b,t);if(JG_W(f)&&!JG_W(t))return false;if(JG_W(t)&&!JG_W(f))return false;
  if(ra===1&&+d[1]===8)return true;if(ra===8&&+d[1]===1)return false;return ra>=rd}
function jgMv(b,f){const v=b[f];if(!v)return [];const sd=+v[0],r=+v[1],[x,y]=xy7(f,7),R=[];O4.forEach(([dx,dy])=>{let a=x+dx,q=y+dy;if(!in7(a,q,7,9))return;let t=ix7(a,q,7);
  if(JG_W(t)){if(r===1){}else if(r===6||r===7){let blk=false;while(in7(a,q,7,9)&&JG_W(ix7(a,q,7))){if(b[ix7(a,q,7)])blk=true;a+=dx;q+=dy}if(blk||!in7(a,q,7,9))return;t=ix7(a,q,7)}else return}
  if(t===JG_D[sd])return;if(jgCan(b,f,t))R.push(t)});return R}
arReg({k:'jungle',n:'Cờ thú',e:'🦁',cat:'board',desc:'Mỗi bên 8 con thú, mạnh dần: 🐭1 🐱2 🐶3 🐺4 🐆5 🐯6 🦁7 🐘8. Mỗi lượt đi 1 ô ngang/dọc; ăn được con bằng hoặc yếu hơn — riêng 🐭 chuột ăn được 🐘 voi, còn voi không ăn được chuột. Chỉ chuột bơi được dưới nước 🌊; 🦁 sư tử và 🐯 hổ nhảy qua sông được nếu không có chuột chắn. Con thú lọt vào bẫy 🕳️ của đối phương mất hết sức. Ai vào được hang 🏠 của người ấy (hoặc ăn hết thú) thắng.',
  dims:[],init:(p,r,a,b)=>{const B=Array(63).fill('');[[0,0,7],[6,0,6],[1,1,3],[5,1,2],[0,2,1],[2,2,5],[4,2,4],[6,2,8]].forEach(([x,y,k])=>{B[ix7(x,y,7)]='1'+k;B[ix7(6-x,8-y,7)]='0'+k});return {b:B,pl:[a,b],turn:a,win:'',last:[],c:0}},
  act(s,a,w){if(!arMy(s,w))return null;const sd=s.pl.indexOf(w),v=s.b[a.f];if(!v||+v[0]!==sd||!jgMv(s.b,a.f).includes(a.t))return null;s=arCl(s);s.b[a.t]=v;s.b[a.f]='';s.last=[a.f,a.t];s.c++;
    const o=arOth(s,w);if(a.t===JG_D[1-sd]||!s.b.some(u=>u&&+u[0]===1-sd)){arWin(s,w);return s}if(!s.b.some((u,i)=>u&&+u[0]===1-sd&&jgMv(s.b,i).length)){arWin(s,w);return s}if(s.c>=200){arWin(s,'draw');return s}s.turn=o;return s},
  msg(s,me){return arMy(s,me)?'👉 chọn thú rồi ô đến':'lượt '+arNm(s.turn)},
  view(el,s,me){const my=arMy(s,me),sd=s.pl.indexOf(me),rot=sd===1,T=AR.sel!=null&&my?jgMv(s.b,AR.sel):[];
    arGrid(el,7,9,0,()=>[...Array(63)].map((_,d)=>{const i=rot?62-d:d,v=s.b[i];return `<button class="jg ${JG_W(i)?'w':''} ${JG_D.includes(i)?'den':''} ${JG_T[0].includes(i)||JG_T[1].includes(i)?'trap':''} ${AR.sel===i?'sel':''} ${T.includes(i)?'tg':''} ${s.last.includes(i)?'last':''}" data-i="${i}">${v?`<span class="jgp s${v[0]}">${JG_E[+v[1]]}<i>${v[1]}</i></span>`:JG_D.includes(i)?'🏠':JG_T[0].includes(i)||JG_T[1].includes(i)?'<b>🕳️</b>':''}</button>`}).join(''),'jgg');
    if(my)arPick(el,i=>s.b[i]&&+s.b[i][0]===sd,f=>jgMv(s.b,f))}});
