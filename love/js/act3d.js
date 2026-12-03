/* ================= NHÀ 3D 3.1 – ĐỢT D (2/2): Hành động 3D — ném bóng nước, bóng chuyền bãi biển, thi câu cá 2 người ================= */
function mgBtn(label,fn){let b=W.wrap&&W.wrap.querySelector('#mgBtn');if(!label){if(b)b.remove();return}if(!b&&W.wrap){b=document.createElement('button');b.id='mgBtn';b.className='mg-btn';W.wrap.appendChild(b)}if(b){b.innerHTML=label;b.onclick=e=>{e.stopPropagation();fn()}}}
(function(){const _e=mgEnd;mgEnd=function(msg){(MG.objs||[]).forEach(o=>{if(o.parent)o.parent.remove(o)});MG.objs=null;mgBtn('');_e(msg)}})();
function mgAdd(o,parent){(MG.objs=MG.objs||[]).push(o);(parent||W.scene).add(o);return o}

/* ---------- NÉM BÓNG NƯỚC ---------- */
const WB_C={x:-1,z:24};
function wbDummy(){const g=new THREE.Group();const cols=['#ff8fab','#7bdff2','#b2f7ef','#f7d6e0','#ffd166','#cdb4db'];mesh(cyl(.32,.38,1,12),cols[Math.floor(Math.random()*cols.length)],0,.5,0,g);mesh(sph(.3),'#ffe0c2',0,1.28,0,g);
  mesh(sph(.05),'#2b1a30',-.1,1.33,.27,g);mesh(sph(.05),'#2b1a30',.1,1.33,.27,g);const a=Math.random()*Math.PI*2,r=4+Math.random()*5;g.position.set(WB_C.x+Math.cos(a)*r,0,WB_C.z+Math.sin(a)*r);g.userData={ph:Math.random()*6,sp:.6+Math.random()*.8,bx:g.position.x};return mgAdd(g)}
function waterFight(){const me=LV.me;me.fl=0;me.x=WB_C.x;me.z=WB_C.z;me.act='';me.ry=Math.PI;livePublish3D(true);MG.objs=[];MG.k='wb';MG.t0=Date.now();MG.n=0;MG.balls=[];MG.tg=[0,1,2,3,4,5].map(wbDummy);
  mgBtn('💦<small>Ném</small>',wbThrow);toast('💦 40 giây! Quay về phía bù nhìn rồi bấm Ném — ném trúng người ấy được +2');sfx('pop')}
function wbThrow(){if(MG.k!=='wb'||MG.balls.length>4)return;const me=LV.me,fx=Math.sin(me.ry),fz=Math.cos(me.ry);const cands=[...MG.tg.map(t=>({x:t.position.x,z:t.position.z,y:1,t})),...(ptHere()&&LV.pt?[{x:LV.pt.x,z:LV.pt.z,y:1.1,pt:1}]:[])];
  let best=null,bd=1e9;for(const c of cands){const dx=c.x-me.x,dz=c.z-me.z,d=Math.hypot(dx,dz);if(d<.5||d>14)continue;const cos=(dx*fx+dz*fz)/d;if(cos<.8)continue;const sc=d*(2-cos);if(sc<bd){bd=sc;best=c}}
  const tx=best?best.x:me.x+fx*7,tz=best?best.z:me.z+fz*7,ty=best?best.y:0,d=Math.hypot(tx-me.x,tz-me.z),T=Math.max(.35,d/9),g=12,y0=1.5;
  const b=mgAdd(mesh(sph(.16),new THREE.MeshPhongMaterial({color:'#4fc3f7',transparent:true,opacity:.85,shininess:80}),me.x+fx*.4,y0,me.z+fz*.4));b.userData={v:new THREE.Vector3((tx-me.x)/T,(ty-y0)/T+.5*g*T,(tz-me.z)/T),aim:best};MG.balls.push(b);me.act='wave';setTimeout(()=>{if(me.act==='wave')me.act=''},350);tone(500,.08,'sine',.05)}
