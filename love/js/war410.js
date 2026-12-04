/* ================= 4.10: ⚔️ Gói chiến đấu =================
   Kỹ năng & vũ khí: ✨ kỹ năng riêng theo vũ khí (phím K) · 💞 combo đôi "Trái tim song kiếm" · 🎯 ngắm tay cho cung/súng · 📜 cây kỹ năng 3 nhánh
     · 🗝️ rương vũ khí mở bằng chìa rơi từ quái · 🧲 đồ rơi bay về người, nam châm · 🪓 chặt cây lấy gỗ, ⛏️ đập đá lấy quặng.
   Thử thách: 🏰 hầm ngục nhiều tầng · 🛡️ thủ thành bảo vệ Trái tim nhà · 👑 boss tuần (né vùng đỏ, phá khiên) · 🎃 quái theo mùa
     · 🧱 rào, tháp canh, bẫy · 📈 quái mạnh dần theo cấp hai bạn · 🎪 săn vé cuối tuần · 🌋 động đất làm hư nhà.
   Đồng đội & thú cưng: ⚔️ đấu tập thân thiện · 🏆 bảng xếp hạng tuần · 🐾 thú cưng đánh quái & nhặt đồ · 🦮 dạy thú làm trò · 🛏️ ổ ngủ cho thú. */
const WR={skCd:0,skT:0,myAt:-9,ptAt:-9,ptAkN:0,cbCd:0,loot:[],nodes:null,dg:null,td:null,wb:null,zones:[],def:null,defKey:'',defObjs:[],defWalls:[],petT:0,trk:{},hint:{},spHp:100,spRd:-1,spLast:0};
const WRO=Object.assign({aim:false,pet:true},ls.get('wr410',{}));function wrO(p){Object.assign(WRO,p);ls.set('wr410',WRO)}
function wr(w){return (((S.state||{}).wr410)||{})[w||S.me]||{}}
function wrSet(p){setState({wr410:{[S.me]:p}},{silent:true})}
function wrAdd(k,n){const v=(wr()[k]||0)+n;wrSet({[k]:Math.max(0,v)});return v}
function wkKey410(d=new Date()){const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));const day=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-day);const y=t.getUTCFullYear(),w=Math.ceil(((t-Date.UTC(y,0,1))/864e5+1)/7);return `${y}-W${String(w).padStart(2,'0')}`}
function avgLv410(){const a=warLv(S.me),b=LV.ptPrev?warLv(partner()):a;return (a+b)/2}
function hint410(k,msg){if(WR.hint[k]||ls.get('h410_'+k,false))return;WR.hint[k]=1;ls.set('h410_'+k,true);setTimeout(()=>toast(msg),300)}
function shake410(s=.35,t=.6){WR.shk={s,t,t0:t}}
W.ticks.push(dt=>{const K=WR.shk;if(!K||!W.camera)return;K.t-=dt;if(K.t<=0){WR.shk=null;return}const a=K.s*(K.t/K.t0);W.camera.position.x+=(Math.random()-.5)*a;W.camera.position.y+=(Math.random()-.5)*a*.6;W.camera.position.z+=(Math.random()-.5)*a});

/* ---------- 📜 cây kỹ năng ---------- */
const TREE410={m:{n:'Cận chiến',e:'🗡️',d:'+6% sát thương vũ khí cận chiến mỗi điểm'},r:{n:'Tầm xa',e:'🏹',d:'+6% sát thương & +4% tầm bắn vũ khí tầm xa mỗi điểm'},h:{n:'Hỗ trợ',e:'💚',d:'Hồi máu nhanh hơn, hồi kỹ năng −6%, hạ quái hồi 2❤️ mỗi điểm'}};
function skOf410(w){const s=wr(w).sk||{};return {m:Math.min(5,s.m||0),r:Math.min(5,s.r||0),h:Math.min(5,s.h||0)}}
function skPts410(){const s=skOf410();return Math.min(15,warLv()-1)-(s.m+s.r+s.h)}
(function(){const _s=armStat;armStat=function(id,w){const r=_s.apply(this,arguments);try{const A=armDef(id),k=skOf410(w||S.me);if(A.t==='r'){r.d*=1+.06*k.r;r.g*=1+.04*k.r}else r.d*=1+.06*k.m;if(WR.aimBoost&&A.t==='r')r.d*=1.25}catch(e){}return r}})();
W.ticks.push(dt=>{if(!W.ready||!LV.me||CB.dead)return;const h=skOf410().h;if(h&&W.t-CB.hurtT>5)plHeal(h*1.2*dt)});

/* ---------- ✨ kỹ năng đặc biệt ---------- */
function skKind410(A){return A.fx==='aoe'?'quake':A.t==='r'?'rain':'spin'}
const SKN410={spin:['💫','Xoay kiếm','Xoay một vòng chém mọi quái quanh mình ×2.2'],rain:['🌧️','Mưa tên','Trút 5 đợt tên/phép xuống vùng quái ×0.9 mỗi đợt'],quake:['💥','Đập đất','Nện đất làm choáng & hất văng quái xung quanh ×3']};
function skCdMax410(){return 8*(1-.06*skOf410().h)}
function dmgOut410(m,st,A,mul,fx){if(!m||m.dead)return;const cr=Math.random()*100<st.c,d=st.d*mul*(cr?2:1)*devMul()*(.9+Math.random()*.2);mobDamage(m,d,{cr,fx:fx||A.fx,fx0:LV.me})}
function skill410(){const me=LV.me;if(!me||!W.ready||CB.dead||W.edit)return;if(me.act==='car'){toast('🚗 Xuống xe để dùng kỹ năng');return}if(WR.skCd>0){toast(`✨ Kỹ năng hồi sau ${WR.skCd.toFixed(1)} giây`);return}if(me.act)standUp();
  const id=armsOf(S.me).eq,A=armDef(id),st=armStat(id),k=skKind410(A);WR.skCd=skCdMax410();CB.swing=.26;sfx('fanfare');haptic([15,30,15]);const pub=(x,z,d,a)=>{CB.atkN++;CB.ak={n:CB.atkN,x:+x.toFixed(1),z:+z.toFixed(1),d:Math.round(d),a};livePublish3D(true,true)};
  if(k==='spin'){const r=st.g+1.6;mobsNear(me.x,me.z,r).forEach(m=>dmgOut410(m,st,A,2.2,'knock'));for(let i=0;i<10;i++){const a=i/10*6.28;puff(me.x+Math.sin(a)*r*.8,me.y+.8,me.z+Math.cos(a)*r*.8,'💫',1,.4)}WR.spinT=.45;pub(me.x,me.z,st.d*2,1);floatTxt(me.x,me.y+2.4,me.z,'💫 XOAY KIẾM!','#ffd166',1)}
  if(k==='quake'){mobsNear(me.x,me.z,4.6).forEach(m=>{dmgOut410(m,st,A,3,'knock');m.stun=Math.max(m.stun,1.5)});for(let i=0;i<12;i++){const a=i/12*6.28;puff(me.x+Math.sin(a)*3,me.y+.2,me.z+Math.cos(a)*3,i%2?'💥':'🪨',1,.5)}shake410(.45,.7);try{tone(70,.5,'sawtooth',.07)}catch(e){}pub(me.x,me.z,st.d*2.4,1);floatTxt(me.x,me.y+2.4,me.z,'💥 ĐẬP ĐẤT!','#ff9f1c',1)}
  if(k==='rain'){const tg=mobTarget(me.x,me.z,st.g+4,me.ry);const x=tg?tg.x:me.x+Math.sin(me.ry)*6,z=tg?tg.z:me.z+Math.cos(me.ry)*6;if(tg)me.ry=Math.atan2(x-me.x,z-me.z);const pj=A.pj||'🏹';
    for(let i=0;i<5;i++)setTimeout(()=>{if(!W.ready)return;for(let j=0;j<4;j++)puff(x+(Math.random()-.5)*4,2.6,z+(Math.random()-.5)*4,pj,1,.4);mobsNear(x,z,3.2).forEach(m=>dmgOut410(m,st,A,.9));pub(x,z,st.d*.9,1)},120+i*300);floatTxt(x,2.8,z,'🌧️ MƯA TÊN!','#4cc9f0',1)}
  try{questProg('game')}catch(e){}}
W.ticks.push(dt=>{if(!W.ready||!LV.me)return;WR.skCd=Math.max(0,WR.skCd-dt);WR.cbCd=Math.max(0,WR.cbCd-dt);if(WR.spinT>0){WR.spinT-=dt;LV.me.ry+=dt*14}skHud410()});
function skHud410(){const w=W.wrap;if(!w)return;const atk=w.querySelector('#atkBtn');let b=w.querySelector('#skBtn');const show=!!atk&&!atk.hidden;if(!b){if(!show)return;b=document.createElement('button');b.id='skBtn';b.className='sk410';b.setAttribute('aria-label','Kỹ năng đặc biệt (phím K)');b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();skill410()});w.appendChild(b)}
  b.hidden=!show;if(!show)return;const A=armDef(armsOf(S.me).eq),K=SKN410[skKind410(A)],cd=WR.skCd,t=`<b>${K[0]}</b><span>${cd>0?Math.ceil(cd)+'s':'Kỹ năng'}</span><i style="height:${(cd/skCdMax410()*100).toFixed(0)}%"></i>`;if(b.dataset.t!==t){b.dataset.t=t;b.innerHTML=t;b.title=`${K[1]} — ${K[2]} (phím K)`}b.classList.toggle('cd',cd>0);
  if(!WR.hint.sk){WR.hint.sk=1;hint410('sk','✨ Mới: nút Kỹ năng cạnh nút Đánh (phím K) — mỗi loại vũ khí có chiêu riêng')}}
document.addEventListener('keydown',e=>{if(e.code!=='KeyK'||e.repeat||S.tab!=='house'||!W.ready)return;const t=e.target;if(document.getElementById('scrim'))return;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable))return;skill410()});

/* ---------- 💞 combo đôi + ⚔️ đấu tập (nhận đòn của người ấy) ---------- */
function comboTry410(){if(WR.cbCd>0||!LV.ptPrev||!ptOn(LV.ptPrev))return;const me=LV.me,pt=LV.pt;if(!me||!pt||(pt.fl||0)!==(me.fl||0))return;if(Math.abs(WR.myAt-WR.ptAt)>1||Math.hypot(me.x-pt.x,me.z-pt.z)>9)return;
  const cx=(me.x+pt.x)/2,cz=(me.z+pt.z)/2,L=mobsNear(cx,cz,6);if(!L.length)return;WR.cbCd=12;const st=armStat(armsOf(S.me).eq),A=armDef(armsOf(S.me).eq);L.forEach(m=>dmgOut410(m,st,A,4,'knock'));
  for(let i=0;i<14;i++){const a=i/14*6.28;puff(cx+Math.sin(a)*2.6,1+Math.random(),cz+Math.cos(a)*2.6,i%2?'💖':'⚔️',1,.55)}floatTxt(cx,3,cz,'💞 TRÁI TIM SONG KIẾM!','#ff4d6d',1);shake410(.25,.5);sfx('love');haptic([30,40,30]);
  const n=wrAdd('combo',1);if(n===1)toast('💞 Đòn phối hợp đôi đầu tiên! Hai bạn đánh cùng lúc gần nhau sẽ ra chiêu này');}
