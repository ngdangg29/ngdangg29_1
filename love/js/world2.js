/* ================= 3D: giao diện điều khiển, tương tác, sắp xếp nội thất, chụp ảnh ================= */
function viewHouse(m){
  if(!W.wrap){W.wrap=document.createElement('div');W.wrap.className='w3d';W.wrap.innerHTML=hudHtml();bindHud(W.wrap)}
  m.innerHTML='';m.appendChild(W.wrap);m.classList.add('m3d');
  if(!W.ready){if(!W.loading){const ld=W.wrap.querySelector('.w3d-load');ld.hidden=false;initWorld().then(()=>{ld.hidden=true;resizeW();if(!ls.get('tut3d',false))setTimeout(openTut3D,600)}).catch(e=>{ld.innerHTML=`<div><div style="font-size:42px">⚠️</div><p>${esc(e.message||'Không mở được nhà 3D')}</p><button class="btn" id="w3retry">Thử lại</button></div>`;$('#w3retry').onclick=()=>{W.loading=false;render()}})}}
  else{syncItems();refreshLoveTree();liveStatus3D();updLandSigns()}
  requestAnimationFrame(resizeW);updW();
}
function hudHtml(){return `
  <div class="w3d-load"><div><div class="beat">🏡</div><p>Đang dựng ngôi nhà 3D…</p></div></div>
  <div class="hud-top"><div class="hud-zone" id="hudZone">🏡 Biệt thự</div><div class="hud-pt" id="hudPt"></div></div>
  <div class="hud-tr">
    <button class="hb" data-h="cam" aria-label="Đổi góc nhìn">🎥</button><button class="hb" data-h="map" aria-label="Bản đồ">🗺️</button>
    <button class="hb" data-h="edit" aria-label="Sắp xếp nội thất">✏️</button><button class="hb" data-h="shop" aria-label="Mua đồ">🛍️</button>
    <button class="hb wardbtn" data-h="more" aria-label="Thêm">⋯<i class="dot" id="wardDot" hidden></i></button>
  </div>
  <div class="joy-zone" id="joyZone"><div class="joy-base" id="joyBase"><div class="joy-knob" id="joyKnob"></div></div></div>
  <div class="hud-br">
    <button class="hb big" data-h="act" id="actBtn"><b id="actIc">👋</b><span><span id="actLb">Vẫy tay</span><small id="actSub"></small></span></button><button class="hb actmore" data-h="actmore" id="actMore" aria-label="Thêm hành động" hidden>⋯</button>
    <button class="hb mid" data-h="jump" aria-label="Nhảy">⤴️<span>Nhảy</span></button>
    <button class="hb mid" data-h="run" id="runBtn" aria-label="Chạy">🏃<span>Chạy</span></button>
    <button class="hb mid" data-h="emo" aria-label="Biểu cảm">😊<span>Cảm xúc</span></button>
    <button class="hb mid" data-h="say" aria-label="Nói">💬<span>Nói</span></button>
  </div>
  <div class="edit-bar" id="editBar" hidden></div>
  <div class="say-bar" id="sayBar" hidden><form id="fSay3"><input id="sayIn3" maxlength="60" placeholder="Nói gì đó…" autocomplete="off"><button class="btn" type="submit">Nói</button></form></div>`}
