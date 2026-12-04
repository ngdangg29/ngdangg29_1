/* ================= 4.4: Tương tác đôi, kinh tế, chiến đấu =================
   📈 sổ thu chi 7 ngày · 🏅 hạng thành viên giảm giá · 🌇 giờ vàng 20h–21h giảm 20% · 🎟️ vé cào mỗi ngày
   🧪 bình thuốc (máu, tốc độ, khiên, lông phượng hoàng) · 💥 chí mạng rung màn hình · 🩸 Trăng máu tối thứ Bảy · 🚨 báo động quái phá nhà · 📯 gọi người ấy tới cứu
   💗 chạm tim cùng lúc · 🏮 thả đèn trời gửi điều ước · ☂️ che ô khi mưa (đứng gần thì che chung) · 🎂 tiệc sinh nhật bất ngờ · 🚶 dạo phố tự động · 🎬 quay video 10 giây · 📆 ngày này năm xưa */
const FUN={htSeen:ls.get('htSeen',0),htPt:0,lanSeen:ls.get('lanSeen',Date.now()),partySeen:ls.get('partySeen',0),sosSeen:ls.get('sosSeen',0),stroll:null,shake:0,bmWas:false,alarmT:0,lowT:0,chk:0,lans:[],decor:null,umb:{},share:null};
const safeI=x=>typeof safeImg==='function'?safeImg(x):x;
function zoneName(x,z){const Z=ZONES.filter(q=>Math.hypot(q.x-x,q.z-z)<q.r).sort((a,b)=>a.r-b.r)[0];return Z?Z.e+' '+Z.n:'ngoài đồng'}