function wbSplash(x,y,z){for(let i=0;i<8;i++){const d=mgAdd(mesh(sph(.06),'#81d4fa',x,y,z));d.userData={v:new THREE.Vector3((Math.random()-.5)*4,Math.random()*3+1,(Math.random()-.5)*4),life:.6}};noise&&noise(.18,1500,'bandpass',.05)}
function stepWB(dt){if(MG.k!=='wb')return;const el=(Date.now()-MG.t0)/1000;if(el>40){const n=MG.n,c=Math.min(30,n*2);if(c)addCoins(c);const rec=mgBest('wb',n);questProg('game');return mgEnd(`💦 Hết giờ! Trúng ${n} lần${c?` · +${c}🪙`:''}${rec?' · Kỷ lục mới!':''}`)}
  mgHud(`💦 Trúng <b>${MG.n}</b> · ${Math.ceil(40-el)}s`);MG.tg.forEach(t=>{const u=t.userData;if(u.pop){u.pop-=dt;t.scale.setScalar(Math.max(.01,u.pop*2));if(u.pop<=0){const i=MG.tg.indexOf(t);t.parent.remove(t);MG.tg[i]=wbDummy()}return}t.position.x=u.bx+Math.sin(W.t*u.sp+u.ph)*1.2;t.rotation.y=Math.atan2(LV.me.x-t.position.x,LV.me.z-t.position.z)});
  MG.objs.forEach(o=>{const u=o.userData;if(u.life!=null){u.life-=dt;u.v.y-=12*dt;o.position.addScaledVector(u.v,dt);if(u.life<=0)o.visible=false}});
  MG.balls=MG.balls.filter(b=>{const u=b.userData;u.v.y-=12*dt;b.position.addScaledVector(u.v,dt);for(const t of MG.tg){if(t.userData.pop)continue;if(Math.hypot(b.position.x-t.position.x,b.position.z-t.position.z)<.55&&b.position.y<1.7&&b.position.y>0){MG.n++;t.userData.pop=.5;wbSplash(b.position.x,b.position.y,b.position.z);sfx('coin');b.parent.remove(b);return false}}
    if(ptHere()&&LV.pt&&Math.hypot(b.position.x-LV.pt.x,b.position.z-LV.pt.z)<.55&&b.position.y<1.9){MG.n+=2;wbSplash(b.position.x,b.position.y,b.position.z);toast(`💦 Trúng ${charLabel(partner())} rồi! +2`);b.parent.remove(b);return false}
    if(b.position.y<0){wbSplash(b.position.x,.05,b.position.z);b.parent.remove(b);return false}return true})}
addGame({grp:'Hành động 3D',e:'💦',n:'Ném bóng nước',sub:()=>{const b=(S.state.best31||{}).wb||{};return `Kỷ lục: ${b[S.me]??'—'} / ${b[partner()]??'—'}`},open:need3D(waterFight)});

/* ---------- BÓNG CHUYỀN BÃI BIỂN (với Gấu Bông) ---------- */
const VB={x:1,z:28,hw:4,hd:5};
function volleyball(){const me=LV.me;me.fl=0;me.x=VB.x;me.z=VB.z+3;me.act='';me.ry=Math.PI;livePublish3D(true);MG.objs=[];MG.k='vb';MG.t0=Date.now();MG.rally=0;MG.pts=0;MG.miss=0;
  const sand=mgAdd(new THREE.Mesh(new THREE.PlaneGeometry(VB.hw*2+2,VB.hd*2+2),M('#f1d9a7')));sand.rotation.x=-Math.PI/2;sand.position.set(VB.x,.02,VB.z);
  [-1,1].forEach(s=>mgAdd(mesh(cyl(.06,.06,2.5,8),'#8d6e63',VB.x+s*VB.hw,1.25,VB.z)));const net=mgAdd(new THREE.Mesh(new THREE.PlaneGeometry(VB.hw*2,.9),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.8,side:THREE.DoubleSide})));net.position.set(VB.x,1.9,VB.z);mgAdd(mesh(new THREE.BoxGeometry(VB.hw*2,.08,.05),'#ffffff',VB.x,2.35,VB.z));mgAdd(mesh(new THREE.BoxGeometry(VB.hw*2,.04,.04),'#1e88e5',VB.x,1.45,VB.z));
  const ln=mgAdd(new THREE.Mesh(new THREE.TorusGeometry(.5,.05,6,24),new THREE.MeshBasicMaterial({color:'#ff5f86'})));ln.rotation.x=-Math.PI/2;ln.position.y=.05;MG.mark=ln;
  MG.ball=mgAdd(mesh(sph(.22,16,12),'#fff3b0'));const bot=MG.bot=makeNpc({c:'#c69c6d',p:'#8d6e63',sh:'#5c3d26',st:'shirt',hs:'short',hc:'#8d6e63',sk:'#e8c39e'},'🧸 Gấu Bông');(MG.objs).push(bot);bot.position.set(VB.x,0,VB.z-3);
  vbServe('bot');mgBtn('');toast('🏐 Di chuyển tới vòng hồng để đỡ bóng! Mất 3 bóng là hết trận')}
