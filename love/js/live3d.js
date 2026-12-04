/* ================= NHÂN VẬT TRỰC TIẾP 3D: đồng bộ hai máy, tương tác, thú cưng theo chủ ================= */
/* Gửi vị trí + vận tốc ~1,5 giây/lần khi di chuyển (Firestore) hoặc ~10 lần/giây (Claude room);
   máy kia tự nội suy theo vận tốc nên vẫn mượt mà ít lượt ghi. */
const LV={me:null,pt:null,ptPrev:null,started:false,roomApi:null,ptOnline:false,pubT:0,saveT:0,cool:0,log:[]};
const EMOTES3=[['wave','👋','Vẫy tay'],['dance','💃','Nhảy'],[null,'💗','Thả tim'],[null,'😘','Hôn gió'],[null,'😂','Cười'],[null,'😢','Buồn'],[null,'😴','Buồn ngủ'],[null,'🎉','Ăn mừng']];
const IX3=[{k:'hug',e:'🤗',n:'Ôm',a:'hug'},{k:'kiss',e:'😘',n:'Hôn',a:'kiss'},{k:'five',e:'🙌',n:'Đập tay',a:'wave'},{k:'dance',e:'💃',n:'Nhảy cùng',a:'dance'},{k:'rose',e:'🌹',n:'Tặng hoa',a:'wave'},{k:'carry',e:'🫶',n:'Bế lên',a:'hug'}];
function mk3(w,d){d=d||{};return {w,x:d.x??(w==='A'?-2.6:-1.9),z:d.z??9,y:0,fl:d.fl||0,ry:d.ry??Math.PI,act:d.act||'',anim:'idle',vx:0,vz:0,seen:{}}}
function liveInit(){
  if(LV.started||!S.me||!S.state)return;LV.started=true;LV.me=mk3(S.me);LV.pt=mk3(partner());
  let got=false;
  S.B.doc('live/'+S.me).listen(s=>{if(got)return;got=true;if(s.exists&&s.data.v3){const d=s.data;Object.assign(LV.me,{x:d.x,z:d.z,fl:d.fl||0,ry:d.ry||0});LV.me.seen={say:d.sayId,emo:d.emoId,ix:d.ix&&d.ix.id}}livePublish3D(true)});
  S.B.doc('live/'+partner()).listen(s=>{if(!s.exists)return;LV.fsLast=s.data;if(!LV.roomApi||!LV.ptOnline)applyRemote3D(s.data,!s.fromCache)});
  p2pInit();
  setInterval(()=>{if(!document.hidden)livePublish3D(true,true);liveStatus3D();togetherTick()},30000);
  document.addEventListener('visibilitychange',()=>{livePublish3D(true)});
  if(S.mode==='artifact'&&window.claude)window.claude.use('room').then(r=>{if(!r)return;LV.roomApi=r;
    r.on('vault',m=>{if(!m.isMe)vaultApply(m.data)},()=>{});
    r.onPeers(ch=>{const p=ch.peers.find(x=>!x.isMe&&x.kind==='viewer'&&x.presence&&x.presence.av&&x.presence.av.w===partner());const was=LV.ptOnline;LV.ptOnline=!!p;if(p)applyRemote3D(p.presence.av,true);else if(was)liveStatus3D()},()=>{LV.roomApi=null});livePublish3D(true)}).catch(()=>{});
}
function liveData(){const m=LV.me;return {v3:1,w:S.me,x:+m.x.toFixed(2),z:+m.z.toFixed(2),fl:m.fl,ry:+m.ry.toFixed(2),vx:+(m.vx||0).toFixed(2),vz:+(m.vz||0).toFixed(2),act:m.act||'',on:document.hidden?0:1,hb:Date.now(),say:m.say||'',sayId:m.sayId||'',emo:m.emo||'',emoId:m.emoId||'',ix:m.ix||null,emoA:m.emoA||'',typ:m.typ||0,sy:m.seatY!=null&&m.act?+m.seatY.toFixed(2):null,so:m.sitOn||'',sp:m.spot||0,sw:m.swing?1:0}}
function livePublish3D(force,quiet){
  if(!LV.me||!S.B)return;const now=Date.now(),mv=!!LV.me.moving,edge=mv!==!!LV.mvPrev;LV.mvPrev=mv;
  if(LV.roomApi&&(force||edge||now-LV.pubT>(mv?66:500))){LV.pubT=now;LV.roomApi.presence({av:liveData()}).catch(()=>{})}
  /* bắt đầu/dừng đi và mọi tương tác: gửi ngay qua P2P */
  if((force||edge)&&!quiet)p2pPos(true);
  /* Firebase: luôn ghi khi đang đi (4 lần/giây; 1 lần/giây làm dự phòng khi đã có P2P) và ghi ngay vị trí lúc dừng */
  const gap=LV.roomApi?4000:P2P.state==='open'?1000:250;
  if(force||edge||(mv&&now-LV.saveT>gap)){LV.saveT=now;clearTimeout(LV.saveTm);LV.saveTm=setTimeout(()=>S.B.doc('live/'+S.me).set(liveData()).catch(()=>{}),quiet?0:16)}
}
function applyRemote3D(d,fresh){
  if(!d||d.w!==partner())return;
  /* nhận từ cả P2P lẫn Firebase: chỉ dùng bản mới nhất (theo giờ gửi), bỏ bản cũ đến muộn */
  if(d.hb&&LV.ptHb&&d.hb<LV.ptHb)return;if(d.hb)LV.ptHb=d.hb;
  const c=LV.pt,first=!LV.ptPrev;
  if(!d.v3){d={...d,x:-1.5,z:9,fl:0,ry:0}}
  c.rx=d.x;c.rz=d.z;c.vx=d.vx||0;c.vz=d.vz||0;c.recvT=performance.now();c.fl=d.fl||0;c.act=d.act||'';c.sy=d.sy;c.sitOn=d.so||null;c.spot=d.sp||0;c.swing=!!d.sw;c.on=d.on;c.hb=d.hb;c.ryT=d.ry;
  if(first||Math.hypot(c.x-d.x,c.z-d.z)>12||(c.act&&c.sy!=null)){c.x=d.x;c.z=d.z;c.y=groundY(d.x,d.z,c.fl)}
  if(!first){
    if(d.sayId&&d.sayId!==c.seen.say){bubble3D(c,d.say,5000);liveLog(partner(),d.say);sfx('msg')}
    if(d.emoId&&d.emoId!==c.seen.emo){bubble3D(c,d.emo,3500);if(d.emoA){c.emoAnim=d.emoA;c.emoUntil=W.t+3}}
    if(d.ix&&d.ix.id!==c.seen.ix&&d.ix.to===S.me)gotIx3D(d.ix);
    if(!ptOn(LV.ptPrev)&&ptOn(d)){setTimeout(p2pTick,300);if(S.tab!=='house')toast(`${S.state.emoji[partner()]} ${charLabel(partner())} vừa vào nhà 🏡`);notify('Nhà Của Đôi Ta',`${nm(partner())} vừa vào nhà — vào chơi cùng nhé!`)}
  }
  c.seen={say:d.sayId,emo:d.emoId,ix:d.ix&&d.ix.id};LV.ptPrev=d;liveStatus3D();
}
function ptOn(d){if(!d)return false;if(LV.roomApi)return LV.ptOnline&&d.on!==0;return d.on!==0&&Math.abs(Date.now()-(d.hb||0))<75000}
/* tương thích các mô-đun cũ */
function showBub(c,t,ms){if(c&&c.w)bubble3D(c,t,ms)}
function drawChars(){if(W.meObj)rebuildChar(W.meObj,S.me);if(W.ptObj)rebuildChar(W.ptObj,partner());LV.ofKeyMe=charKey(S.me);LV.ofKeyPt=charKey(partner());if(W.meObj)attachTag(W.meObj,S.me);if(W.ptObj)attachTag(W.ptObj,partner())}
function liveStatus(){liveStatus3D()}
function liveAttach3D(){
  W.meObj=charHolder(S.me);W.entG.add(W.meObj);W.ptObj=charHolder(partner());W.entG.add(W.ptObj);W.ptObj.visible=!!LV.ptPrev;
  attachTag(W.meObj,S.me);attachTag(W.ptObj,partner());LV.ofKeyMe=charKey(S.me);LV.ofKeyPt=charKey(partner());
  if(LV.me){LV.me.y=groundY(LV.me.x,LV.me.z,LV.me.fl)}
  W.extraInter=W.extraInter||[];if(!W.extraInter.includes(giftInter))W.extraInter.push(giftInter);
}
function attachTag(o,w){if(o.userData.tag){o.remove(o.userData.tag);disposeSprite(o.userData.tag)}const t=textSprite(charLabel(w),{bg:w===S.me?'rgba(224,68,108,.9)':'rgba(43,26,48,.8)',h:.2});t.position.y=1.95;o.add(t);o.userData.tag=t}
function bubble3D(c,txt,ms=3500){const o=c===LV.me?W.meObj:W.ptObj;c.bub=txt;c.bubUntil=Date.now()+ms;if(!o)return;if(o.userData.bub){o.remove(o.userData.bub);disposeSprite(o.userData.bub)}
  const b=textSprite(txt,{bg:'rgba(255,255,255,.96)',fg:'#2b1a30',size:34,h:.32});b.position.y=2.35;o.add(b);o.userData.bub=b;clearTimeout(o.userData.bubT);o.userData.bubT=setTimeout(()=>{if(o.userData.bub===b){o.remove(b);disposeSprite(b);o.userData.bub=null}},ms)}
