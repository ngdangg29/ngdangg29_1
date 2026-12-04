/* ================= 4.8: 🚶 Thành phố sống động =================
   Người đi bộ theo vỉa hè & chờ đèn qua đường, xe buýt 48 vòng đô thị (lên được), xe máy chạy mép đường dừng trước vạch,
   đàn bồ câu ở quảng trường, mèo hoang, các bé chơi đuổi bắt, vịt & cá trong hồ, bướm ban ngày, hàng rong gọi khách ban đêm,
   nghệ sĩ đường phố, âm thanh phố phường, lễ hội cuối tuần ở phố đêm. */
const LF48={on:0,peds:[],bikes:[],bus:null,spd:0,lx:0,lz:0,t:0,snd:3,fest:{t:0,on:0,fw:[]},call:{t:4,sp:null}};
function life48(){return c48('life')}
function ptOn48(){return LV.pt&&LV.ptPrev&&(typeof ptOn!=='function'||ptOn(LV.ptPrev))?LV.pt:null}

/* ---------- 🚶 người đi bộ ---------- */
const PN48=[],PE48=[];
(function(){const X=9.7,id=(x,z)=>{let i=PN48.findIndex(p=>Math.abs(p[0]-x)<.01&&Math.abs(p[1]-z)<.01);if(i<0){i=PN48.length;PN48.push([x,z])}return i},E=(a,b,k='w')=>PE48.push({a,b,k});
  [-1,1].forEach(s=>{const Z=[58.5,74.4,85.6,102.4,113.6,135];for(let i=0;i<Z.length-1;i++)E(id(s*X,Z[i]),id(s*X,Z[i+1]),(i===1||i===3)?'cx':'w');[74.4,85.6,102.4,113.6].forEach(z=>E(id(s*X,z),id(s*56,z)))});
  [74.4,85.6,102.4,113.6].forEach(z=>E(id(-X,z),id(X,z),'cz'))})();
function pedNb48(n){const L=[];PE48.forEach(e=>{if(e.a===n)L.push([e.b,e.k]);else if(e.b===n)L.push([e.a,e.k])});return L}
function crossOK48(k){const t=(W.t||0)%22;if(k==='cz')return tlState('z')==='r'&&t>=11.2&&t<14.2;if(k==='cx')return tlState('x')==='r'&&t<3.4;return true}
const PEDC48=['#e63946','#457b9d','#2a9d8f','#ffb703','#8d99ae','#6a4c93','#f4a261','#ff8fab','#06d6a0','#1d3557','#fb8500','#ffffff'];
function buildPeds48(){const N=traf424()>1?(quality()==='low'?14:quality()==='high'?34:24):(quality()==='low'?5:quality()==='high'?10:7),g=grp48('life');const body=inst48(cap(.2,.5),M('#ffffff'),N,g),head=inst48(sph(.16,10,8),'#f2c9a5',N,g),hair=inst48(sph(.17,8,6),'#3d2b1f',N,g),leg=inst48(rbox(.12,.6,.14,.03,1),'#2b2d42',N*2,g);
  [body,head,hair,leg].forEach(m=>{m.castShadow=quality()!=='low';m.userData.dyn=1;m.userData.cs=[0,1,96,86]});const r=seeded(48);
  for(let i=0;i<N;i++){const e=PE48[Math.floor(r()*PE48.length)],f=r(),A=PN48[e.a],B=PN48[e.b];body.setColorAt(i,new THREE.Color(PEDC48[Math.floor(r()*PEDC48.length)]));hair.setColorAt(i,new THREE.Color(['#3d2b1f','#1b1b1b','#7a4b2a','#c9a36b'][Math.floor(r()*4)]));
    LF48.peds.push({a:e.a,b:e.b,k:e.k,f,x:A[0]+(B[0]-A[0])*f,z:A[1]+(B[1]-A[1])*f,v:1.05+r()*.5,ph:r()*6,off:(r()-.5)*.9,wait:0,ry:0,bag:r()<.3})}
  body.instanceColor.needsUpdate=true;hair.instanceColor.needsUpdate=true;LF48.pm={body,head,hair,leg,N}}
function stepPeds48(dt){const P=LF48.pm;if(!P)return;const me=LV.me,pt=ptOn48(),t=W.t;
  LF48.peds.forEach((p,i)=>{const A=PN48[p.a],B=PN48[p.b],L=Math.hypot(B[0]-A[0],B[1]-A[1]);let walk=true;
    if(p.wait>0){p.wait-=dt;walk=false}else if(p.hold){if(crossOK48(p.k)){p.hold=0}else walk=false}
    let v=p.v*(p.k==='cz'||p.k==='cx'?1.9:1);[me,pt].forEach(q=>{if(!q||(q.fl||0)!==0)return;const dx=q.x-p.x,dz=q.z-p.z,d=Math.hypot(dx,dz);if(d<1.1&&(dx*(B[0]-A[0])+dz*(B[1]-A[1]))>0){walk=false;p.ry=Math.atan2(dx,dz)}});
    if(walk){p.f+=v*dt/Math.max(.1,L);if(p.f>=1){const from=p.a,at=p.b,nb=pedNb48(at).filter(([n])=>n!==from);const ch=nb.length?nb[Math.floor(Math.random()*nb.length)]:[from,'w'];
        const ek=PE48.find(e=>(e.a===at&&e.b===ch[0])||(e.b===at&&e.a===ch[0]));p.a=at;p.b=ch[0];p.k=ek?ek.k:'w';p.f=0;if(p.k!=='w'&&!crossOK48(p.k))p.hold=1;else if(Math.random()<.12)p.wait=1+Math.random()*3}}
    const A2=PN48[p.a],B2=PN48[p.b],dx=B2[0]-A2[0],dz=B2[1]-A2[1],l2=Math.hypot(dx,dz)||1,nx=-dz/l2,nz=dx/l2,off=p.k==='w'?p.off:p.off*.6;p.x=A2[0]+dx*p.f+nx*off;p.z=A2[1]+dz*p.f+nz*off;if(walk)p.ry=Math.atan2(dx,dz);
    const sw=walk?Math.sin(t*v*5.2+p.ph):0,bob=walk?Math.abs(sw)*.05:0;setI48(P.body,i,p.x,.95+bob,p.z,p.ry);setI48(P.head,i,p.x,1.55+bob,p.z,p.ry);setI48(P.hair,i,p.x-Math.sin(p.ry)*.03,1.6+bob,p.z-Math.cos(p.ry)*.03,p.ry,1,.8);
    [-1,1].forEach((s,j)=>{const ox=Math.cos(p.ry)*.11*s,oz=-Math.sin(p.ry)*.11*s;setI48(P.leg,i*2+j,p.x+ox,.36,p.z+oz,p.ry,1,1,sw*.55*s)})});
  ['body','head','hair','leg'].forEach(k=>P[k].instanceMatrix.needsUpdate=true)}

/* ---------- 🛵 xe máy ---------- */
const BL48=[{a:'z',c:-7.3,d:1,s:57,e:136},{a:'z',c:7.3,d:-1,s:136,e:57},{a:'x',c:83.3,d:1,s:-60,e:60},{a:'x',c:76.7,d:-1,s:60,e:-60},{a:'x',c:111.3,d:1,s:-60,e:60},{a:'x',c:104.7,d:-1,s:60,e:-60}];
function buildBikes48(){const per=traf424()>1?(quality()==='low'?[1,1,1,0,0,1]:[2,2,1,1,1,1]):(quality()==='low'?[1,0,0,0,0,0]:[1,0,1,0,0,0]),N=per.reduce((a,b)=>a+b,0),g=W48.G.life;
  const body=inst48(rbox(.36,.5,1.55,.12,1),M('#ffffff'),N,g),wh=inst48(cyl(.28,.28,.12,10),'#1d1d22',N*2,g),rider=inst48(cap(.2,.42),M('#ffffff'),N,g),hel=inst48(sph(.19,10,8),M('#ffffff'),N,g);[body,wh,rider,hel].forEach(m=>{m.userData.dyn=1;m.userData.cs=[0,1,96,86]});
  const C=['#e63946','#ffb703','#06d6a0','#4cc9f0','#ffffff','#2b2d42','#ff8fab','#c77dff'];let i=0;per.forEach((n,li)=>{const L=BL48[li],len=Math.abs(L.e-L.s);for(let k=0;k<n;k++){LF48.bikes.push({L,p:L.s+L.d*len*(k+.5)/n,v:5,vmax:7+Math.random()*2.5,i});body.setColorAt(i,new THREE.Color(C[(i*3)%C.length]));rider.setColorAt(i,new THREE.Color(PEDC48[(i*5)%PEDC48.length]));hel.setColorAt(i,new THREE.Color(C[(i*5+2)%C.length]));i++}});
  [body,rider,hel].forEach(m=>m.instanceColor.needsUpdate=true);LF48.bm={body,wh,rider,hel}}
