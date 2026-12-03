/* ================= 4.0: 👹 Quái vật quanh bản đồ =================
   - Quái xuất hiện quanh chỗ mình đứng (ngoài trời), đi phá đèn đường, ghế, bồn hoa, ruộng, nhà kính, mặt tiền biệt thự…
   - Chỗ bị phá có gạch vụn, khói, lửa, vết nứt — bấm 🔧 Sửa chữa (đồng bộ cho cả hai). Tự lành sau 25 phút.
   - Thấy người là lao tới cắn; hạ quái được xu, 🔩 quặng, ✨ tinh thể, kinh nghiệm. Đêm có dơi, ma; 10 phút có Quỷ Đầu Đàn.
   - Chỉnh tần suất Tắt/Ít/Vừa/Nhiều/Loạn, bật/tắt phá bản đồ trong ⋯ → Quái vật. Quái không vào nhà. */
const MOBK={
 slime:{n:'Slime',e:'🟢',hp:30,sp:1.3,dm:4,xp:4,coin:6,sz:.8,col:'#7bd389'},spider:{n:'Nhện độc',e:'🕷️',hp:40,sp:2.3,dm:5,xp:6,coin:8,sz:.8,col:'#2b2d42'},
 boar:{n:'Lợn rừng',e:'🐗',hp:65,sp:2,dm:8,xp:9,coin:12,sz:1,col:'#8d6e63'},zombie:{n:'Xác sống',e:'🧟',hp:85,sp:1,dm:10,xp:11,coin:14,sz:1,col:'#6a994e'},
 bat:{n:'Dơi đêm',e:'🦇',hp:22,sp:2.8,dm:3,xp:5,coin:7,sz:.8,col:'#5e548e',fly:1},ghost:{n:'Bóng ma',e:'👻',hp:50,sp:1.6,dm:7,xp:8,coin:10,sz:1,col:'#e9ecef',float:1},
 golem:{n:'Người đá',e:'🗿',hp:220,sp:.8,dm:16,xp:30,coin:40,sz:1.5,col:'#8d99ae',elite:1},boss:{n:'Quỷ Đầu Đàn',e:'👹',hp:1500,sp:1.1,dm:24,xp:300,coin:500,sz:2.4,col:'#9d0208',boss:1}};
