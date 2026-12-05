/* ================= 4.25 (C): 11 trò hành động & đua trí MỚI =================
   Nhịp điệu · Bóng chuyền đôi · Đấu vật sumo · Pháo đài · Bi-a · Xếp khối đối kháng · Ném rổ · Đặt bom · Đua tô hình · Đua tắt đèn · Trí nhớ ô sáng */
const cl5=(v,a,b)=>Math.max(a,Math.min(b,v));
const txt5=(x,t,cx,cy,sz,col,al)=>{x.fillStyle=col||'#2b1a30';x.font=`700 ${sz}px system-ui,sans-serif`;x.textAlign=al||'center';x.textBaseline='middle';x.fillText(t,cx,cy)};
/* trò tự chấm ở máy mình: người chơi gửi điểm, máy chủ giữ thời gian & kết quả */
function selfScore(s,a,w){if(s.win||!s.pl.includes(w)||!Number.isFinite(a.sc))return null;s=arCl(s);s.sc[w]=Math.max(0,Math.min(9999,a.sc|0));if(a.x!=null)s.x[w]=a.x;return s}

/* 1. Nhịp điệu */
const RH_K=['d','f','j','k'],RH_C=['#ff4d6d','#ffb703','#06d6a0','#4cc9f0'];
function rhChart(sd,dif){const R=seeded(sd+1),N=[];let t=2.2;while(t<30){const l=Math.floor(R()*4);N.push({t,l});if(R()<.12*dif)N.push({t,l:(l+1+Math.floor(R()*3))%4});t+=[.75,.5,.38][dif-1]*(R()<.25?.5:1)}return N}
arReg({k:'rhythm',n:'Nhịp điệu',e:'🎵',cat:'speed',cv:1,ar:1.45,desc:'Các nốt nhạc rơi xuống 4 làn — cả hai bạn có CÙNG một bản nhạc. Chạm vào làn đúng lúc nốt chạm vạch sáng (hoặc phím D F J K): chuẩn xác được 3 điểm, hơi lệch 1 điểm, liên tiếp không trượt được thưởng combo. Hết bài, ai nhiều điểm hơn thắng.',
  dims:[{k:'dif',l:'Độ khó',o:[[1,'Dễ'],[2,'Vừa'],[3,'Khó']]}],init:(p,r,a,b)=>({sd:Math.floor(r()*1e6),T:0,sc:{[a]:0,[b]:0},x:{},pl:[a,b],win:''}),
  act(s,a,w){return selfScore(s,a,w)},
  tick(s,dt){const a=Math.ceil(s.T);s.T+=dt;if(s.T>35){arCmp(s,s.sc[s.pl[0]],s.sc[s.pl[1]]);return true}return Math.ceil(s.T)!==a},
  msg(s){return `🎵 ${arNm(s.pl[0])} ${s.sc[s.pl[0]]||0} · ${arNm(s.pl[1])} ${s.sc[s.pl[1]]||0}`},
  hit(l){const s=AR.s,R=AR.rh;if(!s||s.win||!R)return;const t=(performance.now()-R.t0)/1000;let best=null;R.N.forEach((n,i)=>{if(n.l===l&&!R.h[i]&&Math.abs(n.t-t)<.2&&(!best||Math.abs(n.t-t)<Math.abs(best[1].t-t)))best=[i,n]});
    if(!best){R.cb=0;R.fx={l,k:'miss',t:performance.now()};return}const d=Math.abs(best[1].t-t);R.h[best[0]]=1;R.cb++;R.sc+=(d<.07?3:1)+Math.floor(R.cb/10);R.fx={l,k:d<.07?'perfect':'good',t:performance.now()};arAct({sc:R.sc})},
  ptr(t,p){if(t==='down')AR.g.hit(Math.min(3,Math.floor(p.x*4)))},key(k){const i=RH_K.indexOf(String(k).toLowerCase());if(i>=0){AR.g.hit(i);return true}return false},
  paint(x,s,me,w,h){const id=AR.id+':'+s.sd;if(!AR.rh||AR.rh.id!==id)AR.rh={id,N:rhChart(s.sd,AR.p.dif),h:{},t0:performance.now(),sc:0,cb:0};const R=AR.rh,t=(performance.now()-R.t0)/1000,lw=w/4,hy=h*.84,sp=h*.55;
    x.fillStyle='#1b1030';x.fillRect(0,0,w,h);for(let l=0;l<4;l++){x.fillStyle=l%2?'rgba(255,255,255,.04)':'rgba(255,255,255,.08)';x.fillRect(l*lw,0,lw,h)}
    x.fillStyle='rgba(255,255,255,.85)';x.fillRect(0,hy-2,w,4);for(let l=0;l<4;l++){x.strokeStyle=RH_C[l];x.lineWidth=3;x.beginPath();x.arc(l*lw+lw/2,hy,lw*.32,0,7);x.stroke();txt5(x,RH_K[l].toUpperCase(),l*lw+lw/2,hy+lw*.55,lw*.22,'rgba(255,255,255,.5)')}
    R.N.forEach((n,i)=>{if(R.h[i])return;const y=hy-(n.t-t)*sp;if(y<-30||y>h+30)return;if(n.t-t<-.2&&!R.h[i]){R.h[i]=-1;R.cb=0}x.fillStyle=RH_C[n.l];x.beginPath();x.arc(n.l*lw+lw/2,y,lw*.28,0,7);x.fill()});
    if(R.fx&&performance.now()-R.fx.t<400)txt5(x,{perfect:'TUYỆT!',good:'Tốt',miss:'Trượt'}[R.fx.k],R.fx.l*lw+lw/2,hy-lw*.7,lw*.2,{perfect:'#ffd166',good:'#fff',miss:'#ff6b6b'}[R.fx.k]);
    const o=arOth(s,me);txt5(x,`🎵 Bạn ${R.sc}${R.cb>4?' · combo '+R.cb:''}`,12,22,w*.042,'#fff','left');txt5(x,`${arNm(o)} ${s.sc[o]||0}`,w-12,22,w*.038,'#ffb3c6','right');if(t<2)txt5(x,'Sẵn sàng…',w/2,h*.4,w*.08,'#fff')}});