/* ---------- 📈 sổ thu chi + 🏅 hạng thành viên + 🌇 giờ vàng ---------- */
function ledger(){const L=ls.get('ledger',[]);return Array.isArray(L)?L:[]}
function ledgerWhy(){const h=document.querySelector('#scrim .hd h2');if(h)return h.textContent.trim().slice(0,30);return W.ready&&S.tab==='house'&&LV.me?zoneName(LV.me.x,LV.me.z):'Ứng dụng'}
(function(){const _a=addCoins;addCoins=function(n){_a(n);n=Math.round(n||0);if(!n)return;const L=ledger();L.push([Date.now(),n,ledgerWhy()]);if(L.length>500)L.splice(0,L.length-500);ls.set('ledger',L);if(n<0)ls.set('spentAll',ls.get('spentAll',0)-n)}})();
const TIERS=[[0,'🥉','Đồng',0],[2000,'🥈','Bạc',.03],[8000,'🥇','Vàng',.05],[25000,'💎','Kim cương',.08]];
function tierOf(){const s=ls.get('spentAll',0);let t=TIERS[0];TIERS.forEach(x=>{if(s>=x[0])t=x});return t}
function goldenHour(){return ls.get('ghForce',false)||new Date().getHours()===20}
(function(){if(typeof priceOf!=='function')return;const _p=priceOf;priceOf=function(c){const p=_p(c);let m=1-tierOf()[3];if(goldenHour())m-=.2;return m<1?Math.max(1,Math.round(p*m)):p}})();
function openLedger(){const L=ledger(),D=[];for(let i=6;i>=0;i--){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-i);D.push({t0:+d,t1:+d+864e5,inc:0,out:0,l:i?`${d.getDate()}/${d.getMonth()+1}`:'Nay'})}
  L.forEach(([t,n])=>{const d=D.find(x=>t>=x.t0&&t<x.t1);if(d){if(n>0)d.inc+=n;else d.out-=n}});const mx=Math.max(1,...D.map(d=>Math.max(d.inc,d.out))),ti=tierOf(),nx=TIERS[TIERS.indexOf(ti)+1],sp=ls.get('spentAll',0);
  const why={};L.filter(x=>x[1]<0&&x[0]>=D[0].t0).forEach(([,n,w])=>why[w]=(why[w]||0)-n);const top=Object.entries(why).sort((a,b)=>b[1]-a[1]).slice(0,5);
  const sum=D.reduce((a,d)=>[a[0]+d.inc,a[1]+d.out],[0,0]);
  openSheet('📈 Thu chi xu',`<div class="card flat" style="display:flex;flex-direction:column;gap:6px"><div class="row" style="justify-content:space-between"><b>${ti[1]} Hạng ${ti[2]}${ti[3]?` · giảm ${Math.round(ti[3]*100)}%`:''}</b><span class="mu sm">Tổng đã tiêu ${fmtN(sp)} 🪙</span></div>
    ${nx?`<div class="lg-pg"><i style="width:${Math.min(100,(sp-ti[0])/(nx[0]-ti[0])*100).toFixed(1)}%"></i></div><span class="mu sm">Còn ${fmtN(nx[0]-sp)} 🪙 nữa lên ${nx[1]} ${nx[2]} (giảm ${Math.round(nx[3]*100)}% mọi món ở cửa hàng)</span>`:'<span class="mu sm">Hạng cao nhất 💎 — cảm ơn hai bạn!</span>'}
    ${goldenHour()?'<b style="color:#e0663a">🌇 Đang Giờ vàng: giảm thêm 20% đến 21h</b>':'<span class="mu sm">🌇 Giờ vàng mỗi tối 20h–21h: cửa hàng giảm thêm 20%</span>'}</div>
  <div class="card flat"><div class="row" style="justify-content:space-between"><b>7 ngày qua</b><span class="sm"><span style="color:#2a9d8f">+${fmtN(sum[0])}</span> · <span style="color:#e0446c">−${fmtN(sum[1])}</span></span></div>
    <div class="lg-ch">${D.map(d=>`<div class="lg-c"><div class="lg-b"><i class="in" style="height:${(d.inc/mx*100).toFixed(1)}%"></i><i class="out" style="height:${(d.out/mx*100).toFixed(1)}%"></i></div><span>${d.l}</span></div>`).join('')}</div>
    <div class="row sm" style="gap:12px"><span><i class="lg-k in"></i> Thu</span><span><i class="lg-k out"></i> Chi</span></div></div>
  ${top.length?`<div class="card flat"><b>Tiêu nhiều nhất tuần</b>${top.map(([w,n])=>`<div class="row sm" style="justify-content:space-between"><span>${esc(w)}</span><b>${fmtN(n)} 🪙</b></div>`).join('')}</div>`:''}
  <div class="lk-list">${L.slice(-40).reverse().map(([t,n,w])=>`<div class="row sm" style="justify-content:space-between"><span class="mu">${new Date(t).toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit'})} · ${esc(w)}</span><b style="color:${n>0?'#2a9d8f':'#e0446c'}">${n>0?'+':''}${fmtN(n)}</b></div>`).join('')||'<p class="mu sm">Chưa có giao dịch nào</p>'}</div>`)}

/* ---------- 🎟️ vé cào mỗi ngày ---------- */
const SCR=[[40,'coin',20],[25,'coin',50],[15,'coin',100],[8,'coin',300],[9,'gem',1],[3,'gem',3]];
function scrPrize(){const k='scrP_'+todayKey();let p=ls.get(k,null);if(!p){let r=Math.random()*100;for(const x of SCR){r-=x[0];if(r<=0){p=[x[1],x[2]];break}}if(!p)p=['coin',20];ls.set(k,p)}return p}
function openScratch(){const done=ls.get('scr_'+todayKey(),false),p=scrPrize(),lab=p[0]==='gem'?`${p[1]} 💎`:`${p[1]} 🪙`;
  openSheet('🎟️ Vé cào may mắn',`<p class="mu sm" style="margin:0">${done?'Hôm nay đã cào rồi — mai quay lại nhé!':'Mỗi ngày 1 vé miễn phí. Dùng ngón tay cào lớp bạc 👇'}</p>
  <div class="scr44"><div class="scr-p"><b>${p[0]==='gem'?'💎':'🪙'}</b><span>${done?'Đã nhận ':''}${lab}</span></div>${done?'':'<canvas id="scrC" width="300" height="150" aria-label="Lớp bạc để cào"></canvas>'}</div>
  ${done?'':'<button class="btn ghost sm" id="scrAll">✨ Cào hết một lần</button>'}`,()=>{if(done)return;
    const cv=$('#scrC'),g=cv.getContext('2d'),gr=g.createLinearGradient(0,0,300,150);gr.addColorStop(0,'#aeb4bd');gr.addColorStop(.5,'#eef0f3');gr.addColorStop(1,'#9aa0a8');g.fillStyle=gr;g.fillRect(0,0,300,150);
    g.fillStyle='#6c727c';g.font='bold 22px system-ui,sans-serif';g.textAlign='center';g.fillText('CÀO TẠI ĐÂY ✨',150,82);g.globalCompositeOperation='destination-out';let down=false,fin=false,n=0;
    const at=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*300/r.width,(e.clientY-r.top)*150/r.height]};
    const check=()=>{const d=g.getImageData(0,0,300,150).data;let c=0,t=0;for(let i=3;i<d.length;i+=64){t++;if(d[i]===0)c++}if(c/t>.5)reveal()};
    const sc=e=>{if(!down||fin)return;const [x,y]=at(e);g.beginPath();g.arc(x,y,20,0,7);g.fill();if(++n%7===0){tone(1400+Math.random()*400,.03,'triangle',.02);check()}};
    const reveal=()=>{if(fin)return;fin=true;cv.style.transition='opacity .4s';cv.style.opacity=0;ls.set('scr_'+todayKey(),true);if(p[0]==='gem'){setState({gems:(S.state.gems||0)+p[1]});renderTop()}else addCoins(p[1]);
      sfx('coin');if(p[1]>=100||p[0]==='gem'){sfx('fanfare');fireworks(2)}toast(`🎉 Trúng ${lab}!`);const a=$('#scrAll');if(a)a.remove()};
    cv.style.touchAction='none';cv.onpointerdown=e=>{down=true;try{cv.setPointerCapture(e.pointerId)}catch(x){}sc(e)};cv.onpointermove=sc;cv.onpointerup=()=>{down=false;check()};$('#scrAll').onclick=reveal})}

/* ---------- 🧪 bình thuốc ---------- */
const POTK={hp:['❤️‍🩹','Bình hồi máu',60,'Hồi 60 máu ngay (phím H)'],spd:['⚡','Bình tốc độ',80,'Chạy nhanh ×1.5 trong 60 giây'],sh:['🛡️','Bình khiên',120,'Giảm 50% sát thương trong 90 giây'],rev:['🪶','Lông phượng hoàng',300,'Tự hồi sinh tại chỗ (50% máu) khi bị hạ gục']};
const POT={spd:0,sh:0};
function potsOf(){return Object.assign({hp:0,spd:0,sh:0,rev:0},((S.state&&S.state.pots)||{})[S.me]||{})}
function potAdd(k,n){const p=potsOf();p[k]=Math.max(0,(p[k]||0)+n);setState({pots:{[S.me]:p}},{silent:true})}
function potUse(k){const p=potsOf();if(!(p[k]>0)){toast(`Hết ${POTK[k][1].toLowerCase()} — mua thêm ở 🧪 Bình thuốc`);return false}if(k==='rev'){toast('🪶 Lông phượng hoàng tự kích hoạt khi bạn bị hạ gục');return false}
  potAdd(k,-1);if(k==='hp'){plHeal(60)}else if(k==='spd')POT.spd=Date.now()+60e3;else if(k==='sh')POT.sh=Date.now()+90e3;
  const me=LV.me;if(me&&W.ready)puff(me.x,(me.y||0)+1.5,me.z,POTK[k][0],4,.4);tone(660,.1,'sine',.05);tone(990,.16,'sine',.05,.08);toast(`${POTK[k][0]} Đã dùng ${POTK[k][1].toLowerCase()}`);return true}
