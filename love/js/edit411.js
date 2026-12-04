/* ================= 4.11.1: Phá tường tự xây dễ hơn · Quản lý tường · Bật/tắt chỉ số nhanh =================
   - Trước đây khi chạm vào MẶT tường, điểm chạm bị chiếu xuống sàn phía sau tường nên không nhận ra → lại bắt đầu xây tường mới
     ("Tường ngắn quá"). Nay chạm trúng thân tường là hỏi phá ngay (tường nháy đỏ để biết đúng bức nào).
   - 🧱 Quản lý tường tự xây: danh sách mọi bức tường (tầng, dài, cách bao xa), phá từng bức hoặc phá tất cả (hoàn 10🪙/bức).
   - 📊 Bật/tắt thanh chỉ số màu (😄🍔⚡…) ngay trong menu ⋯ và ô tìm kiếm. */
function cwList411(){return Object.entries((S.state.h3||{}).cw||{}).filter(([,w])=>w)}
function cwHit411(e){const ms=(W.cwMeshes||[]).filter(m=>m.visible&&m.parent);if(!ms.length||!W.camera||!W.canvas)return null;const r=W.canvas.getBoundingClientRect();
  const v=new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),rc=new THREE.Raycaster();rc.setFromCamera(v,W.camera);
  const h=rc.intersectObjects(ms,true)[0];if(!h)return null;let o=h.object;while(o&&!(o.userData&&o.userData.cw))o=o.parent;return o?o.userData.cw:null}
function cwFlash411(id,on){const m=(W.cwMeshes||[]).find(q=>q.userData.cw===id);if(!m)return;if(on){if(!m.userData.m0){m.userData.m0=m.material;m.material=m.material.clone();m.material.color.set('#ff4d6d');if(m.material.emissive)m.material.emissive.set('#661020')}}
  else if(m.userData.m0){m.material.dispose();m.material=m.userData.m0;m.userData.m0=null}}
function cwDel411(ids){ids=ids.filter(i=>((S.state.h3||{}).cw||{})[i]);if(!ids.length)return;if(typeof pushUndo==='function')pushUndo();const p={};ids.forEach(i=>p[i]=null);
  setState({h3:{cw:p}},{silent:true});addCoins(10*ids.length);buildCustomWalls();applyWallpaper();sfx('pop');haptic&&haptic(15);toast(ids.length>1?`🔨 Đã phá ${ids.length} bức tường · hoàn ${10*ids.length}🪙`:'🔨 Đã phá tường · hoàn 10🪙')}
function cwAsk411(id){const w=((S.state.h3||{}).cw||{})[id];if(!w)return;cwFlash411(id,true);const L=Math.hypot(w.x2-w.x1,w.z2-w.z1).toFixed(1);let done=false;
  openSheet('Phá tường 🔨',`<p style="margin:0">Phá bức tường <b>đang nháy đỏ</b> (dài ${L} m${w.fl?`, tầng ${w.fl+1}`:''})? Hoàn lại 10🪙.</p><div class="row" style="gap:8px"><button class="btn" id="cwDel">🔨 Phá tường</button><button class="btn ghost" id="cwAll">🧱 Xem tất cả tường</button></div>`,()=>{
    $('#cwDel').onclick=()=>{done=true;cwFlash411(id,false);closeSheet();cwDel411([id])};$('#cwAll').onclick=()=>{cwFlash411(id,false);closeSheet();setTimeout(openCw411,80)}});
  try{W.renderer.render(W.scene,W.camera)}catch(e){}/* vòng lặp dừng khi mở bảng — vẽ lại 1 khung để thấy tường đỏ */
  const t=setInterval(()=>{if(!document.getElementById('scrim')){clearInterval(t);if(!done)cwFlash411(id,false)}},300)}
