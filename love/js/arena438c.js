/* ================= 4.38: 🎯 phần C — 34 trò THỬ TÀI KỸ NĂNG (sk38) =================
   Mỗi vòng hai bạn làm CÙNG một thử thách (cùng hạt giống ngẫu nhiên): trực tuyến thì làm song song trên máy mình,
   chung một máy thì lần lượt. Ai chính xác hơn (lệch ít hơn / điểm cao hơn) thắng vòng; thắng quá nửa số vòng là thắng trận. */
const K38S=[];
const fx2=v=>vn32(+(+v).toFixed(2));
const sec38=v=>`lệch ${fx2(v)} giây`,dg38=v=>`lệch ${vn32(+(+v).toFixed(1))}°`,ds38=v=>`lệch ${Math.round(v)}`,pc38=v=>`lệch ${vn32(+(+v).toFixed(1))}%`;
function sk38(d){const k='s38_'+d.k;K38.push(k);K38S.push(k);
  arReg({k,n:d.n,e:d.e,cat:d.cat||'speed',sk:1,desc:d.desc+' — Mỗi vòng hai bạn làm CÙNG một thử thách (trực tuyến: làm song song; chung máy: lần lượt). '+(d.better==='hi'?'Ai được nhiều hơn':'Ai lệch ít hơn')+' thắng vòng; thắng quá nửa số vòng là thắng trận.',
    dims:[...(d.dims||[]),{k:'rd',l:'Số vòng',o:[[3,'3 vòng'],[5,'5 vòng'],[7,'7 vòng']]}],
    init:(p,r,a,b)=>({pl:[a,b],sd:Math.floor(r()*1e9),r:0,ph:'play',v:{},wins:{[a]:0,[b]:0},tot:{[a]:0,[b]:0},hist:[],win:'',turn:AR.local?a:undefined}),
    act(s,a,w){if(s.win||s.ph!=='play'||!s.pl.includes(w)||a.r!==s.r||s.v[w]!=null||typeof a.v!=='number'||!isFinite(a.v))return null;if(s.turn&&s.turn!==w)return null;
      s=arCl(s);s.v[w]=a.v;s.tot[w]=+(s.tot[w]+a.v).toFixed(3);const o=arOth(s,w);if(s.v[o]==null){if(s.turn)s.turn=o;return s}
      const [A,B]=s.pl,va=s.v[A],vb=s.v[B],hi=d.better==='hi',rw=va===vb?'':(hi?va>vb:va<vb)?A:B;if(rw)s.wins[rw]++;s.hist.push({[A]:va,[B]:vb,w:rw});
      const rd=(AR.p&&AR.p.rd)||3,need=Math.floor(rd/2)+1;
      if(rw&&s.wins[rw]>=need)arWin(s,rw);else if(s.hist.length>=rd){if(s.wins[A]!==s.wins[B])arWin(s,s.wins[A]>s.wins[B]?A:B);else{const ta=s.tot[A],tb=s.tot[B];arWin(s,ta===tb?'draw':(hi?ta>tb:ta<tb)?A:B)}}
      s.ph='show';s.until=Date.now()+2600;return s},
    tick(s,dt,inp,now){if(s.ph==='show'&&!s.win&&now>=s.until){s.r++;s.v={};s.ph='play';if(s.turn!==undefined)s.turn=s.pl[s.r%2];return true}return false},
    msg(s,me){if(s.win)return '';const rd=(AR.p&&AR.p.rd)||3;if(s.ph==='show')return `📊 Kết quả vòng ${s.hist.length}`;if(s.turn)return `👉 Lượt ${arNm(s.turn)} — vòng ${s.r+1}/${rd}`;
      return s.v[me]!=null?`⏳ Chờ ${arNm(arOth(s,me))} làm xong…`:`🎯 Vòng ${s.r+1}/${rd} — làm thật chuẩn!`},
    view(el,s,me,p){skV38(d,el,s,me,p)}})}
function skV38(d,el,s,me,p){let R=el.querySelector('.sk38');if(!R){el.innerHTML='<div class="sk38"><div class="sk38-h"></div><div class="sk38-p"></div></div>';R=el.querySelector('.sk38')}
  const H=R.querySelector('.sk38-h'),P=R.querySelector('.sk38-p'),rd=p.rd||3,[A,B]=s.pl,f=v=>d.f?d.f(v):fx2(v),need=Math.floor(rd/2)+1;
  const pip=w=>`<div class="sk38-r ${w===me&&!AR.local?'me':''}"><b>${esc(arNm(w))}</b><span>${Array.from({length:need},(_,i)=>i<s.wins[w]?'🏅':'▫️').join('')}</span></div>`;
  const hh=`${pip(A)}<i>Vòng ${Math.min(s.r+1,rd)}/${rd}<small>${d.better==='hi'?'⬆️ cao hơn thắng':'🎯 lệch ít hơn thắng'}</small></i>${pip(B)}`;if(H.dataset.h!==hh){H.innerHTML=hh;H.dataset.h=hh}
  const who=AR.local?(s.turn||A):me,key=s.ph==='show'||s.win?'res:'+s.hist.length+':'+s.win:s.v[who]!=null?'wait:'+s.r:'play:'+s.sd+':'+s.r+':'+who;
  if(P.dataset.key===key)return;P.dataset.key=key;P.innerHTML='';
  if(key[0]==='r'){const L=s.hist[s.hist.length-1]||{},tb=s.hist.map((h,i)=>`<tr><td>V${i+1}</td><td class="${h.w===A?'w':''}">${f(h[A])}</td><td class="${h.w===B?'w':''}">${f(h[B])}</td></tr>`).join('');
    P.innerHTML=`<div class="sk38-res"><table><tr><th></th><th>${esc(arNm(A))}</th><th>${esc(arNm(B))}</th></tr>${tb}</table><div class="sk38-big">${s.win?(s.win==='draw'?'🤝 Hoà trận!':'🏆 '+esc(arNm(s.win))+' thắng trận!'):(L.w?'🏅 '+esc(arNm(L.w))+' thắng vòng '+s.hist.length:'🤝 Vòng này hoà')}</div>${s.win?'':'<div class="mu sm">Vòng sau bắt đầu ngay…</div>'}</div>`;return}
  if(key[0]==='w'){P.innerHTML=`<div class="sk38-wait">✅ Bạn: <b>${f(s.v[who])}</b><br>⏳ Đang chờ ${esc(arNm(arOth(s,who)))}…</div>`;return}
  const go=document.createElement('div');go.className='sk38-go';go.innerHTML=`<div class="sk38-tip">${d.tip||''}</div><button class="btn sk38-b big">▶️ ${AR.local?esc(arNm(who))+' — ':''}Bắt đầu vòng ${s.r+1}</button>`;P.appendChild(go);
  go.querySelector('button').onclick=()=>{P.innerHTML='';const r=rs38(s.sd+s.r*101+7),C=d.mk?d.mk(r,p):{},R0=s.r;let fin=false;
    const done=(v,txt)=>{if(fin)return;fin=true;v=+(+v).toFixed(3);const t=document.createElement('div');t.className='sk38-big';t.innerHTML=txt||f(v);P.appendChild(t);try{haptic(20)}catch(e){}
      setTimeout(()=>{if(AR.on&&AR.s&&AR.s.r===R0&&AR.s.ph==='play')arAct({r:R0,v,who})},1100)};
    try{d.w(P,C,done,r,p)}catch(e){console.error(e);done(d.better==='hi'?0:999)}}}
/* ---- tiện ích vẽ ---- */
function cv38(P,ar){const c=document.createElement('canvas'),w=Math.min(P.clientWidth||320,400),dp=Math.min(2,devicePixelRatio||1),H=Math.round(300*ar);c.width=Math.round(w*dp);c.height=Math.round(w*ar*dp);c.style.width=w+'px';c.style.height=Math.round(w*ar)+'px';c.className='sk38-cv';P.appendChild(c);
  const x=c.getContext('2d'),k=c.width/300;x.setTransform(k,0,0,k,0,0);const pt=e=>{const b=c.getBoundingClientRect(),q=300/(b.width||300);return {x:(e.clientX-b.left)*q,y:(e.clientY-b.top)*q}};
  return {c,x,W:300,H,pt,clr(bg){x.fillStyle=bg||'#fff8fb';x.fillRect(0,0,300,H)}}}
function loop38(el,f){let t0=null;const fr=t=>{if(!el.isConnected)return;if(t0==null)t0=t;if(f((t-t0)/1000)!==false)requestAnimationFrame(fr)};requestAnimationFrame(fr)}
function btn38(P,h,fn,cls){const b=document.createElement('button');b.className='btn sk38-b '+(cls||'');b.innerHTML=h;b.addEventListener('pointerdown',e=>{e.preventDefault();if(!b.disabled)fn(e,b)});P.appendChild(b);return b}
function tip38(P,h){const t=document.createElement('div');t.className='sk38-tip';t.innerHTML=h;P.appendChild(t);return t}
function row38(P){const d=document.createElement('div');d.className='sk38-row';P.appendChild(d);return d}
const T38=(x,t,X,Y,sz,c,al)=>{x.font=`700 ${sz||16}px system-ui,"Segoe UI Emoji","Apple Color Emoji",sans-serif`;x.fillStyle=c||'#2b1a30';x.textAlign=al||'center';x.textBaseline='middle';x.fillText(t,X,Y)};
const C38=(x,X,Y,R,c,st)=>{x.beginPath();x.arc(X,Y,Math.max(0,R),0,Math.PI*2);if(st){x.strokeStyle=c;x.lineWidth=st;x.stroke()}else{x.fillStyle=c;x.fill()}};
const L38=(x,a,b,c,w,dash)=>{x.strokeStyle=c;x.lineWidth=w||4;x.lineCap='round';if(dash)x.setLineDash(dash);x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke();if(dash)x.setLineDash([])};
const drag38=(V,on)=>{let dn=0;V.c.addEventListener('pointerdown',e=>{e.preventDefault();dn=1;try{V.c.setPointerCapture(e.pointerId)}catch(_){}on('down',V.pt(e))});V.c.addEventListener('pointermove',e=>{if(dn)on('move',V.pt(e))});
  ['pointerup','pointercancel'].forEach(k=>V.c.addEventListener(k,e=>{if(!dn)return;dn=0;on('up',V.pt(e))}))};