function openPotions(){const draw=()=>{const p=potsOf(),now=Date.now();return `<p class="mu sm" style="margin:0">Máu hiện tại: <b>${Math.round(CB.hp||0)}/${plMax()}</b>${POT.spd>now?` · ⚡ còn ${Math.ceil((POT.spd-now)/1000)}s`:''}${POT.sh>now?` · 🛡️ còn ${Math.ceil((POT.sh-now)/1000)}s`:''}</p>
  ${Object.entries(POTK).map(([k,[e,n,pr,d]])=>`<div class="card flat row" style="gap:10px"><b style="font-size:30px">${e}</b><div class="sp" style="flex:1"><b>${n}</b> <span class="mu sm">· có ${p[k]}</span><div class="mu sm">${d}</div></div>
    <div style="display:flex;flex-direction:column;gap:4px"><button class="btn sm" data-pb="${k}">${pr} 🪙</button>${k!=='rev'?`<button class="btn ghost sm" data-pu="${k}" ${p[k]?'':'disabled'}>Dùng</button>`:''}</div></div>`).join('')}`};
  openSheet('🧪 Bình thuốc',`<div id="potB" style="display:flex;flex-direction:column;gap:10px">${draw()}</div>`,b=>{const bind=()=>{const B=$('#potB');
    B.querySelectorAll('[data-pb]').forEach(x=>x.onclick=()=>{const k=x.dataset.pb;if(!spend(POTK[k][2]))return;potAdd(k,1);sfx('coin');B.innerHTML=draw();bind()});
    B.querySelectorAll('[data-pu]').forEach(x=>x.onclick=()=>{potUse(x.dataset.pu);B.innerHTML=draw();bind()})};bind()})}
W.ticks.push(()=>{if(POT.spd>Date.now())W.spMul=(W.spMul||1)*1.5});
(function(){const _h=plHurt;plHurt=function(d,src){if(POT.sh>Date.now())d*=.5;
  if(!CB.dead&&!(typeof DEVX!=='undefined'&&DEVX.god)&&CB.hp-d<=0&&potsOf().rev>0){potAdd('rev',-1);CB.hp=Math.round(plMax()*.5);const me=LV.me;if(me){puff(me.x,(me.y||0)+1,me.z,'🔥',8,.6);puff(me.x,(me.y||0)+1.6,me.z,'🪶',4,.5);bubble3D(me,'🪶 Hồi sinh!',2000)}
    sfx('fanfare');toast('🪶 Lông phượng hoàng đã hồi sinh bạn (50% máu)');return}return _h(d,src)}})();
addEventListener('keydown',e=>{if(e.code!=='KeyH'||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||'')||$('#scrim')||S.tab!=='house')return;potUse('hp')});

/* ---------- 💥 chí mạng rung màn hình ---------- */
(function(){const _m=mobDamage;mobDamage=function(m,d,o={}){const r=_m(m,d,o);if(o&&o.cr&&!o.remote&&ls.get('shake',true)){FUN.shake=Math.max(FUN.shake,.22);haptic(35)}return r}})();
(function(){const _c=stepCamera;stepCamera=function(dt){_c(dt);if(FUN.shake>0&&W.camera){const s=FUN.shake;W.camera.position.x+=(Math.random()-.5)*s;W.camera.position.y+=(Math.random()-.5)*s*.7;FUN.shake=Math.max(0,s-dt*.9)}}})();

/* ---------- 🩸 Trăng máu (tối thứ Bảy 20h–23h) ---------- */
function bmOn(){if(!ls.get('bloodMoon',true))return false;if(ls.get('bmForce',false))return true;const d=new Date(),h=d.getHours();return d.getDay()===6&&h>=20&&h<23}
W.ticks.push(()=>{if(!W.ready)return;const on=bmOn();if(on!==FUN.bmWas){FUN.bmWas=on;if(on){toast('🩸 TRĂNG MÁU! Quái máu ×2 nhưng thưởng ×3 — kéo dài tới 23h');try{tone(110,.9,'sawtooth',.05);tone(82,1.2,'sawtooth',.04,.4)}catch(e){}}else{W.dlT=0;if(W.hemi&&!W.party)W.hemi.color.set('#ffffff')}}
  if(on){if(!FUN.moon){FUN.moon=new THREE.Mesh(new THREE.SphereGeometry(7,20,14),new THREE.MeshBasicMaterial({color:'#ff3030',fog:false}));FUN.moon.userData.dyn=1;W.scene.add(FUN.moon)}FUN.moon.visible=true;FUN.moon.position.set((W.px||0)+60,70,(W.pz||0)-110);
    if(W.scene.fog)W.scene.fog.color.set('#3a0a12');if(W.scene.background&&W.scene.background.isColor)W.scene.background.set('#2a0610');if(W.hemi&&!W.party)W.hemi.color.set('#ff9a9a')}
  else if(FUN.moon&&FUN.moon.visible)FUN.moon.visible=false});