const MDEN={off:[0,99],low:[4,11],med:[8,7],high:[14,4.5],max:[22,2.6]},MDN={off:'Tắt',low:'Ít',med:'Vừa',high:'Nhiều',max:'Loạn'};
const MOB={list:[],t:0,bossT:0,n:0,tg:null,dmgKey:'',dmgG:[],toastT:0,hello:0};
function mobDen(){return ls.get('mobDen','med')}
function mobWreck(){return ls.get('mobWreck',true)}
/* ---------- mô hình ---------- */
function eyeM(c){return new THREE.MeshBasicMaterial({color:c})}
function makeMob(k){const K=MOBK[k],g=new THREE.Group(),b=new THREE.Group();g.add(b);g.userData.b=b;g.add(shadowDisc(.45*K.sz));const s=K.sz,C=K.col,E=(y,z,sp,c,r=.07)=>[-1,1].forEach(q=>mesh(sph(r,8,6),eyeM(c||'#ffffff'),q*sp,y,z,b));
  if(k==='slime'){const m=mesh(sph(.5,16,12),new THREE.MeshToonMaterial({color:C,gradientMap:gradMap(),transparent:true,opacity:.88}),0,.38,0,b);m.scale.set(1,.78,1);E(.5,.38,.16,'#111',.07);mesh(sph(.14,8,6),'#c7f9cc',-.18,.62,.18,b)}
  else if(k==='spider'){mesh(sph(.34,12,10),C,0,.42,-.1,b);mesh(sph(.22,10,8),C,0,.42,.28,b);E(.5,.46,.08,'#ff2d55',.045);for(let i=0;i<8;i++){const q=i<4?-1:1,j=i%4,l=mesh(cyl(.03,.02,.7,5),C,q*.32,.32,-.25+j*.17,b);l.rotation.z=q*1.05;(g.userData.legs=g.userData.legs||[]).push(l)}}
  else if(k==='boar'){const bd=mesh(sph(.42,14,10),C,0,.5,0,b);bd.scale.set(.9,.8,1.35);mesh(sph(.28,12,10),C,0,.55,.5,b);mesh(cyl(.1,.12,.12,10),'#d4a373',0,.5,.75,b).rotation.x=Math.PI/2;E(.66,.72,.12,'#111',.04);
    [-1,1].forEach(q=>{mesh(cone(.04,.18,6),'#fffbea',q*.12,.42,.72,b).rotation.x=-1;mesh(cone(.07,.14,4),C,q*.16,.82,.42,b)});g.userData.legs=[[.2,.3],[-.2,.3],[.2,-.3],[-.2,-.3]].map(([x,z])=>mesh(cyl(.07,.06,.3,6),'#5d4037',x,.15,z,b))}
  else if(k==='zombie'){mesh(rbox(.5,.6,.3,.08),'#4a6fa5',0,.85,0,b);mesh(sph(.24,12,10),C,0,1.35,0,b);E(1.4,.2,.08,'#fff3b0',.05);const ar=[-1,1].map(q=>{const a=mesh(cyl(.07,.07,.55,6),C,q*.32,1,.25,b);a.rotation.x=-Math.PI/2+.2;return a});
    g.userData.legs=[-1,1].map(q=>mesh(cyl(.09,.08,.55,6),'#3d405b',q*.12,.3,0,b));g.userData.arms=ar}
  else if(k==='bat'){mesh(sph(.25,12,10),C,0,0,0,b);E(.06,.2,.08,'#ff2d55',.045);[-1,1].forEach(q=>mesh(cone(.08,.16,4),C,q*.12,.22,0,b));g.userData.wings=[-1,1].map(q=>{const w=new THREE.Group();w.position.x=q*.2;b.add(w);mesh(rbox(.6,.04,.34,.02),'#3c2f63',q*.3,0,0,w);return w})}
  else if(k==='ghost'){const gm=new THREE.MeshToonMaterial({color:C,gradientMap:gradMap(),transparent:true,opacity:.72});mesh(sph(.4,14,12),gm,0,.9,0,b);mesh(cone(.4,.8,14),gm,0,.4,0,b).rotation.x=Math.PI;E(.98,.33,.13,'#111',.07);mesh(sph(.08,8,6),'#111',0,.78,.35,b).scale.set(1,1.4,.6)}
  else if(k==='golem'){mesh(rbox(.9,.9,.6,.12),C,0,1,0,b);mesh(rbox(.55,.45,.45,.1),C,0,1.7,0,b);E(1.75,.23,.12,'#4cc9f0',.06);g.userData.arms=[-1,1].map(q=>mesh(rbox(.28,.85,.28,.08),'#6c757d',q*.62,.95,0,b));g.userData.legs=[-1,1].map(q=>mesh(rbox(.3,.55,.3,.08),'#6c757d',q*.22,.28,0,b));mesh(sph(.12,8,6),'#2a9d8f',0,1.1,.31,b)}
  else{mesh(sph(.6,16,12),C,0,1.1,0,b).scale.set(1,1.1,.9);mesh(sph(.4,14,10),C,0,1.9,.05,b);E(1.95,.36,.14,'#ffd60a',.07);[-1,1].forEach(q=>{const h=mesh(cone(.1,.45,8),'#f8f9fa',q*.25,2.3,0,b);h.rotation.z=-q*.4});mesh(rbox(.3,.06,.05,.02),'#370617',0,1.78,.38,b);
    g.userData.arms=[-1,1].map(q=>mesh(cap(.14,.5),C,q*.75,1.1,0,b));g.userData.legs=[-1,1].map(q=>mesh(cap(.16,.35),'#6a040f',q*.3,.35,0,b));const cr=emojiSprite('👑',.5);cr.position.set(0,2.55,0);b.add(cr)}
  b.scale.setScalar(k==='boss'?1:s);if(k==='boss')g.scale.setScalar(s/1.4);
  const bg=new THREE.Sprite(new THREE.SpriteMaterial({color:'#2b1a30',depthTest:false,transparent:true,opacity:.75})),fg=new THREE.Sprite(new THREE.SpriteMaterial({color:'#ff4d6d',depthTest:false}));[bg,fg].forEach(x=>{x.center.set(0,.5);x.renderOrder=8;x.visible=false;g.add(x)});
  const hy=k==='boss'?2.9:k==='golem'?2.4:k==='zombie'?1.8:k==='bat'?.6:k==='ghost'?1.5:1.1;bg.position.set(-.5,hy,0);fg.position.set(-.48,hy,0);bg.scale.set(1,.12,1);fg.scale.set(.96,.08,1);g.userData.hb=[bg,fg];return g}
