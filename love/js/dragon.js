/* ================= 🐉 RỒNG BAY (4.2) =================
   Thú cưng mới: rồng con có cánh vỗ, đuôi đung đưa, bay lượn quanh chủ ngoài trời, thu nhỏ khi vào nhà.
   Có được bằng: nhận nuôi ở tab 🐾 (1.500🪙) hoặc người ấy tặng 🥚 Trứng rồng (bảng 🎁 Quà trao tay) → ấp nở.
   Cưỡi rồng: đứng gần → “Cưỡi rồng”; cần điều khiển để bay, ⬆️⬇️ (hoặc Space/Q) đổi độ cao, 🛬 hạ cánh.
   Người kia đứng gần khi rồng đang chở → “Lên rồng cùng …” ngồi phía sau bay chung. Hai máy đều thấy rồng và người cưỡi. */
PETS.push({k:'dragon',e:'🐉',n:'Rồng bay',p:1500});P_BY.dragon=PETS[PETS.length-1];PET_SP.dragon='dragon';
const DG={pid:'',alt:0,y:0,vx:0,vz:0,up:0,land:false,s:1.35,dist0:0};
function dgWing(){if(DG.wg)return DG.wg;const s=new THREE.Shape();[[0,-.12],[.5,-.36],[1.25,-.28],[1.32,.08],[1.05,.12],[.88,.46],[.62,.24],[.42,.56],[.2,.36],[0,.42]].forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));
  const g=new THREE.ShapeGeometry(s);g.rotateX(-Math.PI/2);DG.wg=g;DG.wm=new THREE.MeshStandardMaterial({color:'#ff8fa8',side:THREE.DoubleSide,roughness:.7,transparent:true,opacity:.93});return g}
function makeDragon({scale=1}={}){const g=new THREE.Group(),inner=new THREE.Group();g.add(inner);Object.assign(g.userData,{inner,dragon:true,bs:scale,cs:scale});inner.scale.setScalar(scale);
  const sd=shadowDisc(.75);g.add(sd);g.userData.sd=sd;const B='#3cc9b7',Bl='#ffe8a3',Wc='#ff8fa8',H='#f6d365';
  mesh(sph(.5,18,14),B,0,.75,0,inner).scale.set(.85,.75,1.35);mesh(sph(.42,16,12),Bl,0,.66,.14,inner).scale.set(.72,.6,1.15);
  const neck=mesh(cap(.17,.42),B,0,1.1,.55,inner);neck.rotation.x=.75;
  const head=new THREE.Group();head.position.set(0,1.42,.84);inner.add(head);g.userData.head=head;mesh(sph(.3,16,12),B,0,0,0,head).scale.set(1,.9,1.1);
  mesh(sph(.2,14,10),B,0,-.07,.27,head).scale.set(.9,.7,1.1);
  [-1,1].forEach(x=>{mesh(sph(.025,6,5),'#2b1a30',x*.07,-.03,.47,head);mesh(sph(.08,10,8),'#ffffff',x*.13,.08,.21,head);mesh(sph(.048,8,6),'#1d1d1d',x*.14,.08,.28,head);
    const hn=mesh(cone(.06,.32,8),H,x*.14,.3,-.1,head);hn.rotation.x=-.6;hn.rotation.z=-x*.25;mesh(sph(.06,8,6),'#ff8fa8',x*.2,-.09,.2,head).scale.set(1,.6,.5)});
  for(let i=0;i<5;i++){const sp=mesh(cone(.07,.18,6),Wc,0,1.07-i*.035,.36-i*.25,inner);sp.rotation.x=-.3}
  const tail=new THREE.Group();tail.position.set(0,.7,-.6);inner.add(tail);let par=tail;const segs=[];
  for(let i=0;i<4;i++){const s=new THREE.Group();s.position.z=i?-.27:0;par.add(s);mesh(sph(.16-i*.028,10,8),B,0,0,-.13,s).scale.set(1,1,1.6);segs.push(s);par=s}
  const tip=mesh(cone(.12,.24,4),Wc,0,0,-.32,par);tip.rotation.x=-Math.PI/2;g.userData.segs=segs;
  const legs=[];[[.28,.45],[-.28,.45],[.28,-.4],[-.28,-.4]].forEach(([x,z])=>{const l=new THREE.Group();l.position.set(x,.46,z);inner.add(l);mesh(cyl(.09,.11,.42,8),B,0,-.21,0,l);mesh(sph(.11,8,6),Bl,0,-.42,.04,l).scale.set(1,.5,1.3);legs.push(l)});g.userData.legs=legs;
  const wg=dgWing(),wings=[];[-1,1].forEach(x=>{const p=new THREE.Group();p.position.set(x*.3,1.02,.12);inner.add(p);const w=new THREE.Mesh(wg,DG.wm);w.scale.x=x;w.castShadow=true;p.add(w);
    const bone=mesh(cyl(.035,.03,1.28,6),'#2aa595',x*.64,.01,.16,p);bone.rotation.z=Math.PI/2;bone.rotation.y=x*.1;wings.push(p)});g.userData.wings=wings;return g}