(function(){const _s=spawnMob;spawnMob=function(...a){const m=_s(...a);if(m&&FUN.bmWas){m.hp*=2;m.max*=2;m.blood=1;const s=emojiSprite('🩸',.35);s.position.set(0,(m.K.boss?3.6:1.9),0);m.o.add(s)}return m}})();
(function(){const _k=killMob;killMob=function(m,silent,shared){const b=m&&!m.dead&&m.blood&&!silent&&!shared;_k(m,silent,shared);if(b){const ex=Math.round(m.K.coin*(W.isNight?1.25:1)*2);armReward({coin:ex,ore:1});floatTxt(m.x,2.4+(m.K.boss?2:0),m.z,`🩸 Trăng máu +${ex}🪙`,'#ff4d6d')}}})();

/* ---------- 🚨 báo động quái phá nhà · 📯 gọi người ấy tới cứu ---------- */
function houseDist(x,z){const dx=Math.max(HOUSE.x0-x,0,x-HOUSE.x1),dz=Math.max(HOUSE.z0-z,0,z-HOUSE.z1);return Math.hypot(dx,dz)}
function callHelp(){const me=LV.me;if(!me)return;if(Date.now()-(FUN.sosT||0)<30e3){toast('Vừa gọi rồi — đợi người ấy tới nhé');return}FUN.sosT=Date.now();
  const n=MOB.list.filter(m=>!m.dead&&Math.hypot(m.x-me.x,m.z-me.z)<14).length;setState({sos:{w:S.me,x:+me.x.toFixed(1),z:+me.z.toFixed(1),t:Date.now(),n}},{silent:true});
  sendNote(`📯 ${nm(S.me)} đang bị ${n?n+' con':'bầy'} quái vây ở ${zoneName(me.x,me.z)}! Mau tới cứu 🆘`);bubble3D(me,'📯 Cứu với!',3000);tone(523,.2,'square',.05);tone(784,.3,'square',.05,.2);toast(`📯 Đã gọi ${nm(partner())} tới cứu`)}
function funCheck(){if(!S.state||!S.me)return;const now=Date.now(),me=LV.me;
  /* lời cầu cứu của người ấy */
  const s=S.state.sos;if(s&&s.w&&s.w!==S.me&&s.t>FUN.sosSeen){FUN.sosSeen=s.t;ls.set('sosSeen',s.t);if(now-s.t<180e3){try{notify('📯 Cứu với!',`${nm(s.w)} đang bị quái vây`)}catch(e){}
    hint44(`📯 ${esc(nm(s.w))} đang bị quái vây ở ${esc(zoneName(s.x,s.z))}!`,'🚀 Tới cứu',()=>cityGo(s.x+1.2,s.z+1,nm(s.w)))}}
  /* chạm tim của người ấy */
  const h=S.state.heartTap||{},b=h[partner()]||0;if(!FUN.htInit){FUN.htInit=1;FUN.htPt=b}else if(b>FUN.htPt){FUN.htPt=b;if(!htCheck()&&now-b<10e3)hint44(`💗 ${esc(nm(partner()))} vừa chạm tim bạn!`,'💗 Chạm lại',heartTap)}
  /* đèn trời người ấy thả */
  wishesAll().filter(w=>w.w!==S.me&&w.t>FUN.lanSeen).forEach(w=>{FUN.lanSeen=Math.max(FUN.lanSeen,w.t);ls.set('lanSeen',FUN.lanSeen);if(now-w.t<600e3&&W.ready){const pt=LV.pt,on=pt&&ptOn(LV.ptPrev);launchLantern(on?pt.x:w.x||0,on?(pt.y||0):0,on?pt.z:w.z||0,w.c,w.txt,nm(w.w));toast(`🏮 ${nm(w.w)} vừa thả đèn trời: “${w.txt}”`)}});
  /* tiệc sinh nhật bất ngờ */
  const p=S.state.party;if(p&&p.t>FUN.partySeen&&p.by!==S.me){FUN.partySeen=p.t;ls.set('partySeen',p.t);if(now-p.t<600e3&&W.ready)partyRun(p.x,p.y||0,p.z,p.for,p.by)}
  if(!W.ready||!me)return;
  /* máu yếu */
  if(MOB.list.length&&!CB.dead&&CB.hp<plMax()*.3&&now-FUN.lowT>25e3){FUN.lowT=now;const near=MOB.list.filter(m=>!m.dead&&Math.hypot(m.x-me.x,m.z-me.z)<12).length;
    if(potsOf().hp>0)hint44('❤️‍🩹 Máu yếu!','Uống bình máu',()=>potUse('hp'));else if(near>=2)hint44(`⚠️ Máu yếu, ${near} con quái quanh bạn`,'📯 Gọi người ấy',callHelp)}
  /* báo động nhà */
  if(ls.get('alarm',true)&&now-FUN.alarmT>90e3&&houseDist(me.x,me.z)>12&&MOB.list.some(m=>!m.dead&&houseDist(m.x,m.z)<4)){FUN.alarmT=now;[0,.35,.7].forEach(d=>{tone(880,.25,'square',.04,d);tone(660,.25,'square',.04,d+.17)});
    hint44('🚨 Quái đang phá Biệt thự!','🏡 Về bảo vệ',()=>cityGo(-2.25,3,'Biệt thự'))}
  if(goldenHour()&&onceDay('gh',()=>{}))toast('🌇 Giờ vàng 20h–21h: mọi món ở cửa hàng giảm thêm 20%!')}
setInterval(funCheck,1000);

/* ---------- 💗 chạm tim cùng lúc ---------- */
function heartTap(){const t=Date.now();setState({heartTap:{[S.me]:t}},{silent:true});const me=LV.me;if(me&&W.ready){puff(me.x,(me.y||0)+1.8,me.z,'💗',3,.4);bubble3D(me,'💗 Chạm tim!',2000)}tone(784,.08,'sine',.06);haptic(20);
  if(!htCheck())toast(`💗 Đã chạm — ${nm(partner())} chạm lại trong 8 giây để hai tim cùng nhịp`)}
