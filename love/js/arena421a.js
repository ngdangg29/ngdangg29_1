/* ================= 4.21 (A): 17 trò cờ & bàn MỚI — mỗi trò một luật chơi riêng =================
   Ô ăn quan · Cờ gánh · Cờ đam · Hex · Cờ vây mini · Cờ cối xay · Bắn tàu · Caro lồng · Pentago · Quarto · Cô lập · Đột phá · Cáo & chó săn · Bẻ socola · Đặt domino · Dò mìn đối kháng · Rắn & thang */
function arCmp(s,a,b){arWin(s,a===b?'draw':a>b?s.pl[0]:s.pl[1])}
function arMy(s,me){return !s.win&&s.turn===me}
const P2E=['🔴','🔵'];
function pcE(s,w){return P2E[s.pl.indexOf(w)]}
/* bàn điểm–đường (cờ gánh, cối xay) */
function arPB(el,n,pts,lines,cell,cls){const S=Math.max(220,Math.min(el.clientWidth||340,420,innerHeight-230)),pad=S*.08,u=(S-2*pad)/(n-1),X=v=>pad+v*u;
  el.innerHTML=`<div class="ar-pb ${cls||''}" style="width:${S}px;height:${S}px"><svg width="${S}" height="${S}">${lines.map(([a,b])=>`<line x1="${X(pts[a][0])}" y1="${X(pts[a][1])}" x2="${X(pts[b][0])}" y2="${X(pts[b][1])}"/>`).join('')}</svg>${pts.map((q,i)=>{const c=cell(i);return `<button data-i="${i}" class="${c.c||''}" style="left:${X(q[0])}px;top:${X(q[1])}px;width:${Math.min(u*.8,46)}px;height:${Math.min(u*.8,46)}px;font-size:${Math.min(u*.52,30)}px">${c.t||''}</button>`}).join('')}</div>`}
/* chọn quân rồi chọn ô đến */
function arPick(el,own,tg){el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>{const i=+x.dataset.i;if(own(i)){AR.sel=AR.sel===i?null:i;AR.dirty=true;arPaint();return}if(AR.sel!=null&&tg(AR.sel).includes(i)){const f=AR.sel;AR.sel=null;arAct({f,t:i})}})}

/* 1. Ô ăn quan */
function oaqSow(s,i,dir,w){let st=s.d[i];s.d[i]=0;let pos=i,g=0,guard=0;const nx=p=>(p+dir+12)%12,isQ=p=>p===0||p===6,emp=p=>s.d[p]===0&&!(isQ(p)&&s.Q[p]);
  while(guard++<300){while(st>0){pos=nx(pos);s.d[pos]++;st--}let n=nx(pos);if(isQ(n)&&!emp(n))break;if(!isQ(n)&&s.d[n]>0){st=s.d[n];s.d[n]=0;pos=n;continue}
    while(emp(n)){const c=nx(n);if(emp(c))break;g+=s.d[c]+(isQ(c)&&s.Q[c]?10:0);s.d[c]=0;if(isQ(c))s.Q[c]=0;n=nx(c)}break}
  s.pts[w]=(s.pts[w]||0)+g;return g}
const oaqOwn=(s,w,i)=>s.pl[0]===w?i>=7&&i<=11:i>=1&&i<=5;
arReg({k:'oaq',n:'Ô ăn quan',e:'🪨',cat:'board',desc:'Trò dân gian Việt Nam. Chọn một ô dân bên mình, rải sỏi lần lượt sang trái hoặc phải. Hết sỏi mà ô kế có sỏi thì bốc lên rải tiếp; gặp 1 ô trống rồi đến ô có sỏi thì ăn ô đó (ăn liền nhiều ô nếu cứ trống–có xen kẽ); gặp ô quan có sỏi hoặc 2 ô trống liền thì mất lượt. Quan = 10 điểm, mỗi viên dân = 1. Hết quan thì kết thúc, ai nhiều điểm hơn thắng. Hết dân bên mình thì phải lấy 5 viên đã ăn để rải lại.',
  dims:[],init:(p,r,a,b)=>({d:[0,5,5,5,5,5,0,5,5,5,5,5],Q:{0:1,6:1},pts:{},pl:[a,b],turn:a,win:'',last:''}),
  act(s,a,w){if(!arMy(s,w)||!oaqOwn(s,w,a.i)||!s.d[a.i]||![1,-1].includes(a.dir))return null;s=arCl(s);const g=oaqSow(s,a.i,a.dir,w);s.last=`${arNm(w)} rải ô ${a.i} và ăn ${g} điểm`;
    const emp=p=>s.d[p]===0&&!s.Q[p],fin=()=>{s.pl.forEach(x=>{for(let i=0;i<12;i++)if(oaqOwn(s,x,i)){s.pts[x]=(s.pts[x]||0)+s.d[i];s.d[i]=0}});arCmp(s,s.pts[s.pl[0]]||0,s.pts[s.pl[1]]||0)};
    if(emp(0)&&emp(6)){fin();return s}const o=arOth(s,w);const own=[...Array(12).keys()].filter(i=>oaqOwn(s,o,i));
    if(own.every(i=>!s.d[i])){if((s.pts[o]||0)>=5){s.pts[o]-=5;own.forEach(i=>s.d[i]=1);s.last+=` · ${arNm(o)} lấy 5 viên rải lại`}else{fin();return s}}s.turn=o;return s},
  msg(s,me){return `${arNm(s.pl[0])} ${s.pts[s.pl[0]]||0} điểm · ${arNm(s.pl[1])} ${s.pts[s.pl[1]]||0} điểm — ${arMy(s,me)?'👉 chọn ô dân bên dưới':'lượt '+arNm(s.turn)}`},
  view(el,s,me){const rot=me===s.pl[1],top=rot?[7,8,9,10,11]:[1,2,3,4,5],bot=rot?[5,4,3,2,1]:[11,10,9,8,7],L=rot?6:0,R=rot?0:6,my=arMy(s,me);
    const dots=n=>`<i>${'•'.repeat(Math.min(n,15))}</i><b>${n}</b>`,cell=i=>`<button class="oc ${AR.sel===i?'sel':''} ${my&&oaqOwn(s,me,i)&&s.d[i]?'can':''}" data-i="${i}">${dots(s.d[i])}</button>`,q=i=>`<div class="oq">${s.Q[i]?'<span>🪨</span>':''}${dots(s.d[i])}</div>`;
    el.innerHTML=`<div class="oaq">${q(L)}<div class="or"><div>${top.map(cell).join('')}</div><div>${bot.map(cell).join('')}</div></div>${q(R)}</div>${AR.sel!=null&&my?`<div class="row" style="gap:8px;justify-content:center"><button class="btn" data-dir="1">⬅️ Rải sang trái</button><button class="btn" data-dir="-1">Rải sang phải ➡️</button></div>`:''}<div class="mu sm">${esc(s.last||'')}</div>`;
    el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>{const i=+x.dataset.i;if(my&&oaqOwn(s,me,i)&&s.d[i]){AR.sel=i;AR.dirty=true;arPaint()}});
    el.querySelectorAll('[data-dir]').forEach(x=>x.onclick=()=>{const i=AR.sel;AR.sel=null;arAct({i,dir:+x.dataset.dir})})}});
