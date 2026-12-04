/* ================= DUYỆT TÍNH NĂNG ================= */
const RELEASE={v:'4.4',items:["MỚI 4.4: 🏮 Thả đèn trời ghi điều ước — người ấy thấy đèn bay lên và đọc được lời ước", "💗 Chạm tim cùng lúc: hai người chạm trong 8 giây thì hai tim cùng nhịp, pháo hoa + thưởng xu", "☂️ Trời mưa tự che ô; đứng sát người ấy thì hai đứa che chung một chiếc ô lớn", "🎂 Tiệc sinh nhật bất ngờ: bàn tiệc, bánh kem thắp nến, bóng bay, nhạc Happy Birthday — người ấy tới thổi nến", "🚶 Dạo phố tự động nắm tay qua đại lộ, cầu khoá và công viên hồ", "🎬 Quay video 10 giây cảnh 3D rồi chia sẻ/tải về", "📆 Ngày này năm xưa: nhắc lại ảnh và lời nhắn cùng ngày các năm trước", "🎟️ Vé cào may mắn mỗi ngày · 📈 Sổ thu chi xu 7 ngày · 🏅 Hạng thành viên giảm tới 8% · 🌇 Giờ vàng 20h–21h giảm 20%", "🧪 Bình thuốc: hồi máu (phím H), tốc độ, khiên, lông phượng hoàng tự hồi sinh", "🩸 Trăng máu tối thứ Bảy 20h–23h: quái máu ×2, thưởng ×3 · 💥 chí mạng rung màn hình · 🚨 còi báo khi quái phá nhà · 📯 gọi người ấy tới cứu", "🔍 Tìm kiếm toàn app (nút 🔍 hoặc phím /) · ô lọc nhanh trong menu ⋯ · nút Quay lại của điện thoại đóng bảng · vuốt xuống để đóng", "🎨 6 màu chủ đạo · 4 cỡ chữ · tương phản cao · 🌗 giao diện tối tự đổi theo giờ · bố cục rộng cho máy tính bảng", "💡 Gợi ý thông minh khi chơi · 🔋 tự tiết kiệm pin khi pin dưới 20% · 🧊 giảm khung hình khi đứng yên · 📊 đồng hồ hiệu năng", "👟 Tiếng bước chân theo mặt sàn (gỗ, đá, cỏ) · 🎚️ âm lượng riêng hiệu ứng/nhạc cụ/YouTube · 🎤 ghi lời chào 5 giây phát khi người ấy mở app"]};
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