/* ---------- mục tiêu bị phá ---------- */
function mobTargets(){if(MOB.tg)return MOB.tg;const T=T3,L=[['h_front',0,7,'Mặt tiền biệt thự'],['h_east',8.9,0,'Tường đông biệt thự'],['h_west',-15.3,0,'Nhà phụ'],['lovetree',-6,14.2,'Cây tình yêu'],['greenh',-11,14.3,'Nhà kính'],['pool',5,15.2,'Hồ bơi'],
  ['farm_a',18,-3,'Ruộng rau'],['farm_b',22,3,'Ruộng rau'],['farm_c',26,-2,'Ruộng rau'],['dock',-17.4,6.2,'Bến câu cá'],['beach',36,28,'Bãi biển'],['forest',-22,-19,'Rừng thông'],
  ['fount',2.2,T-1.5,'Đài phun nước'],['market',-15.8,T-7,'Chợ quê'],['cafe',-15.8,T+8,'Cà phê Đôi Ta'],['cinema',15.8,T-7,'Rạp Đôi Ta'],['flower',-7,T+16.6,'Tiệm hoa'],['ice',7,T+16.6,'Tiệm kem'],
  ['wheel',14.8,T+12,'Vòng đu quay'],['forge',-9.5,T-11,'Lò rèn'],['road',0,T-19,'Đường vào thị trấn'],['planter_w',-8,T+2.6,'Bồn hoa'],['planter_e',8,T+2.6,'Bồn hoa'],['wing',0,-33,'Khu vui chơi biệt thự']];
  (W.lampPts||[]).forEach((p,i)=>L.push(['lamp'+i,p[0]+.4,p[1],'Đèn đường']));MOB.tg=L.map(([id,x,z,n])=>({id,x,z,n,hp:100}));return MOB.tg}
function dmgMap(){const d=(S.state||{}).mapDmg||{},now=Date.now(),o={};Object.entries(d).forEach(([k,t])=>{if(t&&now-t<25*60e3)o[k]=t});return o}
function wreck(t){if(!mobWreck())return;setState({mapDmg:{[t.id]:Date.now()}},{silent:true});if(W.t-MOB.toastT>8){MOB.toastT=W.t;toast(`🏚️ Quái vừa phá hỏng ${t.n}! Hạ quái rồi 🔧 sửa lại nhé`)}}
function crackTex(){if(MOB.crack)return MOB.crack;const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.strokeStyle='rgba(40,30,30,.85)';x.lineCap='round';const r=seeded(5);
  for(let k=0;k<7;k++){x.lineWidth=3+r()*3;x.beginPath();let px=64,py=64;x.moveTo(px,py);for(let i=0;i<5;i++){const a=k/7*6.28+(r()-.5)*.8;px+=Math.cos(a)*(8+r()*8);py+=Math.sin(a)*(8+r()*8);x.lineTo(px,py)}x.stroke()}
  x.fillStyle='rgba(50,40,40,.5)';x.beginPath();x.arc(64,64,12,0,7);x.fill();MOB.crack=new THREE.CanvasTexture(c);return MOB.crack}