/* 2. Cờ gánh */
const GN={pts:[...Array(25)].map((_,i)=>[i%5,(i/5)|0])};GN.adj=GN.pts.map(([x,y])=>{const A=[];for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){if(dx&&dy&&(x+y)%2)continue;const a=x+dx,b=y+dy;if(a>=0&&b>=0&&a<5&&b<5)A.push(b*5+a)}return A});
GN.lines=[];GN.adj.forEach((A,i)=>A.forEach(j=>{if(j>i)GN.lines.push([i,j])}));
function gnMoves(s,w){const M=[];s.b.forEach((v,i)=>{if(v===w)GN.adj[i].forEach(j=>{if(!s.b[j])M.push([i,j])})});return M}
arReg({k:'ganh',n:'Cờ gánh',e:'🎋',cat:'board',desc:'Cờ dân gian Việt Nam trên bàn 5×5. Đi 1 bước theo đường kẻ. GÁNH: đi vào giữa 2 quân địch thẳng hàng thì 2 quân đó thành của mình. VÂY: nhóm quân địch không còn đường đi cũng thành của mình. Ai hết quân hoặc hết nước đi thì thua.',
  dims:[],init:(p,r,a,b)=>{const B=Array(25).fill('');[0,1,2,3,4,5,9,14].forEach(i=>B[i]=b);[20,21,22,23,24,15,19,10].forEach(i=>B[i]=a);return {b:B,pl:[a,b],turn:a,win:'',ply:0,last:''}},
  act(s,a,w){if(!arMy(s,w)||s.b[a.f]!==w||s.b[a.t]||!GN.adj[a.f].includes(a.t))return null;s=arCl(s);const o=arOth(s,w),b=s.b;b[a.t]=w;b[a.f]='';let n=0;const [x,y]=GN.pts[a.t];
    for(const [dx,dy] of [[1,0],[0,1],[1,1],[1,-1]]){if(dx&&dy&&(x+y)%2)continue;const p=[x+dx,y+dy],q=[x-dx,y-dy];if([p,q].every(([u,v])=>u>=0&&v>=0&&u<5&&v<5&&b[v*5+u]===o)){b[p[1]*5+p[0]]=w;b[q[1]*5+q[0]]=w;n+=2}}
    const seen={};b.forEach((v,i)=>{if(v!==o||seen[i])return;const G=[i],st=[i];seen[i]=1;let lib=false;while(st.length){const c=st.pop();GN.adj[c].forEach(j=>{if(!b[j])lib=true;else if(b[j]===o&&!seen[j]){seen[j]=1;G.push(j);st.push(j)}})}if(!lib){G.forEach(j=>b[j]=w);n+=G.length}});
    s.last=n?`🎋 ${arNm(w)} gánh/vây được ${n} quân!`:'';s.ply++;if(!b.includes(o)||!gnMoves(s,o).length)arWin(s,w);else if(s.ply>=200){const c=q=>b.filter(v=>v===q).length;arCmp(s,c(s.pl[0]),c(s.pl[1]))}else s.turn=o;return s},
  msg(s,me){const c=q=>s.b.filter(v=>v===q).length;return `${pcE(s,s.pl[0])} ${c(s.pl[0])} · ${pcE(s,s.pl[1])} ${c(s.pl[1])} — ${s.last||(arMy(s,me)?'👉 chạm quân rồi chạm điểm đến':'lượt '+arNm(s.turn))}`},
  view(el,s,me){const my=arMy(s,me),tg=f=>GN.adj[f].filter(j=>!s.b[j]),T=AR.sel!=null&&my?tg(AR.sel):[];
    arPB(el,5,GN.pts,GN.lines,i=>({t:s.b[i]?pcE(s,s.b[i]):'',c:(s.b[i]?'pc':'')+(AR.sel===i?' sel':'')+(T.includes(i)?' tg':'')}));if(my)arPick(el,i=>s.b[i]===me,tg)}});
/* 3. Cờ đam */
function damMv(s,w){const b=s.b,R=[],C=[];for(let i=0;i<64;i++){const v=b[i];if(!v||v[0]!==w||(s.chain!=null&&s.chain!==i))continue;const x=i%8,y=i>>3,D=v[1]==='k'?[[1,1],[1,-1],[-1,1],[-1,-1]]:w===s.pl[0]?[[1,-1],[-1,-1]]:[[1,1],[-1,1]];
  for(const [dx,dy] of D){const x1=x+dx,y1=y+dy,x2=x+2*dx,y2=y+2*dy;if(x1<0||y1<0||x1>7||y1>7)continue;const m=b[y1*8+x1];if(!m)R.push({f:i,t:y1*8+x1});else if(m[0]!==w&&x2>=0&&y2>=0&&x2<8&&y2<8&&!b[y2*8+x2])C.push({f:i,t:y2*8+x2,c:y1*8+x1})}}
  return C.length?C:s.chain!=null?[]:R}
arReg({k:'dam',n:'Cờ đam',e:'⚫',cat:'board',desc:'Quân đi chéo 1 ô về phía trước. Nhảy qua quân địch để ăn (bắt buộc ăn nếu có thể, ăn liên tiếp được). Lên tới hàng cuối thì phong Vua ♛ — đi và ăn được cả lùi. Ai hết quân hoặc hết nước đi thì thua.',
  dims:[],init:(p,r,a,b)=>{const B=Array(64).fill('');for(let i=0;i<64;i++){const x=i%8,y=i>>3;if((x+y)%2){if(y<3)B[i]=b;if(y>4)B[i]=a}}return {b:B,pl:[a,b],turn:a,win:'',chain:null,np:0}},
  act(s,a,w){if(!arMy(s,w))return null;const m=damMv(s,w).find(q=>q.f===a.f&&q.t===a.t);if(!m)return null;s=arCl(s);const v=s.b[a.f];s.b[a.t]=v;s.b[a.f]='';let pro=false;const y=a.t>>3;
    if(v[1]!=='k'&&(w===s.pl[0]?y===0:y===7)){s.b[a.t]=w+'k';pro=true}if(m.c!=null){s.b[m.c]='';s.np=0;s.chain=a.t;if(pro||!damMv(s,w).length)s.chain=null}else{s.np++;s.chain=null}
    if(s.chain==null){const o=arOth(s,w);if(!damMv(s,o).length)arWin(s,w);else if(s.np>=80)arWin(s,'draw');else s.turn=o}return s},
  msg(s,me){const c=q=>s.b.filter(v=>v&&v[0]===q).length;return `${arNm(s.pl[0])} ${c(s.pl[0])} quân · ${arNm(s.pl[1])} ${c(s.pl[1])} quân — ${arMy(s,me)?(s.chain!=null?'👉 ăn tiếp!':'👉 lượt bạn'+(damMv(s,me).some(m=>m.c!=null)?' (bắt buộc ăn)':'')):'lượt '+arNm(s.turn)}`},
  view(el,s,me){const rot=me===s.pl[1],my=arMy(s,me),M=my?damMv(s,me):[],T=AR.sel!=null?M.filter(m=>m.f===AR.sel).map(m=>m.t):[];
    arGrid(el,8,8,0,()=>[...Array(64)].map((_,d)=>{const i=rot?63-d:d,v=s.b[i],x=i%8,y=i>>3;return `<button class="dm ${(x+y)%2?'dk':'lt'} ${AR.sel===i?'sel':''} ${T.includes(i)?'tg':''} ${M.some(m=>m.f===i)?'mv':''}" data-i="${i}">${v?`<span class="pc${s.pl.indexOf(v[0])} ${v[1]==='k'?'k':''}"></span>`:''}</button>`}).join(''),'dmg');
    if(my)arPick(el,i=>s.b[i]&&s.b[i][0]===me&&M.some(m=>m.f===i),f=>M.filter(m=>m.f===f).map(m=>m.t))}});
