/* ================= 4.38 (I): 5 trò HÀNH ĐỘNG thời gian thực (2 máy) =================
   Xe tăng đấu súng · Ném tuyết · Săn sao · Né thiên thạch · Tô màu lãnh thổ.
   cvg38(d): khung chung — ngón tay/chuột điều khiển ({x,y,d} + bộ đếm chạm f để bắn), máy chủ tính, máy kia vẽ theo. */
const K38V=[];
function cvg38(d){const k='v38_'+d.k,H=100*(d.ar||1.5);K38.push(k);K38V.push(k);
  arReg({k,n:d.n,e:d.e,cat:'action',cv:1,ar:d.ar||1.5,desc:d.desc,dims:d.dims||[],init:d.init,tick:d.tick,msg:d.msg,paint:d.paint,
    ptr:(t,p)=>{const fl=!d.nofl&&AR.s&&AR.s.pl[1]===S.me&&!AR.local,o=AR.inp&&typeof AR.inp==='object'?AR.inp:{f:0};AR.inp={x:p.x*100,y:fl?H-p.y*H:p.y*H,f:(o.f||0)+(t==='down'?1:0),d:t==='up'?0:1}},
    key:k2=>{if(k2===' '||k2==='Enter'){const o=AR.inp&&typeof AR.inp==='object'?AR.inp:{x:50,y:H/2,d:0,f:0};AR.inp={...o,f:(o.f||0)+1};return true}}})}
const vw38=(s,me,w,h,H,nofl)=>{const fl=!nofl&&s.pl[1]===me&&!AR.local;return {X:v=>v/100*w,Y:v=>(fl?H-v:v)/H*h,fl}};
function mv38(o,v,sp,dt,L){if(!v||typeof v!=='object'||!v.d)return;const dx=v.x-o.x,dy=L&&L.ox?0:v.y-o.y,d=Math.hypot(dx,dy);if(d<.8)return;const st=Math.min(d,sp*dt);o.x+=dx/d*st;o.y+=dy/d*st;if(L){o.x=Math.max(L[0],Math.min(L[1],o.x));o.y=Math.max(L[2],Math.min(L[3],o.y))}}
function fire38(s,w,v){if(!v||typeof v!=='object')return false;if(s.lf[w]==null){s.lf[w]=v.f||0;return false}if((v.f||0)>s.lf[w]){s.lf[w]=v.f;return true}return false}
function bump38(a,b,r){const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d<r&&d>0){const k=(r-d)/2;a.x-=dx/d*k;a.y-=dy/d*k;b.x+=dx/d*k;b.y+=dy/d*k}}
const wait38=(s,dt)=>{if(s.wait>0){s.wait-=dt;return true}return false};
function cnt38c(x,s,w,h,txt){if(s.wait>0&&!s.win){x.fillStyle='rgba(0,0,0,.3)';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.font=`800 ${w*.14}px sans-serif`;x.fillText(Math.ceil(s.wait),w/2,h/2);if(txt){x.font=`700 ${w*.045}px sans-serif`;x.fillText(txt,w/2,h/2+w*.12)}}}
const COL38=['#e63946','#1d4ed8'];