function stepBikes48(dt){const B=LF48.bm;if(!B)return;const me=LV.me,pt=ptOn48(),ns=tlState('z'),ew=tlState('x'),bus=LF48.bus;
  LF48.bikes.forEach(c=>{const L=c.L,d=L.d;let vt=c.vmax;LF48.bikes.forEach(o=>{if(o===c||o.L!==L)return;const ah=(o.p-c.p)*d;if(ah>0&&ah<6)vt=Math.min(vt,Math.max(0,(ah-2.2)*1.6))});
    const st=L.a==='z'?ns:ew,stops=L.a==='z'?CITY.cz.map(cc=>cc-d*6.4):[-d*10.4];if(st!=='g')stops.forEach(sl=>{const dist=(sl-(c.p+d*.8))*d;if(dist>-.3&&dist<12&&!(st==='y'&&dist<2.5))vt=Math.min(vt,Math.max(0,dist*1.3))});
    const obs=[me,pt].filter(q=>q&&(q.fl||0)===0);if(bus&&bus.g)obs.push({x:bus.x,z:bus.z,r:4.4});obs.forEach(q=>{const along=L.a==='z'?q.z:q.x,perp=L.a==='z'?q.x:q.z,ah=(along-c.p)*d;if(Math.abs(perp-L.c)<(q.r?1.6:1.2)&&ah>0&&ah<(q.r?q.r+2:5))vt=0});
    c.v+=(vt-c.v)*Math.min(1,dt*(vt<c.v?5:2));c.p+=d*c.v*dt;if((c.p-L.e)*d>0)c.p=L.s;
    const x=L.a==='z'?L.c:c.p,z=L.a==='z'?c.p:L.c,ry=L.a==='z'?(d>0?0:PI48):(d>0?PI48/2:-PI48/2),fa=Math.min(Math.abs(c.p-L.s),Math.abs(L.e-c.p)),sc=clamp(fa/1.5,0,1),fx=Math.sin(ry),fz=Math.cos(ry);
    setI48(B.body,c.i,x,.55*sc,z,ry,sc);[-1,1].forEach((s,j)=>setI48(B.wh,c.i*2+j,x+fx*.62*s,.28*sc,z+fz*.62*s,ry,sc,sc,0,PI48/2));setI48(B.rider,c.i,x-fx*.1,1.12*sc,z-fz*.1,ry,sc);setI48(B.hel,c.i,x-fx*.04,1.6*sc,z-fz*.04,ry,sc)});
  ['body','wh','rider','hel'].forEach(k=>B[k].instanceMatrix.needsUpdate=true)}

/* ---------- 🚌 xe buýt 48 ---------- */
const BUS48={zs:62.5,zn:129.6,r:6,x:6};
const BUSL48=(()=>{const L=BUS48.zn-BUS48.zs,A=PI48*BUS48.r;return {L,A,T:2*L+2*A}})();
function busAt48(s){const B=BUS48,Q=BUSL48;s=((s%Q.T)+Q.T)%Q.T;if(s<Q.L)return {x:-B.x,z:B.zs+s,h:0,seg:0};s-=Q.L;if(s<Q.A){const th=PI48-s/B.r;return {x:B.r*Math.cos(th),z:B.zn+B.r*Math.sin(th),h:Math.atan2(Math.sin(th),-Math.cos(th)),seg:1}}s-=Q.A;
  if(s<Q.L)return {x:B.x,z:B.zn-s,h:PI48,seg:2};s-=Q.L;const ph=s/B.r;return {x:B.r*Math.cos(ph),z:B.zs-B.r*Math.sin(ph),h:Math.atan2(-Math.sin(ph),-Math.cos(ph)),seg:3}}
const BSTOP48=[{s:119-BUS48.zs,n:'Phố đêm',x:-9.8,z:116,side:-1},{s:BUSL48.L+BUSL48.A+(BUS48.zn-91.2),n:'Tháp Đôi Ta',x:9.8,z:88,side:1}];
function buildBus48(){const g=new THREE.Group();g.userData.dyn=1;W.scene.add(g);const c='#06a77d';
  bx48(2.5,2.2,8.4,c,0,1.45,0,g);bx48(2.52,.7,8.42,'#f7f3ee',0,.55,0,g);bx48(2.54,.9,7.4,'#1f2a37',0,2,-.3,g);bx48(2.3,.9,.06,'#1f2a37',0,2,4.2,g);bx48(2.4,.25,8.2,'#e9ecef',0,2.66,0,g);
  [[-1.27,1.55],[1.27,1.55]].forEach(([x])=>bx48(.04,1.6,1,'#ffd166',x,1.25,3,g));[[1,3.2],[-1,3.2],[1,-3],[-1,-3]].forEach(([x,z])=>{const w=mesh(cyl(.48,.48,.32,12),'#1d1d22',x*1.1,.48,z,g);w.rotation.z=PI48/2});
  [-.85,.85].forEach(x=>{const h=mesh(rbox(.4,.18,.05,.02,1),CITY.headMat,x,.85,4.22,g);h.castShadow=false});const sg=textSprite('48 · Vòng đô thị',{h:.32,bg:'rgba(0,0,0,.75)'});sg.position.set(0,2.9,4.25);g.add(sg);
  for(let i=0;i<3;i++){const p=fig48(PEDC48[i*3],'#f2c9a5',.9);p.position.set(i%2?.55:-.55,.5,-2+i*1.6);p.rotation.y=0;g.add(p)}
  LF48.bus={g,s:BSTOP48[0].s-30,v:0,dwell:0,wait:0,x:0,z:0,h:0,at:null,hT:0};const pos=busAt48(LF48.bus.s);g.position.set(pos.x,0,pos.z);
  /* cột biển trạm */
  BSTOP48.forEach(b=>{const x=b.side*8.7,z=b.z+(b.side<0?3.2:-2.2);cy48(.05,.05,2.6,'#9aa0a8',x,1.3,z,W48.G.life,6);const s=textSprite('🚌 48',{h:.34,bg:'rgba(6,167,125,.9)'});s.position.set(x,2.8,z);W48.G.life.add(s);
    W.inter.push({id:'bus48_'+b.n,x:b.x,z:b.z,fl:0,r:2.6,label:()=>busLabel48(b),icon:'🚌',act:()=>busBoard48(b)})})}
function busEta48(b){const B=LF48.bus;if(!B)return 99;let ds=b.s-B.s;if(ds<0)ds+=BUSL48.T;return Math.round(ds/4.2+B.dwell)}
function busLabel48(b){const B=LF48.bus,pt=ptOn48();if(pt&&pt.act==='bus48')return `🚌 Lên xe buýt cùng ${charLabel(partner())} (3 🪙)`;if(B&&B.at===b)return '🚌 Lên xe buýt 48 (3 🪙)';return `🚌 Trạm ${b.n} · xe tới sau ~${busEta48(b)} giây`}
function busBoard48(b){const B=LF48.bus,me=LV.me,pt=ptOn48();if(!B)return;const join=pt&&pt.act==='bus48'&&Math.hypot(pt.x-me.x,pt.z-me.z)<14;if(!join&&B.at!==b){toast(`🚌 Xe buýt 48 tới sau ~${busEta48(b)} giây — đứng chờ ở trạm nhé`);return}
  if(me.act==='car'){toast('🚗 Xuống xe trước đã');return}if(!spend(3))return;if(me.act)standUp();me.act='bus48';LF48.ride={join,seat:Math.random()<.5?0:1};W.target=null;tone(880,.08,'sine',.04);tone(660,.1,'sine',.04,.1);toast('🚌 Lên xe! Bấm “Đứng dậy” khi xe dừng ở trạm để xuống');livePublish3D(true)}
function busSeat48(){const B=LF48.bus,R=LF48.ride;const sx=R&&R.seat?.55:-.55,sz=.4;const c=Math.cos(B.h),s=Math.sin(B.h);return {x:B.x+sx*c+sz*s,z:B.z-sx*s+sz*c,ry:B.h}}
function busRide48(dt){const me=LV.me,o=W.meObj,R=LF48.ride,B=LF48.bus;if(!R||!B){me.act='';return}let p;
  if(R.join){const pt=ptOn48();if(!pt||pt.act!=='bus48'){busOff48(true);return}p={x:pt.x+Math.cos(pt.ry)*1.1,z:pt.z-Math.sin(pt.ry)*1.1,ry:pt.ry}}else p=busSeat48();
  me.x=p.x;me.z=p.z;me.ry=p.ry;me.y=.62;me.seatY=me.y;me.fl=0;me.moving=false;o.position.set(me.x,me.y,me.z);o.rotation.y=me.ry;animChar(o,'bus48',W.t);W.px=me.x;W.pz=me.z;livePublish3D(false);p2pPos()}