function stepPartner3D(dt){
  const c=LV.pt,o=W.ptObj;if(!c||!o||!LV.ptPrev)return;
  if(charKey(partner())!==LV.ofKeyPt){LV.ofKeyPt=charKey(partner());rebuildChar(o,partner());attachTag(o,partner());bubble3D(c,'✨',1500)}
  const fast=P2P.state==='open'||LV.roomApi,age=Math.min(fast?.35:.8,(performance.now()-(c.recvT||0))/1000),tx=c.rx+c.vx*age,tz=c.rz+c.vz*age;
  const dx=tx-c.x,dz=tz-c.z,d=Math.hypot(dx,dz),moving=d>.12&&!c.act;
  const k=Math.min(1,dt*(d>3?6:fast?16:10));c.x+=dx*k;c.z+=dz*k;
  if(moving){const tr=Math.atan2(dx,dz);let a=tr-c.ry;while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;c.ry+=a*Math.min(1,dt*10)}else if(c.ryT!=null&&c.act)c.ry=c.ryT;
  const gy=c.act&&c.sy!=null?c.sy:groundY(c.x,c.z,c.fl);c.y+=(gy-c.y)*Math.min(1,dt*12);
  const anim=c.act||(c.emoAnim&&W.t<c.emoUntil?c.emoAnim:moving?(d>1.2?'run':'walk'):(gy<-.3?'swim':'idle'));
  o.position.set(c.x,c.y,c.z);o.rotation.y=c.ry;animChar(o,anim,W.t);if(c.swing&&c.act==='sit')o.position.z+=Math.sin(W.t*2)*.12;
  const off=!ptOn(LV.ptPrev);o.userData.inner.scale.setScalar(off?.92:1);
  if(off&&!o.userData.bub)bubble3D(c,'💤',30000);
  if(charKey(S.me)!==LV.ofKeyMe){LV.ofKeyMe=charKey(S.me);rebuildChar(W.meObj,S.me);attachTag(W.meObj,S.me)}
}
function liveStatus3D(){
  const el=$('#hudPt');if(!el||!S.state||!LV.pt)return;const on=ptOn(LV.ptPrev);const z=LV.ptPrev?ZONES.reduce((a,b)=>Math.hypot(b.x-LV.pt.x,b.z-LV.pt.z)<Math.hypot(a.x-LV.pt.x,a.z-LV.pt.z)?b:a):null;
  el.innerHTML=`<span class="pti"><span class="syncdot ${on?'on':''}"></span>${esc(S.state.emoji[partner()])} <b>${esc(charLabel(partner()))}</b> ${LV.ptPrev?(on?`· ${z.e} ${esc(z.n)} ${P2P.state==='open'?`<i class="lat" title="Kết nối trực tiếp">⚡${P2P.rtt?Math.round(P2P.rtt/2)+'ms':''}</i>`:'<i class="lat" title="Đồng bộ qua máy chủ">☁️</i>'}`:'· offline'):'· chưa vào nhà'}</span>${LV.ptPrev?'<button class="btn sm" id="goPt3">Đến chỗ</button>':''}`;
  const g=$('#goPt3');if(g)g.onclick=e=>{e.stopPropagation();const me=LV.me;me.fl=LV.pt.fl;me.x=LV.pt.x+1;me.z=LV.pt.z+1;W.target=null;livePublish3D(true);sfx('open')};
}
function togetherTick(){if(!ptOn(LV.ptPrev)||document.hidden||!LV.me)return;const k='tg_'+todayKey(),n=ls.get(k,0)+1;ls.set(k,n);
  const near=Math.hypot(LV.me.x-LV.pt.x,LV.me.z-LV.pt.z)<8;if(n%20===0){const bonus=near?40:20;addCoins(bonus);toast(`Cùng online 10 phút ${near?'bên nhau ':''}💞 +${bonus} 🪙`);questProg('together')}}
