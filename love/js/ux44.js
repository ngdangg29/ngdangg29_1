/* ================= 4.4: Giao diện, hiệu năng, âm thanh =================
   🌗 giao diện tối tự đổi theo giờ · 🔠 4 cỡ chữ · 🎨 6 màu chủ đạo · 🧑‍🦯 tương phản cao · ↩️ nút Quay lại của máy đóng bảng
   🔍 tìm kiếm toàn app (nút trên đầu, phím /) · 🗂️ ô lọc trong menu ⋯ · 🖐️ vuốt xuống để đóng bảng · 🖥️ bố cục máy tính bảng
   💡 gợi ý thông minh · 🔋 tiết kiệm pin khi pin yếu · 🧊 giảm khung hình khi đứng yên · 📊 đồng hồ hiệu năng
   👟 tiếng bước chân theo mặt sàn · 🎚️ âm lượng riêng (hiệu ứng / nhạc cụ / YouTube) · 🎤 lời chào bằng giọng người ấy */
const UX={lastIn:performance.now(),hintT:0,perf:null,rf:0,batLow:false,greetPlayed:false};
['pointerdown','keydown','touchstart','wheel'].forEach(ev=>addEventListener(ev,()=>UX.lastIn=performance.now(),{passive:true,capture:true}));
function norm44(s){return String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/Đ/g,'d').toLowerCase()}

/* ---------- giao diện ---------- */
(function(){const _a=applyTheme;applyTheme=function(){const t=ls.get('theme','');if(t==='auto'){const h=new Date().getHours();document.documentElement.setAttribute('data-theme',h>=19||h<6?'dark':'light')}else _a()}})();
setInterval(()=>{if(ls.get('theme','')==='auto')applyTheme()},120e3);
const ACC={rose:['🌸 Hồng','#e0446c','#ff8fa8'],sea:['🌊 Xanh biển','#1f78d1','#6bb6ff'],lav:['💜 Tím','#7b4fd6','#b79cff'],mint:['🌿 Bạc hà','#14967f','#5fd3bd'],peach:['🍑 Cam đào','#e0663a','#ffa47a'],berry:['🫐 Dâu tím','#b5179e','#f15bb5']};
const FZ=[[.9,'Nhỏ'],[1,'Vừa'],[1.15,'To'],[1.3,'Rất to']];
function applyLook(){const r=document.documentElement,k=ls.get('accent','rose'),a=ACC[k];if(a&&k!=='rose'){r.style.setProperty('--rose',a[1]);r.style.setProperty('--rose2',a[2])}else{r.style.removeProperty('--rose');r.style.removeProperty('--rose2')}
  const fz=ls.get('fz',null);if(document.body)document.body.style.zoom=fz&&fz!==1?fz:'';r.classList.toggle('hc',!!ls.get('hc',false))}
applyLook();addEventListener('load',applyLook);
(function(){const _b=applyBig;applyBig=function(){_b();const f=ls.get('fz',null);if(f!=null){const big=!!ls.get('big',false);if(big&&f<1.15)ls.set('fz',1.15);else if(!big&&f>1)ls.set('fz',1)}applyLook()}})();

/* ---------- nút Quay lại của điện thoại đóng bảng ---------- */
(function(){let open=false,inOpen=false;const _o=openSheet,_c=closeSheet,hs=()=>{try{return history.state}catch(e){return null}};
  openSheet=function(...a){inOpen=true;try{_o(...a)}finally{inOpen=false}if(!open){open=true;try{if(!(hs()&&hs().sheet44))history.pushState({sheet44:1},'')}catch(e){}}swipeClose()};
  closeSheet=function(){_c();if(!inOpen)open=false};
  addEventListener('popstate',()=>{if(open&&$('#scrim')){open=false;_c()}})})();