function busOff48(force){const me=LV.me,B=LF48.bus,R=LF48.ride||{};if(!force&&!R.join&&B&&B.v>.4){toast('🚌 Đợi xe dừng hẳn ở trạm nhé');return false}const side=B&&busAt48(B.s).seg===0?-1:1;me.act='';me.seatY=null;LF48.ride=null;
  const nx=B&&!R.join?B.x+side*3.4:me.x+side*2.6;me.x=clamp(nx,-9.7,9.7);if(Math.abs(me.x)<8.2)me.x=side*9.4;me.y=0;W.target=null;livePublish3D(true);if(B&&B.at)toast(`🚏 Xuống trạm ${B.at.n}`);return true}
function stepBus48(dt){const B=LF48.bus;if(!B)return;const pt=ptOn48(),me=LV.me;
  if(pt&&pt.act==='bus48'&&!(LF48.ride&&!LF48.ride.join)){/* bám theo người ấy */let best=1e9,bs=B.s;for(let s=0;s<BUSL48.T;s+=.5){const q=busAt48(s),d=(q.x-pt.x)**2+(q.z-pt.z)**2;if(d<best){best=d;bs=s}}if(best<9){const ds=((bs-B.s)%BUSL48.T+BUSL48.T)%BUSL48.T;B.v=ds<20?ds/Math.max(dt,.016):0;B.s=bs-.4;B.dwell=0}}
  else{const pos=busAt48(B.s),front=s=>busAt48(B.s+s);let vt=pos.seg%2?3.6:6.2;
    if(B.dwell>0){B.dwell-=dt;vt=0;if(B.dwell<=0){B.at=null;tone(520,.12,'sine',.03)}}
    else{BSTOP48.forEach(b=>{let ds=b.s-B.s;if(ds<-.5)ds+=BUSL48.T;if(ds>-.5&&ds<14&&B.last!==b){vt=Math.min(vt,Math.max(0,ds*.9));if(ds<.35&&B.v<.5){B.dwell=7;B.at=b;B.last=b;B.v=0;tone(660,.12,'sine',.03);const me2=LV.me;if(LF48.ride&&!LF48.ride.join)toast(`🚏 Trạm ${b.n} — bấm “Đứng dậy” để xuống`)}}});
      if(pos.seg===0||pos.seg===2){const d=pos.seg===0?1:-1,st=tlState('z');CITY.cz.forEach(cc=>{const sl=cc-d*6.6,dist=(sl-(pos.z+d*4.2))*d;if(dist>-.4&&dist<16&&(st!=='g'||((W.t%22)>6&&dist<6&&B.v<1)))vt=Math.min(vt,Math.max(0,dist*1.1))});
        const lane=pos.seg===0?LANES[1]:LANES[3];CITY.cars.forEach(o=>{if(o.L!==lane)return;const ah=(o.p-pos.z)*d;if(ah>0&&ah<14)vt=Math.min(vt,Math.max(0,(ah-6.4)*1.2))});
        const toArc=pos.seg===0?BUS48.zn-pos.z:pos.z-BUS48.zs;if(toArc<5&&toArc>0){const busy=CITY.cars.some(o=>o.L.a==='z'&&Math.abs(o.p-(pos.seg===0?BUS48.zn:BUS48.zs))<10&&Math.sign(o.L.c)!==Math.sign(pos.x));if(busy&&B.wait<6){B.wait+=dt;vt=Math.min(vt,Math.max(0,(toArc-.5)*1.2))}}else B.wait=0}
      [me,pt].forEach(q=>{if(!q||(q.fl||0)!==0||(LF48.ride&&q===me))return;for(let k=2;k<9;k+=1.5){const f=front(k);if(Math.hypot(q.x-f.x,q.z-f.z)<1.7){vt=0;if(q===me&&W.t-B.hT>4){B.hT=W.t;tone(330,.18,'square',.03);tone(330,.18,'square',.03,.24)}break}}})}
    B.v+=(vt-B.v)*Math.min(1,dt*(vt<B.v?3:1.2));B.s=(B.s+B.v*dt)%BUSL48.T}
  const p=busAt48(B.s);B.x=p.x;B.z=p.z;let dh=p.h-B.h;while(dh>PI48)dh-=2*PI48;while(dh<-PI48)dh+=2*PI48;B.h+=dh*Math.min(1,dt*8);B.g.position.set(B.x,0,B.z);B.g.rotation.y=B.h}
/* xe buýt chặn xe hơi: chèn "xe ảo" vào làn xe khi bước giao thông */
(function(){if(typeof stepTraffic!=='function')return;const _s=stepTraffic;stepTraffic=function(dt){const B=LF48.bus;if(!B||!B.g)return _s(dt);const ps=[];
  LANES.forEach(L=>{if(L.a==='z'){if(Math.abs(B.x-L.c)<2)ps.push({L,p:B.z-L.d*2.4,v:0,vmax:0,i:1e7,pz:1})}else if(Math.abs(B.z-L.c)<4.6&&Math.abs(B.x)<8)ps.push({L,p:B.x-L.d*1.2,v:0,vmax:0,i:1e7,pz:1})});
  if(!ps.length)return _s(dt);CITY.cars.push(...ps);try{return _s(dt)}finally{CITY.cars.length-=ps.length}}})();

/* ---------- 🐦 bồ câu quảng trường ---------- */
const PLZ48={x:0,z:146,r0:3.2,r1:8.2};
function plzSpot48(r=Math.random){for(let k=0;k<20;k++){const a=r()*PI48*2,d=PLZ48.r0+r()*(PLZ48.r1-PLZ48.r0),x=PLZ48.x+Math.cos(a)*d,z=PLZ48.z+Math.sin(a)*d;if([[5,146],[-5,146],[0,151]].every(([fx,fz])=>Math.hypot(x-fx,z-fz)>1.5))return [x,z]}return [PLZ48.x+4,PLZ48.z-5]}
function buildBirds48(){const N=quality()==='low'?10:16,g=W48.G.life,body=inst48(sph(.13,8,6),'#a5adb6',N,g),head=inst48(sph(.075,8,6),'#5c6b73',N,g),wing=inst48(new THREE.PlaneGeometry(.34,.18),new THREE.MeshToonMaterial({color:'#8d99ae',side:THREE.DoubleSide,gradientMap:gradMap()}),N*2,g);
  [body,head,wing].forEach(m=>{m.castShadow=false;m.userData.dyn=1;m.userData.cs=[0,6,146,32]});const r=seeded(7);LF48.birds={body,head,wing,L:[]};for(let i=0;i<N;i++){const [x,z]=plzSpot48(r);LF48.birds.L.push({x,y:0,z,tx:x,tz:z,st:'g',t:r()*3,ry:r()*6,ph:r()*6,fa:0})}}