(function(){const _m=makeAnimal;makeAnimal=function(sp,o){return sp==='dragon'?makeDragon(o||{}):_m(sp,o)}})();
(function(){const _a=animAnimal;animAnimal=function(a,t,mv){if(a&&a.userData&&a.userData.dragon){a.userData.mv=mv;return}return _a(a,t,mv)}})();
function dgAnim(o,t,mv,fly,fast){const u=o.userData,f=fly?(fast?11:7):2.2,amp=fly?(fast?.75:.55):.12,base=fly?.25:-.15;
  u.wings.forEach((p,i)=>{const x=i?1:-1;p.rotation.z=x*(base+Math.sin(t*f)*amp)});u.segs.forEach((s,i)=>s.rotation.y=Math.sin(t*2.2-i*.7)*.28);
  u.legs.forEach((l,i)=>l.rotation.x=fly?.8:mv?Math.sin(t*10+(i%2)*Math.PI)*.5:0);if(u.head)u.head.rotation.y=mv?0:Math.sin(t*.7)*.35}
function dgPets(){return (S.state&&S.state.pets||[]).filter(p=>p.k==='dragon'&&!(p.trip&&p.trip.until>Date.now()))}
function dgOutdoor(c){return c&&(c.fl||0)===0&&!inHouseXZ(c.x,c.z)}
function dgRider(p){const me=LV.me,pt=LV.pt;if(me&&me.act==='dragon'&&DG.pid===p.id)return me;if(pt&&LV.ptPrev&&pt.act==='dragon'&&pt.dg===p.id)return pt;return null}
(function(){const _s=stepPets3D;stepPets3D=function(dt){if(W.pets)W.pets.forEach(o=>{if(o.userData.dragon){o.userData.px=o.position.x;o.userData.pz=o.position.z}});_s(dt);if(!W.ready||!W.pets)return;const t=W.t;
  dgPets().forEach(p=>{const o=W.pets.get(p.id);if(!o||!o.userData.dragon)return;const u=o.userData,own=(p.by===partner()&&LV.ptPrev)?LV.pt:LV.me,rd=dgRider(p),indoor=!rd&&!dgOutdoor(own);
    const ts=rd?DG.s:indoor?.5:u.bs;u.cs+=(ts-u.cs)*Math.min(1,dt*3);u.inner.scale.setScalar(u.cs);let fly=!indoor,fast=false;const gy=Math.max(0,groundY(o.position.x,o.position.z,own.fl===1&&inHouseXZ(o.position.x,o.position.z)?1:0));
    if(rd){o.position.set(rd.x,rd.y-1.0*u.cs,rd.z);o.rotation.y=rd.ry;const sp=Math.hypot(rd.vx||0,rd.vz||0);fast=sp>2;u.inner.rotation.x=-Math.min(.25,sp*.02);o.visible=true}
    else{u.inner.rotation.x=0;const mv=!!own.moving;u.idle=mv?0:(u.idle||0)+dt;
      if(!indoor&&u.idle>5){const a=t*.55+(p.id.charCodeAt(0)%7),tx=own.x+Math.cos(a)*3.4,tz=own.z+Math.sin(a)*3.4;const k=Math.min(1,dt*1.5),px=u.px??o.position.x,pz=u.pz??o.position.z;o.position.x=px+(tx-px)*k;o.position.z=pz+(tz-pz)*k;o.rotation.y=Math.atan2(-Math.sin(a),Math.cos(a));u.hy=(u.hy||1.5)+(3.2-(u.hy||1.5))*Math.min(1,dt)}
      else u.hy=(u.hy||1.5)+((indoor?.55:1.5)-(u.hy||1.5))*Math.min(1,dt*2);
      o.position.y=gy+u.hy+Math.sin(t*2+p.id.length)*(indoor?.08:.22);fast=mv&&!indoor}
    if(u.sd)u.sd.position.y=gy-o.position.y+.03;const tg=o.children.find(c=>c.isSprite);if(tg)tg.position.y=1.9*u.cs+.25;dgAnim(o,t,!!u.mv,fly,fast)})}})();