/* 1. Xe tăng đấu súng */
const TKW38=[[20,45,20,6],[60,45,20,6],[20,89,20,6],[60,89,20,6],[46,62,8,16]];
function inW38(x,y,r,W){for(const q of W){const cx=Math.max(q[0],Math.min(x,q[0]+q[2])),cy=Math.max(q[1],Math.min(y,q[1]+q[3]));if((x-cx)**2+(y-cy)**2<r*r)return [cx,cy,q]}return null}
function out38(o,r,W){for(let k=0;k<3;k++){const h=inW38(o.x,o.y,r,W);if(!h)return;let dx=o.x-h[0],dy=o.y-h[1],d=Math.hypot(dx,dy);if(d<.001){dx=0;dy=o.y<70?-1:1;d=1}o.x=h[0]+dx/d*r;o.y=h[1]+dy/d*r}}
cvg38({k:'tank',n:'Xe tăng đấu súng',e:'🪖',ar:1.4,desc:'Mỗi người một xe tăng (xe của bạn luôn ở dưới). Giữ và kéo ngón tay để lái xe tới chỗ đó; nòng súng TỰ NGẮM về phía đối phương — CHẠM màn hình để bắn (đạn nảy tường 1 lần). Nấp sau tường để né đạn! Bắn trúng đủ số máu của đối phương thì thắng.',
  dims:[{k:'hp',l:'Máu',o:[[3,'3 máu'],[5,'5 máu'],[7,'7 máu']]}],
  init:(p,r,a,b)=>({t:{[a]:{x:50,y:128,hp:p.hp||3},[b]:{x:50,y:12,hp:p.hp||3}},bl:[],lf:{},cd:{},wait:1.5,pl:[a,b],win:''}),
  tick(s,dt,inp){const [A,B]=s.pl;s.pl.forEach(w=>{const T=s.t[w];mv38(T,inp[w],38,dt,[5,95,5,135]);out38(T,5,TKW38);s.cd[w]=Math.max(0,(s.cd[w]||0)-dt)});bump38(s.t[A],s.t[B],10);
    if(wait38(s,dt))return 'fast';
    s.pl.forEach(w=>{if(fire38(s,w,inp[w])&&!s.cd[w]){const T=s.t[w],O=s.t[arOth(s,w)],a=Math.atan2(O.y-T.y,O.x-T.x);s.bl.push({x:T.x+Math.cos(a)*7,y:T.y+Math.sin(a)*7,vx:Math.cos(a)*85,vy:Math.sin(a)*85,o:w,b:0,l:2.6});s.cd[w]=.55}});
    let hit=false;s.bl=s.bl.filter(q=>{const px=q.x,py=q.y;q.x+=q.vx*dt;q.y+=q.vy*dt;q.l-=dt;if(q.l<=0)return false;
      let bn=false;if(q.x<1||q.x>99){q.vx=-q.vx;q.x=px;bn=true}if(q.y<1||q.y>139){q.vy=-q.vy;q.y=py;bn=true}
      const h=inW38(q.x,q.y,1.2,TKW38);if(h){const W=h[2];if(px>=W[0]&&px<=W[0]+W[2])q.vy=-q.vy;else q.vx=-q.vx;q.x=px;q.y=py;bn=true}if(bn&&++q.b>1)return false;
      for(const w of s.pl){const T=s.t[w];if((w!==q.o||q.b)&&Math.hypot(T.x-q.x,T.y-q.y)<5.5){T.hp--;hit=true;if(T.hp<=0)arWin(s,arOth(s,w));return false}}return true});
    return hit?'fast':true},
  msg:s=>s.pl.map(w=>`${arNm(w)} ${'❤'.repeat(Math.max(0,s.t[w].hp))}`).join('  ·  '),
  paint(x,s,me,w,h,p,el){const {X,Y,fl}=vw38(s,me,w,h,140);x.fillStyle='#dfe7c9';x.fillRect(0,0,w,h);x.strokeStyle='#c7d2a8';x.lineWidth=1;for(let i=10;i<140;i+=10){x.beginPath();x.moveTo(0,Y(i));x.lineTo(w,Y(i));x.stroke()}
    x.fillStyle='#6b705c';TKW38.forEach(q=>{const y1=Y(q[1]),y2=Y(q[1]+q[3]);x.fillRect(X(q[0]),Math.min(y1,y2),X(q[2]),Math.abs(y2-y1))});
    s.pl.forEach((q,i)=>{const T=s.t[q],O=s.t[arOth(s,q)],a=Math.atan2(Y(O.y)-Y(T.y),X(O.x)-X(T.x)),cx=X(T.x),cy=Y(T.y),R=X(5);x.fillStyle=COL38[i];x.fillRect(cx-R,cy-R*.8,R*2,R*1.6);x.fillStyle='#0005';x.fillRect(cx-R,cy-R*.8,R*2,R*.35);x.fillRect(cx-R,cy+R*.45,R*2,R*.35);
      x.strokeStyle='#222';x.lineWidth=X(1.8);x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a)*R*1.6,cy+Math.sin(a)*R*1.6);x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(cx,cy,R*.45,0,7);x.fill()});
    x.fillStyle='#111';s.bl.forEach(q=>{x.beginPath();x.arc(X(q.x+(AR.host?0:q.vx*el)),Y(q.y+(AR.host?0:q.vy*el)),X(1.3),0,7);x.fill()});cnt38c(x,s,w,h,AR.local?'':'Xe của bạn ở dưới · chạm để bắn')}});