function htCheck(){const h=(S.state&&S.state.heartTap)||{},a=h[S.me]||0,b=h[partner()]||0;if(!a||!b||Math.abs(a-b)>8000)return false;const key=Math.max(a,b);if(key<=FUN.htSeen||Date.now()-key>60e3)return false;FUN.htSeen=key;ls.set('htSeen',key);
  sfx('love');fireworks(3);[LV.me,LV.pt].forEach(c=>{if(c&&W.ready)puff(c.x,(c.y||0)+1.6,c.z,'💞',6,.5)});haptic(60);let bonus='';if(onceDay('heartTap',()=>addCoins(30)))bonus=' +30🪙';toast(`💞 Hai trái tim cùng nhịp!${bonus}`);return true}

/* ---------- 🏮 thả đèn trời ---------- */
const LANC=[['#ffb347','Cam'],['#ff6b9a','Hồng'],['#ffd166','Vàng'],['#9be7ff','Xanh']];
function wishesAll(){return Object.entries((S.state&&S.state.wishes)||{}).filter(([k,v])=>v&&v.t).map(([id,v])=>({id,...v})).sort((a,b)=>b.t-a.t)}
function lanternMesh(c){const g=new THREE.Group();g.userData.dyn=1;const body=new THREE.Mesh(new THREE.CylinderGeometry(.32,.24,.62,10,1,true),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.92,side:THREE.DoubleSide}));body.position.y=.31;g.add(body);
  const top=new THREE.Mesh(new THREE.CircleGeometry(.32,10),new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide}));top.rotation.x=Math.PI/2;top.position.y=.62;g.add(top);
  const fl=new THREE.Mesh(new THREE.SphereGeometry(.08,8,6),new THREE.MeshBasicMaterial({color:'#fff4c2'}));fl.position.y=.06;g.add(fl);const gl=emojiSprite('✨',.9);gl.position.y=.35;g.add(gl);return g}
function lanternDrop(L){W.scene.remove(L.g);L.g.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}});if(L.lab)disposeSprite(L.lab)}
function launchLantern(x,y,z,c,txt,who){if(!W.ready)return;const g=lanternMesh(c||'#ffb347');g.position.set(x,y+1.4,z);W.scene.add(g);let lab=null;
  if(txt){lab=textSprite(`🏮 ${who?who+': ':''}${String(txt).slice(0,40)}`,{size:26,h:.2});lab.position.set(0,1.1,0);g.add(lab)}
  FUN.lans.push({g,lab,t:0,ph:Math.random()*6,vx:(Math.random()-.5)*.4,vz:-.25-Math.random()*.3});if(FUN.lans.length>14)lanternDrop(FUN.lans.shift())}
W.ticks.push(dt=>{for(let i=FUN.lans.length-1;i>=0;i--){const L=FUN.lans[i];L.t+=dt;const p=L.g.position;p.y+=dt*(.55+Math.min(L.t*.05,1));p.x+=Math.sin(L.t*.7+L.ph)*dt*.35+L.vx*dt;p.z+=L.vz*dt;L.g.rotation.y+=dt*.3;
  if(L.lab&&L.t>9){L.g.remove(L.lab);disposeSprite(L.lab);L.lab=null}if(L.t>50){lanternDrop(L);FUN.lans.splice(i,1)}}});
function openLantern(){const L=wishesAll();let col=LANC[0][0];
  openSheet('🏮 Thả đèn trời',`<p class="mu sm" style="margin:0">Viết điều ước rồi thả đèn bay lên trời — ${esc(nm(partner()))} sẽ thấy chiếc đèn bay lên và đọc được điều ước ✨${W.isNight?'':' (đẹp nhất vào buổi tối)'}</p>
  <textarea id="lnT" rows="2" maxlength="80" placeholder="Điều ước của mình là…"></textarea><div class="row" style="gap:6px;flex-wrap:wrap">${LANC.map(([c,n],i)=>`<button class="chip${i?'':' on'}" data-lc="${c}"><span class="lk-dot" style="background:${c}"></span> ${n}</button>`).join('')}</div>
  <button class="btn" id="lnGo">🏮 Thả đèn (10 🪙)</button>
  <b class="sm">Điều ước đã gửi (${L.length})</b><div class="lk-list">${L.slice(0,30).map(w=>`<div class="lk-it"><span class="lk-dot" style="background:${esc(w.c||'#ffb347')}"></span><div><b>${esc(nm(w.w))}</b> <span class="mu sm">${new Date(w.t).toLocaleDateString('vi-VN')}</span><div class="sm">${esc(w.txt)}</div></div></div>`).join('')||'<p class="mu sm">Chưa có điều ước nào — thả chiếc đèn đầu tiên nhé</p>'}</div>`,b=>{
    b.querySelectorAll('[data-lc]').forEach(x=>x.onclick=()=>{col=x.dataset.lc;b.querySelectorAll('[data-lc]').forEach(y=>y.classList.toggle('on',y===x))});
    $('#lnGo').onclick=()=>{const t=$('#lnT').value.trim();if(!t){toast('Viết điều ước trước đã nhé');return}if(!spend(10))return;const me=LV.me,id='w'+Date.now().toString(36),del={};wishesAll().slice(59).forEach(w=>del[w.id]=null);
      setState({wishes:{...del,[id]:{w:S.me,txt:t.slice(0,80),c:col,t:Date.now(),x:me?+me.x.toFixed(1):0,z:me?+me.z.toFixed(1):0}}});closeSheet();
      setTimeout(()=>{const m=LV.me;if(m)launchLantern(m.x,m.y||0,m.z,col,t,'');[523,659,784].forEach((f,i)=>tone(f,.4,'sine',.05,i*.22))},120);
      sendNote(`🏮 ${nm(S.me)} vừa thả đèn trời: “${t.slice(0,80)}”`);toast('🏮 Đèn đã bay lên — điều ước đã gửi tới trời cao ✨')}})}