const ang38=(a,b)=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)));

/* ================= 1. CĂN GIỜ ================= */
function stopW38(P,C,done,hide){tip38(P,`Mục tiêu: <b class="rc32-hl">${fx2(C.T)} giây</b>${hide?' · đồng hồ ẩn hoàn toàn, tự đếm trong đầu!':' · số sẽ ẩn khi qua nửa chặng'}`);const D=document.createElement('div');D.className='sk38-clk';D.textContent=hide?'⏳':'0,00';P.appendChild(D);let t0=0,run=0;
  const b=btn38(P,'▶️ Bắt đầu',()=>{if(!run){run=1;t0=performance.now();b.innerHTML='⏹ DỪNG';if(!hide)loop38(D,()=>{if(run!==1)return false;const e=(performance.now()-t0)/1000;D.textContent=e<C.T/2?fx2(Math.floor(e*100)/100):'?,??'})}
    else if(run===1){run=2;const e=(performance.now()-t0)/1000;D.textContent=fx2(e);b.disabled=true;done(Math.abs(e-C.T),`⏱️ ${fx2(e)} giây — lệch <b>${fx2(Math.abs(e-C.T))}</b>`)}},'big')}
sk38({k:'stop',n:'Bấm dừng đúng giây',e:'⏱️',better:'lo',f:sec38,desc:'Bấm Bắt đầu, đồng hồ chạy rồi tự ẩn số khi qua nửa chặng — bấm Dừng đúng con số mục tiêu (VD 5,30 giây)',tip:'Bấm Dừng đúng thời điểm mục tiêu',mk:r=>({T:ri32(r,30,80)/10}),w:(P,C,done)=>stopW38(P,C,done,0)});
sk38({k:'feel',n:'Cảm nhận thời gian',e:'🧘',better:'lo',f:sec38,desc:'Không có đồng hồ! Bấm Bắt đầu, tự đếm thầm trong đầu rồi bấm Dừng khi bạn nghĩ đã đủ số giây yêu cầu (5–15 giây)',tip:'Đếm thầm trong đầu — ai cảm nhận chuẩn hơn?',mk:r=>({T:ri32(r,10,30)/2}),w:(P,C,done)=>stopW38(P,C,done,1)});
sk38({k:'hold',n:'Giữ nút đúng lâu',e:'✊',better:'lo',f:sec38,desc:'Nhấn giữ nút tròn và thả tay đúng sau số giây yêu cầu — không có đồng hồ hiển thị',tip:'Giữ thật đều tay, thả đúng lúc',mk:r=>({T:ri32(r,15,50)/10}),
  w(P,C,done){tip38(P,`Giữ đúng <b class="rc32-hl">${fx2(C.T)} giây</b> rồi thả tay`);let t0=0,fin=0;const b=btn38(P,'✊ NHẤN GIỮ',e=>{if(fin||t0)return;try{b.setPointerCapture(e.pointerId)}catch(_){}t0=performance.now();b.classList.add('on');b.innerHTML='… đang giữ …'},'hold38');
    const up=()=>{if(!t0||fin)return;fin=1;const e=(performance.now()-t0)/1000;b.classList.remove('on');b.disabled=true;b.innerHTML='✋';done(Math.abs(e-C.T),`✋ Giữ ${fx2(e)} giây — lệch <b>${fx2(Math.abs(e-C.T))}</b>`)};['pointerup','pointercancel'].forEach(k=>b.addEventListener(k,up))}});
sk38({k:'needle',n:'Kim dừng đúng vạch',e:'🧭',better:'lo',f:dg38,desc:'Kim đồng hồ đo lắc qua lắc lại, lúc nhanh lúc chậm — chạm màn hình để dừng kim trúng vạch đỏ',tip:'Chạm bất kỳ đâu trên đồng hồ để dừng kim',mk:r=>({u:.15+r()*.7,p:.8+r()*.5,q:r()*6}),
  w(P,C,done){const V=cv38(P,.62),x=V.x,cx=150,cy=176,R=136;let ph=0,u=0,stop=0,last=0;
    const draw=()=>{V.clr();x.lineWidth=14;x.strokeStyle='#f2dbe4';x.beginPath();x.arc(cx,cy,R,Math.PI,0);x.stroke();const a=Math.PI*(1+C.u);x.strokeStyle='#e0446c';x.beginPath();x.arc(cx,cy,R,a-.02,a+.02);x.stroke();
      for(let i=0;i<=20;i++){const b=Math.PI*(1+i/20),l=i%5?18:28;L38(x,{x:cx+Math.cos(b)*(R-10),y:cy+Math.sin(b)*(R-10)},{x:cx+Math.cos(b)*(R-l),y:cy+Math.sin(b)*(R-l)},'#8a6f7c',i%5?1:2.5)}
      const n=Math.PI*(1+u);L38(x,{x:cx,y:cy},{x:cx+Math.cos(n)*(R-4),y:cy+Math.sin(n)*(R-4)},'#2b1a30',4);C38(x,cx,cy,8,'#2b1a30')};
    loop38(V.c,t=>{if(stop)return false;const dt=t-last;last=t;ph+=dt*Math.PI*2/(C.p*(1+.35*Math.sin(t*1.7+C.q)));u=.5-.5*Math.cos(ph);draw()});
    V.c.addEventListener('pointerdown',e=>{e.preventDefault();if(stop)return;stop=1;draw();done(Math.abs(u-C.u)*180)})}});
sk38({k:'sack',n:'Ném bao cát trúng vòng',e:'🎯',better:'lo',f:v=>`lệch ${fx2(v)} m`,desc:'Thanh lực lên xuống liên tục — chạm để ném bao cát. Có gió đẩy lệch. Ném 3 lần, tính độ lệch trung bình so với tâm vòng',tip:'Chạm để ném khi thanh lực vừa đủ',mk:r=>({X:130+r()*140,p:.75+r()*.35,wd:(r()-.5)*4}),
  w(P,C,done){const V=cv38(P,.72),x=V.x,H=V.H,L=[];let th=0,last=0,fly=null,n=0,fin=0;
    const draw=pw=>{V.clr('#e8f6e0');x.fillStyle='#cfe8c0';x.fillRect(0,H-44,300,44);C38(x,C.X,H-26,18,'#e0446c',3);C38(x,C.X,H-26,4,'#e0446c');for(let m=5;m<=25;m+=5){T38(x,m+'m',40+m*10,H-6,9,'#5a7')}
      T38(x,'🧍',24,H-60,30);T38(x,`💨 Gió ${C.wd>0?'→':'←'} ${fx2(Math.abs(C.wd))} m`,292,14,12,'#335','right');T38(x,`Lượt ${Math.min(n+1,3)}/3`,8,14,12,'#335','left');
      x.fillStyle='#fff';x.fillRect(6,26,14,H-90);x.fillStyle=pw>.8?'#e63946':pw>.5?'#f4a261':'#2a9d4f';const h=(H-90)*pw;x.fillRect(6,26+(H-90)-h,14,h);
      L.forEach(l=>T38(x,'🟫',l,H-26,13));if(fly)T38(x,'🟫',fly.x,fly.y,16)};
    loop38(V.c,t=>{const dt=Math.min(.05,t-last);last=t;if(fin)return false;if(!fly)th+=dt/C.p;const pw=1-Math.abs((th%2)-1);
      if(fly){fly.t+=dt;const k=Math.min(1,fly.t/.7);fly.x=40+(fly.to-40)*k;fly.y=H-60-Math.sin(k*Math.PI)*110+34*k;if(k>=1){L.push(fly.to);fly=null;if(n>=3){fin=1;draw(0);done(L.reduce((a,l)=>a+Math.abs(l-C.X),0)/30);return false}}}draw(pw)});
    V.c.addEventListener('pointerdown',e=>{e.preventDefault();if(fly||n>=3||fin)return;const pw=1-Math.abs((th%2)-1);n++;fly={t:0,to:40+pw*250+C.wd*10,x:40,y:H-60}})}});
sk38({k:'balloon',n:'Thổi bóng liều lĩnh',e:'🎈',better:'hi',f:v=>v?`bóng cỡ ${v}`:'💥 nổ',desc:'Bấm Bơm để thổi bóng to dần, bấm Dừng để chốt điểm. Bóng nổ ở một cỡ bí mật (giống nhau cho cả hai) — nổ là 0 điểm!',tip:'Liều một chút — nhưng đừng để nổ!',mk:r=>({B:ri32(r,40,100),S:Array.from({length:60},()=>ri32(r,2,7))}),
  w(P,C,done){tip38(P,'Bóng sẽ nổ ở đâu đó từ cỡ <b>40</b> đến <b>100</b>');const D=document.createElement('div');D.className='sk38-bal';P.appendChild(D);let z=10,i=0,fin=0;const show=()=>{D.innerHTML=`<span style="font-size:${Math.round(30+z*1.1)}px">🎈</span><b>${z}</b>`};show();const R=row38(P);
    btn38(R,'💨 Bơm',()=>{if(fin)return;z+=C.S[i++%60];try{tone(300+z*6,.06,'triangle',.05)}catch(e){}if(z>=C.B){fin=1;D.innerHTML='<span style="font-size:90px">💥</span>';try{sfx('err')}catch(e){}done(0,`💥 Nổ ở cỡ ${C.B}!`)}else show()});
    btn38(R,'✋ Dừng',()=>{if(fin)return;fin=1;done(z,`🎈 Chốt cỡ <b>${z}</b> (bóng nổ ở ${C.B})`)},'ghost')}});