/* 2. Ném tuyết */
cvg38({k:'snow',n:'Ném tuyết',e:'☃️',ar:1.5,desc:'Hai bạn đứng ở hai đầu sân tuyết (bạn luôn ở dưới). Giữ và kéo ngón tay sang trái/phải để di chuyển, CHẠM để ném cầu tuyết thẳng về phía trước. Giữa sân có 3 ụ tuyết che chắn — ném trúng 3 lần thì ụ vỡ (lát sau đắp lại). Ném trúng người kia đủ số lần trước thì thắng!',
  dims:[{k:'n',l:'Trúng',o:[[5,'5 lần'],[7,'7 lần'],[10,'10 lần']]}],
  init:(p,r,a,b)=>({p:{[a]:{x:50,y:142},[b]:{x:50,y:8}},sb:[],fo:[15,50,85].map(x=>({x,hp:3,rt:0})),pts:{[a]:0,[b]:0},lf:{},cd:{},wait:1.5,pl:[a,b],win:''}),
  tick(s,dt,inp){const [A]=s.pl;s.pl.forEach(w=>{mv38(s.p[w],inp[w],62,dt,Object.assign([6,94,0,150],{ox:1}));s.cd[w]=Math.max(0,(s.cd[w]||0)-dt)});if(wait38(s,dt))return 'fast';let ch=false;
    s.fo.forEach(f=>{if(f.hp<=0){f.rt-=dt;if(f.rt<=0){f.hp=3;ch=true}}});
    s.pl.forEach(w=>{if(fire38(s,w,inp[w])&&!s.cd[w]){const P=s.p[w];s.sb.push({x:P.x,y:P.y+(w===A?-6:6),vy:w===A?-95:95,o:w});s.cd[w]=.45}});
    s.sb=s.sb.filter(q=>{q.y+=q.vy*dt;if(q.y<-3||q.y>153)return false;for(const f of s.fo)if(f.hp>0&&Math.abs(q.x-f.x)<10&&Math.abs(q.y-75)<4){f.hp--;if(f.hp<=0)f.rt=5;ch=true;return false}
      const o=arOth(s,q.o),P=s.p[o];if(Math.abs(q.x-P.x)<6&&Math.abs(q.y-P.y)<6){s.pts[q.o]++;ch=true;if(s.pts[q.o]>=(AR.p.n||5))arWin(s,q.o);return false}return true});return ch?'fast':true},
  msg:s=>`${arNm(s.pl[0])} ${s.pts[s.pl[0]]} : ${s.pts[s.pl[1]]} ${arNm(s.pl[1])} (tới ${AR.p.n||5})`,
  paint(x,s,me,w,h,p,el){const {X,Y}=vw38(s,me,w,h,150);const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#e3f2fd');g.addColorStop(1,'#ffffff');x.fillStyle=g;x.fillRect(0,0,w,h);
    x.strokeStyle='#90caf9';x.setLineDash([6,6]);x.beginPath();x.moveTo(0,h/2);x.lineTo(w,h/2);x.stroke();x.setLineDash([]);
    s.fo.forEach(f=>{if(f.hp<=0)return;x.fillStyle=`rgba(255,255,255,${.5+f.hp*.17})`;x.strokeStyle='#90a4ae';x.lineWidth=2;x.beginPath();x.ellipse(X(f.x),Y(75),X(10),X(3.5+f.hp*.6),0,0,7);x.fill();x.stroke()});
    s.pl.forEach((q,i)=>{const P=s.p[q],cx=X(P.x),cy=Y(P.y),R=X(5.5);x.fillStyle=COL38[i];x.beginPath();x.arc(cx,cy,R,0,7);x.fill();x.fillStyle='#ffe0bd';x.beginPath();x.arc(cx,cy,R*.55,0,7);x.fill()});
    x.fillStyle='#fff';x.strokeStyle='#78909c';x.lineWidth=1.5;s.sb.forEach(q=>{x.beginPath();x.arc(X(q.x),Y(q.y+(AR.host?0:q.vy*el)),X(1.8),0,7);x.fill();x.stroke()});cnt38c(x,s,w,h,AR.local?'':'Bạn ở dưới · chạm để ném')}});
