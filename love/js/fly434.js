/* ================= 4.35: ✈️ Bay cùng nhau · 🎒 bế & cõng mượt =================
   A) Máy bay chở 2 người: mua vé chọn “👫 Mời người ấy bay cùng” → người ấy nhận thẻ mời, bấm “Lên máy bay”
      là ngồi ghế sau cùng chuyến (đồng bộ theo mốc giờ cất cánh). Mỗi người nhảy dù riêng, đáp xuống cạnh nhau.
      Hai máy dựng cùng một đường bay theo mã điểm đến → nhìn thấy nhau đúng vị trí, không bị lệch.
   B) Khi ngồi chung một chuyến (máy bay, cáp treo, tàu lượn…): vẽ người ấy ngay tại ghế của họ trên xe mình,
      không phụ thuộc độ trễ mạng → không còn cảnh người ấy bị tụt lại phía sau phương tiện.
   C) Bế & cõng: người bế/cõng vẽ người được bế bám sát ngay trên máy mình (không trễ mạng); người được bế
      cập nhật vị trí cùng khung hình với người bế (hết rung giật); lúc mới bế, nhân vật trượt mềm vào tư thế. */
const FLY35={inv:null};
const flyK35=zk=>'fly31_'+zk,chK35=(zk,s)=>'chute31_'+zk+'_'+(s?1:0);
function flyZone35(zk){return ZONES.find(q=>q.k===zk)}
/* dựng đường bay giống hệt nhau trên cả hai máy (chỉ phụ thuộc điểm đến) */
function flyDefs35(zk){const z=flyZone35(zk);if(!z||typeof rideDef48!=='function')return null;const k=flyK35(zk);if(RIDE48[k])return RIDE48[k];
  const gx=zk==='house'?-2.25:z.x,gz=zk==='house'?12:z.z+3,gy=groundY(gx,gz,0),E=[236,28,112],dx=gx-E[0],dz=gz-E[2],L=Math.hypot(dx,dz)||1,ux=dx/L,uz=dz/L,cr=Math.max(38,gy+30);
  const pts=[[RW31.x1-3,.75,RW31.z],[RW31.x1-22,.75,RW31.z],[RW31.x0+20,2.4,RW31.z],[RW31.x0-6,11,RW31.z-3],[E[0],E[1],E[2]],[E[0]+dx*.5,cr,E[2]+dz*.5],[gx-ux*26,gy+26,gz-uz*26],[gx-ux*5,gy+17,gz-uz*5]];
  [0,1].forEach(s=>{const ox=s?-1.4:1,oz=s?.4:1;rideDef48(chK35(zk,s),{n:'Nhảy dù',e:'🪂',pts:[[gx+(s?-.8:0),gy+16+(s?1.2:0),gz],[gx+ox*.6,gy+8,gz+oz*.6],[gx+ox,gy+.55,gz+oz]],v:3.4,upright:true,reward:5,seats:[[0,.5,0]],end:{x:gx+ox,z:gz+oz},veh:chute31,
    onEnd:()=>{toast(`🪂 Đáp xuống ${z.e} ${z.n} an toàn!`);haptic(20)}})});
  return rideDef48(k,{n:'Chuyến bay tới '+z.n,e:'✈️',pts,v:21,reward:8,seats:[[0,.55,.9],[0,.55,-.4]],end:{x:gx,z:gz},veh:()=>plane31(),
    onStart:()=>{noise31()},tick:()=>{const R=W48.r;if(R&&R.veh.userData.prop)R.veh.userData.prop.rotation.z+=.9},
    onEnd:()=>{const s=FLY35.seat||0;setTimeout(()=>{rideStart48(chK35(zk,s),0,Date.now()+(s?600:0));toast('🪂 Nhảy dù!')},30+(s?600:0))}})}
const ptHere35=()=>!!(LV.pt&&LV.ptPrev&&typeof ptOn==='function'&&ptOn(LV.ptPrev));
/* bay: một mình hoặc mời người ấy */
fly31=function(z,tg){const me=LV.me;if(!me||!z||typeof rideDef48!=='function')return;if(W48.r){toast('Đang trong một chuyến đi khác');return}if(me.act==='car'){toast('🚗 Xuống xe trước rồi lên máy bay nhé');return}
  const two=!!tg&&ptHere35();if(!spend(two?25:15))return;flyDefs35(z.k);const t0=Date.now()+(two?14000:0);FLY35.seat=0;rideStart48(flyK35(z.k),0,t0);
  if(two){sendIx('fly35',{z:z.k,t0});toast(`🛫 Đang chờ ${nm(partner())} lên ghế sau — máy bay cất cánh sau 14 giây hoặc ngay khi người ấy lên 💞`)}else toast(`✈️ Cất cánh! Bay tới ${z.e} ${z.n}…`)};