function bindHud(w){
  w.querySelectorAll('[data-h]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();hud(b.dataset.h,e)}));
  // joystick động: chạm bất kỳ đâu ở nửa trái
  const z=w.querySelector('#joyZone'),base=w.querySelector('#joyBase'),knob=w.querySelector('#joyKnob');let id=null,cx=0,cy=0;
  z.addEventListener('pointerdown',e=>{if(W.edit)return;id=e.pointerId;z.setPointerCapture(id);const r=z.getBoundingClientRect();cx=e.clientX;cy=e.clientY;base.style.left=(cx-r.left)+'px';base.style.top=(cy-r.top)+'px';base.classList.add('on');W.joy.active=true});
  z.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;let dx=e.clientX-cx,dy=e.clientY-cy;const d=Math.hypot(dx,dy),R=52;if(d>R){dx*=R/d;dy*=R/d}knob.style.transform=`translate(${dx}px,${dy}px)`;W.joy.x=dx/R;W.joy.y=dy/R});
  const end=e=>{if(e.pointerId!==id)return;id=null;W.joy.x=W.joy.y=0;W.joy.active=false;knob.style.transform='';base.classList.remove('on')};z.addEventListener('pointerup',end);z.addEventListener('pointercancel',end);
  // kéo để xoay camera, chụm 2 ngón để phóng to; chạm nhanh để đi tới
  const pts=new Map();let downAt=null,pinch0=0;
  w.addEventListener('pointerdown',e=>{if(e.target.closest('.hb,.joy-zone,.edit-bar,.say-bar,.hud-pt,button,input,select,textarea,a,label,.car-hud,.drv,.hw48,.rd410h,.dv5x'))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});downAt={x:e.clientX,y:e.clientY,t:performance.now(),moved:false};if(pts.size===2){const [a,b]=[...pts.values()];pinch0=Math.hypot(a.x-b.x,a.y-b.y)}});
  w.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
    if(pts.size===2){const [a,b]=[...pts.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(pinch0){W.dist=clamp(W.dist*pinch0/d,3,22);pinch0=d}return}
    if(downAt&&Math.hypot(e.clientX-downAt.x,e.clientY-downAt.y)>8)downAt.moved=true;
    if(W.edit&&W.sel&&W.dragSel){editDrag(e);return}
    if(downAt&&downAt.moved){W.lastDrag=performance.now();W.yaw-=dx*.008;if(W.cam!=='follow'||true)W.pitch=clamp(W.pitch+dy*.005,.15,1.3)}});
  const up=e=>{const was=pts.has(e.pointerId);pts.delete(e.pointerId);if(pts.size<2)pinch0=0;if(!was||!downAt)return;if(!downAt.moved&&performance.now()-downAt.t<350)tap3D(e);if(W.dragSel){W.dragSel=false;saveSel()}downAt=null};
  w.addEventListener('pointerup',up);w.addEventListener('pointercancel',up);
  w.addEventListener('wheel',e=>{e.preventDefault();W.dist=clamp(W.dist*(e.deltaY>0?1.1:.9),3,22)},{passive:false});
  w.querySelector('#fSay3').onsubmit=e=>{e.preventDefault();const i=w.querySelector('#sayIn3');sendSay3D(i.value);i.value='';w.querySelector('#sayBar').hidden=true;i.blur()};
}
addEventListener('keydown',e=>{if(S.tab!=='house'||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||''))return;W.keys[e.code]=true;if(e.code==='Space'){e.preventDefault();jump()}if(e.code==='KeyE')doAct();if(e.code==='KeyC')cycleCam()});
addEventListener('keyup',e=>{W.keys[e.code]=false});
function hud(k,e){haptic(8);sfx('tap');
  if(k==='cam')cycleCam();if(k==='jump')jump();if(k==='act')doAct(e);
  if(k==='run'){W.run=!W.run;$('#runBtn').classList.toggle('on',W.run)}
  if(k==='emo')openEmotes3D();if(k==='say'){const b=$('#sayBar');b.hidden=!b.hidden;if(!b.hidden)$('#sayIn3').focus()}
  if(k==='edit')toggleEdit();if(k==='shop')openShop();if(k==='ward')openWardrobe();if(k==='shot')shot3D();if(k==='map')openMap();if(k==='eco')openEcoHub();
  if(k==='actmore'&&W.near&&W.near.obj)openItemMenu(W.near.obj);
  if(k==='more')openSheet('Thêm',`<div class="ixg">${[['ward','👗','Phòng thay đồ'],['shot','📸','Chụp ảnh'],['eco','🎯','Nhiệm vụ & ví'],['chat','💬','Chat'],['layout','🪄','Bố trí mẫu'],['gfx','⚙️','Đồ hoạ']].map(([a,e,n])=>`<button class="btn ghost" data-mo="${a}"><b style="font-size:26px">${e}</b>${n}</button>`).join('')}</div>`,b=>b.querySelectorAll('[data-mo]').forEach(x=>x.onclick=()=>{closeSheet();const a=x.dataset.mo;setTimeout(()=>{if(a==='chat')openChat();else if(a==='layout')confirmLayout();else if(a==='gfx')openSettings();else hud(a)},60)}));
}
/* chạm: chọn đồ (sắp xếp) hoặc đi tới điểm */
const RAY={};
function rayHit(e,objs){const r=W.canvas.getBoundingClientRect();RAY.v=RAY.v||new THREE.Vector2();RAY.rc=RAY.rc||new THREE.Raycaster();RAY.v.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);RAY.rc.setFromCamera(RAY.v,W.camera);return RAY.rc.intersectObjects(objs,true)}
function floorPoint(e,y){const r=W.canvas.getBoundingClientRect();RAY.v=RAY.v||new THREE.Vector2();RAY.rc=RAY.rc||new THREE.Raycaster();RAY.v.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);RAY.rc.setFromCamera(RAY.v,W.camera);const pl=new THREE.Plane(new THREE.Vector3(0,1,0),-y),out=new THREE.Vector3();return RAY.rc.ray.intersectPlane(pl,out)}
function tap3D(e){
  if(!W.ready||!LV.me)return;
  if(W.edit){const hits=rayHit(e,[...W.itemObjs.values()]);let o=hits[0]&&hits[0].object;while(o&&!o.userData.item)o=o.parent;if(o){selectItem(o)}else if(W.sel){W.dragSel=false}return}
  // chạm nhân vật người ấy / thú / đồ vật
  const cand=[W.ptObj,...W.itemObjs.values()].filter(Boolean);const hits=rayHit(e,cand);
  if(hits.length){let o=hits[0].object;while(o&&o!==W.ptObj&&!o.userData.item)o=o.parent;if(o===W.ptObj){walkTo(LV.pt.x,LV.pt.z,()=>openIx3D());return}
    if(o&&o.userData.item){const it=o.userData.item,c=C3[it.k];walkTo(it.x+(c.act==='sit'||c.act==='sleep'?0:.9),it.z+(c.act==='sit'||c.act==='sleep'?0:.9),()=>{if(c.act)useItem(o)});return}}
  const p=floorPoint(e,groundY(LV.me.x,LV.me.z,LV.me.fl));if(p)walkTo(p.x,p.z);
}
function walkTo(x,z,cb){W.target={x,z};W.onArrive=cb||null;if(LV.me){LV.me.act='';LV.me.sitOn=null}}

