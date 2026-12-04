/* ================= 4.24 (A): 11 trò cờ & bàn MỚI — mỗi trò một luật riêng =================
   Cờ tướng · Cờ vua mini 5×5 · Cờ 3 quân · Mancala · Ghép chữ SOS · Cờ nhảy · Cờ cá ngựa · Cờ nhân bản · Nữ hoàng bắn tên · Cờ đẩy quân · Mèo đuổi chuột */
/* nước đi hợp lệ = nước giả hợp lệ không để tướng/vua mình bị chiếu */
function cmLegal(b,i,ps,att){if(!b[i])return [];const sd=+b[i][0];return ps(b,i).filter(j=>{const n=b.slice();n[j]=n[i];n[i]='';return !att(n,sd)})}
function cmAny(b,sd,ps,att){for(let i=0;i<b.length;i++)if(b[i]&&+b[i][0]===sd&&cmLegal(b,i,ps,att).length)return true;return false}
const O4=[[1,0],[-1,0],[0,1],[0,-1]],D4=[[1,1],[1,-1],[-1,1],[-1,-1]],K8=[...O4,...D4];

/* 1. Cờ tướng */
const XQG={K:['帥','將'],A:['仕','士'],E:['相','象'],H:['傌','馬'],R:['俥','車'],C:['炮','砲'],P:['兵','卒']};
function xqInit(){const b=Array(90).fill(''),bk='REHAKAEHR';for(let x=0;x<9;x++){b[x]='1'+bk[x];b[81+x]='0'+bk[x]}b[19]=b[25]='1C';b[64]=b[70]='0C';for(let x=0;x<9;x+=2){b[27+x]='1P';b[54+x]='0P'}return b}
function xqPs(b,i){const p=b[i];if(!p)return [];const sd=+p[0],t=p[1],x=i%9,y=(i/9)|0,R=[],at=(x,y)=>x>=0&&x<9&&y>=0&&y<10,own=j=>b[j]&&+b[j][0]===sd,add=(nx,ny)=>{if(at(nx,ny)&&!own(ny*9+nx))R.push(ny*9+nx)},pal=(nx,ny)=>nx>=3&&nx<=5&&(sd===0?ny>=7&&ny<=9:ny>=0&&ny<=2);
  if(t==='K'){for(const [dx,dy] of O4)if(pal(x+dx,y+dy))add(x+dx,y+dy)}
  else if(t==='A'){for(const [dx,dy] of D4)if(pal(x+dx,y+dy))add(x+dx,y+dy)}
  else if(t==='E'){for(const [dx,dy] of D4){const nx=x+2*dx,ny=y+2*dy;if(!at(nx,ny)||(sd===0?ny<5:ny>4)||b[(y+dy)*9+x+dx])continue;add(nx,ny)}}
  else if(t==='H'){for(const [dx,dy] of O4){if(!at(x+dx,y+dy)||b[(y+dy)*9+x+dx])continue;for(const s of [1,-1])add(x+2*dx+(dy?s:0),y+2*dy+(dx?s:0))}}
  else if(t==='R'||t==='C'){for(const [dx,dy] of O4){let nx=x+dx,ny=y+dy,jp=false;while(at(nx,ny)){const j=ny*9+nx;if(!jp){if(!b[j])R.push(j);else{if(t==='R'){if(!own(j))R.push(j);break}jp=true}}else if(b[j]){if(!own(j))R.push(j);break}nx+=dx;ny+=dy}}}
  else{const f=sd===0?-1:1;add(x,y+f);if(sd===0?y<=4:y>=5){add(x+1,y);add(x-1,y)}}return R}
function xqAtt(b,sd){const k=b.indexOf(sd+'K'),k2=b.indexOf((1-sd)+'K');if(k<0)return true;if(k2>=0&&k%9===k2%9){let clr=true;for(let j=Math.min(k,k2)+9;j<Math.max(k,k2);j+=9)if(b[j]){clr=false;break}if(clr)return true}
  for(let j=0;j<90;j++)if(b[j]&&+b[j][0]!==sd&&xqPs(b,j).includes(k))return true;return false}
arReg({k:'xq',n:'Cờ tướng',e:'🀄',cat:'board',desc:'Cờ tướng đầy đủ luật: Tướng/Sĩ trong cung, Tượng không qua sông, Mã bị cản chân, Pháo ăn phải có ngòi, Tốt qua sông được đi ngang. Hai tướng không được đối mặt. Chiếu hết hoặc làm đối phương hết nước đi là thắng. Bên Đỏ đi trước, mỗi ván đổi bên.',
  dims:[],init:(p,r,a,b)=>({b:xqInit(),pl:[a,b],turn:a,win:'',last:[],n:0,chk:0}),
  act(s,a,w){if(!arMy(s,w))return null;const sd=s.pl.indexOf(w);if(!s.b[a.f]||+s.b[a.f][0]!==sd||!cmLegal(s.b,a.f,xqPs,xqAtt).includes(a.t))return null;s=arCl(s);s.b[a.t]=s.b[a.f];s.b[a.f]='';s.last=[a.f,a.t];s.n++;
    s.chk=xqAtt(s.b,1-sd)?1:0;if(!cmAny(s.b,1-sd,xqPs,xqAtt))arWin(s,w);else if(s.n>=300)arWin(s,'draw');else s.turn=arOth(s,w);return s},
  msg(s,me){const sd=s.pl.indexOf(me);return `${s.chk?'⚠️ CHIẾU TƯỚNG! ':''}${arMy(s,me)?`👉 Lượt bạn (quân ${sd?'Đen':'Đỏ'})`:'⏳ Lượt '+arNm(s.turn)}`},
  view(el,s,me){const rot=me===s.pl[1],my=arMy(s,me),sd=s.pl.indexOf(me),T=AR.sel!=null&&my?cmLegal(s.b,AR.sel,xqPs,xqAtt):[];
    arGrid(el,9,10,0,()=>[...Array(90)].map((_,d)=>{const i=rot?89-d:d,v=s.b[i],y=(i/9)|0,x=i%9;return `<button class="xq ${y===4||y===5?'rv':''} ${x>=3&&x<=5&&(y<=2||y>=7)?'pl':''} ${AR.sel===i?'sel':''} ${T.includes(i)?'tg':''} ${s.last.includes(i)?'last':''}" data-i="${i}">${v?`<span class="xp s${v[0]}">${XQG[v[1]][+v[0]]}</span>`:''}</button>`}).join(''),'xqg');
    if(my)arPick(el,i=>s.b[i]&&+s.b[i][0]===sd,f=>cmLegal(s.b,f,xqPs,xqAtt))}});