/* 4. Hex */
function hexNb(n,i){const x=i%n,y=(i/n)|0,R=[];for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,-1],[-1,1]]){const a=x+dx,b=y+dy;if(a>=0&&b>=0&&a<n&&b<n)R.push(b*n+a)}return R}
arReg({k:'hex',n:'Hex — nối hai bờ',e:'⬡',cat:'board',desc:'Lần lượt tô một ô lục giác. Người đi trước (🔴) phải nối liền mép TRÊN với mép DƯỚI; người kia (🔵) nối mép TRÁI với mép PHẢI. Hex không bao giờ hoà — luôn có người nối được.',
  dims:[{k:'n',l:'Bàn',o:[[7,'7×7'],[9,'9×9'],[11,'11×11']]}],init:(p,r,a,b)=>({n:p.n,b:Array(p.n*p.n).fill(''),pl:[a,b],turn:a,win:'',last:-1,path:[]}),
  act(s,a,w){if(!arMy(s,w)||s.b[a.i]!=='')return null;s=arCl(s);s.b[a.i]=w;s.last=a.i;const n=s.n,ax=s.pl[0]===w,st=[],prev={};for(let i=0;i<n;i++){const c=ax?i:i*n;if(s.b[c]===w){st.push(c);prev[c]=-1}}
    while(st.length){const c=st.shift(),x=c%n,y=(c/n)|0;if(ax?y===n-1:x===n-1){const P=[];let k=c;while(k!==-1){P.push(k);k=prev[k]}s.path=P;arWin(s,w);return s}hexNb(n,c).forEach(j=>{if(s.b[j]===w&&prev[j]===undefined){prev[j]=c;st.push(j)}})}s.turn=arOth(s,w);return s},
  view(el,s,me){const n=s.n,W=Math.min(el.clientWidth||340,440),c=Math.floor(W/(n+(n-1)/2)),my=arMy(s,me);let h='';for(let i=0;i<n*n;i++){const x=i%n,y=(i/n)|0,v=s.b[i];
      h+=`<button class="hx ${v?'p'+s.pl.indexOf(v):''} ${y===0||y===n-1?'e0':''} ${x===0||x===n-1?'e1':''} ${s.path.includes(i)?'hl':''} ${s.last===i?'last':''}" data-i="${i}" style="left:${x*c+y*c/2}px;top:${y*c*.87}px;width:${c}px;height:${c*1.04}px"></button>`}
    el.innerHTML=`<div class="hexb" style="width:${(n+(n-1)/2)*c}px;height:${(n-1)*c*.87+c*1.04}px">${h}</div><div class="mu sm">🔴 ${esc(arNm(s.pl[0]))}: nối trên ↕ dưới · 🔵 ${esc(arNm(s.pl[1]))}: nối trái ↔ phải</div>`;
    if(my)el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>arAct({i:+x.dataset.i}))}});
/* 5. Cờ vây mini */
function goGrp(b,n,i){const v=b[i],G=[i],st=[i],seen={[i]:1};let lib=0;const L={};while(st.length){const c=st.pop(),x=c%n,y=(c/n)|0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const a=x+dx,q=y+dy;if(a<0||q<0||a>=n||q>=n)continue;const j=q*n+a;if(!b[j]){if(!L[j]){L[j]=1;lib++}}else if(b[j]===v&&!seen[j]){seen[j]=1;G.push(j);st.push(j)}}}return {G,lib}}
function goScore(s){const n=s.n,b=s.b,sc={[s.pl[0]]:0,[s.pl[1]]:0},seen={};b.forEach(v=>{if(v)sc[v]++});for(let i=0;i<n*n;i++){if(b[i]||seen[i])continue;const R=[i],st=[i],own=new Set();seen[i]=1;
  while(st.length){const c=st.pop(),x=c%n,y=(c/n)|0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const a=x+dx,q=y+dy;if(a<0||q<0||a>=n||q>=n)continue;const j=q*n+a;if(b[j])own.add(b[j]);else if(!seen[j]){seen[j]=1;R.push(j);st.push(j)}}}if(own.size===1)sc[[...own][0]]+=R.length}
  sc[s.pl[1]]+=s.km;return sc}
arReg({k:'go',n:'Cờ vây mini',e:'⚪',cat:'board',desc:'Đặt quân lên giao điểm. Nhóm quân bị bao kín hết “khí” (điểm trống kề bên) thì bị bắt. Không được đặt vào chỗ tự sát, không được lặp lại thế cờ ngay trước (luật cướp). Hai người liên tiếp bỏ lượt thì tính điểm: số quân + vùng đất bao được; người đi sau được cộng điểm bù.',
  dims:[{k:'n',l:'Bàn',o:[[7,'7×7'],[9,'9×9']]}],init:(p,r,a,b)=>({n:p.n,b:Array(p.n*p.n).fill(''),pl:[a,b],turn:a,win:'',pb:'',pass:0,cap:{},km:p.n===7?4.5:6.5,last:-1}),
  act(s,a,w){if(!arMy(s,w))return null;s=arCl(s);const o=arOth(s,w);if(a.pass){s.pass++;s.last=-1;if(s.pass>=2){const sc=goScore(s);s.fin=sc;arWin(s,sc[s.pl[0]]>sc[s.pl[1]]?s.pl[0]:s.pl[1])}else s.turn=o;return s}
    if(s.b[a.i])return null;const before=s.b.join(','),n=s.n;s.b[a.i]=w;let got=0;const x=a.i%n,y=(a.i/n)|0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const u=x+dx,v=y+dy;if(u<0||v<0||u>=n||v>=n)continue;const j=v*n+u;if(s.b[j]===o){const g=goGrp(s.b,n,j);if(!g.lib){g.G.forEach(k=>s.b[k]='');got+=g.G.length}}}
    if(!goGrp(s.b,n,a.i).lib)return null;if(s.b.join(',')===s.pb)return null;s.pb=before;s.cap[w]=(s.cap[w]||0)+got;s.pass=0;s.last=a.i;s.turn=o;return s},
  msg(s,me){if(s.fin)return `Điểm: ${arNm(s.pl[0])} ${s.fin[s.pl[0]]} · ${arNm(s.pl[1])} ${s.fin[s.pl[1]]} (gồm ${s.km} điểm bù)`;return `Bắt được: ${arNm(s.pl[0])} ${s.cap[s.pl[0]]||0} · ${arNm(s.pl[1])} ${s.cap[s.pl[1]]||0}${s.pass?' · vừa có người bỏ lượt':''} — ${arMy(s,me)?'👉 lượt bạn':'lượt '+arNm(s.turn)}`},
  view(el,s,me){const n=s.n,my=arMy(s,me);arGrid(el,n,n,0,()=>s.b.map((v,i)=>{const x=i%n,y=(i/n)|0;return `<button class="gv ${x===0?'l':''} ${x===n-1?'r':''} ${y===0?'t':''} ${y===n-1?'b':''} ${s.last===i?'last':''}" data-i="${i}">${v?(s.pl.indexOf(v)?'⚪':'⚫'):''}</button>`}).join(''),'gvg');
    const d=document.createElement('div');d.className='row';d.style.cssText='gap:8px;justify-content:center';d.innerHTML=`<span class="sm">${esc(arNm(s.pl[0]))} ⚫ · ${esc(arNm(s.pl[1]))} ⚪</span>${my?'<button class="btn ghost sm" id="goP">🏳️ Bỏ lượt</button>':''}`;el.appendChild(d);
    if(my){el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>arAct({i:+x.dataset.i}));d.querySelector('#goP').onclick=()=>arAct({pass:1})}}});
