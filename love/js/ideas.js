/* ================= 4.0: 200 ý tưởng mới cho hệ thống câu hỏi 💡 =================
   Nạp sau propose.js: thêm vào PROPOSE, mỗi ý có mã riêng i001…i200. Tab “Trả lời” lọc được theo chủ đề. */
(function(){const L={
'Chiến đấu & vũ khí':[
['🛡️','Giáp, mũ, khiên có chỉ số riêng, mặc vào thấy trên nhân vật'],['💍','Nhẫn, dây chuyền phụ kiện tăng chỉ số (máu, chí mạng, tốc chạy)'],['🔥','Phù phép nguyên tố cho vũ khí: lửa, băng, sét, độc'],
['⚒️','Rèn vũ khí từ nguyên liệu: ghép quặng + tinh thể ra vũ khí ngẫu nhiên'],['🎯','Kỹ năng đặc biệt mỗi vũ khí (xoay kiếm, mưa tên, búa đập đất)'],['💞','Đòn phối hợp đôi: hai người đánh cùng lúc ra chiêu “Trái tim song kiếm”'],
['🏹','Chế độ ngắm bắn tay cho cung/súng (kéo để nhắm)'],['🧪','Bình máu, bình tốc độ, bình hồi sinh mua ở chợ'],['🎽','Bộ trang phục chiến binh đôi tăng sức mạnh khi đứng gần nhau'],
['📜','Sách kỹ năng: cây kỹ năng chiến đấu tự chọn hướng (cận chiến, tầm xa, hỗ trợ)'],['🐉','Thú cưỡi chiến đấu (rồng con, sói) mở khoá bằng boss'],['⚔️','Đấu tập thân thiện giữa hai người (không mất gì), có bảng thắng thua'],
['🏆','Bảng xếp hạng lực chiến, số quái diệt theo tuần'],['🔄','Đổi skin vũ khí giữ nguyên chỉ số'],['🎁','Rương vũ khí ngẫu nhiên mở bằng chìa khoá rơi từ quái'],
['🧲','Tự nhặt vật phẩm rơi khi đi qua, có nam châm hút đồ'],['💥','Hiệu ứng đánh trúng đẹp hơn: rung màn hình, tia lửa, chậm thời gian khi chí mạng'],['🪓','Chặt cây, đập đá lấy nguyên liệu bằng vũ khí'],
['🎖️','Danh hiệu chiến binh hiện trên đầu (Thợ săn quái, Hiệp sĩ tình yêu…)'],['🕹️','Hỗ trợ tay cầm chơi game: nút đánh, né, kỹ năng'],
],
'Quái & sự kiện':[
['🌕','Đêm trăng máu: quái mạnh gấp đôi, thưởng gấp ba'],['🏰','Phó bản hầm ngục nhiều tầng, càng sâu càng khó'],['🛡️','Chế độ thủ thành: bảo vệ biệt thự trước từng đợt quái'],
['👑','Boss theo tuần với cơ chế riêng (né vùng đỏ, phá khiên)'],['🧟','Quái theo mùa: bí ngô Halloween, người tuyết Noel'],['🗺️','Bản đồ hiện vùng quái đang tàn phá theo thời gian thực'],
['🤝','Hai người đánh boss chung, đồng bộ máu boss giữa hai máy'],['🚨','Còi báo động khi quái đến gần nhà, đèn đỏ nhấp nháy'],['🧱','Xây hàng rào, tháp canh, bẫy chặn quái'],
['🐾','Thú cưng giúp đánh quái và nhặt đồ'],['📈','Quái lên cấp theo cấp chiến binh của hai người'],['🎪','Sự kiện cuối tuần: săn quái đổi vật phẩm hiếm'],
['🌪️','Thiên tai: bão, động đất làm hư nhà — cùng nhau sửa chữa'],['🔮','Quái tinh anh có hào quang, rơi đồ quý'],['📯','Gọi người ấy trợ giúp khi đang bị quái vây'],
],
'Nhà & nội thất':[
['🏗️','Xây thêm tầng, thêm phòng bằng xu ngay trong game'],['🪟','Cửa sổ kính lớn nhìn ra vườn, rèm tự kéo theo giờ'],['🛗','Thang máy trong biệt thự đi nhanh giữa các tầng'],
['🧺','Phòng giặt đồ, phòng là ủi có hoạt cảnh'],['🍷','Hầm rượu & quầy bar riêng có pha chế mini game'],['🎨','Phòng vẽ tranh: vẽ thật bằng ngón tay rồi treo lên tường'],
['🛏️','Giường đôi đổi chăn ga theo mùa'],['🧸','Phòng sưu tầm: tủ kính trưng bày thú bông, cúp, huy hiệu'],['💡','Đèn thông minh: chỉnh màu, độ sáng từng phòng'],
['🌱','Vườn treo tường, cây cảnh trong nhà lớn dần'],['🛁','Bồn tắm sục, phòng xông hơi thư giãn hồi máu'],['🎹','Phòng nhạc có trống, guitar chơi được'],
['🧩','Chế độ sắp đặt nhanh: chọn phong cách là tự bày cả phòng'],['📦','Kho chứa đồ: cất bớt nội thất không dùng'],['🖼️','Khung ảnh động phát video ngắn kỷ niệm'],
['🔔','Chuông cửa: người ấy bấm là máy mình reo'],['🐠','Bể cá lớn âm tường, cá bơi thật'],['🔥','Lò sưởi có lửa bập bùng, ngồi cạnh ấm hơn vào mùa đông'],
['🪞','Gương thử đồ xoay 360 độ'],['🧹','Robot hút bụi tự chạy quanh nhà'],
],
'Thế giới & bản đồ':[
['🏔️','Núi tuyết có cáp treo, trượt tuyết đôi'],['🌋','Đảo núi lửa với kho báu ẩn'],['🏞️','Thác nước, suối, cầu treo giữa rừng'],
['🌃','Phố đêm có chợ đêm, đèn lồng, quán ăn vặt'],['🎡','Công viên giải trí lớn: tàu lượn, nhà ma, thuyền đụng'],['🏟️','Sân vận động: đá bóng, bóng chuyền bãi biển'],
['🗼','Tháp ngắm cảnh cao nhất bản đồ, ngắm hoàng hôn'],['🛤️','Đường sắt nối các khu, tàu chạy theo giờ'],['🌊','Bơi lặn ngắm san hô ở biển'],
['🏕️','Khu cắm trại có lửa trại, nướng đồ, kể chuyện ma'],['🛕','Đền cổ có câu đố mở cửa bí mật'],['🧭','Nhiệm vụ khám phá: tìm 50 viên ngọc giấu khắp bản đồ'],
['☁️','Mây trôi, bóng mây trên mặt đất, cầu vồng sau mưa'],['🌸','Mùa hoa anh đào: cả bản đồ phủ hồng'],['🏙️','Khu chung cư với hàng xóm NPC có nhiệm vụ riêng'],
['🗺️','Bản đồ lớn phóng to được, đánh dấu điểm hẹn cho người ấy'],['⛵','Thuyền buồm đi giữa các đảo'],['🌉','Cây cầu tình yêu treo ổ khoá khắc tên hai người'],
['🛣️','Đường cao tốc vòng quanh bản đồ cho lái xe'],['🎇','Lễ hội pháo hoa định kỳ trên bãi biển'],
],
'Xe & di chuyển':[
['🛵','Xe máy chở người ấy phía sau'],['🚲','Xe đạp đôi hai người cùng đạp'],['🚁','Trực thăng bay ngắm toàn cảnh'],
['⛽','Cây xăng, rửa xe, độ xe (ống xả, cánh gió, đèn neon)'],['🏁','Giải đua theo mùa với bảng thời gian tốt nhất'],['🚦','Đèn giao thông, xe NPC chạy trên đường'],
['🛞','Drift ghi điểm, combo khi cua đẹp'],['🅿️','Bãi đỗ xe & gara nhiều chỗ trưng bày xe'],['🧭','Định vị chỉ đường đến chỗ người ấy'],
['🛹','Ván trượt, giày patin trong thị trấn'],
],
'Trò chơi':[
['🎳','Bowling đôi tính điểm 10 khung'],['🏀','Ném bóng rổ thi đấu 60 giây'],['🧸','Máy gắp thú có thú bông sưu tầm'],
['🃏','Bài tây: Tiến lên, Phỏm 2 người'],['🎲','Cờ tỷ phú tình yêu mua nhà các khu'],['🧠','Đố chữ: nối từ, đuổi hình bắt chữ'],
['🐍','Rắn săn mồi đôi trên cùng một bàn'],['🎮','Giải đấu mini trong tuần giữa hai người, có cúp'],['🧱','Xếp gạch đối kháng: phá hàng gửi rác sang người ấy'],
['🎵','Game nhịp điệu bấm theo nhạc'],['🔤','Ô chữ tình yêu tự tạo cho người ấy giải'],['🧩','Sudoku, 2048, ghép ảnh có bảng kỷ lục chung'],
['🏓','Bóng bàn thật trong phòng game 3D'],['🎯','Phi tiêu ở quán bar'],['🕵️','Trốn tìm trong biệt thự 3D: một người trốn, người kia tìm'],
],
'Tương tác đôi':[
['🤝','Nắm tay đi dạo tự đi theo đường đẹp'],['💤','Ngủ cùng nhau: hai nhân vật nằm cạnh, nhạc ru'],['🍽️','Hẹn hò ăn tối: gọi món, nến, nhạc nhẹ'],
['💌','Thư tay viết chữ thật, gấp phong bì gửi người ấy'],['🎂','Tổ chức sinh nhật bất ngờ: bày tiệc, bánh, bóng bay'],['🫶','Cử chỉ mới: tựa vai, xoa đầu, bế công chúa, cõng chạy'],
['📹','Ghi lại khoảnh khắc 3D thành video ngắn'],['🌧️','Che ô cho nhau khi trời mưa'],['🎆','Cùng thả đèn trời có ghi điều ước'],
['📏','Đo khoảng cách hai người ngoài đời, đếm ngày gặp lại'],['🧸','Gửi quà 3D tận tay: nhân vật mang hộp quà đến'],['🙈','Trò “đoán xem ai”: bịt mắt nhau từ phía sau'],
['🎶','Hát ru, đọc truyện cho nhau nghe (ghi âm)'],['🤳','Selfie đôi trong 3D với nhiều tư thế'],['💗','Đồng hồ nhịp tim chung: chạm cùng lúc thì nở tim lớn'],
],
'Kinh tế & cửa hàng':[
['🏦','Ngân hàng: gửi tiết kiệm có lãi theo ngày'],['📊','Biểu đồ thu chi xu của hai người'],['🏪','Mở quán của riêng mình trong thị trấn, bán nông sản'],
['💱','Sàn trao đổi đồ giữa hai người'],['🎟️','Vé số, cào trúng thưởng hằng ngày'],['🧾','Lịch sử mua bán chi tiết, hoàn tác trong 1 phút'],
['🛍️','Giảm giá theo giờ vàng, khuyến mãi dịp lễ'],['👛','Tiền tiêu vặt hằng tuần tự chuyển cho người ấy'],['💎','Đổi kim cương lấy xu và ngược lại'],
['🏅','Thẻ thành viên cửa hàng: mua nhiều được giảm giá'],['📦','Đặt hàng giao tận nhà, người giao hàng NPC'],['🎰','Vòng quay may mắn có giải độc đắc theo tháng'],
],
'Thú cưng & nông trại':[
['🐶','Dắt thú cưng đi dạo, thú cưng chạy theo nhân vật'],['🦮','Huấn luyện thú cưng làm trò: ngồi, bắt tay, lăn'],['🐣','Ấp trứng nở thú cưng hiếm'],
['🐄','Trang trại lớn: bò, cừu, ngựa, thu hoạch sữa, len'],['🌾','Máy cày, máy gặt tự động'],['🍓','Chế biến nông sản: làm mứt, bánh, nước ép để bán'],
['🐝','Nuôi ong lấy mật'],['🌻','Thi trồng bí ngô khổng lồ giữa hai người'],['🐕','Thú cưng ngủ cùng phòng, có ổ riêng trang trí'],
['🦜','Vẹt biết nói lặp lại lời người ấy nhắn'],['🧑‍🌾','Hàng xóm NPC đặt hàng nông sản lấy thưởng'],['🌧️','Mưa thật làm cây lớn nhanh, nắng gắt phải tưới'],
],
'Kỷ niệm & ảnh':[
['📸','Album 3D: bước vào phòng triển lãm ảnh của hai đứa'],['🗓️','Dòng thời gian tình yêu tự động từ các hoạt động trong app'],['🎞️','Thước phim cuối năm tự làm từ ảnh và lời nhắn'],
['🖨️','Xuất sổ kỷ niệm thành PDF đẹp để in'],['⏳','Hộp thời gian: chôn ở vườn, đúng ngày mới đào lên mở'],['🌠','Bầu trời sao: mỗi kỷ niệm là một ngôi sao'],
['📍','Ghim ảnh lên bản đồ thật nơi chụp'],['🔁','Nhắc “ngày này năm xưa” mỗi sáng'],['🏷️','Gắn thẻ cảm xúc cho từng ảnh, lọc theo cảm xúc'],
['🎨','Trang trí ảnh: nhãn dán, khung, chữ viết tay'],
],
'Chat & thông báo':[
['🎙️','Tin nhắn thoại có hiệu ứng giọng dễ thương'],['😻','Bộ nhãn dán động riêng của hai đứa'],['📌','Ghim tin nhắn quan trọng'],
['⌛','Tin nhắn hẹn giờ gửi (ví dụ đúng 0h sinh nhật)'],['👀','Trạng thái “đã xem”, “đang nhập”'],['🔕','Chế độ tập trung: tạm tắt thông báo trừ khi khẩn'],
['💬','Trả lời nhanh bằng biểu cảm 3D'],['🌐','Dịch tin nhắn khi người ấy dùng ngôn ngữ khác'],['📨','Gửi lời nhắn bay vào nhà người ấy như máy bay giấy'],
['🔔','Âm thông báo riêng cho người ấy'],
],
'Giao diện & dễ dùng':[
['🌗','Giao diện tối tự đổi theo giờ'],['🔠','Chỉnh cỡ chữ to/nhỏ cho dễ đọc'],['🧭','Hướng dẫn tân thủ từng bước có phần thưởng'],
['📱','Bố cục nút tuỳ chỉnh: kéo thả vị trí từng nút 3D'],['⭐','Thanh lối tắt: ghim tính năng hay dùng lên đầu'],['🔍','Tìm kiếm toàn app: gõ là ra tính năng, đồ vật, kỷ niệm'],
['🖐️','Cử chỉ vuốt: vuốt lên mở chat, vuốt xuống đóng'],['🎨','Chủ đề màu sắc tuỳ chọn (hồng, xanh, tím, pastel)'],['🧑‍🦯','Chế độ dễ tiếp cận: tương phản cao, đọc màn hình'],
['🗂️','Gom nhóm menu ⋯ gọn hơn theo chủ đề'],['↩️','Nút quay lại thống nhất ở mọi màn hình'],['📲','Widget màn hình chính: đếm ngày, lời nhắn mới'],
['🧷','Giữ nguyên vị trí cuộn khi quay lại danh sách'],['🖥️','Giao diện máy tính bảng & máy tính rộng hơn'],['💡','Gợi ý thông minh: “Lâu rồi chưa tưới cây, đi tưới nhé?”'],
],
'Hiệu năng & pin':[
['🔋','Chế độ tiết kiệm pin tự bật khi pin dưới 20%'],['⚡','Tải nhanh hơn: chỉ nạp khu vực đang đứng'],['📶','Chơi khi mất mạng, tự đồng bộ khi có mạng lại'],
['🧊','Giảm nóng máy: giới hạn 30 khung hình khi đứng yên'],['🗜️','Nén ảnh tự động, tiết kiệm dung lượng'],['📊','Màn hình đo hiệu năng: FPS, dung lượng, mạng'],
['🧠','Ghi nhớ cài đặt đồ hoạ tối ưu cho từng máy'],['🚀','Cập nhật nền: tải bản mới khi đang sạc'],
],
'Âm thanh & nhạc':[
['🎼','Nhạc nền đổi theo khu vực và giờ trong ngày'],['🎧','Âm thanh 3D: tiếng gần to, xa nhỏ'],['🥁','Âm thanh bước chân khác nhau trên cỏ, gỗ, đá'],
['📻','Đài radio trong nhà phát playlist chung'],['🔊','Chỉnh âm lượng riêng: nhạc, hiệu ứng, giọng nói'],['🎤','Ghi âm câu chào mở app bằng giọng người ấy'],
],
'Riêng tư & an toàn':[
['🔐','Khoá từng mục riêng tư bằng vân tay/khuôn mặt'],['🙈','Ẩn nhanh app bằng nút giả màn hình khác'],['🧾','Nhật ký đăng nhập: biết máy nào vừa vào'],
['☁️','Sao lưu tự động hằng tuần, khôi phục 1 chạm'],['🗑️','Thùng rác 30 ngày cho ảnh và lời nhắn đã xoá'],['🛑','Chế độ “cần không gian”: tạm ẩn trạng thái online nhẹ nhàng'],
],
'Sự kiện & mùa lễ':[
['🧧','Tết: lì xì, gói bánh chưng, câu đối trang trí'],['🏮','Trung thu: rước đèn, làm bánh trung thu, phá cỗ'],['🎄','Noel: cây thông, ông già Noel giao quà tận nhà'],
['💝','Valentine: chuỗi nhiệm vụ 7 ngày tình yêu'],['🎃','Halloween: hoá trang, nhà ma, săn kẹo'],['🎉','Kỷ niệm ngày yêu: pháo hoa, thư chúc mừng tự động'],
]};
let n=0;Object.entries(L).forEach(([cat,arr])=>arr.forEach(([e,t])=>{n++;PROPOSE.push([cat,e,t,'i'+String(n).padStart(3,'0')])}));window.IDEAS_N=n})();
/* tab Trả lời: lọc theo chủ đề */
(function(){const _r=prRender;prRender=function(){if(PR.tab!=='ask')return _r();const keep=PROPOSE.slice(),cats=[...new Set(keep.map(p=>p[0]))];
  if(PR.cat&&cats.includes(PR.cat)){PROPOSE.length=0;keep.forEach(p=>{if(p[0]===PR.cat)PROPOSE.push(p)})}
  try{_r()}finally{PROPOSE.length=0;keep.forEach(p=>PROPOSE.push(p))}
  const b=$('#rmBody');if(!b)return;const me=S.me,left=c=>keep.filter(p=>(!c||p[0]===c)&&!prVote(p[3],me)).length;
  const sel=document.createElement('div');sel.className='pr-cats';sel.innerHTML=`<select id="prCat" aria-label="Chủ đề"><option value="">🗂️ Mọi chủ đề (${left('')} câu chưa trả lời)</option>${cats.map(c=>`<option value="${esc(c)}" ${PR.cat===c?'selected':''}>${esc(c)} · còn ${left(c)}</option>`).join('')}</select>`;
  const tabs=b.querySelector('.g-chips');(tabs||b.firstChild).after(sel);sel.querySelector('select').onchange=e=>{PR.cat=e.target.value;prRender()}}})();