sk38({k:'pour',n:'Rót nước vừa vạch',e:'🥛',better:'lo',f:pc38,desc:'Nhấn giữ để rót, thả tay để dừng (nước còn nhỏ giọt thêm chút xíu). Rót đến đúng vạch đỏ rồi bấm Xong. Tràn ly là thua vòng!',tip:'Giữ để rót — càng giữ lâu nước chảy càng mạnh',mk:r=>({T:ri32(r,35,85),k:.8+r()*.5}),
  w(P,C,done){const V=cv38(P,1),x=V.x;let lv=0,hold=0,hT=0,drip=0,last=0,fin=0;const X0=95,X1=205,Y0=50,Y1=280;
    const draw=()=>{V.clr();const h=(Y1-Y0)*Math.min(1,lv/100);x.fillStyle='#7cc6ff';x.fillRect(X0,Y1-h,X1-X0,h);if(hold||drip>0){x.fillRect(146,22,8,Y1-h-22)}
      x.strokeStyle='#2b1a30';x.lineWidth=4;x.beginPath();x.moveTo(X0,Y0);x.lineTo(X0,Y1);x.lineTo(X1,Y1);x.lineTo(X1,Y0);x.stroke();const ty=Y1-(Y1-Y0)*C.T/100;L38(x,{x:X0-16,y:ty},{x:X1+16,y:ty},'#e0446c',2,[6,4]);T38(x,'🚰',150,16,26)};
    loop38(V.c,t=>{const dt=Math.min(.05,t-last);last=t;if(fin)return false;if(hold){hT+=dt;lv+=C.k*(9+30*Math.min(1,hT/1.2))*dt}else if(drip>0){drip-=dt;lv+=C.k*12*dt}
      if(lv>=100){fin=1;lv=100;draw();done(100,'💦 Tràn ly!');return false}if(t>20){fin=1;draw();done(Math.abs(lv-C.T));return false}draw()});
    V.c.addEventListener('pointerdown',e=>{e.preventDefault();if(fin)return;try{V.c.setPointerCapture(e.pointerId)}catch(_){}hold=1;hT=0});['pointerup','pointercancel'].forEach(k=>V.c.addEventListener(k,()=>{if(hold){hold=0;drip=.3}}));
    btn38(P,'✅ Xong',()=>{if(fin||hold||drip>0)return;fin=1;done(Math.abs(lv-C.T),`🥛 Mực nước ${fx2(lv)}% · vạch ${C.T}%`)})}});

/* ================= 2. NGẮM BẮN & CANH THỜI ĐIỂM ================= */
sk38({k:'archery',n:'Bắn cung trúng hồng tâm',e:'🏹',better:'hi',f:v=>`${v} điểm`,desc:'Tâm ngắm rung lắc và gió thổi lệch mũi tên. Canh đúng lúc rồi chạm để bắn — 3 mũi tên, tối đa 30 điểm',tip:'Mũi tên đầu cho biết gió thổi lệch bao nhiêu — rút kinh nghiệm cho mũi sau',mk:r=>({a:[.9+r()*.6,1.3+r()*.7,r()*6,r()*6],wx:(r()-.5)*44,wy:(r()-.5)*44}),
  w(P,C,done){const V=cv38(P,1),x=V.x,A=[];let ax=150,ay=150,fin=0;const cols=['#f4c20d','#f4c20d','#e63946','#e63946','#3b82f6','#3b82f6','#222','#222','#fff','#fff'];
    const draw=()=>{V.clr('#eaf4ff');for(let i=9;i>=0;i--){C38(x,150,150,14*(i+1),cols[i]);C38(x,150,150,14*(i+1),'#0004',1)}A.forEach(p=>{C38(x,p.x,p.y,4,'#111');C38(x,p.x,p.y,1.6,'#fff')});
      C38(x,ax,ay,10,'#e0446c',2);L38(x,{x:ax-16,y:ay},{x:ax+16,y:ay},'#e0446c',2);L38(x,{x:ax,y:ay-16},{x:ax,y:ay+16},'#e0446c',2);T38(x,`💨 Gió ${C.wx>0?'→':'←'}${C.wy>0?'↓':'↑'}`,8,12,12,'#335','left');T38(x,`🏹 còn ${3-A.length}`,292,12,12,'#335','right')};
    loop38(V.c,t=>{if(fin)return false;ax=150+62*Math.sin(t*C.a[0]+C.a[2])+18*Math.sin(t*3.1);ay=150+62*Math.sin(t*C.a[1]+C.a[3])+18*Math.cos(t*2.7);draw()});
    V.c.addEventListener('pointerdown',e=>{e.preventDefault();if(fin)return;A.push({x:ax+C.wx,y:ay+C.wy});try{sfx('tap')}catch(_){}if(A.length>=3){fin=1;draw();const sc=A.reduce((s,p)=>s+Math.max(0,10-Math.floor(Math.hypot(p.x-150,p.y-150)/14)),0);done(sc,`🎯 ${sc} điểm`)}})}});
sk38({k:'photo',n:'Chụp ảnh chim bay',e:'📸',better:'lo',f:ds38,desc:'Chú chim bay ngang khung hình, lúc nhanh lúc chậm — chạm để chụp đúng lúc chim nằm GIỮA khung ngắm. Chỉ một kiểu ảnh!',tip:'Chim bay qua tối đa 3 lần — đừng bỏ lỡ',mk:r=>({d:[1+r()*1.1,.8+r()*.8,.7+r()*.6],a:[r()*50-25,r()*50-25,r()*50-25],f:1+r()*2}),
  w(P,C,done){const V=cv38(P,.7),x=V.x,H=V.H;let bx=-30,by=H/2,pass=0,pt=0,last=0,fin=0;
    const draw=fl=>{V.clr(fl?'#ffffff':'#dff1ff');T38(x,'☁️',60,30,30);T38(x,'☁️',236,52,24);x.strokeStyle='#2b1a30';x.lineWidth=2;x.strokeRect(118,H/2-32,64,64);L38(x,{x:150,y:H/2-8},{x:150,y:H/2+8},'#2b1a30',1.5);L38(x,{x:142,y:H/2},{x:158,y:H/2},'#2b1a30',1.5);
      x.save();x.translate(bx,by);if(pass%2===0)x.scale(-1,1);T38(x,'🐦',0,0,30);x.restore()};
    loop38(V.c,t=>{const dt=Math.min(.05,t-last);last=t;if(fin)return false;pt+=dt;let k=pt/C.d[pass];if(k>=1){pass++;pt=0;k=0;if(pass>=3){fin=1;done(150,'😅 Không chụp kịp!');return false}}
      const e=k+.1*Math.sin(k*Math.PI*4);bx=pass%2?330-360*e:-30+360*e;by=H/2+C.a[pass]*Math.sin(k*Math.PI*2*C.f);draw()});
    V.c.addEventListener('pointerdown',e=>{e.preventDefault();if(fin)return;fin=1;draw(1);setTimeout(()=>draw(),120);try{sfx('pop')}catch(_){}const er=Math.hypot(bx-150,by-H/2);done(er,`📸 Lệch tâm ${Math.round(er)}`)})}});
sk38({k:'cyclone',n:'Vòng đèn may mắn',e:'🎡',better:'lo',f:v=>`lệch ${Math.round(v)} ô`,desc:'Đèn chạy vòng tròn, tốc độ thay đổi — chạm để dừng đúng ô JACKPOT vàng. 3 lượt, cộng tổng số ô lệch',tip:'Canh đèn đỏ dừng trúng ô vàng',mk:r=>({J:ri32(r,0,23),s:[11+r()*3,14+r()*4,17+r()*5],q:r()*6}),
  w(P,C,done){const V=cv38(P,1),x=V.x,N=24;let ph=0,k=0,tr=0,tot=0,pause=0,last=0,fin=0;
    const draw=()=>{V.clr('#2b1a30');for(let i=0;i<N;i++){const a=i/N*Math.PI*2-Math.PI/2,X=150+Math.cos(a)*118,Y=150+Math.sin(a)*118;C38(x,X,Y,11,i===C.J?'#ffd60a':'#55405e');if(i===k)C38(x,X,Y,8,'#ff4d6d')}
      T38(x,`Lượt ${Math.min(tr+1,3)}/3`,150,138,16,'#fff');T38(x,`Tổng lệch: ${tot}`,150,166,14,'#ffd60a')};
    loop38(V.c,t=>{const dt=Math.min(.05,t-last);last=t;if(fin)return false;if(pause>0){pause-=dt;if(pause<=0&&tr>=3){fin=1;draw();done(tot);return false}}else{ph+=dt*C.s[tr]*(1+.3*Math.sin(t*2.3+C.q));k=Math.floor(ph)%N}draw()});
    V.c.addEventListener('pointerdown',e=>{e.preventDefault();if(pause>0||tr>=3)return;const d=Math.min(Math.abs(k-C.J),N-Math.abs(k-C.J));tot+=d;tr++;pause=.8;try{sfx(d?'tap':'coin')}catch(_){}})}});
sk38({k:'longjump',n:'Nhảy xa',e:'🦘',better:'hi',f:v=>v?`${fx2(v)} m`:'phạm luật',desc:'Bấm CHẠY liên tục để lấy đà, bấm NHẢY ngay trước vạch trắng. Chạy càng nhanh, giậm nhảy càng sát vạch thì nhảy càng xa. Qua vạch là phạm luật!',tip:'Bấm CHẠY thật nhanh, NHẢY sát vạch trắng',
  w(P,C,done){const V=cv38(P,.45),x=V.x,H=V.H,BD=200;let px=10,v=0,last=0,fin=0,jp=null;
    const draw=()=>{V.clr('#bde0fe');x.fillStyle='#e76f51';x.fillRect(0,H-30,BD,30);x.fillStyle='#f4e1a1';x.fillRect(BD,H-30,300-BD,30);x.fillStyle='#fff';x.fillRect(BD-3,H-30,6,30);for(let m=2;m<=10;m+=2)T38(x,m+'m',BD+m*9,H-8,8,'#a67c00');
      let jx=px,jy=0;if(jp){const k=Math.min(1,jp.t/.8);jx=jp.x0+(jp.x1-jp.x0)*k;jy=Math.sin(k*Math.PI)*40}x.save();x.translate(jx,H-44-jy);x.scale(-1,1);T38(x,'🏃',0,0,28);x.restore();
      x.fillStyle='#fff8';x.fillRect(8,8,100,10);x.fillStyle='#e0446c';x.fillRect(8,8,100*v/11,10);T38(x,`${fx2(v)} m/s`,112,13,11,'#335','left')};
    loop38(V.c,t=>{const dt=Math.min(.05,t-last);last=t;if(fin)return false;if(!jp){v=Math.max(0,v-1.2*dt);px+=v*7*dt;if(px>BD+4){fin=1;draw();done(0,'❌ Qua vạch — phạm luật!');return false}}
      else{jp.t+=dt;if(jp.t>=.8){fin=1;draw();done(jp.d,`🦘 Nhảy được <b>${fx2(jp.d)} m</b>`);return false}}draw()});
    const R=row38(P);btn38(R,'🏃 CHẠY',()=>{if(!jp&&!fin)v=Math.min(11,v+.75)});btn38(R,'🦘 NHẢY',()=>{if(jp||fin||v<.5)return;const d=Math.max(0,v*.82-(BD-px)*.04);jp={t:0,x0:px,x1:BD+d*9,d};try{sfx('jump')}catch(_){}},'ghost')}});