/* 6. Cờ cối xay */
const MO={pts:[]};[[0,0],[1,1],[2,2]].forEach(([o])=>{const a=o,b=6-o,m=3;[[a,a],[m,a],[b,a],[b,m],[b,b],[m,b],[a,b],[a,m]].forEach(p=>MO.pts.push(p))});
MO.adj=MO.pts.map((_,i)=>{const r=(i/8)|0,k=i%8,A=[r*8+(k+1)%8,r*8+(k+7)%8];if(k%2){if(r>0)A.push(i-8);if(r<2)A.push(i+8)}return A});
MO.mills=[];for(let r=0;r<3;r++)for(const k of [0,2,4,6])MO.mills.push([r*8+k,r*8+k+1,r*8+(k+2)%8]);for(const k of [1,3,5,7])MO.mills.push([k,8+k,16+k]);
MO.lines=[];MO.adj.forEach((A,i)=>A.forEach(j=>{if(j>i)MO.lines.push([i,j])}));
const moMill=(b,i,w)=>MO.mills.some(m=>m.includes(i)&&m.every(j=>b[j]===w)),moCnt=(b,w)=>b.filter(v=>v===w).length;
function moCanMove(s,w){if(s.hand[w]>0)return true;const fly=moCnt(s.b,w)===3;return s.b.some((v,i)=>v===w&&(fly?s.b.includes(''):MO.adj[i].some(j=>!s.b[j])))}
arReg({k:'morris',n:'Cờ cối xay (9 quân)',e:'⚙️',cat:'board',desc:'Mỗi người 9 quân. Giai đoạn 1: lần lượt đặt quân. Giai đoạn 2: đi quân theo đường kẻ sang điểm trống kề bên. Xếp đủ 3 quân thẳng hàng (“cối xay”) thì được nhặt 1 quân của đối phương. Còn 3 quân thì được “bay” tới bất kỳ điểm trống nào. Còn dưới 3 quân hoặc hết nước đi là thua.',
  dims:[],init:(p,r,a,b)=>({b:Array(24).fill(''),hand:{[a]:9,[b]:9},pl:[a,b],turn:a,win:'',rm:'',ply:0}),
  act(s,a,w){if(!arMy(s,w))return null;s=arCl(s);const o=arOth(s,w),b=s.b;
    const end=()=>{s.ply++;if(s.hand[o]===0&&moCnt(b,o)<3||!moCanMove(s,o))arWin(s,w);else if(s.ply>=250)arWin(s,'draw');else s.turn=o;return s};
    if(s.rm===w){if(b[a.i]!==o)return null;const all=b.every((v,i)=>v!==o||moMill(b,i,o));if(moMill(b,a.i,o)&&!all)return null;b[a.i]='';s.rm='';return end()}
    let to;if(s.hand[w]>0){if(a.i==null||b[a.i])return null;b[a.i]=w;s.hand[w]--;to=a.i}else{if(b[a.f]!==w||b[a.t])return null;if(moCnt(b,w)>3&&!MO.adj[a.f].includes(a.t))return null;b[a.t]=w;b[a.f]='';to=a.t}
    if(moMill(b,to,w)&&b.includes(o)){s.rm=w;return s}return end()},
  msg(s,me){const ph=s.rm?(s.rm===me?'⚙️ Cối xay! Chạm 1 quân đối phương để nhặt':'⚙️ '+arNm(s.rm)+' được nhặt quân'):s.hand[s.turn]>0?`đặt quân (còn ${s.hand[s.turn]})`:moCnt(s.b,s.turn)===3?'được bay':'đi quân';return `${pcE(s,s.pl[0])} ${moCnt(s.b,s.pl[0])+s.hand[s.pl[0]]} · ${pcE(s,s.pl[1])} ${moCnt(s.b,s.pl[1])+s.hand[s.pl[1]]} — ${arMy(s,me)&&!s.rm?'👉 bạn '+ph:ph}`},
  view(el,s,me){const my=arMy(s,me),fly=moCnt(s.b,me)===3,tg=f=>fly?s.b.map((v,i)=>v?-1:i).filter(i=>i>=0):MO.adj[f].filter(j=>!s.b[j]),T=AR.sel!=null&&my?tg(AR.sel):[];
    arPB(el,7,MO.pts,MO.lines,i=>({t:s.b[i]?pcE(s,s.b[i]):'',c:(s.b[i]?'pc':'')+(AR.sel===i?' sel':'')+(T.includes(i)?' tg':'')+(s.rm===me&&s.b[i]===arOth(s,me)?' tg':'')}),'mo');if(!my)return;
    if(s.rm===me||s.hand[me]>0)el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>arAct({i:+x.dataset.i}));else arPick(el,i=>s.b[i]===me,tg)}});