/* chạm trúng thân tường khi đang ở chế độ xây/phá tường → hỏi phá; vẫn giữ cách cũ (chạm sát chân tường) */
(function(){const _t=tap3D;tap3D=function(e){try{if(W.edit&&W.wallMode&&!W.wallA){const id=cwHit411(e);if(id){cwAsk411(id);return}}}catch(err){console.warn('cw411',err)}return _t.apply(this,arguments)}})();
function openCw411(){const me=LV.me,L=cwList411().map(([id,w])=>({id,w,len:Math.hypot(w.x2-w.x1,w.z2-w.z1),d:me?Math.hypot((w.x1+w.x2)/2-me.x,(w.z1+w.z2)/2-me.z):0})).sort((a,b)=>a.d-b.d);
  openSheet('🧱 Tường tự xây',L.length?`<p class="mu sm" style="margin:0">${L.length} bức tường · chạm 🔨 để phá (hoàn 10🪙/bức). Cả hai người đều phá được.</p>
    <div class="pm49l">${L.map((q,i)=>`<div class="pm49r"><span class="e">🧱</span><div class="sp"><b>Tường ${i+1}</b> <span class="mu sm">dài ${q.len.toFixed(1)} m · ${q.w.fl?'tầng '+(q.w.fl+1):'tầng trệt'} · cách ${Math.round(q.d)} m</span></div><button class="btn ghost sm" data-cs="${q.id}" aria-label="Nháy đỏ để tìm">👁️</button><button class="btn sm" data-cd="${q.id}">🔨 Phá</button></div>`).join('')}</div>
    <button class="btn ghost" id="cwAllDel">🔨 Phá tất cả (${L.length})</button>`:'<p class="mu" style="margin:0">Chưa có bức tường tự xây nào. Vào ✏️ Sửa nhà → 🧱 Xây/phá tường để xây.</p>',b=>{
    b.querySelectorAll('[data-cd]').forEach(x=>x.onclick=()=>{cwDel411([x.dataset.cd]);setTimeout(openCw411,120)});
    b.querySelectorAll('[data-cs]').forEach(x=>x.onclick=()=>{const id=x.dataset.cs;closeSheet();cwFlash411(id,true);const w=((S.state.h3||{}).cw||{})[id];if(w&&me){W.yaw=Math.atan2(me.x-(w.x1+w.x2)/2,me.z-(w.z1+w.z2)/2)}toast('👁️ Bức tường đang nháy đỏ');setTimeout(()=>cwFlash411(id,false),3500)});
    const a=b.querySelector('#cwAllDel');if(a)a.onclick=()=>{if(a.dataset.ok){cwDel411(L.map(q=>q.id));closeSheet();return}a.dataset.ok=1;a.textContent='Chắc chắn? Chạm lần nữa để phá tất cả';a.classList.remove('ghost')}})}
/* nút quản lý trong thanh sửa nhà */
(function(){const _r=renderEditBar;renderEditBar=function(){const r=_r.apply(this,arguments);try{const x=document.querySelector('#editBar .eb-x');if(x&&!x.querySelector('[data-x411]')&&cwList411().length){const b=document.createElement('button');b.className='btn ghost sm';b.dataset.x411='1';b.textContent=`🔨 Quản lý tường (${cwList411().length})`;b.onclick=openCw411;const w=x.querySelector('[data-x=wall]');w?w.after(b):x.appendChild(b)}}catch(e){}return r}})();

/* ---------- 📊 bật/tắt chỉ số nhanh ---------- */
function statsTg411(){const on=!statsOn();if(!on)addNeed({});ls.set('stats',on);if(on)addNeed({});updNeedsHud();toast(on?'📊 Đã bật lại thanh chỉ số':'📊 Đã tắt thanh chỉ số — nhân vật luôn vui vẻ, không cần chăm sóc');try{layoutHud()}catch(e){}}
(function(){const _h=hud;hud=function(k,e){const r=_h.apply(this,arguments);if(k==='more'){const g=document.querySelector('.sheet .ixg');if(g&&!g._s411){g._s411=1;
  const b=document.createElement('button');b.className='btn ghost';b.innerHTML=`<b style="font-size:26px">📊</b>${statsOn()?'Tắt thanh chỉ số':'Bật thanh chỉ số'}`;b.onclick=()=>{closeSheet();setTimeout(statsTg411,60)};g.appendChild(b);
  const c=document.createElement('button');c.className='btn ghost';c.innerHTML='<b style="font-size:26px">🧱</b>Tường tự xây';c.onclick=()=>{closeSheet();setTimeout(openCw411,60)};g.appendChild(c)}}return r}})();
(function(){if(typeof searchIndex!=='function')return;const _s=searchIndex;searchIndex=function(){const L=_s();
  [['📊',()=>statsOn()?'Tắt thanh chỉ số':'Bật thanh chỉ số','tat bat chi so mau nhu cau tam trang an ngu vui sach',statsTg411],['🧱',()=>'Phá tường tự xây','pha tuong xay tuong quan ly tuong xoa tuong',openCw411]]
  .forEach(([e,n,k,f])=>L.push({e,n:n(),k:norm44(n()+' '+k),f:()=>f()}));return L}})();