/* vuốt xuống trên tiêu đề để đóng */
function swipeClose(){const sh=document.querySelector('.sheet'),hd=sh&&sh.querySelector('.hd');if(!hd||hd._sw)return;hd._sw=1;let y0=null,dy=0;
  hd.addEventListener('touchstart',e=>{y0=e.touches[0].clientY;dy=0;sh.style.transition='none'},{passive:true});
  hd.addEventListener('touchmove',e=>{if(y0==null)return;dy=Math.max(0,e.touches[0].clientY-y0);sh.style.transform=`translateY(${dy}px)`},{passive:true});
  hd.addEventListener('touchend',()=>{sh.style.transition='transform .2s';if(dy>90){sh.style.transform='translateY(100%)';setTimeout(closeSheet,160)}else sh.style.transform='';y0=null})}

/* ---------- tìm kiếm toàn app ---------- */
const tabGo=t=>()=>{const b=document.querySelector(`.tab[data-tab="${t}"]`);if(b)b.click()};
function searchIndex(){const L=[
 ['💬','Chat với người ấy','tin nhan nhan tin',()=>openChat()],['🎁','Quà trao tay','hoa kem tang qua socola',()=>openGifts('shop')],['🎹','Đàn piano','nhac piano tu choi',()=>openPiano()],['🎸','Đàn guitar','hop am dem',()=>openGuitar()],
 ['🥁','Bộ trống','trong nhip',()=>openDrums()],['🎵','Nhạc YouTube','nghe nhac playlist bai hat',()=>openYT()],['🗺️','Bản đồ & dịch chuyển','map di chuyen',()=>openMap()],['🚝','Tàu điện, xe buýt','di nhanh ga tau',need3D(()=>openMetro())],
 ['🏦','Ngân hàng Tình Yêu','tiet kiem lai doi kim cuong',()=>openBank()],['🛍️','TTTM Đôi Ta','mua sam trung tam thuong mai',()=>openMall()],['🔒','Cầu khoá tình yêu','o khoa hen uoc',()=>openLocks()],['🗼','Đài quan sát Tháp Đôi Ta','ngam canh 360',need3D(skyView)],
 ['⚽','Sút phạt đền','bong da',()=>openPenalty()],['🏮','Thả đèn trời','dieu uoc',need3D(()=>openLantern())],['💗','Chạm tim cùng lúc','nhip tim',need3D(()=>heartTap())],['🎂','Sinh nhật bất ngờ','tiec banh kem bong bay',need3D(()=>bdayParty())],
 ['🚶','Dạo phố tự động','nam tay di dao',need3D(()=>autoStroll())],['🎬','Quay video 10 giây','ghi hinh clip',need3D(()=>recVideo())],['🎟️','Vé cào may mắn','xo so cao',()=>openScratch()],['📈','Thu chi xu','bieu do lich su mua ban',()=>openLedger()],
 ['🧪','Bình thuốc','binh mau toc do hoi sinh',()=>openPotions()],['📯','Gọi người ấy tới cứu','quai vay',need3D(()=>callHelp())],['👗','Phòng thay đồ','quan ao trang phuc',()=>openWardrobe()],['🚗','Gara & độ xe','o to son',()=>openGarage()],
 ['🚕','Gọi xe','lai xe',need3D(()=>openCallCar())],['🐾','Thú cưng','cho meo rong',tabGo('pets')],['🎮','Trò chơi','game mini',tabGo('games')],['📔','Kỷ niệm & album','anh nhat ky',tabGo('memo')],['💗','Đếm ngày yêu','ngay yeu',tabGo('home')],
 ['🏡','Biệt thự 3D','nha',tabGo('house')],['📅','Lịch hẹn','ngay ky niem',()=>openCalendar()],['⏳','Hộp thời gian','capsule',()=>openCapsules()],['📜','Dòng thời gian','timeline',()=>openTimeline()],['📓','Nhật ký','diary',()=>openDiary()],
 ['✅','Việc muốn làm cùng nhau','bucket list',()=>openBucket()],['🎯','Nhiệm vụ','quest',()=>openQuests()],['🛋️','Cửa hàng nội thất','do dac shop',()=>openShop()],['🧺','Chợ quê','mua ban nong san',()=>openMarket()],['🌱','Hạt giống','trong cay',()=>openSeeds()],
 ['🎣','Câu cá','ao',()=>openFishing()],['🍳','Nấu ăn','bep',()=>openCooking()],['🎡','Vòng quay may mắn','wheel',()=>openWheel()],['⚒️','Lò rèn vũ khí','kiem cung sung',()=>openForge()],['👹','Quái vật & bản đồ','mob sua chua',()=>openMobs()],
 ['💰','Ví & chuyển khoản','tien xu',()=>openWallet()],['📊','Thống kê nhu cầu','nhu cau tam trang',()=>openStats()],['🏷️','Danh hiệu','title',()=>openTitles()],['🃏','Thẻ sưu tầm','card',()=>openCards()],['📸','Chụp ảnh 3D','bo loc khung',need3D(()=>photoMode())],
 ['💡','Hệ thống câu hỏi đề xuất','y tuong tinh nang duyet',()=>openRoadmap()],['⚙️','Cài đặt','theme giao dien',()=>openSettings()],['💾','Sao lưu & khôi phục','backup',()=>openBackups()],['💑','Hồ sơ cặp đôi','sinh nhat so thich',()=>openProfile()],
 ['🐦','Động vật quanh bản đồ','chim meo',()=>openFauna()],['🎤','Lời chào bằng giọng nói','ghi am',()=>openSettings()],['📊','Đồng hồ hiệu năng','fps',()=>{ls.set('perf',!ls.get('perf',false));perfSync()}],['🗝️','Hầm kho báu','vault cau do',()=>openTreasure()],['📆','Ngày này năm xưa','ky niem nam truoc',()=>openOnThisDay()],['🌇','Giờ vàng & hạng thành viên','giam gia khuyen mai',()=>openLedger()]];
  return L.map(([e,n,k,f])=>({e,n,k:norm44(n+' '+k),f}))}