/* 7. Bắn tàu */
function shipGen(rnd){const B=Array(64).fill(-1);[4,3,3,2,2].forEach((L,id)=>{for(let t=0;t<500;t++){const h=rnd()<.5,x=Math.floor(rnd()*(h?9-L:8)),y=Math.floor(rnd()*(h?8:9-L)),C=[...Array(L)].map((_,k)=>(y+(h?0:k))*8+x+(h?k:0));if(C.every(c=>B[c]<0)){C.forEach(c=>B[c]=id);break}}});return B}
arReg({k:'ship',n:'Bắn tàu',e:'🚢',cat:'mind',online:1,desc:'Mỗi người có 5 tàu giấu trên biển 8×8 (bấm 🔀 để xếp lại). Lần lượt bắn vào biển của người kia: 💥 trúng thì được bắn tiếp, 💦 trượt thì đổi lượt. Đánh chìm hết tàu đối phương trước là thắng.',
  dims:[],init:(p,r,a,b)=>({sh:{[a]:shipGen(r),[b]:shipGen(r)},hit:{[a]:Array(64).fill(0),[b]:Array(64).fill(0)},rdy:{},ph:'set',pl:[a,b],turn:a,win:'',last:''}),
  mask(s,f){const o=arOth(s,f);return {...s,sh:{[f]:s.sh[f],[o]:s.sh[o].map((v,i)=>s.hit[o][i]?v:-1)}}},
  act(s,a,w){s=arCl(s);if(s.ph==='set'){if(s.rdy[w])return null;if(a.rs){s.sh[w]=shipGen(Math.random);return s}if(a.ok){s.rdy[w]=1;if(s.rdy[s.pl[0]]&&s.rdy[s.pl[1]])s.ph='play';return s}return null}
    if(!arMy(s,w))return null;const o=arOth(s,w);if(s.hit[o][a.i])return null;s.hit[o][a.i]=1;const id=s.sh[o][a.i];if(id>=0){const sunk=s.sh[o].every((v,i)=>v!==id||s.hit[o][i]);s.last=`💥 ${arNm(w)} bắn trúng${sunk?' — CHÌM 1 tàu!':''}`;
      if(s.sh[o].every((v,i)=>v<0||s.hit[o][i]))arWin(s,w)}else{s.last=`💦 ${arNm(w)} bắn trượt`;s.turn=o}return s},
  msg(s,me){if(s.ph==='set')return s.rdy[me]?'⏳ Chờ người ấy xếp tàu…':'🔀 Xếp tàu rồi bấm Sẵn sàng';return s.last||(arMy(s,me)?'👉 Bắn vào biển đối phương':'⏳ Lượt người ấy bắn')},
  view(el,s,me){const o=arOth(s,me),cell=(w,i,mine)=>{const h=s.hit[w][i],v=s.sh[w][i];return h?(v>=0?'💥':'💦'):mine&&v>=0?'🚢':''};
    const grid=(w,mine)=>`<div class="ar-g shg ${mine?'mine':''}" style="grid-template-columns:repeat(8,1fr)">${[...Array(64)].map((_,i)=>`<button ${mine?'':`data-i="${i}"`} class="${s.hit[w][i]?'sh':''}">${cell(w,i,mine)}</button>`).join('')}</div>`;
    el.innerHTML=s.ph==='set'?`<div class="lbl">Biển của bạn</div>${grid(me,1)}<div class="row" style="gap:8px;justify-content:center">${s.rdy[me]?'<span class="pill">✅ Đã sẵn sàng</span>':'<button class="btn ghost" id="shR">🔀 Xếp lại</button><button class="btn" id="shO">✅ Sẵn sàng</button>'}</div>`
      :`<div class="lbl">🎯 Biển của ${esc(arNm(o))}</div>${grid(o,0)}<div class="lbl">🛟 Biển của bạn</div><div class="shmini">${grid(me,1)}</div>`;
    const q=x=>el.querySelector(x);if(q('#shR'))q('#shR').onclick=()=>arAct({rs:1});if(q('#shO'))q('#shO').onclick=()=>arAct({ok:1});
    if(s.ph==='play'&&arMy(s,me))el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>arAct({i:+x.dataset.i}))}});
/* 8. Caro lồng */
const L3=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
arReg({k:'uttt',n:'Caro lồng (9 bàn)',e:'#️⃣',cat:'board',desc:'9 bàn caro nhỏ xếp thành 1 bàn lớn. Bạn đánh vào ô nào của bàn nhỏ thì người kia phải đánh vào bàn nhỏ ở vị trí tương ứng. Thắng bàn nhỏ (3 liền) thì chiếm ô đó ở bàn lớn; ai có 3 bàn nhỏ thẳng hàng thì thắng.',
  dims:[{k:'th',l:'Quân',o:PC9.map(t=>[t[0],t[1]])}],init:(p,r,a,b)=>({b:Array(81).fill(''),B:Array(9).fill(''),nx:-1,pl:[a,b],turn:a,win:'',last:-1}),
  act(s,a,w){const big=(a.i/9)|0,sm=a.i%9;if(!arMy(s,w)||s.b[a.i]||s.B[big]||(s.nx>=0&&s.nx!==big))return null;s=arCl(s);s.b[a.i]=w;s.last=a.i;const sub=s.b.slice(big*9,big*9+9);
    if(L3.some(l=>l.every(j=>sub[j]===w)))s.B[big]=w;else if(sub.every(Boolean))s.B[big]='draw';if(L3.some(l=>l.every(j=>s.B[j]===w)))arWin(s,w);else if(s.B.every(Boolean)){const c=q=>s.B.filter(v=>v===q).length;arCmp(s,c(s.pl[0]),c(s.pl[1]))}
    s.nx=s.B[sm]?-1:sm;s.turn=arOth(s,w);return s},
  view(el,s,me,p){const my=arMy(s,me);arGrid(el,9,9,0,()=>{let h='';for(let r=0;r<9;r++)for(let c=0;c<9;c++){const big=((r/3)|0)*3+((c/3)|0),i=big*9+(r%3)*3+c%3,v=s.b[i],ok=my&&!s.B[big]&&(s.nx<0||s.nx===big);
      h+=`<button class="ut ${c%3===2&&c<8?'rb':''} ${r%3===2&&r<8?'bb':''} ${ok?'ok':''} ${s.B[big]?'won w'+s.pl.indexOf(s.B[big]):''} ${s.last===i?'last':''}" data-i="${i}">${v?pc9(p,s,v):''}</button>`}return h},'utg');
    if(my)el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>arAct({i:+x.dataset.i}))}});
/* 9. Pentago */
function pnRot(b,q,d){const ox=(q%2)*3,oy=((q/2)|0)*3,o=b.slice();for(let r=0;r<3;r++)for(let c=0;c<3;c++){const src=d>0?(2-c)*6+r:c*6+(2-r);o[(oy+r)*6+ox+c]=b[(oy+((src/6)|0))*6+ox+src%6]}return o}
function pnWin(b,w){for(let i=0;i<36;i++)if(b[i]===w&&arLine(b,6,6,i,5))return true;return false}
arReg({k:'pent',n:'Pentago (xoay góc)',e:'🔄',cat:'board',desc:'Bàn 6×6 chia 4 góc 3×3. Mỗi lượt: đặt 1 quân, RỒI xoay 1 góc bất kỳ 90° (thuận hoặc ngược chiều kim đồng hồ). Ai có 5 quân thẳng hàng trước thì thắng.',
  dims:[{k:'th',l:'Quân',o:PC9.map(t=>[t[0],t[1]])}],init:(p,r,a,b)=>({b:Array(36).fill(''),ph:'put',pl:[a,b],turn:a,win:'',last:-1}),
  act(s,a,w){if(!arMy(s,w))return null;s=arCl(s);if(s.ph==='put'){if(a.i==null||s.b[a.i])return null;s.b[a.i]=w;s.last=a.i;if(pnWin(s.b,w)){arWin(s,w);return s}s.ph='rot';return s}
    if(a.q==null)return null;s.b=pnRot(s.b,a.q,a.d);s.last=-1;const A=pnWin(s.b,s.pl[0]),B=pnWin(s.b,s.pl[1]);if(A&&B)arWin(s,'draw');else if(A||B)arWin(s,A?s.pl[0]:s.pl[1]);else if(s.b.every(Boolean))arWin(s,'draw');else{s.ph='put';s.turn=arOth(s,w)}return s},
  msg(s,me){return arMy(s,me)?(s.ph==='put'?'👉 Đặt 1 quân':'🔄 Giờ xoay 1 góc'):`lượt ${arNm(s.turn)}`},
  view(el,s,me,p){const my=arMy(s,me);arGrid(el,6,6,0,()=>s.b.map((v,i)=>{const x=i%6,y=(i/6)|0;return `<button class="pn q${((y/3)|0)*2+((x/3)|0)} ${x===2?'rb':''} ${y===2?'bb':''} ${s.last===i?'last':''}" data-i="${i}">${v?pc9(p,s,v):''}</button>`}).join(''),'png');
    if(my&&s.ph==='rot'){const d=document.createElement('div');d.className='pnr';d.innerHTML=['↖️ Góc trên trái','↗️ Góc trên phải','↙️ Góc dưới trái','↘️ Góc dưới phải'].map((n,q)=>`<div><span>${n}</span><button class="btn ghost sm" data-q="${q}" data-d="-1">↺</button><button class="btn ghost sm" data-q="${q}" data-d="1">↻</button></div>`).join('');el.appendChild(d);d.querySelectorAll('[data-q]').forEach(x=>x.onclick=()=>arAct({q:+x.dataset.q,d:+x.dataset.d}))}
    if(my&&s.ph==='put')el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>arAct({i:+x.dataset.i}))}});
