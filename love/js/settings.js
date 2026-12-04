/* ================= CÀI ĐẶT ================= */
function syncSection(){
  if(S.mode==='artifact')return `<div class="card flat" style="display:flex;flex-direction:column;gap:6px">
    <div class="row sm"><span class="syncdot ${S.synced?'on':''}"></span><b>Đang dùng chung qua Claude</b></div>
    <div class="mu sm">Mọi thay đổi đồng bộ tức thì. Người ấy cần được mời qua nút <b>Share</b> với quyền <b>Contributor</b> hoặc <b>Editor</b>.<br>Muốn người ấy dùng không cần tài khoản Claude: mở bản web độc lập (GitHub Pages) và kết nối Firebase.</div></div>`;
  if(S.mode==='firebase'&&APP_FB)return `<div class="card flat" style="display:flex;flex-direction:column;gap:8px">
    <div class="row sm"><span class="syncdot ${S.synced?'on':''}"></span><b>Đã kết nối sẵn nhà chung · ${esc(APP_FB.projectId)}</b></div>
    <div class="mu sm">App đã gắn cố định ngôi nhà của hai bạn: mở link trên máy nào, trình duyệt nào cũng vào thẳng nhà chung, không phải nhập gì. Gửi người ấy đúng link app là được.</div>
    <input id="invLink" readonly value="${esc(location.origin+location.pathname)}" aria-label="Link app">
    <div class="row"><button class="btn sm" id="shInv">📤 Gửi link (Zalo, Messenger…)</button><button class="btn ghost sm" id="qrBtn">🔳 Mã QR</button><button class="btn ghost sm" id="cpInv">📋 Sao chép</button></div>
    <div id="qrBox" hidden style="background:#fff;padding:12px;border-radius:14px;align-self:center"></div></div>`;
  if(S.mode==='firebase'){const fb=ls.get('fb',{});return `<div class="card flat" style="display:flex;flex-direction:column;gap:8px">
    <div class="row sm"><span class="syncdot ${S.synced?'on':''}"></span><b>Đồng bộ Firebase · dự án ${esc(fb.c&&fb.c.projectId)}</b></div>
    <div class="lbl">Link mời cho ${esc(nm(partner()))}</div>
    <div class="mu sm">Người ấy chỉ cần bấm link là vào thẳng nhà, app tự nhận là ${esc(nm(partner()))} — không đăng ký, không mật khẩu. Dễ nhất: khi ở cạnh nhau, cho người ấy <b>quét mã QR bằng camera</b>. Link là chìa khóa nhà, chỉ gửi cho người ấy.</div>
    <input id="invLink" readonly value="${esc(inviteLink())}" aria-label="Link mời">
    <div class="row"><button class="btn sm" id="shInv">📤 Gửi link (Zalo, Messenger…)</button><button class="btn ghost sm" id="qrBtn">🔳 Mã QR</button><button class="btn ghost sm" id="cpInv">📋 Sao chép</button></div>
    <div id="qrBox" hidden style="background:#fff;padding:12px;border-radius:14px;align-self:center"></div>
    <div class="mu sm">Mở trên máy khác của chính bạn: <button class="btn ghost sm" id="shMine">Gửi link của tôi</button></div>
    <button class="btn ghost sm" id="fbOff" style="align-self:flex-start">Ngắt kết nối</button></div>`}
  return `<div class="card flat" style="display:flex;flex-direction:column;gap:8px">
    <div class="row sm"><span class="syncdot"></span><b>Chỉ lưu trên máy này</b></div>
    <div class="mu sm">Để hai máy dùng chung, kết nối Firebase (miễn phí, làm một lần ~5 phút):</div>
    <ol class="sm steps">
      <li>Vào <b>console.firebase.google.com</b> → Thêm dự án (tắt Google Analytics cũng được).</li>
      <li>Build → <b>Firestore Database</b> → Tạo cơ sở dữ liệu (vị trí asia-southeast1).</li>
      <li>Build → <b>Authentication</b> → Get started → bật <b>Anonymous</b> (Ẩn danh).</li>
      <li>Firestore → tab <b>Rules</b>, dán: <code>rules_version='2';service cloud.firestore{match /databases/{d}/documents{match /couples/{c}/{p=**}{allow read,write:if request.auth!=null;}}}</code> → Publish.</li>
      <li>Project settings → Your apps → biểu tượng <b>&lt;/&gt;</b> (Web) → đăng ký app → sao chép đoạn <code>firebaseConfig</code> và dán vào ô dưới.</li>
    </ol>
    <textarea id="fbCfg" rows="4" placeholder="const firebaseConfig = { apiKey: &quot;...&quot;, authDomain: &quot;...&quot;, projectId: &quot;...&quot;, ... };"></textarea>
    <button class="btn" id="fbGo">🔗 Kết nối & tạo nhà chung</button>
    <div class="mu sm">Dữ liệu hiện có trên máy (nhà, thú cưng, lời nhắn, ảnh) sẽ được chuyển lên. Sau đó gửi link mời cho người ấy.</div></div>`;
}
function openSettings(){
  const st=S.state;
  if(!st){openSheet('Cài đặt',syncSection(),bindSync);return}
  const canNotify=S.mode!=='artifact'&&'Notification' in window;
  const html=`${syncSection()}
  <div class="card flat" style="display:flex;flex-direction:column;gap:8px">
    <div class="row"><button class="btn ghost sm" id="helpTour">❓ Xem hướng dẫn</button>${S.mode!=='artifact'?'<button class="btn ghost sm" id="helpInst">📲 Cách cài app</button>':''}</div>
    <div class="sm">Bạn đang là: <b>${esc(st.emoji[S.me]||'')} ${esc(nm(S.me))}</b> <button class="btn ghost sm" id="swMe">Đổi</button></div>
    ${canNotify?`<div class="row sm"><span>🔔 Thông báo: <b>${Notification.permission==='granted'?'đã bật':Notification.permission==='denied'?'bị chặn (mở lại trong cài đặt trình duyệt)':'chưa bật'}</b></span>${Notification.permission==='default'?'<button class="btn sm" id="ntOn">Bật thông báo</button>':''}</div>
      <div class="mu sm">Báo khi người ấy nhắn, gửi ảnh, gửi “nhớ”, đến lượt đi caro, và nhắc ngày quan trọng. Trên iPhone: Safari → Chia sẻ → <b>Thêm vào MH chính</b>, mở app từ biểu tượng đó rồi mới bật được thông báo.</div>`:''}
  </div>
  <form id="fSet" style="display:flex;flex-direction:column;gap:12px">
    <div class="grid2">
      <div class="field"><label for="sA">Tên của Anh iu</label><input id="sA" maxlength="20" value="${esc(st.names.A)}"></div>
      ${emojiField('seA',st.emoji.A,'Biểu tượng 1')}
      <div class="field"><label for="sB">Tên của Em iu</label><input id="sB" maxlength="20" value="${esc(st.names.B)}"></div>
      ${emojiField('seB',st.emoji.B,'Biểu tượng 2')}
    </div>
    <div class="field"><label for="sSd">Ngày bắt đầu</label><input type="date" id="sSd" value="${esc(st.startDate)}" max="${todayKey()}"></div>
    <label class="row sm"><input type="checkbox" id="sCf" ${st.countFirstDay?'checked':''} style="width:auto"> Tính ngày bắt đầu là ngày thứ 1</label>
    <label class="row sm"><input type="checkbox" id="sBig" ${ls.get('big',false)?'checked':''} style="width:auto"> Chữ to, dễ đọc hơn</label>
    <div class="field"><label for="sTheme">Giao diện</label><select id="sTheme"><option value="">Theo hệ thống</option><option value="light">Sáng</option><option value="dark">Tối</option><option value="auto">🌗 Tự đổi theo giờ (tối 19h–6h)</option></select></div>
    <button class="btn" type="submit">Lưu thay đổi</button>
  </form>
  <div class="card flat" style="display:flex;flex-direction:column;gap:8px">
    <h3 style="font-size:17px">Sao lưu</h3>
    <p class="mu sm" style="margin:0">Mã sao lưu chứa nhà, thú cưng, ngày quan trọng (không gồm lời nhắn và ảnh).</p>
    <textarea id="syncCode" rows="3" readonly aria-label="Mã sao lưu"></textarea>
    <div class="row"><button class="btn ghost sm" id="cpCode">📋 Sao chép mã</button><button class="btn ghost sm" id="impBtn">📥 Nhập mã</button></div>
    <textarea id="impCode" rows="2" placeholder="Dán mã vào đây rồi bấm Nhập mã" hidden aria-label="Dán mã sao lưu"></textarea>
  </div>
  ${prefsHtml()}
  <button class="btn ghost" id="resetBtn" style="color:var(--rose)">Xóa dữ liệu nhà</button>`;
  openSheet('Cài đặt',html,b=>{
    bindSync();bindPrefs();bindEmojiPick($('#fSet'));
    $('#sTheme').value=ls.get('theme','');
    $('#syncCode').value=b64e({...S.state,members:{}});
    $('#fSet').onsubmit=ev=>{ev.preventDefault();
      setState({names:{A:$('#sA').value.trim()||'Anh',B:$('#sB').value.trim()||'Em'},emoji:{A:$('#seA').value.trim()||'👦',B:$('#seB').value.trim()||'👧'},startDate:$('#sSd').value||S.state.startDate,countFirstDay:$('#sCf').checked});
      ls.set('theme',$('#sTheme').value);applyTheme();ls.set('big',$('#sBig').checked);applyBig();closeSheet();toast('Đã lưu')};
    $('#helpTour').onclick=()=>{closeSheet();openTour(0)};const hi=$('#helpInst');if(hi)hi.onclick=()=>{closeSheet();openInstallGuide()};
    $('#swMe').onclick=()=>{closeSheet();S.me=null;ls.set('me',null);renderWho()};
    const nt=$('#ntOn');if(nt)nt.onclick=async()=>{try{const r=await Notification.requestPermission();toast(r==='granted'?'Đã bật thông báo 🔔':'Chưa được cấp quyền thông báo');if(r==='granted')notifyTest()}catch(e){toast('Trình duyệt này chưa hỗ trợ thông báo')}openSettings()};
    $('#cpCode').onclick=()=>copyText($('#syncCode'));
    $('#impBtn').onclick=()=>{const ic=$('#impCode');if(ic.hidden){ic.hidden=false;ic.focus();return}
      try{const d=b64d(ic.value.trim());if(!d||!d.startDate)throw 0;delete d.notesLocal;
        const merged=deepMerge(defaultState(),d);merged.members=S.state.members||{};
        S.B.doc('couple/main').set(merged).then(()=>toast('Đã nhập dữ liệu')).catch(()=>toast('Không ghi được dữ liệu'));closeSheet()}catch(e){toast('Mã không hợp lệ')}};
    $('#resetBtn').onclick=e=>{const bt=e.currentTarget;if(!bt.dataset.c){bt.dataset.c='1';bt.textContent='Chạm lần nữa để xóa vĩnh viễn (cả hai máy)';return}
      S.B.doc('couple/main').delete().catch(()=>{});closeSheet()};
  });
}
function notifyTest(){try{const t='Nhà Của Đôi Ta',o={body:'Thông báo đã hoạt động 💗',icon:'icon-192.png'};if(swReg)swReg.showNotification(t,o);else new Notification(t,o)}catch(e){}}
async function copyText(el){try{await navigator.clipboard.writeText(el.value);toast('Đã sao chép')}catch(e){el.select();toast('Hãy bôi đen và sao chép thủ công')}}
function bindSync(){
  const ci=$('#cpInv');if(ci)ci.onclick=()=>copyText($('#invLink'));
  const si=$('#shInv');if(si)si.onclick=()=>shareLink(inviteLink(),`${nm(S.me)} mời ${nm(partner())} về Nhà Của Đôi Ta 💞 Bấm link là vào:`);
  const sm=$('#shMine');if(sm)sm.onclick=()=>shareLink(inviteLink(S.me),'Link vào Nhà Của Đôi Ta của tôi');
  const off=$('#fbOff');if(off)off.onclick=e=>{const bt=e.currentTarget;if(!bt.dataset.c){bt.dataset.c='1';bt.textContent='Chạm lần nữa để ngắt';return}ls.set('fb',null);location.reload()};
  const qb=$('#qrBtn');if(qb)qb.onclick=async()=>{const box=$('#qrBox');box.hidden=!box.hidden;if(box.hidden||box.firstChild)return;
    try{if(!window.QRCode)await loadScript('https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js');new QRCode(box,{text:inviteLink(),width:220,height:220,correctLevel:QRCode.CorrectLevel.L})}catch(e){box.textContent='Không tạo được mã QR — hãy gửi link.'}};
  const go=$('#fbGo');if(go)go.onclick=async()=>{
    const cfg=parseFirebaseConfig($('#fbCfg').value);if(!cfg){toast('Chưa đúng đoạn firebaseConfig (cần apiKey, projectId, appId)');return}
    go.disabled=true;go.textContent='Đang kết nối…';
    const fb={c:cfg,k:(uid()+uid()+uid()).replace(/[^a-z0-9]/g,''),e:newKeyB64()};
    try{
      const store=await firebaseStore(fb);
      if(S.state){const st=JSON.parse(JSON.stringify(S.state));st.members={};await store.doc('couple/main').set(st);
        for(const n of S.notes){const {id,...r}=n;await store.col('notes').add(r)}
        for(const p of S.photos){const {id,...r}=p;await store.col('photos').add(r)}}
      ls.set('fb',fb);toast('Đã kết nối! Đang tải lại…');setTimeout(()=>location.reload(),800);
    }catch(e){go.disabled=false;go.textContent='🔗 Kết nối & tạo nhà chung';
      toast(e&&e.code==='permission-denied'?'Firebase từ chối — kiểm tra bước 3 và 4 (Anonymous + Rules).':((e&&e.message)||'Không kết nối được'))}
  };
}
function applyTheme(){const t=ls.get('theme','');if(t)document.documentElement.setAttribute('data-theme',t);else document.documentElement.removeAttribute('data-theme')}