function liveLog(w,t){LV.log.push({w,t,at:Date.now()});LV.log=LV.log.slice(-8)}
function sendSay3D(t){t=t.trim().slice(0,60);if(!t||!LV.me)return;LV.me.say=t;LV.me.sayId=uid();bubble3D(LV.me,t,5000);liveLog(S.me,t);livePublish3D(true);questProg('say')}
function emote3D(anim,e){if(!LV.me)return;LV.me.emo=e;LV.me.emoId=uid();LV.me.emoA=anim||'';if(anim){LV.me.emoAnim=anim;LV.me.emoUntil=W.t+3}bubble3D(LV.me,e,3500);livePublish3D(true)}
function openEmotes3D(){openSheet('Cảm xúc & động tác',`<div class="ixg">${EMOTES3.map((x,i)=>`<button class="btn ghost" data-em="${i}"><b style="font-size:28px">${x[1]}</b>${x[2]}</button>`).join('')}</div>`,b=>b.querySelectorAll('[data-em]').forEach(x=>x.onclick=()=>{const em=EMOTES3[+x.dataset.em];closeSheet();emote3D(em[0],em[1])}))}
function openIx3D(){const on=ptOn(LV.ptPrev);openSheet(`Tương tác với ${esc(charLabel(partner()))}`,`${on?'':`<p class="mu sm" style="margin:0">${esc(nm(partner()))} đang offline — người ấy sẽ thấy khi vào nhà.</p>`}<div class="ixg">${IX3.map(x=>`<button class="btn ghost" data-ix="${x.k}"><b style="font-size:28px">${x.e}</b>${x.n}</button>`).join('')}</div><p class="mu sm" style="margin:0">Mỗi lần +5 🪙 (tối đa 1 lần/phút).</p>`,b=>b.querySelectorAll('[data-ix]').forEach(x=>x.onclick=()=>{closeSheet();doIx3D(x.dataset.ix)}))}
function doIx3D(k){const p=LV.pt,me=LV.me,x=IX3.find(i=>i.k===k);const dx=me.x-p.x,dz=me.z-p.z,d=Math.hypot(dx,dz)||1;
  const go=()=>{me.ry=Math.atan2(p.x-me.x,p.z-me.z);const ix={k,id:uid(),to:partner()};me.ix=ix;me.emoAnim=x.a;me.emoUntil=W.t+3;me.emoA=x.a;bubble3D(me,x.e,3000);livePublish3D(true);ixFx3D(k);sfx('love');haptic([20,40,20]);
    if(Date.now()-LV.cool>60000){LV.cool=Date.now();addCoins(5)}questProg('ix')};
  if(me.fl!==p.fl||d>20){me.fl=p.fl;me.x=p.x+dx/d*.9;me.z=p.z+dz/d*.9;go()}else walkTo(p.x+dx/d*.8,p.z+dz/d*.8,go);
}
function gotIx3D(ix){const x=IX3.find(i=>i.k===ix.k)||IX3[0];const msg=`${S.state.emoji[partner()]} ${charLabel(partner())} ${x.n.toLowerCase()} bạn ${x.e}`;notify('Nhà Của Đôi Ta',msg);sfx('love');haptic([30,50,30]);
  if(LV.me&&W.ready){LV.me.ry=Math.atan2(LV.pt.x-LV.me.x,LV.pt.z-LV.me.z);LV.me.emoAnim=x.a;LV.me.emoUntil=W.t+3;ixFx3D(ix.k)}
  const t=document.createElement('div');t.className='toast';t.innerHTML=`${esc(msg)} <button class="btn sm" style="margin-left:8px">${x.e} Đáp lại</button>`;document.querySelectorAll('.toast').forEach(z=>z.remove());document.body.appendChild(t);
  t.querySelector('button').onclick=()=>{t.remove();if(S.tab!=='house'){S.tab='house';ls.set('tab','house');render()}setTimeout(()=>doIx3D(ix.k),300)};setTimeout(()=>t.remove(),7000)}