/* 10. Quarto */
const qpH=id=>`<span class="qp ${id&1?'tall':''} ${id&2?'dark':''} ${id&4?'rnd':''} ${id&8?'hol':''}"></span>`;
const QL=[[0,1,2,3],[4,5,6,7],[8,9,10,11],[12,13,14,15],[0,4,8,12],[1,5,9,13],[2,6,10,14],[3,7,11,15],[0,5,10,15],[3,6,9,12]];
arReg({k:'quarto',n:'Quarto',e:'♟️',cat:'board',desc:'16 quân, mỗi quân có 4 đặc điểm: cao/thấp, đậm/nhạt, tròn/vuông, rỗng/đặc. Điều đặc biệt: BẠN chọn quân cho NGƯỜI KIA đặt. Ai đặt quân tạo thành hàng 4 quân có chung ít nhất 1 đặc điểm thì thắng.',
  dims:[],init:(p,r,a,b)=>({b:Array(16).fill(-1),av:[...Array(16).keys()],hand:-1,ph:'give',pl:[a,b],turn:a,win:'',line:[]}),
  act(s,a,w){if(!arMy(s,w))return null;s=arCl(s);if(s.ph==='give'){if(!s.av.includes(a.g))return null;s.hand=a.g;s.av=s.av.filter(x=>x!==a.g);s.ph='put';s.turn=arOth(s,w);return s}
    if(a.i==null||s.b[a.i]>=0)return null;s.b[a.i]=s.hand;s.hand=-1;const L=QL.find(l=>l.every(j=>s.b[j]>=0)&&(l.reduce((m,j)=>m&s.b[j],15)||l.reduce((m,j)=>m&~s.b[j],15)&15));if(L){s.line=L;arWin(s,w);return s}
    if(!s.av.length){arWin(s,'draw');return s}s.ph='give';return s},
  msg(s,me){return arMy(s,me)?(s.ph==='give'?'👉 Chọn 1 quân bên dưới ĐƯA cho người ấy':'👉 Đặt quân được đưa vào bàn'):s.ph==='give'?`⏳ ${arNm(s.turn)} đang chọn quân cho bạn`:`⏳ ${arNm(s.turn)} đang đặt quân`},
  view(el,s,me){const my=arMy(s,me);el.innerHTML=`<div class="ar-g qg" style="grid-template-columns:repeat(4,64px);grid-auto-rows:64px">${s.b.map((v,i)=>`<button class="${s.line.includes(i)?'hl':''}" data-i="${i}">${v>=0?qpH(v):''}</button>`).join('')}</div>
    ${s.hand>=0?`<div class="row" style="gap:8px;justify-content:center"><span class="sm">Quân phải đặt:</span>${qpH(s.hand)}</div>`:''}<div class="qav">${s.av.map(id=>`<button data-g="${id}">${qpH(id)}</button>`).join('')}</div>`;
    if(!my)return;if(s.ph==='give')el.querySelectorAll('[data-g]').forEach(x=>x.onclick=()=>arAct({g:+x.dataset.g}));else el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>arAct({i:+x.dataset.i}))}});
/* 11. Cô lập */
function isoMv(s,w){const n=s.n,p=s.pos[w],x=p%n,y=(p/n)|0,D=AR.p&&AR.p.mv==='kn'?[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]]:[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],o=s.pos[arOth(s,w)];
  return D.map(([dx,dy])=>[x+dx,y+dy]).filter(([a,b])=>a>=0&&b>=0&&a<n&&b<n).map(([a,b])=>b*n+a).filter(i=>!s.x[i]&&i!==o)}
arReg({k:'isol',n:'Cô lập',e:'🧍',cat:'board',desc:'Mỗi lượt gồm 2 bước: (1) di chuyển quân của bạn 1 bước (kiểu Vua: 8 hướng, hoặc kiểu Mã), (2) phá huỷ 1 ô trống bất kỳ. Đến lượt mà không còn đường đi là thua — hãy dồn người ấy vào thế bị cô lập!',
  dims:[{k:'n',l:'Bàn',o:[[6,'6×6'],[7,'7×7'],[8,'8×8']]},{k:'mv',l:'Cách đi',o:[['k','Như Vua (8 hướng)'],['kn','Như Mã (chữ L)']]}],
  init:(p,r,a,b)=>({n:p.n,pos:{[a]:(p.n-1)*p.n+((p.n/2)|0),[b]:((p.n-1)/2)|0},x:Array(p.n*p.n).fill(0),ph:'mv',pl:[a,b],turn:a,win:''}),
  act(s,a,w){if(!arMy(s,w))return null;s=arCl(s);if(s.ph==='mv'){if(!isoMv(s,w).includes(a.i))return null;s.pos[w]=a.i;s.ph='x';return s}
    if(s.x[a.i]||Object.values(s.pos).includes(a.i))return null;s.x[a.i]=1;s.ph='mv';const o=arOth(s,w);if(!isoMv(s,o).length)arWin(s,w);else{s.turn=o;if(!isoMv(s,o).length)arWin(s,w)}return s},
  msg(s,me){return arMy(s,me)?(s.ph==='mv'?'👉 Bước 1: di chuyển tới ô sáng':'💣 Bước 2: chọn 1 ô để phá'):`lượt ${arNm(s.turn)}`},
  view(el,s,me){const my=arMy(s,me),M=my&&s.ph==='mv'?isoMv(s,me):[],n=s.n,P=w=>s.pos[w];
    arGrid(el,n,n,0,()=>s.x.map((v,i)=>`<button class="io ${v?'x':''} ${M.includes(i)?'tg':''}" data-i="${i}">${v?'':i===P(s.pl[0])?'🧑':i===P(s.pl[1])?'👩':''}</button>`).join(''),'iog');
    if(my)el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>arAct({i:+x.dataset.i}))}});
/* 12. Đột phá */
function brkMv(s,w,f){const n=s.n,x=f%n,y=(f/n)|0,dy=w===s.pl[0]?-1:1,R=[];for(const dx of [-1,0,1]){const a=x+dx,b=y+dy;if(a<0||b<0||a>=n||b>=n)continue;const j=b*n+a;if(!s.b[j]||(dx&&s.b[j]!==w))R.push(j)}return R}
arReg({k:'brk',n:'Đột phá',e:'🏃',cat:'board',desc:'Quân chỉ đi tiến 1 ô: thẳng (vào ô trống) hoặc chéo (vào ô trống hoặc ăn quân địch). Quân nào chạy tới hàng cuối của đối phương trước — hoặc ăn hết quân địch — thì thắng.',
  dims:[{k:'n',l:'Bàn',o:[[6,'6×6'],[7,'7×7'],[8,'8×8']]}],init:(p,r,a,b)=>{const n=p.n,B=Array(n*n).fill('');for(let i=0;i<n*2;i++){B[i]=b;B[n*n-1-i]=a}return {n,b:B,pl:[a,b],turn:a,win:'',last:-1}},
  act(s,a,w){if(!arMy(s,w)||s.b[a.f]!==w||!brkMv(s,w,a.f).includes(a.t))return null;s=arCl(s);s.b[a.t]=w;s.b[a.f]='';s.last=a.t;const y=(a.t/s.n)|0,o=arOth(s,w);if(y===(w===s.pl[0]?0:s.n-1)||!s.b.includes(o))arWin(s,w);else s.turn=o;return s},
  view(el,s,me){const n=s.n,rot=me===s.pl[1],my=arMy(s,me),T=AR.sel!=null&&my?brkMv(s,me,AR.sel):[];arGrid(el,n,n,0,()=>[...Array(n*n)].map((_,d)=>{const i=rot?n*n-1-d:d,v=s.b[i];return `<button class="dm ${((i%n)+((i/n)|0))%2?'dk':'lt'} ${AR.sel===i?'sel':''} ${T.includes(i)?'tg':''} ${s.last===i?'last':''}" data-i="${i}">${v?`<span class="pc${s.pl.indexOf(v)}"></span>`:''}</button>`}).join(''),'dmg');
    if(my)arPick(el,i=>s.b[i]===me,f=>brkMv(s,me,f))}});