sk38({k:'drop',n:'Thả hàng cứu trợ',e:'📦',better:'lo',f:ds38,desc:'Máy bay bay ngang — chạm để thả thùng hàng. Thùng vẫn lao theo đà máy bay khi rơi, phải thả sớm! Thả 3 thùng, tính độ lệch trung bình so với dấu X',tip:'Thả TRƯỚC khi máy bay tới dấu X',mk:r=>({X:ri32(r,70,240),v:[95+r()*50,110+r()*60,125+r()*70]}),
  w(P,C,done){const V=cv38(P,.9),x=V.x,H=V.H,G=H-22;let pass=0,px=-30,pk=[],E=[],last=0,fin=0,dr=0;
    const draw=()=>{V.clr('#dff1ff');x.fillStyle='#8ac926';x.fillRect(0,G,300,H-G);T38(x,'❌',C.X,G+4,18);E.forEach(e=>T38(x,'📦',e.x,G-8,16));pk.forEach(p=>T38(x,'📦',p.x,p.y,18));T38(x,'✈️',px,40,30);T38(x,`Thùng còn ${3-dr}`,292,14,12,'#335','right')};
    loop38(V.c,t=>{const dt=Math.min(.05,t-last);last=t;if(fin)return false;px+=C.v[pass%3]*dt;if(px>330){pass++;px=-30;if(pass>=6&&!pk.length){while(E.length<3)E.push({x:-50,e:150})}}
      pk.forEach(p=>{p.vy+=260*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.y>=G-8){p.y=G-8;E.push({x:p.x,e:Math.abs(p.x-C.X)});p.d=1}});pk=pk.filter(p=>!p.d);
      if(E.length>=3){fin=1;draw();const a=E.reduce((s,e)=>s+Math.min(150,e.e),0)/3;done(a,`📦 Lệch trung bình ${Math.round(a)}`);return false}draw()});
    V.c.addEventListener('pointerdown',e=>{e.preventDefault();if(fin||dr>=3||px<0||px>300)return;dr++;pk.push({x:px,y:52,vx:C.v[pass%3],vy:0});try{sfx('pop')}catch(_){}})}});
sk38({k:'claw',n:'Gắp thú bông',e:'🧸',better:'hi',f:v=>`${v} điểm`,desc:'Nhấn giữ để cần gắp chạy sang phải, thả tay là cần gắp hạ xuống. Phải gắp trúng chính giữa món đồ! 3 lượt gắp — gấu to 1 điểm, thỏ 2, kỳ lân 3, kim cương nhỏ xíu 5 điểm',tip:'Giữ tay cho cần gắp chạy, thả đúng chỗ',
  mk:r=>{const T=[],pool=[['🧸',1,22],['🐰',2,16],['🦄',3,12],['💎',5,8]];let X=40;while(X<270){const t=pk32(r,pool);T.push({e:t[0],p:t[1],w:t[2],x:X+t[2]});X+=t[2]*2+ri32(r,8,24)}return {T,s:85+r()*40}},
  w(P,C,done){const V=cv38(P,1),x=V.x,T=C.T.map(t=>({...t}));let cx=20,ph='idle',dy=0,tr=0,sc=0,last=0,fin=0,got=null;
    const draw=()=>{V.clr('#fde2e4');x.fillStyle='#ffffffaa';x.fillRect(10,30,280,250);x.fillStyle='#f4a6bd';x.fillRect(0,268,300,32);T.forEach(t=>{if(!t.g)T38(x,t.e,t.x,268-t.w,t.w*2)});
      const cy=40+dy;L38(x,{x:cx,y:22},{x:cx,y:cy},'#555',2);L38(x,{x:cx,y:cy},{x:cx-10,y:cy+14},'#555',3);L38(x,{x:cx,y:cy},{x:cx+10,y:cy+14},'#555',3);if(got)T38(x,got.e,cx,cy+18+got.w,got.w*2);
      T38(x,`Lượt ${Math.min(tr+1,3)}/3 · ${sc} điểm`,150,12,13);if(ph==='idle'&&!fin)T38(x,'Nhấn giữ để chạy cần gắp',150,290,12,'#fff')};
    loop38(V.c,t=>{const dt=Math.min(.05,t-last);last=t;if(fin)return false;if(ph==='move')cx=Math.min(285,cx+C.s*dt);
      else if(ph==='drop'){dy+=230*dt;if(dy>=200){dy=200;const g=T.find(t=>!t.g&&Math.abs(t.x-cx)<=t.w*.6+2);if(g){g.g=1;got=g;sc+=g.p;try{sfx('coin')}catch(_){}}ph='up'}}
      else if(ph==='up'){dy-=230*dt;if(dy<=0){dy=0;tr++;got=null;if(tr>=3){fin=1;draw();done(sc,`🧸 Gắp được <b>${sc}</b> điểm`);return false}ph='back'}}
      else if(ph==='back'){cx-=220*dt;if(cx<=20){cx=20;ph='idle'}}draw()});
    drag38(V,k=>{if(fin)return;if(k==='down'&&ph==='idle')ph='move';else if(k==='up'&&ph==='move')ph='drop'})}});
sk38({k:'curl',n:'Đẩy bi trượt băng',e:'🥌',better:'lo',f:ds38,desc:'Kéo ngược viên bi xuống dưới (như súng cao su) rồi thả để đẩy. Bi trượt chậm dần trên băng — dừng càng gần tâm vòng càng tốt. Đẩy 2 viên',tip:'Kéo từ viên bi xuống, kéo càng dài đẩy càng mạnh',mk:r=>({ty:ri32(r,70,170),tx:ri32(r,110,190),mu:150+r()*90}),
  w(P,C,done){const V=cv38(P,1.3),x=V.x,H=V.H,S={x:150,y:H-40};let b=null,dg=null,E=[],fin=0,last=0;
    const draw=()=>{V.clr('#eef9ff');[[44,'#3b82f6'],[30,'#fff'],[16,'#e63946'],[5,'#fff']].forEach(([r,c])=>C38(x,C.tx,C.ty,r,c));E.forEach(e=>{C38(x,e.x,e.y,11,'#7a7a8c');C38(x,e.x,e.y,5,'#ffd60a')});
      if(b){C38(x,b.x,b.y,11,'#7a7a8c');C38(x,b.x,b.y,5,'#ffd60a')}else if(E.length<2){C38(x,S.x,S.y,11,'#7a7a8c');C38(x,S.x,S.y,5,'#ffd60a');if(dg){L38(x,S,dg,'#2b1a3088',3,[4,4]);L38(x,S,{x:S.x+(S.x-dg.x),y:S.y+(S.y-dg.y)},'#e0446c',3)}}T38(x,`Viên ${Math.min(E.length+1,2)}/2`,292,14,13,'#335','right')};draw();
    loop38(V.c,t=>{const dt=Math.min(.05,t-last);last=t;if(fin)return false;if(b){const sp=Math.hypot(b.vx,b.vy),dec=C.mu*dt;if(sp<=dec||b.x<-20||b.x>320||b.y<-20){const out=b.x<-20||b.x>320||b.y<-20;E.push({x:b.x,y:b.y,e:out?200:Math.hypot(b.x-C.tx,b.y-C.ty)});b=null;
        if(E.length>=2){fin=1;draw();const a=(E[0].e+E[1].e)/2;done(a,`🥌 Lệch TB ${Math.round(a)}`);return false}}else{const k=(sp-dec)/sp;b.vx*=k;b.vy*=k;b.x+=b.vx*dt;b.y+=b.vy*dt}}draw()});
    drag38(V,(k,p)=>{if(fin||b||E.length>=2)return;if(k==='down'){if(Math.hypot(p.x-S.x,p.y-S.y)<60)dg=p}else if(k==='move'&&dg)dg=p;else if(k==='up'&&dg){const vx=(S.x-p.x)*4.2,vy=(S.y-p.y)*4.2;dg=null;if(Math.hypot(vx,vy)>40){b={x:S.x,y:S.y,vx,vy};try{sfx('tap')}catch(_){}}}})}});