function dmgVisuals(){const D=dmgMap(),key=Object.keys(D).sort().join();if(key===MOB.dmgKey)return;MOB.dmgKey=key;MOB.dmgG.forEach(g=>W.scene.remove(g));MOB.dmgG=[];
  mobTargets().forEach(t=>{if(!D[t.id])return;const g=new THREE.Group();g.position.set(t.x,0,t.z);g.userData.t=t;const r=seeded(t.id.length*31+Math.round(t.x*7));
    const cr=new THREE.Mesh(new THREE.PlaneGeometry(2.4,2.4),new THREE.MeshBasicMaterial({map:crackTex(),transparent:true,depthWrite:false}));cr.rotation.x=-Math.PI/2;cr.position.y=.03;g.add(cr);
    for(let i=0;i<7;i++){const m=mesh(rbox(.22+r()*.25,.14+r()*.2,.2+r()*.25,.04,1),i%3?'#7f7f7f':'#8b5a3c',(r()-.5)*1.6,.1,(r()-.5)*1.6,g);m.rotation.set(r()*2,r()*3,r()*2)}
    const sm=[0,1].map(i=>{const s=emojiSprite('💨',.7);s.position.set((r()-.5)*.6,1,(r()-.5)*.6);g.add(s);return s}),fi=emojiSprite('🔥',.55);fi.position.set(.3,.4,.2);g.add(fi);g.userData.sm=sm;g.userData.fi=fi;
    const w=emojiSprite('⚠️',.4);w.position.y=1.9;g.add(w);W.scene.add(g);MOB.dmgG.push(g)})}
function repairAll(pay){const D=dmgMap(),n=Object.keys(D).length;if(!n)return toast('Bản đồ đang lành lặn ✨');if(pay&&!spend(n*30))return;const p={};Object.keys(D).forEach(k=>p[k]=0);setState({mapDmg:p},{silent:true});sfx('fanfare');toast(`🔧 Đã sửa ${n} chỗ hư hại`)}
/* ---------- sinh quái ---------- */
function outOK(x,z){if(Math.abs(x)>60||Math.abs(z)>60||inHouseXZ(x,z))return false;if(typeof SHOPS!=='undefined'&&SHOPS.some(s=>s.in(x,z)))return false;return !W.circles.some(c=>(c.fl||0)===0&&(c.box?x>c.box.x0-.5&&x<c.box.x1+.5&&z>c.box.z0-.5&&z<c.box.z1+.5:Math.hypot(x-c.x,z-c.z)<c.r+.6))}
function spawnMob(k,near,dist){const me=LV.me;if(!me||!W.ready)return null;let x,z,ok=false,ax=near?near.x:me.x,az=near?near.z:me.z;if(inHouseXZ(ax,az)||me.fl>0){const t=mobTargets()[Math.floor(Math.random()*3)];ax=t.x;az=t.z}
  for(let i=0;i<14&&!ok;i++){const a=Math.random()*Math.PI*2,d=(dist||16)+Math.random()*10;x=ax+Math.cos(a)*d;z=az+Math.sin(a)*d;ok=outOK(x,z)}if(!ok)return null;
  const K=MOBK[k],o=makeMob(k);o.position.set(x,0,z);W.scene.add(o);const m={id:'m'+(++MOB.n),k,K,o,x,z,y:0,hp:K.hp*(W.isNight?1.25:1),max:K.hp*(W.isNight?1.25:1),dead:0,goal:null,tg:null,atkT:0,stun:0,slow:0,burn:0,ph:Math.random()*6,far:0,kb:null};
  m.tg=pickTarget(m);MOB.list.push(m);if(!MOB.hello){MOB.hello=1;setTimeout(()=>toast('👹 Quái xuất hiện quanh đây! Bấm ⚔️ Đánh (phím X) · mua vũ khí ở ⚒️ Lò rèn thị trấn · chỉnh trong ⋯ → Quái vật'),400)}return m}