function vbLaunch(from,to,T){const b=MG.ball;b.position.set(from.x,from.y,from.z);const g=9,hy=.9;MG.bv=new THREE.Vector3((to.x-from.x)/T,(hy-from.y+.5*g*T*T)/T,(to.z-from.z)/T);MG.to=to;MG.side=to.z>VB.z?'me':'bot';MG.mark.visible=MG.side==='me';MG.mark.position.set(to.x,.05,to.z);MG.hitOk=true}
function vbServe(who){const b=MG.bot.position;if(who==='bot')vbLaunch({x:b.x,y:1.6,z:b.z},{x:VB.x+(Math.random()-.5)*VB.hw*1.4,z:VB.z+1.5+Math.random()*(VB.hd-2)},1.8);else{const me=LV.me;vbLaunch({x:me.x,y:1.6,z:me.z},{x:VB.x+(Math.random()-.5)*VB.hw*1.4,z:VB.z-1.5-Math.random()*(VB.hd-2)},1.8)}}
function stepVB(dt){if(MG.k!=='vb')return;const el=(Date.now()-MG.t0)/1000,me=LV.me,b=MG.ball,bot=MG.bot;if(el>120||MG.miss>=3){const sc=MG.rally+MG.pts*3,c=Math.min(30,sc);if(c)addCoins(c);const rec=mgBest('vb',sc);questProg('game');return mgEnd(`🏐 Hết trận! ${MG.rally} lần đỡ · ${MG.pts} điểm ăn${c?` · +${c}🪙`:''}${rec?' · Kỷ lục mới!':''}`)}
  mgHud(`🏐 Đỡ <b>${MG.rally}</b> · Điểm <b>${MG.pts}</b> · ${'❤️'.repeat(3-MG.miss)}${'🤍'.repeat(MG.miss)}`);if(MG.wait){MG.wait-=dt;if(MG.wait<=0){MG.wait=0;vbServe('bot')}return}
  MG.bv.y-=9*dt;b.position.addScaledVector(MG.bv,dt);b.rotation.x+=dt*5;MG.mark.scale.setScalar(.8+.2*Math.sin(W.t*8));
  if(MG.side==='bot'){const u=bot.userData;if(!u.tried){u.tried=1;u.reach=Math.random()>Math.min(.45,.08+MG.rally*.03)}const tx=u.reach?MG.to.x:MG.to.x+(MG.to.x>bot.position.x?-1.6:1.6),tz=MG.to.z;const dx=tx-bot.position.x,dz=tz-bot.position.z,d=Math.hypot(dx,dz),sp=3.4*dt;
    if(d>.05){bot.position.x+=dx/d*Math.min(sp,d);bot.position.z+=dz/d*Math.min(sp,d);bot.rotation.y=Math.atan2(dx,dz);animChar(bot,'walk',W.t)}else animChar(bot,'idle',W.t)}
  if(MG.bv.y<0&&b.position.y<1.3&&MG.hitOk){const hitter=MG.side==='me'?me:bot.position;if(Math.hypot(b.position.x-hitter.x,b.position.z-hitter.z)<1.15){MG.hitOk=false;bot.userData.tried=0;sfx('pop');
      if(MG.side==='me'){MG.rally++;me.act='wave';setTimeout(()=>{if(me.act==='wave')me.act=''},300);vbLaunch({x:b.position.x,y:b.position.y,z:b.position.z},{x:VB.x+(Math.random()-.5)*VB.hw*1.6,z:VB.z-1.2-Math.random()*(VB.hd-1.8)},Math.max(1.25,1.8-MG.rally*.02))}
      else vbLaunch({x:b.position.x,y:b.position.y,z:b.position.z},{x:VB.x+(Math.random()-.5)*VB.hw*1.6,z:VB.z+1.2+Math.random()*(VB.hd-1.8)},Math.max(1.3,1.85-MG.rally*.02))}}
  if(b.position.y<.2){if(MG.side==='me'){MG.miss++;sfx('err');toast(MG.miss<3?'Rơi bóng rồi! 😵':'')}else{MG.pts++;sfx('coin');toast('🎉 Gấu Bông không đỡ được — bạn ghi điểm!')}bot.userData.tried=0;MG.wait=1.2;MG.mark.visible=false;b.position.y=.2}}
addGame({grp:'Hành động 3D',e:'🏐',n:'Bóng chuyền bãi biển',sub:()=>{const b=(S.state.best31||{}).vb||{};return `Kỷ lục: ${b[S.me]??'—'} / ${b[partner()]??'—'}`},open:need3D(volleyball)});