openFly31=function(){const L=flyList31(),pt=ptHere35(),tg=pt&&ls.get('fly35tg',true);
  openSheet('✈️ Sân bay Đôi Ta — chọn nơi bay tới',`<p class="mu sm" style="margin:0">Máy bay cất cánh, bay ngang thế giới rồi nhảy dù 🪂 xuống nơi đã chọn. Vé 15 🪙/người, đi đôi 25 🪙 cả hai. Lần đầu mỗi ngày được thưởng.</p>
    ${pt?`<label class="row fl35"><input type="checkbox" id="fl35tg" ${tg?'checked':''} style="width:auto"> 👫 Mời <b>${esc(nm(partner()))}</b> bay cùng (ngồi ghế sau)</label>`:`<p class="mu sm" style="margin:0">👫 Khi ${esc(nm(partner()))} đang online có thể mời bay cùng.</p>`}
    <div class="ixg">${L.map(z=>`<button class="btn ghost" data-fl="${z.k}"><b style="font-size:24px">${z.e}</b>${esc(z.n)}</button>`).join('')}</div>`,()=>{
    const c=document.getElementById('fl35tg');if(c)c.onchange=()=>ls.set('fly35tg',c.checked);
    document.querySelectorAll('.sheet [data-fl]').forEach(b=>b.onclick=()=>{const z=ZONES.find(q=>q.k===b.dataset.fl),two=!!(c&&c.checked);if(c)ls.set('fly35tg',two);closeSheet();setTimeout(()=>fly31(z,two),80)})})};
/* thẻ mời lên máy bay */
function flyLeft35(I){const d=RIDE48[flyK35(I.z)];return d?d.dur-(Date.now()-I.t0)/1000:0}
function flyCard35(){const w=W.wrap;let el=document.getElementById('fi435');const I=FLY35.inv;
  if(!I||!w||!W.ready||flyLeft35(I)<8||(W48.r&&/^(fly31|chute31)_/.test(W48.r.k))){if(el)el.remove();if(I&&flyLeft35(I)<8)FLY35.inv=null;return}
  const z=flyZone35(I.z);if(!el){el=document.createElement('div');el.id='fi435';el.className='fi435';w.appendChild(el);
    el.onclick=e=>{const b=e.target.closest('[data-f]');if(!b)return;e.stopPropagation();if(b.dataset.f==='go')flyJoin35();else{FLY35.inv=null;sendIx('fly35no');el.remove()}}}
  const h=`<b>✈️ ${esc(nm(partner()))} mời bạn bay cùng</b><span>tới ${z?z.e+' '+esc(z.n):''} · còn ${Math.max(0,Math.round(flyLeft35(I)-8))} giây để lên</span><div><button class="btn sm" data-f="go">🛫 Lên máy bay</button><button class="btn ghost sm" data-f="no">Để sau</button></div>`;
  if(el.dataset.h!==h){el.dataset.h=h;el.innerHTML=h}}
function flyJoin35(){const I=FLY35.inv,me=LV.me;if(!I||!me)return;if(W48.r){if(/^(fly31|chute31)_/.test(W48.r.k)){FLY35.inv=null;return}rideEnd48(false)}if(me.act==='car'&&typeof exitCar==='function')try{exitCar()}catch(e){}
  if(W.link&&typeof endLink==='function')endLink();if(me.link)me.link='';
  if(!flyDefs35(I.z)){toast('Không tìm thấy điểm đến');return}FLY35.seat=1;FLY35.inv=null;rideStart48(flyK35(I.z),1,I.t0);const z=flyZone35(I.z);
  toast(`🛫 Đã lên máy bay cùng ${nm(partner())} — bay tới ${z.e} ${z.n} 💞`);sendIx('fly35ok');const c=document.getElementById('fi435');if(c)c.remove()}
(function(){const _g=gotIx3D;gotIx3D=function(ix){
  if(ix.k==='fly35'){FLY35.inv={z:ix.z,t0:ix.t0};const z=flyZone35(ix.z);const m=`✈️ ${charLabel(partner())} mời bạn bay cùng tới ${z?z.e+' '+z.n:''}`;try{notify('Nhà Của Đôi Ta',m)}catch(e){}sfx('notify');haptic([20,40,20]);
    if(!(W.ready&&S.tab==='house'))toast(m+' — vào Biệt thự để lên máy bay');flyCard35();return}
  if(ix.k==='fly35ok'){toast(`💞 ${nm(partner())} đã lên máy bay — cất cánh!`);sfx('love');const R=W48.r;if(R&&/^fly31_/.test(R.k)&&R.t0-Date.now()>2500){R.t0=Date.now()+2000;sendIx('fly35go',{t0:R.t0})}return}
  if(ix.k==='fly35go'){const R=W48.r;if(R&&/^fly31_/.test(R.k)){R.t0=ix.t0;livePublish3D(true)}return}
  if(ix.k==='fly35no'){toast(`${nm(partner())} để dịp khác bay cùng nhé`);return}
  return _g(ix)}})();