sk38({k:'knife',n:'Phi dao vào khúc gỗ',e:'🔪',better:'hi',f:v=>`${v}/10 dao`,desc:'Khúc gỗ xoay lúc nhanh lúc chậm, có lúc đảo chiều. Chạm để phi dao — dao chạm trúng dao cũ là hỏng! Cắm đủ 10 con dao',tip:'Canh khoảng trống rồi chạm để phi dao',
  mk:r=>{const K=[];while(K.length<3){const a=r()*6.28;if(K.every(b=>ang38(a,b)>.7))K.push(a)}return {K,q:r()*6,f:Array.from({length:12},()=>2+r()*2.5)}},
  w(P,C,done){const V=cv38(P,1.1),x=V.x,H=V.H,O={x:150,y:118},st=C.K.slice();let rot=0,dir=1,nf=C.f[0],fi=0,fl=null,n=0,last=0,fin=0;
    const draw=()=>{V.clr('#f7efe3');st.forEach((a,i)=>{const b=a+rot,p={x:O.x+Math.cos(b)*56,y:O.y+Math.sin(b)*56},q={x:O.x+Math.cos(b)*100,y:O.y+Math.sin(b)*100};L38(x,p,q,i<C.K.length?'#8a8a9a':'#555',5)});
      C38(x,O.x,O.y,58,'#b07945');C38(x,O.x,O.y,40,'#c9935a');C38(x,O.x,O.y,20,'#b07945');for(let i=0;i<6;i++){const b=rot+i*1.047;L38(x,O,{x:O.x+Math.cos(b)*56,y:O.y+Math.sin(b)*56},'#8d5a2b',1)}
      if(!fin)L38(x,{x:150,y:fl?fl.y:H-20},{x:150,y:(fl?fl.y:H-20)-44},'#555',5);T38(x,`🔪 ${n}/10`,150,H-8,13,'#335')};
    loop38(V.c,t=>{const dt=Math.min(.05,t-last);last=t;if(fin)return false;if(t>nf){dir=-dir;fi++;nf+=C.f[fi%C.f.length]}rot+=dir*(1.6+1.3*Math.sin(t*1.4+C.q))*dt;
      if(fl){fl.y-=1600*dt;if(fl.y-44<=O.y+58){fl=null;const a=Math.PI/2-rot;if(st.some(b=>ang38(a,b)<.2)){fin=1;draw();try{sfx('err')}catch(_){}done(n,`💥 Dao chạm dao! Cắm được ${n}`);return false}st.push(a);n++;try{sfx('tap')}catch(_){}
        if(n>=10){fin=1;draw();done(10,'🏆 Đủ 10 dao!');return false}}}draw()});
    V.c.addEventListener('pointerdown',e=>{e.preventDefault();if(fin||fl)return;fl={y:H-20}})}});

/* ================= 3. ƯỚC LƯỢNG & TRÍ NHỚ ================= */
sk38({k:'length',n:'Nhớ độ dài',e:'📏',better:'lo',f:pc38,desc:'Nhìn kỹ đoạn thẳng trong 2 giây. Khi nó biến mất, kéo tay vẽ lại một đoạn DÀI BẰNG THẾ (vẽ theo hướng nào cũng được)',tip:'Ghi nhớ độ dài đoạn thẳng đỏ',mk:r=>({L:ri32(r,60,230),x:ri32(r,10,60),y:ri32(r,30,80)}),
  w(P,C,done){const V=cv38(P,.8),x=V.x,H=V.H,ref=()=>L38(x,{x:C.x,y:C.y},{x:C.x+C.L,y:C.y},'#e0446c',6);let ph=0,s0=null,fin=0;V.clr();ref();T38(x,'Ghi nhớ độ dài này!',150,H-20,14);
    setTimeout(()=>{ph=1;V.clr();T38(x,'Kéo tay để vẽ lại đoạn dài bằng thế',150,H-20,14)},2000);
    drag38(V,(k,p)=>{if(ph!==1||fin)return;if(k==='down')s0=p;else if(s0){V.clr();L38(x,s0,p,'#3b82f6',6);if(k==='move')T38(x,'Thả tay khi đủ dài',150,H-20,14);else{const l=Math.hypot(p.x-s0.x,p.y-s0.y);if(l<10){s0=null;return}fin=1;ref();done(Math.abs(l-C.L)/C.L*100)}}})}});
sk38({k:'angle',n:'Ước lượng góc',e:'📐',better:'lo',f:dg38,desc:'Kéo tay xoay tia để tạo đúng số đo góc được yêu cầu (VD 37°) — không có thước đo độ!',tip:'Kéo tia xanh, thả tay để chốt',mk:r=>{let A;do{A=ri32(r,12,168)}while(A%45<4||A%45>41);return {A}},
  w(P,C,done){const V=cv38(P,.75),x=V.x,H=V.H,O={x:150,y:H-25};let a=0,fin=0;const ray=(d,c,ds)=>L38(x,O,{x:O.x+Math.cos(-d*Math.PI/180)*130,y:O.y+Math.sin(-d*Math.PI/180)*130},c,4,ds);
    const draw=()=>{V.clr();L38(x,O,{x:O.x+130,y:O.y},'#2b1a30',4);ray(a,'#3b82f6');T38(x,`Tạo góc ${C.A}°`,150,18,18,'#e0446c');C38(x,O.x,O.y,6,'#2b1a30')};draw();
    drag38(V,(k,p)=>{if(fin)return;a=Math.max(0,Math.min(180,Math.atan2(O.y-p.y,p.x-O.x)*180/Math.PI));draw();if(k==='up'){fin=1;ray(C.A,'#e0446c',[6,5]);T38(x,`Bạn tạo ${Math.round(a)}°`,150,40,13,'#3b82f6');done(Math.abs(a-C.A))}})}});
sk38({k:'dots',n:'Đếm chấm chớp nhoáng',e:'⚫',better:'lo',f:v=>v?`lệch ${v}`:'chính xác!',desc:'Các chấm chỉ hiện trong chớp mắt (0,9 giây) — đếm thật nhanh rồi bấm số',tip:'Tập trung — chấm chỉ hiện chưa đầy 1 giây',
  mk:r=>{const N=ri32(r,7,18),D=[];let g=0;while(D.length<N&&g++<3000){const p={x:20+r()*260,y:20+r()*160};if(D.every(q=>Math.hypot(q.x-p.x,q.y-p.y)>22))D.push(p)}return {N:D.length,D}},
  w(P,C,done){const V=cv38(P,.67),x=V.x,sh=()=>C.D.forEach(p=>C38(x,p.x,p.y,8,'#2b1a30'));V.clr();sh();setTimeout(()=>{V.clr();T38(x,'Có bao nhiêu chấm?',150,100,18)},900);
    const D=document.createElement('div');D.className='sk38-num';D.textContent='_';P.appendChild(D);let v='',fin=0;const kp=document.createElement('div');kp.className='sk38-kp';P.appendChild(kp);
    [1,2,3,4,5,6,7,8,9,'⌫',0,'OK'].forEach(k=>btn38(kp,String(k),()=>{if(fin)return;if(k==='⌫')v=v.slice(0,-1);else if(k==='OK'){if(v==='')return;fin=1;V.clr();sh();done(Math.abs(+v-C.N),`Có <b>${C.N}</b> chấm — bạn đoán ${v}`);return}else if(v.length<3)v+=k;D.textContent=v||'_'},'ghost'))}});
sk38({k:'center',n:'Chạm đúng tâm hình',e:'🔘',better:'lo',f:ds38,desc:'Lần lượt hiện 3 hình (tròn, vuông xoay, tam giác) — chạm thật chuẩn vào TÂM mỗi hình',tip:'Chạm vào chính giữa hình',
  mk:r=>({S:['c','s','t'].map(t=>({t,R:ri32(r,45,100),x:ri32(r,100,200),y:ri32(r,100,200),a:r()*6}))}),
  w(P,C,done){const V=cv38(P,1),x=V.x;let i=0,E=[],fin=0,wait=0;
    const shape=s=>{x.fillStyle='#7bd3c4';x.strokeStyle='#2b1a30';x.lineWidth=3;x.beginPath();if(s.t==='c')x.arc(s.x,s.y,s.R,0,Math.PI*2);else{const n=s.t==='s'?4:3;for(let k=0;k<n;k++){const a=s.a+k*Math.PI*2/n;k?x.lineTo(s.x+Math.cos(a)*s.R,s.y+Math.sin(a)*s.R):x.moveTo(s.x+Math.cos(a)*s.R,s.y+Math.sin(a)*s.R)}x.closePath()}x.fill();x.stroke()};
    const draw=()=>{V.clr();shape(C.S[i]);T38(x,`Hình ${i+1}/3`,292,14,13,'#335','right')};draw();
    V.c.addEventListener('pointerdown',e=>{e.preventDefault();if(fin||wait)return;const p=V.pt(e),s=C.S[i],er=Math.hypot(p.x-s.x,p.y-s.y);E.push(er);C38(x,p.x,p.y,5,'#3b82f6');T38(x,'✚',s.x,s.y,22,'#e0446c');T38(x,`lệch ${Math.round(er)}`,150,286,14,'#e0446c');wait=1;
      setTimeout(()=>{wait=0;if(E.length>=3){fin=1;done(E.reduce((a,b)=>a+b,0)/3)}else{i++;draw()}},650)})}});
sk38({k:'circle',n:'Vẽ vòng tròn hoàn hảo',e:'⭕',better:'hi',f:v=>`tròn ${fx2(v)}%`,desc:'Vẽ một vòng tròn khép kín quanh chấm đỏ bằng một nét. Máy chấm độ tròn — ai vẽ tròn hơn thắng',tip:'Vẽ một nét liền, khép kín vòng quanh chấm đỏ',
  w(P,C,done){const V=cv38(P,1),x=V.x;let L=null,fin=0;const base=m=>{V.clr();C38(x,150,150,5,'#e0446c');T38(x,m||'Vẽ một vòng tròn quanh chấm đỏ',150,286,13)};base();
    drag38(V,(k,p)=>{if(fin)return;if(k==='down'){base();L=[p]}else if(L){const q=L[L.length-1];L38(x,q,p,'#3b82f6',4);L.push(p);if(k==='up'){const R=L.map(p=>Math.hypot(p.x-150,p.y-150)),m=R.reduce((a,b)=>a+b,0)/R.length;let sw=0;
      for(let i=1;i<L.length;i++){const a=Math.atan2(L[i].y-150,L[i].x-150),b=Math.atan2(L[i-1].y-150,L[i-1].x-150);sw+=Math.atan2(Math.sin(a-b),Math.cos(a-b))}
      if(L.length<12||m<30||Math.abs(sw)<5.8){L=null;base('⚠️ Chưa khép vòng — vẽ lại nhé!');return}fin=1;const mad=R.reduce((a,b)=>a+Math.abs(b-m),0)/R.length,sc=Math.max(0,100*(1-mad/m*3));C38(x,150,150,m,'#e0446c66',2);done(sc,`⭕ Độ tròn <b>${fx2(sc)}%</b>`)}}})}});