/* ---------- cưỡi rồng ---------- */
function dgMount(p){const me=LV.me;if(!me||!W.ready)return;if(me.act==='car')return toast('🚗 Xuống xe trước đã nhé');if(!dgOutdoor(me))return toast('Ra ngoài trời mới cưỡi rồng được 🌤️');
  if(dgPets().some(q=>q.id!==p.id&&dgRider(q)===me))return;if(me.act&&me.act!=='dragon')standUp();const o=W.pets&&W.pets.get(p.id);
  me.act='dragon';DG.pid=p.id;DG.land=false;DG.up=0;DG.vx=DG.vz=0;DG.y=o?o.position.y:Math.max(0,groundY(me.x,me.z,0));DG.alt=Math.max(.3,DG.y-Math.max(0,groundY(me.x,me.z,0)));if(o){me.x=o.position.x;me.z=o.position.z}
  DG.dist0=W.dist;W.dist=Math.max(W.dist,10.5);dgHud(true);sfx('jump');haptic([15,30,15]);emote3D(null,'🐉');setTimeout(()=>{if(me.act==='dragon'&&!DG.land)DG.alt=Math.max(DG.alt,3.5)},200);
  toast(`🐉 Bay thôi! Cần điều khiển để lượn · ⬆️⬇️ đổi độ cao · 🛬 hạ cánh`);livePublish3D(true);onceDay('dgride',()=>{addCoins(20);toast('Lần đầu cưỡi rồng hôm nay +20🪙')})}
function dgBoard(){const me=LV.me,pt=LV.pt;if(!me||!pt||pt.act!=='dragon')return;if(me.act&&me.act!=='dragonP')standUp();me.act='dragonP';DG.pid='';dgHud(true,1);sfx('jump');emote3D(null,'💞');
  DG.dist0=W.dist;W.dist=Math.max(W.dist,10.5);toast(`💞 Đã lên rồng cùng ${nm(partner())} — bấm 🛬 để xuống`);livePublish3D(true)}
function dgOff(fall){const me=LV.me;if(!me)return;const was=me.act;me.act='';me.seatY=null;DG.pid='';DG.land=false;DG.up=0;if(DG.dist0)W.dist=DG.dist0;DG.dist0=0;dgHud(false);
  const gy=groundY(me.x,me.z,0);if(fall&&me.y>gy+.5){W.onGround=false;W.vy=0}else{me.y=gy;W.onGround=true}if(was)livePublish3D(true)}
