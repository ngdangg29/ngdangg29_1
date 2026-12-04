/* ================= 4.21 (C): 11 trò tốc độ & hành động MỚI =================
   Xe ánh sáng · Khúc côn cầu bàn · Kéo co · Chuyền bom · Đua mê cung · Đua xếp hình · Tìm hình khác · Đọc màu chữ · Phi tiêu · Xếp tháp · Đua 2048 */
function arSwipe(el,cb){if(el._sw)return;el._sw=1;let st=null;el.addEventListener('pointerdown',e=>{st={x:e.clientX,y:e.clientY}});el.addEventListener('pointerup',e=>{if(!st)return;const dx=e.clientX-st.x,dy=e.clientY-st.y;st=null;if(Math.hypot(dx,dy)<24)return;cb(Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u'))})}
const KD={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r',w:'u',s:'d',a:'l',d:'r'};
/* 28. Xe ánh sáng */
arReg({k:'tron',n:'Xe ánh sáng',e:'🏍️',cat:'action',cv:1,ar:1,desc:'Mỗi người lái một chiếc xe để lại vệt sáng phía sau. Vuốt (hoặc phím mũi tên) để rẽ. Đâm vào tường, vệt sáng của mình hay của người ấy là thua. Hãy quây người ấy lại!',
  dims:[{k:'g',l:'Sân',o:[[24,'Nhỏ'],[32,'Vừa'],[40,'Lớn']]},{k:'sp',l:'Tốc độ',o:[[7,'Vừa'],[10,'Nhanh'],[14,'Rất nhanh']]}],
  init:(p,r,a,b)=>{const g=p.g,m=(g/2)|0;return {g,t:'0'.repeat(g*g),h:{[a]:[2,m],[b]:[g-3,m]},d:{[a]:'r',[b]:'l'},acc:0,cd:2.5,pl:[a,b],win:''}},
  tick(s,dt,inp){if(s.cd>0){s.cd-=dt;return s.cd<=0?true:'fast'}const op={u:'d',d:'u',l:'r',r:'l'};s.pl.forEach(w=>{const v=inp[w];if(v&&v!==op[s.d[w]]&&'udlr'.includes(v))s.d[w]=v});s.acc+=dt;if(s.acc<1/AR.p.sp)return false;s.acc=0;
    const D={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]},g=s.g,T=s.t.split(''),nh={},dead=[];s.pl.forEach((w,k)=>{const h=s.h[w];T[h[1]*g+h[0]]=String(k+1);nh[w]=[h[0]+D[s.d[w]][0],h[1]+D[s.d[w]][1]]});
    s.pl.forEach(w=>{const [x,y]=nh[w];if(x<0||y<0||x>=g||y>=g||T[y*g+x]!=='0')dead.push(w)});if(nh[s.pl[0]]+''===nh[s.pl[1]]+'')dead.push(...s.pl);s.t=T.join('');
    if(dead.length){const u=[...new Set(dead)];arWin(s,u.length>1?'draw':arOth(s,u[0]));return true}s.pl.forEach(w=>s.h[w]=nh[w]);return 'fast'},
  ptr(t,p,st){if(t!=='up'||!st)return;const dx=p.x-st.x,dy=p.y-st.y;if(Math.hypot(dx,dy)<.04)return;AR.inp=Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u')},
  key(k){if(KD[k]){AR.inp=KD[k];return true}},
  msg(s){return s.cd>0?`⏱️ ${Math.ceil(s.cd)}…`:'Vuốt để rẽ — đừng đâm vào vệt sáng!'},
  paint(x,s,me,w,h){const g=s.g,c=w/g,C=['#4cc9f0','#ff4d6d'];x.fillStyle='#0b0221';x.fillRect(0,0,w,h);x.strokeStyle='rgba(76,201,240,.08)';for(let i=0;i<=g;i++){x.beginPath();x.moveTo(i*c,0);x.lineTo(i*c,h);x.moveTo(0,i*c);x.lineTo(w,i*c);x.stroke()}
    for(let i=0;i<s.t.length;i++){const v=s.t[i];if(v!=='0'){x.fillStyle=C[+v-1];x.globalAlpha=.75;x.fillRect((i%g)*c,((i/g)|0)*c,c,c)}}x.globalAlpha=1;
    s.pl.forEach((w2,k)=>{const hh=s.h[w2];x.shadowColor=C[k];x.shadowBlur=12;x.fillStyle='#fff';x.fillRect(hh[0]*c,hh[1]*c,c,c);x.shadowBlur=0;if(w2===me&&!AR.local){x.strokeStyle='#fff';x.lineWidth=2;x.strokeRect(hh[0]*c-3,hh[1]*c-3,c+6,c+6)}});
    if(s.cd>0){x.fillStyle='#fff';x.font=`800 ${w*.12}px sans-serif`;x.textAlign='center';x.fillText(Math.ceil(s.cd),w/2,h/2);x.font=`700 ${w*.045}px sans-serif`;x.fillText('Xe của bạn có khung trắng',w/2,h/2+w*.09)}}});
/* 29. Khúc côn cầu bàn */
arReg({k:'hockey',n:'Khúc côn cầu bàn',e:'🏒',cat:'action',cv:1,ar:1.5,desc:'Kéo ngón tay để di chuyển gậy tròn trong nửa sân của bạn (luôn ở dưới), đập quả bóng dẹt vào khung thành phía trên của người ấy. Bóng nảy tường, càng đập mạnh càng nhanh.',
  dims:[{k:'gl',l:'Chạm',o:[[3,'3 bàn'],[5,'5 bàn'],[7,'7 bàn']]},{k:'gw',l:'Khung thành',o:[[44,'Rộng'],[34,'Vừa'],[26,'Hẹp']]}],
  init:(p,r,a,b)=>({m:{[a]:{x:50,y:130},[b]:{x:50,y:20}},pv:{},px:50,py:75,vx:0,vy:0,pt:{},wait:1.5,pl:[a,b],win:''}),
  tick(s,dt,inp){const [A,B]=s.pl,R=7,PR=5;[A,B].forEach(w=>{const v=inp[w],m=s.m[w];const o={x:m.x,y:m.y};if(v&&typeof v==='object'){const lo=w===A?80:R,hi=w===A?150-R:70;m.x+=(Math.max(R,Math.min(100-R,v.x))-m.x)*Math.min(1,dt*20);m.y+=(Math.max(lo,Math.min(hi,v.y))-m.y)*Math.min(1,dt*20)}s.pv[w]={x:(m.x-o.x)/Math.max(dt,.001),y:(m.y-o.y)/Math.max(dt,.001)}});
    if(s.wait>0){s.wait-=dt;return 'fast'}for(let k=0;k<3;k++){const st=dt/3;s.px+=s.vx*st;s.py+=s.vy*st;const gw=AR.p.gw/2;
      if(s.px<PR){s.px=PR;s.vx=Math.abs(s.vx)*.9}if(s.px>100-PR){s.px=100-PR;s.vx=-Math.abs(s.vx)*.9}
      if(s.py<PR&&Math.abs(s.px-50)>gw){s.py=PR;s.vy=Math.abs(s.vy)*.9}if(s.py>150-PR&&Math.abs(s.px-50)>gw){s.py=150-PR;s.vy=-Math.abs(s.vy)*.9}
      [A,B].forEach(w=>{const m=s.m[w],dx=s.px-m.x,dy=s.py-m.y,d=Math.hypot(dx,dy);if(d<R+PR&&d>0){const nx=dx/d,ny=dy/d;s.px=m.x+nx*(R+PR);s.py=m.y+ny*(R+PR);const pv=s.pv[w]||{x:0,y:0},rv=(s.vx-pv.x)*nx+(s.vy-pv.y)*ny;if(rv<0){s.vx-=1.9*rv*nx;s.vy-=1.9*rv*ny}s.vx+=pv.x*.15;s.vy+=pv.y*.15}})}
    const sp=Math.hypot(s.vx,s.vy);if(sp>190){s.vx*=190/sp;s.vy*=190/sp}s.vx*=Math.pow(.6,dt);s.vy*=Math.pow(.6,dt);
    const sc=w=>{s.pt[w]=(s.pt[w]||0)+1;s.px=50;s.py=w===A?55:95;s.vx=s.vy=0;s.wait=1.2;if(s.pt[w]>=AR.p.gl)arWin(s,w);return 'fast'};if(s.py<-2)return sc(A);if(s.py>152)return sc(B);return false},
  ptr(t,p){const fl=AR.s&&AR.s.pl[1]===S.me&&!AR.local;AR.inp={x:p.x*100,y:fl?150-p.y*150:p.y*150}},
  msg(s){return `${arNm(s.pl[0])} ${s.pt[s.pl[0]]||0} : ${s.pt[s.pl[1]]||0} ${arNm(s.pl[1])}`},
  paint(x,s,me,w,h,p,el){const fl=s.pl[1]===me&&!AR.local,X=v=>v/100*w,Y=v=>(fl?150-v:v)/150*h;let px=s.px,py=s.py;if(!AR.host&&!s.wait){px+=s.vx*el;py+=s.vy*el}
    x.fillStyle='#e0f2fe';x.fillRect(0,0,w,h);x.strokeStyle='#e63946';x.lineWidth=3;x.beginPath();x.moveTo(0,h/2);x.lineTo(w,h/2);x.stroke();x.beginPath();x.arc(w/2,h/2,w*.15,0,7);x.stroke();
    const gw=X(p.gw);x.fillStyle='#1d3557';x.fillRect(w/2-gw/2,0,gw,6);x.fillRect(w/2-gw/2,h-6,gw,6);
    s.pl.forEach((w2,k)=>{const m=s.m[w2];x.fillStyle=k?'#ff4d6d':'#3a86ff';x.beginPath();x.arc(X(m.x),Y(m.y),X(7),0,7);x.fill();x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.arc(X(m.x),Y(m.y),X(3),0,7);x.fill()});
    x.fillStyle='#111';x.beginPath();x.arc(X(px),Y(py),X(5),0,7);x.fill();if(s.wait>0&&!s.win){x.fillStyle='#1d3557';x.font=`800 ${w*.12}px sans-serif`;x.textAlign='center';x.fillText(Math.ceil(s.wait),w/2,h/2-w*.2)}}});
/* 30. Kéo co */
arReg({k:'tug',n:'Kéo co',e:'🪢',cat:'speed',rt:1,desc:'Hai bạn ở hai đầu dây. Bấm thật nhanh để kéo nút đỏ về phía mình — kéo qua vạch là thắng. Không phải đua đếm, mà là đọ sức liên tục!',
  dims:[{k:'n',l:'Độ dài dây',o:[[15,'Ngắn'],[25,'Vừa'],[40,'Dài']]}],init:(p,r,a,b)=>({pos:0,cd:3.4,pl:[a,b],win:''}),
  act(s,a,w){if(s.win||s.cd>0)return null;s=arCl(s);s.pos+=w===s.pl[0]?-1:1;if(Math.abs(s.pos)>=AR.p.n)arWin(s,s.pos<0?s.pl[0]:s.pl[1]);return s},
  tick(s,dt){if(s.cd>0){const a=Math.ceil(s.cd);s.cd-=dt;return Math.ceil(s.cd)!==a||s.cd<=0}},
  msg(s){return s.cd>0?`⏱️ ${Math.ceil(s.cd)}…`:'KÉO! KÉO! KÉO!'},
  view(el,s,me,p){const pct=50+s.pos/p.n*45,flip=me===s.pl[1]&&!AR.local,P=flip?100-pct:pct,L=flip?s.pl[1]:s.pl[0],R=flip?s.pl[0]:s.pl[1];
    el.innerHTML=`<div class="tug"><div class="tug-r"><span>💪 ${esc(arNm(L))}</span><span>${esc(arNm(R))} 💪</span></div><div class="tug-rope"><i class="v l"></i><i class="v r"></i><b style="left:${P}%"></b></div>
      ${AR.local?`<div class="tp-b2">${s.pl.map(w=>`<button data-w="${w}" ${s.cd>0||s.win?'disabled':''}>${esc(arNm(w))}<br>💪</button>`).join('')}</div>`:`<button class="tp-b" data-w="${me}" ${s.cd>0||s.win?'disabled':''}>💪 KÉO</button>`}</div>`;
    el.querySelectorAll('[data-w]').forEach(x=>x.addEventListener('pointerdown',e=>{e.preventDefault();arAct({t:1,who:x.dataset.w});try{navigator.vibrate&&navigator.vibrate(6)}catch(z){}}))}});
/* 31. Chuyền bom */
const PT_E=['🍎','🍌','🍇','🍓','🍉','🍒','🥝','🍍','🥕','🌽','🍄','🌶️'];
arReg({k:'potato',n:'Chuyền bom',e:'💣',cat:'speed',rt:1,desc:'Quả bom hẹn giờ (không ai biết lúc nào nổ) đang trong tay một người. Muốn chuyền đi phải chạm ĐÚNG hình được yêu cầu trong 4 lựa chọn; chạm sai bị khựng 0,8 giây. Bom nổ trên tay ai thì người kia được điểm.',
  dims:[{k:'rd',l:'Thể thức',o:[[3,'Chạm 2 (3 ván)'],[5,'Chạm 3 (5 ván)']]}],init:(p,r,a,b)=>({hold:a,tl:8+r()*12,ch:0,ph:'play',pw:1.2,wins:{},lk:{},pl:[a,b],win:'',last:''}),
  mask:s=>({...s,tl:0}),
  act(s,a,w){if(s.win||s.ph!=='play'||s.hold!==w||(s.lk[w]||0)>Date.now())return null;s=arCl(s);const q=ptQ(s);if(a.c!==q.t){s.lk[w]=Date.now()+800;return s}s.hold=arOth(s,w);s.ch++;return s},
  tick(s,dt){if(s.ph==='boom'){s.pw-=dt;if(s.pw<=0){s.ph='play';s.tl=8+Math.random()*12;s.hold=s.pl[(s.r||0)%2];s.ch++;return true}return false}s.tl-=dt;if(s.tl>0)return false;
    const o=arOth(s,s.hold);s.wins[o]=(s.wins[o]||0)+1;s.last=`💥 Bom nổ trên tay ${arNm(s.hold)}!`;s.r=(s.r||0)+1;s.ph='boom';s.pw=2;const need=Math.ceil(AR.p.rd/2);if(s.wins[o]>=need)arWin(s,o);return true},
  msg(s){return `${arNm(s.pl[0])} ${s.wins[s.pl[0]]||0} · ${arNm(s.pl[1])} ${s.wins[s.pl[1]]||0}${s.last?' — '+s.last:''}`},
  view(el,s,me){const q=ptQ(s),who=AR.local?s.hold:me,mine=s.hold===who,lk=(s.lk[who]||0)>Date.now();
    el.innerHTML=`<div class="pt ${s.ph==='boom'?'boom':''}"><div class="pt-b">${s.ph==='boom'?'💥':'💣'}</div><div class="pt-w">${s.ph==='boom'?esc(s.last):mine?(AR.local?esc(arNm(who))+' đang cầm bom!':'BOM ĐANG Ở TAY BẠN!'):'Bom đang ở tay '+esc(arNm(s.hold))+' 😏'}</div>
      ${mine&&s.ph==='play'?`<div class="sm">Chạm vào <b class="pt-t">${q.t}</b> để chuyền:</div><div class="pt-c">${q.o.map(e=>`<button data-c="${e}" ${lk?'disabled':''}>${e}</button>`).join('')}</div>`:''}</div>`;
    el.querySelectorAll('[data-c]').forEach(x=>x.addEventListener('pointerdown',e=>{e.preventDefault();arAct({c:x.dataset.c,who})}))}});
function ptQ(s){const r=seeded(9001+s.ch*31+(s.r||0)*7),o=shufR(PT_E,r).slice(0,4);return {t:o[Math.floor(r()*4)],o}}
/* 32. Đua mê cung */
function mzGen(n,seed){const k='mz'+n+'_'+seed;if(AR[k])return AR[k];const r=seeded(seed),W=[...Array(n*n)].map(()=>({u:1,d:1,l:1,r:1})),vis=Array(n*n).fill(0),st=[0];vis[0]=1;
  while(st.length){const c=st[st.length-1],x=c%n,y=(c/n)|0,N=[[x,y-1,'u','d'],[x,y+1,'d','u'],[x-1,y,'l','r'],[x+1,y,'r','l']].filter(([a,b])=>a>=0&&b>=0&&a<n&&b<n&&!vis[b*n+a]);if(!N.length){st.pop();continue}const [a,b,d1,d2]=N[Math.floor(r()*N.length)],j=b*n+a;W[c][d1]=0;W[j][d2]=0;vis[j]=1;st.push(j)}AR[k]=W;return W}
arReg({k:'maze',n:'Đua mê cung',e:'🌀',cat:'action',cv:1,ar:1,desc:'Hai bạn cùng một mê cung, xuất phát ở góc trên trái. Ai tới 🏁 góc dưới phải trước thì thắng. Vuốt (hoặc phím mũi tên) — nhân vật tự chạy tới ngã rẽ tiếp theo.',
  dims:[{k:'n',l:'Mê cung',o:[[8,'8×8'],[12,'12×12'],[16,'16×16']]}],init:(p,r,a,b)=>({n:p.n,seed:Math.floor(r()*1e9),pos:{[a]:0,[b]:0},pl:[a,b],win:''}),
  act(s,a,w){if(s.win||!'udlr'.includes(a.d))return null;const n=s.n,W=mzGen(n,s.seed),D={u:-n,d:n,l:-1,r:1};let p=s.pos[w],moved=0;if(W[p][a.d])return null;s=arCl(s);
    while(!W[p][a.d]&&moved<n*n){p+=D[a.d];moved++;const op=['u','d','l','r'].filter(d=>!W[p][d]).length;if(op!==2||p===n*n-1)break;const back={u:'d',d:'u',l:'r',r:'l'}[a.d];if(W[p][a.d]){const nd=['u','d','l','r'].find(d=>d!==back&&!W[p][d]);if(!nd)break;a={d:nd}}}
    s.pos[w]=p;if(p===n*n-1)arWin(s,w);return s},
  ptr(t,p,st){if(t!=='up'||!st)return;const dx=p.x-st.x,dy=p.y-st.y;if(Math.hypot(dx,dy)<.04)return;arAct({d:Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u')})},
  key(k){if(KD[k]){arAct({d:KD[k]});return true}},
  msg(s){return 'Vuốt để chạy tới 🏁'},
  paint(x,s,me,w,h){const n=s.n,c=w/n,W=mzGen(n,s.seed);x.fillStyle='#fdf0f5';x.fillRect(0,0,w,h);x.strokeStyle='#5a189a';x.lineWidth=Math.max(2,c*.12);x.lineCap='round';x.beginPath();
    W.forEach((q,i)=>{const X=(i%n)*c,Y=((i/n)|0)*c;if(q.u){x.moveTo(X,Y);x.lineTo(X+c,Y)}if(q.l){x.moveTo(X,Y);x.lineTo(X,Y+c)}if(q.d&&((i/n)|0)===n-1){x.moveTo(X,Y+c);x.lineTo(X+c,Y+c)}if(q.r&&i%n===n-1){x.moveTo(X+c,Y);x.lineTo(X+c,Y+c)}});x.stroke();
    x.font=`${c*.7}px "Apple Color Emoji","Segoe UI Emoji",sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText('🏁',(n-.5)*c,(n-.45)*c);
    s.pl.slice().sort(w2=>w2===me?1:-1).forEach(w2=>{const p=s.pos[w2];x.fillText(w2===s.pl[0]?'🏃':'💃',((p%n)+.5)*c,(((p/n)|0)+.55)*c)})}});
/* 33. Đua xếp hình trượt */
function slSolved(b){return b.every((v,i)=>v===(i+1)%b.length)}
arReg({k:'slide',n:'Đua xếp hình trượt',e:'🧩',cat:'speed',online:1,rt:1,desc:'Hai bạn cùng nhận một bảng số bị xáo y hệt nhau. Chạm ô cạnh ô trống để trượt nó vào. Ai xếp về đúng thứ tự 1, 2, 3… trước thì thắng. Xem tiến độ người ấy ở bảng nhỏ.',
  dims:[{k:'n',l:'Bảng',o:[[3,'3×3'],[4,'4×4']]}],init:(p,r,a,b)=>{const n=p.n,B=[...Array(n*n)].map((_,i)=>(i+1)%(n*n));let z=n*n-1,last=-1;for(let k=0;k<(n===3?60:140);k++){const x=z%n,y=(z/n)|0,N=[[x+1,y],[x-1,y],[x,y+1],[x,y-1]].filter(([a,c])=>a>=0&&c>=0&&a<n&&c<n).map(([a,c])=>c*n+a).filter(j=>j!==last);const j=N[Math.floor(r()*N.length)];B[z]=B[j];B[j]=0;last=z;z=j}
    if(slSolved(B)){[B[0],B[1]]=[B[1],B[0]]}return {n,b:{[a]:B.slice(),[b]:B.slice()},mv:{},pl:[a,b],win:''}},
  act(s,a,w){if(s.win)return null;const n=s.n,B=s.b[w],z=B.indexOf(0),i=a.i;if(Math.abs(i%n-z%n)+Math.abs(((i/n)|0)-((z/n)|0))!==1)return null;s=arCl(s);const b=s.b[w];b[z]=b[i];b[i]=0;s.mv[w]=(s.mv[w]||0)+1;if(slSolved(b))arWin(s,w);return s},
  msg(s){return `${arNm(s.pl[0])} ${s.mv[s.pl[0]]||0} nước · ${arNm(s.pl[1])} ${s.mv[s.pl[1]]||0} nước`},
  view(el,s,me){const o=arOth(s,me),n=s.n,ok=(b)=>b.filter((v,i)=>v&&v===i+1).length;
    el.innerHTML=`<div class="sld" style="grid-template-columns:repeat(${n},1fr)">${s.b[me].map((v,i)=>`<button data-i="${i}" class="${v?'':'z'} ${v===i+1?'ok':''}">${v||''}</button>`).join('')}</div>
      <div class="row" style="gap:10px;align-items:center;justify-content:center"><span class="sm">${esc(arNm(o))}: ${ok(s.b[o])}/${n*n-1} ô đúng</span><div class="sld mini" style="grid-template-columns:repeat(${n},1fr)">${s.b[o].map((v,i)=>`<i class="${v?'':'z'} ${v===i+1?'ok':''}"></i>`).join('')}</div></div>`;
    el.querySelectorAll('[data-i]').forEach(x=>x.addEventListener('pointerdown',e=>{e.preventDefault();arAct({i:+x.dataset.i})}))}});
/* 34. Tìm hình khác */
const OD=[['😀','😃'],['🐶','🐕'],['🍎','🍏'],['🌕','🌝'],['❤️','🧡'],['⭐','🌟'],['🐱','😺'],['🌸','💮'],['🔵','🟦'],['😊','🙂'],['🐻','🧸'],['🍊','🍑'],['🌲','🌳'],['🐟','🐠'],['🚗','🚙'],['☁️','🌥️'],['🎈','🔴'],['💙','🩵'],['🐥','🐤'],['😺','😸']];
function odQ(s,i){const r=seeded(s.seed+i*13),p=OD[Math.floor(r()*OD.length)],sw=r()<.5,n=Math.min(7,3+Math.floor(i/2));return {n,a:sw?p[1]:p[0],b:sw?p[0]:p[1],at:Math.floor(r()*n*n)}}
arReg({k:'odd',n:'Tìm hình khác',e:'🔍',cat:'speed',rt:1,desc:'Một bảng toàn hình giống nhau, chỉ có MỘT hình hơi khác. Ai chạm trúng trước được điểm; chạm sai bị khoá 1 giây. Bảng càng về sau càng lớn.',
  dims:[{k:'rd',l:'Số vòng',o:[[8,'8 vòng'],[12,'12 vòng']]}],init:(p,r,a,b)=>({seed:Math.floor(r()*1e9),i:0,pts:{},ok:'',nx:0,pl:[a,b],win:''}),
  act(s,a,w){if(s.win||s.ok)return null;if(a.i!==odQ(s,s.i).at)return null;s=arCl(s);s.ok=w;s.pts[w]=(s.pts[w]||0)+1;s.nx=1;return s},
  tick(s,dt){if(!s.ok)return false;s.nx-=dt;if(s.nx>0)return false;s.ok='';s.i++;if(s.i>=AR.p.rd)arCmp(s,s.pts[s.pl[0]]||0,s.pts[s.pl[1]]||0);return true},
  msg(s){return `Vòng ${Math.min(s.i+1,AR.p.rd)}/${AR.p.rd} · ${arNm(s.pl[0])} ${s.pts[s.pl[0]]||0} · ${arNm(s.pl[1])} ${s.pts[s.pl[1]]||0}`},
  view(el,s,me){if(s.i>=AR.p.rd){el.innerHTML='';return}const q=odQ(s,s.i),lock=AR.lock&&Date.now()<AR.lock;
    arGrid(el,q.n,q.n,0,()=>[...Array(q.n*q.n)].map((_,i)=>`<button data-i="${i}" class="${s.ok&&i===q.at?'hl':''}" ${s.ok||lock?'disabled':''}>${i===q.at?q.b:q.a}</button>`).join(''),'odg');
    if(s.ok)el.insertAdjacentHTML('beforeend',`<div class="mq-ok">✅ ${esc(arNm(s.ok))} tìm ra trước!</div>`);
    el.querySelectorAll('[data-i]').forEach(x=>x.addEventListener('pointerdown',e=>{e.preventDefault();if(+x.dataset.i!==q.at){AR.lock=Date.now()+1000;x.classList.add('bad');setTimeout(()=>{AR.dirty=true;arPaint()},1050);return}arAct({i:q.at,who:AR.local?s.pl[0]:undefined})}))}});
/* 35. Đọc màu chữ */
const STC=[['Đỏ','#e63946'],['Xanh lá','#2b9348'],['Xanh dương','#1d4ed8'],['Vàng','#e9a800'],['Tím','#7b2cbf'],['Cam','#f77f00'],['Hồng','#ff4d8d'],['Nâu','#7f4f24']];
function stQ(s,i){const r=seeded(s.seed+i*17),w=Math.floor(r()*STC.length);let c=Math.floor(r()*STC.length);if(c===w)c=(c+1+Math.floor(r()*(STC.length-1)))%STC.length;const mode=AR.p.md==='mix'?(r()<.5?'ink':'word'):AR.p.md,ans=mode==='ink'?c:w;
  const ch=new Set([ans,w,c]);while(ch.size<4)ch.add(Math.floor(r()*STC.length));return {w,c,mode,ans,ch:shufR([...ch],r)}}
arReg({k:'stroop',n:'Đọc màu chữ',e:'🌈',cat:'speed',rt:1,desc:'Chữ tên một màu được tô bằng MÀU KHÁC (vd chữ “Đỏ” tô xanh). Đề bảo chọn MÀU MỰC thì chọn màu nhìn thấy, bảo chọn NGHĨA thì chọn màu chữ viết. Não sẽ bị lừa! Đúng trước được điểm.',
  dims:[{k:'md',l:'Kiểu',o:[['ink','Luôn chọn màu mực'],['mix','Đổi yêu cầu liên tục']]},{k:'rd',l:'Số câu',o:[[10,'10 câu'],[15,'15 câu']]}],init:(p,r,a,b)=>({seed:Math.floor(r()*1e9),i:0,pts:{},ok:'',nx:0,pl:[a,b],win:''}),
  act(s,a,w){if(s.win||s.ok)return null;if(a.v!==stQ(s,s.i).ans)return null;s=arCl(s);s.ok=w;s.pts[w]=(s.pts[w]||0)+1;s.nx=.9;return s},
  tick(s,dt){if(!s.ok)return false;s.nx-=dt;if(s.nx>0)return false;s.ok='';s.i++;if(s.i>=AR.p.rd)arCmp(s,s.pts[s.pl[0]]||0,s.pts[s.pl[1]]||0);return true},
  msg(s){return `Câu ${Math.min(s.i+1,AR.p.rd)}/${AR.p.rd} · ${arNm(s.pl[0])} ${s.pts[s.pl[0]]||0} · ${arNm(s.pl[1])} ${s.pts[s.pl[1]]||0}`},
  view(el,s,me){if(s.i>=AR.p.rd){el.innerHTML='';return}const q=stQ(s,s.i),lock=AR.lock&&Date.now()<AR.lock;
    el.innerHTML=`<div class="mq"><div class="st-m">${q.mode==='ink'?'🎨 Chọn MÀU MỰC':'📖 Chọn NGHĨA của chữ'}</div><div class="mq-q" style="color:${STC[q.c][1]}">${STC[q.w][0].toUpperCase()}</div>${s.ok?`<div class="mq-ok">✅ ${esc(arNm(s.ok))} nhanh hơn</div>`:''}
      <div class="mq-c">${q.ch.map(v=>`<button data-v="${v}" ${s.ok||s.win||lock?'disabled':''}><i class="st-d" style="background:${STC[v][1]}"></i>${STC[v][0]}</button>`).join('')}</div></div>`;
    el.querySelectorAll('[data-v]').forEach(x=>x.onclick=()=>{if(+x.dataset.v!==q.ans){AR.lock=Date.now()+1200;x.classList.add('bad');el.querySelectorAll('[data-v]').forEach(y=>y.disabled=true);setTimeout(()=>{AR.dirty=true;arPaint()},1250);return}arAct({v:q.ans,who:AR.local?s.pl[0]:undefined})})}});
/* 36. Phi tiêu */
arReg({k:'darts',n:'Phi tiêu',e:'🎯',cat:'action',cv:1,ar:1.15,desc:'Đến lượt bạn: tâm ngắm chạy ngang — chạm để chốt; rồi chạy dọc — chạm lần nữa để phóng. Hồng tâm 50 điểm, vòng ngoài ít dần. Mỗi lượt 3 phi tiêu, ai tổng điểm cao hơn sau các hiệp thì thắng.',
  dims:[{k:'rd',l:'Số hiệp',o:[[3,'3 hiệp'],[5,'5 hiệp']]},{k:'sp',l:'Tốc độ ngắm',o:[[1,'Chậm'],[1.6,'Vừa'],[2.4,'Nhanh']]}],init:(p,r,a,b)=>({pts:{},n:0,rd:0,hits:[],pl:[a,b],turn:a,win:''}),
  act(s,a,w){if(!arMy(s,w)||!(Math.abs(a.x)<=1.3&&Math.abs(a.y)<=1.3))return null;s=arCl(s);const d=Math.hypot(a.x,a.y),sc=d<.07?50:d<.14?25:d<=1?Math.max(1,10-Math.floor(d*10)):0;s.pts[w]=(s.pts[w]||0)+sc;s.hits.push({x:a.x,y:a.y,w,sc});s.n++;s.lastSc=sc;
    if(s.n>=3){s.n=0;s.hits=s.hits.slice(-3);if(w===s.pl[1]){s.rd++;if(s.rd>=AR.p.rd){arCmp(s,s.pts[s.pl[0]]||0,s.pts[s.pl[1]]||0);return s}}s.turn=arOth(s,w);s.hits=[]}return s},
  msg(s,me){return `${arNm(s.pl[0])} ${s.pts[s.pl[0]]||0} · ${arNm(s.pl[1])} ${s.pts[s.pl[1]]||0} · hiệp ${Math.min(s.rd+1,AR.p.rd)}/${AR.p.rd} — ${arMy(s,me)?`🎯 phi tiêu ${s.n+1}/3${s.lastSc!=null&&s.n?' (vừa được '+s.lastSc+')':''}`:'lượt '+arNm(s.turn)}`},
  ptr(t){if(t!=='down'||!AR.s||!arMy(AR.s,arMe()))return;const sp=AR.p.sp,T=performance.now()/1000;if(!AR.dz){AR.dz={x:Math.sin(T*2.2*sp)*1.15}}else{const x=AR.dz.x,y=Math.sin(T*2.7*sp+1)*1.15;AR.dz=null;arAct({x:x+(Math.random()-.5)*.05,y:y+(Math.random()-.5)*.05})}},
  paint(x,s,me,w,h,p){x.fillStyle='#2b2d42';x.fillRect(0,0,w,h);const cx=w/2,cy=w/2,R=w*.42;for(let k=10;k>=1;k--){x.fillStyle=k%2?'#f1faee':'#e63946';x.beginPath();x.arc(cx,cy,R*k/10,0,7);x.fill()}
    x.fillStyle='#2b9348';x.beginPath();x.arc(cx,cy,R*.14,0,7);x.fill();x.fillStyle='#e9c46a';x.beginPath();x.arc(cx,cy,R*.07,0,7);x.fill();
    x.font=`${w*.06}px "Apple Color Emoji","Segoe UI Emoji",sans-serif`;x.textAlign='center';x.textBaseline='middle';s.hits.forEach(q=>{x.fillText(q.w===s.pl[0]?'📍':'📌',cx+q.x*R,cy+q.y*R)});
    if(arMy(s,arMe())){const T=performance.now()/1000,ax=AR.dz?AR.dz.x:Math.sin(T*2.2*p.sp)*1.15,ay=AR.dz?Math.sin(T*2.7*p.sp+1)*1.15:null;x.strokeStyle='#4cc9f0';x.lineWidth=3;x.beginPath();x.moveTo(cx+ax*R,cy-R*1.15);x.lineTo(cx+ax*R,cy+R*1.15);x.stroke();
      if(ay!=null){x.beginPath();x.moveTo(cx-R*1.15,cy+ay*R);x.lineTo(cx+R*1.15,cy+ay*R);x.stroke()}x.fillStyle='#fff';x.font=`700 ${w*.045}px sans-serif`;x.fillText(AR.dz?'Chạm để PHÓNG':'Chạm để chốt hướng ngang',cx,h-w*.06)}}});
/* 37. Xếp tháp */
arReg({k:'stack',n:'Xếp tháp',e:'🏗️',cat:'action',cv:1,ar:1.4,desc:'Hai bạn thay nhau thả khối gỗ đang trượt qua lại lên đỉnh tháp. Phần thò ra ngoài bị cắt mất nên khối nhỏ dần. Thả trượt hẳn ra ngoài là thua. Thả khớp hoàn hảo được giữ nguyên bề rộng!',
  dims:[{k:'sp',l:'Tốc độ',o:[[1,'Chậm'],[1.5,'Vừa'],[2.2,'Nhanh']]}],init:(p,r,a,b)=>({t:[{x:20,w:60,by:''}],pl:[a,b],turn:a,win:'',k:0}),
  act(s,a,w){if(!arMy(s,w)||typeof a.x!=='number')return null;s=arCl(s);const top=s.t[s.t.length-1],cw=top.w;let L=Math.max(a.x,top.x),R=Math.min(a.x+cw,top.x+top.w);s.k++;
    if(R<=L){s.miss={x:a.x,w:cw};arWin(s,arOth(s,w));return s}if(Math.abs(a.x-top.x)<1.6){L=top.x;R=top.x+top.w;s.perf=s.k}s.t.push({x:L,w:R-L,by:w});s.turn=arOth(s,w);return s},
  ptr(t){if(t!=='down'||!AR.s||!arMy(AR.s,arMe()))return;const s=AR.s,top=s.t[s.t.length-1];arAct({x:stX(s,top.w)})},
  msg(s,me){return `Tháp cao ${s.t.length-1} tầng — ${arMy(s,me)?'👉 chạm để thả!':'lượt '+arNm(s.turn)}`},
  paint(x,s,me,w,h){const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#bde0fe');g.addColorStop(1,'#fff0f6');x.fillStyle=g;x.fillRect(0,0,w,h);const bh=h/18,base=h-bh*2,off=Math.max(0,s.t.length-10)*bh,X=v=>v/100*w;
    s.t.forEach((b,i)=>{x.fillStyle=!b.by?'#6c584c':b.by===s.pl[0]?'#3a86ff':'#ff4d6d';x.fillRect(X(b.x),base-i*bh+off,X(b.w),bh-2)});const top=s.t[s.t.length-1];
    if(s.miss){x.fillStyle='rgba(0,0,0,.35)';x.fillRect(X(s.miss.x),base-s.t.length*bh+off,X(s.miss.w),bh-2)}
    else if(!s.win&&arMy(s,arMe())){x.fillStyle=s.turn===s.pl[0]?'#3a86ff':'#ff4d6d';x.globalAlpha=.85;x.fillRect(X(stX(s,top.w)),base-s.t.length*bh+off-bh*.6,X(top.w),bh-2);x.globalAlpha=1}
    if(s.perf===s.k&&!s.win){x.fillStyle='#2b9348';x.font=`800 ${w*.07}px sans-serif`;x.textAlign='center';x.fillText('✨ HOÀN HẢO!',w/2,h*.15)}}});
function stX(s,cw){const sp=AR.p.sp*(1+s.t.length*.04),T=performance.now()/1000*sp,ph=(T%2)/2,tri=ph<.5?ph*2:2-ph*2;return tri*(100-cw)}
/* 38. Đua 2048 */
function g48Mv(b,d){const L=[];for(let k=0;k<4;k++){const idx=[0,1,2,3].map(j=>d==='l'?k*4+j:d==='r'?k*4+3-j:d==='u'?j*4+k:(3-j)*4+k);L.push(idx)}let ch=false,sc=0;const o=b.slice();
  L.forEach(idx=>{const v=idx.map(i=>o[i]).filter(Boolean),r=[];for(let i=0;i<v.length;i++){if(v[i]===v[i+1]){r.push(v[i]*2);sc+=v[i]*2;i++}else r.push(v[i])}while(r.length<4)r.push(0);idx.forEach((i,j)=>{if(o[i]!==r[j])ch=true;o[i]=r[j]})});return ch?{b:o,sc}:null}
function g48Add(b){const E=b.map((v,i)=>v?-1:i).filter(i=>i>=0);if(E.length)b[E[Math.floor(Math.random()*E.length)]]=Math.random()<.9?2:4}
arReg({k:'g2048',n:'Đua 2048',e:'🔢',cat:'action',online:1,rt:1,desc:'Mỗi người một bảng 2048 riêng (khởi đầu giống nhau). Vuốt để dồn ô, hai ô cùng số nhập làm một. Ai đạt ô mục tiêu trước thắng; hết giờ thì so điểm.',
  dims:[{k:'tg',l:'Mục tiêu',o:[[256,'Ô 256'],[512,'Ô 512'],[1024,'Ô 1024']]},{k:'tm',l:'Thời gian',o:[[120,'2 phút'],[180,'3 phút'],[300,'5 phút']]}],
  init:(p,r,a,b)=>{const B=Array(16).fill(0),i=Math.floor(r()*16);let j=Math.floor(r()*15);if(j>=i)j++;B[i]=2;B[j]=2;return {b:{[a]:B.slice(),[b]:B.slice()},sc:{},tl:p.tm,pl:[a,b],win:''}},
  act(s,a,w){if(s.win||!'udlr'.includes(a.d))return null;const r=g48Mv(s.b[w],a.d);if(!r)return null;s=arCl(s);g48Add(r.b);s.b[w]=r.b;s.sc[w]=(s.sc[w]||0)+r.sc;if(r.b.some(v=>v>=AR.p.tg))arWin(s,w);return s},
  tick(s,dt){const a=Math.ceil(s.tl);s.tl-=dt;if(s.tl<=0){arCmp(s,s.sc[s.pl[0]]||0,s.sc[s.pl[1]]||0);return true}return Math.ceil(s.tl)!==a},
  key(k){if(KD[k]){arAct({d:KD[k]});return true}},
  msg(s){return `⏱️ ${Math.max(0,Math.ceil(s.tl))}s · ${arNm(s.pl[0])} ${s.sc[s.pl[0]]||0} · ${arNm(s.pl[1])} ${s.sc[s.pl[1]]||0}`},
  view(el,s,me){const o=arOth(s,me),mx=b=>Math.max(...b),cell=v=>`<i class="t${Math.min(v,4096)}">${v||''}</i>`;
    el.innerHTML=`<div class="g48">${s.b[me].map(cell).join('')}</div><div class="row" style="gap:10px;align-items:center;justify-content:center"><span class="sm">${esc(arNm(o))}: ô lớn nhất <b>${mx(s.b[o])}</b></span><div class="g48 mini">${s.b[o].map(cell).join('')}</div></div><div class="mu sm">Vuốt trên bảng · mục tiêu ô ${AR.p.tg}</div>`;
    arSwipe(el,d=>arAct({d}))}});