/* 3. Săn sao */
cvg38({k:'star',n:'Săn sao',e:'⭐',ar:1.3,desc:'Cả hai cùng chạy trên một sân. Giữ và kéo ngón tay để chạy tới đó, chạm vào ⭐ để nhặt (+1), sao vàng lớn 🌟 được +3. Cẩn thận 💣 bom: chạm vào bị choáng 1 giây và mất 1 điểm. Được húc đẩy nhau để giành sao! Ai đủ số điểm trước thì thắng.',
  dims:[{k:'n',l:'Điểm',o:[[10,'10 điểm'],[15,'15 điểm'],[20,'20 điểm']]}],
  init:(p,r,a,b)=>({p:{[a]:{x:30,y:110,st:0},[b]:{x:70,y:20,st:0}},it:[],pts:{[a]:0,[b]:0},nb:4,wait:1.3,pl:[a,b],win:''}),
  tick(s,dt,inp){const [A,B]=s.pl;s.pl.forEach(w=>{const P=s.p[w];P.st=Math.max(0,P.st-dt);if(!P.st)mv38(P,inp[w],52,dt,[4,96,4,126])});bump38(s.p[A],s.p[B],10);if(wait38(s,dt))return 'fast';let ch=false;
    while(s.it.filter(q=>q.t!=='b').length<3){s.it.push({x:8+Math.random()*84,y:8+Math.random()*114,t:Math.random()<.15?'g':'s',l:99});ch=true}
    s.nb-=dt;if(s.nb<=0){s.nb=5+Math.random()*3;s.it.push({x:10+Math.random()*80,y:10+Math.random()*110,t:'b',l:6});ch=true}
    s.it=s.it.filter(q=>{q.l-=dt;if(q.l<=0){ch=true;return false}for(const w of s.pl){const P=s.p[w];if(Math.hypot(P.x-q.x,P.y-q.y)<(q.t==='g'?8:6.5)){ch=true;if(q.t==='b'){P.st=1;s.pts[w]=Math.max(0,s.pts[w]-1)}else{s.pts[w]+=q.t==='g'?3:1;if(s.pts[w]>=(AR.p.n||10))arWin(s,w)}return false}}return true});return ch?'fast':true},
  msg:s=>`${arNm(s.pl[0])} ${s.pts[s.pl[0]]} : ${s.pts[s.pl[1]]} ${arNm(s.pl[1])} (tới ${AR.p.n||10})`,
  paint(x,s,me,w,h){const {X,Y}=vw38(s,me,w,h,130);x.fillStyle='#1b263b';x.fillRect(0,0,w,h);x.fillStyle='#ffffff22';for(let i=0;i<30;i++){x.fillRect((i*73%100)/100*w,(i*37%130)/130*h,2,2)}
    x.textAlign='center';x.textBaseline='middle';s.it.forEach(q=>{x.font=`${X(q.t==='g'?11:8)}px "Apple Color Emoji","Segoe UI Emoji",sans-serif`;x.globalAlpha=q.t==='b'&&q.l<1.5?(q.l*4%1):1;x.fillText(q.t==='b'?'💣':q.t==='g'?'🌟':'⭐',X(q.x),Y(q.y));x.globalAlpha=1});
    s.pl.forEach((q,i)=>{const P=s.p[q];x.fillStyle=COL38[i];x.beginPath();x.arc(X(P.x),Y(P.y),X(5),0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=2;x.stroke();if(P.st){x.font=`${X(6)}px sans-serif`;x.fillText('💫',X(P.x),Y(P.y)-X(7))}
      if(q===me&&!AR.local){x.fillStyle='#fff';x.font=`800 ${X(5)}px sans-serif`;x.fillText('★',X(P.x),Y(P.y))}});cnt38c(x,s,w,h,AR.local?'':'Chấm có ★ là bạn')}});
/* 4. Né thiên thạch */
cvg38({k:'meteor',n:'Né thiên thạch',e:'☄️',ar:1.5,nofl:1,desc:'Hai phi thuyền cùng bay ở nửa dưới màn hình, thiên thạch rơi từ trên xuống ngày càng nhanh và dày. Giữ và kéo ngón tay để lái phi thuyền né tránh. Mỗi người 3 mạng (trúng thiên thạch mất 1 mạng, nhấp nháy bất tử 1 giây). Ai trụ lại lâu hơn thì thắng!',
  init:(p,r,a,b)=>({p:{[a]:{x:35,y:132,l:3,iv:0},[b]:{x:65,y:132,l:3,iv:0}},m:[],t:0,nx:.5,wait:1.5,pl:[a,b],win:''}),
  tick(s,dt,inp){const [A,B]=s.pl;s.pl.forEach(w=>{const P=s.p[w];P.iv=Math.max(0,P.iv-dt);mv38(P,inp[w],75,dt,[4,96,62,146])});bump38(s.p[A],s.p[B],8);if(wait38(s,dt))return 'fast';
    s.t+=dt;s.nx-=dt;let ch=false;if(s.nx<=0){s.nx=Math.max(.18,.9-s.t*.018);s.m.push({x:Math.random()*100,y:-6,r:2.5+Math.random()*4,vy:38+s.t*1.4+Math.random()*25,vx:(Math.random()-.5)*14});ch=true}
    s.m=s.m.filter(q=>{q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.y>158)return false;for(const w of s.pl){const P=s.p[w];if(P.l>0&&!P.iv&&Math.hypot(P.x-q.x,P.y-q.y)<q.r+3.5){P.l--;P.iv=1.1;ch=true;return false}}return true});
    const da=s.p[A].l<=0,db=s.p[B].l<=0;if(da||db){arWin(s,da&&db?'draw':da?B:A);return 'fast'}return ch?'fast':true},
  msg:s=>`${s.pl.map(w=>arNm(w)+' '+'❤'.repeat(Math.max(0,s.p[w].l))).join('  ·  ')}  ·  ⏱️ ${Math.floor(s.t)}s`,
  paint(x,s,me,w,h,p,el){const {X,Y}=vw38(s,me,w,h,150,1);x.fillStyle='#0b1026';x.fillRect(0,0,w,h);x.fillStyle='#ffffff55';for(let i=0;i<40;i++){x.fillRect((i*61%100)/100*w,((i*43+s.t*20*(1+i%3))%150)/150*h,1.5,1.5)}
    x.fillStyle='#a0522d';s.m.forEach(q=>{const e=AR.host?0:el;x.beginPath();x.arc(X(q.x+q.vx*e),Y(q.y+q.vy*e),X(q.r),0,7);x.fill()});
    s.pl.forEach((q,i)=>{const P=s.p[q];if(P.l<=0||(P.iv&&Math.floor(P.iv*10)%2))return;const cx=X(P.x),cy=Y(P.y),R=X(4);x.fillStyle=COL38[i];x.beginPath();x.moveTo(cx,cy-R*1.4);x.lineTo(cx+R,cy+R);x.lineTo(cx-R,cy+R);x.closePath();x.fill();
      if(q===me&&!AR.local){x.strokeStyle='#fff';x.lineWidth=2;x.stroke()}});cnt38c(x,s,w,h,AR.local?'':'Phi thuyền viền trắng là bạn')}});