function stepBirds48(dt){const F=LF48.birds;if(!F)return;const me=LV.me,t=W.t,feed=LF48.feed&&LF48.feed.t>0;if(feed)LF48.feed.t-=dt;const spd=LF48.spd;
  F.L.forEach((b,i)=>{if(b.st==='g'){b.t-=dt;if(me&&(me.fl||0)===0){const d=Math.hypot(me.x-b.x,me.z-b.z);if((d<3.6&&spd>3.2)||d<.9){F.L.forEach(o=>{if(o.st==='g'&&Math.hypot(o.x-me.x,o.z-me.z)<7){o.st='f';o.t=7+Math.random()*7;o.fa=Math.random()*6;o.rr=9+Math.random()*5;o.hy=7+Math.random()*6}});if(!LF48.flapT||t-LF48.flapT>2){LF48.flapT=t;for(let k=0;k<6;k++)tone(900+Math.random()*700,.05,'triangle',.012,k*.04)}}}
      if(b.st==='g'){if(feed&&me){const a=(i/F.L.length)*PI48*2;b.tx=me.x+Math.sin(me.ry)*1.3+Math.cos(a)*.9;b.tz=me.z+Math.cos(me.ry)*1.3+Math.sin(a)*.9}else if(b.t<0){b.t=2+Math.random()*4;if(Math.random()<.5){const [x,z]=plzSpot48();b.tx=b.x+(x-b.x)*.3;b.tz=b.z+(z-b.z)*.3}}
        const dx=b.tx-b.x,dz=b.tz-b.z,d=Math.hypot(dx,dz);if(d>.05){const s=Math.min(d,(feed?1.4:.45)*dt);b.x+=dx/d*s;b.z+=dz/d*s;b.ry=Math.atan2(dx,dz)}b.y=Math.max(0,b.y-dt*3)}}
    else{b.t-=dt;b.fa+=dt*.55;const cx=PLZ48.x+Math.cos(b.fa)*b.rr,cz=PLZ48.z+Math.sin(b.fa)*b.rr;if(b.t>1.5){const k=Math.min(1,dt*1.6);b.x+=(cx-b.x)*k;b.z+=(cz-b.z)*k;b.y+=(b.hy-b.y)*Math.min(1,dt*1.3);b.ry=b.fa+PI48}
      else{if(!b.land){b.land=plzSpot48()}const k=Math.min(1,dt*1.8);b.x+=(b.land[0]-b.x)*k;b.z+=(b.land[1]-b.z)*k;b.y+=(0-b.y)*Math.min(1,dt*2.2);if(b.t<0&&b.y<.08){b.st='g';b.tx=b.x=b.land[0];b.tz=b.z=b.land[1];b.land=null;b.y=0}}}
    const fly=b.st==='f'||b.y>.05,peck=!fly&&Math.sin(t*3+b.ph)>.75;setI48(F.body,i,b.x,b.y+.14,b.z,b.ry,1,.85);const hx=Math.sin(b.ry)*(peck?.16:.12),hz=Math.cos(b.ry)*(peck?.16:.12);setI48(F.head,i,b.x+hx,b.y+(peck?.1:.28),b.z+hz,b.ry);
    const fl=fly?Math.sin(t*22+b.ph)*.9:0;[-1,1].forEach((s,j)=>{const ox=Math.cos(b.ry)*.16*s,oz=-Math.sin(b.ry)*.16*s;setI48(F.wing,i*2+j,b.x+ox,b.y+.2,b.z+oz,b.ry+PI48/2,fly?1:.01,fly?1:.01,-PI48/2,fl*s)})});
  ['body','head','wing'].forEach(k=>F[k].instanceMatrix.needsUpdate=true)}
function feedBirds48(){if(!spend(2))return;LF48.feed={t:14};const me=LV.me;me.emoAnim='wave';me.emoUntil=W.t+2;bubble3D(me,'🌾 Cúc cu… ăn đi nào',2200);addNeed({j:6});onceDay('bird48',()=>{addCoins(5);toast('🕊️ Cho chim ăn hôm nay +5🪙')})}

/* ---------- 🐱 mèo hoang ---------- */
const CATS48=[{n:'Mướp',c:'#f4a261',r:[-53,-15,120.5,127.5]},{n:'Mun',c:'#2b2d42',r:[-55,-14,88,100.5]},{n:'Bông',c:'#f1ece4',r:[14,57,143.5,151]}];
function catObj48(c){const g=new THREE.Group();g.userData.dyn=1;const b=mesh(cap(.15,.38),c,0,.28,0,g);b.rotation.x=PI48/2;mesh(sph(.15,10,8),c,0,.42,.3,g);[-1,1].forEach(s=>{const e=mesh(new THREE.ConeGeometry(.055,.12,4),c,s*.08,.56,.3,g)});
  const tl=mesh(cyl(.025,.03,.42,6),c,0,.42,-.36,g);tl.rotation.x=-.7;g.userData.tail=tl;[-1,1].forEach(s=>mesh(sph(.025,6,4),'#1b1b1b',s*.06,.45,.43,g));[[-.08,.14],[.08,.14],[-.08,-.16],[.08,-.16]].forEach(([x,z])=>mesh(cyl(.035,.035,.2,5),c,x,.1,z,g));return g}
function buildCats48(){const g=W48.G.life;LF48.cats=CATS48.map((c,i)=>{const o=catObj48(c.c);const x=(c.r[0]+c.r[1])/2,z=(c.r[2]+c.r[3])/2;o.position.set(x,0,z);g.add(o);const C={...c,o,x,z,tx:x,tz:z,st:'w',t:2,ry:0,sp:0};
  const it={id:'cat48_'+i,x,z,fl:0,r:1.6,label:()=>`🐱 Vuốt ve bé ${c.n}`,icon:'🐱',act:()=>petCat48(C)};W.inter.push(it);C.it=it;return C})}
function stepCats48(dt){const me=LV.me,spd=LF48.spd;(LF48.cats||[]).forEach(C=>{C.t-=dt;const d=me&&(me.fl||0)===0?Math.hypot(me.x-C.x,me.z-C.z):99;
  if(d<3.2&&spd>3.4&&C.st!=='flee'){C.st='flee';C.t=2.5;const a=Math.atan2(C.x-me.x,C.z-me.z);C.tx=C.x+Math.sin(a)*7;C.tz=C.z+Math.cos(a)*7;tone(1300,.12,'sawtooth',.012)}
  if(C.t<0){if(C.st==='flee'||C.st==='pet'||Math.random()<.5){C.st=Math.random()<.35?'sit':'w';C.t=C.st==='sit'?4+Math.random()*6:3+Math.random()*4;if(C.st==='w'){C.tx=C.r[0]+Math.random()*(C.r[1]-C.r[0]);C.tz=C.r[2]+Math.random()*(C.r[3]-C.r[2])}}}
  let v=0;if(C.st==='w'||C.st==='flee'){const dx=C.tx-C.x,dz=C.tz-C.z,dd=Math.hypot(dx,dz);if(dd>.15){v=C.st==='flee'?5.5:.9;const s=Math.min(dd,v*dt);const p={x:C.x+dx/dd*s,z:C.z+dz/dd*s};collide(p,0,.25);C.x=clamp(p.x,C.r[0]-2,C.r[1]+2);C.z=clamp(p.z,C.r[2]-2,C.r[3]+2);C.ry=Math.atan2(dx,dz)}else if(C.st==='w')C.t=Math.min(C.t,.1)}
  if(C.st==='pet'&&me)C.ry=Math.atan2(me.x-C.x,me.z-C.z);C.o.position.set(C.x,v?Math.abs(Math.sin(W.t*14))*.03:0,C.z);C.o.rotation.y=C.ry;C.o.scale.y=C.st==='sit'?.85:1;C.o.userData.tail.rotation.z=Math.sin(W.t*(C.st==='pet'?6:2))*.5;C.it.x=C.x;C.it.z=C.z})}
function petCat48(C){if(LF48.spd>3.2){toast(`🐱 ${C.n} sợ chạy mất rồi — đi chậm lại nhé`);return}C.st='pet';C.t=4;const me=LV.me;me.emoAnim='wave';me.emoUntil=W.t+2;try{puff(C.x,.9,C.z,'💗',4,.3)}catch(e){}for(let i=0;i<5;i++)tone(140+Math.random()*20,.18,'sine',.02,i*.2);bubble3D(me,`🐱 ${C.n} kêu rừ rừ…`,2200);addNeed({j:6});onceDay('cat48',()=>{addCoins(5);toast('🐱 Vuốt ve mèo hôm nay +5🪙')})}

/* ---------- 🧒 các bé chơi đuổi bắt ---------- */
const KID48={r:[-55,-14,88.4,100],n:3};
function buildKids48(){const g=W48.G.life;LF48.kids=[0,1,2].map(i=>{const o=fig48(['#ff8fab','#4cc9f0','#ffd166'][i],'#f2c9a5',.62);o.userData.dyn=1;g.add(o);const x=-50+i*3,z=90+i;o.position.set(x,0,z);return {o,x,z,ry:0,it:i===0,cool:0}});
  W.inter.push({id:'kid48',x:-49,z:91.6,fl:0,r:3,show:()=>kidsOn48(),label:()=>LF48.tag?'🏃 Đang chơi đuổi bắt…':'🏃 Chơi đuổi bắt cùng các bé',icon:'🏃',act:tagStart48})}