function ixFx3D(k){if(!W.ready)return;const a=LV.me,b=LV.pt;const g=new THREE.Group();g.position.set((a.x+b.x)/2,Math.max(a.y,b.y)+1.6,(a.z+b.z)/2);W.scene.add(g);
  const e=k==='rose'?'🌹':k==='five'?'✨':'💗';for(let i=0;i<8;i++){const s=emojiSprite(e,.35);s.position.set((Math.random()-.5)*.8,0,(Math.random()-.5)*.8);s.userData.v=.8+Math.random()*.8;g.add(s)}
  const t0=performance.now();const tick=()=>{const t=(performance.now()-t0)/1000;g.children.forEach(s=>{s.position.y=t*s.userData.v;s.material.opacity=1-t/2});if(t<2)requestAnimationFrame(tick);else{W.scene.remove(g);g.children.forEach(s=>s.material.dispose())}};tick()}

/* ---------- thú cưng 3D đi theo chủ ---------- */
const PET_SP={cat:'cat',dog:'dog',bunny:'bunny',ham:'ham',fox:'fox',panda:'panda',pen:'pen',duck:'duck',uni:'uni'};
function petStage(lvl){return lvl>=10?3:lvl>=5?2:1}
function stepPets3D(dt){
  if(!W.ready)return;W.pets=W.pets||new Map();const pets=(S.state.pets||[]).filter(p=>!(p.trip&&p.trip.until>Date.now()));const ids=new Set();
  pets.forEach((p,i)=>{ids.add(p.id);const key=p.k+(p.acc||'')+petStage(p.lvl||1)+(p.name||'');let o=W.pets.get(p.id);
    if(!o||o.userData.key!==key){if(o)W.entG.remove(o);o=makeAnimal(PET_SP[p.k]||'cat',{scale:[.8,1,1.25,1.5][petStage(p.lvl||1)],acc:p.acc||''});o.userData.key=key;const tag=textSprite(`${p.name}${petStage(p.lvl||1)===3?' 👑':''}`,{h:.16});tag.position.y=1.05;o.add(tag);W.entG.add(o);W.pets.set(p.id,o);o.position.set(LV.me.x+1,0,LV.me.z+1)}
    const own=(p.by===partner()&&LV.ptPrev)?LV.pt:LV.me,idx=pets.filter(q=>(q.by===partner()&&LV.ptPrev?'pt':'me')===(own===LV.pt?'pt':'me')).indexOf(p);
    const behind=1.2+idx*.9,tx=own.x-Math.sin(own.ry)*behind+(idx%2?.6:-.6),tz=own.z-Math.cos(own.ry)*behind;
    const dx=tx-o.position.x,dz=tz-o.position.z,d=Math.hypot(dx,dz);let moving=false;
    if(d>12){o.position.set(tx,0,tz)}else if(d>.4){const sp=Math.min(d*2.2,6)*dt;o.position.x+=dx/d*sp;o.position.z+=dz/d*sp;o.rotation.y=Math.atan2(dx,dz);moving=true}
    o.userData.fl=own.fl;o.position.y=groundY(o.position.x,o.position.z,own.fl===1&&inHouseXZ(o.position.x,o.position.z)?1:0);if(o.position.y<-.3)o.position.y=-.1;
    o.visible=!(W.inHouse&&LV.me.fl===0&&own.fl===1);animAnimal(o,W.t,moving)});
  W.pets.forEach((o,id)=>{if(!ids.has(id)){W.entG.remove(o);W.pets.delete(id)}});
}