/* ---------- tìm vật tương tác gần nhất ---------- */
function interactables(){
  const list=W.inter.filter(i=>!i.show||i.show());const me=LV.me;
  W.itemObjs.forEach(o=>{const it=o.userData.item,c=C3[it.k];if(!c||!c.act)return;list.push({id:'it_'+it.id,x:it.x,z:it.z,fl:it.fl||0,r:c.cr+1.1,obj:o,label:()=>actLabel(c,o),icon:actIcon(c.act),act:()=>useItem(o)})});
  if(LV.pt&&LV.ptPrev&&W.ptObj&&W.ptObj.visible)list.push({id:'pt',x:LV.pt.x,z:LV.pt.z,fl:LV.pt.fl||0,r:1.8,label:()=>'Tương tác với '+charLabel(partner()),icon:'💞',act:()=>openIx3D()});
  (W.extraInter||[]).forEach(f=>list.push(...f()));
  return list;
}
function findNear(){const me=LV.me;if(!me)return;let best=null,bd=1e9;interactables().forEach(i=>{if((i.fl||0)!==me.fl)return;const d=Math.hypot(i.x-me.x,i.z-me.z);if(d<i.r&&d<bd){bd=d;best=i}});
  W.near=best;const ic=$('#actIc'),lb=$('#actLb');if(!ic)return;const ab=$('#actBtn');
  const sub=$('#actSub'),mo=$('#actMore');if(me.act){ic.textContent='⬆️';lb.textContent='Đứng dậy';sub.textContent=''}else if(best){const A=best.obj?itemActs(best.obj):null;ic.textContent=A&&A[0]?A[0].e:best.icon;lb.textContent=best.label();sub.textContent=best.obj?C3[best.obj.userData.item.k].n:''}else{ic.textContent='👋';lb.textContent='Vẫy tay';sub.textContent=''}ab.classList.toggle('glow',!!best&&!me.act);if(mo)mo.hidden=!(best&&best.obj&&!me.act);
  const z=ZONES.reduce((a,b)=>Math.hypot(b.x-me.x,b.z-me.z)<Math.hypot(a.x-me.x,a.z-me.z)?b:a);const zl=$('#hudZone');if(zl){const rm=roomAt(me.x,me.z,me.fl),t=rm?`${rm} · Tầng ${me.fl+1}`:`${z.e} ${z.n}`;if(zl.textContent!==t)zl.textContent=t}
}
function doAct(e){const me=LV.me;if(!me)return;if(me.act){standUp();findNear();return}
  if(W.near){W.near.act(e);findNear()}else emote3D('wave','👋')}