sk38({k:'line',n:'Kẻ đường thẳng',e:'✏️',better:'lo',f:ds38,desc:'Kẻ tay một nét thẳng nối hai điểm A và B — không có thước! Máy đo độ cong và độ lệch hai đầu',tip:'Kẻ một nét từ A đến B thật thẳng',mk:r=>({A:{x:ri32(r,20,110),y:ri32(r,30,250)},B:{x:ri32(r,190,280),y:ri32(r,30,250)}}),
  w(P,C,done){const V=cv38(P,1),x=V.x;let L=null,fin=0;const base=()=>{V.clr();C38(x,C.A.x,C.A.y,7,'#e0446c');C38(x,C.B.x,C.B.y,7,'#e0446c');T38(x,'A',C.A.x,C.A.y-16,14);T38(x,'B',C.B.x,C.B.y-16,14)};base();
    const seg=(p,a,b)=>{const dx=b.x-a.x,dy=b.y-a.y,t=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy)));return Math.hypot(p.x-a.x-t*dx,p.y-a.y-t*dy)};
    drag38(V,(k,p)=>{if(fin)return;if(k==='down'){base();L=[p]}else if(L){L38(x,L[L.length-1],p,'#3b82f6',3);L.push(p);if(k==='up'){if(L.length<5){L=null;base();return}fin=1;const dev=L.reduce((s,q)=>s+seg(q,C.A,C.B),0)/L.length,s0=L[0],s1=L[L.length-1],
      en=Math.min(Math.hypot(s0.x-C.A.x,s0.y-C.A.y)+Math.hypot(s1.x-C.B.x,s1.y-C.B.y),Math.hypot(s0.x-C.B.x,s0.y-C.B.y)+Math.hypot(s1.x-C.A.x,s1.y-C.A.y))/2;L38(x,C.A,C.B,'#e0446c88',2,[5,5]);done(dev+en*.5,`✏️ Độ cong ${fx2(dev)} · lệch đầu ${fx2(en)}`)}}})}});
sk38({k:'memspot',n:'Nhớ vị trí chấm',e:'📍',better:'lo',f:ds38,desc:'Ba chấm lần lượt loé lên ở ba chỗ rồi biến mất — chạm lại đúng 3 vị trí theo thứ tự',tip:'Nhớ vị trí và thứ tự 3 chấm',
  mk:r=>{const D=[];while(D.length<3){const p={x:ri32(r,30,270),y:ri32(r,30,270)};if(D.every(q=>Math.hypot(q.x-p.x,q.y-p.y)>70))D.push(p)}return {D}},
  w(P,C,done){const V=cv38(P,1),x=V.x;let ph=0,T=[],fin=0;V.clr();C.D.forEach((p,i)=>setTimeout(()=>{V.clr();C38(x,p.x,p.y,14,'#e0446c');T38(x,String(i+1),p.x,p.y,14,'#fff')},300+i*800));
    setTimeout(()=>{V.clr();T38(x,'Chạm lại 3 vị trí theo thứ tự 1 → 2 → 3',150,150,14);ph=1},300+3*800);
    V.c.addEventListener('pointerdown',e=>{e.preventDefault();if(!ph||fin)return;const p=V.pt(e);T.push(p);C38(x,p.x,p.y,8,'#3b82f6');T38(x,String(T.length),p.x,p.y-16,12,'#3b82f6');
      if(T.length>=3){fin=1;C.D.forEach((p,i)=>{C38(x,p.x,p.y,14,'#e0446c',2);T38(x,String(i+1),p.x+18,p.y,12,'#e0446c')});done(T.reduce((s,p,i)=>s+Math.hypot(p.x-C.D[i].x,p.y-C.D[i].y),0)/3)}})}});
sk38({k:'colmem',n:'Nhớ màu sắc',e:'🎨',better:'lo',f:dg38,desc:'Nhìn một ô màu trong 2,5 giây. Sau đó kéo thanh trượt để pha lại ĐÚNG sắc màu đó',tip:'Ghi nhớ thật kỹ sắc màu',mk:r=>({H:ri32(r,0,359),S:ri32(r,55,85),L:ri32(r,45,60)}),
  w(P,C,done){const col=h=>`hsl(${h},${C.S}%,${C.L}%)`,W=document.createElement('div');W.className='sk38-sw';W.innerHTML=`<i style="background:${col(C.H)}">👀</i>`;P.appendChild(W);const tp=tip38(P,'Ghi nhớ màu này…');let fin=0;
    setTimeout(()=>{if(fin)return;W.innerHTML=`<i style="background:#bbb">?</i><i id="cm38" style="background:${col(180)}"></i>`;tp.innerHTML='Kéo thanh màu để pha lại màu vừa thấy';const s=document.createElement('input');s.type='range';s.min=0;s.max=359;s.value=180;s.className='sk38-hue';
      s.style.background=`linear-gradient(90deg,${[0,60,120,180,240,300,360].map(h=>col(h)).join(',')})`;P.appendChild(s);s.oninput=()=>W.querySelector('#cm38').style.background=col(s.value);
      btn38(P,'✅ Chọn màu này',()=>{if(fin)return;fin=1;const h=+s.value,e=Math.min(Math.abs(h-C.H),360-Math.abs(h-C.H));W.innerHTML=`<i style="background:${col(C.H)}">Gốc</i><i style="background:${col(h)}">Bạn</i>`;done(e)})},2500)}});
sk38({k:'est',n:'Ước lượng đám đông',e:'👥',better:'lo',f:pc38,desc:'Một đám chấm hiện ra trong 2,5 giây — ước lượng xem có khoảng BAO NHIÊU chấm (40–260)',tip:'Không kịp đếm đâu — hãy ước lượng!',
  mk:r=>{const N=ri32(r,40,260);return {N,D:Array.from({length:N},()=>({x:8+r()*284,y:8+r()*184,c:ri32(r,0,4)}))}},
  w(P,C,done){const V=cv38(P,.67),x=V.x,cl=['#e63946','#3b82f6','#2a9d4f','#f4a261','#7b2cbf'],sh=()=>C.D.forEach(p=>C38(x,p.x,p.y,4,cl[p.c]));V.clr();sh();let fin=0;
    setTimeout(()=>{V.clr();T38(x,'Có khoảng bao nhiêu chấm?',150,100,17);const n=document.createElement('div');n.className='sk38-num';n.textContent='150';P.appendChild(n);const s=document.createElement('input');s.type='range';s.min=0;s.max=300;s.value=150;s.className='sk38-rng';P.appendChild(s);s.oninput=()=>n.textContent=s.value;
      btn38(P,'✅ Chốt',()=>{if(fin)return;fin=1;V.clr();sh();done(Math.abs(+s.value-C.N)/C.N*100,`Có <b>${C.N}</b> chấm — bạn đoán ${s.value}`)})},2500)}});
sk38({k:'rhythm',n:'Giữ nhịp phách',e:'🥁',better:'lo',f:v=>`lệch ${Math.round(v)} ms`,desc:'Nghe và nhìn 4 tiếng phách mẫu, sau đó TỰ GÕ TIẾP 6 nhịp đúng tốc độ đó. Máy đo độ lệch trung bình từng nhịp (mili-giây)',tip:'Bật âm thanh để nghe nhịp rõ hơn',mk:r=>({I:ri32(r,45,80)/100}),
  w(P,C,done){const pad=document.createElement('div');pad.className='sk38-pad';pad.textContent='🥁';P.appendChild(pad);const tp=tip38(P,'Nghe 4 nhịp mẫu…');let t0=performance.now()+600,T=[],fin=0,last=-1;
    const fin2=()=>{if(fin)return;fin=1;let s=0;for(let k=0;k<6;k++){const e=t0+(4+k)*C.I*1000;s+=T[k]!=null?Math.min(500,Math.abs(T[k]-e)):500}done(s/6,`🥁 Lệch trung bình <b>${Math.round(s/6)} ms</b>`)};
    loop38(pad,()=>{if(fin)return false;const n=performance.now(),b=Math.floor((n-t0)/(C.I*1000));if(b>=0&&b<4&&b!==last){last=b;try{tone(b===0?1046:880,.08,'square',.06)}catch(_){}pad.classList.add('on');setTimeout(()=>pad.classList.remove('on'),110);if(b===3)setTimeout(()=>{if(!fin)tp.innerHTML='<b class="rc32-hl">Gõ tiếp 6 nhịp!</b>'},C.I*600)}
      if(n>t0+(10+1.5)*C.I*1000)fin2()});
    pad.addEventListener('pointerdown',e=>{e.preventDefault();if(fin)return;const n=performance.now();if(n<t0+3.5*C.I*1000)return;T.push(n);pad.textContent=String(T.length);try{tone(660,.05,'triangle',.05)}catch(_){}if(T.length>=6)fin2()})}});