(function(){const _a=attack;attack=function(){const before=CB.atkN;const me=LV.me,A=me?armDef(armsOf(S.me).eq):null,aim=WRO.aim&&A&&A.t==='r'&&me&&me.act!=='car';
  if(aim){me.ry=W.yaw+Math.PI;WR.aimCall=1;WR.aimBoost=1}try{_a.apply(this,arguments)}finally{WR.aimCall=0;WR.aimBoost=0}if(CB.atkN===before)return;WR.myAt=W.t;comboTry410();
  const s=sp410();if(s&&s.st==='run'&&WR.spGo&&LV.pt){const d=Math.hypot(me.x-LV.pt.x,me.z-LV.pt.z),rg=armStat(armsOf(S.me).eq).g+.9;if(d<=Math.min(rg,12)){if(!CB.ak)return;CB.ak.p=1;CB.ak.x=+LV.pt.x.toFixed(1);CB.ak.z=+LV.pt.z.toFixed(1);if(!mobTarget(me.x,me.z,rg,me.ry))me.ry=Math.atan2(LV.pt.x-me.x,LV.pt.z-me.z);CB.pubT=0;livePublish3D(true,true)}}}})();
(function(){const _m=mobTarget;mobTarget=function(x,z,r,ry){if(!WR.aimCall)return _m.apply(this,arguments);const f=W.yaw+Math.PI,sx=Math.sin(f),sz=Math.cos(f),R=r*1.3;let best=null,bt=1e9;
  MOB.list.forEach(m=>{if(m.dead)return;const dx=m.x-x,dz=m.z-z,t=dx*sx+dz*sz;if(t<0||t>R)return;const lat=Math.abs(dx*sz-dz*sx);if(lat>.9+m.K.sz*.35)return;if(t<bt){bt=t;best=m}});return best}})();
(function(){const _ar=applyRemote3D;applyRemote3D=function(d,f){_ar.apply(this,arguments);if(!d||d.w!==partner()||!d.ak)return;if(d.ak.n===WR.ptAkN)return;const first=!WR.ptAkN;WR.ptAkN=d.ak.n;if(first)return;WR.ptAt=W.t||0;comboTry410();
  if(d.ak.p)spHit410(d.ak)}})();