/* 2. Bóng chuyền đôi */
const VB5={H:.72,G:.66,NX:.5,NT:.46,BR:.028,PR:.075};
function vbServe5(s,w){s.b={x:w===s.pl[0]?.25:.75,y:.2,vx:0,vy:0};s.wait=1}
arReg({k:'volley',n:'Bóng chuyền đôi',e:'🏐',cat:'action',cv:1,ar:VB5.H,desc:'Mỗi người điều khiển một nhân vật tròn ở một bên lưới (bạn bên TRÁI nếu là người mời). Kéo ngón tay sang ngang để chạy, CHẠM NHANH để nhảy (máy tính: ←/→ và ↑). Đỡ bóng bật sang sân người ấy; bóng rơi chạm đất bên nào thì bên kia được 1 điểm.',
  dims:[{k:'g',l:'Chạm',o:[[5,'5 điểm'],[7,'7 điểm']]}],init:(p,r,a,b)=>{const s={p:{[a]:{x:.25,y:VB5.G,vy:0,j:0},[b]:{x:.75,y:VB5.G,vy:0,j:0}},pt:{[a]:0,[b]:0},pl:[a,b],win:''};vbServe5(s,a);return s},
  act(){return null},
  tick(s,dt,inp){const [A,B]=s.pl;[A,B].forEach((w,k)=>{const P=s.p[w],q=inp[w]||{};const lo=k?VB5.NX+.01+VB5.PR:VB5.PR,hi=k?1-VB5.PR:VB5.NX-.01-VB5.PR;if(q.x!=null){const tx=cl5(q.x,lo,hi);P.x+=cl5(tx-P.x,-.9*dt,.9*dt)}
      if(q.j!=null&&q.j!==P.j){P.j=q.j;if(P.y>=VB5.G-.001)P.vy=-1.05}P.vy+=2.8*dt;P.y+=P.vy*dt;if(P.y>VB5.G){P.y=VB5.G;P.vy=0}});
    if(s.wait>0){s.wait-=dt;return 'fast'}const b=s.b;for(let st=0;st<3;st++){const h=dt/3;b.vy+=1.05*h;b.x+=b.vx*h;b.y+=b.vy*h;if(b.x<VB5.BR){b.x=VB5.BR;b.vx=Math.abs(b.vx)}if(b.x>1-VB5.BR){b.x=1-VB5.BR;b.vx=-Math.abs(b.vx)}if(b.y<VB5.BR){b.y=VB5.BR;b.vy=Math.abs(b.vy)}
      if(b.y>VB5.NT-VB5.BR&&Math.abs(b.x-VB5.NX)<.006+VB5.BR){if(b.y<VB5.NT+.01&&b.vy>0){b.y=VB5.NT-VB5.BR;b.vy=-Math.abs(b.vy)*.7}else{b.x=b.x<VB5.NX?VB5.NX-.006-VB5.BR:VB5.NX+.006+VB5.BR;b.vx=-b.vx*.8}}
      [A,B].forEach(w=>{const P=s.p[w],dx=b.x-P.x,dy=b.y-P.y,d=Math.hypot(dx,dy);if(d<VB5.PR+VB5.BR&&dy<.01&&d>0){const nx=dx/d,ny=dy/d;b.x=P.x+nx*(VB5.PR+VB5.BR);b.y=P.y+ny*(VB5.PR+VB5.BR);const vn=b.vx*nx+b.vy*ny;b.vx=b.vx-2*vn*nx+nx*.35;b.vy=Math.min(-.75,b.vy-2*vn*ny+P.vy*.4+ny*.35)}});
      const sp=Math.hypot(b.vx,b.vy);if(sp>1.5){b.vx*=1.5/sp;b.vy*=1.5/sp}
      if(b.y>VB5.G+.06-VB5.BR){const sc=b.x<VB5.NX?B:A;s.pt[sc]++;if(s.pt[sc]>=AR.p.g){arWin(s,sc);return true}vbServe5(s,sc);return 'fast'}}return 'fast'},
  ptr(t,p,st){if(t==='down')AR.vt={x:p.x,t:performance.now()};const q=AR.inp||{};if(t==='down'||t==='move')AR.inp={x:p.x,j:q.j||0};if(t==='up'&&AR.vt&&performance.now()-AR.vt.t<260&&Math.abs(p.x-AR.vt.x)<.05)AR.inp={x:(q.x!=null?q.x:p.x),j:(q.j||0)+1}},
  key(k){const s=AR.s;if(!s)return false;const q=AR.inp||{x:s.p[arMe()].x,j:0};if(k==='ArrowLeft'){AR.inp={...q,x:q.x-.08};return true}if(k==='ArrowRight'){AR.inp={...q,x:q.x+.08};return true}if(k==='ArrowUp'||k===' '){AR.inp={...q,j:(q.j||0)+1};return true}return false},
  msg(s){return `🏐 ${arNm(s.pl[0])} ${s.pt[s.pl[0]]} : ${s.pt[s.pl[1]]} ${arNm(s.pl[1])}`},
  paint(x,s,me,w,h){const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#8ecae6');g.addColorStop(1,'#caf0f8');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#f4d58d';x.fillRect(0,(VB5.G+.06)*w,w,h);
    x.fillStyle='#fff';x.fillRect((VB5.NX-.006)*w,VB5.NT*w,.012*w,(VB5.G+.06-VB5.NT)*w);
    s.pl.forEach((pw,k)=>{const P=s.p[pw];x.fillStyle=k?'#4361ee':'#e0446c';x.beginPath();x.arc(P.x*w,(P.y+.06)*w,VB5.PR*w,Math.PI,0);x.fill();x.fillStyle='#fff';x.beginPath();x.arc((P.x+(k?-.03:.03))*w,(P.y+.03)*w,.012*w,0,7);x.fill();
      txt5(x,(pw===me?'👉':'')+arNm(pw),P.x*w,(P.y-.04)*w,w*.03,k?'#1d3557':'#9d0208')});
    const b=s.b;x.fillStyle='#fff';x.strokeStyle='#e85d04';x.lineWidth=2;x.beginPath();x.arc(b.x*w,b.y*w,VB5.BR*w,0,7);x.fill();x.stroke();if(b.y<0.02)txt5(x,'▲',b.x*w,10,12,'#e85d04')}});