/* ---------- THI CÂU CÁ 2 NGƯỜI (60 giây, so điểm trong ngày) ---------- */
function fishContest(){const d=todayKey(),st=S.state.fc&&S.state.fc.d===d?S.state.fc:{d},mine=st[S.me],their=st[partner()];
  openSheet('🎣 Thi câu cá 2 người',`<p class="mu sm" style="margin:0">60 giây câu nhanh: thả câu, khi phao giật <b>❗</b> thì bấm Giật ngay! Cá càng quý điểm càng cao. Mỗi người tính lần cao nhất trong ngày.</p>
  <div class="row"><div class="card flat" style="flex:1;text-align:center">🫵 Bạn<br><b style="font-size:22px">${mine??'—'}</b></div><div class="card flat" style="flex:1;text-align:center">💞 ${nmP()}<br><b style="font-size:22px">${their??'—'}</b></div></div>
  ${mine!=null&&their!=null?`<b style="text-align:center">${mine>their?'🏆 Hôm nay bạn là vua câu cá!':mine<their?`🏆 ${nmP()} đang dẫn — gỡ lại đi!`:'🤝 Hoà nhau!'}</b>`:''}<button class="btn" id="fcGo">▶️ Bắt đầu 60 giây</button>`,()=>{$('#fcGo').onclick=()=>{
  const t0=Date.now();let pts=0,st2='idle',bite=0,tm=0,log=[];
  $('#sheetBody').innerHTML=`<div class="wwt"><b id="fcT">60s</b><span id="fcP">0 điểm</span></div><div class="fishbox"><div class="bob" id="fcBob">🎣</div><div class="fd" id="fcMsg">Bấm Thả câu</div></div><div class="row"><button class="btn" id="fcCast">Thả câu</button><button class="btn" id="fcPull" disabled>❗ Giật!</button></div><div id="fcLog" class="mu sm"></div>`;
  const msg=$('#fcMsg'),bob=$('#fcBob'),upd=()=>{$('#fcP').textContent=pts+' điểm';$('#fcLog').textContent=log.slice(-8).join(' ')};
  $('#fcCast').onclick=()=>{if(st2!=='idle')return;st2='wait';$('#fcCast').disabled=true;$('#fcPull').disabled=false;msg.textContent='Chờ cá cắn…';bob.className='bob float';sfx('splash');bite=Date.now()+800+Math.random()*2200;clearTimeout(tm);
    tm=setTimeout(()=>{if(st2!=='wait')return;st2='bite';msg.textContent='❗ CÁ CẮN!';bob.className='bob bite';tone(880,.08,'square',.05);tm=setTimeout(()=>{if(st2==='bite'){st2='idle';msg.textContent='Cá chạy mất rồi 😢';bob.className='bob';$('#fcCast').disabled=false;$('#fcPull').disabled=true}},850)},bite-Date.now())};
  $('#fcPull').onclick=()=>{clearTimeout(tm);$('#fcCast').disabled=false;$('#fcPull').disabled=true;bob.className='bob';if(st2==='bite'){const tot=FISH.reduce((a,b)=>a+b[1],0);let r=Math.random()*tot,f=FISH[0][0];for(const [kk,w] of FISH){if((r-=w)<0){f=kk;break}}
      const p=GOODS[f].sell;pts+=p;log.push(GOODS[f].e);msg.textContent=`${GOODS[f].e} ${GOODS[f].n} +${p}`;sfx(f==='boot'?'err':'coin')}else{msg.textContent='Giật sớm quá, cá sợ bỏ đi 🙈';sfx('err')}st2='idle';upd()};
  const iv=setInterval(()=>{if(!$('#fcT')){clearInterval(iv);clearTimeout(tm);return}const left=Math.max(0,60-Math.floor((Date.now()-t0)/1000));$('#fcT').textContent=left+'s';if(!left){clearInterval(iv);clearTimeout(tm);
    const cur=S.state.fc&&S.state.fc.d===d?S.state.fc:{d},best=Math.max(pts,cur[S.me]||0);setState({fc:{d,[S.me]:best,[partner()]:cur[partner()]??null}},{silent:true});const c=Math.min(30,Math.floor(pts/15));if(c)dailyCoins('fc',c,`🎣 ${pts} điểm! +${c}🪙`);questProg('fish');
    if(pts>(cur[S.me]||0))sendNote(`🎣 Mình vừa câu được ${pts} điểm trong 1 phút, bạn vượt qua được không?`);setTimeout(fishContest,900)}},250)}})}
addGame({grp:'Hành động 3D',e:'🎣',n:'Thi câu cá 2 người',sub:()=>{const f=S.state.fc||{};return f.d===todayKey()?`Hôm nay: ${f[S.me]??'—'} / ${f[partner()]??'—'}`:'60 giây · so điểm'},open:fishContest});
W.ticks=W.ticks||[];W.ticks.push(dt=>{if(!LV.me||!S.state)return;stepWB(dt);stepVB(dt)});
