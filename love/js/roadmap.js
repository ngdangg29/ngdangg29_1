/* ================= DUYỆT TÍNH NĂNG ================= */
const RELEASE={v: "4.30", items: ["MỚI 4.30 — ⚡ Hiệu năng: tự hạ đồ hoạ khi FPS thấp kéo dài (có Hoàn tác), 🔋 tiết kiệm pin bật tay, ẩn vật nhỏ ở xa, trong nhà không vẽ ngoài xa, nén ảnh khi đồ hoạ Thấp, bóng đổ cập nhật thưa, 🪶 chế độ máy yếu nhìn từ trên cao", "🧭 Tự đi vòng qua nhà, cây, tường khi chạm/giữ bản đồ để đi tới (tìm đường chạy luồng riêng) · 📊 Chẩn đoán hiệu năng (FPS, lần vẽ, bộ nhớ, thời gian khởi động) · 🔄 Khởi động lại đồ hoạ không tải lại trang", "🎨 Cỏ & tán cây đung đưa theo gió, cờ bay · 🛞 vệt bánh xe trên cát/tuyết · 🎄 trang trí 3D trước biệt thự dịp Tết/Trung thu/Noel/Valentine + 🎆 pháo hoa buổi tối · ✨ sàn bóng TTTM · 🌤️ bụi lơ lửng trong nắng · 🎨 7 gói màu cả thế giới", "🌦️ Ô giờ dưới bản đồ: giờ, lịch âm, thời tiết → bảng 🌤️ dự báo 5 ngày (trong game & thật), thời tiết bên người ấy, gợi ý trang phục, 🔒 khoá thời tiết, ⏩ tua nhanh ngày đêm", "💧 Giọt mưa trên màn ngoài trời · ☂️ người đi đường che ô · 🌊 thuỷ triều · 🪁 thả diều · 🌬️ gió đẩy thuyền buồm · 🌕 đêm rằm có đèn trời · 🐦 chim, dế, ve sầu, gió giông", "🎮 Vuốt lên nhảy · vuốt xuống ngồi · vuốt 2 lần nằm · 🔷 góc nhìn chéo khi xếp nhà · ⌨️ bảng phím tắt (?) · 🎯 khoá mục tiêu (T) · 🤸 nhảy qua vật thấp · ⏺ ghi & ▶️ đi lại đường · 👣 đi theo người ấy — tất cả trong ⋯ → 🌦️ Tối ưu 4.30", "MỚI 4.29 — 🏠 Cầu thang rõ ràng: bậc tương phản có viền sáng, lan can kính quanh lỗ cầu thang tầng 2, biển chỉ dẫn ⬆️⬇️ + mũi tên phát sáng dưới sàn, ký hiệu cầu thang trên bản đồ nhỏ; nhãn & vòng sáng ở cửa các toà nhà vào được", "📚 Thư viện — trang sách: màu nền/chữ tự chọn, đầu trang (tên sách · chương), chỉnh lề trên/dưới, chữ đầu chương to + hoa văn, phông dễ đọc (Lexend, Andika, Atkinson), thơ căn giữa giữ dòng, chạm ảnh để phóng to hoặc ẩn ảnh", "👆 Lướt trang như lướt ảnh trong album — chọn ↔️ ngang hoặc ↕️ dọc, chỉnh độ nhạy; lật cong như giấy, vùng chạm tuỳ chỉnh (cả tay trái), tự cuộn mượt có nút −/+ và chạm để dừng, cuộn liền sang chương sau, ⚡ lướt từng từ 150–900 từ/phút, Bionic reading", "🧭 Thanh tiến độ có mốc chương · ↩ quay lại chỗ cũ sau khi nhảy · mục lục đánh dấu chương đã đọc · đi tới %/trang · thời gian còn lại cả cuốn"]};
const ROADMAP=[
 {id:'datelog',e:'📍',t:'Nhật ký hẹn hò',d:'Ghi từng buổi hẹn: địa điểm, món ăn, chấm điểm, kèm ảnh; xem theo dòng thời gian.'},
 {id:'bucket',e:'✅',t:'100 điều muốn làm cùng nhau',d:'Danh sách chung, tick khi hoàn thành, nhận xu và huy hiệu.'},
 {id:'capsule',e:'⏳',t:'Thư gửi tương lai',d:'Viết thư khóa lại, chỉ mở được vào ngày đã hẹn (kỷ niệm 1 năm, sinh nhật…).'},
 {id:'quest',e:'🎯',t:'Nhiệm vụ hằng ngày/tuần',d:'Ví dụ “Gọi video 10 phút”, “Khen nhau 1 câu” — hoàn thành nhận xu.'},
 {id:'badges',e:'🏅',t:'Thành tựu & huy hiệu',d:'Mở khóa: 100 ngày, 30 ngày điểm danh liền, pet cấp 10, cây nở hoa…'},
 {id:'floors',e:'🏰',t:'Mở rộng biệt thự',d:'Mua thêm phòng: hồ bơi, ban công, phòng làm việc, tầng 2.'},
 {id:'petplus',e:'🎀',t:'Phụ kiện & tiến hóa thú cưng',d:'Mũ, nơ, áo cho pet; pet đổi ngoại hình khi lên cấp cao.'},
 {id:'seasonal',e:'🎄',t:'Trang trí theo mùa lễ',d:'Tự đổi giao diện dịp Tết, Valentine, Trung thu, Noel; đồ trang trí giới hạn.'},
 {id:'ldr',e:'🌏',t:'Chế độ yêu xa',d:'Giờ & thời tiết hai nơi, đếm ngược đến ngày gặp tiếp theo.'},
 {id:'savings',e:'🐷',t:'Heo đất chung',d:'Mục tiêu tiết kiệm (du lịch, quà…), cả hai cùng góp, theo dõi tiến độ.'},
 {id:'wishlist',e:'🎁',t:'Danh sách quà mong muốn',d:'Mỗi người ghi món mình thích, người kia “giữ chỗ” bí mật để tặng.'},
 {id:'draw',e:'🎨',t:'Vẽ & đoán hình (2 người)',d:'Một người vẽ, người kia đoán theo thời gian thực.'},
 {id:'card',e:'🖼️',t:'Thiệp kỷ niệm tự động',d:'Tạo ảnh thiệp đẹp khi đến cột mốc để lưu hoặc đăng mạng xã hội.'},
 {id:'music',e:'🎵',t:'Playlist chung',d:'Lưu bài hát của hai đứa kèm link YouTube/Spotify.'},
 {id:'stats',e:'📈',t:'Thống kê tình yêu',d:'Biểu đồ tâm trạng theo tháng, số lời nhắn, chuỗi điểm danh, ai nhắn nhiều hơn.'},
 {id:'care',e:'🌸',t:'Nhắc quan tâm nhau',d:'Nhắc uống nước, ngủ sớm, lịch chu kỳ (riêng tư) để quan tâm đúng lúc.'},
 {id:'pin',e:'🔒',t:'Khóa app bằng mã PIN',d:'Giữ riêng tư khi người khác cầm máy.'},
 {id:'push',e:'🔔',t:'Thông báo khi app đóng hẳn',d:'Nhận tin ngay cả khi không mở app (cần Firebase gói Blaze + Cloud Functions, thường vẫn miễn phí ở mức dùng nhỏ).'},
 {id:'voice',e:'🎙️',t:'Tin nhắn thoại',d:'Ghi âm lời nhắn ngắn gửi vào Sổ tình yêu.'},
];
const VOTES=[['yes','👍 Làm'],['later','⏳ Để sau'],['no','✕ Bỏ']];
function openRoadmap(){
  const body=()=>{const rm=S.state.roadmap||{},cnt={yes:0,later:0,no:0};ROADMAP.forEach(f=>{const v=(rm[f.id]||{})[S.me];if(v)cnt[v]++});
    return `<div class="card flat" style="display:flex;flex-direction:column;gap:6px"><div class="lbl">Mới trong bản ${RELEASE.v}</div><ul class="sm" style="margin:0;padding-left:18px">${RELEASE.items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
    <div class="mu sm">Chọn tính năng muốn làm tiếp. Cả hai cùng bình chọn được; Claude đọc kết quả này để làm bản sau. Bạn đã chọn: 👍 ${cnt.yes} · ⏳ ${cnt.later} · ✕ ${cnt.no} / ${ROADMAP.length}</div>
    <div class="rm">${ROADMAP.map(f=>{const r=rm[f.id]||{},mine=r[S.me],their=r[partner()];return `<div class="rmi"><div class="row" style="flex-wrap:nowrap;align-items:flex-start"><span style="font-size:24px">${f.e}</span><div class="sp"><b>${esc(f.t)}</b><div class="mu sm">${esc(f.d)}</div>${their?`<div class="sm">${esc(S.state.emoji[partner()])} ${esc(nm(partner()))}: ${VOTES.find(v=>v[0]===their)[1]}</div>`:''}</div></div>
      <div class="vote">${VOTES.map(([k,l])=>`<button data-v="${f.id}:${k}" aria-pressed="${mine===k}">${l}</button>`).join('')}</div></div>`}).join('')}</div>
    <div class="card flat" style="display:flex;flex-direction:column;gap:8px"><h3 style="font-size:17px">💡 Đề xuất thêm của bạn</h3>
      <form id="fIdea" style="display:flex;gap:8px;align-items:flex-end"><textarea id="ideaTxt" rows="2" maxlength="400" placeholder="Muốn app có thêm gì? Sửa gì cho tiện hơn?"></textarea><button class="btn" type="submit">Gửi</button></form>
      ${S.ideas.length?S.ideas.map(i=>`<div class="note ${i.from===S.me?'me':''}" style="max-width:100%">${esc(i.text)}<small>${esc(nm(i.from))} · ${fmtD(new Date(i.t))}</small></div>`).join(''):'<p class="mu sm" style="margin:0">Chưa có đề xuất nào.</p>'}</div>
    <button class="btn ghost" id="rmCopy">📋 Sao chép kết quả để gửi Claude</button>
    <textarea id="rmOut" rows="6" readonly hidden aria-label="Kết quả bình chọn"></textarea>`};
  const bind=b=>{
    b.querySelectorAll('[data-v]').forEach(x=>x.onclick=()=>{const [id,v]=x.dataset.v.split(':');const cur=((S.state.roadmap||{})[id]||{})[S.me];setState({roadmap:{[id]:{[S.me]:cur===v?'':v}}},{silent:true});b.innerHTML=body();bind(b)});
    $('#fIdea').onsubmit=async ev=>{ev.preventDefault();const t=$('#ideaTxt').value.trim();if(!t)return;$('#ideaTxt').value='';try{await S.B.col('ideas').add({from:S.me,text:t,t:Date.now()});toast('Đã ghi đề xuất 💡')}catch(e){toast('Chưa gửi được');$('#ideaTxt').value=t}};
    $('#rmCopy').onclick=()=>{const rm=S.state.roadmap||{},lines=['KẾT QUẢ DUYỆT TÍNH NĂNG — Nhà Của Đôi Ta '+RELEASE.v];
      VOTES.forEach(([k,l])=>{const fs=ROADMAP.filter(f=>['A','B'].some(w=>(rm[f.id]||{})[w]===k));if(fs.length)lines.push('\n'+l+':',...fs.map(f=>`- ${f.t} (${['A','B'].map(w=>nm(w)+': '+(((rm[f.id]||{})[w])||'–')).join(', ')})`))});
      if(S.ideas.length)lines.push('\nĐề xuất thêm:',...S.ideas.map(i=>`- ${nm(i.from)}: ${i.text}`));
      const o=$('#rmOut');o.hidden=false;o.value=lines.join('\n');copyText(o)};
  };
  S.rmRefresh=()=>{const b=$('#rmBody');if(!b||document.activeElement&&document.activeElement.id==='ideaTxt')return;const y=b.parentElement.scrollTop;b.innerHTML=body();bind(b);b.parentElement.scrollTop=y};
  openSheet('Duyệt tính năng 💡','<div id="rmBody" style="display:flex;flex-direction:column;gap:12px"></div>',()=>{const b=$('#rmBody');b.innerHTML=body();bind(b)});
}