/* 2. Cờ vua mini 5×5 */
const MCG={K:'♚',Q:'♛',R:'♜',B:'♝',N:'♞',P:'♟'};
function mcPs(b,i){const p=b[i];if(!p)return [];const sd=+p[0],t=p[1],x=i%5,y=(i/5)|0,R=[],at=(x,y)=>x>=0&&x<5&&y>=0&&y<5,own=j=>b[j]&&+b[j][0]===sd,en=j=>b[j]&&+b[j][0]!==sd;
  const sl=D=>{for(const [dx,dy] of D){let nx=x+dx,ny=y+dy;while(at(nx,ny)){const j=ny*5+nx;if(own(j))break;R.push(j);if(b[j])break;nx+=dx;ny+=dy}}},st=D=>{for(const [dx,dy] of D){const nx=x+dx,ny=y+dy;if(at(nx,ny)&&!own(ny*5+nx))R.push(ny*5+nx)}};
  if(t==='K')st(K8);else if(t==='Q')sl(K8);else if(t==='R')sl(O4);else if(t==='B')sl(D4);else if(t==='N')st([[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]]);
  else{const f=sd?1:-1;if(at(x,y+f)&&!b[(y+f)*5+x])R.push((y+f)*5+x);for(const dx of [1,-1])if(at(x+dx,y+f)&&en((y+f)*5+x+dx))R.push((y+f)*5+x+dx)}return R}
function mcAtt(b,sd){const k=b.indexOf(sd+'K');if(k<0)return true;for(let j=0;j<25;j++)if(b[j]&&+b[j][0]!==sd&&mcPs(b,j).includes(k))return true;return false}
arReg({k:'mchess',n:'Cờ vua mini 5×5',e:'♟️',cat:'board',desc:'Cờ vua thu nhỏ trên bàn 5×5 (kiểu Gardner): đủ Vua, Hậu, Xe, Tượng, Mã, Tốt — đi như cờ vua, Tốt đi 1 ô và phong Hậu ở hàng cuối. Chiếu hết là thắng, hết nước mà không bị chiếu là hoà. Bên Trắng đi trước.',
  dims:[],init:(p,r,a,b)=>{const B=Array(25).fill(''),bk='RNBQK';for(let x=0;x<5;x++){B[x]='1'+bk[x];B[5+x]='1P';B[15+x]='0P';B[20+x]='0'+bk[x]}return {b:B,pl:[a,b],turn:a,win:'',last:[],n:0,chk:0}},
  act(s,a,w){if(!arMy(s,w))return null;const sd=s.pl.indexOf(w);if(!s.b[a.f]||+s.b[a.f][0]!==sd||!cmLegal(s.b,a.f,mcPs,mcAtt).includes(a.t))return null;s=arCl(s);s.b[a.t]=s.b[a.f];s.b[a.f]='';const y=(a.t/5)|0;if(s.b[a.t][1]==='P'&&(y===0||y===4))s.b[a.t]=sd+'Q';s.last=[a.f,a.t];s.n++;
    s.chk=mcAtt(s.b,1-sd)?1:0;if(!cmAny(s.b,1-sd,mcPs,mcAtt))arWin(s,s.chk?w:'draw');else if(s.n>=200)arWin(s,'draw');else s.turn=arOth(s,w);return s},
  msg(s,me){const sd=s.pl.indexOf(me);return `${s.chk?'⚠️ Chiếu! ':''}${arMy(s,me)?`👉 Lượt bạn (quân ${sd?'Đen':'Trắng'})`:'⏳ Lượt '+arNm(s.turn)}`},
  view(el,s,me){const rot=me===s.pl[1],my=arMy(s,me),sd=s.pl.indexOf(me),T=AR.sel!=null&&my?cmLegal(s.b,AR.sel,mcPs,mcAtt):[];
    arGrid(el,5,5,0,()=>[...Array(25)].map((_,d)=>{const i=rot?24-d:d,v=s.b[i];return `<button class="dm ${((i%5)+((i/5)|0))%2?'dk':'lt'} ${AR.sel===i?'sel':''} ${T.includes(i)?'tg':''} ${s.last.includes(i)?'last':''}" data-i="${i}">${v?`<span class="mcp s${v[0]}">${MCG[v[1]]}︎</span>`:''}</button>`}).join(''),'dmg');
    if(my)arPick(el,i=>s.b[i]&&+s.b[i][0]===sd,f=>cmLegal(s.b,f,mcPs,mcAtt))}});