function kidsOn48(){const h=typeof gxHour==='function'?gxHour():new Date().getHours();return h>=6&&h<19}
function kidOK48(p){const u=(p.x+34)/10.2,v=(p.z-94)/5.8;if(u*u+v*v<1){const d=Math.hypot(u,v)||1;p.x=-34+u/d*10.2;p.z=94+v/d*5.8}collide(p,0,.25);p.x=clamp(p.x,KID48.r[0],KID48.r[1]);p.z=clamp(p.z,KID48.r[2],KID48.r[3])}
function stepKids48(dt){const K=LF48.kids;if(!K)return;const on=kidsOn48()||LF48.tag;K.forEach(k=>k.o.visible=on);if(!on)return;const me=LV.me,T=LF48.tag;
  K.forEach((k,i)=>{k.cool-=dt;let tx,tz,v=2.6;if(T){const a=Math.atan2(k.x-me.x,k.z-me.z),d=Math.hypot(k.x-me.x,k.z-me.z);if(k.caught){tx=k.x;tz=k.z;v=0}else if(d<7){tx=k.x+Math.sin(a+Math.sin(W.t+i)*.6)*4;tz=k.z+Math.cos(a+Math.sin(W.t+i)*.6)*4;v=3.4}else{tx=k.x+Math.sin(W.t*.7+i*2)*2;tz=k.z+Math.cos(W.t*.6+i)*2;v=1.4}
      if(!k.caught&&d<1.05){k.caught=1;T.n++;tone(660+T.n*120,.14,'triangle',.05);bubble3D(me,['🙌 Bắt được rồi!','😆 Hihi!','🎉 Chạy đâu cho thoát!'][T.n%3],1400);if(T.n>=K.length)tagEnd48(true)}}
    else{const itK=K.find(q=>q.it);if(k.it){let best=null,bd=1e9;K.forEach(o=>{if(o===k)return;const d=Math.hypot(o.x-k.x,o.z-k.z);if(d<bd){bd=d;best=o}});tx=best.x;tz=best.z;v=2.9;if(bd<.8&&k.cool<0){k.it=false;best.it=true;best.cool=1.6;const me2=LV.me;if(me2&&Math.hypot(me2.x-k.x,me2.z-k.z)<16&&c48('snd'))tone(1046,.08,'triangle',.02)}}
      else{const a=Math.atan2(k.x-itK.x,k.z-itK.z),d=Math.hypot(k.x-itK.x,k.z-itK.z);if(d<5){tx=k.x+Math.sin(a+Math.sin(W.t*1.3+i))*3;tz=k.z+Math.cos(a+Math.sin(W.t*1.3+i))*3;v=2.5}else{tx=k.x+Math.sin(W.t*.5+i*2);tz=k.z+Math.cos(W.t*.4+i);v=1}}}
    const dx=tx-k.x,dz=tz-k.z,d=Math.hypot(dx,dz);if(d>.05&&v>0){const s=Math.min(d,v*dt),p={x:k.x+dx/d*s,z:k.z+dz/d*s};kidOK48(p);k.x=p.x;k.z=p.z;k.ry=Math.atan2(dx,dz)}
    k.o.position.set(k.x,v>0?Math.abs(Math.sin(W.t*12+i))*.08:0,k.z);k.o.rotation.y=k.ry;k.o.userData.b.material=k.o.userData.b.material;if(k.it&&!T)k.o.userData.h.scale.setScalar(1.08);else k.o.userData.h.scale.setScalar(1)});
  if(T){T.t-=dt;tagHud48();if(T.t<=0)tagEnd48(false)}}
function tagStart48(){if(LF48.tag)return;if(!kidsOn48()){toast('🌙 Các bé về nhà ngủ rồi — mai chơi tiếp nhé');return}LF48.tag={t:40,n:0};(LF48.kids||[]).forEach(k=>k.caught=0);sfx('open');toast('🏃 40 giây! Chạm vào cả 3 bé để thắng');tagHud48()}
function tagHud48(){const w=W.wrap,T=LF48.tag;if(!w)return;let el=w.querySelector('#tag48');if(!T){if(el)el.remove();return}if(!el){el=document.createElement('div');el.id='tag48';el.className='hw48';w.appendChild(el)}const h=`<span class="sp"><b>${Math.ceil(T.t)}</b> giây</span><span class="nx">🙌 Bắt: <b>${T.n}/3</b></span>`;if(el.innerHTML!==h)el.innerHTML=h}
function tagEnd48(win){const T=LF48.tag;LF48.tag=null;tagHud48();(LF48.kids||[]).forEach(k=>k.caught=0);if(win){sfx('fanfare');addNeed({j:14,e:-4});onceDay('tag48',()=>{addCoins(20);toast('🏃 Thắng trò đuổi bắt! +20🪙')});toast('🎉 Bắt được hết các bé rồi!')}else toast(`⏱️ Hết giờ — bắt được ${T?T.n:0}/3 bé`)}

/* ---------- 🦆 vịt & cá ở Hồ Tình Yêu ---------- */
const LAKE48={x:-34,z:94,rx:9,rz:4.6};
function duck48(s,c){const g=new THREE.Group();g.userData.dyn=1;const b=mesh(sph(.28*s,10,8),c,0,.12*s,0,g);b.scale.set(1,.7,1.35);mesh(sph(.16*s,10,8),c==='#ffffff'?'#2a9d8f':c,0,.38*s,.28*s,g);const bk=mesh(new THREE.ConeGeometry(.06*s,.16*s,6),'#ff9f1c',0,.36*s,.46*s,g);bk.rotation.x=PI48/2;return g}
function buildLake48(){const g=W48.G.life;LF48.ducks=[duck48(1,'#ffffff'),duck48(.6,'#ffd166'),duck48(.6,'#ffd166'),duck48(.6,'#ffd166')].map((o,i)=>{g.add(o);return {o,a:-i*.22}});
  const fm=new THREE.MeshToonMaterial({color:'#ff7b00',gradientMap:gradMap()}),f=new THREE.Mesh(sph(.14,8,6),fm);f.scale.set(.6,.8,1.6);f.visible=false;f.userData.dyn=1;g.add(f);
  const rg=new THREE.Mesh(new THREE.RingGeometry(.3,.4,24),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0,depthWrite:false}));rg.rotation.x=-PI48/2;rg.userData.dyn=1;g.add(rg);LF48.fish={f,rg,t:3,j:null};
  W.inter.push({id:'duck48',x:-34,z:87.4,fl:0,r:2.2,label:()=>'🦆 Cho vịt ăn (2 🪙)',icon:'🦆',act:()=>{if(!spend(2))return;LF48.duckFeed=10;bubble3D(LV.me,'🦆 Cạp cạp… lại đây nào!',2200);addNeed({j:6});onceDay('duck48',()=>{addCoins(5);toast('🦆 Cho vịt ăn hôm nay +5🪙')})}})}
function stepLake48(dt){const D=LF48.ducks;if(!D)return;const me=LV.me;LF48.duckFeed=Math.max(0,(LF48.duckFeed||0)-dt);const fd=LF48.duckFeed>0;D.base=(D.base||0)+dt*(fd?.0:.09);
  D.forEach((d,i)=>{let x,z,ry;if(fd){const tx=-34+(i?Math.cos(i*2.1+W.t)*.9:0),tz=90.2+(i?Math.sin(i*2.1+W.t)*.5:0);const p=d.o.position;p.x+=(tx-p.x)*Math.min(1,dt*1.2);p.z+=(tz-p.z)*Math.min(1,dt*1.2);x=p.x;z=p.z;ry=Math.atan2(tx-x,tz-z)}
    else{const a=D.base+d.a;x=LAKE48.x+Math.cos(a)*6.4;z=LAKE48.z+Math.sin(a)*2.3;ry=Math.atan2(-Math.sin(a)*6.4,Math.cos(a)*2.3)}d.o.position.set(x,.05+Math.sin(W.t*2+i)*.02,z);d.o.rotation.y=ry});
  const F=LF48.fish;F.t-=dt;if(!F.j&&F.t<0&&me&&Math.hypot(me.x-LAKE48.x,me.z-LAKE48.z)<35){const a=Math.random()*PI48*2,r=Math.random()*.7;F.j={x:LAKE48.x+Math.cos(a)*LAKE48.rx*.7*r,z:LAKE48.z+Math.sin(a)*LAKE48.rz*.6*r,t:0,ry:Math.random()*6};F.f.visible=true;F.t=4+Math.random()*6}
  if(F.j){const J=F.j;J.t+=dt;const k=J.t/.9;F.f.position.set(J.x+Math.sin(J.ry)*(k-.5)*1.2,.05+Math.sin(Math.min(1,k)*PI48)*1.1,J.z+Math.cos(J.ry)*(k-.5)*1.2);F.f.rotation.set(-Math.cos(k*PI48)*1.1,J.ry,0,'YXZ');if(k>=1){F.f.visible=false;F.rg.position.set(F.f.position.x,.06,F.f.position.z);F.rg.material.opacity=.8;F.rg.scale.setScalar(1);F.j=null;if(c48('snd')&&Math.hypot(me.x-LAKE48.x,me.z-LAKE48.z)<16)tone(240,.12,'sine',.03)}}
  if(F.rg.material.opacity>0){F.rg.material.opacity=Math.max(0,F.rg.material.opacity-dt*.8);F.rg.scale.multiplyScalar(1+dt*1.6)}}