function pickTarget(m){const D=dmgMap(),L=mobTargets().filter(t=>!D[t.id]).map(t=>[t,Math.hypot(t.x-m.x,t.z-m.z)]).filter(q=>q[1]<26).sort((a,b)=>a[1]-b[1]);return L.length?L[Math.floor(Math.random()*Math.min(3,L.length))][0]:null}
function mobKind(){const n=W.isNight,r=Math.random();if(r<.07)return 'golem';const pool=n?['bat','ghost','bat','zombie','spider','ghost','slime']:['slime','slime','spider','boar','zombie','boar'];return pool[Math.floor(Math.random()*pool.length)]}
function spawnBoss(){const m=spawnMob('boss',null,18);if(!m)return;MOB.bossT=W.t;sfx('fanfare');try{tone(90,.8,'sawtooth',.06);tone(70,1,'sawtooth',.05,.3)}catch(e){}toast('👹 QUỶ ĐẦU ĐÀN xuất hiện! Rủ người ấy cùng hạ nó để nhận thưởng lớn');try{notify('👹 Boss xuất hiện','Quỷ Đầu Đàn đang tàn phá bản đồ!')}catch(e){}return m}
function killMob(m,silent,shared){if(m.dead)return;m.dead=1;W.scene.remove(m.o);MOB.list=MOB.list.filter(q=>q!==m);if(silent)return;const K=m.K,bon=W.isNight?1.25:1;if(shared){puff(m.x,.6,m.z,'💞',4,.45);floatTxt(m.x,1.6,m.z,`${charLabel(partner())} hạ gục!`,'#c77dff');return}
  puff(m.x,.6,m.z,K.boss?'💥':'✨',K.boss?10:5,K.boss?.9:.5);const coin=Math.round(K.coin*bon),ore=K.boss?12:K.elite?4:Math.random()<.45?1+(Math.random()<.3?1:0):0,cry=K.boss?6:K.elite?1:Math.random()<.03?1:0;
  armReward({coin,ore,cry,xp:K.xp,kills:1,boss:K.boss?1:0});floatTxt(m.x,1.6+(K.boss?2:0),m.z,`+${coin}🪙${ore?` +${ore}🔩`:''}${cry?` +${cry}✨`:''}`,'#ffd166',K.boss);sfx('coin');
  if(K.boss){sfx('fanfare');fireworks&&fireworks(4);toast(`🏆 Đã hạ Quỷ Đầu Đàn! +${coin}🪙 +${ore}🔩 +${cry}✨`);sendNote(`🏆 ${nm(S.me)} vừa hạ gục Quỷ Đầu Đàn!`)}}
function mobDamage(m,d,o={}){if(!m||m.dead)return;d=Math.round(d);m.hp-=d;m.hitT=W.t;const col=o.remote?'#c77dff':o.cr?'#ffd60a':'#ffffff';floatTxt(m.x+(Math.random()-.5)*.4,(m.K.boss?3:1.5)+m.y,m.z,(o.cr?'💥':'')+d,col,o.cr);
  if(o.fx==='stun')m.stun=1;if(o.fx==='slow')m.slow=2;if(o.fx==='burn')m.burn=3;if((o.fx==='knock'||o.fx==='aoe')&&o.fx0&&!m.K.boss){const dx=m.x-o.fx0.x,dz=m.z-o.fx0.z,l=Math.hypot(dx,dz)||1;m.kb={x:dx/l*6,z:dz/l*6,t:.25}}
  if(m.hp<=0){m.hp=0;killMob(m,false,!!o.remote)}}