/* 3. Cờ 3 quân */
const TP_P=[...Array(9)].map((_,i)=>[i%3,(i/3)|0]),TP_L=[[0,1],[1,2],[3,4],[4,5],[6,7],[7,8],[0,3],[3,6],[1,4],[4,7],[2,5],[5,8],[0,4],[4,8],[2,4],[4,6]];
const TP_A=TP_P.map((_,i)=>TP_L.filter(l=>l.includes(i)).map(l=>l[0]===i?l[1]:l[0])),TP_W=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const tpMv=(s,f)=>TP_A[f].filter(j=>!s.b[j]);
arReg({k:'tapa',n:'Cờ 3 quân',e:'🔺',cat:'board',desc:'Mỗi người chỉ có 3 quân. Lần lượt đặt hết 3 quân lên 9 giao điểm, sau đó mỗi lượt đẩy 1 quân theo đường kẻ sang điểm trống kề bên. Ai xếp được 3 quân thẳng hàng (ngang, dọc, chéo) trước thì thắng; bị chặn hết đường đi là thua.',
  dims:[],init:(p,r,a,b)=>({b:Array(9).fill(''),put:{},pl:[a,b],turn:a,win:'',n:0,last:-1}),
  act(s,a,w){if(!arMy(s,w))return null;const placing=(s.put[w]||0)<3;
    if(placing){if(a.t==null||s.b[a.t])return null;s=arCl(s);s.b[a.t]=w;s.put[w]=(s.put[w]||0)+1}else{if(s.b[a.f]!==w||!tpMv(s,a.f).includes(a.t))return null;s=arCl(s);s.b[a.t]=w;s.b[a.f]=''}
    s.last=a.t;s.n++;if(TP_W.some(L=>L.every(i=>s.b[i]===w))){arWin(s,w);return s}const o=arOth(s,w);
    if((s.put[o]||0)>=3&&!s.b.some((v,i)=>v===o&&tpMv(s,i).length)){arWin(s,w);return s}if(s.n>=80)arWin(s,'draw');else s.turn=o;return s},
  msg(s,me){const pl=(s.put[me]||0)<3;return arMy(s,me)?(pl?`👉 Đặt quân (${3-(s.put[me]||0)} quân còn lại)`:'👉 Chạm quân rồi chạm điểm kề bên'):'⏳ Lượt '+arNm(s.turn)},
  view(el,s,me){const my=arMy(s,me),pl=(s.put[me]||0)<3,T=AR.sel!=null&&my&&!pl?tpMv(s,AR.sel):[];
    arPB(el,3,TP_P,TP_L,i=>({c:(AR.sel===i?'sel ':'')+(T.includes(i)||(my&&pl&&!s.b[i])?'tg ':'')+(s.b[i]?'pc':''),t:s.b[i]?pcE(s,s.b[i]):''}),'tpb');
    if(!my)return;if(pl)el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>arAct({t:+x.dataset.i}));else arPick(el,i=>s.b[i]===me,f=>tpMv(s,f))}});

/* 4. Mancala (Kalah) */
const klOwn=(sd,i)=>sd===0?i>=0&&i<=5:i>=7&&i<=12;
arReg({k:'kalah',n:'Mancala',e:'🥥',cat:'board',desc:'Bàn 2 hàng × 6 hố, mỗi người một kho lớn bên phải. Bốc hết hạt ở một hố của mình, rải ngược chiều kim đồng hồ mỗi hố 1 hạt (bỏ qua kho đối phương). Hạt cuối rơi vào kho mình → được đi tiếp; rơi vào hố trống bên mình → ăn luôn hạt ở hố đối diện. Một bên hết hạt thì kết thúc, kho ai nhiều hơn thắng.',
  dims:[{k:'n',l:'Số hạt mỗi hố',o:[[3,'3 hạt'],[4,'4 hạt'],[5,'5 hạt']]}],init:(p,r,a,b)=>{const d=Array(14).fill(p.n);d[6]=d[13]=0;return {d,pl:[a,b],turn:a,win:'',last:''}},
  act(s,a,w){if(!arMy(s,w))return null;const sd=s.pl.indexOf(w),i=a.i;if(!klOwn(sd,i)||!s.d[i])return null;s=arCl(s);let n=s.d[i],p=i;s.d[i]=0;const myS=sd?13:6,opS=sd?6:13;
    while(n>0){p=(p+1)%14;if(p===opS)continue;s.d[p]++;n--}let ex=false;s.last='';
    if(p===myS){ex=true;s.last=`🔁 ${arNm(w)} rơi vào kho — đi tiếp`}else if(klOwn(sd,p)&&s.d[p]===1&&s.d[12-p]>0){const g=s.d[12-p]+1;s.d[myS]+=g;s.d[p]=0;s.d[12-p]=0;s.last=`🍽️ ${arNm(w)} ăn ${g} hạt`}
    if([0,1,2,3,4,5].every(j=>!s.d[j])||[7,8,9,10,11,12].every(j=>!s.d[j])){for(let j=0;j<6;j++){s.d[6]+=s.d[j];s.d[j]=0;s.d[13]+=s.d[j+7];s.d[j+7]=0}arCmp(s,s.d[6],s.d[13]);return s}
    if(!ex)s.turn=arOth(s,w);return s},
  msg(s,me){return `Kho: ${arNm(s.pl[0])} ${s.d[6]} · ${arNm(s.pl[1])} ${s.d[13]} — ${arMy(s,me)?'👉 chọn một hố bên dưới':'lượt '+arNm(s.turn)}${s.last?' · '+s.last:''}`},
  view(el,s,me){const sd=Math.max(0,s.pl.indexOf(me)),my=arMy(s,me),bot=sd?[7,8,9,10,11,12]:[0,1,2,3,4,5],top=sd?[5,4,3,2,1,0]:[12,11,10,9,8,7],myS=sd?13:6,opS=sd?6:13;
    const dots=n=>`<i>${'•'.repeat(Math.min(n,15))}</i><b>${n}</b>`,cell=(i,mine)=>`<button class="oc ${mine&&my&&s.d[i]?'can':''}" data-i="${i}" ${mine?'':'disabled'}>${dots(s.d[i])}</button>`;
    el.innerHTML=`<div class="oaq kal"><div class="oq">${dots(s.d[opS])}</div><div class="or"><div>${top.map(i=>cell(i,false)).join('')}</div><div>${bot.map(i=>cell(i,true)).join('')}</div></div><div class="oq me">${dots(s.d[myS])}</div></div><div class="mu sm">Kho của bạn ở bên phải · rải từ trái sang phải</div>`;
    if(my)el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>arAct({i:+x.dataset.i}))}});