/* 13. Cáo & chó săn */
function foxMv(s,w,f){const x=f%8,y=f>>3,fox=w===s.pl[0],D=fox?[[1,1],[1,-1],[-1,1],[-1,-1]]:[[1,1],[-1,1]];return D.map(([dx,dy])=>[x+dx,y+dy]).filter(([a,b])=>a>=0&&b>=0&&a<8&&b<8).map(([a,b])=>b*8+a).filter(j=>!s.b[j])}
arReg({k:'fox',n:'Cáo & chó săn',e:'🦊',cat:'board',desc:'Hai phe không cân sức: 1 con 🦊 cáo (người đi trước) và 4 con 🐕 chó săn. Tất cả đi chéo 1 ô trên ô tối; cáo đi được cả 4 hướng, chó chỉ được tiến. Cáo thắng khi chạy tới hàng xuất phát của chó; chó thắng khi vây cáo hết đường. Mỗi ván đổi phe.',
  dims:[],init:(p,r,a,b)=>{const B=Array(64).fill('');B[7*8+4]=a;[1,3,5,7].forEach(x=>B[x]=b);return {b:B,pl:[a,b],turn:a,win:'',last:-1}},
  act(s,a,w){if(!arMy(s,w)||s.b[a.f]!==w||!foxMv(s,w,a.f).includes(a.t))return null;s=arCl(s);s.b[a.t]=w;s.b[a.f]='';s.last=a.t;const F=s.pl[0],H=s.pl[1],fi=s.b.indexOf(F);
    if(fi>>3===0)arWin(s,F);else if(!foxMv(s,F,fi).length)arWin(s,H);else if(!s.b.some((v,i)=>v===H&&foxMv(s,H,i).length))arWin(s,F);else s.turn=arOth(s,w);return s},
  msg(s,me){return `${arNm(s.pl[0])} là 🦊 · ${arNm(s.pl[1])} là 🐕 — ${arMy(s,me)?'👉 lượt bạn':'lượt '+arNm(s.turn)}`},
  view(el,s,me){const rot=me===s.pl[1],my=arMy(s,me),T=AR.sel!=null&&my?foxMv(s,me,AR.sel):[];arGrid(el,8,8,0,()=>[...Array(64)].map((_,d)=>{const i=rot?63-d:d,v=s.b[i],x=i%8,y=i>>3;return `<button class="dm ${(x+y)%2?'dk':'lt'} ${AR.sel===i?'sel':''} ${T.includes(i)?'tg':''}" data-i="${i}">${v?(v===s.pl[0]?'🦊':'🐕'):''}</button>`}).join(''),'dmg');
    if(my)arPick(el,i=>s.b[i]===me,f=>foxMv(s,me,f))}});
/* 14. Bẻ socola */
arReg({k:'chomp',n:'Bẻ socola',e:'🍫',cat:'mind',desc:'Lần lượt chọn 1 miếng socola: bạn “ăn” miếng đó cùng tất cả các miếng ở BÊN PHẢI và PHÍA TRÊN nó. Miếng góc dưới trái bị ớt cay 🌶️ — ai phải ăn miếng đó thì thua!',
  dims:[{k:'sz',l:'Thanh socola',o:[['4x3','4×3'],['5x4','5×4'],['6x5','6×5'],['7x6','7×6'],['8x6','8×6']]}],init:(p,r,a,b)=>{const [w,h]=p.sz.split('x').map(Number);return {w,h,e:Array(w*h).fill(0),pl:[a,b],turn:a,win:''}},
  act(s,a,w){if(!arMy(s,w)||s.e[a.i])return null;s=arCl(s);const x0=a.i%s.w,y0=(a.i/s.w)|0;for(let i=0;i<s.e.length;i++){const x=i%s.w,y=(i/s.w)|0;if(x>=x0&&y<=y0)s.e[i]=1}if(a.i===(s.h-1)*s.w)arWin(s,arOth(s,w));else s.turn=arOth(s,w);return s},
  view(el,s,me){const my=arMy(s,me);arGrid(el,s.w,s.h,0,()=>s.e.map((v,i)=>`<button class="ch ${v?'x':''}" data-i="${i}">${v?'':i===(s.h-1)*s.w?'🌶️':'🍫'}</button>`).join(''),'chg');
    if(my)el.querySelectorAll('[data-i]').forEach(x=>{x.onclick=()=>arAct({i:+x.dataset.i});x.onmouseenter=()=>{const i=+x.dataset.i,x0=i%s.w,y0=(i/s.w)|0;el.querySelectorAll('[data-i]').forEach(y=>{const j=+y.dataset.i;y.classList.toggle('pv',j%s.w>=x0&&((j/s.w)|0)<=y0)})}})}});
/* 15. Đặt domino */
function doCan(s,w){const n=s.n,v=w===s.pl[0];for(let i=0;i<n*n;i++){if(s.b[i])continue;if(v&&((i/n)|0)<n-1&&!s.b[i+n])return true;if(!v&&i%n<n-1&&!s.b[i+1])return true}return false}
arReg({k:'domi',n:'Đặt domino',e:'🁢',cat:'board',desc:'Lần lượt đặt 1 thanh domino phủ 2 ô trống. Người đi trước chỉ được đặt DỌC, người kia chỉ được đặt NGANG. Đến lượt mà không còn chỗ đặt là thua.',
  dims:[{k:'n',l:'Bàn',o:[[5,'5×5'],[6,'6×6'],[8,'8×8']]}],init:(p,r,a,b)=>({n:p.n,b:Array(p.n*p.n).fill(''),pl:[a,b],turn:a,win:'',k:0}),
  act(s,a,w){if(!arMy(s,w)||s.b[a.i])return null;const n=s.n,v=w===s.pl[0],j=v?a.i+n:a.i+1;if(v?((a.i/n)|0)>=n-1:a.i%n>=n-1)return null;if(s.b[j])return null;s=arCl(s);s.k++;s.b[a.i]=s.b[j]=w+':'+s.k;const o=arOth(s,w);if(!doCan(s,o))arWin(s,w);else s.turn=o;return s},
  msg(s,me){return `${arNm(s.pl[0])} đặt ↕ dọc · ${arNm(s.pl[1])} đặt ↔ ngang — ${arMy(s,me)?'👉 chạm ô '+(me===s.pl[0]?'trên của thanh dọc':'trái của thanh ngang'):'lượt '+arNm(s.turn)}`},
  view(el,s,me){const my=arMy(s,me);arGrid(el,s.n,s.n,0,()=>s.b.map((v,i)=>`<button class="do ${v?'p'+s.pl.indexOf(v.split(':')[0]):''}" data-i="${i}"></button>`).join(''),'dog');
    if(my)el.querySelectorAll('[data-i]').forEach(x=>{x.onclick=()=>arAct({i:+x.dataset.i});x.onmouseenter=()=>{el.querySelectorAll('.pv').forEach(y=>y.classList.remove('pv'));const i=+x.dataset.i,j=me===s.pl[0]?i+s.n:i+1;[i,j].forEach(k=>{const b=el.querySelector(`[data-i="${k}"]`);b&&b.classList.add('pv')})}})}});
