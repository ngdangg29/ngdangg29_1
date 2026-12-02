/* ================= HỒ SƠ CẶP ĐÔI & CÀI ĐẶT MỞ RỘNG ================= */
const ZOD=[['Ma Kết','♑',120],['Bảo Bình','♒',219],['Song Ngư','♓',320],['Bạch Dương','♈',420],['Kim Ngưu','♉',521],['Song Tử','♊',621],['Cự Giải','♋',722],['Sư Tử','♌',823],['Xử Nữ','♍',923],['Thiên Bình','♎',1023],['Bọ Cạp','♏',1122],['Nhân Mã','♐',1222],['Ma Kết','♑',1232]];
function zodiac(b){if(!b)return '';const md=Number(b.slice(5,7))*100+Number(b.slice(8,10));const z=ZOD.find(z=>md<z[2]);return z?z[1]+' '+z[0]:''}
function avatarOf(w){const a=((S.state.profile||{})[w]||{}).ava;return safeImg(a)}
function avaHtml(w,cls='ava'){const a=avatarOf(w);return a?`<div class="${cls}"><img src="${a}" alt="${esc(nm(w))}"></div>`:`<div class="${cls}">${esc(S.state.emoji[w])}</div>`}
function openProfile(){const pr=S.state.profile||{};const card=w=>{const p=pr[w]||{};return `<div class="card flat prof">${avaHtml(w,'ava big')}<div class="sp"><h3>${esc(nm(w))}</h3><div class="sm">${p.bday?`🎂 ${fmtD(p.bday)} · ${zodiac(p.bday)}`:'<span class="mu">Chưa có ngày sinh</span>'}</div>${p.hobby?`<div class="sm">🎯 ${esc(p.hobby)}</div>`:''}${p.food?`<div class="sm">🍜 ${esc(p.food)}</div>`:''}${p.color?`<div class="sm">🎨 ${esc(p.color)}</div>`:''}${p.dream?`<div class="sm">🌠 ${esc(p.dream)}</div>`:''}</div></div>`};
  openSheet('Hồ sơ cặp đôi 💑',`${card('A')}${card('B')}<button class="btn" id="prEd">✏️ Sửa hồ sơ của tôi</button>`,()=>{$('#prEd').onclick=()=>{const p=pr[S.me]||{};
    openSheet('Hồ sơ của tôi',`<form id="fPr" style="display:flex;flex-direction:column;gap:10px"><div class="field"><label for="prA">Ảnh đại diện</label><input type="file" id="prA" accept="image/*"></div><div class="field"><label for="prB">Ngày sinh</label><input type="date" id="prB" value="${esc(p.bday||'')}"></div>
      <div class="field"><label for="prH">Sở thích</label><input id="prH" maxlength="60" value="${esc(p.hobby||'')}"></div><div class="field"><label for="prF">Món ăn yêu thích</label><input id="prF" maxlength="60" value="${esc(p.food||'')}"></div><div class="field"><label for="prC">Màu yêu thích</label><input id="prC" maxlength="30" value="${esc(p.color||'')}"></div><div class="field"><label for="prD">Ước mơ</label><input id="prD" maxlength="80" value="${esc(p.dream||'')}"></div><button class="btn" type="submit">Lưu</button></form>`,()=>{
      $('#fPr').onsubmit=async e=>{e.preventDefault();let ava=p.ava||'';const f=$('#prA').files[0];if(f){const img=await compressImage(f);ava=await new Promise(r=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas'),s=Math.min(i.width,i.height);c.width=c.height=192;c.getContext('2d').drawImage(i,(i.width-s)/2,(i.height-s)/2,s,s,0,0,192,192);r(c.toDataURL('image/jpeg',.8))};i.src=img})}
        setState({profile:{[S.me]:{ava,bday:$('#prB').value,hobby:$('#prH').value.trim(),food:$('#prF').value.trim(),color:$('#prC').value.trim(),dream:$('#prD').value.trim()}}});toast('Đã lưu hồ sơ');closeSheet();setTimeout(openProfile,60)}})}})}
/* ---------- phần cài đặt mở rộng (gắn vào cuối trang Cài đặt) ---------- */
function prefsHtml(){const g=ls.get('gfx','auto');return `
  <div class="card flat" style="display:flex;flex-direction:column;gap:10px"><h3 style="font-size:17px">🎮 Trải nghiệm</h3>
    <div class="field"><label for="pGfx">Đồ hoạ 3D</label><select id="pGfx">${[['auto','Tự động (khuyên dùng)'],['low','Thấp — máy yếu, tiết kiệm pin'],['med','Vừa'],['high','Cao — có bóng đổ']].map(([k,n])=>`<option value="${k}" ${g===k?'selected':''}>${n}</option>`).join('')}</select></div>
    <label class="row sm"><input type="checkbox" id="pSnd" ${ls.get('sound',true)?'checked':''} style="width:auto"> 🔊 Âm thanh hiệu ứng</label>
    <label class="row sm"><input type="checkbox" id="pBgm" ${ls.get('bgm',false)?'checked':''} style="width:auto"> 🎵 Nhạc nền nhẹ</label>
    <label class="row sm"><input type="checkbox" id="pHap" ${ls.get('haptic',true)?'checked':''} style="width:auto"> 📳 Rung khi chạm (Android)</label>
    <label class="row sm"><input type="checkbox" id="pOne" ${ls.get('onehand',false)?'checked':''} style="width:auto"> ✋ Chế độ một tay, nút to</label>
    <label class="row sm"><input type="checkbox" id="pCare" ${ls.get('careOn',true)?'checked':''} style="width:auto"> 💧 Nhắc uống nước, ngủ sớm khi đang mở app</label>
    <div class="field"><label for="pLang">Ngôn ngữ / Language</label><select id="pLang"><option value="vi">Tiếng Việt</option><option value="en" ${ls.get('lang','vi')==='en'?'selected':''}>English (menu chính)</option></select></div>
    <button class="btn ghost sm" id="pProf">💑 Hồ sơ cặp đôi</button></div>
  <div class="card flat" style="display:flex;flex-direction:column;gap:8px"><h3 style="font-size:17px">🔐 Bảo mật</h3>
    ${S.mode==='firebase'?`<div class="sm">Mã hoá tin nhắn: <b>${(ls.get('fb',{})||{}).e?'đang bật 🔐':'chưa bật'}</b></div>${(ls.get('fb',{})||{}).e?'':'<button class="btn sm" id="pEnc">🔐 Bật mã hoá tin nhắn</button>'}
      <details><summary class="sm">Quy tắc Firebase chặt hơn (khuyên dùng)</summary><p class="mu sm">Firestore → Rules → dán đoạn dưới → Publish. Chỉ thiết bị đã vào nhà mới đọc/ghi được.</p><textarea readonly rows="8" id="pRules">${esc(RULES_STRICT)}</textarea><button class="btn ghost sm" id="pRcp">📋 Sao chép quy tắc</button></details>
      ${APP_FB?'':'<button class="btn ghost sm" id="pCode">🔑 Đổi mã nhà (khi lỡ lộ link)</button><div class="mu sm" id="chgSt"></div>'}
      <button class="btn ghost sm" id="pShare">🏡 Mời bạn bè ghé thăm (chỉ xem)</button>`:'<p class="mu sm" style="margin:0">Mã hoá, đổi mã nhà, mời bạn bè ghé thăm dùng được khi bật đồng bộ Firebase ở bản web.</p>'}
  </div>
  <div class="card flat" style="display:flex;flex-direction:column;gap:8px"><h3 style="font-size:17px">💾 Dữ liệu</h3>
    <div class="row"><button class="btn ghost sm" id="pBk">💾 Sao lưu & khôi phục</button><button class="btn ghost sm" id="pSt">📦 Dung lượng</button><button class="btn ghost sm" id="pBook">📘 Xuất sổ kỷ niệm</button></div>
    <div class="row"><button class="btn ghost sm" id="pErr">🐞 Báo lỗi cho Claude</button><span class="mu sm">Phiên bản ${APP_VERSION}</span></div></div>`}
function bindPrefs(){const on=(id,f)=>{const e=$('#'+id);if(e)e.onclick=f};
  $('#pGfx').onchange=e=>{setQuality(e.target.value);toast('Đã đổi mức đồ hoạ')};$('#pSnd').onchange=e=>{ls.set('sound',e.target.checked);SND.on=e.target.checked};$('#pBgm').onchange=e=>{actx();bgmToggle(e.target.checked)};
  $('#pHap').onchange=e=>ls.set('haptic',e.target.checked);$('#pOne').onchange=e=>{ls.set('onehand',e.target.checked);applyOneHand()};$('#pCare').onchange=e=>ls.set('careOn',e.target.checked);
  $('#pLang').onchange=e=>{ls.set('lang',e.target.value);applyLang();toast(e.target.value==='en'?'Main menu switched to English':'Đã chuyển tiếng Việt')};
  on('pProf',openProfile);on('pEnc',enableEncryption);on('pRcp',()=>copyText($('#pRules')));on('pShare',shareHome);
  on('pCode',e=>{const bt=e.currentTarget;if(!bt.dataset.c){bt.dataset.c='1';bt.textContent='Chạm lần nữa: chép dữ liệu sang mã mới & xoá mã cũ';return}bt.disabled=true;changeHouseCode(true)});
  on('pBk',openBackups);on('pSt',openStorage);on('pBook',exportBook);
  on('pErr',()=>openSheet('Báo lỗi 🐞',`<p class="mu sm" style="margin:0">Sao chép nội dung dưới rồi dán gửi Claude kèm mô tả lỗi.</p><textarea id="errTx" rows="10" readonly>${esc(errReport())}</textarea><button class="btn" id="errCp">📋 Sao chép</button>`,()=>{$('#errCp').onclick=()=>copyText($('#errTx'))}))}
function applyOneHand(){document.documentElement.classList.toggle('onehand',!!ls.get('onehand',false))}