/* 5. Ghép chữ SOS */
arReg({k:'sos',n:'Ghép chữ SOS',e:'🆘',cat:'board',desc:'Lần lượt điền chữ S hoặc O vào ô trống. Mỗi lần tạo được chữ “SOS” (ngang, dọc, chéo) bạn được 1 điểm và đi tiếp lượt nữa. Bàn đầy thì ai nhiều điểm hơn thắng.',
  dims:[{k:'n',l:'Bàn',o:[[5,'5×5'],[6,'6×6'],[7,'7×7']]}],init:(p,r,a,b)=>({n:p.n,b:Array(p.n*p.n).fill(''),ln:[],pts:{},pl:[a,b],turn:a,win:'',last:-1}),
  act(s,a,w){if(!arMy(s,w)||s.b[a.i]!==''||!['S','O'].includes(a.l))return null;s=arCl(s);s.b[a.i]=a.l;s.last=a.i;const n=s.n,x=a.i%n,y=(a.i/n)|0,g=(x,y)=>x>=0&&y>=0&&x<n&&y<n?s.b[y*n+x]:'';let c=0;
    for(const [dx,dy] of [[1,0],[0,1],[1,1],[1,-1]]){if(a.l==='O'){if(g(x-dx,y-dy)==='S'&&g(x+dx,y+dy)==='S'){c++;s.ln.push([(y-dy)*n+x-dx,(y+dy)*n+x+dx,s.pl.indexOf(w)])}}
      else for(const k of [1,-1])if(g(x+dx*k,y+dy*k)==='O'&&g(x+2*dx*k,y+2*dy*k)==='S'){c++;s.ln.push([a.i,(y+2*dy*k)*n+x+2*dx*k,s.pl.indexOf(w)])}}
    s.pts[w]=(s.pts[w]||0)+c;if(!s.b.includes('')){arCmp(s,s.pts[s.pl[0]]||0,s.pts[s.pl[1]]||0);return s}if(!c)s.turn=arOth(s,w);return s},
  msg(s,me){return `${arNm(s.pl[0])} ${s.pts[s.pl[0]]||0} · ${arNm(s.pl[1])} ${s.pts[s.pl[1]]||0} — ${arMy(s,me)?'👉 chọn chữ rồi chạm ô trống':'lượt '+arNm(s.turn)}`},
  view(el,s,me){const n=s.n,my=arMy(s,me),own={};s.ln.forEach(([a,b,k])=>{own[a]=own[b]=own[(a+b)/2]=k});AR.ltr=AR.ltr||'S';
    arGrid(el,n,n,0,()=>s.b.map((v,i)=>`<button class="sos ${own[i]!=null?'s'+own[i]:''} ${s.last===i?'last':''}" data-i="${i}">${v}</button>`).join(''),'sosg');
    if(my){const r=document.createElement('div');r.className='row sos-l';r.innerHTML=['S','O'].map(l=>`<button class="btn ${AR.ltr===l?'':'ghost'}" data-l="${l}">${l}</button>`).join('');el.appendChild(r);
      r.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{AR.ltr=b.dataset.l;AR.dirty=true;arPaint()});el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>{if(!s.b[+x.dataset.i])arAct({i:+x.dataset.i,l:AR.ltr})})}}});

/* 6. Cờ nhảy (Halma) */
const HM_C=[[],[]];for(let y=0;y<8;y++)for(let x=0;x<8;x++){if((7-x)+(7-y)<=2)HM_C[0].push(y*8+x);if(x+y<=2)HM_C[1].push(y*8+x)}
function hmMv(b,f){const x=f%8,y=f>>3,R=new Set(),at=(x,y)=>x>=0&&y>=0&&x<8&&y<8;for(const [dx,dy] of K8){const nx=x+dx,ny=y+dy;if(at(nx,ny)&&!b[ny*8+nx])R.add(ny*8+nx)}
  const B=b.slice();B[f]='';const Q=[f],seen=new Set([f]);while(Q.length){const c=Q.shift(),cx=c%8,cy=c>>3;for(const [dx,dy] of K8){const mx=cx+dx,my=cy+dy,tx=cx+2*dx,ty=cy+2*dy;if(!at(tx,ty)||!B[my*8+mx]||B[ty*8+tx])continue;const t=ty*8+tx;if(seen.has(t))continue;seen.add(t);R.add(t);Q.push(t)}}R.delete(f);return [...R]}