function actIcon(a){return {sit:'🪑',sleep:'😴',cook:'🍳',tv:'📺',pc:'💻',light:'💡',bath:'🛁',play:'🎹',sing:'🎤',fridge:'🧊',book:'📖',mail:'📮',look:'👀'}[a]||'✋'}
function actLabel(c,o){const on=o.userData.on;return {sit:'Ngồi',sleep:'Nằm nghỉ',cook:'Nấu ăn',tv:on?'Tắt TV':'Bật TV',pc:'Mở máy tính (chat)',light:on?'Tắt đèn':'Bật đèn',bath:'Tắm thư giãn',play:'Chơi đàn',sing:'Hát karaoke',fridge:'Mở tủ lạnh',book:'Đọc sổ kỷ niệm',mail:'Mở hòm thư',look:'Ngắm'}[c.act]+' · '+c.n}
function useItem(o){const it=o.userData.item,c=C3[it.k],me=LV.me;haptic(12);
  const sitAt=()=>{me.x=it.x;me.z=it.z;me.ry=((it.r||0)*Math.PI/2);me.y=groundY(it.x,it.z,it.fl||0)+(c.act==='sleep'?.35:.12)};
  switch(c.act){
    case 'sit':sitAt();me.act='sit';me.sitOn=it.id;break;
    case 'sleep':sitAt();me.act='sleep';me.sitOn=it.id;emote3D(null,'💤');break;
    case 'bath':sitAt();me.act='sit';emote3D(null,'🫧');break;
    case 'cook':me.act='cook';openCooking();break;
    case 'tv':case 'light':o.userData.on=!o.userData.on;applyOn(o);setState({h3:{on:{[it.id]:o.userData.on}}},{silent:true});sfx('tap');break;
    case 'pc':openChat();break;
    case 'play':me.act='play';emote3D(null,'🎵');[0,200,400,600].forEach(t=>setTimeout(()=>sfx('note'),t));break;
    case 'sing':me.act='play';emote3D(null,'🎤');openMusic();break;
    case 'fridge':openBag();break;case 'book':openTimeline();break;case 'mail':openCapsules();break;
    case 'look':emote3D(null,'😍');break;
  }
  livePublish3D(true);
}
function applyOn(o){const on=o.userData.on;o.traverse(m=>{if(m.userData.glow)m.material=M(m.material.color.getStyle(),on?{emissive:'#ffcc66',emissiveIntensity:.9}:{});if(m.userData.screen)m.material=M(on?'#6bb6ff':'#2b2b33',on?{emissive:'#224'}:{})});
  if(o.userData.light){o.remove(o.userData.light);o.userData.light=null}
  if(on&&C3[o.userData.item.k].act==='light'&&quality()!=='low'&&[...W.itemObjs.values()].filter(x=>x.userData.light).length<6){const l=new THREE.PointLight('#ffd29a',1.1,7);l.position.y=1.5;o.add(l);o.userData.light=l}}