function mobsNear(x,z,r){return MOB.list.filter(m=>!m.dead&&Math.hypot(m.x-x,m.z-z)<r+m.K.sz*.35)}
function mobTarget(x,z,r,ry){let best=null,bs=1e9;MOB.list.forEach(m=>{if(m.dead)return;const d=Math.hypot(m.x-x,m.z-z);if(d>r+m.K.sz*.35)return;const a=Math.atan2(m.x-x,m.z-z);let da=Math.abs(((a-ry)+Math.PI*3)%(Math.PI*2)-Math.PI);const s=d+da*1.2;if(s<bs){bs=s;best=m}});return best}
function mobNear(r){const me=LV.me;return !!me&&MOB.list.some(m=>!m.dead&&Math.hypot(m.x-me.x,m.z-me.z)<r)}
/* ---------- vòng lặp ---------- */
function mobStep(dt){const me=LV.me;if(!me)return;const den=MDEN[mobDen()]||MDEN.med,cap=Math.round(den[0]*(W.isNight?1.4:1)),peace=mobDen()==='off';
  if(peace&&MOB.list.length){MOB.list.slice().forEach(m=>killMob(m,1))}
  MOB.t+=dt;const outdoor=me.fl===0&&!inHouseXZ(me.x,me.z);if(!peace&&MOB.t>den[1]&&MOB.list.filter(m=>!m.K.boss).length<cap&&W.t>6){MOB.t=0;spawnMob(mobKind(),null,outdoor?16:10)}
  if(!peace&&mobDen()!=='low'&&outdoor&&W.t-MOB.bossT>600&&W.t>240&&!MOB.list.some(m=>m.K.boss))spawnBoss();
  const inH=inHouseXZ(me.x,me.z)||me.fl>0,car=me.act==='car'&&Math.abs(W.carV||0)>3;
  MOB.list.slice().forEach(m=>{const K=m.K,o=m.o;m.stun=Math.max(0,m.stun-dt);m.slow=Math.max(0,m.slow-dt);m.flash=Math.max(0,(m.flash||0)-dt);
    if(m.burn>0){m.burn-=dt;m.bt=(m.bt||0)+dt;if(m.bt>.5){m.bt=0;mobDamage(m,4*devMul())}if(m.dead)return}
    const dme=Math.hypot(me.x-m.x,me.z-m.z);if(dme>75){m.far+=dt;if(m.far>20){killMob(m,1);return}}else m.far=0;
    const aggro=!CB.dead&&!inH&&dme<(K.boss?14:7);let gx,gz,moving=false;
    if(aggro){gx=me.x;gz=me.z}else if(m.tg){gx=m.tg.x;gz=m.tg.z}else{if(!m.wander||Math.hypot(m.wander.x-m.x,m.wander.z-m.z)<.5){const a=Math.random()*6.28;m.wander={x:m.x+Math.cos(a)*6,z:m.z+Math.sin(a)*6}}gx=m.wander.x;gz=m.wander.z}
    const dx=gx-m.x,dz=gz-m.z,d=Math.hypot(dx,dz),reach=aggro?.9+K.sz*.3:1.4;
    if(m.kb){m.kb.t-=dt;const q={x:m.x+m.kb.x*dt,z:m.z+m.kb.z*dt};if(!K.fly)collide(q,0,.3);if(!inHouseXZ(q.x,q.z)){m.x=q.x;m.z=q.z}if(m.kb.t<=0)m.kb=null}
    else if(!m.stun&&d>reach){const sp=K.sp*(m.slow>0?.45:1)*(m.k==='boar'&&aggro?1.4:1),s=Math.min(d-reach,sp*dt),q={x:m.x+dx/d*s,z:m.z+dz/d*s};if(!K.fly&&!K.float)collide(q,0,.3*K.sz);
      if(!inHouseXZ(q.x,q.z)){if(Math.hypot(q.x-m.x,q.z-m.z)<s*.3){m.stuck=(m.stuck||0)+dt;if(m.stuck>1.5){m.stuck=0;m.tg=pickTarget(m);m.wander=null}}m.x=q.x;m.z=q.z;moving=true}else{m.tg=pickTarget(m)}}
    else if(!m.stun){m.atkT-=dt;if(m.atkT<=0){m.atkT=K.boss?1.4:1.1;if(aggro){plHurt(K.dm*(W.isNight?1.2:1));m.lunge=.2}
      else if(m.tg){m.tg.hp-=K.dm*1.6;m.lunge=.2;if(m.tg.hp<=0){m.tg.hp=100;wreck(m.tg);m.tg=pickTarget(m)}}}}
    if(car&&dme<1.9&&!(m.ramT>W.t)){m.ramT=W.t+.5;mobDamage(m,Math.abs(W.carV)*6*devMul(),{fx:'knock',fx0:me});if(m.dead)return}
    o.position.set(m.x,0,m.z);if(d>.05&&!m.stun)o.rotation.y=Math.atan2(dx,dz);const b=o.userData.b,t=W.t+m.ph;m.lunge=Math.max(0,(m.lunge||0)-dt);
    m.y=K.fly?1.5+Math.sin(t*3)*.25:K.float?.35+Math.sin(t*2)*.15:0;b.position.y=m.y+(m.k==='slime'?Math.abs(Math.sin(t*6))*.15:0);b.position.z=m.lunge*1.2;
    if(m.k==='slime')b.scale.y=(1+Math.sin(t*6)*.12)*K.sz;(o.userData.legs||[]).forEach((l,i)=>l.rotation.x=moving?Math.sin(t*12+i)*.6:0);(o.userData.arms||[]).forEach((a,i)=>a.rotation.x=(m.k==='zombie'?-Math.PI/2+.2:0)+(m.lunge?-.8:Math.sin(t*3+i)*.15));
    (o.userData.wings||[]).forEach((w,i)=>w.rotation.z=(i?1:-1)*Math.sin(t*18)*.6);if(m.stun)b.rotation.z=Math.sin(t*20)*.15;else b.rotation.z=0;
    const [hb,hf]=o.userData.hb,show=m.hp<m.max;hb.visible=hf.visible=show;if(show){hf.scale.x=.96*m.hp/m.max;hf.material.color.set(m.hp/m.max<.3?'#ffd60a':'#ff4d6d')}
    o.visible=dme<60&&!(me.fl>0)});
  /* hư hại: khói bốc, lửa lập loè */
  MOB.dmgG.forEach((g,i)=>{const t=W.t+i;g.userData.sm.forEach((s,j)=>{const k=((t*.5+j*.5)%1);s.position.y=.6+k*1.4;s.material.opacity=1-k;s.material.transparent=true});g.userData.fi.scale.setScalar(.45+Math.sin(t*9)*.08)})}