/* ---------- ☂️ che ô khi mưa ---------- */
function umbMesh(c,big){const g=new THREE.Group();g.userData.dyn=1;const can=new THREE.Mesh(new THREE.ConeGeometry(big?1.15:.72,big?.42:.34,14,1,true),new THREE.MeshLambertMaterial({color:c,side:THREE.DoubleSide}));can.position.y=.17;g.add(can);
  const tip=new THREE.Mesh(new THREE.SphereGeometry(.04,6,4),new THREE.MeshLambertMaterial({color:'#5a4a42'}));tip.position.y=.36;g.add(tip);
  const st=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.95,5),new THREE.MeshLambertMaterial({color:'#5a4a42'}));st.position.y=-.3;g.add(st);return g}
function umbDrop(u){if(!u)return;if(u.parent)u.parent.remove(u);u.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})}
function umbTick(){const rain=!!(W.rain&&W.rain.visible)&&ls.get('umb',true),me=LV.me,pt=LV.pt,ptVis=pt&&ptOn(LV.ptPrev);
  const out=c=>c&&!c.fl&&!inHouseXZ(c.x,c.z)&&!['car','dragon','dragonP','swim'].includes(c.act||'');
  const share=rain&&me&&ptVis&&out(me)&&out(pt)&&Math.hypot(me.x-pt.x,me.z-pt.z)<1.8;
  [['me',me,W.meObj,true],['pt',pt,W.ptObj,ptVis]].forEach(([k,c,o,vis])=>{const want=rain&&!share&&vis&&out(c)&&o?'sm':'';const cur=FUN.umb[k];if(cur&&want&&cur.parent===o)return;if(cur){umbDrop(cur);FUN.umb[k]=null}
    if(want){const u=umbMesh(k==='me'?ls.get('umbC','#ff8fab'):'#6bb6ff',false);u.position.set(.16,2.05,.06);o.add(u);FUN.umb[k]=u}});
  if(share&&!FUN.share){FUN.share=umbMesh('#ff6b9a',true);W.scene.add(FUN.share)}else if(!share&&FUN.share){umbDrop(FUN.share);FUN.share=null}}
let umbT=0;W.ticks.push(dt=>{umbT+=dt;if(umbT>.4){umbT=0;umbTick()}if(FUN.share&&LV.me&&LV.pt){const a=LV.me,b=LV.pt;FUN.share.position.set((a.x+b.x)/2,Math.max(a.y||0,b.y||0)+2.15,(a.z+b.z)/2)}});

/* ---------- 🎂 tiệc sinh nhật bất ngờ ---------- */
function cakeMesh(){const g=new THREE.Group();mesh(cyl(.6,.6,.05,20),'#ffffff',0,.025,0,g);mesh(cyl(.52,.52,.32,20),'#ffd6e0',0,.2,0,g);mesh(cyl(.38,.38,.28,20),'#ff8fab',0,.5,0,g);
  g.userData.fl=[];for(let i=0;i<5;i++){const a=i/5*Math.PI*2;mesh(cyl(.022,.022,.18,5),['#6bb6ff','#ffd166','#7bd389'][i%3],Math.cos(a)*.22,.73,Math.sin(a)*.22,g);const f=emojiSprite('🔥',.15);f.position.set(Math.cos(a)*.22,.88,Math.sin(a)*.22);g.add(f);g.userData.fl.push(f)}return g}
function partyClear(){const d=FUN.decor;if(!d)return;W.scene.remove(d.g);if(d.bn)disposeSprite(d.bn);W.extraInter=(W.extraInter||[]).filter(f=>f!==d.it);FUN.decor=null}
function partyDecor(x,y,z,forW){partyClear();if(!W.ready)return;const g=new THREE.Group();g.userData.dyn=1;g.position.set(x,y,z);mesh(rbox(1.3,.72,1.3,.05,1),'#fff0f3',0,.36,0,g);
  const ck=cakeMesh();ck.position.y=.72;g.add(ck);const bal=[];for(let i=0;i<10;i++){const a=i/10*Math.PI*2,s=emojiSprite(i%3?'🎈':'🎉',.6);s.position.set(Math.cos(a)*2.6,2+Math.random()*.8,Math.sin(a)*2.6);s.userData.y0=s.position.y;g.add(s);bal.push(s)}
  const bn=textSprite(`🎂 Chúc mừng sinh nhật ${nm(forW)}! 🎉`,{bg:'rgba(224,68,108,.92)',size:34,h:.34});bn.position.set(0,3.3,0);g.add(bn);W.scene.add(g);
  const fl=LV.me?LV.me.fl||0:0,it=()=>FUN.decor&&!FUN.decor.blown?[{id:'cake44',x,z,fl,r:2.2,label:()=>forW===S.me?'Ước rồi thổi nến 🎂':'Thổi nến cùng người ấy 🎂',icon:'🕯️',act:blowCandles}]:[];
  W.extraInter=W.extraInter||[];W.extraInter.push(it);FUN.decor={g,bal,bn,ck,t:0,it,forW}}
