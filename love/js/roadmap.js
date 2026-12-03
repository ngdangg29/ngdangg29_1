/* ================= DUYỆT TÍNH NĂNG ================= */
const RELEASE={v:'3.1',items:['MỚI 3.1: 🏠 Biệt thự mở rộng — tầng 3 + sân thượng onsen, gác mái bí mật, garage xe đạp đôi, nhà kính, phòng chiếu phim/gym/arcade/thú cưng/âm nhạc/thư viện/em bé','🛠️ Tự xây tường, giấy dán tường từng phòng, thiết kế hoa văn, xếp đồ chồng, xoay 15°, hoàn tác; đồ thông minh: rèm tự động, robot hút bụi, loa, đèn cảm biến','🌦️ Lá/tuyết rơi theo mùa, nắng qua cửa sổ, mưa sấm trên kính, âm thanh từng phòng','🍳 Sinh hoạt: nấu ăn từng bước, lau bụi, giặt phơi, tắm thú cưng · nhu cầu, tâm trạng, kỹ năng (có công tắc tắt)','💞 Nắm tay đi dạo, cõng/bế, ôm ngủ, khiêu vũ chậm','👵 Hàng xóm tặng quà, người giao hàng, nhận nuôi mèo hoang · tủ kỷ vật, lịch tường, giấy nhớ, hộp thời gian','🎮 Hơn 30 trò mới: trốn tìm 3D, đuổi bắt, đua xe đạp, cờ vua, cờ tướng, ô ăn quan, caro chặn 2 đầu, nối chữ, triệu phú, bầu cua, xếp gạch, chạy vô tận, ném bóng nước, bóng chuyền, thi câu cá, vẽ chung, làm beat, lâu đài cát, trang trí bánh, đoán cảm xúc, ai hiểu ai 1 phút, viết tiếp thư, hẹn hò theo cốt truyện','🏅 Mùa giải hằng tháng, thành tựu từng game, chương Hành trình đôi ta, sự kiện ngày lễ, nội thất độc quyền, danh hiệu trên đầu, thẻ sưu tầm, ảnh chiến thắng tự động','📨 Mời chơi cùng lúc, hợp sức đấu máy, thách đấu không đồng thời, xem người ấy chơi','👁️ Góc nhìn thứ nhất, bản đồ nhỏ, chụp ảnh có bộ lọc & khung, tay cầm/phím tắt','🔊 Âm thanh 3D theo vị trí, nhạc nền theo từng khu vực, đèn vườn & đom đóm ban đêm, mở app và vào nhà 3D nhanh hơn','MỚI: 🗝️ Hầm kho báu 8 phòng dưới biệt thự — 16 loại câu đố (mật thư, khoá số, ghép hình, tắt đèn, tháp Hà Nội, nối ống, mê cung bóng tối…), 3 loại bắt buộc hai người, kho báu huyền thoại, cuộc săn mới mỗi ngày','⚡ Kết nối trực tiếp P2P giữa hai máy (độ trễ thấp)','MỚI 3.0: Biệt thự 3D 2 tầng + vườn, hồ bơi, ban công, trang trại, ao cá, thị trấn, biển, rừng; joystick 360°, nhảy/chạy, tương tác','168 món nội thất 3D, bộ sưu tập chủ đề, hàng hot tuần, sơn nhà, đổi màu','Kinh tế: nhiệm vụ, thành tựu, vòng quay, trồng trọt, chăn nuôi, câu cá, chợ, đá quý, cấp nhà, mua đất','Chat: tin thoại, sticker, trả lời, ghim, đang nhập; kỷ niệm: nhật ký hẹn hò, thư tương lai, 100 điều, dòng thời gian, lịch chung','Game: cờ cá ngựa, vẽ đoán, đố vui, đua 3D, thử thách đôi, nấu ăn cùng nhau, bảng xếp hạng','Bảo mật: mã hoá tin, quy tắc chặt, đổi mã nhà, sao lưu tự động; âm thanh, nhạc nền, mùa lễ, tiếng Anh, chế độ một tay','MỚI: Khung chat đầy đủ (nút 💬) — gửi chữ, ảnh, video, link, tệp; thả cảm xúc, thu hồi, “Đã xem”','MỚI: Phòng thay đồ — kiểu áo (cả áo dài, vest, quân phục), màu áo/quần/giày, mũ, kính, đồ cầm tay, tự thêm đồ bằng biểu tượng bất kỳ, lưu bộ đồ','Chọn đồ cho người ấy và gửi đề nghị; chat ngay trong tủ đồ','Đặt tên nhân vật, biệt danh cho người ấy (tùy chọn cho người ấy thấy)','Link mời vào thẳng, hướng dẫn cài app, chữ to','MỚI: Nhân vật hai người trong biệt thự — đi lại, nói chuyện, biểu cảm, ôm/hôn/nhảy cùng theo thời gian thực','Tủ đồ: đổi màu áo, mũ, phụ kiện cho nhân vật','Đồng bộ 2 máy qua Firebase + link mời / mã QR (không cần tài khoản Claude)','Album ảnh chung','Cờ caro đôi (đánh lượt, không cần online cùng lúc)','Ai hiểu ai hơn — ra đề về bản thân cho người kia đoán','Cây tình yêu — cùng tưới mỗi ngày','Thông báo trên điện thoại (bản web, khi app đang mở nền) + nhắc ngày quan trọng','Cài như app trên màn hình chính (PWA)']};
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