let mobT0=0;W.ticks.push(dt=>{if(!W.ready||!S.state)return;mobStep(Math.min(dt,.1));mobT0+=dt;if(mobT0>1){mobT0=0;dmgVisuals();mobHud()}});
/* sửa chữa chỗ hư hại */
W.extraInter=W.extraInter||[];W.extraInter.push(()=>{const me=LV.me;if(!me||me.fl!==0)return[];const D=dmgMap();return mobTargets().filter(t=>D[t.id]&&Math.hypot(t.x-me.x,t.z-me.z)<2.6).map(t=>({id:'fix_'+t.id,x:t.x,z:t.z,fl:0,r:2.6,label:()=>`Sửa chữa ${t.n}`,icon:'🔧',
  act:()=>{me.emoAnim='clean';me.emoUntil=W.t+1.3;emote3D('clean','🔧');try{for(let i=0;i<4;i++)tone(900+i*120,.05,'square',.03,i*.25)}catch(e){}setTimeout(()=>{setState({mapDmg:{[t.id]:0}},{silent:true});puff(t.x,.5,t.z,'✨',5);onceDay('fix_'+t.id,()=>{addCoins(15);toast(`🔧 Đã sửa ${t.n} +15🪙`)})||toast(`🔧 Đã sửa ${t.n}`);MOB.dmgKey='';dmgVisuals()},1200)}}))});
/* HUD: số quái gần đây & chỗ hư hại, thanh máu boss */
function mobHud(){const w=W.wrap;if(!w||!LV.me)return;let p=w.querySelector('#mobPill');if(!p){p=document.createElement('button');p.id='mobPill';p.className='mob-pill';p.onclick=e=>{e.stopPropagation();openMobs()};w.appendChild(p);const bb=document.createElement('div');bb.id='bossBar';bb.className='boss-bar';bb.innerHTML='<b>👹 Quỷ Đầu Đàn</b><i><u></u></i>';w.appendChild(bb)}
  const me=LV.me,n=MOB.list.filter(m=>Math.hypot(m.x-me.x,m.z-me.z)<40).length,dm=Object.keys(dmgMap()).length;p.hidden=!(n||dm)||W.edit;p.textContent=`👹 ${n} · 🏚️ ${dm}`;
  const bo=MOB.list.find(m=>m.K.boss&&Math.hypot(m.x-me.x,m.z-me.z)<45),bb=w.querySelector('#bossBar');bb.hidden=!bo;if(bo)bb.querySelector('u').style.width=(bo.hp/bo.max*100)+'%'}