/* ---------- 🦋 bướm & ong ban ngày ---------- */
const FLW48=[[5,146],[-5,146],[0,151],[-46,99.5],[-22,99.5],[-16,89],[-52,89],[-46,88.5],[-22,88.5]];
function buildFly48(){const N=quality()==='low'?8:16,g=W48.G.life,wm=new THREE.MeshBasicMaterial({color:'#ffffff',side:THREE.DoubleSide}),w=inst48(new THREE.PlaneGeometry(.18,.14),wm,N*2,g),bee=inst48(sph(.05,6,4),M('#ffd166'),6,g);w.castShadow=false;bee.castShadow=false;
  const C=['#ff8fab','#ffd166','#4cc9f0','#c77dff','#ffffff','#ff9f1c'];for(let i=0;i<N;i++){const c=new THREE.Color(C[i%C.length]);w.setColorAt(i*2,c);w.setColorAt(i*2+1,c)}w.instanceColor.needsUpdate=true;LF48.fly={w,bee,N,L:[...Array(N)].map((_,i)=>({a:FLW48[i%FLW48.length],ph:Math.random()*9,s:.6+Math.random()*.6}))}}
function stepFly48(dt){const F=LF48.fly;if(!F)return;const me=LV.me,day=!W.isNight;const t=W.t;
  F.L.forEach((b,i)=>{const near=day&&me&&Math.hypot(me.x-b.a[0],me.z-b.a[1])<40;if(!near){setI48(F.w,i*2,0,-50,0,0,.001);setI48(F.w,i*2+1,0,-50,0,0,.001);return}const tt=t*b.s+b.ph,x=b.a[0]+Math.sin(tt*.9)*1.6+Math.sin(tt*2.3)*.3,z=b.a[1]+Math.cos(tt*.7)*1.6,y=.9+Math.sin(tt*1.7)*.4,ry=Math.atan2(Math.cos(tt*.9),-Math.sin(tt*.7)),fl=Math.sin(t*18+b.ph)*1.1;
    [-1,1].forEach((s,j)=>setI48(F.w,i*2+j,x+Math.cos(ry)*.08*s,y,z-Math.sin(ry)*.08*s,ry+PI48/2,1,1,-PI48/2,fl*s))});
  for(let i=0;i<6;i++){const a=FLW48[i%3],tt=t*1.3+i*2,near=day&&me&&Math.hypot(me.x-a[0],me.z-a[1])<30;setI48(F.bee,i,a[0]+Math.sin(tt*2.1)*.7,near?.6+Math.sin(tt*5)*.1:-50,a[1]+Math.cos(tt*1.7)*.7)}F.w.instanceMatrix.needsUpdate=true;F.bee.instanceMatrix.needsUpdate=true}

/* ---------- 🏮 hàng rong gọi khách & khói nướng ban đêm ---------- */
function nightOn48(){const h=typeof gxHour==='function'?gxHour():new Date().getHours();return h>=17||h<2}
function buildVendors48(){const g=W48.G.life;LF48.vend=[];[-1,1].forEach(s=>{const z=124+s*5.4;for(let i=0;i<5;i++){const x=-50+i*8,it=NF[(s>0?5:0)+i];if(!it)continue;const f=fig48(PEDC48[(i*3+(s>0?1:0))%PEDC48.length],'#f2c9a5',.95);f.position.set(x,0,z+s*1.05);f.rotation.y=s>0?PI48:0;f.userData.dyn=1;g.add(f);
    const hat=mesh(new THREE.ConeGeometry(.32,.18,12),'#e9d8a6',0,1.62,0,f);LF48.vend.push({f,x,z,s,it});if(/xien|ngo|btn|muc|nuong|bbq/.test(it[0])||/nướng/i.test(it[2])){const sm=smoke48(g,x,1.3,z,10,.7,'#e9ecef',1.1,1.6);sm.night=1;LF48.vend[LF48.vend.length-1].sm=sm}}})}
const CALL48=['nóng hổi đây!','ngon lắm, mua đi cưng ơi!','giảm giá cho cặp đôi nè!','mới ra lò!','thơm lừng luôn!'];
function stepVendors48(dt){const V=LF48.vend;if(!V)return;const me=LV.me,on=nightOn48();V.forEach(v=>{v.f.visible=on;if(v.sm){v.sm.on=on;v.sm.pts.visible=on}if(on)v.f.rotation.z=Math.sin(W.t*2+v.x)*.04});
  const C=LF48.call;if(C.sp&&W.t>C.end){C.sp.parent&&C.sp.parent.remove(C.sp);C.sp=null}if(!on||!me||Math.hypot(me.x+34,me.z-124)>22)return;C.t-=dt;if(C.t>0)return;C.t=5+Math.random()*4;const v=V[Math.floor(Math.random()*V.length)];
  if(C.sp&&C.sp.parent)C.sp.parent.remove(C.sp);C.sp=textSprite(`${v.it[1]} ${v.it[2]} ${CALL48[Math.floor(Math.random()*CALL48.length)]}`,{h:.36,bg:'rgba(255,255,255,.92)',fg:'#3a2a1a'});C.sp.position.set(v.x,2.7,v.z+v.s*1.05);W48.G.life.add(C.sp);C.end=W.t+3;if(c48('snd')&&sndOn())tone(520+Math.random()*120,.1,'triangle',.012)}

/* ---------- 🎸 nghệ sĩ đường phố ---------- */
const SONG48=[['💕','Tình ca',[392,440,494,523,494,440,392,330,349,392,440,392]],['🌙','Ánh trăng',[330,392,440,392,330,294,262,294,330,392,330]],['🎂','Mừng ngày vui',[262,262,294,262,349,330,262,262,294,262,392,349]]];
function buildBusker48(){const g=W48.G.life,f=fig48('#2a9d8f','#f2c9a5',1);f.position.set(-4.4,0,139.6);f.rotation.y=PI48;f.userData.dyn=1;g.add(f);const gt=new THREE.Group();gt.position.set(0,.85,.22);gt.rotation.z=.5;f.add(gt);mesh(rbox(.36,.44,.1,.05,1),'#a0522d',0,0,0,gt);mesh(rbox(.06,.6,.05,.01,1),'#3d2b1f',0,.5,0,gt);
  const cs=mesh(rbox(.9,.12,.4,.04,1),'#3d2b1f',-4.4+.9,.06,139.2,g);mesh(rbox(.8,.03,.3,.01,1),'#b5172e',-4.4+.9,.13,139.2,g);LF48.busk={f,gt,t:6,play:0};col48(-4.4,139.6,.4);
  W.inter.push({id:'busk48',x:-4.4,z:138.2,fl:0,r:2.2,label:()=>'🎸 Nghe hát & thưởng nghệ sĩ (5 🪙)',icon:'🎸',act:()=>{openSheet('🎸 Nghệ sĩ đường phố',`<p class="mu sm" style="margin:0">Chọn bài để anh ấy hát tặng hai bạn (5 🪙)</p><div class="ixg">${SONG48.map(([e,n],i)=>`<button class="btn ghost" data-sg="${i}"><b style="font-size:26px">${e}</b>${n}</button>`).join('')}</div>`,b=>b.querySelectorAll('[data-sg]').forEach(x=>x.onclick=()=>{if(!spend(5))return;closeSheet();busk48(+x.dataset.sg,true)}))}})}
function busk48(i,tip){const B=LF48.busk,[e,n,mel]=SONG48[i];B.play=mel.length*.42+.6;mel.forEach((f,k)=>{tone(f,.36,'triangle',.035,k*.42);if(k%2===0)tone(f/2,.5,'sine',.02,k*.42)});if(tip){try{puff(-3.5,1.6,139.2,'🎵',5,.4)}catch(er){}bubble3D(LV.me,`${e} Hay quá!`,2200);addNeed({j:10});onceDay('busk48',()=>{addCoins(6);toast('🎸 Thưởng nghệ sĩ hôm nay +6🪙')})}}
function stepBusker48(dt){const B=LF48.busk;if(!B)return;const me=LV.me,h=typeof gxHour==='function'?gxHour():new Date().getHours(),on=h>=9&&h<22;B.f.visible=on;if(!on)return;B.t-=dt;B.play=Math.max(0,B.play-dt);
  if(B.play>0){B.gt.rotation.x=Math.sin(W.t*12)*.08;B.f.rotation.z=Math.sin(W.t*3)*.05}else{B.gt.rotation.x=0;B.f.rotation.z=0}
  if(B.t<0&&me&&Math.hypot(me.x+4.4,me.z-139.6)<11&&c48('snd')&&sndOn()){B.t=22;busk48(Math.floor(Math.random()*SONG48.length),false)}}