function openSearch(q){const IX=searchIndex();openSheet('🔍 Tìm trong app',`<input id="srQ" placeholder="Gõ: piano, ngân hàng, quà, tàu điện…" autocomplete="off"><div class="ixg" id="srR"></div>`,b=>{
  const inp=$('#srQ'),R=$('#srR'),draw=()=>{const t=norm44(inp.value.trim()),L=t?IX.filter(x=>t.split(/\s+/).every(w=>x.k.includes(w))):IX.slice(0,12);R.innerHTML=L.slice(0,24).map((x,i)=>`<button class="btn ghost" data-sr="${IX.indexOf(x)}"><b style="font-size:24px">${x.e}</b>${esc(x.n)}</button>`).join('')||'<p class="mu sm">Không thấy — thử từ khác nhé</p>';
    R.querySelectorAll('[data-sr]').forEach(x=>x.onclick=()=>{const it=IX[+x.dataset.sr];closeSheet();setTimeout(()=>{try{it.f()}catch(e){toast('Chưa mở được mục này')}},80)})};
  inp.oninput=draw;inp.onkeydown=e=>{if(e.key==='Enter'){const f=R.querySelector('[data-sr]');if(f)f.click()}};if(q)inp.value=q;draw();setTimeout(()=>inp.focus(),60)})}
(function(){const top=document.querySelector('header.top');if(!top)return;const b=document.createElement('button');b.className='iconbtn';b.id='btnSearch';b.setAttribute('aria-label','Tìm kiếm');b.textContent='🔍';b.onclick=()=>openSearch();const r=$('#btnRoadmap');top.insertBefore(b,r||null)})();
addEventListener('keydown',e=>{if((e.key==='/'||(e.key==='k'&&(e.ctrlKey||e.metaKey)))&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||'')&&!$('#scrim')){e.preventDefault();openSearch()}});
/* ô lọc nhanh trong menu ⋯ */
(function(){const _h=hud;hud=function(k,e){_h(k,e);if(k!=='more')return;const g=document.querySelector('.sheet .ixg');if(!g||g._f)return;g._f=1;const w=document.createElement('div');w.className='row';
  w.innerHTML='<input id="moreQ" placeholder="🔍 Lọc nhanh…" autocomplete="off" style="flex:1"><button class="btn ghost sm" id="moreAll">Tìm toàn app</button>';g.before(w);
  $('#moreQ').oninput=ev=>{const t=norm44(ev.target.value.trim());g.querySelectorAll('button').forEach(b=>b.hidden=!!t&&!norm44(b.textContent).includes(t))};$('#moreAll').onclick=()=>{const q=$('#moreQ').value;closeSheet();setTimeout(()=>openSearch(q),60)}}})();