W.ticks.push(()=>{const bb=W.wrap&&W.wrap.querySelector('#bossBar');if(bb&&!bb.hidden){const bo=MOB.list.find(m=>m.K.boss);if(bo)bb.querySelector('u').style.width=(bo.hp/bo.max*100)+'%'}});
function openMobs(){const D=dmgMap(),T=mobTargets(),a=armsOf(S.me),me=LV.me;
  openSheet('👹 Quái vật & bản đồ',`<div class="mu sm" style="margin:0">Đang có ${MOB.list.length} quái quanh bạn · ${Object.keys(D).length} chỗ bị phá · bạn đã hạ ${fmtN(a.kills)} quái, ${a.boss} boss.</div>
    <div class="lbl">Tần suất quái</div><div class="row" style="gap:6px;flex-wrap:wrap">${Object.entries(MDN).map(([k,n])=>`<button class="btn sm ${mobDen()===k?'':'ghost'}" data-md="${k}">${n}</button>`).join('')}</div>
    <label class="row sm"><input type="checkbox" id="mbWreck" ${mobWreck()?'checked':''} style="width:auto"> 🏚️ Quái được phá đồ trên bản đồ</label>
    <div class="lbl">Chỗ đang hư hại</div>${Object.keys(D).length?`<div class="pr-list">${T.filter(t=>D[t.id]).map(t=>`<div class="pr-row"><span class="e">🏚️</span><div class="sp"><b class="sm">${esc(t.n)}</b><div class="mu sm">${Math.round((Date.now()-D[t.id])/60e3)} phút trước · tự lành sau 25 phút</div></div><button class="btn ghost sm" data-go="${t.id}">📍 Đến</button></div>`).join('')}</div>
      <button class="btn" id="mbFixAll">🔧 Thuê thợ sửa tất cả (${Object.keys(D).length*30}🪙)</button>`:'<p class="mu sm" style="margin:0">Mọi thứ đều lành lặn ✨</p>'}
    <div class="row" style="gap:6px"><button class="btn ghost" id="mbForge" style="flex:1">⚒️ Lò rèn vũ khí</button></div>`,b=>{
    b.querySelectorAll('[data-md]').forEach(x=>x.onclick=()=>{ls.set('mobDen',x.dataset.md);MOB.t=99;toast(`👹 Quái: ${MDN[x.dataset.md]}`);closeSheet();setTimeout(openMobs,60)});
    $('#mbWreck').onchange=e=>ls.set('mobWreck',e.target.checked);const fa=$('#mbFixAll');if(fa)fa.onclick=()=>{repairAll(true);closeSheet()};$('#mbForge').onclick=()=>{closeSheet();setTimeout(()=>openForge(),60)};
    b.querySelectorAll('[data-go]').forEach(x=>x.onclick=()=>{const t=T.find(q=>q.id===x.dataset.go);if(!t||!me)return;closeSheet();if(me.act)standUp();me.fl=0;me.x=t.x+(t.x>0?-1.6:1.6);me.z=t.z+1.2;W.target=null;livePublish3D(true);sfx('open')})})}
(function(){const _h=hud;hud=function(k,e){_h(k,e);if(k!=='more')return;const g=document.querySelector('.sheet .ixg');if(!g)return;const bt=document.createElement('button');bt.className='btn ghost';bt.innerHTML='<b style="font-size:26px">👹</b>Quái vật & bản đồ';bt.onclick=()=>{closeSheet();setTimeout(openMobs,60)};g.prepend(bt)}})();
/* bản đồ nhỏ: chấm đỏ là quái, chấm cam là chỗ hư hại */
(function(){const _m=stepMinimap;stepMinimap=function(){_m();const cv=W.wrap&&W.wrap.querySelector('#mmap');if(!cv||cv.hidden||!LV.me)return;const x=cv.getContext('2d'),me=LV.me,sc=ls.get('mmapBig',false)?4:6,P=(a,b)=>[110+(a-me.x)*sc,110+(b-me.z)*sc];
  x.save();x.beginPath();x.arc(110,110,104,0,7);x.clip();const D=dmgMap();mobTargets().forEach(t=>{if(!D[t.id])return;const [a,b]=P(t.x,t.z);x.fillStyle='#f77f00';x.fillRect(a-3,b-3,6,6)});
  MOB.list.forEach(m=>{const [a,b]=P(m.x,m.z);x.fillStyle=m.K.boss?'#9d0208':'#e63946';x.beginPath();x.arc(a,b,m.K.boss?6:3.5,0,7);x.fill()});x.restore()}})();