function dgStep(dt){const me=LV.me,o=W.meObj;if(!me||!o)return;
  if(me.act==='dragonP'){const pt=LV.pt;if(!pt||!LV.ptPrev||pt.act!=='dragon'){dgOff(true);toast('🐉 Rồng đã hạ cánh');return}
    me.x=pt.x-Math.sin(pt.ry)*.6;me.z=pt.z-Math.cos(pt.ry)*.6;me.y=pt.y-.04;me.ry=pt.ry;me.seatY=me.y;me.fl=0;me.vx=pt.vx||0;me.vz=pt.vz||0;me.moving=false;me.anim='sit'}
  else{let mx=W.joy.x,mz=W.joy.y;if(W.keys.KeyW||W.keys.ArrowUp)mz=-1;if(W.keys.KeyS||W.keys.ArrowDown)mz=1;if(W.keys.KeyA||W.keys.ArrowLeft)mx=-1;if(W.keys.KeyD||W.keys.ArrowRight)mx=1;
    const mag=Math.min(1,Math.hypot(mx,mz));let vx=0,vz=0;if(mag>.08&&!DG.land){const a=Math.atan2(mx,mz)+W.yaw,sp=(W.run||W.keys.ShiftLeft?15:9)*mag;vx=Math.sin(a)*sp;vz=Math.cos(a)*sp}
    DG.vx+=(vx-DG.vx)*Math.min(1,dt*2.6);DG.vz+=(vz-DG.vz)*Math.min(1,dt*2.6);me.x=clamp(me.x+DG.vx*dt,-155,238);me.z=clamp(me.z+DG.vz*dt,-70,225);
    const up=DG.land?-1.6:DG.up+(W.keys.Space||W.keys.KeyE?1:0)-(W.keys.KeyQ||W.keys.KeyC?1:0);DG.alt=clamp(DG.alt+up*5.5*dt,0,30);
    const gy=Math.max(0,groundY(me.x,me.z,0));DG.y+=(gy+.25+DG.alt-DG.y)*Math.min(1,dt*4);me.y=DG.y+1.0*DG.s;me.seatY=me.y;me.fl=0;
    const sp=Math.hypot(DG.vx,DG.vz);if(sp>.3){const tr=Math.atan2(DG.vx,DG.vz);let d=tr-me.ry;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;me.ry+=d*Math.min(1,dt*3.5)}
    me.vx=DG.vx;me.vz=DG.vz;me.moving=sp>.3;me.anim='sit';if(DG.land&&DG.alt<=.05){dgOff(false);toast('🛬 Hạ cánh an toàn');sfx('jump');return}
    if(W.t-(DG.wT||0)>.42&&sp>1){DG.wT=W.t;try{tone(90+Math.random()*30,.12,'triangle',.018)}catch(e){}}}
  o.position.set(me.x,me.y,me.z);o.rotation.y=me.ry;animChar(o,'sit',W.t);W.px=me.x;W.pz=me.z;livePublish3D(false);p2pPos()}
(function(){const _sp=stepPlayer;stepPlayer=function(dt){const me=LV.me;if(me&&(me.act==='dragon'||me.act==='dragonP'))return dgStep(dt);return _sp(dt)}})();
(function(){const _su=standUp;standUp=function(){const me=LV.me;if(me&&me.act==='dragon'){if(!DG.land&&DG.alt>.6){DG.land=true;toast('🛬 Đang hạ cánh…');return}return dgOff(false)}if(me&&me.act==='dragonP')return dgOff(true);return _su()}})();
(function(){const _j=jump;jump=function(){const me=LV.me;if(me&&me.act==='dragon'){DG.land=false;DG.alt=Math.min(30,DG.alt+3);sfx('jump');return}if(me&&me.act==='dragonP')return;return _j()}})();
(function(){const _a=animChar;animChar=function(o,a,t){return _a(o,a==='dragon'||a==='dragonP'?'sit':a,t)}})();
(function(){const _u=updateCutaway;updateCutaway=function(){_u();const me=LV.me;if(me&&(me.act==='dragon'||me.act==='dragonP')){W.inHouse=false;if(W.roof)W.roof.visible=true;(W.upper||[]).forEach(m=>m.visible=true)}}})();
(function(){const _ld=liveData;liveData=function(){const d=_ld();try{if(LV.me.act==='dragon')d.dg=DG.pid}catch(e){}return d}})();
(function(){const _ar=applyRemote3D;applyRemote3D=function(d,f){const c=LV.pt,px=c&&c.x,pz=c&&c.z,py=c&&c.y,had=!!LV.ptPrev;_ar(d,f);try{if(d&&d.w===partner()&&LV.pt&&LV.ptPrev===d){c.dg=d.dg||'';
  /* đang bay: giữ nội suy mượt, không kéo người ấy về mặt đất mỗi lần nhận tin */if(had&&(d.act==='dragon'||d.act==='dragonP')&&d.sy!=null&&px!=null&&Math.hypot(px-d.x,pz-d.z)<12){c.x=px;c.z=pz;c.y=py}}}catch(e){}}})();