arReg({k:'halma',n:'Cờ nhảy',e:'🦘',cat:'board',desc:'Mỗi bên 6 quân ở một góc. Mỗi lượt đi 1 quân sang ô kề bên (8 hướng) hoặc nhảy qua một quân bất kỳ sang ô trống — được nhảy liên tiếp nhiều lần. Ai đưa đủ 6 quân sang góc đối diện trước thì thắng.',
  dims:[],init:(p,r,a,b)=>{const B=Array(64).fill('');HM_C[0].forEach(i=>B[i]=a);HM_C[1].forEach(i=>B[i]=b);return {b:B,pl:[a,b],turn:a,win:'',last:[],n:0}},
  act(s,a,w){if(!arMy(s,w)||s.b[a.f]!==w||!hmMv(s.b,a.f).includes(a.t))return null;s=arCl(s);s.b[a.t]=w;s.b[a.f]='';s.last=[a.f,a.t];s.n++;const sd=s.pl.indexOf(w),goal=HM_C[1-sd];
    if(goal.every(i=>s.b[i]===w)||(goal.every(i=>s.b[i])&&goal.some(i=>s.b[i]===w))){arWin(s,w);return s}
    if(s.n>=300){const c=k=>HM_C[1-k].filter(i=>s.b[i]===s.pl[k]).length;arCmp(s,c(0),c(1));return s}s.turn=arOth(s,w);return s},
  msg(s,me){const c=k=>HM_C[1-k].filter(i=>s.b[i]===s.pl[k]).length;return `Đã về đích: ${arNm(s.pl[0])} ${c(0)}/6 · ${arNm(s.pl[1])} ${c(1)}/6 — ${arMy(s,me)?'👉 lượt bạn':'lượt '+arNm(s.turn)}`},
  view(el,s,me){const rot=me===s.pl[1],my=arMy(s,me),T=AR.sel!=null&&my?hmMv(s.b,AR.sel):[];
    arGrid(el,8,8,0,()=>[...Array(64)].map((_,d)=>{const i=rot?63-d:d,v=s.b[i];return `<button class="hm ${HM_C[0].includes(i)?'c0':HM_C[1].includes(i)?'c1':''} ${AR.sel===i?'sel':''} ${T.includes(i)?'tg':''} ${s.last.includes(i)?'last':''}" data-i="${i}">${v?`<span class="pc${s.pl.indexOf(v)}"></span>`:''}</button>`}).join(''),'dmg hmg');
    if(my)arPick(el,i=>s.b[i]===me,f=>hmMv(s.b,f))}});

