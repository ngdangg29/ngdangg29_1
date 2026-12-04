/* ================= 4.24 (C): 9 trò tốc độ & hành động MỚI =================
   Bắt cặp nhanh · Đếm nhanh · Đập chuột · Bắn bi · Golf mini · Bowling · Đua xe né vật cản · Chim vỗ cánh · Hứng quà */
const fr4=x=>{const v=Math.sin(x)*43758.5453;return v-Math.floor(v)};
/* vật lý bi tròn (va chạm đàn hồi, ma sát, nảy tường) */
function phBalls(B,dt,W,H,fr){const st=4,h=dt/st;for(let k=0;k<st;k++){B.forEach(b=>{if(b.gone)return;b.x+=b.vx*h;b.y+=b.vy*h;const f=Math.exp(-fr*h);b.vx*=f;b.vy*=f;
    if(b.x<b.r){b.x=b.r;b.vx=Math.abs(b.vx)*.8}if(b.x>W-b.r){b.x=W-b.r;b.vx=-Math.abs(b.vx)*.8}if(b.y<b.r){b.y=b.r;b.vy=Math.abs(b.vy)*.8}if(b.y>H-b.r){b.y=H-b.r;b.vy=-Math.abs(b.vy)*.8}});
  for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],c=B[j];if(a.gone||c.gone)continue;const dx=c.x-a.x,dy=c.y-a.y,d=Math.hypot(dx,dy),m=a.r+c.r;if(d>0&&d<m){const nx=dx/d,ny=dy/d,ov=(m-d)/2;a.x-=nx*ov;a.y-=ny*ov;c.x+=nx*ov;c.y+=ny*ov;const rv=(c.vx-a.vx)*nx+(c.vy-a.vy)*ny;if(rv<0){const im=-rv*.95;a.vx-=im*nx;a.vy-=im*ny;c.vx+=im*nx;c.vy+=im*ny}}}}}
const phStill=B=>B.every(b=>b.gone||Math.hypot(b.vx,b.vy)<.02);
/* kéo–thả để ngắm bắn (dùng chung cho bắn bi, golf) */
function aimPtr(t,p,H,ok){if(!ok){AR.aim=null;return}const P={x:p.x,y:p.y*H};if(t==='down')AR.aim={s:P,e:P};else if(t==='move'&&AR.aim)AR.aim.e=P;else if(t==='up'&&AR.aim){const dx=AR.aim.s.x-P.x,dy=AR.aim.s.y-P.y,L=Math.hypot(dx,dy);AR.aim=null;if(L<.03)return;const sp=Math.min(L,.4)/.4*2.6;arAct({vx:dx/L*sp,vy:dy/L*sp})}}
function aimDraw(x,w,from,col){if(!AR.aim)return;const a=AR.aim,dx=a.s.x-a.e.x,dy=a.s.y-a.e.y,L=Math.min(Math.hypot(dx,dy),.4);if(L<.01)return;const k=L/Math.hypot(dx,dy);x.strokeStyle=col;x.lineWidth=w*.008;x.setLineDash([w*.02,w*.015]);x.beginPath();x.moveTo(from.x*w,from.y*w);x.lineTo((from.x+dx*k*1.4)*w,(from.y+dy*k*1.4)*w);x.stroke();x.setLineDash([]);
  x.fillStyle='rgba(255,255,255,.85)';x.font=`700 ${w*.04}px sans-serif`;x.textAlign='center';x.fillText('Lực '+Math.round(L/.4*100)+'%',from.x*w,from.y*w+w*.09)}