/* nhìn chuyến bay/dù của người ấy: dựng đường bay theo mã điểm đến nếu máy mình chưa có */
(function(){const _v=ridePtVis48;ridePtVis48=function(){const R=LV.pt&&LV.pt.r48;if(R&&R.k&&!RIDE48[R.k]){const m=/^fly31_(.+)$/.exec(R.k)||/^chute31_(.+)_\d$/.exec(R.k);if(m)try{flyDefs35(m[1])}catch(e){}}return _v.apply(this,arguments)}})();
/* ---------- vẽ người ấy bám chặt: ngồi chung xe & bế/cõng ---------- */
const V35={v:null,q:null};
function lockPt35(dt){const o=W.ptObj,c=LV.pt,me=LV.me,P=LV.ptPrev;if(!o||!c||!me||!P||!ptOn(P))return;
  /* 1) ngồi chung một chuyến */
  const R=W48.r,pr=c.r48;if(R&&pr&&c.act==='ride48'&&pr.k===R.k&&Math.abs(pr.t0-R.t0)<1500&&pr.s!==R.seat&&R.veh){const d=RIDE48[R.k],st=(d.seats||[[-.32,.5,0],[.32,.5,0]])[pr.s]||[0,.5,0];
    const v=V35.v||(V35.v=new THREE.Vector3());v.set(st[0],st[1],st[2]);R.veh.localToWorld(v);c.x=v.x;c.z=v.z;c.y=v.y-.45;o.rotation.order='YXZ';o.position.set(c.x,c.y,c.z);o.rotation.copy(W.meObj.rotation);c.ry=me.ry;return}
  /* 2) mình đang bế/cõng người ấy */
  if((me.link==='piggy'||me.link==='carry')&&P.lk==='carried'){const mo=W.meObj,pig=me.link==='piggy',off=pig?-.32:.3,ry=me.ry||0,tx=me.x+Math.sin(ry)*off,tz=me.z+Math.cos(ry)*off,ty=mo.position.y+(pig?.62:.42);
    let Q=V35.q;if(!Q){if(Math.hypot(o.position.x-me.x,o.position.z-me.z)>4)return;Q=V35.q={x:o.position.x,y:o.position.y,z:o.position.z}}
    const d=Math.hypot(tx-Q.x,tz-Q.z),k=d>.6?Math.min(1,dt*12):1;Q.x+=(tx-Q.x)*k;Q.z+=(tz-Q.z)*k;Q.y+=(ty-Q.y)*k;c.x=Q.x;c.z=Q.z;c.y=Q.y;c.ry=ry+(pig?0:Math.PI/2);o.position.set(Q.x,Q.y,Q.z);o.rotation.y=c.ry;return}
  V35.q=null}
function lockMe35(dt){const L=W.link,me=LV.me,c=LV.pt,mo=W.meObj;if(!L||!me||!c||!mo||(L.k!=='piggy'&&L.k!=='carry')||me.act!=='sit')return;
  const pig=L.k==='piggy',off=pig?-.32:.3,ry=c.ry||0,tx=c.x+Math.sin(ry)*off,tz=c.z+Math.cos(ry)*off,ty=(W.ptObj?W.ptObj.position.y:c.y)+(pig?.62:.42),d=Math.hypot(tx-mo.position.x,tz-mo.position.z),k=d>.6?Math.min(1,dt*10):1;
  me.x=mo.position.x+(tx-mo.position.x)*k;me.z=mo.position.z+(tz-mo.position.z)*k;me.seatY=mo.position.y+(ty-mo.position.y)*k;me.y=me.seatY;me.ry=ry+(pig?0:Math.PI/2);mo.position.set(me.x,me.seatY,me.z);mo.rotation.y=me.ry}
(function(){const _s=stepPartner3D;stepPartner3D=function(dt){const r=_s.apply(this,arguments);try{lockPt35(dt||.016);lockMe35(dt||.016)}catch(e){}return r}})();
let t35=0;W.ticks=W.ticks||[];W.ticks.push(dt=>{t35+=dt;if(t35<.5)return;t35=0;if(FLY35.inv)flyCard35();
  const it=W.inter&&W.inter.find(i=>i.id==='a31_ve');if(it&&it.act!==openFly31){it.act=openFly31;it.label=()=>ptHere35()?`✈️ Mua vé máy bay — bay cùng ${charLabel(partner())}?`:'✈️ Mua vé máy bay — bay tới…'}});
/* cõng/bế: có thời gian chờ lúc bắt đầu (đang đi tới, mạng chưa báo người ấy đã lên lưng) → không tự huỷ ngay */
(function(){if(typeof stepLink!=='function')return;const _s=stepLink;stepLink=function(dt){const me=LV.me;if(me){const k=me.link==='piggy'||me.link==='carry'?me.link:'';if(k){if(me._lk35!==k){me._lk35=k;W.lk35=W.t}if(W.t-(W.lk35||0)<12)W.lkT=W.t}else me._lk35=''}return _s.apply(this,arguments)}})();
/* khi đang ngồi máy bay/cáp treo… ẩn nút xoay camera (đè cột nút) */
W.ticks.push(()=>{const w=W.wrap;if(w)w.classList.toggle('r48on',!!(LV.me&&LV.me.act==='ride48'))});