/* 3. Đấu vật sumo */
arReg({k:'sumo',n:'Đấu vật sumo',e:'🤼',cat:'action',cv:1,ar:1,desc:'Hai đô vật trên võ đài tròn. Chạm & giữ ngón tay ở đâu, đô vật của bạn lao về phía đó (máy tính: phím mũi tên). CHẠM NHANH để bứt tốc húc mạnh (có thời gian hồi). Đẩy được người ấy ra khỏi vòng tròn là thắng hiệp — ai thắng đủ số hiệp trước thắng trận.',
  dims:[{k:'g',l:'Số hiệp thắng',o:[[2,'2 hiệp'],[3,'3 hiệp']]}],init:(p,r,a,b)=>({p:{[a]:{x:.32,y:.5,vx:0,vy:0,d:0,cd:0},[b]:{x:.68,y:.5,vx:0,vy:0,d:0,cd:0}},pt:{[a]:0,[b]:0},wait:1.5,pl:[a,b],win:''}),
  act(){return null},
  tick(s,dt,inp){if(s.wait>0){s.wait-=dt;return 'fast'}const [A,B]=s.pl,R=.07;[A,B].forEach(w=>{const P=s.p[w],q=inp[w];P.cd=Math.max(0,P.cd-dt);
      if(q&&q.on){const dx=q.x-P.x,dy=q.y-P.y,d=Math.hypot(dx,dy);if(d>.01){P.vx+=dx/d*1.1*dt;P.vy+=dy/d*1.1*dt}}
      if(q&&q.d!=null&&q.d!==P.d){P.d=q.d;if(!P.cd){const dx=(q.x!=null?q.x:.5)-P.x,dy=(q.y!=null?q.y:.5)-P.y,d=Math.hypot(dx,dy)||1;P.vx+=dx/d*.55;P.vy+=dy/d*.55;P.cd=1.2}}
      const f=Math.exp(-1.6*dt);P.vx*=f;P.vy*=f;P.x+=P.vx*dt;P.y+=P.vy*dt});
    const a=s.p[A],b=s.p[B],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d<2*R&&d>0){const nx=dx/d,ny=dy/d,ov=(2*R-d)/2;a.x-=nx*ov;a.y-=ny*ov;b.x+=nx*ov;b.y+=ny*ov;const rv=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(rv<0){const im=-rv*1.05;a.vx-=im*nx;a.vy-=im*ny;b.vx+=im*nx;b.vy+=im*ny}}
    const out=[A,B].filter(w=>Math.hypot(s.p[w].x-.5,s.p[w].y-.5)>.44);if(out.length){const wn=out.length===2?null:arOth(s,out[0]);if(wn){s.pt[wn]++;if(s.pt[wn]>=AR.p.g){arWin(s,wn);return true}}
      s.p[A]={...s.p[A],x:.32,y:.5,vx:0,vy:0};s.p[B]={...s.p[B],x:.68,y:.5,vx:0,vy:0};s.wait=1.3;s.last=wn?`💥 ${arNm(wn)} thắng hiệp`:'Cả hai cùng văng ra!'}return 'fast'},
  ptr(t,p){const q=AR.inp||{d:0};if(t==='down')AR.st5=performance.now();if(t==='down'||t==='move')AR.inp={x:p.x,y:p.y,on:1,d:q.d||0};if(t==='up'){AR.inp={...q,on:0,d:performance.now()-(AR.st5||0)<220?(q.d||0)+1:(q.d||0)}}},
  key(k){const s=AR.s;if(!s)return false;const P=s.p[arMe()],m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[k],q=AR.inp||{d:0};if(m){AR.inp={x:P.x+m[0]*.3,y:P.y+m[1]*.3,on:1,d:q.d||0};clearTimeout(AR.kt5);AR.kt5=setTimeout(()=>{AR.inp={...(AR.inp||{}),on:0}},180);return true}if(k===' '){AR.inp={...q,x:P.x+(P.vx||0),y:P.y+(P.vy||0),d:(q.d||0)+1};return true}return false},
  msg(s){return `🤼 ${arNm(s.pl[0])} ${s.pt[s.pl[0]]} : ${s.pt[s.pl[1]]} ${arNm(s.pl[1])}${s.wait>0&&s.last?' — '+s.last:''}`},
  paint(x,s,me,w,h){x.fillStyle='#f2e8cf';x.fillRect(0,0,w,h);x.fillStyle='#e9c46a';x.beginPath();x.arc(w/2,h/2,.44*w,0,7);x.fill();x.strokeStyle='#bc6c25';x.lineWidth=w*.015;x.stroke();x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=2;x.beginPath();x.moveTo(w*.44,h*.4);x.lineTo(w*.44,h*.6);x.moveTo(w*.56,h*.4);x.lineTo(w*.56,h*.6);x.stroke();
    s.pl.forEach((pw,k)=>{const P=s.p[pw];x.fillStyle=k?'#4361ee':'#e0446c';x.beginPath();x.arc(P.x*w,P.y*h,.07*w,0,7);x.fill();x.font=`${w*.08}px sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(k?'🐻':'🐷',P.x*w,P.y*h);
      if(pw===me){x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.arc(P.x*w,P.y*h,.078*w,0,7);x.stroke();if(P.cd>0){x.strokeStyle='#ffd166';x.beginPath();x.arc(P.x*w,P.y*h,.09*w,-Math.PI/2,-Math.PI/2+Math.PI*2*(1-P.cd/1.2));x.stroke()}}});
    if(s.wait>0)txt5(x,s.last&&s.wait<1.3?s.last:'Sẵn sàng…',w/2,h*.15,w*.05)}});

/* 4. Pháo đài */
function tkTer(sd){const R=seeded(sd+3),a=[R()*6,R()*6,R()*6],H=[];for(let i=0;i<=100;i++){const u=i/100;H.push(.42+.08*Math.sin(u*5+a[0])+.05*Math.sin(u*11+a[1])+.03*Math.sin(u*19+a[2]))}return H}
const tkH=(H,x)=>{const i=cl5(x,0,1)*100,k=Math.floor(i),f=i-k;return H[Math.min(100,k)]*(1-f)+H[Math.min(100,k+1)]*f};
arReg({k:'tank',n:'Pháo đài',e:'💣',cat:'action',cv:1,ar:.62,desc:'Hai pháo đài hai bên ngọn đồi. Đến lượt, kéo ngược từ pháo của bạn rồi thả để bắn (kéo xa = bắn mạnh). Để ý mũi tên GIÓ ở trên — gió đổi mỗi lượt và làm lệch đạn! Đạn nổ khoét đất, trúng càng gần càng mất nhiều máu. Ai hết máu trước thua.',
  dims:[],init:(p,r,a,b)=>{const sd=Math.floor(r()*1e6);return {H:tkTer(sd),hp:{[a]:100,[b]:100},tx:{[a]:.12,[b]:.88},wd:+(r()*.6-.3).toFixed(2),pr:null,pl:[a,b],turn:a,win:'',last:''}},
  act(s,a,w){if(!arMy(s,w)||s.pr||!isFinite(a.vx)||!isFinite(a.vy)||Math.hypot(a.vx,a.vy)>2.7)return null;s=arCl(s);const X=s.tx[w];s.pr={x:X,y:tkH(s.H,X)-.04,vx:a.vx*.62,vy:a.vy*.62,t:0};s.last='';return s},
  tick(s,dt){const P=s.pr;if(!P)return false;for(let k=0;k<4;k++){const h=dt/4;P.vx+=s.wd*h*.7;P.vy+=.9*h;P.x+=P.vx*h;P.y+=P.vy*h;P.t+=h;
      if(P.x<-.1||P.x>1.1||P.t>8||P.y>=tkH(s.H,P.x)){const ex=P.x,ey=P.y;s.pr=null;if(ex>=0&&ex<=1){for(let i=0;i<=100;i++){const d=Math.abs(i/100-ex);if(d<.06)s.H[i]=Math.min(.6,Math.max(s.H[i],ey+Math.sqrt(.0036-d*d)*.8))}}
        let msg=[];s.pl.forEach(p=>{const d=Math.hypot(s.tx[p]-ex,tkH(s.H,s.tx[p])-.02-ey);if(d<.1){const dm=Math.round(45*(1-d/.1));s.hp[p]=Math.max(0,s.hp[p]-dm);msg.push(`${arNm(p)} −${dm}`)}});s.last=msg.length?'💥 '+msg.join(', '):'💨 Trượt';
        const dead=s.pl.filter(p=>s.hp[p]<=0);if(dead.length){arWin(s,dead.length===2?'draw':arOth(s,dead[0]));return true}s.turn=arOth(s,s.turn);s.wd=+(Math.random()*.6-.3).toFixed(2);return true}}return 'fast'},
  ptr(t,p){const s=AR.s;aimPtr(t,{x:p.x,y:p.y},.62,s&&!s.win&&!s.pr&&arMy(s,arMe()))},
  msg(s,me){return `❤️ ${arNm(s.pl[0])} ${s.hp[s.pl[0]]} · ${arNm(s.pl[1])} ${s.hp[s.pl[1]]} — ${s.pr?'💣 …':arMy(s,me)?'👉 kéo ngược từ pháo rồi thả':'lượt '+arNm(s.turn)}${s.last?' · '+s.last:''}`},
  paint(x,s,me,w,h){const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#ffd6a5');g.addColorStop(1,'#fdffb6');x.fillStyle=g;x.fillRect(0,0,w,h);
    x.fillStyle='#6a994e';x.beginPath();x.moveTo(0,h);for(let i=0;i<=100;i++)x.lineTo(i/100*w,s.H[i]*w);x.lineTo(w,h);x.fill();
    s.pl.forEach((pw,k)=>{const X=s.tx[pw],Y=tkH(s.H,X);x.fillStyle=k?'#4361ee':'#e0446c';x.fillRect((X-.035)*w,(Y-.035)*w,.07*w,.035*w);x.beginPath();x.arc(X*w,(Y-.035)*w,.02*w,Math.PI,0);x.fill();
      x.fillStyle='#2b1a30';x.fillRect((X-.04)*w,(Y-.075)*w,.08*w,.01*w);x.fillStyle='#52b788';x.fillRect((X-.04)*w,(Y-.075)*w,.08*w*s.hp[pw]/100,.01*w);txt5(x,(pw===me?'👉':'')+arNm(pw),X*w,(Y-.095)*w,w*.026)});
    txt5(x,`Gió ${s.wd>0?'→':s.wd<0?'←':'·'} ${Math.abs(Math.round(s.wd*100))}`,w/2,w*.04,w*.032,'#5f0f40');
    if(s.pr){x.fillStyle='#2b1a30';x.beginPath();x.arc(s.pr.x*w,s.pr.y*w,.01*w,0,7);x.fill()}else if(arMy(s,arMe())&&!s.win){const X=s.tx[arMe()];aimDraw(x,w,{x:X,y:tkH(s.H,X)-.04},'#5f0f40')}}});

/* 5. Bi-a */
const PL5={H:1.6,pk:[[0,0],[1,0],[0,.8],[1,.8],[0,1.6],[1,1.6]],pr:.058},PLC=['#ffd60a','#1d4ed8','#e63946','#7b2cbf','#f77f00','#2d6a4f','#8d0801','#111','#ff70a6'];
function plRack(){const B=[{x:.5,y:1.25,vx:0,vy:0,r:.028,k:'c'}];let n=0;for(let row=0;row<4&&n<9;row++)for(let c=0;c<=row&&n<9;c++){B.push({x:.5+(c-row/2)*.058,y:.42-row*.05,vx:0,vy:0,r:.028,k:n});n++}return B}
arReg({k:'pool',n:'Bi-a',e:'🎱',cat:'action',cv:1,ar:1.6,desc:'Bàn bi-a 6 lỗ với 9 bi màu. Đến lượt, kéo ngược từ bất kỳ đâu rồi thả để thọc bi trắng (kéo xa = mạnh). Mỗi bi màu rơi xuống lỗ được 1 điểm và bạn được đánh tiếp; không vào bi nào thì đổi lượt. Lỡ đưa bi trắng xuống lỗ bị trừ 1 điểm. Hết bi, ai nhiều điểm hơn thắng.',
  dims:[],init:(p,r,a,b)=>({bs:plRack(),pts:{[a]:0,[b]:0},mov:0,got:0,pl:[a,b],turn:a,win:'',last:''}),
  act(s,a,w){if(!arMy(s,w)||s.mov||!isFinite(a.vx)||!isFinite(a.vy)||Math.hypot(a.vx,a.vy)>2.7)return null;s=arCl(s);const c=s.bs.find(b=>b.k==='c');c.vx=a.vx*1.1;c.vy=a.vy*1.1;s.mov=1;s.got=0;s.scr=0;s.last='';return s},
  tick(s,dt){if(!s.mov)return false;phBalls(s.bs,dt,1,PL5.H,.9);s.bs.forEach(b=>{if(b.gone)return;if(PL5.pk.some(([px,py])=>Math.hypot(b.x-px,b.y-py)<PL5.pr)){b.gone=1;b.vx=b.vy=0;if(b.k==='c')s.scr=1;else{s.got++;s.pts[s.turn]++}}});
    if(!phStill(s.bs))return 'fast';s.mov=0;const w=s.turn;if(s.scr){s.pts[w]=Math.max(0,s.pts[w]-1);const c=s.bs.find(b=>b.k==='c');Object.assign(c,{gone:0,x:.5,y:1.25,vx:0,vy:0});s.last=`😬 ${arNm(w)} đưa bi trắng xuống lỗ −1`}
    else s.last=s.got?`🎯 ${arNm(w)} +${s.got}`:'';s.bs=s.bs.filter(b=>!b.gone||b.k==='c');s.bs.forEach(b=>{b.vx=b.vy=0});if(!s.bs.some(b=>b.k!=='c')){arCmp(s,s.pts[s.pl[0]],s.pts[s.pl[1]]);return true}if(!s.got||s.scr)s.turn=arOth(s,w);return true},
  ptr(t,p){const s=AR.s;aimPtr(t,p,PL5.H,s&&!s.win&&!s.mov&&arMy(s,arMe()))},
  msg(s,me){return `🎱 ${arNm(s.pl[0])} ${s.pts[s.pl[0]]} · ${arNm(s.pl[1])} ${s.pts[s.pl[1]]} — ${s.mov?'…':arMy(s,me)?'👉 kéo ngược rồi thả để đánh bi trắng':'lượt '+arNm(s.turn)}${s.last?' · '+s.last:''}`},
  paint(x,s,me,w,h){x.fillStyle='#6f4518';x.fillRect(0,0,w,h);x.fillStyle='#2d6a4f';x.fillRect(w*.02,w*.02,w*.96,h-w*.04);x.fillStyle='#111';PL5.pk.forEach(([px,py])=>{x.beginPath();x.arc(cl5(px,.03,.97)*w,cl5(py,.03,PL5.H-.03)*w,PL5.pr*w*.75,0,7);x.fill()});
    s.bs.forEach(b=>{if(b.gone)return;x.fillStyle=b.k==='c'?'#fff':PLC[b.k];x.beginPath();x.arc(b.x*w,b.y*w,b.r*w,0,7);x.fill();if(b.k!=='c'){x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.arc(b.x*w,b.y*w,b.r*w*.45,0,7);x.fill();txt5(x,String(b.k+1),b.x*w,b.y*w+1,b.r*w*.7,'#111')}});
    const c=s.bs.find(b=>b.k==='c');if(c&&!s.mov&&!s.win&&arMy(s,arMe()))aimDraw(x,w,c,'#fff')}});

/* 6. Xếp khối đối kháng */
const TT_W=10,TT_H=18,TT_P=[[[0,1],[1,1],[2,1],[3,1]],[[0,0],[1,0],[0,1],[1,1]],[[1,0],[0,1],[1,1],[2,1]],[[0,0],[0,1],[1,1],[2,1]],[[2,0],[0,1],[1,1],[2,1]],[[1,0],[2,0],[0,1],[1,1]],[[0,0],[1,0],[1,1],[2,1]]],TT_C=['#4cc9f0','#ffd60a','#9d4edd','#4361ee','#f77f00','#52b788','#e63946'];
const ttRot=(c,r)=>{let P=c;for(let k=0;k<r;k++)P=P.map(([x,y])=>[2-y,x]);return P};
function ttFit(T,p){return ttRot(TT_P[p.k],p.r).every(([dx,dy])=>{const x=p.x+dx,y=p.y+dy;return x>=0&&x<TT_W&&y<TT_H&&(y<0||!T.g[y*TT_W+x])})}
function ttNew(T){T.p={k:T.nx,r:0,x:3,y:-1};T.nx=Math.floor(T.R()*7);if(!ttFit(T,T.p))T.over=1}
function ttLock(T){ttRot(TT_P[T.p.k],T.p.r).forEach(([dx,dy])=>{const y=T.p.y+dy;if(y>=0)T.g[y*TT_W+T.p.x+dx]=T.p.k+1;else T.over=1});let n=0;for(let y=TT_H-1;y>=0;y--){if(T.g.slice(y*TT_W,y*TT_W+TT_W).every(Boolean)){T.g.splice(y*TT_W,TT_W);T.g.unshift(...Array(TT_W).fill(0));n++;y++}}
  T.ln+=n;T.sc+=[0,100,300,500,800][n];if(!T.over)ttNew(T);arAct({sc:T.sc,x:{ln:T.ln,g:T.g.map(v=>v?1:0).join(''),o:T.over?1:0,sn:n}})}
function ttMv(dx,dr,drop){const T=AR.tt;if(!T||T.over||!AR.s||AR.s.win)return;if(drop){while(ttFit(T,{...T.p,y:T.p.y+1}))T.p.y++;ttLock(T);return}const q={...T.p,x:T.p.x+dx,r:(T.p.r+dr)%4};if(ttFit(T,q)){T.p=q;return}if(dr){for(const k of [-1,1,-2,2]){const z={...q,x:q.x+k};if(ttFit(T,z)){T.p=z;return}}}}
arReg({k:'tetr',n:'Xếp khối đối kháng',e:'🧱',cat:'action',cv:1,ar:1.35,desc:'Mỗi người một bàn xếp khối riêng, các khối rơi giống nhau. Xếp kín hàng ngang để xoá hàng; xoá từ 2 hàng trở lên cùng lúc sẽ ĐẨY hàng rác sang bàn người ấy! Chạm bên trái/phải để dời khối, chạm giữa để xoay, vuốt xuống để thả nhanh (máy tính: ←/→, ↑ xoay, Space thả). Ai bị khối chạm nóc trước thua; hết giờ ai xoá nhiều hàng hơn thắng.',
  dims:[{k:'T',l:'Thời gian',o:[[120,'2 phút'],[180,'3 phút']]}],init:(p,r,a,b)=>({sd:Math.floor(r()*1e6),T:p.T,sc:{[a]:0,[b]:0},x:{},gb:{[a]:0,[b]:0},pl:[a,b],win:''}),
  act(s,a,w){if(s.win||!s.pl.includes(w)||!a.x)return null;s=arCl(s);s.sc[w]=a.sc|0;s.x[w]={ln:a.x.ln|0,g:String(a.x.g||'').slice(0,TT_W*TT_H),o:a.x.o?1:0};const o=arOth(s,w);if(a.x.sn>=2)s.gb[o]+=a.x.sn-1;if(a.x.o){arWin(s,o)}return s},
  tick(s,dt){const a=Math.ceil(s.T);s.T-=dt;if(s.T<=0){const L=p=>(s.x[p]||{}).ln||0;arCmp(s,L(s.pl[0])*1e5+s.sc[s.pl[0]],L(s.pl[1])*1e5+s.sc[s.pl[1]]);return true}return Math.ceil(s.T)!==a},
  ptr(t,p,st){if(t==='down'){AR.tts={x:p.x,y:p.y,t:performance.now()};return}if(t!=='up'||!AR.tts)return;const dy=p.y-AR.tts.y,dx=p.x-AR.tts.x;if(dy>.08&&Math.abs(dy)>Math.abs(dx)){ttMv(0,0,1);return}if(Math.abs(dx)>.08){ttMv(dx>0?1:-1,0);return}
    if(p.x<.65){const r=p.x/.65;if(r<.33)ttMv(-1,0);else if(r>.67)ttMv(1,0);else ttMv(0,1)}},
  key(k){if(k==='ArrowLeft'){ttMv(-1,0);return true}if(k==='ArrowRight'){ttMv(1,0);return true}if(k==='ArrowUp'){ttMv(0,1);return true}if(k==='ArrowDown'){const T=AR.tt;if(T&&ttFit(T,{...T.p,y:T.p.y+1}))T.p.y++;return true}if(k===' '){ttMv(0,0,1);return true}return false},
  msg(s){return `⏱️ ${Math.max(0,Math.ceil(s.T))}s · ${s.pl.map(p=>arNm(p)+' '+((s.x[p]||{}).ln||0)+' hàng').join(' · ')}`},
  paint(x,s,me,w,h){const id=AR.id+':'+s.sd;if(!AR.tt||AR.tt.id!==id){AR.tt={id,R:seeded(s.sd+11),g:Array(TT_W*TT_H).fill(0),sc:0,ln:0,gd:0,nx:0,acc:0,lt:performance.now(),over:0};AR.tt.nx=Math.floor(AR.tt.R()*7);ttNew(AR.tt)}
    const T=AR.tt,now=performance.now(),dt=Math.min(.1,(now-T.lt)/1000);T.lt=now;if(!s.win&&!T.over){T.acc+=dt;const sp=Math.max(.12,.65-T.ln*.02);if(T.acc>sp){T.acc=0;if(ttFit(T,{...T.p,y:T.p.y+1}))T.p.y++;else ttLock(T)}
      const gb=(s.gb[me]||0)-T.gd;if(gb>0){T.gd+=gb;for(let k=0;k<gb;k++){T.g.splice(0,TT_W);const hole=Math.floor(Math.random()*TT_W);T.g.push(...[...Array(TT_W)].map((_,i)=>i===hole?0:8))}if(!ttFit(T,T.p)){T.over=1;arAct({sc:T.sc,x:{ln:T.ln,g:'',o:1}})}}}
    x.fillStyle='#14111f';x.fillRect(0,0,w,h);const cs=Math.min(w*.62/TT_W,h*.96/TT_H),ox=w*.02,oy=(h-cs*TT_H)/2;x.fillStyle='#231d36';x.fillRect(ox,oy,cs*TT_W,cs*TT_H);
    const cell=(gx,gy,c,X,Y,S)=>{x.fillStyle=c;x.fillRect(X+gx*S+1,Y+gy*S+1,S-2,S-2)};T.g.forEach((v,i)=>{if(v)cell(i%TT_W,(i/TT_W)|0,v===8?'#6c757d':TT_C[v-1],ox,oy,cs)});
    if(!T.over){let gy=T.p.y;while(ttFit(T,{...T.p,y:gy+1}))gy++;ttRot(TT_P[T.p.k],T.p.r).forEach(([dx,dy])=>{if(gy+dy>=0){x.fillStyle='rgba(255,255,255,.12)';x.fillRect(ox+(T.p.x+dx)*cs+1,oy+(gy+dy)*cs+1,cs-2,cs-2)}if(T.p.y+dy>=0)cell(T.p.x+dx,T.p.y+dy,TT_C[T.p.k],ox,oy)})}
    const rx=ox+cs*TT_W+w*.03,rw=w-rx-w*.02;txt5(x,'Tiếp theo',rx+rw/2,oy+12,w*.03,'#bbb');ttRot(TT_P[T.nx],0).forEach(([dx,dy])=>cell(dx,dy,TT_C[T.nx],rx+rw*.2,oy+26,rw*.18));
    txt5(x,`Bạn: ${T.ln} hàng`,rx+rw/2,oy+cs*4.5,w*.032,'#fff');const o=arOth(s,me),O=s.x[o]||{},ms=rw/TT_W;txt5(x,`${arNm(o)}: ${O.ln||0}`,rx+rw/2,oy+cs*6,w*.03,'#ffb3c6');
    const oy2=oy+cs*7;x.fillStyle='#231d36';x.fillRect(rx,oy2,rw,ms*TT_H);String(O.g||'').split('').forEach((v,i)=>{if(v==='1'){x.fillStyle='#ff8fab';x.fillRect(rx+(i%TT_W)*ms,oy2+((i/TT_W)|0)*ms,ms-1,ms-1)}});
    if(T.over)txt5(x,'💥 Chạm nóc!',ox+cs*TT_W/2,h/2,w*.06,'#ff6b6b');txt5(x,'◀  ⟳  ▶',ox+cs*TT_W/2,h-8,w*.03,'rgba(255,255,255,.35)')}});

/* 7. Ném rổ */
arReg({k:'hoop',n:'Ném rổ',e:'🏀',cat:'action',cv:1,ar:1.4,desc:'Trong thời gian quy định, vuốt ngón tay từ quả bóng LÊN phía rổ để ném (vuốt mạnh = ném xa). Rổ chạy qua lại và càng lúc càng nhanh. Mỗi quả vào rổ 2 điểm, ném liền 3 quả trúng thì mỗi quả sau được 3 điểm. Hai bạn cùng chơi một lúc — hết giờ ai nhiều điểm hơn thắng.',
  dims:[{k:'T',l:'Thời gian',o:[[30,'30 giây'],[45,'45 giây']]}],init:(p,r,a,b)=>({T:p.T,T0:p.T,sc:{[a]:0,[b]:0},x:{},pl:[a,b],win:''}),
  act(s,a,w){return selfScore(s,a,w)},
  tick(s,dt){const a=Math.ceil(s.T);s.T-=dt;if(s.T<=0){arCmp(s,s.sc[s.pl[0]],s.sc[s.pl[1]]);return true}return Math.ceil(s.T)!==a},
  ptr(t,p,st){const H=1.4,s=AR.s;if(!s||s.win)return;const P={x:p.x,y:p.y*H};if(t==='down'){AR.hs={x:P.x,y:P.y,t:performance.now()};return}
    if(t==='up'&&AR.hs){const R=AR.hp5;if(!R||R.b)return;const dx=P.x-AR.hs.x,dy=P.y-AR.hs.y,dtm=Math.max(.05,(performance.now()-AR.hs.t)/1000);AR.hs=null;if(dy>-.05)return;R.b={x:.5,y:1.22,vx:cl5(dx/dtm*.35,-.8,.8),vy:cl5(dy/dtm*.42,-2.6,-1.1),pz:0}}},
  msg(s){return `⏱️ ${Math.max(0,Math.ceil(s.T))}s · 🏀 ${arNm(s.pl[0])} ${s.sc[s.pl[0]]||0} · ${arNm(s.pl[1])} ${s.sc[s.pl[1]]||0}`},
  paint(x,s,me,w,h){const id=AR.id;if(!AR.hp5||AR.hp5.id!==id)AR.hp5={id,sc:0,st:0,b:null,lt:performance.now(),t:0,fx:0};const R=AR.hp5,now=performance.now(),dt=Math.min(.05,(now-R.lt)/1000);R.lt=now;R.t+=dt;
    const el=s.T0-s.T,hx=.5+.3*Math.sin(R.t*(1+el*.03)),hy=.38;
    x.fillStyle='#ffe8d6';x.fillRect(0,0,w,h);x.fillStyle='#ddbea9';x.fillRect(0,h*.9,w,h*.1);x.fillStyle='#fff';x.fillRect((hx-.13)*w,(hy-.2)*w,.26*w,.17*w);x.strokeStyle='#cb997e';x.lineWidth=3;x.strokeRect((hx-.13)*w,(hy-.2)*w,.26*w,.17*w);
    if(R.b&&!s.win){const b=R.b;const py=b.y;b.vy+=2.6*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(!b.pz&&b.vy>0&&py<hy&&b.y>=hy){if(Math.abs(b.x-hx)<.065){b.pz=1;R.st++;R.sc+=R.st>3?3:2;R.fx=now;arAct({sc:R.sc})}else if(Math.abs(b.x-hx)<.1){b.vx=(b.x-hx)*6;b.vy=-Math.abs(b.vy)*.4;R.st=0}}if(b.y>1.45||b.x<-.1||b.x>1.1){if(!b.pz)R.st=0;R.b=null}}
    x.strokeStyle='#e85d04';x.lineWidth=w*.012;x.beginPath();x.ellipse(hx*w,hy*w,.07*w,.018*w,0,0,7);x.stroke();x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=1.5;for(let k=-3;k<=3;k++){x.beginPath();x.moveTo((hx+k*.02)*w,hy*w);x.lineTo((hx+k*.014)*w,(hy+.07)*w);x.stroke()}
    const b=R.b||{x:.5,y:1.22};x.font=`${w*.11}px sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText('🏀',b.x*w,b.y*w);
    if(now-R.fx<600)txt5(x,R.st>3?'+3 🔥':'+2',hx*w,(hy-.25)*w,w*.07,'#e85d04');const o=arOth(s,me);txt5(x,`Bạn ${R.sc}${R.st>=3?' 🔥':''}`,12,20,w*.045,'#2b1a30','left');txt5(x,`${arNm(o)} ${s.sc[o]||0}`,w-12,20,w*.04,'#9d0208','right');if(!R.b)txt5(x,'↑ vuốt lên để ném',w/2,1.34*w,w*.035,'rgba(0,0,0,.4)')}});

/* 8. Đặt bom */
const BM=11;
function bmGrid(sd){const R=seeded(sd+5),G=[];for(let y=0;y<BM;y++)for(let x=0;x<BM;x++){const safe=(x+y<=2)||(x+y>=2*BM-4);G.push(x%2&&y%2?2:!safe&&R()<.55?1:0)}return G}
arReg({k:'bomb',n:'Đặt bom',e:'💥',cat:'action',cv:1,ar:1,desc:'Hai bạn ở hai góc mê cung đầy thùng gỗ. Kéo ngón tay theo hướng muốn đi (máy tính: phím mũi tên), CHẠM NHANH để đặt bom (Space). Bom nổ sau 2 giây theo hình chữ thập, phá thùng gỗ và có thể rơi ra 🔥 tăng tầm nổ hoặc 💣 thêm bom. Ai dính vụ nổ (kể cả bom của chính mình) là thua!',
  dims:[],init:(p,r,a,b)=>({sd:Math.floor(r()*1e6),G:bmGrid(Math.floor(r()*1e6)),p:{[a]:{x:0,y:0,b:0,rg:2,mx:1,mt:0},[b]:{x:BM-1,y:BM-1,b:0,rg:2,mx:1,mt:0}},bs:[],fl:[],pu:{},cd:1.5,pl:[a,b],win:''}),
  act(){return null},
  tick(s,dt,inp){if(s.cd>0){s.cd-=dt;return 'fast'}const blocked=(x,y)=>!in7(x,y,BM)||s.G[y*BM+x]||s.bs.some(b=>b.x===x&&b.y===y);
    s.pl.forEach(w=>{const P=s.p[w],q=inp[w]||{};P.mt-=dt;if(q.d&&P.mt<=0){const [dx,dy]={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]}[q.d]||[0,0];if((dx||dy)&&!blocked(P.x+dx,P.y+dy)){P.x+=dx;P.y+=dy;P.mt=.17;const k=P.y*BM+P.x,u=s.pu[k];if(u){if(u==='r')P.rg++;else P.mx++;delete s.pu[k]}}}
      if(q.b!=null&&q.b!==P.b){P.b=q.b;if(s.bs.filter(b=>b.o===w).length<P.mx&&!s.bs.some(b=>b.x===P.x&&b.y===P.y))s.bs.push({x:P.x,y:P.y,t:2,o:w,rg:P.rg})}});
    s.fl.forEach(f=>f.t-=dt);s.fl=s.fl.filter(f=>f.t>0);s.bs.forEach(b=>b.t-=dt);let boom=s.bs.filter(b=>b.t<=0);
    while(boom.length){const b=boom.pop();s.bs=s.bs.filter(q=>q!==b);s.fl.push({x:b.x,y:b.y,t:.45});O4.forEach(([dx,dy])=>{for(let k=1;k<=b.rg;k++){const x=b.x+dx*k,y=b.y+dy*k;if(!in7(x,y,BM))break;const i=y*BM+x;if(s.G[i]===2)break;s.fl.push({x,y,t:.45});
      const ch=s.bs.find(q=>q.x===x&&q.y===y);if(ch&&!boom.includes(ch)){ch.t=0;boom.push(ch)}if(s.G[i]===1){s.G[i]=0;const R=Math.random();if(R<.3)s.pu[i]=R<.15?'r':'b';break}}})}
    const dead=s.pl.filter(w=>s.fl.some(f=>f.x===s.p[w].x&&f.y===s.p[w].y));if(dead.length){arWin(s,dead.length===2?'draw':arOth(s,dead[0]));return true}return 'fast'},
  ptr(t,p,st){const q=AR.inp||{b:0};if(t==='down'){AR.bm5={x:p.x,y:p.y,t:performance.now()};return}if(!AR.bm5)return;const dx=p.x-AR.bm5.x,dy=p.y-AR.bm5.y;
    if(t==='move'){if(Math.hypot(dx,dy)>.035)AR.inp={...q,d:Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u')};return}
    if(t==='up'){if(Math.hypot(dx,dy)<.03&&performance.now()-AR.bm5.t<250)AR.inp={...q,d:'',b:(q.b||0)+1};else AR.inp={...q,d:''};AR.bm5=null}},
  key(k){const q=AR.inp||{b:0},m={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r'}[k];if(m){AR.inp={...q,d:m};clearTimeout(AR.bmk);AR.bmk=setTimeout(()=>{AR.inp={...(AR.inp||{}),d:''}},200);return true}if(k===' '){AR.inp={...q,b:(q.b||0)+1};return true}return false},
  msg(s,me){const P=s.p[me]||{};return s.cd>0?'⏱️ Chuẩn bị…':`💣 ${P.mx||1} bom · 🔥 tầm ${P.rg||2} — kéo để đi, chạm nhanh để đặt bom`},
  paint(x,s,me,w,h){const cs=w/BM;x.fillStyle='#95d5b2';x.fillRect(0,0,w,h);s.G.forEach((v,i)=>{const X=(i%BM)*cs,Y=((i/BM)|0)*cs;if(v===2){x.fillStyle='#495057';x.fillRect(X+1,Y+1,cs-2,cs-2)}else if(v===1){x.fillStyle='#bc8a5f';x.fillRect(X+2,Y+2,cs-4,cs-4);x.strokeStyle='#7f5539';x.lineWidth=2;x.strokeRect(X+4,Y+4,cs-8,cs-8)}});
    const em=(e,gx,gy,k)=>{x.font=`${cs*(k||.8)}px sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(e,gx*cs+cs/2,gy*cs+cs/2)};Object.entries(s.pu).forEach(([i,u])=>em(u==='r'?'🔥':'💣',i%BM,(i/BM)|0,.6));
    s.bs.forEach(b=>em('💣',b.x,b.y,.75+.08*Math.sin(b.t*14)));s.fl.forEach(f=>{x.fillStyle='rgba(255,140,0,.75)';x.fillRect(f.x*cs,f.y*cs,cs,cs);em('🔥',f.x,f.y,.7)});
    s.pl.forEach((pw,k)=>{const P=s.p[pw];em(k?'🐻':'🐷',P.x,P.y,.85);if(pw===me){x.strokeStyle='#fff';x.lineWidth=2;x.strokeRect(P.x*cs+2,P.y*cs+2,cs-4,cs-4)}})}});

/* 9. Đua tô hình (Nonogram) */
function nnGen(sd,n){const R=seeded(sd+9);let g;do{g=[...Array(n*n)].map(()=>R()<.58?1:0)}while(g.filter(Boolean).length<n*n*.45);return g}
const nnClue=L=>{const r=[];let c=0;L.forEach(v=>{if(v)c++;else if(c){r.push(c);c=0}});if(c)r.push(c);return r.length?r:[0]};
arReg({k:'nono',n:'Đua tô hình',e:'🖼️',cat:'mind',rt:1,desc:'Cả hai cùng giải MỘT bức tranh ô vuông (Nonogram). Con số ở đầu mỗi hàng/cột cho biết các đoạn ô tô màu liên tiếp theo thứ tự — ví dụ “2 1” là 2 ô liền, rồi cách ít nhất 1 ô, rồi 1 ô. Chạm để tô ô, bật chế độ ✖ để đánh dấu ô chắc chắn trống. Ai tô đúng toàn bộ tranh trước thắng!',
  dims:[{k:'n',l:'Cỡ tranh',o:[[5,'5×5'],[7,'7×7']]}],init:(p,r,a,b)=>{const sd=Math.floor(r()*1e6);return {sd,n:p.n,g:nnGen(sd,p.n),v:{[a]:Array(p.n*p.n).fill(0),[b]:Array(p.n*p.n).fill(0)},pl:[a,b],win:''}},
  act(s,a,w){const n=s.n;if(s.win||!s.pl.includes(w)||!(a.i>=0&&a.i<n*n)||![0,1,2].includes(a.v))return null;s=arCl(s);s.v[w][a.i]=a.v;if(s.g.every((v,i)=>!!v===(s.v[w][i]===1)))arWin(s,w);return s},
  msg(s){const pr=w=>s.v[w].filter((v,i)=>v===1&&s.g[i]).length,tot=s.g.filter(Boolean).length;return s.pl.map(w=>`${arNm(w)} ${pr(w)}/${tot}`).join(' · ')},
  view(el,s,me){const n=s.n,V=s.v[me],R=[...Array(n)].map((_,y)=>nnClue(s.g.slice(y*n,y*n+n))),C=[...Array(n)].map((_,x)=>nnClue([...Array(n)].map((_,y)=>s.g[y*n+x]))),cs=Math.floor(Math.min((el.clientWidth||340)*.78,360)/n),md=AR.nnm||1;
    el.innerHTML=`<div class="nn" style="--cs:${cs}px;--n:${n}"><div></div><div class="nn-c">${C.map(c=>`<div>${c.join('<br>')}</div>`).join('')}</div><div class="nn-r">${R.map(r=>`<div>${r.join(' ')}</div>`).join('')}</div>
      <div class="nn-g">${V.map((v,i)=>`<button data-i="${i}" class="${v===1?'on':v===2?'x':''}">${v===2?'✖':''}</button>`).join('')}</div></div>
      <div class="g-chips" style="margin-top:8px"><button class="chip ${md===1?'on':''}" data-m="1">⬛ Tô</button><button class="chip ${md===2?'on':''}" data-m="2">✖ Đánh dấu trống</button></div>`;
    el.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{AR.nnm=+b.dataset.m;AR.dirty=true;arPaint()});el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;arAct({i,v:V[i]===md?0:md})})}});

/* 10. Đua tắt đèn */
const ltT=(b,n,i)=>{const [x,y]=xy7(i,n);[[0,0],...O4].forEach(([dx,dy])=>{if(in7(x+dx,y+dy,n))b[(y+dy)*n+x+dx]^=1})};
arReg({k:'lights',n:'Đua tắt đèn',e:'💡',cat:'mind',rt:1,desc:'Cả hai nhận CÙNG một bảng đèn đang sáng. Chạm một ô sẽ đảo trạng thái ô đó và 4 ô kề (trên, dưới, trái, phải): sáng thành tắt, tắt thành sáng. Ai tắt hết toàn bộ đèn trước thắng! Mẹo: tắt từ hàng trên xuống bằng cách chạm ô ngay bên dưới đèn còn sáng.',
  dims:[{k:'n',l:'Bảng',o:[[4,'4×4'],[5,'5×5']]},{k:'k',l:'Độ khó',o:[[5,'Dễ'],[9,'Khó']]}],init:(p,r,a,b)=>{const n=p.n,B=Array(n*n).fill(0);const P=new Set();while(P.size<p.k)P.add(Math.floor(r()*n*n));P.forEach(i=>ltT(B,n,i));if(!B.some(Boolean))ltT(B,n,0);return {n,b0:B,v:{[a]:B.slice(),[b]:B.slice()},m:{[a]:0,[b]:0},pl:[a,b],win:''}},
  act(s,a,w){const n=s.n;if(s.win||!s.pl.includes(w)||!(a.i>=0&&a.i<n*n))return null;s=arCl(s);ltT(s.v[w],n,a.i);s.m[w]++;if(!s.v[w].some(Boolean))arWin(s,w);return s},
  msg(s){return s.pl.map(w=>`${arNm(w)} còn ${s.v[w].filter(Boolean).length} đèn (${s.m[w]} lần chạm)`).join(' · ')},
  view(el,s,me){const n=s.n;arGrid(el,n,n,0,()=>s.v[me].map((v,i)=>`<button class="lt5 ${v?'on':''}" data-i="${i}">${v?'💡':''}</button>`).join(''),'lt5g');
    const o=arOth(s,me),mini=`<div class="lt5m"><small>${esc(arNm(o))}</small><div style="grid-template-columns:repeat(${n},1fr)">${s.v[o].map(v=>`<i class="${v?'on':''}"></i>`).join('')}</div></div>`;el.insertAdjacentHTML('beforeend',mini);
    el.querySelectorAll('[data-i]').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();arAct({i:+b.dataset.i})}))}});

/* 11. Trí nhớ ô sáng */
function mxRound(s){const n=s.n,k=Math.min(n*n-2,3+s.rd),P=new Set();while(P.size<k)P.add(Math.floor(Math.random()*n*n));s.pt=[...P];s.ph='show';s.t=1.2+k*.25;s.ok={};s.bad={};s.got={}}
arReg({k:'mmx',n:'Trí nhớ ô sáng',e:'🧠',cat:'mind',rt:1,desc:'Một số ô trên lưới sẽ sáng lên trong chốc lát rồi tắt. Hãy nhớ và chạm lại ĐÚNG các ô vừa sáng! Chạm sai 1 ô là hỏng vòng đó. Mỗi vòng nhớ đúng hết được 1 điểm, ai xong nhanh hơn được thêm 1 điểm. Số ô tăng dần qua từng vòng.',
  dims:[{k:'n',l:'Lưới',o:[[4,'4×4'],[5,'5×5']]},{k:'R',l:'Số vòng',o:[[6,'6 vòng'],[9,'9 vòng']]}],init:(p,r,a,b)=>{const s={n:p.n,rd:0,pts:{[a]:0,[b]:0},pl:[a,b],win:'',last:''};mxRound(s);return s},
  act(s,a,w){if(s.win||s.ph!=='ans'||!s.pl.includes(w)||s.ok[w]||s.bad[w]||!(a.i>=0&&a.i<s.n*s.n))return null;s=arCl(s);const G=s.got[w]=s.got[w]||[];if(G.includes(a.i))return null;
    if(!s.pt.includes(a.i)){s.bad[w]=1;G.push(-1-a.i);return s}G.push(a.i);if(s.pt.every(i=>G.includes(i))){const first=!s.pl.some(p=>s.ok[p]);s.ok[w]=1;s.pts[w]+=first?2:1}return s},
  tick(s,dt){if(s.ph==='show'){s.t-=dt;if(s.t<=0){s.ph='ans';s.t=6+s.pt.length*.8;return true}return false}if(s.ph==='res'){s.t-=dt;if(s.t<=0){s.rd++;if(s.rd>=AR.p.R){arCmp(s,s.pts[s.pl[0]],s.pts[s.pl[1]]);return true}mxRound(s);return true}return false}
    const a=Math.ceil(s.t);s.t-=dt;if(s.t<=0||s.pl.every(p=>s.ok[p]||s.bad[p])){s.ph='res';s.t=1.8;s.last=s.pl.map(p=>`${arNm(p)} ${s.ok[p]?'✅':'❌'}`).join(' · ');return true}return Math.ceil(s.t)!==a},
  mask(s,fw){const m=arCl(s);if(s.ph==='ans')m.pt=m.pt.map(()=>-1);return m},
  msg(s){return `Vòng ${Math.min(s.rd+1,AR.p.R)}/${AR.p.R} · ${arNm(s.pl[0])} ${s.pts[s.pl[0]]} · ${arNm(s.pl[1])} ${s.pts[s.pl[1]]} — ${s.ph==='show'?'👀 Nhớ kỹ…':s.ph==='ans'?'👉 chạm lại các ô vừa sáng · ⏱️ '+Math.max(0,Math.ceil(s.t))+'s':s.last}`},
  view(el,s,me){const n=s.n,G=(s.got&&s.got[me])||[],sh=s.ph==='show'||s.ph==='res';arGrid(el,n,n,0,()=>[...Array(n*n)].map((_,i)=>{const lit=sh&&s.pt.includes(i),ok=G.includes(i),bad=G.includes(-1-i);return `<button class="mx5 ${lit?'lit':''} ${ok?'ok':''} ${bad?'bad':''}" data-i="${i}"></button>`}).join(''),'mx5g');
    if(s.ph==='ans'&&!s.ok[me]&&!s.bad[me])el.querySelectorAll('[data-i]').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();arAct({i:+b.dataset.i})}))}});

/* trò hợp sức: thông báo cùng thắng/cùng thua thay vì “Hoà” */
(function(){const _d=arDone;arDone=function(){if(AR.g&&AR.g.k==='mind'&&AR.s){const e=AR.s.end;setTimeout(()=>{toast(e==='win'?'🎉 Hai bạn cùng thắng! Thật đồng điệu 💞':'💔 Cùng thua rồi — chơi lại nhé!')},50);try{sfx(e==='win'?'fanfare':'tap')}catch(z){}return}return _d.apply(this,arguments)}})();
