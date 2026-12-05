/* ================= 4.26: 🎚️ Mật độ thế giới — chỉnh riêng từng loại =================
   🚶 Người đi đường · 🚗 Xe cộ (ô tô phố, xe máy, cao tốc) · 🐾 Động vật (thú quanh khu, chim bồ câu) · 👹 Quái vật
   Mỗi loại 5 mức: Tắt · Ít · Vừa · Đông · Rất đông. Động vật & quái đổi ngay; người & xe áp dụng sau khi tải lại (app tự tải lại). */
const DEN_L=['Tắt','Ít','Vừa','Đông','Rất đông'],DEN_K=['off','low','med','high','max'];
const DEN_T=[['ppl','🚶','Người đi đường','Người đi bộ trên phố, quảng trường'],['veh','🚗','Xe cộ','Ô tô trên phố, xe máy, xe trên cao tốc'],['ani','🐾','Động vật','Chó mèo, thỏ, vịt, gà, cáo, gấu trúc, chim bồ câu, bướm'],['mob','👹','Quái vật','Quái quanh bản đồ (mức chung của hai người: lấy mức thấp hơn)']];
function den426(k){const o=ls.get('den426',{})||{};
  if(k==='ani'){const i=DEN_K.indexOf(typeof faunaDen==='function'?faunaDen():'med');return i<0?2:i}
  if(k==='mob'){const d=typeof mobMine415==='function'&&S.state&&S.me?mobMine415().den:ls.get('mobDen','med'),i=DEN_K.indexOf(d);return i<0?2:i}
  if(o[k]!=null)return Math.max(0,Math.min(4,o[k]|0));return ls.get('traf',1)>1?3:1}
function den426Q(){const q=typeof quality==='function'?quality():'med';return q==='low'?0:q==='high'?2:1}
function den426N(k){const q=den426Q();
  if(k==='ppl')return [[1,5,8,14,20],[1,7,14,24,36],[1,10,20,34,48]][q][den426('ppl')];
  if(k==='hw')return [[1,3,5,8,12],[1,5,9,15,22],[1,5,9,15,22]][q][den426('veh')];
  if(k==='bird')return [[1,5,8,10,14],[1,8,12,16,24],[1,8,12,16,24]][q][den426('ani')];return 1}
function den426P(k){const lo=den426Q()===0,l=k==='bike'?den426('veh'):den426('veh');
  if(k==='car')return (lo?[[1,0,0,0,0,0,0,0],[1,0,1,0,0,0,1,0],[1,1,1,0,1,0,1,0],[2,1,2,1,1,1,1,1],[3,2,3,2,2,2,2,2]]:[[1,0,0,0,0,0,0,0],[1,1,1,0,1,0,1,0],[2,1,2,1,1,1,1,1],[3,2,3,2,2,2,2,2],[4,3,4,3,3,3,3,3]])[l];
  return (lo?[[1,0,0,0,0,0],[1,0,0,0,0,0],[1,0,1,0,0,0],[1,1,1,0,0,1],[2,1,1,1,1,1]]:[[1,0,0,0,0,0],[1,0,1,0,0,0],[1,1,1,0,1,0],[2,2,1,1,1,1],[3,2,2,1,2,1]])[l]}
/* mức Tắt: dựng tối thiểu rồi ẩn hẳn, không tính toán */
function den426Hide(ms){(ms||[]).forEach(m=>{if(m){m.visible=false;m.count=0}})}
(function(){
  if(typeof buildPeds48==='function'){const _b=buildPeds48;buildPeds48=function(){const r=_b.apply(this,arguments);try{if(!den426('ppl')){LF48.peds.length=0;const P=LF48.pm||{};den426Hide([P.body,P.head,P.hair,P.leg])}}catch(e){}return r}}
  if(typeof buildBikes48==='function'){const _b=buildBikes48;buildBikes48=function(){const r=_b.apply(this,arguments);try{if(!den426('veh')){LF48.bikes.length=0;const B=LF48.bm||{};den426Hide([B.body,B.wh,B.rider,B.hel])}}catch(e){}return r}}
  if(typeof buildBirds48==='function'){const _b=buildBirds48;buildBirds48=function(){const r=_b.apply(this,arguments);try{if(!den426('ani')&&LF48.birds){LF48.birds.L.length=0;den426Hide([LF48.birds.body,LF48.birds.head,LF48.birds.wing])}}catch(e){}return r}}
  if(typeof buildTraffic==='function'){const _b=buildTraffic;buildTraffic=function(){const r=_b.apply(this,arguments);try{if(!den426('veh')&&CITY.tr){CITY.cars.length=0;const T=CITY.tr;den426Hide([T.body,T.cab,T.wh,T.hl])}}catch(e){}return r}}
  if(typeof buildHwCars48==='function'){const _b=buildHwCars48;buildHwCars48=function(){const r=_b.apply(this,arguments);try{if(!den426('veh')&&W48.hwc){W48.hwc.L.length=0;den426Hide([W48.hwc.body,W48.hwc.cab])}}catch(e){}return r}}
})();
function den426Set(k,v){v=Math.max(0,Math.min(4,v|0));
  if(k==='ani'){ls.set('faunaDen',DEN_K[v]);return false}
  if(k==='mob'){if(typeof mobSave415==='function'&&S.state&&S.me)mobSave415({den:DEN_K[v]});else ls.set('mobDen',DEN_K[v]);try{MOB.t=99}catch(e){}return false}
  const o=ls.get('den426',{})||{};const ch=den426(k)!==v;o[k]=v;ls.set('den426',o);return ch}