function blowCandles(){const d=FUN.decor;if(!d||d.blown)return;d.blown=true;d.ck.userData.fl.forEach(f=>f.visible=false);const p=d.g.position;puff(p.x,p.y+1.2,p.z,'💨',5,.4);setTimeout(()=>{puff(p.x,p.y+1.4,p.z,'🎊',10,.6);fireworks(4);sfx('fanfare')},500);
  toast(d.forW===S.me?'🎂 Điều ước đã được gửi đi — chúc mừng sinh nhật! 🥳':`🎂 Đã thổi nến cùng ${nm(d.forW)} 🥳`);if(d.forW===S.me)onceDay('bdayGift',()=>addCoins(100))}
function partyRun(x,y,z,forW,by){partyDecor(x,y,z,forW);try{pnPlay('hb')}catch(e){}fireworks(6);sfx('fanfare');setTimeout(()=>{if(FUN.decor)puff(x,y+1.6,z,'🎊',10,.6)},600);
  toast(by===S.me?`🎂 Đã bày tiệc bất ngờ cho ${nm(forW)} — rủ người ấy tới thổi nến nhé!`:`🎉 ${nm(by)} bày tiệc sinh nhật bất ngờ cho ${forW===S.me?'bạn':nm(forW)}! Tới thổi nến nào`)}
function bdayParty(){const me=LV.me;if(!me)return;if(!spend(150))return;const x=me.x+Math.sin(me.ry||0)*2.2,z=me.z+Math.cos(me.ry||0)*2.2,t=Date.now(),y=+(me.y||0).toFixed(2);
  setState({party:{t,by:S.me,for:partner(),x:+x.toFixed(2),z:+z.toFixed(2),y}});FUN.partySeen=t;ls.set('partySeen',t);partyRun(x,y,z,partner(),S.me);
  sendNote(`🎂 ${nm(S.me)} vừa bày tiệc sinh nhật bất ngờ ở ${zoneName(x,z)}! Vào 🏡 Biệt thự để thổi nến nhé 🎉`)}
W.ticks.push(dt=>{const d=FUN.decor;if(!d)return;d.t+=dt;d.bal.forEach((s,i)=>s.position.y=s.userData.y0+Math.sin(W.t*1.6+i)*.18);d.ck.rotation.y+=dt*.2;if(d.t>240)partyClear()});
function bdayOf(w){const b=((S.state&&S.state.profile)||{})[w];return b&&b.bday?b.bday.slice(5):''}

/* ---------- 🚶 dạo phố tự động ---------- */
const STROLL=[[-7.2,62],[-7.2,82.5],[-34,82.5],[-34,86.5],[-34,101.6],[-34,105.6],[-7.2,105.6],[-7.2,84],[-1.5,84],[-1.5,62]];
function autoStroll(){if(FUN.stroll){strollEnd('🚶 Đã dừng dạo phố');return}const me=LV.me;if(!me)return;
  const start=()=>{const m=LV.me;let i=0,bd=1e9;STROLL.forEach((p,j)=>{const d=Math.hypot(p[0]-m.x,p[1]-m.z);if(d<bd){bd=d;i=j}});FUN.stroll={i,n:0,lx:m.x,lz:m.z,st:0,skip:0};
    const pt=LV.pt;bubble3D(m,pt&&ptOn(LV.ptPrev)&&Math.hypot(pt.x-m.x,pt.z-m.z)<4?'🤝 Nắm tay đi dạo nhé':'🚶 Đi dạo phố thôi',2500);toast('🚶 Đang dạo phố — chạm cần điều khiển để dừng')};
  if(me.z<57||me.fl){cityGo(-7.2,61,'Khu đô thị');setTimeout(start,900)}else start()}
function strollEnd(msg){FUN.stroll=null;W.target=null;if(msg)toast(msg)}
W.ticks.push(dt=>{const S0=FUN.stroll,me=LV.me;if(!S0||!me)return;if(me.act==='car'||me.act==='dragon'){strollEnd();return}
  if(S0.armed&&!W.target){strollEnd('🚶 Đã dừng dạo phố');return}let p=STROLL[S0.i%STROLL.length],dx=p[0]-me.x,dz=p[1]-me.z,d=Math.hypot(dx,dz);
  if(d<1){S0.i++;S0.n++;if(S0.n>=STROLL.length*2){strollEnd('🚶 Dạo xong 2 vòng phố — đi bộ khoẻ người ghê!');onceDay('stroll',()=>{addCoins(20);if(typeof addNeed==='function')addNeed('j',10)});return}
    p=STROLL[S0.i%STROLL.length];dx=p[0]-me.x;dz=p[1]-me.z;d=Math.hypot(dx,dz)}
  const k=Math.min(3.4,d)/Math.max(d,.001);W.target={x:me.x+dx*k,z:me.z+dz*k};W.onArrive=null;S0.armed=true;
  S0.st+=dt;if(S0.st>1.5){const mv=Math.hypot(me.x-S0.lx,me.z-S0.lz);S0.lx=me.x;S0.lz=me.z;S0.st=0;if(mv<.5){S0.i++;if(++S0.skip>4)strollEnd('🚶 Đường bị chặn — dừng dạo phố')}}});