/* 5. Tô màu lãnh thổ */
const PG38W=20,PG38H=26;
cvg38({k:'paint',n:'Tô màu lãnh thổ',e:'🎨',ar:1.3,desc:'Mỗi người một chú lăn sơn chạy trên cùng một sân. Giữ và kéo ngón tay để chạy — đi tới đâu sân được tô màu của bạn tới đó (tô đè được cả màu của người kia). Được húc nhau! Hết giờ, ai tô được nhiều ô hơn thì thắng.',
  dims:[{k:'t',l:'Thời gian',o:[[45,'45 giây'],[30,'30 giây'],[60,'60 giây']]}],
  init:(p,r,a,b)=>({p:{[a]:{x:20,y:110},[b]:{x:80,y:20}},g:'0'.repeat(PG38W*PG38H),t:p.t||45,wait:1.5,pl:[a,b],win:''}),
  tick(s,dt,inp){const [A,B]=s.pl;s.pl.forEach(w=>mv38(s.p[w],inp[w],48,dt,[3,97,3,127]));bump38(s.p[A],s.p[B],9);if(wait38(s,dt))return 'fast';s.t-=dt;
    const g=s.g.split('');s.pl.forEach((w,i)=>{const P=s.p[w],cx=P.x/5,cy=P.y/5;for(let y=Math.floor(cy-1.4);y<=cy+1.4;y++)for(let x=Math.floor(cx-1.4);x<=cx+1.4;x++){if(x<0||y<0||x>=PG38W||y>=PG38H)continue;if((x+.5-cx)**2+(y+.5-cy)**2<=1.9)g[y*PG38W+x]=String(i+1)}});s.g=g.join('');
    if(s.t<=0){s.t=0;arCmp(s,cnt38(g,'1'),cnt38(g,'2'))}return true},
  msg:s=>{const c=q=>s.g.split('').filter(v=>v===q).length;return `${arNm(s.pl[0])} ${c('1')} ô : ${c('2')} ô ${arNm(s.pl[1])} · ⏱️ ${Math.ceil(s.t)}s`},
  paint(x,s,me,w,h){const {X,Y,fl}=vw38(s,me,w,h,130),cw=w/PG38W,chh=h/PG38H,C=['#f1f5f9','#ff8fa3','#8ecae6'];for(let i=0;i<s.g.length;i++){const gx=i%PG38W,gy=(i/PG38W)|0,yy=fl?PG38H-1-gy:gy;x.fillStyle=C[+s.g[i]];x.fillRect(gx*cw,yy*chh,cw+.5,chh+.5)}
    s.pl.forEach((q,i)=>{const P=s.p[q];x.fillStyle=COL38[i];x.beginPath();x.arc(X(P.x),Y(P.y),X(4.5),0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=3;x.stroke();if(q===me&&!AR.local){x.fillStyle='#fff';x.font=`800 ${X(5)}px sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText('★',X(P.x),Y(P.y))}});
    x.fillStyle='#2b1a30';x.font=`800 ${w*.06}px sans-serif`;x.textAlign='center';x.textBaseline='top';x.fillText(Math.ceil(s.t),w/2,6);cnt38c(x,s,w,h,AR.local?'':'Chấm có ★ là bạn')}});