/* 7. Cờ cá ngựa (2 người, mỗi người 2 ngựa) */
const LD_P=[];for(let x=0;x<8;x++)LD_P.push([x,0]);for(let y=1;y<8;y++)LD_P.push([7,y]);for(let x=6;x>=0;x--)LD_P.push([x,7]);for(let y=6;y>=1;y--)LD_P.push([0,y]);
const LD_H=[[[1,1],[2,2],[3,3]],[[6,6],[5,5],[4,4]]],LD_S=[0,14];
const ldAbs=(sd,r)=>(LD_S[sd]+r)%28;
function ldMoves(s,w,d){const sd=s.pl.indexOf(w);return s.h[w].map((r,k)=>{if(r<0)return d===6?k:-1;return r+d<=31?k:-1}).filter(k=>k>=0)}
arReg({k:'ludo',n:'Cờ cá ngựa',e:'🐎',cat:'card',desc:'Mỗi người 2 chú ngựa. Gieo được 6 mới xuất chuồng (và được gieo thêm lượt). Ngựa chạy quanh vòng 28 ô theo số xúc xắc rồi vào 3 ô chuồng đích; phải gieo vừa đủ mới về đích. Đậu trúng ô có ngựa đối phương (trừ ô xuất phát) thì đá ngựa đó về chuồng. Ai đưa đủ 2 ngựa về đích trước thắng.',
  dims:[],init:(p,r,a,b)=>({h:{[a]:[-1,-1],[b]:[-1,-1]},d:0,ph:'roll',pl:[a,b],turn:a,win:'',last:''}),
  act(s,a,w){if(!arMy(s,w))return null;
    if(a.r){if(s.ph!=='roll')return null;s=arCl(s);s.d=1+Math.floor(Math.random()*6);const M=ldMoves(s,w,s.d);if(!M.length){s.last=`🎲 ${arNm(w)} gieo ${s.d} — không đi được`;if(s.d!==6)s.turn=arOth(s,w)}else{s.ph='move';s.last=''}return s}
    if(s.ph!=='move'||!ldMoves(s,w,s.d).includes(a.k))return null;s=arCl(s);const sd=s.pl.indexOf(w),o=arOth(s,w),od=1-sd;let r=s.h[w][a.k];r=r<0?0:r+s.d;s.h[w][a.k]=r;s.last=r===31?`🏁 Ngựa ${a.k+1} của ${arNm(w)} về đích!`:'';
    if(r<=27){const ab=ldAbs(sd,r);if(!LD_S.includes(ab))s.h[o]=s.h[o].map(q=>q>=0&&q<=27&&ldAbs(od,q)===ab?(s.last=`💥 ${arNm(w)} đá ngựa ${arNm(o)} về chuồng!`,-1):q)}
    if(s.h[w].every(q=>q===31)){arWin(s,w);return s}s.ph='roll';if(s.d!==6)s.turn=o;else s.last=(s.last?s.last+' · ':'')+'🎲 được gieo thêm';return s},
  msg(s,me){const f=w=>s.h[w].filter(q=>q===31).length;return `Về đích: ${arNm(s.pl[0])} ${f(s.pl[0])}/2 · ${arNm(s.pl[1])} ${f(s.pl[1])}/2 — ${arMy(s,me)?(s.ph==='roll'?'👉 gieo xúc xắc':'👉 chọn ngựa để đi '+s.d+' ô'):'lượt '+arNm(s.turn)}${s.last?' · '+s.last:''}`},
  view(el,s,me){const my=arMy(s,me),M=my&&s.ph==='move'?ldMoves(s,me,s.d):[],cell={};
    s.pl.forEach((w,sd)=>s.h[w].forEach((r,k)=>{let xy=null;if(r>=0&&r<=27)xy=LD_P[ldAbs(sd,r)];else if(r>=28&&r<=30)xy=LD_H[sd][r-28];if(!xy)return;const i=xy[1]*8+xy[0];(cell[i]=cell[i]||[]).push(`<span class="pc${sd} ${w===me&&M.includes(k)?'can':''}" data-k="${w===me?k:''}">${k+1}</span>`)}));
    const per=new Set(LD_P.map(([x,y])=>y*8+x)),hm={};LD_H.forEach((L,sd)=>L.forEach(([x,y])=>hm[y*8+x]=sd));LD_S.forEach((a,sd)=>{const [x,y]=LD_P[a];hm['s'+(y*8+x)]=sd});
    arGrid(el,8,8,0,()=>[...Array(64)].map((_,i)=>{const on=per.has(i);return `<div class="ld ${on?'tr':''} ${hm[i]!=null?'h'+hm[i]:''} ${hm['s'+i]!=null?'st'+hm['s'+i]:''}">${(cell[i]||[]).join('')}</div>`}).join(''),'ldg');
    const pen=s.pl.map((w,sd)=>`<span>${esc(arNm(w))}: ${s.h[w].map((q,k)=>q<0?`<b class="pc${sd} ${w===me&&M.includes(k)?'can':''}" data-k="${w===me?k:''}">${k+1}</b>`:q===31?'🏁':'').join(' ')||'—'}</span>`).join('');
    const ctl=document.createElement('div');ctl.className='ld-c';ctl.innerHTML=`<div class="ld-pen">${pen}</div><span class="dice">${s.d?'⚀⚁⚂⚃⚄⚅'[s.d-1]:'🎲'}</span>${my&&s.ph==='roll'?'<button class="btn" id="ldR">🎲 Gieo</button>':''}${my&&s.ph==='move'?M.map(k=>`<button class="btn ghost" data-k="${k}">🐎 Đi ngựa ${k+1}</button>`).join(''):''}`;el.appendChild(ctl);
    const r=el.querySelector('#ldR');if(r)r.onclick=()=>arAct({r:1});el.querySelectorAll('[data-k]').forEach(x=>{if(x.dataset.k!==''&&M.includes(+x.dataset.k))x.onclick=()=>arAct({k:+x.dataset.k})})}});

/* 8. Cờ nhân bản (Ataxx) */
function axMv(s,f){const n=s.n,x=f%n,y=(f/n)|0,R=[];for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){if(!dx&&!dy)continue;const nx=x+dx,ny=y+dy;if(nx>=0&&ny>=0&&nx<n&&ny<n&&!s.b[ny*n+nx])R.push(ny*n+nx)}return R}
const axAny=(s,w)=>s.b.some((v,i)=>v===w&&axMv(s,i).length);
arReg({k:'ataxx',n:'Cờ nhân bản',e:'🦠',cat:'board',desc:'Chọn quân rồi chọn ô trống: cách 1 ô thì quân NHÂN BẢN (thêm quân mới), cách 2 ô thì quân NHẢY sang (ô cũ bỏ trống). Ô vừa tới biến hết quân địch xung quanh thành quân mình! Bàn đầy hoặc một bên hết quân thì đếm, ai nhiều quân hơn thắng.',
  dims:[{k:'bl',l:'Chướng ngại',o:[[0,'Không'],[1,'Có 4 ô chặn']]}],init:(p,r,a,b)=>{const n=7,B=Array(49).fill('');B[0]=B[48]=a;B[6]=B[42]=b;if(p.bl)[16,18,30,32].forEach(i=>B[i]='X');return {n,b:B,pl:[a,b],turn:a,win:'',last:-1,note:''}},
  act(s,a,w){if(!arMy(s,w)||s.b[a.f]!==w||!axMv(s,a.f).includes(a.t))return null;s=arCl(s);const n=s.n,o=arOth(s,w),d=Math.max(Math.abs(a.f%n-a.t%n),Math.abs(((a.f/n)|0)-((a.t/n)|0)));if(d>1)s.b[a.f]='';s.b[a.t]=w;s.last=a.t;
    const x=a.t%n,y=(a.t/n)|0;for(const [dx,dy] of K8){const nx=x+dx,ny=y+dy;if(nx>=0&&ny>=0&&nx<n&&ny<n&&s.b[ny*n+nx]===o)s.b[ny*n+nx]=w}
    const c=q=>s.b.filter(v=>v===q).length;s.note='';if(!s.b.includes('')||!c(o)||!c(w)){arCmp(s,c(s.pl[0]),c(s.pl[1]));return s}
    if(axAny(s,o))s.turn=o;else if(axAny(s,w))s.note=`${arNm(o)} hết nước — ${arNm(w)} đi tiếp`;else arCmp(s,c(s.pl[0]),c(s.pl[1]));return s},
  msg(s,me){const c=q=>s.b.filter(v=>v===q).length;return `${pcE(s,s.pl[0])} ${c(s.pl[0])} · ${pcE(s,s.pl[1])} ${c(s.pl[1])} — ${arMy(s,me)?'👉 lượt bạn':'lượt '+arNm(s.turn)}${s.note?' · '+s.note:''}`},
  view(el,s,me){const n=s.n,my=arMy(s,me),T=AR.sel!=null&&my?axMv(s,AR.sel):[],fx=AR.sel!=null?AR.sel%n:0,fy=AR.sel!=null?(AR.sel/n)|0:0;
    arGrid(el,n,n,0,()=>s.b.map((v,i)=>{const far=T.includes(i)&&Math.max(Math.abs(i%n-fx),Math.abs(((i/n)|0)-fy))>1;return `<button class="ax ${v==='X'?'bl':''} ${AR.sel===i?'sel':''} ${T.includes(i)?(far?'tg2':'tg'):''} ${s.last===i?'last':''}" data-i="${i}">${v&&v!=='X'?`<span class="pc${s.pl.indexOf(v)}"></span>`:''}</button>`}).join(''),'dmg axg');
    if(my)arPick(el,i=>s.b[i]===me,f=>axMv(s,f))}});