/* ---------- đồng bộ nội thất từ dữ liệu chung ---------- */
function syncItems(){
  if(!W.ready)return;migrateH3();const items=(S.state.h3||{}).items||[],seen=new Set(),ons=(S.state.h3||{}).on||{};W.itemCircles=[];
  items.forEach(it=>{const key=JSON.stringify(it);let o=W.itemObjs.get(it.id);seen.add(it.id);
    if(!o||o.userData.key!==key){if(o){W.itemsG.remove(o)}o=buildItem(it);if(!o)return;o.userData.key=key;W.itemsG.add(o);W.itemObjs.set(it.id,o);if(o.userData.spin)(W.spins=W.spins||[]).push(o.userData.spin)}
    o.position.set(it.x,groundY(it.x,it.z,it.fl||0)+(it.y||0)+(it.wh||0),it.z);o.rotation.y=itRot(it);
    const on=!!ons[it.id];if(o.userData.on!==on){o.userData.on=on;applyOn(o)}
    const c=C3[it.k];if(c&&c.cr>0&&!W.edit&&!o.userData.flat&&!o.userData.wall&&!it.y&&!o.userData.nocol){const bb=new THREE.Box3();o.updateMatrixWorld(true);o.traverse(m=>{if(m.isMesh)bb.expandByObject(m)});if(!bb.isEmpty()&&bb.max.y-bb.min.y>.2){const sh=.06;W.itemCircles.push({x:it.x,z:it.z,fl:it.fl||0,id:it.id,box:{x0:bb.min.x+sh,x1:bb.max.x-sh,z0:bb.min.z+sh,z1:bb.max.z-sh}})}}});
  W.itemObjs.forEach((o,id)=>{if(!seen.has(id)){W.itemsG.remove(o);W.itemObjs.delete(id)}});
  if(W.sel&&!W.itemObjs.has(W.sel.userData.item.id))W.sel=null;
}
/* chuyển nội thất bản 2D cũ sang toạ độ 3D, hoặc tạo bộ đồ mặc định */
function migrateH3(){
  if(S.state.h3&&S.state.h3.items)return;
  const items=[],add=(k,x,z,fl=0,r=0)=>items.push({id:uid(),k,x,z,fl,r});LAYOUT.forEach(([k,x,z,fl,r])=>add(k,x,z,fl,r));
  const old=(S.state.house&&S.state.house.rooms)||null;
  if(old){const map={sofa:'sofa_pk',chair:'chair_wd',tv:'tv_bk',clock:'clock_wd',frame:'frm_lk',lamp:'lamp_ye',piano:'piano_bk',bed:'bed_pk',teddy:'dec_bear',mirror:'mir_wh',bath:'bath_w',plant:'pl_mon',bouquet:'pl_pk',rose:'val_rose',balloon:'dec_bal',lantern:'tet_lan',xmas:'xmas_tree',tank:'aqua',disco:'dec_disco',gift:'dec_gift',tree:'tr_oak',palm:'tr_palm',pine:'tr_pine',sunfl:'fb_ye',tulip:'fb_rd',fount:'fount',tent:'tent',swing:'swing_wd',mailbox:'mail',cake:'dec_cake',coffee:'dec_tea',wine:'dec_wine',books:'dec_books',game:'dec_game',guitar:'dec_guitar',radio:'dec_radio',candle:'dec_cnd',pc:'pc'};
    const inv={};Object.values(old).forEach(r=>(r.items||[]).forEach(i=>{const k=map[i.k];if(k&&!['s1','s2','s3','s4','s5','s6','s7','s8','s9'].includes(i.id))inv[k]=(inv[k]||0)+1}));Object.entries(S.state.inv||{}).forEach(([k,c])=>{const m=map[k];if(m&&c>0)inv[m]=(inv[m]||0)+c});
    setState({h3:{items},inv3:inv},{silent:true});if(Object.keys(inv).length)setTimeout(()=>toast('Đồ nội thất cũ đã được chuyển vào Kho đồ 3D 📦'),1500)}
  else setState({h3:{items}},{silent:true});
}
/* ---------- chế độ sắp xếp ---------- */
function toggleEdit(){W.edit=!W.edit;W.sel=null;W.dragSel=false;const b=$('#editBar');b.hidden=!W.edit;W.wrap.classList.toggle('editing',W.edit);renderEditBar();syncItems();if(W.edit)toast('✏️ Chạm vào đồ để chọn, kéo để di chuyển')}
function renderEditBar(){const b=$('#editBar');if(!b||!W.edit)return;const inv=Object.entries(S.state.inv3||{}).filter(([k,c])=>c>0&&C3[k]);
  const it=W.sel&&W.sel.userData.item;
  b.innerHTML=`<div class="eb-row">${it?`<b>${esc(C3[it.k].n)}</b><button class="btn ghost sm" data-e="rot">⟳ Xoay</button><button class="btn ghost sm" data-e="col">🎨 Màu</button><button class="btn ghost sm" data-e="here">📍 Về cạnh tôi</button><button class="btn ghost sm" data-e="store">📦 Cất</button>`:'<span class="mu sm">Chạm vào đồ để chọn · hoặc đặt đồ từ kho:</span>'}<span class="sp"></span><button class="btn ghost sm" data-e="layout">🪄 Bố trí mẫu</button><button class="btn mint sm" data-e="done">✓ Xong</button></div>
    <div class="eb-inv">${inv.length?inv.map(([k,c])=>`<button data-place="${k}" title="${esc(C3[k].n)}"><b>${C3[k].e}</b><span>${esc(C3[k].n)}</span><i>x${c}</i></button>`).join(''):'<span class="mu sm">Kho trống — vào 🛍️ để mua thêm</span>'}</div>
    ${it&&W.pickCol?`<div class="eb-col">${['',...SHIRTS,'#b98552','#7a5236','#f7f3ee','#2b2b33','#9aa3ad'].map(c=>`<button data-c="${c}" style="background:${c||'conic-gradient(red,yellow,lime,cyan,blue,magenta,red)'}" aria-label="${c||'Màu gốc'}"></button>`).join('')}</div>`:''}`;
  b.querySelectorAll('[data-e]').forEach(x=>x.onclick=()=>editAct(x.dataset.e));b.querySelectorAll('[data-place]').forEach(x=>x.onclick=()=>placeNew(x.dataset.place));
  b.querySelectorAll('[data-c]').forEach(x=>x.onclick=()=>{const it=W.sel.userData.item;updItem(it.id,{col:x.dataset.c||undefined});W.pickCol=false});
}
function selectItem(o){if(W.sel)W.sel.traverse(m=>{if(m.isMesh&&m.userData.sm){m.material=m.userData.sm;delete m.userData.sm}});W.sel=o;W.dragSel=true;W.pickCol=false;o.traverse(m=>{if(m.isMesh&&m.material&&m.material.color){m.userData.sm=m.material;m.material=M(m.material.color.getStyle(),{emissive:'#ff5f86',emissiveIntensity:.35})}});renderEditBar();haptic(10)}
function editDrag(e){const it=W.sel.userData.item,p=floorPoint(e,groundY(it.x,it.z,it.fl||0));if(!p)return;W.sel.position.x=Math.round(p.x*4)/4;W.sel.position.z=Math.round(p.z*4)/4}
function saveSel(){if(!W.sel)return;const it=W.sel.userData.item;const s=snapWall({...it,x:W.sel.position.x,z:W.sel.position.z});updItem(it.id,{x:s.x,z:s.z,fl:it.fl||0,r:s.r??it.r})}
function updItem(id,patch){const items=(S.state.h3.items||[]).map(i=>{if(i.id!==id)return i;const n={...i,...patch};if(n.col===undefined)delete n.col;return n});setState({h3:{items}},{silent:true});const keepId=id;syncItems();const o=W.itemObjs.get(keepId);if(o&&W.edit)selectItem(o)}
function editAct(k){const it=W.sel&&W.sel.userData.item;
  if(k==='done'){toggleEdit();return}if(k==='layout'){confirmLayout();return}if(!it)return;
  if(k==='rot')updItem(it.id,{r:((it.r||0)+1)%4});
  if(k==='col'){W.pickCol=!W.pickCol;renderEditBar()}
  if(k==='here'){const me=LV.me;updItem(it.id,{x:me.x+Math.sin(me.ry)*1.5,z:me.z+Math.cos(me.ry)*1.5,fl:me.fl})}
  if(k==='store'){setState({h3:{items:S.state.h3.items.filter(i=>i.id!==it.id)},inv3:{[it.k]:((S.state.inv3||{})[it.k]||0)+1}},{silent:true});W.sel=null;syncItems();renderEditBar()}
}
function placeNew(k){const me=LV.me,id=uid();const it=snapWall({id,k,x:+(me.x+Math.sin(me.ry)*1.6).toFixed(2),z:+(me.z+Math.cos(me.ry)*1.6).toFixed(2),fl:me.fl,r:Math.round(((me.ry+Math.PI)%(2*Math.PI))/(Math.PI/2))%4});
  setState({h3:{items:[...(S.state.h3.items||[]),it]},inv3:{[k]:((S.state.inv3||{})[k]||0)-1}},{silent:true});syncItems();const o=W.itemObjs.get(id);if(o)selectItem(o);questProg('decor');}