/* ---------- 🎯 ngắm tay ---------- */
W.ticks.push(()=>{if(!W.ready||!LV.me)return;const me=LV.me,A=armDef(armsOf(S.me).eq),atk=W.wrap&&W.wrap.querySelector('#atkBtn'),on=WRO.aim&&A.t==='r'&&atk&&!atk.hidden&&me.act!=='car';
  if(!WR.ret){if(!on)return;const g=new THREE.Group();const ring=new THREE.Mesh(new THREE.RingGeometry(.35,.5,24),new THREE.MeshBasicMaterial({color:'#ff4d6d',transparent:true,opacity:.85,depthWrite:false,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;g.add(ring);
    const ln=new THREE.Mesh(new THREE.PlaneGeometry(.08,1),new THREE.MeshBasicMaterial({color:'#ff4d6d',transparent:true,opacity:.4,depthWrite:false,side:THREE.DoubleSide}));ln.rotation.x=-Math.PI/2;g.add(ln);g.userData.ln=ln;g.userData.dyn=1;W.scene.add(g);WR.ret=g}
  const g=WR.ret;g.visible=!!on;if(!on)return;const f=W.yaw+Math.PI,R=armStat(armsOf(S.me).eq).g*1.3,x=me.x+Math.sin(f)*R,z=me.z+Math.cos(f)*R;g.position.set(x,groundY(x,z,me.fl||0)+.06,z);const ln=g.userData.ln;ln.scale.y=R;ln.position.set(-Math.sin(f)*R/2,0,-Math.cos(f)*R/2);ln.rotation.z=-f});

/* ---------- 🧲 đồ rơi, 🗝️ chìa khoá, 🎟️ vé cuối tuần ---------- */
function weekend410(){if(WR.wkTest!=null)return WR.wkTest;const d=new Date().getDay();return d===0||d===6}
(function(){const _k=killMob;killMob=function(m,silent,shared){if(!m||m.dead||silent||shared)return _k.apply(this,arguments);const cap=[],_r=armReward;armReward=r=>cap.push(r);try{_k.apply(this,arguments)}finally{armReward=_r}
  const K=m.K,r={coin:0,ore:0,cry:0};cap.forEach(q=>{_r({xp:q.xp||0,kills:q.kills||0,boss:q.boss||0});['coin','ore','cry'].forEach(k=>r[k]+=q[k]||0)});
  const key=K.boss?3:K.elite?(Math.random()<.5?1:0):Math.random()<.07?1:0,tix=weekend410()?(K.boss?10:Math.random()<.35?1:0):0;r.key=key;r.tix=tix;if(m.dg)WR.dg&&WR.dg.kill++;if(m.td)WR.td&&WR.td.kill++;
  loot410(m.x,m.z,r)}})();
function loot410(x,z,r){if(!W.ready)return;const es=[];if(r.coin)es.push('🪙');if(r.ore)es.push('🔩');if(r.cry)es.push('✨');if(r.key)es.push('🗝️');if(r.tix)es.push('🎟️');if(!es.length)return;const g=new THREE.Group();g.userData.dyn=1;
  es.forEach((e,i)=>{const s=emojiSprite(e,.42);s.position.set((i-(es.length-1)/2)*.32,0,0);g.add(s)});g.position.set(x,.5,z);W.scene.add(g);WR.loot.push({g,x,z,r,t:0,fly:0});if(r.key)floatTxt(x,2.2,z,'🗝️ Rơi chìa khoá!','#ffd166')}
function magR410(){let R=2.4+(wr().mag?3.6:0);if(WRO.pet&&W.pets&&W.pets.size)R+=1.4;return R}
function lootGive410(L){const r=L.r;armReward({coin:r.coin||0,ore:r.ore||0,cry:r.cry||0});if(r.key||r.tix){const c=wr();wrSet({key:(c.key||0)+(r.key||0),tix:(c.tix||0)+(r.tix||0)});if(r.key)toast(`🗝️ +${r.key} chìa khoá — mở 🎁 Rương vũ khí trong ⚔️ Trung tâm chiến đấu`);if(r.tix)hint410('tix','🎪 Cuối tuần: hạ quái rơi 🎟️ vé — đổi quà trong ⚔️ Trung tâm chiến đấu')}try{tone(1200,.05,'sine',.03)}catch(e){}}
W.ticks.push(dt=>{if(!WR.loot.length||!LV.me)return;const me=LV.me,R=magR410();for(let i=WR.loot.length-1;i>=0;i--){const L=WR.loot[i];L.t+=dt;const d=Math.hypot(me.x-L.x,me.z-L.z);if(!L.fly&&(d<R||L.t>14||d>45))L.fly=1;
  if(L.fly){if(d>45){lootGive410(L);W.scene.remove(L.g);WR.loot.splice(i,1);continue}const s=Math.min(1,dt*(6+L.t));L.x+=(me.x-L.x)*s;L.z+=(me.z-L.z)*s;if(d<.6){lootGive410(L);W.scene.remove(L.g);WR.loot.splice(i,1);continue}}
  L.g.position.set(L.x,(me.y||0)*(L.fly?1:0)+.5+Math.abs(Math.sin(L.t*4))*.2,L.z)}});

/* ---------- 🎁 rương vũ khí ---------- */
function chestRoll410(){const own=armsOf(S.me).own,W8={c:5,r:3,e:1.5,l:.6},pool=ARMS.filter(a=>!own[a.id]&&a.r!=='d');const r=Math.random();
  if(r<.1&&pool.length){let t=pool.reduce((a,b)=>a+W8[b.r],0)*Math.random();for(const a of pool){t-=W8[a.r];if(t<=0)return {w:a.id}}return {w:pool[0].id}}
  if(r<.5)return {coin:150+Math.floor(Math.random()*250)};if(r<.75)return {ore:5+Math.floor(Math.random()*8)};if(r<.9)return {cry:2+Math.floor(Math.random()*3)};return {gem:2+Math.floor(Math.random()*4)}}
function openChest410(){const k=wr().key||0;if(k<1){toast('🗝️ Chưa có chìa — hạ quái để nhặt (quái tinh anh & boss rơi nhiều hơn)');return}wrSet({key:k-1});const g=chestRoll410();let msg='';
  if(g.w){setArms({own:{[g.w]:{}}});const A=armDef(g.w);msg=`${A.e} <b>${esc(A.n)}</b> <span style="color:${RAR[A.r][1]}">(${RAR[A.r][0]})</span> — vũ khí mới!`;fireworks(2)}
  else if(g.coin){addCoins(g.coin);msg=`🪙 <b>+${g.coin}</b> xu`}else if(g.ore){const a=armsOf(S.me);setArms({ore:a.ore+g.ore});msg=`🔩 <b>+${g.ore}</b> quặng`}else if(g.cry){const a=armsOf(S.me);setArms({cry:a.cry+g.cry});msg=`✨ <b>+${g.cry}</b> tinh thể`}else{setState({gems:(S.state.gems||0)+g.gem},{silent:true});renderTop();msg=`💎 <b>+${g.gem}</b> kim cương`}
  openSheet('🎁 Rương vũ khí',`<div class="ch410"><div class="bx">🎁</div><div class="rs" hidden>${msg}</div></div><p class="mu sm" style="margin:0;text-align:center">Còn 🗝️ ${k-1} chìa · 10% ra vũ khí chưa có</p><div class="ixg"><button class="btn" id="chAg" ${k-1<1?'disabled':''}>🎁 Mở tiếp</button><button class="btn ghost" id="chHub">⚔️ Trung tâm chiến đấu</button></div>`,b=>{
    sfx('tap');setTimeout(()=>{const x=b.querySelector('.bx');if(x)x.textContent='✨';const r=b.querySelector('.rs');if(r){r.hidden=false;sfx('coin');haptic(20)}},900);b.querySelector('#chAg').onclick=()=>openChest410();b.querySelector('#chHub').onclick=()=>openHub410()})}

/* ---------- 🪓 chặt cây · ⛏️ đập đá ---------- */
function nodesBuild410(){if(WR.nodes||!W.ready)return;WR.nodes=[];const r=seeded(4410),spots=[];const tryAt=(cx,cz,n,k)=>{let i=0;while(spots.filter(s=>s.k===k&&s.c===cx).length<n&&i<200){i++;const x=cx+(r()-.5)*16,z=cz+(r()-.5)*16;if(typeof cgFree49==='function'&&!cgFree49(x,z))continue;if(spots.some(s=>Math.hypot(s.x-x,s.z-z)<3))continue;spots.push({x:+x.toFixed(1),z:+z.toFixed(1),k,c:cx})}};
  tryAt(-24,-20,6,'tree');tryAt(-30,4,3,'tree');tryAt(30,-22,5,'rock');tryAt(38,10,2,'rock');
  spots.forEach((s,i)=>{const g=new THREE.Group();g.position.set(s.x,groundY(s.x,s.z,0),s.z);g.userData.dyn=1;if(s.k==='tree'){mesh(cyl(.18,.24,1.3,8),'#7f5539',0,.65,0,g);const f=mesh(cone(1,1.9,9),'#2d6a4f',0,2.1,0,g);mesh(cone(.75,1.4,9),'#40916c',0,2.9,0,g);g.userData.top=f}
    else{const m=mesh(new THREE.DodecahedronGeometry(.8,0),'#8d99ae',0,.55,0,g);m.scale.set(1.2,.8,1);mesh(new THREE.DodecahedronGeometry(.45,0),'#6c757d',.7,.3,.3,g);[0,1,2].forEach(j=>mesh(new THREE.OctahedronGeometry(.13,0),'#4cc9f0',(j-1)*.35,.95,.55,g))}
    W.scene.add(g);WR.nodes.push({...s,i,g,cut:0,busy:0});W.circles.push({x:s.x,z:s.z,r:s.k==='tree'?.4:.9,fl:0})})}
function nodeHit410(n){const me=LV.me;if(n.busy||n.cut>Date.now())return;if(me.act==='car'){toast('🚗 Xuống xe đã');return}if(me.act)standUp();n.busy=1;me.ry=Math.atan2(n.x-me.x,n.z-me.z);let k=0;
  const hit=()=>{CB.swing=.26;try{noise(.06,n.k==='tree'?900:2400,'bandpass',.05)}catch(e){}puff(n.x,1,n.z,n.k==='tree'?'🍂':'🪨',2,.35);n.g.rotation.z=(k%2?.05:-.05);if(++k<3){setTimeout(hit,380);return}
    n.g.rotation.z=0;n.busy=0;n.cut=Date.now()+180e3;n.g.scale.setScalar(.35);if(n.k==='tree'){const w=2+Math.floor(Math.random()*3);wrAdd('wood',w);floatTxt(n.x,2,n.z,`+${w}🪵 gỗ`,'#d4a373')}else{const o=1+Math.floor(Math.random()*3),c=Math.random()<.15?1:0;const a=armsOf(S.me);setArms({ore:a.ore+o,cry:a.cry+c});floatTxt(n.x,2,n.z,`+${o}🔩${c?' +1✨':''}`,'#bde0fe')}
    sfx('coin');hint410('wood','🪵 Gỗ dùng để xây 🧱 rào, tháp canh, bẫy — mở ⚔️ Trung tâm chiến đấu → Xây phòng thủ')};hit()}
W.extraInter=W.extraInter||[];W.extraInter.push(()=>{if(!WR.nodes||!LV.me||LV.me.fl)return[];const me=LV.me,now=Date.now(),R=[];WR.nodes.forEach(n=>{if(Math.abs(n.x-me.x)>4||Math.abs(n.z-me.z)>4)return;if(n.cut>now)return;R.push({id:'nd410_'+n.i,x:n.x,z:n.z,fl:0,r:2.4,label:()=>n.k==='tree'?'🪓 Chặt cây lấy gỗ':'⛏️ Đập đá lấy quặng',icon:n.k==='tree'?'🪓':'⛏️',act:()=>nodeHit410(n)})});return R});
W.ticks.push(()=>{if(!W.ready)return;if(!WR.nodes&&W.t>3)nodesBuild410();if(!WR.nodes)return;const now=Date.now();WR.nodes.forEach(n=>{if(n.cut&&n.cut<=now){n.cut=0;n.g.scale.setScalar(1)}})});

/* ---------- 🎃 quái theo mùa + 👑 pha lê khiên ---------- */
Object.assign(MOBK,{pumpkin:{n:'Bí ngô ma',e:'🎃',hp:45,sp:1.5,dm:6,xp:7,coin:14,sz:.9,col:'#f77f00',base:'slime',spr:'🎃'},snowman:{n:'Người tuyết quậy',e:'⛄',hp:60,sp:1.2,dm:7,xp:8,coin:15,sz:1,col:'#f8f9fa',base:'ghost',spr:'⛄'},
  lion:{n:'Lân tinh nghịch',e:'🦁',hp:70,sp:2,dm:8,xp:9,coin:18,sz:1,col:'#d00000',base:'boar',spr:'🦁'},crys410:{n:'Pha lê khiên',e:'💠',hp:160,sp:0,dm:0,xp:10,coin:10,sz:1,col:'#4cc9f0',base:'slime',crys:1}});
function season410(){if(WR.seasonTest)return WR.seasonTest;const d=new Date(),m=d.getMonth()+1,x=d.getDate();if((m===10&&x>=15)||(m===11&&x<=5))return 'pumpkin';if(m===12||(m===1&&x<=10))return 'snowman';if((m===1&&x>=20)||(m===2&&x<=25))return 'lion';return ''}
(function(){const _mk=makeMob;makeMob=function(k){const K=MOBK[k];if(!K||!K.base)return _mk.apply(this,arguments);const o=_mk(K.base),b=o.userData.b,bc=new THREE.Color(MOBK[K.base].col).getHex();
  if(K.crys){b.children.slice().forEach(c=>b.remove(c));const cm=new THREE.Mesh(new THREE.OctahedronGeometry(.55,0),new THREE.MeshPhongMaterial({color:'#4cc9f0',emissive:'#1b6ca8',shininess:90,transparent:true,opacity:.9}));cm.position.y=1;cm.scale.y=1.6;b.add(cm);o.userData.cm=cm}
  else{b.traverse(x=>{if(x.isMesh&&x.material&&x.material.color&&x.material.color.getHex()===bc){x.material=x.material.clone();x.material.color.set(K.col)}});const s=emojiSprite(K.spr,.9*K.sz);s.position.y=K.base==='ghost'?1.15:K.base==='boar'?.95:.75;b.add(s)}return o}})();
(function(){const _k=mobKind;mobKind=function(){const s=season410();if(s&&Math.random()<.3){hint410('season_'+s,`${MOBK[s].e} Quái theo mùa đã xuất hiện: ${MOBK[s].n} — hạ chúng nhận thêm xu!`);return s}return _k.apply(this,arguments)}})();

/* ---------- 📈 quái mạnh dần theo cấp ---------- */
(function(){const _s=spawnMob;spawnMob=function(k){const m=_s.apply(this,arguments);if(m&&!m.K.crys){const mul=Math.min(3,1+.08*(avgLv410()-1));m.hp*=mul;m.max*=mul;m.lv=Math.round(avgLv410())}return m}})();
(function(){const _p=plHurt;plHurt=function(d,src){let f=src?1:Math.min(1.8,1+.04*(avgLv410()-1));if(WR.dg&&!src)f*=1+.12*(WR.dg.f-1);return _p.call(this,d*f,src)}})();

/* ---------- 🛡️ chặn sát thương khi boss có khiên ---------- */
(function(){const _d=mobDamage;mobDamage=function(m,d,o){if(m&&m.shield){if(!m.shT||W.t-m.shT>.6){m.shT=W.t;floatTxt(m.x,3.4,m.z,'🛡️ Khiên! Phá 💠 pha lê','#4cc9f0')}return}return _d.apply(this,arguments)}})();

/* ---------- sinh quái tuỳ chỗ (hầm ngục) ---------- */
function spawnAt410(k,x,z,mul){const K=MOBK[k],o=makeMob(k);o.position.set(x,0,z);W.scene.add(o);const hp=K.hp*mul;const m={id:'m'+(++MOB.n),k,K,o,x,z,y:0,hp,max:hp,dead:0,goal:null,tg:null,atkT:1,stun:.6,slow:0,burn:0,ph:Math.random()*6,far:0,kb:null};MOB.list.push(m);return m}

/* ---------- 🏰 hầm ngục ---------- */
const DG410={x:1500,z:600,h:15};
function inDG410(x,z){return Math.abs(x-DG410.x)<DG410.h+1&&Math.abs(z-DG410.z)<DG410.h+1}
(function(){const _o=ok48;ok48=function(x,z){return inDG410(x,z)||_o.apply(this,arguments)}})();
(function(){const _g=groundY;groundY=function(x,z,fl){if(!fl&&inDG410(x,z))return 0;return _g.apply(this,arguments)}})();
(function(){const _d=dayLight;dayLight=function(){_d.apply(this,arguments);if(WR.dg&&W.scene){W.scene.background=new THREE.Color(WR.dg.bg||'#140f1c');if(W.scene.fog){W.scene.fog.color.set(WR.dg.bg||'#140f1c');W.scene.fog.near=12;W.scene.fog.far=46}}}})();
function dgBuild410(){if(WR.dgG)return;const g=new THREE.Group(),X=DG410.x,Z=DG410.z,H=DG410.h;g.position.set(X,0,Z);
  const tex=canvasPat(256,256,(x,w,h)=>{x.fillStyle='#3d3545';x.fillRect(0,0,w,h);for(let i=0;i<8;i++)for(let j=0;j<8;j++){x.fillStyle=(i+j)%2?'#463d50':'#38303f';x.fillRect(i*32+1,j*32+1,30,30)}});tex.repeat.set(4,4);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(H*2,H*2),new THREE.MeshLambertMaterial({map:tex}));fl.rotation.x=-Math.PI/2;fl.position.y=.01;fl.receiveShadow=true;g.add(fl);
  [[0,-H,H*2,.8],[0,H,H*2,.8],[-H,0,.8,H*2],[H,0,.8,H*2]].forEach(([x,z,w,d])=>mesh(rbox(w,4,d,.1,1),'#2b2433',x,2,z,g));
  [[-H,-H],[H,-H],[-H,H],[H,H],[-7,-7],[7,-7],[-7,7],[7,7]].forEach(([x,z],i)=>{mesh(rbox(1.2,4.4,1.2,.1,1),'#4a3f57',x,2.2,z,g);if(i>=4)W.circles.push({x:X+x,z:Z+z,r:.85,fl:0});const f=emojiSprite('🔥',.7);f.position.set(x+(x<0?.75:-.75),3,z);g.add(f)});
  const gl=new THREE.Mesh(new THREE.CircleGeometry(1.6,24),new THREE.MeshBasicMaterial({color:'#c77dff',transparent:true,opacity:.6,depthWrite:false}));gl.rotation.x=-Math.PI/2;gl.position.set(0,.03,H-2.2);g.add(gl);const gt=textSprite('🚪 Lối ra',{h:.4});gt.position.set(0,2.4,H-2.2);g.add(gt);
  const st=new THREE.Mesh(new THREE.CircleGeometry(1.4,24),new THREE.MeshBasicMaterial({color:'#ffd166',transparent:true,opacity:.75,depthWrite:false}));st.rotation.x=-Math.PI/2;st.position.set(0,.04,-H+2.5);st.visible=false;g.add(st);const sl=textSprite('⬇️ Xuống tầng',{h:.4});sl.position.set(0,2.4,-H+2.5);sl.visible=false;g.add(sl);g.userData.st=[st,sl];
  W.scene.add(g);WR.dgG=g;[[-H,-H,H,-H],[H,-H,H,H],[H,H,-H,H],[-H,H,-H,-H]].forEach(([a,b,c,d])=>W.walls.push({x1:X+a,z1:Z+b,x2:X+c,z2:Z+d,fl:0}))}
const DGPOOL=[['slime','spider'],['slime','spider','boar'],['spider','boar','zombie'],['boar','zombie','ghost','bat'],['zombie','ghost','bat','golem']];
function dgEnter410(){need3D(()=>{const me=LV.me;if(WR.dg)return;if(me.act==='car')try{exitCar()}catch(e){}if(me.act)try{standUp()}catch(e){}if(typeof W48!=='undefined'&&W48.inK)try{inLeft48()}catch(e){}if(WR.td){toast('🛡️ Đang thủ thành — xong rồi hẵng vào hầm ngục');return}
    dgBuild410();WR.dg={f:1,ret:{x:me.x,z:me.z,fl:me.fl||0},st:'go',kill:0,t:0,bg:'#140f1c',earn:{coin:0}};me.fl=0;me.x=DG410.x;me.z=DG410.z+DG410.h-4;me.y=0;me.ry=Math.PI;W.target=null;W.yaw=0;livePublish3D(true);try{dayLight()}catch(e){}sfx('open');
    toast('🏰 Hầm ngục tầng 1 — hạ hết quái để mở lối xuống tầng sâu hơn. Đứng vào 🚪 vòng tím để thoát');dgFloor410()})()}
function dgFloor410(){const D=WR.dg;if(!D)return;const f=D.f,pool=DGPOOL[Math.min(DGPOOL.length-1,f-1)],n=Math.min(12,3+f),mul=(1+.25*(f-1))*Math.min(3,1+.08*(avgLv410()-1));D.st='wave';D.kill=0;D.sp=0;D.need=n+(f%5===0?1:0);D.bg=['#140f1c','#0f1a1c','#1c0f10','#10101c','#1a1408'][(f-1)%5];try{dayLight()}catch(e){}
  WR.dgG.userData.st.forEach(o=>o.visible=false);for(let i=0;i<n;i++)setTimeout(()=>{if(WR.dg!==D)return;const a=Math.random()*6.28,r=5+Math.random()*7;const m=spawnAt410(pool[Math.floor(Math.random()*pool.length)],DG410.x+Math.cos(a)*r,DG410.z-3+Math.sin(a)*r*.7,mul);m.dg=1;D.sp++},i*(i<n/2?250:700));
  if(f%5===0)setTimeout(()=>{if(WR.dg!==D)return;const m=spawnAt410('boss',DG410.x,DG410.z-8,.3+.08*f);m.dg=1;D.sp++;toast(`👹 Trùm tầng ${f} xuất hiện!`);sfx('fanfare')},2500);floatTxt(LV.me.x,2.6,LV.me.z,`🏰 Tầng ${f}`,'#c77dff',1)}
function dgExit410(lost){const D=WR.dg;if(!D)return;WR.dg=null;dgHud410();MOB.list.filter(m=>m.dg).forEach(m=>killMob(m,1));const me=LV.me;if(!lost){me.fl=D.ret.fl;me.x=D.ret.x;me.z=D.ret.z;me.y=groundY(me.x,me.z,me.fl);W.target=null;livePublish3D(true)}try{dayLight()}catch(e){}
  const best=((S.state.dg410||{}).best||{})[S.me]||0,reach=D.f-(D.st==='clear'?0:1);if(reach>best)setState({dg410:{best:{[S.me]:reach}}},{silent:true});toast(lost?`😵 Gục ở tầng ${D.f} — hồi sức ở nhà nhé. Kỷ lục: tầng ${Math.max(best,reach)}`:`🏰 Rời hầm ngục · vượt ${reach} tầng${reach>best?' · 🏆 kỷ lục mới!':''}`)}
W.ticks.push(dt=>{const D=WR.dg;if(!D||!LV.me)return;const me=LV.me;if(CB.dead){dgExit410(true);return}if(!inDG410(me.x,me.z)||me.fl){dgExit410(true);return}D.t+=dt;
  MOB.list.forEach(m=>{if(m.dg){if(!m.tg||m.tg.id!=='dg')m.tg={id:'dg',n:'',x:me.x,z:me.z,hp:1e6};m.tg.x=me.x;m.tg.z=me.z;m.tg.hp=1e6}});
  if(D.st==='wave'&&D.sp>=D.need&&!MOB.list.some(m=>m.dg)){D.st='clear';const f=D.f,c=40+20*f;addCoins(c);const a=armsOf(S.me);setArms({ore:a.ore+f,cry:a.cry+(f%2===0?1:0)});if(f%3===0)wrAdd('key',1);
    WR.dgG.userData.st.forEach(o=>o.visible=true);sfx('fanfare');toast(`✅ Xong tầng ${f}! +${c}🪙 +${f}🔩${f%3===0?' +1🗝️':''} — đứng vào vòng vàng ⬇️ để xuống tầng ${f+1}`);try{questProg('game')}catch(e){}}
  const lx=me.x-DG410.x,lz=me.z-DG410.z;if(D.st==='clear'&&Math.hypot(lx,lz+DG410.h-2.5)<1.3){D.f++;me.z=DG410.z+DG410.h-4;me.x=DG410.x;W.target=null;sfx('open');dgFloor410()}
  if(D.t>2&&Math.hypot(lx,lz-(DG410.h-2.2))<1.2&&!D.leaving){D.leaving=1;dgExit410()}if(Math.hypot(lx,lz-(DG410.h-2.2))>2)D.leaving=0;dgHud410()});
function dgHud410(){const w=W.wrap;if(!w)return;let el=w.querySelector('#dg410');const D=WR.dg;if(!D){if(el)el.remove();return}if(!el){el=document.createElement('div');el.id='dg410';el.className='hw48 war410h';w.appendChild(el);el.addEventListener('click',e=>{if(e.target.closest('[data-x]'))dgExit410()})}
  const left=MOB.list.filter(m=>m.dg).length,t=`<span class="sp">🏰 <b>${D.f}</b></span><span class="nx">${D.st==='clear'?'✅ Xong — vào vòng vàng ⬇️':`👹 còn ${left+(D.need-D.sp)} quái`}</span><button data-x aria-label="Rời hầm ngục">🚪</button>`;if(el.innerHTML!==t)el.innerHTML=t}
W.extraInter.push(()=>{const me=LV.me;if(!me||me.fl||!WR.dgP)return[];const p=WR.dgP;if(Math.abs(p.x-me.x)>5||Math.abs(p.z-me.z)>5)return[];return [{id:'dg410',x:p.x,z:p.z,fl:0,r:2.6,label:()=>'🏰 Vào hầm ngục',icon:'🏰',act:dgEnter410}]});
W.ticks.push(()=>{if(WR.dgP||!W.ready||W.t<4)return;const C=[[-20,-6],[-18,-12],[-26,-4],[-14,-16]];for(const [x,z] of C){if(typeof cgFree49==='function'&&!cgFree49(x,z))continue;WR.dgP={x,z};const g=new THREE.Group();g.position.set(x,groundY(x,z,0),z);g.userData.dyn=1;
  mesh(rbox(.5,3,.5,.08,1),'#4a3f57',-1.1,1.5,0,g);mesh(rbox(.5,3,.5,.08,1),'#4a3f57',1.1,1.5,0,g);mesh(rbox(2.8,.5,.6,.08,1),'#2b2433',0,3.1,0,g);const pm=new THREE.Mesh(new THREE.PlaneGeometry(1.7,2.7),new THREE.MeshBasicMaterial({color:'#7b2cbf',transparent:true,opacity:.75,side:THREE.DoubleSide}));pm.position.y=1.4;g.add(pm);
  const t=textSprite('🏰 Hầm ngục',{h:.36});t.position.y=3.8;g.add(t);W.scene.add(g);W.circles.push({x:x-1.1,z,r:.35,fl:0},{x:x+1.1,z,r:.35,fl:0});break}if(!WR.dgP)WR.dgP={x:-9999,z:-9999}});

/* ---------- 🛡️ thủ thành ---------- */
const TD410={x:-2.25,z:12,hp:300};
function tdStart410(){need3D(()=>{const me=LV.me;if(WR.td||WR.dg)return;if(mobDen&&mobDen()==='off'){toast('👹 Đang tắt quái — bật lại trong ⋯ → Quái vật để thủ thành');return}if(me.act==='car')try{exitCar()}catch(e){}
    if(Math.hypot(me.x-TD410.x,me.z-TD410.z)>25||me.fl){me.fl=0;me.x=TD410.x+2;me.z=TD410.z+3;me.y=0;W.target=null;livePublish3D(true)}
    const g=new THREE.Group();g.position.set(TD410.x,0,TD410.z);g.userData.dyn=1;const c=new THREE.Mesh(new THREE.OctahedronGeometry(.6,0),new THREE.MeshPhongMaterial({color:'#ff4d6d',emissive:'#7a0c2e',shininess:80}));c.position.y=1.5;c.scale.y=1.4;g.add(c);mesh(cyl(.7,.9,.5,10),'#e9ecef',0,.25,0,g);W.scene.add(g);
    WR.td={w:0,hp:TD410.hp,g,c,tgt:{id:'td',n:'Trái tim nhà',x:TD410.x,z:TD410.z,hp:1e6},st:'pause',t:3,kill:0};toast('🛡️ Thủ thành! Bảo vệ 💗 Trái tim nhà trước 5 đợt quái. Xây 🧱 rào, tháp canh, bẫy để hỗ trợ');sfx('fanfare')})()}
function tdWave410(){const T=WR.td;T.w++;T.st='wave';const n=3+T.w*2,pool=T.w<3?['slime','spider','boar']:['boar','zombie','spider','golem'];T.n=n+(T.w===5?1:0);T.sp=0;for(let i=0;i<n;i++)setTimeout(()=>{if(WR.td!==T)return;const m=spawnMob(pool[Math.floor(Math.random()*pool.length)],{x:TD410.x,z:TD410.z},16);if(m){m.td=1;m.tg=T.tgt;T.sp++}else T.n--},i*600);
  if(T.w===5)setTimeout(()=>{if(WR.td!==T)return;const m=spawnMob('golem',{x:TD410.x,z:TD410.z},18);if(m){m.td=1;m.tg=T.tgt;m.hp*=2;m.max*=2;T.sp++}else T.n--},1500);toast(`🛡️ Đợt ${T.w}/5 — ${n} quái đang kéo tới!`);try{tone(220,.3,'square',.05)}catch(e){}}
function tdEnd410(win){const T=WR.td;if(!T)return;WR.td=null;tdHud410();W.scene.remove(T.g);MOB.list.filter(m=>m.td).forEach(m=>{m.td=0;m.tg=null});
  if(win){const c=300+50*Math.round(avgLv410());addCoins(c);wrAdd('key',1);sfx('fanfare');fireworks(3);toast(`🏆 Giữ vững biệt thự qua 5 đợt! +${c}🪙 +1🗝️`);const b=((S.state.td410||{}).best||{})[S.me]||0;setState({td410:{best:{[S.me]:5},win:{[S.me]:(((S.state.td410||{}).win||{})[S.me]||0)+1}}},{silent:true})}
  else{toast(`💔 Trái tim nhà bị phá ở đợt ${T.w}… thử lại với nhiều tháp canh hơn nhé`);const b=((S.state.td410||{}).best||{})[S.me]||0;if(T.w-1>b)setState({td410:{best:{[S.me]:T.w-1}}},{silent:true})}}
W.ticks.push(dt=>{const T=WR.td;if(!T||!LV.me)return;T.c.rotation.y+=dt*1.5;T.c.position.y=1.5+Math.sin(W.t*2)*.12;
  MOB.list.forEach(m=>{if(m.td){m.tg=T.tgt}});const lost=1e6-T.tgt.hp;T.tgt.hp=1e6;if(lost>0){T.hp-=lost*.5;floatTxt(TD410.x,2.6,TD410.z,'-'+Math.round(lost*.5),'#ff4d6d');T.c.material.emissive.set('#ff0000');setTimeout(()=>T.c&&T.c.material.emissive.set('#7a0c2e'),150)}
  if(T.hp<=0){tdEnd410(false);return}
  if(T.st==='pause'){T.t-=dt;if(T.t<=0)tdWave410()}else if(T.st==='wave'&&T.w>0){const alive=MOB.list.filter(m=>m.td).length;if(alive===0&&T.sp>=T.n){if(T.w>=5){tdEnd410(true);return}T.st='pause';T.t=7;T.kill=0;addCoins(20*T.w);toast(`✅ Xong đợt ${T.w} · +${20*T.w}🪙 — đợt tiếp sau 7 giây`)}}tdHud410()});
function tdHud410(){const w=W.wrap;if(!w)return;let el=w.querySelector('#td410');const T=WR.td;if(!T){if(el)el.remove();return}if(!el){el=document.createElement('div');el.id='td410';el.className='hw48 war410h';w.appendChild(el);el.addEventListener('click',e=>{if(e.target.closest('[data-x]'))tdEnd410(false)})}
  const p=Math.max(0,T.hp/TD410.hp),t=`<span class="sp">🛡️ <b>${T.w}</b>/5</span><span class="nx">💗 <i class="hb410"><i style="width:${(p*100).toFixed(0)}%"></i></i> ${T.st==='pause'?`⏳ ${Math.ceil(T.t)}s`:`👹 ${MOB.list.filter(m=>m.td).length}`}</span><button data-x aria-label="Bỏ cuộc">✕</button>`;if(el.innerHTML!==t)el.innerHTML=t}

/* ---------- 👑 boss tuần ---------- */
function wbStart410(){need3D(()=>{const me=LV.me;if(WR.wb){toast('👑 Boss tuần đang ở đây rồi!');return}if(WR.dg||WR.td){toast('Xong thử thách hiện tại đã nhé');return}if(me.act==='car')try{exitCar()}catch(e){}
    if(me.fl||inHouseXZ(me.x,me.z)||Math.abs(me.x)>50||Math.abs(me.z)>50){me.fl=0;me.x=0;me.z=-28;me.y=0;W.target=null;livePublish3D(true)}
    const m=spawnMob('boss',me,9);if(!m){toast('Chỗ này chật quá — ra bãi trống thử lại');return}const hp=4000*Math.min(3,1+.1*(avgLv410()-1));m.hp=m.max=hp;m.wb=1;MOB.bossT=W.t;WR.wb={m,zt:3,ph:0,cr:[]};
    sfx('fanfare');shake410(.4,1);toast('👑 BOSS TUẦN: Quỷ Vương Bóng Đêm! Né vùng đỏ ⭕ — khi có 🛡️ khiên, phá 3 💠 pha lê trước');try{tone(60,1.2,'sawtooth',.07)}catch(e){}})()}
function wbZone410(x,z){const g=new THREE.Mesh(new THREE.CircleGeometry(2.2,28),new THREE.MeshBasicMaterial({color:'#ff2d55',transparent:true,opacity:.25,depthWrite:false}));g.rotation.x=-Math.PI/2;g.position.set(x,groundY(x,z,0)+.05,z);g.userData.dyn=1;W.scene.add(g);WR.zones.push({g,x,z,t:1.6})}
W.ticks.push(dt=>{for(let i=WR.zones.length-1;i>=0;i--){const Z=WR.zones[i];Z.t-=dt;Z.g.material.opacity=.25+(1.6-Z.t)/1.6*.45;if(Z.t<=0){W.scene.remove(Z.g);WR.zones.splice(i,1);puff(Z.x,.4,Z.z,'💥',4,.6);const me=LV.me;if(me&&Math.hypot(me.x-Z.x,me.z-Z.z)<2.2)plHurt(28,'zone')}}
  const B=WR.wb;if(!B||!LV.me)return;const m=B.m,me=LV.me;if(m.dead){WR.wb=null;B.cr.forEach(c=>!c.dead&&killMob(c,1));const wk=wkKey410(),done=((S.state.wb410||{})[wk]||{})[S.me];
    if(!done){setState({wb410:{[wk]:{[S.me]:Date.now()}}},{silent:true});addCoins(1500);wrAdd('key',3);const a=armsOf(S.me);setArms({cry:a.cry+10});setState({gems:(S.state.gems||0)+10},{silent:true});renderTop();toast('👑 Hạ Boss tuần! +1500🪙 +3🗝️ +10✨ +10💎');fireworks(5)}
    else{addCoins(200);toast('👑 Hạ Boss tuần lần nữa! +200🪙 (phần thưởng lớn đã nhận tuần này)')}return}
  if(Math.hypot(me.x-m.x,me.z-m.z)>60){killMob(m,1);WR.wb=null;B.cr.forEach(c=>!c.dead&&killMob(c,1));toast('👑 Boss tuần đã rút lui…');return}
  B.zt-=dt;if(B.zt<=0&&!m.stun){B.zt=m.shield?3.5:5;wbZone410(me.x,me.z);for(let i=0;i<2;i++){const a=Math.random()*6.28;wbZone410(me.x+Math.cos(a)*4,me.z+Math.sin(a)*4)}}
  const p=m.hp/m.max;if(!m.shield&&((B.ph===0&&p<.6)||(B.ph===1&&p<.25))){B.ph++;m.shield=1;B.cr=[0,1,2].map(i=>{const a=i/3*6.28;const c=spawnAt410('crys410',m.x+Math.cos(a)*7,m.z+Math.sin(a)*7,1+.1*(avgLv410()-1));c.wbc=1;return c});toast('🛡️ Boss dựng khiên! Phá 3 💠 pha lê quanh nó');sfx('open')}
  if(m.shield){B.cr.forEach(c=>{c.atkT=99;c.tg=null;if(c.o.userData.cm)c.o.userData.cm.rotation.y+=dt*2});if(B.cr.every(c=>c.dead)){m.shield=0;m.stun=3;toast('💥 Khiên vỡ! Boss choáng 3 giây — dồn sát thương!');shake410(.3,.5)}}});

/* ---------- 🧱 rào · tháp canh · bẫy · 🛏️ ổ thú cưng ---------- */
const DEF410={fence:{e:'🧱',n:'Hàng rào gỗ',c:{wood:4},d:'Chặn quái (và cả người) — dài 2,4 m'},tower:{e:'🗼',n:'Tháp canh',c:{wood:10,ore:5},d:'Tự bắn quái trong 9 m mỗi 1,4 giây'},trap:{e:'🪤',n:'Bẫy chông',c:{wood:3,ore:2},d:'Quái giẫm lên mất máu & bị chậm'},
  bed:{e:'🛏️',n:'Ổ thú cưng',c:{coin:150},d:'Đêm xuống, thú cưng về ổ ngủ khi bạn ở trong nhà',st:[['#ff8fab','Hồng'],['#4cc9f0','Xanh'],['#ffd166','Hoàng gia'],['#b08968','Gỗ mộc']]}};
function defL410(){return Object.entries((S.state||{}).def410||{}).filter(([k,v])=>v&&!v.del).map(([id,v])=>({id,...v}))}
function defPlace410(k,st){const me=LV.me,D=DEF410[k];if(!me)return;if(me.act==='car'){toast('🚗 Xuống xe đã');return}const inH=inHouseXZ(me.x,me.z)||me.fl>0;if(k!=='bed'&&(inH||me.fl)){toast('🧱 Xây ngoài trời nhé');return}if(k!=='bed'&&!ok48(me.x,me.z)){toast('Chỗ này không xây được');return}
  if(defL410().length>=30){toast('Tối đa 30 công trình — dỡ bớt cái cũ nhé');return}const w=wr(),a=armsOf(S.me);if((D.c.wood||0)>(w.wood||0)){toast(`🪵 Thiếu gỗ (cần ${D.c.wood}) — chặt cây ở rừng thông 🌲`);return}if((D.c.ore||0)>a.ore){toast(`🔩 Thiếu quặng (cần ${D.c.ore})`);return}if(D.c.coin&&!spend(D.c.coin))return;
  if(D.c.wood)wrAdd('wood',-D.c.wood);if(D.c.ore)setArms({ore:a.ore-D.c.ore});const dd=k==='fence'?1.6:1.3,x=me.x+Math.sin(me.ry)*dd,z=me.z+Math.cos(me.ry)*dd;
  setState({def410:{[uid()]:{k,x:+x.toFixed(2),z:+z.toFixed(2),ry:+me.ry.toFixed(2),fl:me.fl||0,by:S.me,st:st||0,t:Date.now()}}},{silent:true});sfx('coin');haptic(15);toast(`${D.e} Đã đặt ${D.n}`);defSync410(true)}
function defRemove410(id){const v=((S.state.def410||{})[id]);if(!v)return;setState({def410:{[id]:{del:1}}},{silent:true});const D=DEF410[v.k];if(D.c.wood)wrAdd('wood',Math.ceil(D.c.wood/2));toast(`🔨 Đã dỡ ${D.n}${D.c.wood?` · hoàn ${Math.ceil(D.c.wood/2)}🪵`:''}`);defSync410(true)}
function defSync410(force){const L=defL410(),key=JSON.stringify(L.map(d=>[d.id,d.x,d.z,d.ry,d.st]));if(!force&&key===WR.defKey)return;if(key===WR.defKey&&WR.defObjs.length===L.length)return;WR.defKey=key;
  WR.defObjs.forEach(o=>W.scene.remove(o));WR.defObjs=[];W.walls=W.walls.filter(w=>!w.d410);W.circles=W.circles.filter(c=>!c.d410);
  L.forEach(d=>{const g=new THREE.Group();g.position.set(d.x,groundY(d.x,d.z,d.fl||0),d.z);g.rotation.y=d.ry;g.userData.dyn=1;g.userData.d=d;
    if(d.k==='fence'){[-1.1,0,1.1].forEach(x=>mesh(rbox(.14,1,.14,.03,1),'#8b5a3c',x,.5,0,g));[.35,.75].forEach(y=>mesh(rbox(2.4,.12,.08,.02,1),'#b08968',0,y,0,g));const c=Math.cos(d.ry),s=Math.sin(d.ry);W.walls.push({x1:d.x-c*1.2,z1:d.z+s*1.2,x2:d.x+c*1.2,z2:d.z-s*1.2,fl:0,d410:1})}
    if(d.k==='tower'){[-.5,.5].forEach(x=>[-.5,.5].forEach(z=>mesh(rbox(.14,2.6,.14,.03,1),'#7f5539',x,1.3,z,g)));mesh(rbox(1.4,.14,1.4,.03,1),'#b08968',0,2.6,0,g);mesh(cone(1.05,.8,4),'#9d0208',0,3.4,0,g).rotation.y=Math.PI/4;const b=emojiSprite('🏹',.5);b.position.y=3;g.add(b);W.circles.push({x:d.x,z:d.z,r:.8,fl:0,d410:1})}
    if(d.k==='trap'){const p=mesh(cyl(.9,.9,.05,14),'#6c757d',0,.03,0,g);for(let i=0;i<7;i++){const a=i/7*6.28;mesh(cone(.08,.3,5),'#ced4da',Math.cos(a)*.5,.18,Math.sin(a)*.5,g)}mesh(cone(.08,.3,5),'#ced4da',0,.18,0,g)}
    if(d.k==='bed'){const c=(DEF410.bed.st[d.st]||DEF410.bed.st[0])[0];const r=mesh(new THREE.TorusGeometry(.42,.16,8,18),c,0,.14,0,g);r.rotation.x=Math.PI/2;mesh(cyl(.42,.42,.08,18),'#fff1e6',0,.08,0,g);const h=emojiSprite('🐾',.28);h.position.set(0,.45,-.35);g.add(h)}
    W.scene.add(g);WR.defObjs.push(g)})}
W.ticks.push(dt=>{if(!W.ready||!S.state)return;WR.defT=(WR.defT||0)+dt;if(WR.defT<.25)return;const step=WR.defT;WR.defT=0;defSync410();
  WR.defObjs.forEach(g=>{const d=g.userData.d;if(d.k==='tower'){g.userData.cd=(g.userData.cd||0)-step;if(g.userData.cd>0)return;let best=null,bd=9;MOB.list.forEach(m=>{if(m.dead||m.K.crys)return;const q=Math.hypot(m.x-d.x,m.z-d.z);if(q<bd){bd=q;best=m}});if(!best)return;g.userData.cd=1.4;
      const p=emojiSprite('➶',.35);p.position.set(d.x,3,d.z);W.scene.add(p);CB.pj.push({o:p,tg:best,tx:best.x,tz:best.z,t:0,st:{d:12+2*warLv(),c:10},A:{fx:''}})}
    if(d.k==='trap'){MOB.list.forEach(m=>{if(m.dead||m.K.fly||m.K.crys)return;if(Math.hypot(m.x-d.x,m.z-d.z)<1.1&&(!m.trT||W.t-m.trT>1)){m.trT=W.t;m.slow=2;mobDamage(m,15+warLv())}})}})});
W.extraInter.push(()=>{const me=LV.me;if(!me||!WR.defObjs.length)return[];const R=[];WR.defObjs.forEach(g=>{const d=g.userData.d;if((d.fl||0)!==(me.fl||0)||Math.abs(d.x-me.x)>3||Math.abs(d.z-me.z)>3)return;R.push({id:'df410_'+d.id,x:d.x,z:d.z,fl:d.fl||0,r:1.8,label:()=>`🔨 Dỡ ${DEF410[d.k].n}`,icon:'🔨',act:()=>defRemove410(d.id)})});return R});
function openBuild410(){const w=wr(),a=armsOf(S.me);openSheet('🧱 Xây phòng thủ & ổ thú cưng',`<p class="mu sm" style="margin:0">Đứng đúng chỗ, quay mặt về hướng muốn đặt rồi bấm. Có: 🪵 ${w.wood||0} gỗ · 🔩 ${a.ore} quặng · 🪙 ${fmtN(S.state.coins||0)}. Lại gần công trình để 🔨 dỡ (hoàn nửa gỗ).</p>
  <div class="ixg">${Object.entries(DEF410).map(([k,D])=>`<button class="btn ghost" data-bd="${k}"><b style="font-size:26px">${D.e}</b>${D.n}<small class="mu">${Object.entries(D.c).map(([q,v])=>`${v}${{wood:'🪵',ore:'🔩',coin:'🪙'}[q]}`).join(' ')}</small></button>`).join('')}</div>
  <div id="bdSt" hidden><b class="sm">Màu ổ:</b> <div class="row" style="gap:6px">${DEF410.bed.st.map(([c,n],i)=>`<button class="chip" data-bs="${i}"><span style="color:${c}">●</span> ${n}</button>`).join('')}</div></div><p class="mu sm" style="margin:0">Đang có ${defL410().length}/30 công trình.</p>`,b=>{
  b.querySelectorAll('[data-bd]').forEach(x=>x.onclick=()=>{const k=x.dataset.bd;if(k==='bed'){b.querySelector('#bdSt').hidden=false;return}closeSheet();need3D(()=>defPlace410(k))()});b.querySelectorAll('[data-bs]').forEach(x=>x.onclick=()=>{closeSheet();need3D(()=>defPlace410('bed',+x.dataset.bs))()})})}

/* ---------- 🐾 thú cưng đánh quái · 🦮 làm trò · 🛏️ ngủ ổ ---------- */
const TRK410={sit:['🐾','Ngồi'],paw:['🤝','Bắt tay'],roll:['🔄','Lăn tròn'],jump:['🦘','Nhảy cao'],spin:['💫','Quay vòng']};
function trLv410(id,k){return Math.min(5,((((S.state||{}).petTr410||{})[id]||{})[k]||0))}
(function(){const _s=stepPets3D;stepPets3D=function(dt){_s.apply(this,arguments);if(!W.pets||!S.state)return;const now=Date.now(),tr=(S.state.trick410)||{},beds=WR.defObjs.filter(g=>g.userData.d.k==='bed'),night=W.isNight;let bi=0;
  W.pets.forEach((o,id)=>{const p=(S.state.pets||[]).find(q=>q.id===id);if(!p)return;const own=(p.by===partner()&&LV.ptPrev)?LV.pt:LV.me;
    if(night&&beds.length&&own&&(inHouseXZ(own.x,own.z)||own.fl>0)){const g=beds[bi++%beds.length],d=g.userData.d;o.position.set(d.x+(bi>beds.length?.3:0),g.position.y+.12,d.z);o.rotation.set(0,d.ry,0);o.userData.fl=d.fl||0;o.visible=true;if(!o.userData.zz){const z=emojiSprite('💤',.3);z.position.y=.9;o.add(z);o.userData.zz=z}o.userData.zz.visible=true;o.userData.zz.position.y=.9+Math.sin(W.t*2)*.08;return}
    if(o.userData.zz)o.userData.zz.visible=false;const T=tr[id];if(T&&now-T.t<1800){const k=(now-T.t)/1800;o.rotation.z=0;if(T.k==='sit')o.scale.y=o.scale.x*.72;if(T.k==='roll')o.rotation.z=k*Math.PI*2;if(T.k==='jump')o.position.y+=Math.sin(k*Math.PI)*.9;if(T.k==='spin')o.rotation.y=k*Math.PI*4;if(T.k==='paw')o.rotation.x=-Math.sin(k*Math.PI*3)*.25}
    else{if(o.rotation.z)o.rotation.z=0;if(o.rotation.x)o.rotation.x=0;if(o.scale.y!==o.scale.x)o.scale.y=o.scale.x}
    if(o.userData.hop>0){o.userData.hop-=dt;o.position.y+=Math.sin(o.userData.hop/.3*Math.PI)*.35}})}})();
W.ticks.push(dt=>{if(!WRO.pet||!W.pets||!W.pets.size||!LV.me||CB.dead)return;WR.petT+=dt;if(WR.petT<1.2)return;WR.petT=0;const me=LV.me;
  W.pets.forEach((o,id)=>{const p=(S.state.pets||[]).find(q=>q.id===id);if(!p||(p.by===partner()&&LV.ptPrev))return;let best=null,bd=5;MOB.list.forEach(m=>{if(m.dead||m.K.crys)return;const d=Math.hypot(m.x-o.position.x,m.z-o.position.z);if(d<bd&&Math.hypot(m.x-me.x,m.z-me.z)<12){bd=d;best=m}});if(!best)return;
    o.rotation.y=Math.atan2(best.x-o.position.x,best.z-o.position.z);o.userData.hop=.3;puff(best.x,.8,best.z,'🐾',1,.35);mobDamage(best,(3+(p.lvl||1)*1.5)*(p.k==='dragon'?3:1));hint410('petfight','🐾 Thú cưng đang hỗ trợ đánh quái và giúp nhặt đồ xa hơn! (tắt được trong ⚔️ Trung tâm chiến đấu)')})});
function openTrain410(){const P=(S.state.pets||[]);if(!P.length){toast('Chưa có thú cưng — nhận nuôi ở tab 🐾');return}const sel=WR.trSel&&P.find(p=>p.id===WR.trSel)?WR.trSel:P[0].id,p=P.find(q=>q.id===sel);
  openSheet('🦮 Huấn luyện thú cưng',`<div class="row" style="gap:6px;flex-wrap:wrap">${P.map(q=>`<button class="chip ${q.id===sel?'on':''}" data-tp="${q.id}">${petE49(q.k)} ${esc(q.name)}</button>`).join('')}</div>
    <p class="mu sm" style="margin:0">Bấm <b>Dạy</b> để tập (thành công +1 bậc, tối đa 5). Bậc càng cao càng dễ làm đúng. Bấm <b>Biểu diễn</b> — ${esc(nm(partner()))} cũng thấy bé làm trò trong thế giới 3D.</p>
    <div class="pm49l">${Object.entries(TRK410).map(([k,[e,n]])=>{const L=trLv410(sel,k);return `<div class="pm49r"><span class="e">${e}</span><div class="sp"><b>${n}</b><div class="mu sm">${'★'.repeat(L)}${'☆'.repeat(5-L)}</div></div><button class="btn sm ghost" data-tt="${k}" ${L>=5?'disabled':''}>Dạy</button><button class="btn sm" data-tv="${k}" ${L<1?'disabled':''}>Biểu diễn</button></div>`}).join('')}</div>`,b=>{
    b.querySelectorAll('[data-tp]').forEach(x=>x.onclick=()=>{WR.trSel=x.dataset.tp;openTrain410()});
    b.querySelectorAll('[data-tt]').forEach(x=>x.onclick=()=>{const k=x.dataset.tt,L=trLv410(sel,k),ok=Math.random()<.45+.1*L;if(ok){setState({petTr410:{[sel]:{[k]:L+1}}},{silent:true});sfx('coin');toast(`🎉 ${p.name} học được ${TRK410[k][1]} bậc ${L+1}!`);if(onceDay('tr410_'+sel,()=>{}))try{updPet(sel,q=>{q.joy+=8;q.xp+=10})}catch(e){}}else{sfx('tap');toast(`🙈 ${p.name} chưa làm được — thử lại nhé`)}setTimeout(openTrain410,250)});
    b.querySelectorAll('[data-tv]').forEach(x=>x.onclick=()=>{const k=x.dataset.tv,L=trLv410(sel,k);if(Math.random()>.5+.1*L){toast(`😹 ${p.name} lười biếng nằm ườn…`);return}setState({trick410:{[sel]:{k,t:Date.now()}}},{silent:true});closeSheet();toast(`${TRK410[k][0]} ${p.name} biểu diễn ${TRK410[k][1]}!`);sfx('love')})})}

/* ---------- ⚔️ đấu tập ---------- */
function sp410(){return (S.state||{}).sp410||null}
function spInvite410(){if(!LV.ptPrev||!ptOn(LV.ptPrev)){toast(`⚪ ${nm(partner())} chưa online — rủ người ấy vào nhà trước nhé`);return}need3D(()=>{setState({sp410:{id:uid(),by:S.me,to:partner(),st:'inv',at:Date.now(),hp:{A:100,B:100},r:{A:0,B:0},rd:0}});toast(`⚔️ Đã rủ ${nm(partner())} đấu tập — chờ nhận lời…`)})()}
function spBanner410(s){document.querySelectorAll('.cg49i.sp').forEach(x=>x.remove());const b=document.createElement('div');b.className='cg49i sp';b.innerHTML=`<div class="e">⚔️</div><div class="t"><b>${esc(charLabel(s.by))} rủ bạn đấu tập</b><small>Thân thiện, không mất gì · thắng 2 hiệp trước là thắng</small></div><div class="r"><button class="btn" data-ci="y">⚔️ Chơi</button><button class="btn ghost" data-ci="n">Để sau</button></div>`;document.body.appendChild(b);
  b.querySelector('[data-ci="y"]').onclick=()=>{b.remove();need3D(()=>{try{tpPt49()}catch(e){}setState({sp410:{st:'run',go:Date.now()}})})()};b.querySelector('[data-ci="n"]').onclick=()=>{b.remove();setState({sp410:{st:'no'}})};sfx('msg');setTimeout(()=>b.remove(),60000)}
function spHit410(ak){const s=sp410();if(!s||s.st!=='run'||!WR.spGo||!LV.me)return;const me=LV.me;if(Math.hypot(me.x-ak.x,me.z-ak.z)>2.2)return;const cr=Math.random()<.2,d=Math.round((8+Math.random()*6)*(cr?1.8:1));WR.spHp=Math.max(0,WR.spHp-d);floatTxt(me.x,me.y+2.2,me.z,(cr?'💥':'')+'-'+d,'#c77dff',cr);haptic(15);
  if(WR.spHp<=0){const pt=partner(),r={...(s.r||{})};r[pt]=(r[pt]||0)+1;const end=r[pt]>=2;const p={r,rd:(s.rd||0)+1,hp:{[S.me]:100}};if(end){p.st='end';p.win=pt;const W2=S.state.spw410||{};setState({spw410:{[pt]:(W2[pt]||0)+1}},{silent:true})}setState({sp410:p});WR.spHp=100;toast(end?`🏆 ${nm(pt)} thắng trận đấu tập!`:`😵 Thua hiệp này — hiệp tiếp!`)}
  else if(performance.now()-WR.spLast>400){WR.spLast=performance.now();setState({sp410:{hp:{[S.me]:WR.spHp}}})}}
setInterval(()=>{const s=sp410();if(!s||!S.me)return;if(s.st==='inv'&&s.to===S.me&&WR.spSeen!==s.id&&Date.now()-s.at<120000){WR.spSeen=s.id;spBanner410(s)}
  if(s.st==='run'&&(s.by===S.me||s.to===S.me)){if(!WR.spGo||WR.spId!==s.id){WR.spGo=1;WR.spId=s.id;WR.spHp=100;WR.spRd=s.rd||0;toast('⚔️ Đấu tập bắt đầu! Bấm ⚔️ Đánh khi đứng gần người ấy');sfx('fanfare')}if((s.rd||0)!==WR.spRd){WR.spRd=s.rd||0;WR.spHp=100}}
  if(s.st==='end'&&WR.spGo&&WR.spId===s.id){WR.spGo=0;const w=s.win===S.me;if(w){addCoins(30);fireworks(2)}toast(w?'🏆 Bạn thắng trận đấu tập! +30🪙':`🤝 ${nm(partner())} thắng — làm ván phục thù nhé!`)}
  if((s.st==='no')&&s.by===S.me&&WR.spNo!==s.id){WR.spNo=s.id;toast(`💤 ${nm(partner())} hẹn đấu sau nhé`)}spHud410()},500);
function spHud410(){const w=W.wrap;if(!w)return;let el=w.querySelector('#sp410');const s=sp410();if(!s||s.st!=='run'||!WR.spGo){if(el)el.remove();return}if(!el){el=document.createElement('div');el.id='sp410';el.className='hw48 war410h';w.appendChild(el);el.addEventListener('click',e=>{if(e.target.closest('[data-x]')){setState({sp410:{st:'end',win:partner()}});WR.spGo=0}})}
  const pt=partner(),hp2=(s.hp||{})[pt]??100,r=s.r||{},t=`<span class="nx">🧑 <i class="hb410"><i style="width:${WR.spHp}%"></i></i> <b>${r[S.me]||0}–${r[pt]||0}</b> <i class="hb410 pt"><i style="width:${hp2}%"></i></i> ${esc(nm(pt))}</span><button data-x aria-label="Đầu hàng">🏳️</button>`;if(el.innerHTML!==t)el.innerHTML=t}

/* ---------- 🏆 bảng xếp hạng tuần ---------- */
(function(){const _f=armFlush;armFlush=function(){const k=CB.q.kills||0;_f.apply(this,arguments);if(k>0&&S.state&&S.me){const wk=wkKey410(),cur=(((S.state.wk410||{})[wk])||{})[S.me]||0;setState({wk410:{[wk]:{[S.me]:cur+k}}},{silent:true})}}})();
function power410(w){const a=armsOf(w),st=armStat(a.eq,w);return Math.round(st.d*st.s*10*(1+st.c/100)+(100+25*a.hp)*2+a.df*40+warLv(w)*50)}
function openRank410(){const A=S.me,B=partner(),wk=wkKey410(),W4=S.state.wk410||{},row=(lbl,f)=>{const a=f(A),b=f(B);return `<tr><td>${lbl}</td><td class="${a>b?'win':''}">${fmtN(a)}</td><td class="${b>a?'win':''}">${fmtN(b)}</td></tr>`};
  const weeks=Object.keys(W4).sort().reverse().slice(0,5);
  openSheet('🏆 Bảng xếp hạng chiến binh',`<table class="rk410"><tr><th></th><th>${esc(nm(A))}</th><th>${esc(nm(B))}</th></tr>
    ${row('⚡ Lực chiến',power410)}${row('🎖️ Cấp chiến binh',warLv)}${row('👹 Quái tuần này',w=>((W4[wk]||{})[w]||0))}${row('💀 Tổng quái đã hạ',w=>armsOf(w).kills)}${row('👑 Boss đã hạ',w=>armsOf(w).boss)}
    ${row('🏰 Tầng hầm ngục sâu nhất',w=>(((S.state.dg410||{}).best||{})[w]||0))}${row('🛡️ Thủ thành thắng',w=>(((S.state.td410||{}).win||{})[w]||0))}${row('⚔️ Thắng đấu tập',w=>((S.state.spw410||{})[w]||0))}${row('💞 Combo đôi',w=>(wr(w).combo||0))}</table>
    ${weeks.length?`<b class="sm">📅 Các tuần gần đây</b><div class="pm49l">${weeks.map(k=>{const a=(W4[k]||{})[A]||0,b=(W4[k]||{})[B]||0;return `<div class="pm49r"><span class="sp">${k===wk?'Tuần này':k}</span><b>${a}</b> – <b>${b}</b> ${a>b?'🥇 '+esc(nm(A)):b>a?'🥇 '+esc(nm(B)):'🤝'}</div>`}).join('')}</div>`:''}`)}

/* ---------- 🎪 đổi vé cuối tuần ---------- */
const TIX410=[[5,'🗝️','1 chìa khoá rương',()=>wrAdd('key',1)],[10,'💎','3 kim cương',()=>{setState({gems:(S.state.gems||0)+3},{silent:true});renderTop()}],[15,'🏷️','Danh hiệu “Thợ săn cuối tuần”',()=>{const c=(typeof tg49==='function'&&tg49(S.me))||{},L=(c.titles||[]).filter(x=>x!=='Thợ săn cuối tuần');tgSave49({titles:[...L,'Thợ săn cuối tuần'].slice(-12),ti:Math.min(11,L.length)})}],[25,'🌟','Rương huyền thoại (chắc chắn vũ khí mới nếu còn)',()=>{const own=armsOf(S.me).own,p=ARMS.filter(a=>!own[a.id]&&a.r!=='d');if(p.length){const a=p[Math.floor(Math.random()*p.length)];setArms({own:{[a.id]:{}}});toast(`${a.e} Nhận ${a.n}!`)}else{addCoins(2000);toast('Đã đủ vũ khí — đổi thành +2000🪙')}}]];
function openTix410(){const t=wr().tix||0;openSheet('🎪 Săn quái cuối tuần',`<p style="margin:0">${weekend410()?'🟢 Đang diễn ra — mỗi quái hạ được có 35% rơi 🎟️ vé (boss 10 vé).':'⚪ Chỉ diễn ra Thứ Bảy & Chủ Nhật. Vé đã nhặt vẫn đổi được bất cứ lúc nào.'}</p><p class="mu sm" style="margin:0">Bạn có 🎟️ <b>${t}</b> vé</p>
  <div class="pm49l">${TIX410.map(([c,e,n],i)=>`<div class="pm49r"><span class="e">${e}</span><div class="sp"><b>${n}</b></div><button class="btn sm" data-tx="${i}" ${t<c?'disabled':''}>${c} 🎟️</button></div>`).join('')}</div>`,b=>b.querySelectorAll('[data-tx]').forEach(x=>x.onclick=()=>{const [c,,n,f]=TIX410[+x.dataset.tx];if((wr().tix||0)<c)return;wrAdd('tix',-c);f();sfx('fanfare');toast(`🎪 Đã đổi: ${n}`);setTimeout(openTix410,200)}))}

/* ---------- 🌋 thiên tai ---------- */
function quake410(by){if(!W.ready)return;shake410(.6,3.5);try{noise(2.5,120,'lowpass',.12);tone(45,2,'sawtooth',.06)}catch(e){}haptic([80,60,80,60,120]);const T=mobTargets().filter(t=>!dmgMap()[t.id]);const n=Math.min(T.length,3+Math.floor(Math.random()*3));const hit=[];
  for(let i=0;i<n;i++){const t=T.splice(Math.floor(Math.random()*T.length),1)[0];if(t&&typeof mobWreck==='function'&&mobWreck()){setState({mapDmg:{[t.id]:Date.now()}},{silent:true});hit.push(t.n)}}
  toast(`🌋 ĐỘNG ĐẤT! ${hit.length?'Hư hại: '+hit.slice(0,4).join(', ')+' — cùng nhau 🔧 sửa lại nhé':'May quá, không có gì hư hại'}`);if(!by)setState({dis410:{t:Date.now(),by:S.me}},{silent:true})}
setInterval(()=>{if(!S.state||!W.ready||!LV.me)return;const d=S.state.dis410;if(d&&d.by!==S.me&&d.t!==WR.disSeen&&Date.now()-d.t<20000){WR.disSeen=d.t;shake410(.6,3.5);toast('🌋 ĐỘNG ĐẤT! Một vài chỗ trong nhà bị hư — cùng nhau 🔧 sửa nhé');haptic([80,60,80])}
  if(WR.disChk)return;WR.disChk=1;setTimeout(()=>{if(!LV.me||LV.me.fl||typeof mobWreck!=='function'||!mobWreck())return;if(Math.random()<.25)onceDay('quake410',()=>quake410())},(3+Math.random()*12)*60e3)},5000);

/* ---------- ⚔️ trung tâm chiến đấu ---------- */
function openHub410(){const a=armsOf(S.me),w=wr(),A=armDef(a.eq),sk=skOf410(),pts=skPts410(),wk=wkKey410(),wbDone=((S.state.wb410||{})[wk]||{})[S.me],ses=season410();
  openSheet('⚔️ Trung tâm chiến đấu',`<div class="hub410"><div><b>${A.e} ${esc(A.n)}</b> · 🎖️ Cấp ${warLv()} · ⚡ Lực chiến ${fmtN(power410(S.me))}</div><div class="mu sm">❤️ ${Math.round(CB.hp)}/${plMax()} · 🗝️ ${w.key||0} chìa · 🪵 ${w.wood||0} gỗ · 🔩 ${a.ore} · ✨ ${a.cry} · 🎟️ ${w.tix||0}${ses?` · ${MOBK[ses].e} Quái mùa: ${MOBK[ses].n}`:''}</div>
    <div class="mu sm">✨ Kỹ năng: <b>${SKN410[skKind410(A)][0]} ${SKN410[skKind410(A)][1]}</b> — ${SKN410[skKind410(A)][2]} (nút cạnh ⚔️ Đánh, phím K)</div></div>
  <div class="ixg">${[['tree','📜',`Cây kỹ năng${pts>0?` (+${pts})`:''}`],['chest','🎁',`Rương vũ khí (${w.key||0}🗝️)`],['dg','🏰','Hầm ngục'],['td','🛡️','Thủ thành'],['wb','👑',`Boss tuần${wbDone?' ✓':''}`],['sp','⚔️','Đấu tập với người ấy'],['build','🧱','Xây phòng thủ & ổ thú'],['train','🦮','Dạy thú làm trò'],['rank','🏆','Bảng xếp hạng'],['tix','🎪',`Đổi vé cuối tuần${weekend410()?' 🟢':''}`],['forge','⚒️','Lò rèn vũ khí'],['mob','👹','Cài đặt quái']].map(([k,e,n])=>`<button class="btn ghost" data-hb="${k}"><b style="font-size:26px">${e}</b>${n}</button>`).join('')}</div>
  <div class="fg-card col"><b>⚙️ Tuỳ chọn</b><label class="row sm"><input type="checkbox" id="h410aim" ${WRO.aim?'checked':''} style="width:auto"> 🎯 Ngắm tay cho cung/súng/phép (xoay camera để nhắm, +25% sát thương)</label>
    <label class="row sm"><input type="checkbox" id="h410pet" ${WRO.pet?'checked':''} style="width:auto"> 🐾 Thú cưng hỗ trợ đánh quái & nhặt đồ</label>
    <div class="row sm" style="gap:6px">🧲 Bán kính hút đồ ${magR410().toFixed(1)} m ${w.mag?'· đã có Nam châm':'<button class="btn sm ghost" id="h410mag">Mua Nam châm 600🪙</button>'}</div></div>`,b=>{
    b.querySelectorAll('[data-hb]').forEach(x=>x.onclick=()=>{const k=x.dataset.hb;closeSheet();setTimeout(()=>({tree:openTree410,chest:openChest410,dg:dgEnter410,td:tdStart410,wb:wbStart410,sp:spInvite410,build:openBuild410,train:openTrain410,rank:openRank410,tix:openTix410,forge:()=>openForge(),mob:()=>openMobs()}[k])(),60)});
    b.querySelector('#h410aim').onchange=e=>{wrO({aim:e.target.checked});toast(e.target.checked?'🎯 Ngắm tay: xoay camera để nhắm, vòng đỏ là điểm bắn':'Đã về tự nhắm')};b.querySelector('#h410pet').onchange=e=>wrO({pet:e.target.checked});
    const mg=b.querySelector('#h410mag');if(mg)mg.onclick=()=>{if(!spend(600))return;wrSet({mag:1});toast('🧲 Đã có Nam châm — hút đồ từ xa 6 m');setTimeout(openHub410,100)}})}
function openTree410(){const sk=skOf410(),pts=skPts410();openSheet('📜 Cây kỹ năng',`<p class="mu sm" style="margin:0">Mỗi cấp chiến binh = 1 điểm (đang có <b>${Math.max(0,pts)}</b> điểm trống). Mỗi nhánh tối đa 5. Tẩy điểm miễn phí.</p>
  <div class="pm49l">${Object.entries(TREE410).map(([k,T])=>`<div class="pm49r"><span class="e">${T.e}</span><div class="sp"><b>${T.n}</b> <span class="mu sm">${'◆'.repeat(sk[k])}${'◇'.repeat(5-sk[k])}</span><div class="mu sm">${T.d}</div></div><button class="btn sm" data-tk="${k}" ${pts<1||sk[k]>=5?'disabled':''}>＋</button></div>`).join('')}</div>
  <button class="btn ghost sm" id="tkR">↺ Tẩy điểm</button>`,b=>{b.querySelectorAll('[data-tk]').forEach(x=>x.onclick=()=>{const k=x.dataset.tk;if(skPts410()<1)return;wrSet({sk:{...skOf410(),[k]:skOf410()[k]+1}});sfx('coin');setTimeout(openTree410,120)});b.querySelector('#tkR').onclick=()=>{wrSet({sk:{m:0,r:0,h:0}});setTimeout(openTree410,120)}})}

/* ---------- lối vào ---------- */
(function(){const _h=hud;hud=function(k,e){const r=_h.apply(this,arguments);if(k==='more'){const g=document.querySelector('.sheet .ixg');if(g&&!g._w410){g._w410=1;const b=document.createElement('button');b.className='btn ghost';b.innerHTML='<b style="font-size:26px">⚔️</b>Trung tâm chiến đấu';b.onclick=()=>{closeSheet();setTimeout(openHub410,60)};g.prepend(b)}}return r}})();
(function(){if(typeof searchIndex!=='function')return;const _s=searchIndex;searchIndex=function(){const L=_s();[['⚔️','Trung tâm chiến đấu','chien dau ky nang combat',openHub410],['🏰','Hầm ngục','dungeon tang pho ban',dgEnter410],['🛡️','Thủ thành','bao ve nha song quai tower defense',tdStart410],['👑','Boss tuần','trum tuan',wbStart410],['⚔️','Đấu tập với người ấy','pvp so tai',spInvite410],['📜','Cây kỹ năng','skill tree diem',openTree410],['🎁','Rương vũ khí','ruong chia khoa',openChest410],['🧱','Xây rào, tháp canh, bẫy','xay phong thu hang rao thap bay o thu cung',openBuild410],['🦮','Dạy thú cưng làm trò','huan luyen ngoi bat tay lan',openTrain410],['🏆','Bảng xếp hạng chiến binh','bxh luc chien',openRank410],['🎪','Đổi vé săn quái cuối tuần','ve su kien',openTix410]]
  .forEach(([e,n,k,f])=>L.push({e,n,k:norm44(n+' '+k),f:()=>f()}));return L}})();
(function(){if(typeof openForge!=='function')return;const _o=openForge;openForge=function(){_o.apply(this,arguments);const s=document.getElementById('sheetBody');if(s&&!document.getElementById('fg410')){const b=document.createElement('button');b.id='fg410';b.className='btn ghost sm';b.textContent='⚔️ Trung tâm chiến đấu (kỹ năng, rương, hầm ngục…)';b.onclick=()=>{closeSheet();setTimeout(openHub410,60)};s.prepend(b)}}})();