function den426Cnt(k){try{if(k==='ppl')return LF48.peds.length;if(k==='veh')return (CITY.cars||[]).length+(LF48.bikes||[]).length+((W48.hwc&&W48.hwc.L)||[]).length;if(k==='ani')return (FA.list||[]).length+((LF48.birds&&LF48.birds.L)||[]).length;if(k==='mob')return MOB.list.length}catch(e){}return null}
function openDen426(){const cur={};DEN_T.forEach(([k])=>cur[k]=den426(k));const pend={...cur};
  const P=[['🌿 Nhẹ máy',[1,1,1,1]],['⚖️ Cân bằng',[2,2,2,2]],['🏙️ Sôi động',[3,3,3,2]],['🧘 Yên tĩnh',[0,0,1,0]]];
  const draw=b=>{b.innerHTML=`<p class="mu sm" style="margin:0">Chỉnh riêng từng loại. Ít hơn → máy mát & mượt hơn. 🐾 Động vật và 👹 quái đổi ngay; 🚶 người và 🚗 xe sẽ tự tải lại để áp dụng.</p>
    <div class="g-chips">${P.map(([n],i)=>`<button class="chip" data-dnp="${i}">${n}</button>`).join('')}</div>
    ${DEN_T.map(([k,e,n,d])=>{const c=den426Cnt(k);return `<div class="dn6"><div class="dn6-h"><b>${e} ${n}</b><span class="mu sm">${DEN_L[pend[k]]}${c!=null&&pend[k]===cur[k]?` · đang có ${c}`:''}</span></div><div class="mu sm">${d}</div>
      <div class="dn6-r">${DEN_L.map((l,i)=>`<button class="${pend[k]===i?'on':''}" data-dn="${k}" data-v="${i}">${l}</button>`).join('')}</div></div>`}).join('')}
    <button class="btn" id="dn6Go">${['ppl','veh'].some(k=>pend[k]!==cur[k])?'💾 Lưu & tải lại để áp dụng':'💾 Lưu'}</button>`;
    b.querySelectorAll('[data-dn]').forEach(x=>x.onclick=()=>{pend[x.dataset.dn]=+x.dataset.v;draw(b)});
    b.querySelectorAll('[data-dnp]').forEach(x=>x.onclick=()=>{const v=P[+x.dataset.dnp][1];DEN_T.forEach(([k],i)=>pend[k]=v[i]);draw(b)});
    b.querySelector('#dn6Go').onclick=()=>{let rl=false;DEN_T.forEach(([k])=>{if(pend[k]!==cur[k]&&den426Set(k,pend[k]))rl=true});
      if(rl){toast('Đang tải lại để áp dụng…');setTimeout(()=>location.reload(),700)}else{toast('🎚️ Đã lưu mật độ');closeSheet()}}};
  openSheet('🎚️ Mật độ thế giới','<div class="dn6w" style="display:flex;flex-direction:column;gap:10px"></div>',sh=>{const b=(sh&&sh.querySelector?sh:document).querySelector('.dn6w');if(b)draw(b)})}
openTraf424=openDen426;
(function(){if(typeof searchIndex!=='function')return;const _s=searchIndex;searchIndex=function(){const L=_s();L.push({e:'🎚️',n:'Mật độ thế giới: người, xe, động vật, quái',k:norm44('mat do the gioi nguoi di duong xe co dong vat quai vat thu cung it dong tat mat'),f:openDen426});return L}})();
/* thêm vào ⋯ trong thế giới 3D */
(function(){const _o=openSheet;openSheet=function(t){const r=_o.apply(this,arguments);try{if(t==='Thêm'){const g=document.querySelector('#sheetBody .ixg');if(g&&!g.querySelector('[data-dn6]')){const bt=document.createElement('button');bt.className='btn ghost';bt.dataset.dn6=1;bt.innerHTML='<b style="font-size:26px">🎚️</b>Mật độ thế giới';bt.onclick=()=>{closeSheet();setTimeout(openDen426,60)};g.appendChild(bt)}}}catch(e){}return r}})();