/* ---------- 🔊 âm thanh phố phường ---------- */
function stepSnd48(dt){if(!c48('snd')||!sndOn())return;const me=LV.me;if(!me||(me.fl||0)!==0||W48.inK)return;LF48.snd-=dt;if(LF48.snd>0)return;LF48.snd=3+Math.random()*5;const inC=me.z>57&&me.z<206&&Math.abs(me.x)<62,park=Math.hypot(me.x+34,me.z-94)<22;
  if(!inC)return;const night=W.isNight,r=Math.random();if(night){if(park||r<.4)for(let i=0;i<4;i++)tone(4200+Math.random()*300,.03,'sine',.006,i*.09);else if(r<.6)tone(380,.14,'square',.005)}
  else{if(park||r<.35){const b=2400+Math.random()*900;tone(b,.06,'sine',.008);tone(b*1.18,.07,'sine',.008,.08)}else if(r<.6&&Math.abs(me.x)<16){tone(410+Math.random()*30,.12,'square',.006);tone(410,.12,'square',.006,.18)}else if(r<.75)tone(90,.6,'sawtooth',.004)}}

/* ---------- 🎉 lễ hội cuối tuần ở phố đêm ---------- */
function festOn48(){if(!c48('fest'))return false;if(W48.festF)return true;const d=new Date().getDay(),h=typeof gxHour==='function'?gxHour():new Date().getHours();return (d===0||d===6)&&h>=17&&h<23}
function buildFest48(){const g=new THREE.Group();g.userData.dyn=1;g.visible=false;W48.G.life.add(g);const sg=textSprite('🎉 LỄ HỘI CUỐI TUẦN · PHỐ ĐÊM',{h:.8,bg:'rgba(193,18,31,.9)'});sg.position.set(-34,6.6,124);g.add(sg);
  const st=new THREE.Group();st.position.set(-34,0,124);g.add(st);LF48.fest.g=g;W.inter.push({id:'fest48',x:-34,z:124,fl:0,r:3,show:()=>festOn48(),label:()=>'🎉 Lễ hội cuối tuần',icon:'🎉',act:openFest48})}
function fwBurst48(x,y,z,col){const N=70,geo=new THREE.BufferGeometry(),P=new Float32Array(N*3),V=[];for(let i=0;i<N;i++){const u=Math.random()*2-1,a=Math.random()*PI48*2,s=Math.sqrt(1-u*u),sp=5+Math.random()*2;V.push([s*Math.cos(a)*sp,u*sp,s*Math.sin(a)*sp]);P[i*3]=x;P[i*3+1]=y;P[i*3+2]=z}
  geo.setAttribute('position',new THREE.BufferAttribute(P,3));const m=new THREE.PointsMaterial({color:col,size:.5,transparent:true,opacity:1,depthWrite:false,map:dotTex48(),blending:THREE.AdditiveBlending});const p=new THREE.Points(geo,m);p.frustumCulled=false;p.userData.dyn=1;W.scene.add(p);LF48.fest.fw.push({p,V,t:0});
  const me=LV.me;if(me&&Math.hypot(me.x-x,me.z-z)<60&&sndOn()){tone(70,.5,'sawtooth',.03);for(let i=0;i<6;i++)tone(1800+Math.random()*900,.05,'triangle',.008,.25+i*.06)}}
function stepFest48(dt){const F=LF48.fest;F.fw=F.fw.filter(f=>{f.t+=dt;const a=f.p.geometry.attributes.position.array;f.V.forEach((v,i)=>{v[1]-=dt*3;v[0]*=1-dt*1.2;v[1]*=1-dt*1.2;v[2]*=1-dt*1.2;a[i*3]+=v[0]*dt;a[i*3+1]+=v[1]*dt;a[i*3+2]+=v[2]*dt});f.p.geometry.attributes.position.needsUpdate=true;f.p.material.opacity=Math.max(0,1-f.t/1.8);if(f.t>1.8){W.scene.remove(f.p);f.p.geometry.dispose();f.p.material.dispose();return false}return true});
  const on=festOn48();if(F.g)F.g.visible=on;const me=LV.me;if(on&&CITY.lantern){const h=(W.t*.15)%1;CITY.lantern.forEach((m,i)=>m.color.setHSL((h+i/3)%1,.9,.6));F.lit=1}else if(F.lit&&CITY.lantern){F.lit=0;['#ff4d4d','#ffb703','#ff8fab'].forEach((c,i)=>CITY.lantern[i].color.set(c))}
  if(!on||!me||Math.hypot(me.x+34,me.z-124)>70)return;F.t-=dt;if(F.t<0){F.t=4+Math.random()*3;fwBurst48(-34+(Math.random()-.5)*30,18+Math.random()*8,124+(Math.random()-.5)*14,['#ff5f86','#ffd166','#4cc9f0','#06d6a0','#c77dff'][Math.floor(Math.random()*5)])}
  if(Math.hypot(me.x+34,me.z-124)<14)onceDay('fest48',()=>{addCoins(15);toast('🎉 Ghé lễ hội cuối tuần +15🪙')})}
function openFest48(){openSheet('🎉 Lễ hội cuối tuần',`<p class="mu sm" style="margin:0">Mỗi tối thứ Bảy & Chủ nhật (17:00–23:00) ở Phố đêm.</p><div class="ixg"><button class="btn" id="fs48a">🎆 Bắn pháo hoa (10 🪙)</button><button class="btn ghost" id="fs48b">🏮 Thả đèn lồng ước nguyện (5 🪙)</button></div>`,b=>{
  $('#fs48a').onclick=()=>{if(!spend(10))return;closeSheet();for(let i=0;i<4;i++)setTimeout(()=>fwBurst48(-34+(Math.random()-.5)*20,18+Math.random()*6,124+(Math.random()-.5)*10,['#ff5f86','#ffd166','#4cc9f0','#06d6a0'][i]),i*500);addNeed({j:10})};
  $('#fs48b').onclick=()=>{if(!spend(5))return;closeSheet();const me=LV.me,s=emojiSprite('🏮',.8);s.position.set(me.x,2,me.z);s.userData.dyn=1;W.scene.add(s);const t0=W.t;W.ticks.push(function f(dt){s.position.y+=dt*1.2;s.position.x+=Math.sin(W.t+t0)*dt*.3;if(W.t-t0>18){W.scene.remove(s);W.ticks.splice(W.ticks.indexOf(f),1)}});bubble3D(me,'🏮 Ước gì mình mãi bên nhau…',2600);addNeed({j:8})}})}

/* ---------- ⚡ cắt bỏ vật ngoài khung nhìn cho InstancedMesh (r149 dùng khối cầu của hình gốc) ---------- */
function cull48(){const v=new THREE.Vector3(),m=new THREE.Matrix4(),b=new THREE.Box3();let n=0;Object.values(W48.G).forEach(G=>G.traverse(o=>{if(!o.isInstancedMesh||o.frustumCulled||o.userData.nc48)return;const cs=o.userData.cs;if(cs){const g=o.geometry.clone();g.boundingSphere=new THREE.Sphere(new THREE.Vector3(cs[0],cs[1],cs[2]),cs[3]);o.geometry=g;o.frustumCulled=true;n++;return}if(o.userData.dyn)return;b.makeEmpty();for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);v.setFromMatrixPosition(m);if(v.y>-40)b.expandByPoint(v)}if(b.isEmpty())return;
  const g=o.geometry.clone();if(!g.boundingSphere)g.computeBoundingSphere();const sp=new THREE.Sphere();b.getBoundingSphere(sp);sp.radius+=g.boundingSphere.radius*2+1;g.boundingSphere=sp;o.geometry=g;o.frustumCulled=true;n++}));return n}
/* ---------- dựng & vòng lặp ---------- */
function buildLife48(){if(!W48.G.life)grp48('life');[buildPeds48,buildBikes48,buildBus48,buildBirds48,buildCats48,buildKids48,buildLake48,buildFly48,buildVendors48,buildBusker48,buildFest48].forEach(f=>{try{f()}catch(e){console.error('life48',f.name,e)}});
  W.inter.push({id:'bird48',x:2.6,z:139.2,fl:0,r:2.4,label:()=>'🕊️ Cho chim bồ câu ăn (2 🪙)',icon:'🕊️',act:feedBirds48});LF48.on=1;W48.q.push(()=>{try{LF48.culled=cull48()}catch(e){console.warn('cull48',e)}})}