/* ---------- gợi ý thông minh ---------- */
function hint44(txt,btn,fn){if(!ls.get('hints',true))return;let h=document.querySelector('.hint44');if(h)h.remove();h=document.createElement('div');h.className='hint44';h.innerHTML=`<span>${txt}</span>${btn?`<button class="btn sm" id="hiGo">${btn}</button>`:''}<button class="iconbtn" id="hiX" aria-label="Đóng">✕</button>`;
  document.body.appendChild(h);const go=$('#hiGo');if(go)go.onclick=()=>{h.remove();try{fn()}catch(e){}};$('#hiX').onclick=()=>h.remove();setTimeout(()=>h.remove(),14000)}
function smartHint(){if(!S.state||!W.ready||S.tab!=='house'||$('#scrim'))return;const me=LV.me;if(!me)return;const n=typeof needOf==='function'?needOf(S.me):{},C=[];
  if(n.f<30)C.push(['🍜 Bụng đói rồi — ghé 🏮 Phố đêm ăn vặt hoặc vào bếp nấu nhé','🍳 Nấu ăn',()=>openCooking()]);
  if(n.c<30)C.push(['🛁 Đi tắm cho thơm tho rồi hẵng chơi tiếp nào',null]);if(n.e<25)C.push(['😴 Mệt rồi — lên giường nghỉ một chút nhé',null]);
  const pt=LV.pt;if(pt&&LV.ptPrev&&ptOn(LV.ptPrev)&&!pt.fl&&!me.fl&&Math.hypot(pt.x-me.x,pt.z-me.z)>35)C.push([`💞 ${esc(charLabel(partner()))} đang online ở xa`,'🚀 Tới ngay',()=>cityGo(pt.x+1.2,pt.z+1,charLabel(partner()))]);
  if(!ls.get('scr_'+todayKey(),false))C.push(['🎟️ Vé cào may mắn hôm nay chưa cào','🎟️ Cào ngay',()=>openScratch()]);
  if(typeof bankS==='function'&&bankS().bal>0&&Math.random()<.3)C.push([`🏦 Sổ tiết kiệm đang có ${fmtN(bankS().bal)} 🪙 và sinh lãi mỗi ngày`,'Xem',()=>openBank()]);
  if(typeof locksAll==='function'&&!locksAll().length)C.push(['🔒 Hai bạn chưa treo ổ khoá tình yêu nào ở công viên','🚝 Tới cầu',()=>cityGo(-34,100.5,'Cầu khoá tình yêu')]);
  if(W.isNight&&Math.random()<.4)C.push(['🏮 Trời tối rồi — cùng thả đèn trời gửi điều ước nhé','🏮 Thả đèn',()=>openLantern()]);
  if(!C.length)return;const c=C[Math.floor(Math.random()*C.length)];hint44(c[0],c[1],c[2])}
W.ticks.push(dt=>{UX.hintT+=dt;if(UX.hintT>200){UX.hintT=0;smartHint()}});
setTimeout(()=>{UX.hintT=110},1000);

/* ---------- pin, khung hình, hiệu năng ---------- */
function perfIdle(){if(!ls.get('cool',true)||W.pano||W.rec||(typeof MG!=='undefined'&&MG.k))return false;const me=LV.me;if(!me||me.act==='car'||me.act==='dragon'||me.act==='dragonP')return false;return performance.now()-UX.lastIn>5000&&!UX.moving}
function wrapRender(){const r=W.renderer;if(!r||r._w44)return;r._w44=1;const _r=r.render.bind(r);r.render=function(s,c){const lp=UX.inLoop;UX.inLoop=false;if(lp){UX.rf++;if((perfIdle()||UX.batLow)&&UX.rf%2)return;UX.frames=(UX.frames||0)+1}_r(s,c)}}
W.ticks.push(()=>{if(W.renderer&&!W.renderer._w44)wrapRender();UX.inLoop=true});
async function batCheck(){if(!navigator.getBattery||!ls.get('batSave',true))return;try{const b=await navigator.getBattery();const low=b.level<.2&&!b.charging;
  if(low&&!UX.batLow){UX.batLow=true;UX.qPrev=W.q;W.q='low';if(W.renderer)applyQuality();toast('🔋 Pin yếu — đã bật tiết kiệm pin (đồ hoạ thấp, 30 khung hình)')}
  else if(!low&&UX.batLow&&(b.charging||b.level>.3)){UX.batLow=false;W.q=UX.qPrev||ls.get('gfx','auto');if(W.renderer)applyQuality();toast('🔌 Đã tắt tiết kiệm pin')}}catch(e){}}