/* ---------- 🎬 quay video 10 giây ---------- */
function recVideo(){if(W.rec)return;const cv=W.canvas;if(!cv||!cv.captureStream||!window.MediaRecorder){toast('Máy chưa hỗ trợ quay video màn hình 3D');return}
  const mt=['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'].find(t=>{try{return MediaRecorder.isTypeSupported(t)}catch(e){return false}})||'';
  let st,rec;try{st=cv.captureStream(30);rec=new MediaRecorder(st,mt?{mimeType:mt,videoBitsPerSecond:4e6}:{})}catch(e){toast('Không quay được trên máy này');return}
  const ch=[],bd=document.createElement('div');bd.className='rec44';document.body.appendChild(bd);let s=10;const upd=()=>bd.innerHTML=`<i></i> REC ${s}s <button class="iconbtn" data-stop aria-label="Dừng quay">■</button>`;upd();W.rec=true;
  const iv=setInterval(()=>{s--;if(s<=0){if(rec.state!=='inactive')rec.stop()}else upd()},1000);bd.onclick=e=>{if(e.target.closest('[data-stop]')&&rec.state!=='inactive')rec.stop()};
  rec.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data)};
  rec.onstop=()=>{W.rec=false;clearInterval(iv);bd.remove();st.getTracks().forEach(t=>t.stop());const type=(mt||'video/webm').split(';')[0],blob=new Blob(ch,{type}),url=URL.createObjectURL(blob),ext=type.includes('mp4')?'mp4':'webm',name=`doi-ta-${Date.now()}.${ext}`;
    if(!blob.size){toast('Video trống — thử lại nhé');return}
    openSheet('🎬 Video vừa quay',`<video src="${url}" controls playsinline autoplay muted loop style="width:100%;border-radius:14px;background:#000"></video><div class="row"><button class="btn" id="vdSh">📤 Chia sẻ</button><a class="btn ghost" id="vdDl" href="${url}" download="${name}">⬇️ Tải về</a></div><p class="mu sm" style="margin:0">${(blob.size/1048576).toFixed(1)} MB · ${ext.toUpperCase()} · gửi vào chat hoặc mạng xã hội tuỳ ý</p>`,()=>{
      $('#vdSh').onclick=async()=>{const f=new File([blob],name,{type});if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:'Nhà Của Đôi Ta'})}catch(e){}}else $('#vdDl').click()}})};
  rec.start(500);tone(880,.08,'sine',.05);toast('🎬 Đang quay 10 giây — cứ chơi bình thường nhé')}

/* ---------- 📆 ngày này năm xưa ---------- */
function onThisDay(){const d=new Date(),md=(d.getMonth()+1)*100+d.getDate(),y=d.getFullYear(),same=t=>{const x=new Date(t);return (x.getMonth()+1)*100+x.getDate()===md&&x.getFullYear()<y};
  return {P:(S.photos||[]).filter(p=>p&&p.t&&same(p.t)),N:(S.notes||[]).filter(n=>n&&n.t&&same(n.t)&&!n.kind&&typeof n.text==='string'&&n.text)}}
function openOnThisDay(){const {P,N}=onThisDay(),yrs=t=>new Date().getFullYear()-new Date(t).getFullYear();
  openSheet('📆 Ngày này năm xưa',`<p class="mu sm" style="margin:0">Hôm nay là ngày yêu thứ <b>${fmtN(countDays())}</b> 💗</p>${!P.length&&!N.length?'<p class="mu sm">Chưa có kỷ niệm nào vào ngày này các năm trước — hãy chụp một tấm ảnh hôm nay để sang năm cùng xem lại nhé 📸</p>':''}
  ${P.length?`<div class="otd-g">${P.slice(0,12).map(p=>`<figure><img src="${safeI(p.img)}" alt="Ảnh kỷ niệm" loading="lazy"><figcaption>${yrs(p.t)} năm trước${p.cap?' · '+esc(p.cap):''}</figcaption></figure>`).join('')}</div>`:''}
  ${N.length?`<div class="lk-list">${N.slice(0,20).map(n=>`<div class="lk-it"><span>💬</span><div><b>${esc(nm(n.from))}</b> <span class="mu sm">${yrs(n.t)} năm trước</span><div class="sm">${esc(String(n.text).slice(0,200))}</div></div></div>`).join('')}</div>`:''}`)}
setTimeout(()=>{try{const {P,N}=onThisDay();if((P.length||N.length)&&onceDay('otd',()=>{}))hint44(`📆 Ngày này năm xưa: ${P.length+N.length} kỷ niệm của hai bạn`,'Xem lại',openOnThisDay)}catch(e){}},9000);
setTimeout(()=>{try{const t=new Date(),md=String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');if(bdayOf(partner())===md&&onceDay('bdayHint',()=>{}))hint44(`🎂 Hôm nay sinh nhật ${esc(nm(partner()))}!`,'🎉 Tổ chức tiệc',()=>{if(!W.ready)document.querySelector('.tab[data-tab="house"]').click();setTimeout(bdayParty,W.ready?50:2500)})}catch(e){}},12000);

/* ---------- menu ⋯ ---------- */
(function(){const _h=hud;hud=function(k,e){_h(k,e);if(k!=='more')return;const g=document.querySelector('.sheet .ixg');if(!g||g._f44)return;g._f44=1;
  [['🏮','Thả đèn trời',openLantern],['💗','Chạm tim',heartTap],['🎂','Tiệc sinh nhật',bdayParty],['🚶',FUN.stroll?'Dừng dạo phố':'Dạo phố tự động',autoStroll],['🎬','Quay video 10s',recVideo],['🎟️','Vé cào hôm nay',openScratch],
   ['🧪','Bình thuốc',openPotions],['📯','Gọi người ấy cứu',callHelp],['📈','Thu chi xu',openLedger],['📆','Ngày này năm xưa',openOnThisDay],['🔍','Tìm trong app',()=>openSearch()]].forEach(([em,n,f])=>{
    const bt=document.createElement('button');bt.className='btn ghost';bt.innerHTML=`<b style="font-size:26px">${em}</b>${n}`;bt.onclick=()=>{closeSheet();setTimeout(f,80)};g.appendChild(bt)})}})();