function dgHud(on,pass){const w=W.wrap;if(!w)return;let el=w.querySelector('#dgHud');if(!on){if(el)el.remove();return}if(!el){el=document.createElement('div');el.id='dgHud';el.className='dg-hud';w.appendChild(el)}
  el.innerHTML=pass?`<button data-dg="off" aria-label="Xuống rồng">🛬<span>Xuống</span></button>`:`<button data-dg="up" aria-label="Bay lên">⬆️<span>Lên</span></button><button data-dg="dn" aria-label="Hạ thấp">⬇️<span>Xuống</span></button><button data-dg="off" aria-label="Hạ cánh">🛬<span>Hạ cánh</span></button>`;
  el.querySelectorAll('[data-dg]').forEach(b=>{const k=b.dataset.dg;if(k==='off'){b.onclick=()=>standUp();return}const v=k==='up'?1:-1;
    b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();DG.land=false;DG.up=v;haptic(6)});['pointerup','pointercancel','pointerleave'].forEach(x=>b.addEventListener(x,()=>{DG.up=0}))})}
/* nút tương tác: cưỡi rồng / lên rồng cùng người ấy */
W.extraInter=W.extraInter||[];W.extraInter.push(()=>{const me=LV.me;if(!me||!W.pets||me.act==='dragon'||me.act==='dragonP'||!dgOutdoor(me))return[];const R=[];
  dgPets().forEach(p=>{const o=W.pets.get(p.id);if(!o||dgRider(p))return;R.push({id:'dg_'+p.id,x:o.position.x,z:o.position.z,fl:0,r:4.2,label:()=>`Cưỡi rồng ${p.name}`,icon:'🐉',act:()=>dgMount(p)})});
  const pt=LV.pt;if(pt&&LV.ptPrev&&pt.act==='dragon'&&Math.hypot(pt.x-me.x,pt.z-me.z)<5)R.push({id:'dg_board',x:(pt.x+me.x)/2,z:(pt.z+me.z)/2,fl:0,r:5,label:()=>`Lên rồng cùng ${charLabel(partner())}`,icon:'💞',act:dgBoard});
  return R});
/* trứng rồng nở */
function dgHatch(from){const id=uid();const pet={id,k:'dragon',name:'Rồng con',hunger:90,joy:95,clean:90,t:Date.now(),xp:0,lvl:1,room:'living',by:S.me};setState({pets:[...(S.state.pets||[]),pet]});sfx('fanfare');haptic([20,40,20,40]);
  try{if(LV.me&&W.ready)emote3D('happy','🐉')}catch(e){}
  openSheet('🐣 Trứng nở rồi!',`<div class="hg-box"><div class="hg-e dg-born">🐉</div><b>Một chú rồng con chào đời${from&&from!==S.me?` — quà của ${esc(nm(from))}`:''}!</b><p class="mu sm" style="margin:4px 0 0">Rồng bay theo bạn ngoài trời. Đứng gần rồng để <b>Cưỡi rồng</b> bay lên trời, ${esc(nm(partner()))} có thể lên ngồi cùng.</p></div>
    <div class="field"><label for="dgNm">Đặt tên cho rồng</label><input id="dgNm" maxlength="16" value="Rồng con"></div><button class="btn" id="dgOk">🐉 Đặt tên</button>`,()=>{$('#dgOk').onclick=()=>{const n=$('#dgNm').value.trim().slice(0,16)||'Rồng con';setState({pets:(S.state.pets||[]).map(p=>p.id===id?{...p,name:n}:p)});closeSheet();toast(`🐉 Chào ${n}!`)}})}
(function(){if(typeof viewPets!=='function')return;const _v=viewPets;viewPets=function(m){_v(m);try{const r=m.querySelector('.row');if(!r||m.querySelector('#btnDrg'))return;const b=document.createElement('button');b.className='btn ghost sm';b.id='btnDrg';b.textContent='🐉 Tặng rồng';b.title=`Tặng ${nm(partner())} một quả trứng rồng`;
  b.onclick=()=>{HG.tab='shop';openGifts('shop','pet');HG.sel='degg';hgRender()};r.appendChild(b)}catch(e){}}})();
(function(){const _f=findNear;findNear=function(){_f();const me=LV.me;if(!me||(me.act!=='dragon'&&me.act!=='dragonP'))return;const ic=$('#actIc'),lb=$('#actLb');if(ic)ic.textContent='🛬';if(lb)lb.textContent=me.act==='dragon'?(DG.land?'Đang hạ cánh…':'Hạ cánh'):'Xuống rồng'}})();