setInterval(batCheck,60e3);setTimeout(batCheck,5000);
function perfSync(){const on=ls.get('perf',false);let el=document.getElementById('perf44');if(!on){if(el)el.remove();return}if(!el){el=document.createElement('div');el.id='perf44';el.className='perf44';document.body.appendChild(el)}}
setInterval(()=>{const el=document.getElementById('perf44');if(!el)return;const fps=(UX.frames||0)*2;UX.frames=0;const i=W.renderer&&W.renderer.info,mem=performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576)+' MB':'—';
  el.textContent=`FPS ${fps}${UX.batLow?' 🔋':''}${perfIdle()?' 🧊':''} · vẽ ${i?i.render.calls:0} · ▲${i?Math.round(i.render.triangles/1000):0}k · hình ${i?i.memory.geometries:0} · ảnh ${i?i.memory.textures:0} · ${mem}${typeof resScale47==='function'?' · '+Math.round(resScale47()*100)+'% phân giải':''}`},500);
addEventListener('load',perfSync);

/* ---------- âm lượng riêng & bước chân ---------- */
(function(){const _t=tone;tone=function(f,d,type,v,delay){return _t(f,d,type,(v==null?.08:v)*ls.get('vSfx',1),delay)}})();
(function(){if(typeof pnNote!=='function')return;const _p=pnNote;pnNote=function(m,d,v,...r){return _p(m,d,(v==null?.6:v)*ls.get('vIns',1),...r)}})();
function stepSnd(kind){const c=actx();if(!c||!sndOn()||!ls.get('steps',true))return;const t=c.currentTime,g=c.createGain(),vol=.05*ls.get('vSfx',1);g.connect(c.destination);
  if(kind==='wood'){const o=c.createOscillator();o.type='triangle';o.frequency.setValueAtTime(190,t);o.frequency.exponentialRampToValueAtTime(110,t+.06);g.gain.setValueAtTime(vol*.9,t);g.gain.exponentialRampToValueAtTime(.0005,t+.08);o.connect(g);o.start(t);o.stop(t+.09);return}
  const s=c.createBufferSource();s.buffer=pnNoiseBuf(c);const f=c.createBiquadFilter();if(kind==='stone'){f.type='bandpass';f.frequency.value=2400+Math.random()*500;f.Q.value=1.4}else{f.type='lowpass';f.frequency.value=700+Math.random()*300}
  s.connect(f);f.connect(g);const dur=kind==='stone'?.045:.08;g.gain.setValueAtTime(vol*(kind==='stone'?1.2:1.4),t);g.gain.exponentialRampToValueAtTime(.0005,t+dur);s.start(t,Math.random()*.5);s.stop(t+dur+.01)}
function surfaceAt(me){if(me.fl>0||inHouseXZ(me.x,me.z))return 'wood';if((me.z>14&&me.z<56&&Math.abs(me.x)<27)||me.z>=56)return 'stone';return 'grass'}
(function(){const _s=sfx;sfx=function(k,...a){if(k==='step'&&ls.get('steps',true)&&LV.me){stepSnd(surfaceAt(LV.me));return}return _s(k,...a)}})();
W.ticks.push(()=>{const me=LV.me;UX.moving=!!(me&&me.moving)});