/* 9. Nữ hoàng bắn tên (Amazons) */
function amMv(s,f){const n=s.n,x=f%n,y=(f/n)|0,R=[];for(const [dx,dy] of K8){let nx=x+dx,ny=y+dy;while(nx>=0&&ny>=0&&nx<n&&ny<n&&!s.b[ny*n+nx]){R.push(ny*n+nx);nx+=dx;ny+=dy}}return R}
const amAny=(s,w)=>s.b.some((v,i)=>v===w&&amMv(s,i).length);
arReg({k:'amaz',n:'Nữ hoàng bắn tên',e:'👸',cat:'board',desc:'Mỗi lượt 2 bước: (1) đi một nữ hoàng như quân Hậu cờ vua (thẳng/chéo, không nhảy qua vật cản); (2) từ chỗ mới bắn một mũi tên 🧱 cũng theo đường Hậu — ô trúng tên bị chặn vĩnh viễn. Đến lượt mà không đi được nữa là thua.',
  dims:[{k:'n',l:'Bàn',o:[[6,'6×6 (2 hậu)'],[8,'8×8 (4 hậu)']]}],init:(p,r,a,b)=>{const n=p.n,B=Array(n*n).fill(''),P=n===6?[[[1,5],[4,5]],[[1,0],[4,0]]]:[[[0,5],[2,7],[5,7],[7,5]],[[0,2],[2,0],[5,0],[7,2]]];P[0].forEach(([x,y])=>B[y*n+x]=a);P[1].forEach(([x,y])=>B[y*n+x]=b);return {n,b:B,ph:'mv',q:-1,pl:[a,b],turn:a,win:'',last:[]}},
  act(s,a,w){if(!arMy(s,w))return null;if(s.ph==='mv'){if(s.b[a.f]!==w||!amMv(s,a.f).includes(a.t))return null;s=arCl(s);s.b[a.t]=w;s.b[a.f]='';s.q=a.t;s.ph='sh';s.last=[a.f,a.t];return s}
    if(a.t==null||!amMv(s,s.q).includes(a.t))return null;s=arCl(s);s.b[a.t]='X';s.ph='mv';s.last=[s.q,a.t];const o=arOth(s,w);if(!amAny(s,o))arWin(s,w);else s.turn=o;return s},
  msg(s,me){return arMy(s,me)?(s.ph==='mv'?'👉 Bước 1: chọn nữ hoàng rồi chọn ô đến':'🏹 Bước 2: chạm ô để bắn tên chặn'):'⏳ Lượt '+arNm(s.turn)},
  view(el,s,me){const n=s.n,my=arMy(s,me),T=my?(s.ph==='sh'?amMv(s,s.q):AR.sel!=null?amMv(s,AR.sel):[]):[];
    arGrid(el,n,n,0,()=>s.b.map((v,i)=>`<button class="dm ${((i%n)+((i/n)|0))%2?'dk':'lt'} ${AR.sel===i||(s.ph==='sh'&&s.q===i)?'sel':''} ${T.includes(i)?'tg':''} ${s.last.includes(i)?'last':''}" data-i="${i}">${v==='X'?'🧱':v?`<span class="am${s.pl.indexOf(v)}">👸</span>`:''}</button>`).join(''),'dmg');
    if(!my)return;if(s.ph==='sh')el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>{const t=+x.dataset.i;if(T.includes(t))arAct({t})});else arPick(el,i=>s.b[i]===me,f=>amMv(s,f))}});