/* ---------- chụp ảnh 3D ---------- */
function shot3D(){if(!W.ready)return;W.renderer.render(W.scene,W.camera);let url;try{url=W.canvas.toDataURL('image/jpeg',.9)}catch(e){toast('Máy chưa cho chụp ảnh');return}
  sfx('open');const fl=document.createElement('div');fl.className='flash';document.body.appendChild(fl);setTimeout(()=>fl.remove(),400);
  openSheet('Ảnh chụp ngôi nhà 📸',`<img src="${url}" alt="Ảnh chụp nhà 3D" style="width:100%;border-radius:14px"><div class="row"><button class="btn" id="shAlb">📷 Lưu album chung</button><button class="btn ghost" id="shChat">💬 Gửi vào chat</button><button class="btn ghost" id="shDl">⬇️ Tải về</button></div>`,()=>{
    const small=()=>{const c=document.createElement('canvas'),i=new Image();return new Promise(r=>{i.onload=()=>{const s=Math.min(1,1280/i.width);c.width=i.width*s;c.height=i.height*s;c.getContext('2d').drawImage(i,0,0,c.width,c.height);r(c.toDataURL('image/jpeg',.72))};i.src=url})};
    $('#shAlb').onclick=async()=>{await S.B.col('photos').add({from:S.me,t:Date.now(),img:await small(),cap:'Ngôi nhà của đôi ta 🏡'});toast('Đã lưu vào album');closeSheet()};
    $('#shChat').onclick=async()=>{await S.B.col('notes').add({from:S.me,t:Date.now(),kind:'img',img:await small(),text:''});toast('Đã gửi vào chat');closeSheet()};
    $('#shDl').onclick=()=>saveFile(dataUrlToBlob(url),'nha-doi-ta-'+todayKey()+'.jpg')});
}
/* ---------- bản đồ dịch chuyển ---------- */
function openMap(){openSheet('Bản đồ 🗺️',`<div class="mapgrid">${ZONES.map(z=>{const lk=(z.k==='pond'&&!hasLand('pond'))||(z.k==='beach'&&!hasLand('beach'))||(z.k==='forest'&&!hasLand('forest'))||(typeof zoneLock48==='function'&&zoneLock48(z.k));return `<button class="si" data-tp="${z.k}"><div class="e">${z.e}</div><div class="nm">${z.n}</div>${lk?'<span class="mu sm">🔒 chưa mua</span>':''}</button>`}).join('')}</div><p class="mu sm" style="margin:0">Chạm để dịch chuyển tới khu đó.</p>`,b=>{
  b.querySelectorAll('[data-tp]').forEach(x=>x.onclick=()=>{const z=ZONES.find(q=>q.k===x.dataset.tp);if(typeof zoneLock48==='function'&&zoneLock48(z.k)){closeSheet();setTimeout(()=>openBuild48(z.k==='island'?'isl':'west'),80);return}const me=LV.me;me.fl=0;me.x=z.x+(z.k==='house'?-2.25:0);me.z=z.z+(z.k==='house'?8:z.k==='town'?-10:3);me.y=0;W.target=null;closeSheet();livePublish3D(true);sfx('open')})})}