/* ---------- lời chào bằng giọng nói ---------- */
function greetOf(w){const g=((S.state&&S.state.greet)||{})[w];return g&&g.a?g:null}
async function recGreet(btn){if(!(navigator.mediaDevices&&window.MediaRecorder)){toast('Máy chưa hỗ trợ ghi âm');return}try{const st=await navigator.mediaDevices.getUserMedia({audio:true});const mt=MediaRecorder.isTypeSupported('audio/mp4')?'audio/mp4':'audio/webm';const rec=new MediaRecorder(st,{mimeType:mt,audioBitsPerSecond:32000}),ch=[];
  rec.ondataavailable=e=>ch.push(e.data);rec.onstop=()=>{st.getTracks().forEach(t=>t.stop());const r=new FileReader();r.onload=()=>{const a=String(r.result);if(a.length>200000){toast('Lời chào dài quá, thử lại ngắn hơn nhé');return}setState({greet:{[S.me]:{a,t:Date.now()}}},{silent:true});toast(`🎤 Đã lưu lời chào — ${nm(partner())} sẽ nghe khi mở app`);if(btn)btn.textContent='🎤 Ghi lại lời chào'};r.readAsDataURL(new Blob(ch,{type:mt}))};
  rec.start();let s=5;if(btn){btn.disabled=true;btn.textContent=`🔴 Đang ghi… ${s}s`}const iv=setInterval(()=>{s--;if(btn)btn.textContent=`🔴 Đang ghi… ${s}s`;if(s<=0){clearInterval(iv);rec.stop();if(btn)btn.disabled=false}},1000)}catch(e){toast('Chưa được cấp quyền micro')}}
function playGreet(w,quiet){const g=greetOf(w);if(!g)return false;try{const a=new Audio(g.a);a.volume=Math.min(1,ls.get('vSfx',1));a.play().catch(()=>{});if(!quiet)toast(`🎤 ${nm(w)} chào bạn nè 💞`);return true}catch(e){return false}}
addEventListener('pointerdown',()=>{if(UX.greetPlayed||!S.state||!ls.get('greetOn',true))return;UX.greetPlayed=true;setTimeout(()=>playGreet(partner()),400)},{once:false,capture:true});