const emo4=(x,e,cx,cy,sz)=>{x.font=`${sz}px "Apple Color Emoji","Segoe UI Emoji",sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(e,cx,cy)};

/* 1. Bắt cặp nhanh */
const SNP=['🍓','🍋','🍇','🍑','🥝','🍒'];
arReg({k:'snap',n:'Bắt cặp nhanh',e:'🃏',cat:'speed',rt:1,desc:'Các lá hình lật liên tục giữa bàn. Khi lá MỚI giống hệt lá NGAY TRƯỚC — bấm “BẮT!” thật nhanh: ai bấm trước được 1 điểm. Bấm nhầm khi hai lá khác nhau bị trừ 1 điểm. Ai đạt mốc trước thắng.',
  dims:[{k:'sp',l:'Tốc độ lật',o:[[1.3,'Chậm'],[1,'Vừa'],[.75,'Nhanh']]},{k:'g',l:'Mốc thắng',o:[[5,'5 điểm'],[8,'8 điểm']]}],init:(p,r,a,b)=>({cur:-1,prev:-1,nt:1.8,ok:0,pts:{},pl:[a,b],win:'',last:''}),
  act(s,a,w){if(s.win||!s.pl.includes(w)||s.cur<0)return null;s=arCl(s);if(s.ok&&s.cur===s.prev){s.pts[w]=(s.pts[w]||0)+1;s.ok=0;s.last=`⚡ ${arNm(w)} bắt được!`;if(s.pts[w]>=AR.p.g)arWin(s,w)}else{s.pts[w]=Math.max(0,(s.pts[w]||0)-1);s.last=`❌ ${arNm(w)} bấm nhầm −1`}return s},
  tick(s,dt){s.nt-=dt;if(s.nt>0)return false;s.prev=s.cur;s.cur=s.cur>=0&&Math.random()<.3?s.cur:Math.floor(Math.random()*6);s.nt=AR.p.sp;s.ok=1;s.last='';return true},
  msg(s){return `${arNm(s.pl[0])} ${s.pts[s.pl[0]]||0} · ${arNm(s.pl[1])} ${s.pts[s.pl[1]]||0} / ${AR.p.g}${s.last?' — '+s.last:''}`},
  view(el,s,me){el.innerHTML=`<div class="snp"><div class="snp-c"><span class="pv">${s.prev>=0?SNP[s.prev]:'❔'}</span><span class="cu">${s.cur>=0?SNP[s.cur]:'❔'}</span></div><button class="tp-b" id="snB">👋 BẮT!</button></div>`;
    el.querySelector('#snB').addEventListener('pointerdown',e=>{e.preventDefault();arAct({h:1});try{navigator.vibrate&&navigator.vibrate(8)}catch(z){}})}});

/* 2. Đếm nhanh */
const CNE=['🍎','🍌','🍇','🍓','🥕','🌽','🍄','🌸','⭐','🐟'];
function cnSet(s,R){R=R||Math.random;const T=[...Array(10).keys()];for(let i=9;i>0;i--){const j=Math.floor(R()*(i+1));[T[i],T[j]]=[T[j],T[i]]}const U=T.slice(0,4);s.g=[...Array(30)].map(()=>U[Math.floor(R()*4)]);s.tg=U[0];const c=s.g.filter(v=>v===s.tg).length,O=new Set([c]);
  while(O.size<4){const d=c+[-3,-2,-1,1,2,3][Math.floor(R()*6)];if(d>=0)O.add(d)}s.op=[...O].sort((a,b)=>a-b);s.ok=s.op.indexOf(c);s.ans={};s.t=12;s.rv=0}
arReg({k:'count',n:'Đếm nhanh',e:'🔍',cat:'speed',rt:1,desc:'Một bảng đầy hình lộn xộn hiện ra cùng câu hỏi “có bao nhiêu 🍎?”. Đếm thật nhanh và chọn đáp án: ai đúng trước được 1 điểm. Chọn sai thì mất quyền trả lời câu đó.',
  dims:[{k:'n',l:'Số vòng',o:[[5,'5 vòng'],[7,'7 vòng'],[10,'10 vòng']]}],init:(p,r,a,b)=>{const s={i:0,pts:{},pl:[a,b],win:'',last:''};cnSet(s,r);return s},
  act(s,a,w){if(s.win||s.rv>0||!s.pl.includes(w)||s.ans[w]!=null||!(a.o>=0&&a.o<4))return null;s=arCl(s);s.ans[w]=a.o;if(a.o===s.ok){s.pts[w]=(s.pts[w]||0)+1;s.last=`⚡ ${arNm(w)} đếm đúng: ${s.op[s.ok]}`;s.rv=2}else if(s.pl.every(x=>s.ans[x]!=null)){s.last=`Cả hai đều sai — đáp án ${s.op[s.ok]}`;s.rv=2}return s},
  tick(s,dt){if(s.rv>0){s.rv-=dt;if(s.rv<=0){s.i++;if(s.i>=AR.p.n){arCmp(s,s.pts[s.pl[0]]||0,s.pts[s.pl[1]]||0);return true}cnSet(s);s.last='';return true}return false}const a=Math.ceil(s.t);s.t-=dt;if(s.t<=0){s.last=`⌛ Hết giờ — đáp án ${s.op[s.ok]}`;s.rv=2;return true}return Math.ceil(s.t)!==a},
  msg(s){return `Vòng ${Math.min(s.i+1,AR.p.n)}/${AR.p.n} · ${arNm(s.pl[0])} ${s.pts[s.pl[0]]||0} · ${arNm(s.pl[1])} ${s.pts[s.pl[1]]||0}${s.rv>0?'':' · ⏱️ '+Math.max(0,Math.ceil(s.t))+'s'}${s.last?' — '+s.last:''}`},
  view(el,s,me){const my=s.ans[me],rv=s.rv>0||s.win;el.innerHTML=`<div class="cnt"><div class="hq-q">Có bao nhiêu ${CNE[s.tg]}?</div><div class="cnt-g">${s.g.map(v=>`<span>${CNE[v]}</span>`).join('')}</div>
    <div class="hq-o">${s.op.map((o,i)=>`<button class="btn ${rv&&i===s.ok?'ok':my===i?(i===s.ok?'ok':'bad'):'ghost'}" data-o="${i}" ${my!=null||rv?'disabled':''}>${o}</button>`).join('')}</div></div>`;
    el.querySelectorAll('[data-o]').forEach(x=>x.addEventListener('pointerdown',e=>{e.preventDefault();arAct({o:+x.dataset.o})}))}});

/* 3. Đập chuột */
arReg({k:'mole',n:'Đập chuột',e:'🐹',cat:'speed',rt:1,desc:'Chuột chũi thò lên từ 9 cái hang — cả hai cùng thấy một bảng. Ai đập trúng trước được +1. Coi chừng 💣: đập trúng bom bị −2! Hết giờ, ai nhiều điểm hơn thắng.',
  dims:[{k:'sp',l:'Tốc độ',o:[[1.25,'Chậm'],[1,'Vừa'],[.75,'Nhanh']]},{k:'T',l:'Thời gian',o:[[30,'30 giây'],[45,'45 giây']]}],init:(p,r,a,b)=>({m:[],T:p.T,nt:1.2,id:0,pts:{},pl:[a,b],win:'',last:''}),
  act(s,a,w){if(s.win||!s.pl.includes(w))return null;const i=s.m.findIndex(x=>x.h===a.h);if(i<0)return null;s=arCl(s);const x=s.m.splice(i,1)[0];s.pts[w]=(s.pts[w]||0)+(x.k==='m'?1:-2);s.last=x.k==='m'?`🔨 ${arNm(w)} +1`:`💥 ${arNm(w)} đập trúng bom −2`;return s},
  tick(s,dt){const a=Math.ceil(s.T);s.T-=dt;let ch=Math.ceil(s.T)!==a;s.nt-=dt;if(s.nt<=0){const fr=[...Array(9).keys()].filter(h=>!s.m.some(x=>x.h===h));if(fr.length){s.m.push({h:fr[Math.floor(Math.random()*fr.length)],k:Math.random()<.18?'b':'m',l:1.15*AR.p.sp,id:++s.id});ch=true}s.nt=(.42+Math.random()*.5)*AR.p.sp}
    s.m.forEach(x=>x.l-=dt);const n=s.m.length;s.m=s.m.filter(x=>x.l>0);if(s.m.length!==n)ch=true;if(s.T<=0){arCmp(s,s.pts[s.pl[0]]||0,s.pts[s.pl[1]]||0);ch=true}return ch},
  msg(s){return `⏱️ ${Math.max(0,Math.ceil(s.T))}s · ${arNm(s.pl[0])} ${s.pts[s.pl[0]]||0} · ${arNm(s.pl[1])} ${s.pts[s.pl[1]]||0}${s.last?' — '+s.last:''}`},
  view(el,s){el.innerHTML=`<div class="mol">${[...Array(9)].map((_,h)=>{const x=s.m.find(q=>q.h===h);return `<button data-h="${h}" class="${x?'up '+x.k:''}"><span>${x?(x.k==='m'?'🐹':'💣'):''}</span></button>`}).join('')}</div>`;
    el.querySelectorAll('[data-h]').forEach(x=>x.addEventListener('pointerdown',e=>{e.preventDefault();if(x.classList.contains('up'))arAct({h:+x.dataset.h})}))}});

/* 4. Bắn bi */
const BI={cx:.5,cy:.55,R:.3,H:1.25,sx:.5,sy:1.12};
arReg({k:'bi',n:'Bắn bi',e:'🔵',cat:'action',cv:1,ar:1.25,desc:'Trò bắn bi tuổi thơ: trong vòng tròn có 7 viên bi. Đến lượt, kéo ngược từ viên bi cái rồi thả tay để búng (kéo càng xa càng mạnh). Bi nào bị đẩy văng ra khỏi vòng tròn được tính 1 điểm cho người bắn. Hết bi hoặc hết lượt bắn, ai nhiều điểm hơn thắng.',
  dims:[{k:'lim',l:'Lượt bắn mỗi người',o:[[4,'4 lượt'],[6,'6 lượt']]}],init:(p,r,a,b)=>{const T=[[.5,.55]];for(let k=0;k<6;k++)T.push([.5+Math.cos(k*Math.PI/3)*.085,.55+Math.sin(k*Math.PI/3)*.085]);return {bs:T.map(([x,y])=>({x,y,vx:0,vy:0,r:.028,k:'t'})),pts:{},n:{},mov:0,pl:[a,b],turn:a,win:'',last:''}},
  act(s,a,w){if(!arMy(s,w)||s.mov||!isFinite(a.vx)||!isFinite(a.vy)||Math.hypot(a.vx,a.vy)>2.7)return null;s=arCl(s);s.bs.push({x:BI.sx,y:BI.sy,vx:a.vx,vy:a.vy,r:.034,k:'s'});s.mov=1;s.last='';return s},
  tick(s,dt){if(!s.mov)return false;phBalls(s.bs,dt,1,BI.H,1.25);let got=0;s.bs.forEach(b=>{if(b.k==='t'&&!b.gone&&Math.hypot(b.x-BI.cx,b.y-BI.cy)>BI.R){b.gone=1;got++}});if(got){s.pts[s.turn]=(s.pts[s.turn]||0)+got;s.last=`🎯 ${arNm(s.turn)} +${got}`}
    if(phStill(s.bs)){s.bs=s.bs.filter(b=>b.k==='t'&&!b.gone).map(b=>({...b,vx:0,vy:0}));s.mov=0;const w=s.turn;s.n[w]=(s.n[w]||0)+1;const o=arOth(s,w);
      if(!s.bs.length||s.pl.every(x=>(s.n[x]||0)>=AR.p.lim))arCmp(s,s.pts[s.pl[0]]||0,s.pts[s.pl[1]]||0);else s.turn=o;return true}return 'fast'},
  msg(s,me){return `${arNm(s.pl[0])} ${s.pts[s.pl[0]]||0} · ${arNm(s.pl[1])} ${s.pts[s.pl[1]]||0} — ${s.mov?'🌀 bi đang lăn…':arMy(s,me)?`👉 kéo ngược rồi thả để búng (lượt ${(s.n[me]||0)+1}/${AR.p.lim})`:'lượt '+arNm(s.turn)}${s.last?' · '+s.last:''}`},
  ptr(t,p){const s=AR.s;aimPtr(t,p,BI.H,s&&!s.win&&!s.mov&&arMy(s,arMe()))},
  paint(x,s,me,w,h){x.fillStyle='#e9d8a6';x.fillRect(0,0,w,h);x.strokeStyle='#bb9457';x.lineWidth=w*.008;x.beginPath();x.arc(BI.cx*w,BI.cy*w,BI.R*w,0,7);x.stroke();x.setLineDash([w*.015,w*.015]);x.beginPath();x.moveTo(w*.1,BI.sy*w+w*.05);x.lineTo(w*.9,BI.sy*w+w*.05);x.stroke();x.setLineDash([]);
    const C=['#e63946','#4361ee'];s.bs.forEach(b=>{if(b.gone)return;const g=x.createRadialGradient((b.x-b.r*.3)*w,(b.y-b.r*.3)*w,b.r*w*.1,b.x*w,b.y*w,b.r*w);g.addColorStop(0,'#fff');g.addColorStop(1,b.k==='s'?C[s.pl.indexOf(s.turn)]:'#7fb7be');x.fillStyle=g;x.beginPath();x.arc(b.x*w,b.y*w,b.r*w,0,7);x.fill()});
    if(!s.mov&&!s.win){const g=x.createRadialGradient(BI.sx*w,BI.sy*w,1,BI.sx*w,BI.sy*w,.034*w);g.addColorStop(0,'#fff');g.addColorStop(1,C[s.pl.indexOf(s.turn)]);x.fillStyle=g;x.beginPath();x.arc(BI.sx*w,BI.sy*w,.034*w,0,7);x.fill();aimDraw(x,w,{x:BI.sx,y:BI.sy},'#2b2d42')}}});

/* 5. Golf mini */
function gfCourse(r){const W=[];let k=0;while(W.length<3&&k++<60){const ww=.25+r()*.3,x=r()*(1-ww),y=.5+r()*.6;if(W.some(q=>Math.abs(q.y-y)<.13))continue;W.push({x,y,w:ww,h:.045})}return {W,cup:{x:.2+r()*.6,y:.18+r()*.15}}}
function gfStep(B,c,dt){const st=4,h=dt/st,r=.025;for(let k=0;k<st;k++){B.x+=B.vx*h;B.y+=B.vy*h;const f=Math.exp(-1.25*h);B.vx*=f;B.vy*=f;
  if(B.x<r){B.x=r;B.vx=Math.abs(B.vx)*.8}if(B.x>1-r){B.x=1-r;B.vx=-Math.abs(B.vx)*.8}if(B.y<r){B.y=r;B.vy=Math.abs(B.vy)*.8}if(B.y>1.5-r){B.y=1.5-r;B.vy=-Math.abs(B.vy)*.8}
  c.W.forEach(q=>{const px=Math.max(q.x,Math.min(B.x,q.x+q.w)),py=Math.max(q.y,Math.min(B.y,q.y+q.h)),dx=B.x-px,dy=B.y-py,d=Math.hypot(dx,dy);if(d<r){const nx=d?dx/d:0,ny=d?dy/d:(B.vy>0?-1:1);B.x=px+nx*r;B.y=py+ny*r;const vn=B.vx*nx+B.vy*ny;if(vn<0){B.vx-=1.8*vn*nx;B.vy-=1.8*vn*ny}}});
  if(Math.hypot(B.x-c.cup.x,B.y-c.cup.y)<.03&&Math.hypot(B.vx,B.vy)<1.6){B.in=1;B.x=c.cup.x;B.y=c.cup.y;B.vx=B.vy=0;return}}}
arReg({k:'golf',n:'Golf mini',e:'⛳',cat:'action',cv:1,ar:1.5,desc:'Mỗi lỗ golf có tường chắn ngẫu nhiên. Đến lượt, kéo ngược từ quả bóng của mình rồi thả để đánh; bóng nảy khi chạm tường và chỉ rơi xuống lỗ khi lăn đủ chậm. Hai bạn đánh xen kẽ. Sau các lỗ, ai tổng số gậy ÍT hơn thắng (tối đa 7 gậy mỗi lỗ).',
  dims:[{k:'n',l:'Số lỗ',o:[[3,'3 lỗ'],[5,'5 lỗ']]}],init:(p,r,a,b)=>({hn:0,sd:Math.floor(r()*1e9),c:gfCourse(r),b:{[a]:{x:.44,y:1.38,vx:0,vy:0,in:0},[b]:{x:.56,y:1.38,vx:0,vy:0,in:0}},k:{},tot:{},pl:[a,b],turn:a,mov:0,win:''}),
  act(s,a,w){if(!arMy(s,w)||s.mov||s.b[w].in||!isFinite(a.vx)||!isFinite(a.vy)||Math.hypot(a.vx,a.vy)>2.7)return null;s=arCl(s);Object.assign(s.b[w],{vx:a.vx,vy:a.vy});s.k[w]=(s.k[w]||0)+1;s.mov=1;return s},
  tick(s,dt){if(!s.mov)return false;const w=s.turn,B=s.b[w];gfStep(B,s.c,dt);if(!B.in&&Math.hypot(B.vx,B.vy)>=.02)return 'fast';B.vx=B.vy=0;s.mov=0;if(!B.in&&s.k[w]>=7){B.in=1;B.x=s.c.cup.x;B.y=s.c.cup.y}const o=arOth(s,w);
    if(s.b[o].in&&B.in){s.pl.forEach(x=>s.tot[x]=(s.tot[x]||0)+(s.k[x]||0));s.hn++;if(s.hn>=AR.p.n){arCmp(s,-(s.tot[s.pl[0]]||0),-(s.tot[s.pl[1]]||0));return true}
      s.c=gfCourse(seeded(s.sd+s.hn*7919));s.b={[s.pl[0]]:{x:.44,y:1.38,vx:0,vy:0,in:0},[s.pl[1]]:{x:.56,y:1.38,vx:0,vy:0,in:0}};s.k={};s.turn=s.pl[s.hn%2];return true}
    s.turn=s.b[o].in?w:o;return true},
  msg(s,me){return `Lỗ ${Math.min(s.hn+1,AR.p.n)}/${AR.p.n} · gậy lỗ này: ${arNm(s.pl[0])} ${s.k[s.pl[0]]||0}, ${arNm(s.pl[1])} ${s.k[s.pl[1]]||0} · tổng ${s.tot[s.pl[0]]||0}–${s.tot[s.pl[1]]||0} — ${s.mov?'⛳ bóng đang lăn…':arMy(s,me)?'👉 kéo ngược từ bóng của bạn rồi thả':'lượt '+arNm(s.turn)}`},
  ptr(t,p){const s=AR.s;aimPtr(t,p,1.5,s&&!s.win&&!s.mov&&arMy(s,arMe()))},
  paint(x,s,me,w,h){x.fillStyle='#74c69d';x.fillRect(0,0,w,h);for(let i=0;i<15;i++){x.fillStyle=i%2?'rgba(255,255,255,.05)':'rgba(0,0,0,.03)';x.fillRect(0,i*h/15,w,h/15)}
    x.fillStyle='#6c584c';s.c.W.forEach(q=>{x.fillRect(q.x*w,q.y*w,q.w*w,q.h*w)});x.fillStyle='#1b4332';x.beginPath();x.arc(s.c.cup.x*w,s.c.cup.y*w,.03*w,0,7);x.fill();emo4(x,'🚩',s.c.cup.x*w+w*.02,s.c.cup.y*w-w*.04,w*.06);
    const C=['#ffffff','#ffd166'];s.pl.forEach((pw,i)=>{const B=s.b[pw];if(B.in)return;x.fillStyle=C[i];x.strokeStyle=i?'#e85d04':'#e0446c';x.lineWidth=w*.006;x.beginPath();x.arc(B.x*w,B.y*w,.025*w,0,7);x.fill();x.stroke()});
    if(!s.mov&&!s.win&&arMy(s,arMe())){const B=s.b[arMe()];aimDraw(x,w,B,'#1b4332')}}});

/* 6. Bowling */
const BW_P=[[.35,.22],[.45,.22],[.55,.22],[.65,.22],[.4,.29],[.5,.29],[.6,.29],[.45,.36],[.55,.36],[.5,.43]],BW_SP=1.25;
arReg({k:'bowl',n:'Bowling',e:'🎳',cat:'action',cv:1,ar:1.6,desc:'Chạm lần 1 để chốt vị trí thả bóng (đang chạy ngang), chạm lần 2 để chốt góc lăn. Ki đổ có thể làm đổ dây chuyền! Mỗi lượt 2 lần lăn: đổ hết 10 ki ngay lần đầu (Strike) +5 điểm thưởng, đổ hết trong 2 lần (Spare) +3. Sau các lượt, ai nhiều điểm hơn thắng.',
  dims:[{k:'fr',l:'Số lượt',o:[[3,'3 lượt'],[5,'5 lượt']]}],init:(p,r,a,b)=>({fr:0,ro:0,up:Array(10).fill(1),pts:{},an:null,pl:[a,b],turn:a,win:'',last:''}),
  act(s,a,w){if(!arMy(s,w)||s.an||!(a.x>=.15&&a.x<=.85)||!(Math.abs(a.a)<=.32))return null;s=arCl(s);const dx=Math.sin(a.a),dy=-Math.cos(a.a),sx=a.x,sy=1.45,F=new Map();
    BW_P.forEach(([px,py],i)=>{if(!s.up[i])return;const t=(px-sx)*dx+(py-sy)*dy;if(t<=0)return;const cx=sx+dx*t;if(cx<.12||cx>.88)return;const perp=Math.abs((px-sx)*dy-(py-sy)*dx);if(perp<.068)F.set(i,t/BW_SP)});
    const Q=[...F.keys()];while(Q.length){const i=Q.shift();BW_P.forEach(([px,py],j)=>{if(!s.up[j]||F.has(j))return;const d=Math.hypot(px-BW_P[i][0],py-BW_P[i][1]);if(d<.13&&py<=BW_P[i][1]+.01&&Math.random()<.58){F.set(j,F.get(i)+.12);Q.push(j)}})}
    s.an={x:sx,a:a.a,t:0,F:[...F.entries()]};s.last='';return s},
  tick(s,dt){if(!s.an)return false;s.an.t+=dt;if(s.an.t<1.7)return false;const w=s.turn,k=s.an.F.length;s.an.F.forEach(([i])=>s.up[i]=0);let pt=k;const all=!s.up.some(Boolean);
    if(all&&s.ro===0){pt+=5;s.last=`🎉 STRIKE! ${arNm(w)} +${pt}`}else if(all){pt+=3;s.last=`✨ SPARE! ${arNm(w)} +${k}+3`}else s.last=`${arNm(w)} đổ ${k} ki`;s.pts[w]=(s.pts[w]||0)+pt;s.an=null;
    if(s.ro===0&&!all){s.ro=1;return true}s.ro=0;s.up=Array(10).fill(1);if(w===s.pl[1])s.fr++;if(s.fr>=AR.p.fr){arCmp(s,s.pts[s.pl[0]]||0,s.pts[s.pl[1]]||0);return true}s.turn=arOth(s,w);return true},
  msg(s,me){return `Lượt ${Math.min(s.fr+1,AR.p.fr)}/${AR.p.fr} · ${arNm(s.pl[0])} ${s.pts[s.pl[0]]||0} · ${arNm(s.pl[1])} ${s.pts[s.pl[1]]||0} — ${s.an?'🎳 …':arMy(s,me)?`👉 lần lăn ${s.ro+1}/2: chạm để chốt ${AR.bw&&AR.bw.st?'GÓC':'VỊ TRÍ'}`:'lượt '+arNm(s.turn)}${s.last?' · '+s.last:''}`},
  ptr(t){const s=AR.s;if(t!=='down'||!s||s.win||s.an||!arMy(s,arMe()))return;const T=performance.now()/1000;if(!AR.bw||!AR.bw.st){AR.bw={st:1,x:.5+.3*Math.sin(T*2.2)}}else{const a=.28*Math.sin(T*2.6),bx=AR.bw.x;AR.bw=null;arAct({x:bx,a})}},
  paint(x,s,me,w,h,p,el){x.fillStyle='#3d2c2e';x.fillRect(0,0,w,h);x.fillStyle='#e9c46a';x.fillRect(w*.12,0,w*.76,h);x.fillStyle='rgba(0,0,0,.08)';for(let i=0;i<12;i++)x.fillRect(w*(.12+i*.0633),0,1,h);x.fillStyle='#2b2d42';x.fillRect(w*.08,0,w*.04,h);x.fillRect(w*.88,0,w*.04,h);
    const tt=s.an?(AR.host?s.an.t:s.an.t+(el||0)):0,fall=new Map((s.an?s.an.F:[]));
    BW_P.forEach(([px,py],i)=>{if(!s.up[i])return;const ft=fall.get(i),down=ft!=null&&tt>=ft;x.save();x.translate(px*w,py*w);if(down){x.rotate(1.2);x.globalAlpha=.55}x.fillStyle='#fff';x.beginPath();x.ellipse(0,0,w*.022,w*.03,0,0,7);x.fill();x.fillStyle='#e63946';x.fillRect(-w*.022,-w*.006,w*.044,w*.008);x.restore()});
    const T=performance.now()/1000;let bx=null,by=1.45;if(s.an){const d=Math.min(tt*BW_SP,1.6);bx=s.an.x+Math.sin(s.an.a)*d;by=1.45-Math.cos(s.an.a)*d}else if(arMy(s,arMe())&&!s.win){bx=AR.bw&&AR.bw.st?AR.bw.x:.5+.3*Math.sin(T*2.2);if(AR.bw&&AR.bw.st){const a=.28*Math.sin(T*2.6);x.strokeStyle='#e0446c';x.lineWidth=w*.008;x.setLineDash([w*.02,w*.02]);x.beginPath();x.moveTo(bx*w,1.45*w);x.lineTo((bx+Math.sin(a)*.6)*w,(1.45-Math.cos(a)*.6)*w);x.stroke();x.setLineDash([])}}
    if(bx!=null&&by>-.05){const g=x.createRadialGradient((bx-.012)*w,(by-.012)*w,2,bx*w,by*w,.045*w);g.addColorStop(0,'#9d8df1');g.addColorStop(1,'#3a0ca3');x.fillStyle=g;x.beginPath();x.arc(bx*w,by*w,.045*w,0,7);x.fill()}}});

/* 7. Đua xe né vật cản */
function rcObs(sd,i){const u=fr4(sd*.0137+i*12.9898),L=[Math.floor(u*3)];if(fr4(u*91.7+i)<.35)L.push((L[0]+1+Math.floor(fr4(u*7.1)*2))%3);return {d:2.2+i*.72,L}}
arReg({k:'race',n:'Đua xe né vật cản',e:'🏎️',cat:'action',cv:1,ar:1.3,desc:'Mỗi người lái một chiếc xe trên làn đường riêng (bên trái/phải), vật cản xuất hiện giống hệt nhau. Chạm vào làn trên phần đường của bạn (hoặc phím ←/→) để chuyển làn. Xe chạy nhanh dần — ai đâm vào vật cản trước thì thua!',
  dims:[],init:(p,r,a,b)=>({dist:0,v:.8,ln:{[a]:1,[b]:1},al:{[a]:1,[b]:1},sd:Math.floor(r()*1e6),t:0,cd:2.5,pl:[a,b],win:''}),
  act(){return null},
  tick(s,dt,inp){if(s.cd>0){s.cd-=dt;return 'fast'}s.t+=dt;s.v=Math.min(2.4,.8+s.t*.045);s.dist+=s.v*dt;s.pl.forEach(w=>{const q=inp[w];if(q!=null&&q>=0&&q<=2)s.ln[w]=q|0});
    const i0=Math.max(0,Math.floor((s.dist-2.2)/.72)-1);for(let i=i0;i<i0+3;i++){const o=rcObs(s.sd,i);if(Math.abs(o.d-s.dist)<.07)s.pl.forEach(w=>{if(s.al[w]&&o.L.includes(s.ln[w]))s.al[w]=0})}
    const dead=s.pl.filter(w=>!s.al[w]);if(dead.length===2)arWin(s,'draw');else if(dead.length)arWin(s,arOth(s,dead[0]));return 'fast'},
  msg(s){return s.cd>0?`⏱️ Chuẩn bị… ${Math.ceil(s.cd)}`:`🏁 ${Math.round(s.dist*40)} m · tốc độ ${Math.round(s.v*60)} km/h`},
  ptr(t,p){const s=AR.s;if(t!=='down'||!s)return;const sd=s.pl.indexOf(arMe());if(sd<0)return;const rel=(p.x-sd*.5)/.5;if(rel<0||rel>1)return;AR.inp=Math.min(2,Math.floor(rel*3))},
  key(k){const s=AR.s;if(!s)return false;const cur=AR.inp!=null?AR.inp:s.ln[arMe()];if(k==='ArrowLeft'){AR.inp=Math.max(0,cur-1);return true}if(k==='ArrowRight'){AR.inp=Math.min(2,cur+1);return true}return false},
  paint(x,s,me,w,h){x.fillStyle='#2d6a4f';x.fillRect(0,0,w,h);const half=w/2,lw=half*.8/3,cy=h*.82;
    s.pl.forEach((pw,k)=>{const x0=k*half+half*.1;x.fillStyle='#495057';x.fillRect(x0,0,half*.8,h);x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=2;x.setLineDash([h*.04,h*.04]);x.lineDashOffset=-(s.dist*h*.55)%(h*.08);for(let l=1;l<3;l++){x.beginPath();x.moveTo(x0+l*lw,0);x.lineTo(x0+l*lw,h);x.stroke()}x.setLineDash([]);
      const i0=Math.max(0,Math.floor((s.dist-2.2)/.72)-1);for(let i=i0;i<i0+4;i++){const o=rcObs(s.sd,i),y=cy-(o.d-s.dist)*h*.55;if(y<-30||y>h+30)continue;o.L.forEach(L=>emo4(x,'🚧',x0+(L+.5)*lw,y,lw*.7))}
      emo4(x,s.al[pw]?(k?'🚙':'🚗'):'💥',x0+(s.ln[pw]+.5)*lw,cy,lw*.75);x.fillStyle='#fff';x.font=`700 ${w*.035}px sans-serif`;x.textAlign='center';x.fillText((pw===me?'👉 ':'')+arNm(pw),k*half+half/2,h*.05)});
    x.fillStyle='#fff';x.fillRect(half-1,0,2,h)}});

/* 8. Chim vỗ cánh */
const FL={x:.3,gap:.17,pw:.07};
arReg({k:'flap',n:'Chim vỗ cánh',e:'🐤',cat:'action',cv:1,ar:1.4,desc:'Hai chú chim bay song song qua cùng một dãy ống. Chạm màn hình (hoặc phím Space/↑) để vỗ cánh bay lên, thả ra thì rơi xuống. Chạm ống hoặc chạm đất/trần là thua — ai trụ lâu hơn thắng!',
  dims:[],init:(p,r,a,b)=>({dist:0,v:.42,b:{[a]:{y:.45,vy:0,al:1,f:0},[b]:{y:.55,vy:0,al:1,f:0}},sd:Math.floor(r()*1e6),cd:2.5,pl:[a,b],win:''}),
  act(){return null},
  tick(s,dt,inp){if(s.cd>0){s.cd-=dt;s.pl.forEach(w=>{const q=inp[w];if(q!=null)s.b[w].f=q});return 'fast'}s.v=Math.min(.7,s.v+dt*.004);s.dist+=s.v*dt;
    s.pl.forEach(w=>{const B=s.b[w];if(!B.al)return;const q=inp[w];if(q!=null&&q!==B.f){B.f=q;B.vy=-.95}B.vy=Math.min(1.6,B.vy+2.5*dt);B.y+=B.vy*dt;if(B.y<.01||B.y>.99)B.al=0;
      const k0=Math.max(0,Math.floor((s.dist-1)/.6)-1);for(let k=k0;k<k0+3;k++){const sx=1+k*.6-s.dist;if(Math.abs(sx-FL.x)<FL.pw/2+.025){const g=.25+fr4(s.sd*.01+k*7.77)*.5;if(Math.abs(B.y-g)>FL.gap-.022)B.al=0}}});
    const dead=s.pl.filter(w=>!s.b[w].al);if(dead.length===2)arWin(s,'draw');else if(dead.length)arWin(s,arOth(s,dead[0]));return 'fast'},
  msg(s){return s.cd>0?`⏱️ Chuẩn bị… ${Math.ceil(s.cd)} · chạm để vỗ cánh`:`🐤 Đã bay ${Math.max(0,Math.floor((s.dist-.7)/.6)+1)} ống`},
  ptr(t){if(t==='down')AR.inp=(AR.inp||0)+1},key(k){if(k===' '||k==='ArrowUp'){AR.inp=(AR.inp||0)+1;return true}return false},
  paint(x,s,me,w,h){const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#90e0ef');g.addColorStop(1,'#caf0f8');x.fillStyle=g;x.fillRect(0,0,w,h);
    const k0=Math.max(0,Math.floor((s.dist-1)/.6)-1);for(let k=k0;k<k0+4;k++){const sx=(1+k*.6-s.dist)*w,gp=(.25+fr4(s.sd*.01+k*7.77)*.5)*h,pw=FL.pw*w;if(sx<-pw||sx>w+pw)continue;x.fillStyle='#52b788';x.fillRect(sx-pw/2,0,pw,gp-FL.gap*h);x.fillRect(sx-pw/2,gp+FL.gap*h,pw,h);x.fillStyle='#2d6a4f';x.fillRect(sx-pw/2-3,gp-FL.gap*h-10,pw+6,10);x.fillRect(sx-pw/2-3,gp+FL.gap*h,pw+6,10)}
    s.pl.forEach((pw,k)=>{const B=s.b[pw];x.save();x.translate(FL.x*w+(k?w*.012:-w*.012),B.y*h);x.rotate(Math.max(-.5,Math.min(.9,B.vy*.6)));emo4(x,B.al?(k?'🐦':'🐤'):'💫',0,0,w*.07);x.restore();
      x.fillStyle=k?'#4361ee':'#e0446c';x.font=`700 ${w*.03}px sans-serif`;x.textAlign='center';x.fillText((pw===me?'👉':'')+arNm(pw),FL.x*w+(k?w*.012:-w*.012),B.y*h-w*.055)})}});

/* 9. Hứng quà */
arReg({k:'catch',n:'Hứng quà',e:'🧺',cat:'action',cv:1,ar:1.4,desc:'Màn hình chia đôi: mỗi người một giỏ ở nửa của mình, quà rơi giống hệt nhau ở cả hai bên. Kéo ngón tay (hoặc ←/→) để di chuyển giỏ: 🎁 +1, 💗 +2, tránh 💣 −3! Hết giờ, ai nhiều điểm hơn thắng.',
  dims:[{k:'T',l:'Thời gian',o:[[30,'30 giây'],[45,'45 giây']]}],init:(p,r,a,b)=>({T:p.T,T0:p.T,it:[],nt:.6,id:0,pts:{},bx:{[a]:.5,[b]:.5},pl:[a,b],win:''}),
  act(){return null},
  tick(s,dt,inp){s.T-=dt;s.nt-=dt;if(s.nt<=0){const u=Math.random();s.it.push({x:.1+Math.random()*.8,y:-.05,k:u<.15?'b':u<.4?'h':'g',id:++s.id,tk:{}});s.nt=.5+Math.random()*.4}
    s.pl.forEach(w=>{const q=inp[w];if(q!=null&&q>=0&&q<=1)s.bx[w]=q});const v=.33+(s.T0-s.T)*.006;
    s.it.forEach(o=>{o.y+=v*dt;if(o.y>.86&&o.y<.94)s.pl.forEach(w=>{if(!o.tk[w]&&Math.abs(o.x-s.bx[w])<.12){o.tk[w]=1;s.pts[w]=(s.pts[w]||0)+(o.k==='g'?1:o.k==='h'?2:-3)}})});s.it=s.it.filter(o=>o.y<1.05);
    if(s.T<=0)arCmp(s,s.pts[s.pl[0]]||0,s.pts[s.pl[1]]||0);return 'fast'},
  msg(s){return `⏱️ ${Math.max(0,Math.ceil(s.T))}s · ${arNm(s.pl[0])} ${s.pts[s.pl[0]]||0} · ${arNm(s.pl[1])} ${s.pts[s.pl[1]]||0}`},
  ptr(t,p){const s=AR.s;if(!s||(t!=='down'&&t!=='move'))return;const sd=s.pl.indexOf(arMe());if(sd<0)return;AR.inp=Math.max(0,Math.min(1,(p.x-sd*.5)/.5))},
  key(k){const s=AR.s;if(!s)return false;const cur=AR.inp!=null?AR.inp:s.bx[arMe()];if(k==='ArrowLeft'){AR.inp=Math.max(0,cur-.08);return true}if(k==='ArrowRight'){AR.inp=Math.min(1,cur+.08);return true}return false},
  paint(x,s,me,w,h){const half=w/2;s.pl.forEach((pw,k)=>{const x0=k*half;x.fillStyle=k?'#e7f0ff':'#fff0f3';x.fillRect(x0,0,half,h);s.it.forEach(o=>{if(!o.tk[pw])emo4(x,o.k==='g'?'🎁':o.k==='h'?'💗':'💣',x0+o.x*half,o.y*h,half*.13)});
      emo4(x,'🧺',x0+s.bx[pw]*half,h*.9,half*.2);x.fillStyle='#2b1a30';x.font=`700 ${w*.035}px sans-serif`;x.textAlign='center';x.fillText(`${pw===me?'👉 ':''}${arNm(pw)} · ${s.pts[pw]||0}`,x0+half/2,h*.05)});x.fillStyle='#e0446c';x.fillRect(half-1,0,2,h)}});