function updLandSigns(){(W.landSigns||[]).forEach(s=>s.visible=!hasLand(s.userData.land))}
/* ---------- hướng dẫn 3D lần đầu ---------- */
function openTut3D(){const steps=[['🕹️','Di chuyển','Đặt ngón tay ở <b>nửa trái màn hình</b> rồi kéo để đi 360°. Kéo xa hết cỡ là chạy. Hoặc <b>chạm lên sàn</b> để đi tới đó.'],
  ['👆','Xoay & phóng to','Kéo ở <b>nửa phải</b> để xoay camera. Chụm 2 ngón để phóng to/thu nhỏ. Nút <b>🎥</b> đổi 4 góc nhìn.'],
  ['✋','Tương tác','Lại gần sofa, giường, bếp, TV, đèn, cây, thú cưng, người ấy… nút tròn lớn bên phải sẽ đổi thành việc có thể làm: Ngồi, Bật TV, Ôm…'],
  ['🗺️','Khám phá & kiếm xu','🗺️ để đi nhanh tới trang trại, ao cá, thị trấn. 🎯 xem nhiệm vụ, vòng quay, thành tựu. ✏️ sắp xếp nội thất, 🛍️ mua đồ.']];
  let i=0;const show=()=>{const s=steps[i];openSheet(`Hướng dẫn nhà 3D · ${i+1}/${steps.length}`,`<div class="tour"><div class="tic">${s[0]}</div><h3>${s[1]}</h3><p>${s[2]}</p></div><div class="row"><button class="btn ghost" id="t3s">Bỏ qua</button><span class="sp"></span><button class="btn" id="t3n">${i<steps.length-1?'Tiếp →':'Vào nhà 🏡'}</button></div>`,()=>{
    $('#t3n').onclick=()=>{if(i<steps.length-1){i++;show()}else{ls.set('tut3d',true);closeSheet()}};$('#t3s').onclick=()=>{ls.set('tut3d',true);closeSheet()}})};show()}

function confirmLayout(){openSheet('Bố trí mẫu 🪄',`<p style="margin:0">Sắp xếp lại toàn bộ nội thất theo mẫu gọn gàng, đúng từng phòng (phòng khách, bếp, phòng làm việc, phòng ngủ, phòng tắm, ban công, vườn). Đồ không nằm trong mẫu sẽ được <b>cất vào Kho</b>, không mất món nào.</p><button class="btn" id="lyGo">🪄 Bố trí ngay</button>`,()=>{$('#lyGo').onclick=()=>{closeSheet();applyLayout()}})}