/* ---------- thẻ cài đặt 4.4 ---------- */
(function(){const _h=prefsHtml,_b=bindPrefs;
  prefsHtml=function(){const fz=ls.get('fz',ls.get('big',false)?1.15:1),acc=ls.get('accent','rose'),sl=(id,k,lab,def)=>`<label class="sm" style="display:flex;align-items:center;gap:8px">${lab}<input type="range" id="${id}" min="0" max="1" step=".05" value="${ls.get(k,def)}" style="flex:1"></label>`;
    return `<div class="card flat" style="display:flex;flex-direction:column;gap:10px"><h3 style="font-size:17px">🎨 Hiển thị & âm thanh</h3>
    <div class="sm">Màu chủ đạo</div><div class="row" style="gap:6px;flex-wrap:wrap">${Object.entries(ACC).map(([k,a])=>`<button class="chip${acc===k?' on':''}" data-acc="${k}" style="border-color:${a[1]}">${a[0]}</button>`).join('')}</div>
    <div class="sm">Cỡ chữ</div><div class="row" style="gap:6px;flex-wrap:wrap">${FZ.map(([v,n])=>`<button class="chip${Math.abs(fz-v)<.01?' on':''}" data-fz="${v}">${n}</button>`).join('')}</div>
    <label class="row sm"><input type="checkbox" id="xHc" ${ls.get('hc',false)?'checked':''} style="width:auto"> 🧑‍🦯 Tương phản cao, dễ đọc</label>
    ${sl('xVs','vSfx','🔔 Hiệu ứng',1)}${sl('xVi','vIns','🎹 Nhạc cụ',1)}<label class="sm" style="display:flex;align-items:center;gap:8px">▶️ YouTube<input type="range" id="xVy" min="0" max="100" step="5" value="${ls.get('muVol',85)}" style="flex:1"></label>
    <label class="row sm"><input type="checkbox" id="xSt" ${ls.get('steps',true)?'checked':''} style="width:auto"> 👟 Tiếng bước chân theo mặt sàn</label>
    <label class="row sm"><input type="checkbox" id="xCo" ${ls.get('cool',true)?'checked':''} style="width:auto"> 🧊 Giảm khung hình khi đứng yên (máy mát, đỡ tốn pin)</label>
    <label class="row sm"><input type="checkbox" id="xBa" ${ls.get('batSave',true)?'checked':''} style="width:auto"> 🔋 Tự tiết kiệm pin khi pin dưới 20%</label>
    <label class="row sm"><input type="checkbox" id="xPf" ${ls.get('perf',false)?'checked':''} style="width:auto"> 📊 Hiện đồng hồ hiệu năng (FPS, lần vẽ)</label>
    <label class="row sm"><input type="checkbox" id="xHi" ${ls.get('hints',true)?'checked':''} style="width:auto"> 💡 Gợi ý thông minh khi chơi</label>
    <label class="row sm"><input type="checkbox" id="xGr" ${ls.get('greetOn',true)?'checked':''} style="width:auto"> 🎤 Phát lời chào của người ấy khi mở app</label>
    <div class="row"><button class="btn ghost sm" id="xGrRec">${greetOf(S.me)?'🎤 Ghi lại lời chào':'🎤 Ghi lời chào 5 giây'}</button>${greetOf(S.me)?'<button class="btn ghost sm" id="xGrMe">▶️ Nghe của tôi</button>':''}${greetOf(partner())?'<button class="btn ghost sm" id="xGrPt">▶️ Nghe người ấy</button>':''}</div></div>`+_h()};
  bindPrefs=function(){_b();const b=$('#sheetBody');if(!b)return;
    b.querySelectorAll('[data-acc]').forEach(x=>x.onclick=()=>{ls.set('accent',x.dataset.acc);applyLook();b.querySelectorAll('[data-acc]').forEach(y=>y.classList.toggle('on',y===x))});
    b.querySelectorAll('[data-fz]').forEach(x=>x.onclick=()=>{const v=+x.dataset.fz;ls.set('fz',v);ls.set('big',v>1);const sb=$('#sBig');if(sb)sb.checked=v>1;applyBig();applyLook();b.querySelectorAll('[data-fz]').forEach(y=>y.classList.toggle('on',y===x))});
    const ck=(id,k,f)=>{const e=$('#'+id);if(e)e.onchange=ev=>{ls.set(k,ev.target.checked);f&&f(ev.target.checked)}};
    ck('xHc','hc',applyLook);ck('xSt','steps');ck('xCo','cool');ck('xBa','batSave',()=>batCheck());ck('xPf','perf',perfSync);ck('xHi','hints');ck('xGr','greetOn');
    const rg=(id,k)=>{const e=$('#'+id);if(e)e.oninput=ev=>{ls.set(k,+ev.target.value);if(k==='vSfx')tone(880,.08,'sine',.08)}};rg('xVs','vSfx');rg('xVi','vIns');
    const vy=$('#xVy');if(vy)vy.oninput=e=>{ls.set('muVol',+e.target.value);try{YT0.p.setVolume(+e.target.value)}catch(x){}};
    const r=$('#xGrRec');if(r)r.onclick=()=>recGreet(r);const m=$('#xGrMe');if(m)m.onclick=()=>playGreet(S.me,true);const p=$('#xGrPt');if(p)p.onclick=()=>playGreet(partner())}})();

/* ---------- 💡 bỏ khỏi bộ câu hỏi những ý tưởng đã có trong app ---------- */
const BUILT44=[3,4,8,11,17,19,20,21,26,27,28,34,35,37,47,48,50,52,53,55,59,61,62,63,70,71,73,75,77,79,81,83,86,87,88,94,98,100,101,104,105,107,108,109,111,114,115,116,117,120,121,122,124,125,126,127,128,130,138,141,143,144,147,150,151,152,154,160,161,165,166,167,168,169,170,173,174,175,178,180,184,185,187,188,192].map(n=>'i'+String(n).padStart(3,'0'));
(function(){if(typeof PROPOSE==='undefined')return;const B=new Set(BUILT44);for(let i=PROPOSE.length-1;i>=0;i--)if(B.has(PROPOSE[i][3]))PROPOSE.splice(i,1)})();