/* 16. Dò mìn đối kháng */
function mnOpen(s,i){const n=s.n,st=[i];let c=0;while(st.length){const k=st.pop();if(s.rv[k]>=0)continue;s.rv[k]=s.nb[k];c++;if(s.nb[k]===0){const x=k%n,y=(k/n)|0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const a=x+dx,b=y+dy;if(a>=0&&b>=0&&a<n&&b<n&&s.rv[b*n+a]<0)st.push(b*n+a)}}}return c}
arReg({k:'mine',n:'Dò mìn đối kháng',e:'💣',cat:'mind',desc:'Hai người chung một bãi mìn, lần lượt mở 1 ô. Số trên ô = số mìn ở 8 ô xung quanh. Ai mở trúng mìn thì THUA ngay. Nếu mở hết ô an toàn, ai mở được nhiều ô hơn thì thắng.',
  dims:[{k:'lv',l:'Bãi mìn',o:[[1,'8×8 · 10 mìn'],[2,'10×10 · 18 mìn'],[3,'12×12 · 30 mìn']]}],
  init:(p,r,a,b)=>{const n=[0,8,10,12][p.lv],m=[0,10,18,30][p.lv],mn=Array(n*n).fill(0);let k=0;while(k<m){const i=Math.floor(r()*n*n);if(!mn[i]){mn[i]=1;k++}}const nb=mn.map((v,i)=>{const x=i%n,y=(i/n)|0;let c=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const a=x+dx,q=y+dy;if(a>=0&&q>=0&&a<n&&q<n&&mn[q*n+a])c++}return v?9:c});
    const s={n,mn,nb,rv:Array(n*n).fill(-1),pts:{},pl:[a,b],turn:a,win:''};const z=nb.map((v,i)=>v===0?i:-1).filter(i=>i>=0);if(z.length)mnOpen(s,z[Math.floor(r()*z.length)]);return s},
  mask:s=>({...s,mn:[],nb:[]}),
  act(s,a,w){if(!arMy(s,w)||s.rv[a.i]>=0)return null;s=arCl(s);if(s.mn[a.i]){s.rv[a.i]=9;s.boom=a.i;s.mn.forEach((v,i)=>{if(v)s.rv[i]=9});arWin(s,arOth(s,w));return s}s.pts[w]=(s.pts[w]||0)+mnOpen(s,a.i);
    if(s.rv.filter(v=>v<0).length===s.mn.filter(Boolean).length)arCmp(s,s.pts[s.pl[0]]||0,s.pts[s.pl[1]]||0);else s.turn=arOth(s,w);return s},
  msg(s,me){return `Đã mở: ${arNm(s.pl[0])} ${s.pts[s.pl[0]]||0} · ${arNm(s.pl[1])} ${s.pts[s.pl[1]]||0} — ${arMy(s,me)?'👉 chọn 1 ô an toàn':'lượt '+arNm(s.turn)}`},
  view(el,s,me){const my=arMy(s,me),C=['','#1d4ed8','#2b9348','#e63946','#3a0ca3','#9d0208','#0f766e','#000','#555'];arGrid(el,s.n,s.n,0,()=>s.rv.map((v,i)=>`<button class="mn ${v>=0?'op':''} ${s.boom===i?'boom':''}" data-i="${i}" style="${v>0&&v<9?'color:'+C[v]:''}">${v===9?'💣':v>0?v:''}</button>`).join(''),'mng');
    if(my)el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>arAct({i:+x.dataset.i}))}});
/* 17. Rắn & thang */
const SNL={1:38,4:14,9:31,21:42,28:84,36:44,51:67,71:91,80:100,16:6,47:26,49:11,56:53,62:19,64:60,87:24,93:73,95:75,98:78};
arReg({k:'snl',n:'Rắn & thang',e:'🐍',cat:'card',desc:'Gieo xúc xắc rồi đi. Dừng ở chân 🪜 thang thì leo lên, dừng ở đầu 🐍 rắn thì tụt xuống. Gieo được 6 thì gieo thêm lượt. Phải đến ĐÚNG ô 100 (dư thì lùi lại).',
  dims:[],init:(p,r,a,b)=>({pos:{[a]:0,[b]:0},pl:[a,b],turn:a,win:'',dice:0,last:''}),
  act(s,a,w){if(!arMy(s,w))return null;s=arCl(s);const d=1+Math.floor(Math.random()*6);let p=s.pos[w]+d;if(p>100)p=200-p;let t=`🎲 ${arNm(w)} gieo ${d}`;if(SNL[p]){t+=SNL[p]>p?` · 🪜 leo lên ${SNL[p]}`:` · 🐍 tụt xuống ${SNL[p]}`;p=SNL[p]}s.pos[w]=p;s.dice=d;s.last=t;s.k=(s.k||0)+1;
    if(p===100)arWin(s,w);else if(d!==6)s.turn=arOth(s,w);else s.last+=' · được gieo thêm!';return s},
  msg(s,me){return s.last||(arMy(s,me)?'👉 Bấm gieo xúc xắc':'lượt '+arNm(s.turn))},
  view(el,s,me){const my=arMy(s,me),c=Math.floor(Math.min(el.clientWidth||340,420,innerHeight-280)/10);let h='';for(let r=9;r>=0;r--)for(let k=0;k<10;k++){const n=r*10+(r%2?9-k:k)+1,T=s.pl.filter(w=>s.pos[w]===n).map(w=>w===s.pl[0]?'🔴':'🔵').join('');
      h+=`<div class="sl ${SNL[n]?(SNL[n]>n?'ld':'sn'):''}"><small>${n}</small>${SNL[n]?`<i>${SNL[n]>n?'🪜':'🐍'}${SNL[n]}</i>`:''}<b>${T}</b></div>`}
    el.innerHTML=`<div class="slg" style="grid-template-columns:repeat(10,${c}px);grid-auto-rows:${c}px;font-size:${c*.3}px">${h}</div><div class="row" style="gap:10px;justify-content:center;align-items:center"><span class="dice">${s.dice?'⚀⚁⚂⚃⚄⚅'[s.dice-1]:'🎲'}</span>${my?'<button class="btn" id="slR">🎲 Gieo</button>':''}<span class="sm">🔴 ${s.pos[s.pl[0]]} · 🔵 ${s.pos[s.pl[1]]}</span></div>`;
    const b=el.querySelector('#slR');if(b)b.onclick=()=>{b.disabled=true;arAct({r:1})}}});