/* 10. Cờ đẩy quân (Clobber) */
function clMv(s,f,w){const W=s.w,H=s.h,x=f%W,y=(f/W)|0,o=arOth(s,w);return O4.map(([dx,dy])=>[x+dx,y+dy]).filter(([a,b])=>a>=0&&b>=0&&a<W&&b<H).map(([a,b])=>b*W+a).filter(j=>s.b[j]===o)}
arReg({k:'clob',n:'Cờ đẩy quân',e:'🫸',cat:'board',desc:'Bàn đầy quân xen kẽ hai màu. Mỗi lượt đưa 1 quân của mình sang ô bên cạnh (ngang/dọc) đang có quân ĐỊCH — quân địch bị loại, ô cũ bỏ trống. Không được đi vào ô trống. Đến lượt mà không còn nước đi là thua.',
  dims:[{k:'sz',l:'Bàn',o:[['5x6','5×6'],['6x6','6×6'],['6x7','6×7']]}],init:(p,r,a,b)=>{const [h,w]=p.sz.split('x').map(Number),B=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++)B.push((x+y)%2?b:a);return {w,h,b:B,pl:[a,b],turn:a,win:'',last:-1}},
  act(s,a,w){if(!arMy(s,w)||s.b[a.f]!==w||!clMv(s,a.f,w).includes(a.t))return null;s=arCl(s);s.b[a.t]=w;s.b[a.f]='';s.last=a.t;const o=arOth(s,w);if(!s.b.some((v,i)=>v===o&&clMv(s,i,o).length))arWin(s,w);else s.turn=o;return s},
  view(el,s,me){const my=arMy(s,me),T=AR.sel!=null&&my?clMv(s,AR.sel,me):[];
    arGrid(el,s.w,s.h,0,()=>s.b.map((v,i)=>`<button class="dm lt ${AR.sel===i?'sel':''} ${T.includes(i)?'tg':''} ${s.last===i?'last':''}" data-i="${i}">${v?`<span class="pc${s.pl.indexOf(v)}"></span>`:''}</button>`).join(''),'dmg');
    if(my)arPick(el,i=>s.b[i]===me&&clMv(s,i,me).length>0,f=>clMv(s,f,me))}});

/* 11. Mèo đuổi chuột */
function mmNb(s,f,king){const n=s.n,x=f%n,y=(f/n)|0;return (king?K8:O4).map(([dx,dy])=>[x+dx,y+dy]).filter(([a,b])=>a>=0&&b>=0&&a<n&&b<n).map(([a,b])=>b*n+a).filter(j=>!s.wl.includes(j))}
arReg({k:'mouse',n:'Mèo đuổi chuột',e:'🐱',cat:'board',desc:'Một người làm 🐱 Mèo (đi 1 ô cả 8 hướng), người kia làm 🐭 Chuột (đi 1 ô ngang/dọc hoặc đứng yên). Mèo bắt được chuột trong giới hạn số bước thì Mèo thắng; hết số bước mà chuột vẫn thoát thì Chuột thắng. Có 🪨 đá chặn đường. Mỗi ván đổi vai.',
  dims:[{k:'lim',l:'Số bước của mèo',o:[[10,'10 bước'],[14,'14 bước'],[18,'18 bước']]}],init:(p,r,a,b)=>{const n=7,wl=[];while(wl.length<7){const i=Math.floor(r()*49),x=i%7,y=(i/7)|0;if(x+y<3||x+y>9||wl.includes(i))continue;wl.push(i)}return {n,wl,cat:0,ms:48,k:0,pl:[a,b],turn:a,win:'',last:''}},
  act(s,a,w){if(!arMy(s,w))return null;const isCat=w===s.pl[0];
    if(isCat){if(!mmNb(s,s.cat,true).includes(a.t))return null;s=arCl(s);s.cat=a.t;s.k++;if(s.cat===s.ms){arWin(s,w);return s}s.turn=s.pl[1];return s}
    if(a.t!==s.ms&&(!mmNb(s,s.ms,false).includes(a.t)||a.t===s.cat))return null;s=arCl(s);s.ms=a.t;if(s.k>=AR.p.lim)arWin(s,w);else s.turn=s.pl[0];return s},
  msg(s,me){return `${arNm(s.pl[0])} 🐱 · ${arNm(s.pl[1])} 🐭 — mèo còn ${AR.p.lim-s.k} bước · ${arMy(s,me)?(me===s.pl[0]?'👉 chạm ô sáng để vồ':'👉 chạy! (chạm chính chuột để đứng yên)'):'lượt '+arNm(s.turn)}`},
  view(el,s,me){const my=arMy(s,me),cat=me===s.pl[0],T=my?(cat?mmNb(s,s.cat,true):[...mmNb(s,s.ms,false).filter(j=>j!==s.cat),s.ms]):[];
    arGrid(el,s.n,s.n,0,()=>[...Array(s.n*s.n)].map((_,i)=>`<button class="mm4 ${s.wl.includes(i)?'wl':''} ${T.includes(i)?'tg':''}" data-i="${i}">${s.wl.includes(i)?'🪨':i===s.cat?'🐱':i===s.ms?'🐭':''}</button>`).join(''),'mmg');
    if(my)el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>{const t=+x.dataset.i;if(T.includes(t))arAct({t})})}});
/* xoá lựa chọn/ngắm còn sót từ ván trước khi bắt đầu ván mới */
(function(){const _s=arStart;arStart=function(){AR.sel=null;AR.tl=[];AR.scx=null;AR.aim=null;AR.bw=null;AR.ltr='S';return _s.apply(this,arguments)}})();