/* ================= 4. PHẢN XẠ & BỀN BỈ ================= */
sk38({k:'keepup',n:'Tâng bóng',e:'⚽',better:'hi',f:v=>`${v} lần`,desc:'Chạm vào quả bóng để tâng lên. Chạm lệch bên nào bóng bay về phía ngược lại. Bóng rơi xuống đất là hết lượt — ai tâng được nhiều hơn?',tip:'Chạm thẳng vào bóng để tâng',
  w(P,C,done,r){const V=cv38(P,1.25),x=V.x,H=V.H,b={x:150,y:110,vx:0,vy:0};let g=480,n=0,last=0,fin=0,go=0;
    const draw=()=>{V.clr('#e9f9ee');x.fillStyle='#8ac926';x.fillRect(0,H-14,300,14);T38(x,`${n}`,150,44,40,'#2b1a3033');T38(x,'⚽',b.x,b.y,50);if(!go)T38(x,'Chạm vào bóng để bắt đầu',150,H-40,13)};
    loop38(V.c,t=>{const dt=Math.min(.05,t-last);last=t;if(fin)return false;if(go){b.vy+=g*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.x<26){b.x=26;b.vx=Math.abs(b.vx)}if(b.x>274){b.x=274;b.vx=-Math.abs(b.vx)}if(b.y<26){b.y=26;b.vy=Math.abs(b.vy)*.5}
      if(b.y>H-40){fin=1;draw();done(n,`⚽ Bóng rơi! Tâng được <b>${n}</b> lần`);return false}}draw()});
    V.c.addEventListener('pointerdown',e=>{e.preventDefault();if(fin)return;const p=V.pt(e);if(Math.hypot(p.x-b.x,p.y-b.y)>46)return;go=1;n++;b.vy=-(400+r()*60);b.vx=(b.x-p.x)*7+(r()-.5)*90;g+=10;try{tone(500+n*12,.05,'triangle',.05)}catch(_){}if(n>=60){fin=1;done(60,'🏆 60 lần!')}})}});
sk38({k:'hurdle',n:'Vượt rào',e:'🏃',better:'hi',f:v=>`${v} rào`,desc:'Vận động viên tự chạy, chạm màn hình để bật nhảy qua rào. Càng chạy càng nhanh — vấp rào là dừng. Ai vượt nhiều rào hơn?',tip:'Chạm để nhảy qua rào đỏ',
  w(P,C,done,r){const V=cv38(P,.5),x=V.x,H=V.H,G=H-20,hs=[];let X=340;for(let i=0;i<40;i++){hs.push(X);X+=ri32(r,150,280)}let off=0,sp=150,y=0,vy=0,n=0,last=0,fin=0;
    const draw=()=>{V.clr('#e0f2ff');x.fillStyle='#8ac926';x.fillRect(0,G,300,H-G);hs.forEach(h=>{const hx=h-off;if(hx>-20&&hx<320){x.fillStyle='#e63946';x.fillRect(hx,G-26,4,26);x.fillRect(hx+12,G-26,4,26);x.fillStyle='#fff';x.fillRect(hx-2,G-28,20,6)}});
      x.save();x.translate(55,G-14-y);x.scale(-1,1);T38(x,'🏃',0,0,28);x.restore();T38(x,`${n} rào`,292,14,14,'#335','right')};
    loop38(V.c,t=>{const dt=Math.min(.05,t-last);last=t;if(fin)return false;off+=sp*dt;if(y>0||vy>0){vy-=1000*dt;y+=vy*dt;if(y<=0){y=0;vy=0}}
      for(let i=0;i<Math.min(3,hs.length);i++){const hx=hs[i]-off;if(hx<64&&hx+16>46&&y<24){fin=1;draw();try{sfx('err')}catch(_){}done(n,`💥 Vấp rào! Vượt được <b>${n}</b> rào`);return false}}
      while(hs.length&&hs[0]-off+16<46){hs.shift();n++;sp+=4}if(!hs.length){fin=1;draw();done(40,'🏆 Về đích 40 rào!');return false}draw()});
    V.c.addEventListener('pointerdown',e=>{e.preventDefault();if(fin||y>0)return;vy=380;try{sfx('jump')}catch(_){}})}});
sk38({k:'balance',n:'Giữ gậy thăng bằng',e:'🤹',better:'hi',f:v=>`${fx2(v)} giây`,desc:'Nhấn giữ nửa TRÁI hoặc PHẢI màn hình để đẩy cây gậy về bên đó, giữ cho gậy không đổ. Gió thổi ngày càng mạnh — trụ tối đa 25 giây',tip:'Giữ tay trái/phải để đỡ gậy',mk:r=>({a:[r()*6,r()*6,.7+r()*.6,1.6+r()]}),
  w(P,C,done){const V=cv38(P,.9),x=V.x,H=V.H;let th=.03,w=0,u=0,last=0,fin=0,T=0;
    const draw=()=>{V.clr('#fff7e6');const px=150,py=H-24;if(u){x.fillStyle='#e0446c22';x.fillRect(u<0?0:150,0,150,py)}x.fillStyle='#ddd';x.fillRect(0,py,300,24);L38(x,{x:px,y:py},{x:px+Math.sin(th)*190,y:py-Math.cos(th)*190},'#8d5524',8);T38(x,'⭐',px+Math.sin(th)*198,py-Math.cos(th)*198,22);C38(x,px,py,10,'#2b1a30');
      T38(x,`${fx2(T)} giây`,150,20,18);T38(x,'◀ giữ',30,py-14,12,'#8a6f7c');T38(x,'giữ ▶',270,py-14,12,'#8a6f7c')};
    loop38(V.c,t=>{const dt=Math.min(.04,t-last);last=t;if(fin)return false;T=t;const k=1+t/12,d=k*(.9*Math.sin(t*C.a[2]+C.a[0])+.6*Math.sin(t*C.a[3]+C.a[1]));w+=(2.4*Math.sin(th)+d+u*4.2)*dt;w*=1-.4*dt;th+=w*dt;
      if(Math.abs(th)>1.05){fin=1;draw();done(t,`🤹 Trụ được <b>${fx2(t)} giây</b>`);return false}if(t>=25){fin=1;draw();done(25,'🏆 Trụ đủ 25 giây!');return false}draw()});
    drag38(V,(k,p)=>{u=k==='up'?0:p.x<150?-1:1})}});
sk38({k:'fishing',n:'Kéo cá căng dây',e:'🎣',better:'lo',f:v=>v>=60?'cá sổng':`${fx2(v)} giây`,desc:'Nhấn giữ để quay cuộn (dây căng lên), thả tay để nhả dây. Giữ kim đỏ trong VÙNG XANH để kéo cá vào. Căng quá đứt dây, chùng quá cá sổng! Ai kéo được cá nhanh hơn?',tip:'Giữ – thả nhịp nhàng để kim đỏ nằm trong vùng xanh',
  w(P,C,done,r){const V=cv38(P,.8),x=V.x,H=V.H,ev=[];let tt=1+r()*2;while(tt<60){ev.push([tt,18+r()*30]);tt+=1.2+r()*2.5}let ten=40,pr=0,hold=0,slack=0,last=0,fin=0,pull=0;
    const draw=t=>{V.clr('#d7f0ff');x.fillStyle='#4aa3df';x.fillRect(0,H*.45,300,H*.55);const bh=H-40;x.fillStyle='#fff';x.fillRect(20,20,30,bh);x.fillStyle='#8ac926aa';x.fillRect(20,20+bh*.25,30,bh*.4);x.fillStyle='#e63946';x.fillRect(16,20+bh*(1-Math.min(100,ten)/100)-3,38,6);T38(x,'Căng',35,H-8,11);
      x.fillStyle='#fff';x.fillRect(70,20,210,14);x.fillStyle='#ffd60a';x.fillRect(70,20,210*pr/100,14);T38(x,`Kéo cá ${Math.round(pr)}%`,175,27,10);const fy=H*.55+((100-pr)/100)*(H*.33),fx=180+Math.sin(t*3)*20*(1+pull);L38(x,{x:175,y:40},{x:fx,y:fy},'#333',1.5);T38(x,'🐟',fx,fy,26);T38(x,`${fx2(t)} giây`,175,H-10,13,'#fff')};
    loop38(V.c,t=>{const dt=Math.min(.05,t-last);last=t;if(fin)return false;pull=0;for(const [a,b] of ev)if(t>=a&&t<a+.45){pull=1;ten+=b*dt/.45}ten=Math.max(0,ten+(hold?52:-40)*dt);const ok=ten>=35&&ten<=75;pr=Math.max(0,Math.min(100,pr+(ok?13:-5)*dt));
      if(ten>=100){fin=1;draw(t);done(60,'💥 Đứt dây!');return false}slack=ten<4?slack+dt:0;if(slack>2.5){fin=1;draw(t);done(60,'🐟 Cá sổng mất!');return false}if(pr>=100){fin=1;draw(t);done(t,`🎣 Kéo được cá sau <b>${fx2(t)} giây</b>`);return false}if(t>45){fin=1;done(60,'⌛ Hết giờ');return false}draw(t)});
    drag38(V,k=>{hold=k==='up'?0:1})}});
sk38({k:'colorcatch',n:'Chộp đúng màu',e:'🟩',better:'hi',f:v=>`${v} điểm`,desc:'Ô vuông đổi màu liên tục, ngày càng nhanh — chỉ chạm khi nó hiện ĐÚNG màu yêu cầu (+1). Chạm nhầm màu khác −1',tip:'Chỉ chạm khi đúng màu!',
  mk:r=>{const C=sh32(CO38.slice(0,7),r).slice(0,5),S=[];for(let i=0;i<24;i++)S.push(r()<.3?0:ri32(r,1,4));if(S.filter(v=>!v).length<5)for(let i=3;i<24;i+=5)S[i]=0;return {C,S}},
  w(P,C,done){tip38(P,`Chạm khi thấy màu <b class="rc32-hl">${C.C[0][0]}</b>`);const D=document.createElement('div');D.className='sk38-sq';P.appendChild(D);const sc=document.createElement('div');sc.className='sk38-num';sc.textContent='0';P.appendChild(sc);let i=-1,sum=0,hit=-1,fin=0,last=0,acc=0;
    loop38(D,t=>{if(fin)return false;const dur=Math.max(.36,.64-i*.012);acc+=t-last;last=t;if(i<0||acc>=dur){acc=0;i++;if(i>=C.S.length){fin=1;done(sum);return false}D.style.background=C.C[C.S[i]][1];D.classList.remove('ok','bad')}});
    D.addEventListener('pointerdown',e=>{e.preventDefault();if(fin||i<0||hit===i)return;hit=i;if(C.S[i]===0){sum++;D.classList.add('ok');try{sfx('coin')}catch(_){}}else{sum--;D.classList.add('bad');try{sfx('err')}catch(_){}}sc.textContent=sum})}});