(function(){const _sp=stepPlayer;stepPlayer=function(dt){const me=LV.me;if(me&&me.act==='bus48')return busRide48(dt);return _sp(dt)}})();
(function(){const _su=standUp;standUp=function(){const me=LV.me;if(me&&me.act==='bus48'){busOff48(false);return}return _su.apply(this,arguments)}})();
(function(){const _a=animChar;animChar=function(ch,anim,t,sp){if(anim==='bus48')return _a(ch,'sit',t,sp);return _a(ch,anim,t,sp)}})();
W.ticks.push(dt=>{if(!LF48.on)return;const me=LV.me;if(!me)return;const dd=Math.hypot(me.x-LF48.lx,me.z-LF48.lz),d=dd/Math.max(dt,.001);if(dd<2.5)LF48.spd+=(Math.min(d,20)-LF48.spd)*Math.min(1,dt*6);else LF48.spd=0;LF48.lx=me.x;LF48.lz=me.z;
  const g=W48.G.life,on=life48()&&!W48.inK&&me.fl!==8;if(g)g.visible=on;if(LF48.bus)LF48.bus.g.visible=on||me.act==='bus48';
  const dt2=Math.min(dt,.05);stepBus48(dt2);if(me.act==='bus48')return;if(!on)return;const inC=me.z>40&&Math.abs(me.x)<75&&me.z<215;
  if(inC){stepPeds48(dt2);stepBikes48(dt2);stepVendors48(dt2);stepFest48(dt2)}if(Math.hypot(me.x,me.z-146)<60){stepBirds48(dt2);stepBusker48(dt2)}if(Math.hypot(me.x+34,me.z-108)<45){stepCats48(dt2);stepKids48(dt2);stepLake48(dt2)}else if(inC)stepCats48(dt2);
  stepFly48(dt2);stepSnd48(dt2)});

/* ---------- ⚙️ cài đặt, menu, tìm kiếm, khu dịch chuyển ---------- */
const TG48=[['life','🚶 Phố đông vui: người đi bộ, xe buýt, xe máy, chim, mèo, các bé'],['snd','🔊 Âm thanh phố phường & nhạc đường phố'],['hours','🕘 Toà nhà, công viên, phố đêm mở/đóng theo giờ thật'],['fest','🎉 Lễ hội cuối tuần ở Phố đêm'],['uw','🤿 Hiệu ứng khi lặn dưới nước']];
function cfgHtml48(){let g=0;try{g=gemsMine48().size}catch(e){}return `<div class="card flat cfg48"><h3 style="font-size:17px">🏙️ Thành phố 4.8</h3><p class="mu sm" style="margin:0">💎 Ngọc đã nhặt: ${g}/50 · Cầu, đảo, núi tuyết & cao tốc mở theo cấp đôi hoặc góp xây.</p>
  ${TG48.map(([k,n])=>`<label class="row sm" style="flex-wrap:nowrap"><input type="checkbox" data-c48="${k}" ${c48(k)?'checked':''} style="width:auto"> ${n}</label>`).join('')}
  <div class="ixg"><button class="btn ghost" id="c48g">💎 Sổ tay ngọc</button><button class="btn ghost" id="c48b">🏗️ Công trường</button></div></div>`}
function bindCfg48(r){if(!r)return;r.querySelectorAll('[data-c48]').forEach(x=>x.onchange=()=>{ls.set('c48_'+x.dataset.c48,x.checked);if(x.dataset.c48==='fest'&&!x.checked&&LF48.fest.lit&&CITY.lantern){LF48.fest.lit=0;['#ff4d4d','#ffb703','#ff8fab'].forEach((c,i)=>CITY.lantern[i].color.set(c))}toast(x.checked?'✅ Đã bật':'Đã tắt')});
  const g=r.querySelector('#c48g');if(g)g.onclick=()=>{closeSheet();setTimeout(openGems48,60)};const b=r.querySelector('#c48b');if(b)b.onclick=()=>{closeSheet();setTimeout(openSite48,60)}}
function openSite48(){const L=Object.entries(GATE48);openSheet('🏗️ Công trường Đôi Ta',`<p class="mu sm" style="margin:0">Mở khu mới khi đạt cấp đôi, hoặc cùng nhau góp xu xây sớm.</p>${L.map(([k,G])=>{const o=open48(k),f=(((S.state||{}).fund48)||{})[k]||0;return `<div class="card flat" style="padding:10px 12px;display:flex;flex-direction:column;gap:6px"><b>${esc(G.n||k)}</b>${o?'<span class="mu sm">✅ Đã mở</span>':`<div class="bar48"><i style="width:${Math.min(100,f/G.p*100)}%"></i></div><span class="mu sm">Cấp đôi ${G.lv} hoặc góp ${G.p.toLocaleString('vi-VN')} 🪙 (đã góp ${f.toLocaleString('vi-VN')})</span><button class="btn ghost" data-b48="${k}">🧱 Góp xây</button>`}</div>`}).join('')}`,
  b=>b.querySelectorAll('[data-b48]').forEach(x=>x.onclick=()=>{closeSheet();setTimeout(()=>openBuild48(x.dataset.b48),60)}))}
(function(){if(typeof prefsHtml!=='function')return;const _h=prefsHtml,_b=bindPrefs;prefsHtml=function(){return cfgHtml48()+_h()};bindPrefs=function(){const r=_b.apply(this,arguments);bindCfg48(document.getElementById('sheetBody'));return r}})();
(function(){const _h=hud;hud=function(k,e){const r=_h(k,e);if(k==='more'){const g=document.querySelector('.sheet .ixg');if(g&&!g._c48){g._c48=1;[['💎','Sổ tay ngọc',openGems48],['🏗️','Công trường',openSite48],['🎡','Đôi Ta Land',()=>gotoZone('fun48')]].forEach(([em,n,f])=>{const b=document.createElement('button');b.className='btn ghost';b.innerHTML=`<b style="font-size:26px">${em}</b>${n}`;b.onclick=()=>{closeSheet();setTimeout(f,60)};g.appendChild(b)})}}return r}})();
(function(){if(typeof searchIndex!=='function')return;const _s=searchIndex;searchIndex=function(){const L=_s(),go=k=>need3D(()=>gotoZone(k));[['💎','Sổ tay ngọc (50 viên)','ngoc kim cuong suu tam nhat bi mat',need3D(()=>openGems48())],['🏗️','Công trường mở khu mới','xay cau dao nui tuyet cao toc gop xu',()=>openSite48()],
    ['🎡','Đôi Ta Land','cong vien tau luon sieu toc nha ma thuyen dung ngua go',go('fun48')],['🏟️','Sân vận động','bong da xem tran du doan',go('stad48')],['🗿','Quảng trường & tượng đài','tuong dai bo cau nghe si duong pho',go('plaza48')],['🎭','Nhà hát','bieu dien hoa nhac mua ba le kich',go('plaza48')],
    ['🏔️','Núi tuyết & cáp treo','truot tuyet cap treo',go('snow')],['🏞️','Thác nước','thac suoi cau treo',go('falls')],['🏕️','Khu cắm trại','lua trai leu nuong bbq ke chuyen ma',go('camp')],['🛕','Đền cổ','cau do tuong xoay kho bau',go('temple')],['🌋','Đảo núi lửa','dao lan bien san ho kho bau thuyen',go('island')],
    ['🚌','Xe buýt 48','xe buyt tram vong do thi',need3D(()=>{const b=BSTOP48[1],me=LV.me;cityGo(b.x+1.2,b.z,'🚌 Trạm xe buýt')})],['☕','Sky Café tầng thượng','ca phe san thuong 44m ngam pho',need3D(()=>cityGo(25,64,'☕ Sky Café'))],['⏱️','Học cùng nhau 25 phút','thu vien pomodoro tap trung',need3D(()=>cityGo(-50,73.4,'📚 Thư viện'))]].forEach(([e,n,k,f])=>L.push({e,n,k:norm44(n+' '+k),f}));return L}})();
ZONES.push({k:'plaza48',n:'Quảng trường',e:'🗿',x:0,z:137.5,r:12},{k:'fun48',n:'Đôi Ta Land',e:'🎡',x:-4,z:175,r:22},{k:'stad48',n:'Sân vận động',e:'🏟️',x:8,z:176,r:22});