sk38({k:'cut',n:'Cắt bánh chia đôi',e:'🍰',better:'lo',f:pc38,desc:'Kéo đường cắt dọc sao cho hai phần chiếc bánh méo mó có DIỆN TÍCH BẰNG NHAU, rồi bấm Cắt',tip:'Ước lượng bằng mắt — hai nửa phải bằng nhau',
  mk:r=>{const n=ri32(r,5,7),P=[];for(let i=0;i<n;i++){const a=(i+.2+r()*.6)/n*Math.PI*2,R=60+r()*70;P.push({x:150+Math.cos(a)*R*1.1,y:125+Math.sin(a)*R*.85})}return {P}},
  w(P,C,done){const V=cv38(P,.85),x=V.x,H=V.H;let cx=150,fin=0;const inP=(X,Y)=>{let c=false;for(let i=0,j=C.P.length-1;i<C.P.length;j=i++){const a=C.P[i],b=C.P[j];if((a.y>Y)!==(b.y>Y)&&X<(b.x-a.x)*(Y-a.y)/(b.y-a.y)+a.x)c=!c}return c};
    const col=new Float32Array(300);let tot=0;for(let X=0;X<300;X++){let s=0;for(let Y=0;Y<H;Y+=2)if(inP(X+.5,Y+1))s++;col[X]=s;tot+=s}const frac=X=>{let s=0;for(let i=0;i<Math.round(X);i++)s+=col[i];return s/(tot||1)*100};
    const draw=()=>{V.clr();x.fillStyle='#f4a6bd';x.strokeStyle='#8d5524';x.lineWidth=4;x.beginPath();C.P.forEach((p,i)=>i?x.lineTo(p.x,p.y):x.moveTo(p.x,p.y));x.closePath();x.fill();x.stroke();L38(x,{x:cx,y:0},{x:cx,y:H},'#2b1a30',2,[6,4]);T38(x,'🔪',cx,12,18)};draw();
    drag38(V,(k,p)=>{if(fin)return;cx=Math.max(1,Math.min(299,p.x));draw()});btn38(P,'🔪 Cắt',()=>{if(fin)return;fin=1;const f=frac(cx);draw();T38(x,`${fx2(f)}% | ${fx2(100-f)}%`,150,H-12,16,'#e0446c');done(Math.abs(f-50))})}});
sk38({k:'park',n:'Đỗ xe đúng vạch',e:'🚗',better:'lo',f:v=>v>=150?'đâm tường':`lệch ${Math.round(v)}`,desc:'Nhấn giữ để đạp ga, thả tay để xe tự trôi chậm dần. Đỗ sao cho đầu xe dừng ĐÚNG vạch đỏ — trôi quá đâm tường là thua vòng! Chỉ được đạp ga tối đa 3 lần',tip:'Ga nhẹ thôi, để xe tự trôi tới vạch',mk:r=>({T:ri32(r,150,250),mu:55+r()*45,a:140+r()*60}),
  w(P,C,done){const V=cv38(P,.45),x=V.x,H=V.H;let px=40,v=0,hold=0,n=0,last=0,fin=0;
    const draw=()=>{V.clr('#cfd8dc');x.fillStyle='#555';x.fillRect(0,H*.35,300,H*.5);for(let i=0;i<300;i+=30){x.fillStyle='#fff';x.fillRect(i,H*.6-2,16,4)}x.fillStyle='#8d5524';x.fillRect(290,H*.25,10,H*.7);L38(x,{x:C.T,y:H*.33},{x:C.T,y:H*.87},'#e63946',3);
      x.save();x.translate(px-17,H*.6);x.scale(-1,1);T38(x,'🚗',0,0,34);x.restore();T38(x,`⛽ còn ${3-n} lần ga · ${fx2(v/10)} m/s`,8,12,12,'#2b1a30','left')};
    loop38(V.c,t=>{const dt=Math.min(.05,t-last);last=t;if(fin)return false;if(hold)v+=C.a*dt;else v=Math.max(0,v-C.mu*dt);px+=v*dt;
      if(px>=290){fin=1;px=290;draw();try{sfx('err')}catch(_){}done(150,'💥 Đâm tường!');return false}if(!hold&&v===0&&n>=3){fin=1;draw();done(Math.abs(px-C.T),`🅿️ Đầu xe lệch vạch <b>${Math.round(Math.abs(px-C.T))}</b>`);return false}draw()});
    drag38(V,k=>{if(fin)return;if(k==='down'){if(n>=3)return;hold=1;n++}else if(k==='up')hold=0});
    btn38(P,'🅿️ Đỗ xong',()=>{if(fin||hold||v>0||!n)return;fin=1;done(Math.abs(px-C.T),`🅿️ Đầu xe lệch vạch <b>${Math.round(Math.abs(px-C.T))}</b>`)},'ghost')}});
sk38({k:'shuffle',n:'Đoán bóng trong cốc',e:'🥤',better:'hi',f:v=>`${v}/3 đúng`,desc:'Nhớ quả bóng nằm dưới cốc nào, mắt dõi theo các cốc tráo đổi rồi chạm đúng cốc. 3 lượt, càng về sau tráo càng nhanh',tip:'Đừng rời mắt khỏi chiếc cốc có bóng!',
  mk:r=>({T:[0,1,2].map(k=>({b:ri32(r,0,2),S:Array.from({length:5+k*3},()=>{const a=ri32(r,0,2);return [a,(a+ri32(r,1,2))%3]}),d:.5-k*.12}))}),
  w(P,C,done){const V=cv38(P,.7),x=V.x,H=V.H,X=[60,150,240],Y=H*.6;let tr=0,ok=0,ph='show',pt=0,cup=[0,1,2],si=0,last=0,fin=0,pick=-1;
    const draw=()=>{V.clr('#fff4e6');x.fillStyle='#d9a066';x.fillRect(0,Y+34,300,H-Y-34);const Tq=C.T[Math.min(tr,2)],sw=ph==='mix'?Tq.S[si]:null,k=sw?Math.min(1,pt/Tq.d):0,lift=ph==='show'||ph==='rev'?28:0;
      for(let s=0;s<3;s++){const c=cup[s];let cx=X[s],cy=Y;if(sw&&s===sw[0]){cx=X[sw[0]]+(X[sw[1]]-X[sw[0]])*k;cy-=Math.sin(k*Math.PI)*22}else if(sw&&s===sw[1]){cx=X[sw[1]]+(X[sw[0]]-X[sw[1]])*k;cy+=Math.sin(k*Math.PI)*10}
        if(c===Tq.b&&lift)C38(x,cx,Y+24,11,'#e63946');x.fillStyle=ph==='rev'&&s===pick?(c===Tq.b?'#2a9d4f':'#e63946'):'#3b82f6';x.beginPath();x.moveTo(cx-30,cy+30-lift);x.lineTo(cx+30,cy+30-lift);x.lineTo(cx+22,cy-30-lift);x.lineTo(cx-22,cy-30-lift);x.closePath();x.fill()}
      T38(x,`Lượt ${Math.min(tr+1,3)}/3 · đúng ${ok}`,150,16,14);if(ph==='pick')T38(x,'Bóng ở cốc nào? Chạm vào cốc!',150,H-12,13)};
    loop38(V.c,t=>{const dt=Math.min(.05,t-last);last=t;if(fin)return false;pt+=dt;const Tq=C.T[Math.min(tr,2)];
      if(ph==='show'&&pt>1.3){ph='mix';pt=0;si=0}else if(ph==='mix'&&pt>=Tq.d){const [a,b]=Tq.S[si];[cup[a],cup[b]]=[cup[b],cup[a]];si++;pt=0;if(si>=Tq.S.length)ph='pick'}
      else if(ph==='rev'&&pt>1.1){tr++;if(tr>=3){fin=1;draw();done(ok,`🥤 Đoán đúng <b>${ok}/3</b>`);return false}ph='show';pt=0;cup=[0,1,2];pick=-1}draw()});
    V.c.addEventListener('pointerdown',e=>{e.preventDefault();if(ph!=='pick'||fin)return;const p=V.pt(e);pick=p.x<105?0:p.x<195?1:2;if(cup[pick]===C.T[tr].b){ok++;try{sfx('coin')}catch(_){}}else try{sfx('err')}catch(_){}ph='rev';pt=0})}});
sk38({k:'sprint',n:'Chạy nước rút 100m',e:'👟',better:'lo',f:v=>`${fx2(v)} giây`,desc:'Bấm luân phiên chân TRÁI – PHẢI thật nhanh để chạy 100 mét. Bấm trùng một chân hai lần liền là vấp, mất nửa tốc độ! Ai về đích nhanh hơn?',tip:'Trái – phải – trái – phải… thật đều tay!',
  w(P,C,done){const V=cv38(P,.36),x=V.x,H=V.H;let d=0,v=0,lf='',t0=0,last=0,fin=0,T=0;
    const draw=()=>{V.clr('#e76f51');for(let i=1;i<3;i++){x.fillStyle='#fff8';x.fillRect(0,i*H/3,300,2)}x.fillStyle='#fff';x.fillRect(282,0,4,H);x.save();x.translate(14+d*2.66,H/2);x.scale(-1,1);T38(x,'🏃',0,0,30);x.restore();T38(x,`${fx2(T)} giây · ${Math.floor(d)} m`,8,12,12,'#fff','left')};draw();
    loop38(V.c,t=>{const dt=Math.min(.05,t-last);last=t;if(fin)return false;if(t0){T=(performance.now()-t0)/1000;v=Math.max(0,v-.8*v*dt);d+=v*dt;if(d>=100){fin=1;d=100;draw();done(T,`🏁 Về đích <b>${fx2(T)} giây</b>`);return false}if(T>30){fin=1;draw();done(30,'⌛ Quá 30 giây');return false}}draw()});
    const R=row38(P),step=f=>{if(fin)return;if(!t0)t0=performance.now();if(lf===f){v*=.5;try{sfx('err')}catch(_){}}else{v=Math.min(12,v+.85)}lf=f};btn38(R,'🦶 TRÁI',()=>step('L'));btn38(R,'PHẢI 🦶',()=>step('R'))}});
