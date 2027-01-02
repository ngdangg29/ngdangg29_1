(function () {
  'use strict';

  const PRO_PREFS_KEY = 'doi_ta_pro_prefs_v1';
  const HISTORY_KEY = 'doi_ta_session_history_v1';
  const CUSTOM_TURN_KEY = 'doi_ta_custom_turn_v1';

  const PRO_CATEGORIES = [
    { id: 'img', label: 'Hình ảnh Ultra-HD & Màn cong', short: 'Hình ảnh' },
    { id: 'voice', label: 'Âm thanh Studio & Gọi 2 chiều', short: 'Âm thanh' },
    { id: 'net', label: 'Mạng & Tự phục hồi thông minh', short: 'Mạng' },
    { id: 'ux', label: 'Trải nghiệm & Tối ưu giao diện', short: 'UX' },
    { id: 'couple_pro', label: 'Tương tác Đôi lứa & Gắn kết', short: 'Đôi lứa' },
    { id: 'obs_pro', label: 'Studio OBS & Ghi hình', short: 'Studio' },
    { id: 'ios_pro', label: 'Tối ưu iPhone Safari & Pin', short: 'iOS PWA' },
    { id: 'sec_pro', label: 'Riêng tư, Bảo mật & Chống phá', short: 'Bảo mật' },
    { id: 'watch_pro', label: 'Watch Party, Nhạc & Phim', short: 'Phim/Nhạc' },
    { id: 'auto_pro', label: 'Tự động hóa & Thông minh', short: 'Tự động' },
    { id: 'dual_pro', label: 'Đa màn hình & Thiết bị ngoại vi', short: 'Đa màn' },
    { id: 'pers_pro', label: 'Cá nhân hóa & Kỷ niệm', short: 'Cá nhân' }
  ];

  // 500 unique, domain-accurate optimization features (#101 - #600) across 12 categories
  function buildFeatures500() {
    const raw = {
      img: [
        ['Hỗ trợ stream độ phân giải gốc 4K 2160p ở 60 FPS qua mạng cáp quang', true],
        ['Hỗ trợ stream phim 4K 2160p ở 30 FPS ổn định mượt mà', true],
        ['Thanh kéo tùy chỉnh Max Bitrate thủ công từ 1 Mbps đến 20 Mbps', true],
        ['Lựa chọn ưu tiên Codec video: Tự động, AV1, H.265/HEVC, H.264, VP9', true],
        ['Bộ lọc màu sắc Rạp chiếu phim tăng chiều sâu tương phản thời gian thực', true],
        ['Chế độ màu Game Sắc nét (Vivid Mode) nổi bật chi tiết vùng tối', true],
        ['Chế độ màu Ban đêm dịu mắt giảm ánh sáng xanh khi xem khuya', true],
        ['Thanh chỉnh độ sáng (Brightness) thời gian thực cho luồng video', true],
        ['Thanh chỉnh độ tương phản (Contrast) mượt bằng GPU CSS filter', true],
        ['Thanh chỉnh độ bão hòa màu (Saturation) đồng bộ cả hai máy', true],
        ['Tỷ lệ khung hình vừa khít (Contain) không cắt mất phụ đề phim', true],
        ['Tỷ lệ lấp đầy màn hình (Cover) cho màn cong Ultrawide trên iPhone', true],
        ['Phóng to khung hình nhanh 1.25×, 1.5×, 2.0× xem rõ chi tiết game', true],
        ['Cử chỉ chụm 2 ngón tay (Pinch-to-Zoom) trực tiếp trên màn hình cảm ứng', true],
        ['Phát hiện và gắn nhãn màn hình cong Ultrawide 21:9 và 32:9', true],
        ['Chụp ảnh kỷ niệm PNG kèm dấu thời gian độ phân giải gốc', true],
        ['Tự động khôi phục độ nét chữ khi chọn chế độ đọc tài liệu/truyện', true],
        ['Hạ tỷ lệ FPS mượt mà khi phát phim điện ảnh 24p/30p', true],
        ['Đồng bộ cài đặt màu sắc & bộ lọc hình ảnh tức thì sang máy người yêu', true],
        ['Tăng tốc phần cứng GPU khi giải mã luồng video trên trình duyệt', false],
        ['Tự động làm sắc nét biên chữ (Adaptive Sharpening CAS) trên WebGL', false],
        ['Ánh xạ tông màu HDR10 sang SDR tự nhiên tránh cháy sáng màn game', false],
        ['Tùy chỉnh không gian màu sRGB / Display P3 chuẩn màn hình iPhone', false],
        ['Chế độ chroma 4:4:4 sắc nét tuyệt đối khi chia sẻ code hoặc thiết kế', false],
        ['Tự động phát hiện viền đen phim (Letterbox Auto-Crop) phóng vừa iPhone', false],
        ['Phát hiện khung hình tĩnh (Static Frame) giảm bitrate tiết kiệm băng thông', false],
        ['Bộ khử răng cưa chuyển động nhanh (Motion Blur Control) khi chơi FPS', false],
        ['Cân bằng gamma riêng biệt cho game kinh dị cảnh tối', false],
        ['Chế độ Picture-in-Picture nổi ngoài trình duyệt (System PiP)', true],
        ['Xem trước khung hình thu nhỏ mượt mà trên màn hình phụ dọc', true],
        ['Làm mờ khung hình khẩn cấp (Privacy Blur) với chuyển động mượt', true],
        ['Tự động khớp tần số quét 60Hz/120Hz ProMotion khi hiển thị', false],
        ['Bộ đếm số khung hình bị drop thực tế từ bộ giải mã video', false],
        ['Cảnh báo khi độ phân giải thực tế thấp hơn mức đã chọn', false],
        ['Chế độ khóa khung hình dọc cho nội dung TikTok / Shorts / Reels', false],
        ['Xoay nhanh luồng stream 90°/180° khi người yêu nghiêng máy', true],
        ['Lật gương camera trước tự nhiên như khi soi gương FaceTime', true],
        ['So sánh trước/sau (Split Preview) khi chỉnh bộ lọc màu phim', false],
        ['Preset màu phim Anime rực rỡ (Anime Color Pop)', true],
        ['Preset màu Đen Trắng Cổ Điển (Noir Cinema)', true],
        ['Khử banding màu (Debanding) trong các cảnh bầu trời tối', false],
        ['Phóng đại vùng quanh con trỏ chuột khi thuyết trình hoặc đọc truyện', false]
      ],
      voice: [
        ['Tối ưu tham số SDP Opus 48kHz stereo lên đến 256 kbps cho âm game/phim', true],
        ['Tối ưu SDP Opus chống mất gói (useinbandfec=1) cho giọng nói 2 chiều', true],
        ['Tắt chế độ DTX (usedtx=0) chống cụt chữ đầu câu khi bắt đầu nói', true],
        ['Thẻ phát âm thanh <audio> chuyên biệt chống xung đột loa iOS Safari', true],
        ['Mở khóa loa đồng bộ ngay trong cú chạm Gọi/Nghe máy trên iPhone', true],
        ['Nút xanh khẩn cấp bật loa một chạm nếu trình duyệt chặn autoplay', true],
        ['Đo mức giọng đối phương bằng RTCPeerConnection.getStats() không chiếm luồng', true],
        ['Viền sáng xanh quanh khung camera khi đối phương đang nói (Speaking Ring)', true],
        ['Thanh VU đo mức tín hiệu micro trực tiếp ngay trên thanh điều khiển gọi', true],
        ['Bộ xử lý Mic DSP đầu vào: Chế độ Tự nhiên (Bypass gốc an toàn)', true],
        ['Preset Mic EQ Ấm áp Radio tăng dải trầm nhẹ dễ nghe ban đêm', true],
        ['Preset Mic EQ Trong trẻo Podcast làm nổi bật giọng nói rõ ràng', true],
        ['Preset Mic Lọc ù quạt & máy lạnh (High-pass Filter 100Hz)', true],
        ['Thanh tăng giảm khuếch đại Micro (Mic Boost 50% – 200%)', true],
        ['Bộ nén giới hạn (Limiter/Compressor) chống vỡ tiếng khi cười hoặc hét to', true],
        ['Relay giọng nói WSS cổng 443 dự phòng (ITU-T G.711 mu-law) cho 4G/CGNAT', true],
        ['Audio Ducking thông minh tự hạ tiếng phim xuống 35% khi người yêu nói', true],
        ['Khôi phục âm lượng phim mượt mà sau 650ms ngừng nói', true],
        ['Nút Bật / Nối lại tiếng cuộc gọi 1 chạm ngay khi đang đàm thoại', true],
        ['Tắt thu âm hệ thống nhanh mà vẫn giữ giọng nói gọi điện bình thường', true],
        ['Soundboard 8 hiệu ứng âm thanh tổng hợp Web Audio đồng bộ hai máy', true],
        ['Khử tiếng ồn gõ bàn phím cơ và click chuột trên micro PC', false],
        ['Cân bằng âm lượng Stereo trái/phải (Pan Control) cho âm thanh phim', false],
        ['Chế độ Âm thanh không gian nhẹ (Subtle Spatial) kiểu FaceTime', false],
        ['Tách riêng âm lượng hiệu ứng Soundboard với giọng nói', false],
        ['Hạ kênh âm thanh phim vòm 5.1/7.1 xuống stereo rõ lời thoại', false],
        ['Tự động tắt micro (Auto-Mute) khi không có tiếng trên 10 phút đêm khuya', false],
        ['Cảnh báo trực quan nếu micro đang tắt mà bạn vẫn đang nói (Muted Alert)', true],
        ['Chế độ thì thầm ban đêm (Night Whisper Boost) tăng nhẹ giọng nhỏ', false],
        ['Âm báo nhẹ nhàng khi đối phương vừa tắt hoặc mở mic', false],
        ['Kiểm tra độ trễ vòng lặp micro (Sidetone Test) trước khi gọi', false],
        ['Ghi nhớ thiết bị micro/loa ưu tiên theo từng loại tai nghe', false],
        ['Tự động chuyển sang loa trong khi áp điện thoại vào tai', false],
        ['Bộ lọc giảm tiếng rít gió (Wind Cut) khi gọi ngoài trời', false],
        ['Khử âm dội khi hai người ở chung phòng thử mic', false],
        ['Chế độ Push-to-Mute giữ phím tắt tiếng nhanh khi ho hoặc hắt hơi', false],
        ['Tinh chỉnh ngưỡng kích hoạt giọng nói (Voice Gate Sensitivity)', false],
        ['Hiệu ứng ấm áp cho nhạc nền Lo-Fi khi cả hai cùng ngủ', false],
        ['Cảnh báo nếu trình duyệt không thu được tiếng game khi chia sẻ màn', true],
        ['Tự động chọn lại micro khả dụng khi rút tai nghe đột ngột', false],
        ['Tắt tiếng hoàn toàn tab đang xem chỉ với 1 nút Mute tổng', false],
        ['Hồ sơ âm thanh riêng cho Phim hành động vs Phim tình cảm', false]
      ],
      net: [
        ['Hệ thống tín hiệu kép Dual-WSS MQTT dự phòng tự động qua cổng 443', true],
        ['Máy chủ tín hiệu dự phòng thứ 3 (test.mosquitto.org WSS)', true],
        ['Tự động chuyển broker trong 7 giây nếu máy chủ chính phản hồi chậm', true],
        ['Nút chuyển nhanh máy chủ tín hiệu thủ công trong cài đặt', true],
        ['Hiển thị trạng thái Retained Presence đồng nhất hai đầu ngay khi mở link', true],
        ['Heartbeat định kỳ mỗi 4 giây phát hiện chính xác trạng thái online', true],
        ['Tự đánh thức kết nối khi mở khóa màn hình iPhone (visibilitychange)', true],
        ['Tự động điều chỉnh bitrate thích ứng (ABR Auto-Pilot) khi mất gói/ping cao', true],
        ['Tự động hạ bitrate xuống 65% khi packet loss > 4% hoặc ping > 250ms', true],
        ['Tự động phục hồi bitrate về mức gốc sau 12 giây mạng ổn định', true],
        ['Chế độ Tiết kiệm 4G/5G (Data Saver: 720p · 30 FPS · 1.5 Mbps)', true],
        ['Biểu đồ Sparkline trực tiếp theo dõi Ping (ms) và Bitrate (Mbps)', true],
        ['Hiển thị tỷ lệ mất gói tin (Packet Loss %) theo thời gian thực', true],
        ['Phân loại đường truyền kết nối thực tế (LAN/host, STUN/srflx, TURN/relay)', true],
        ['Nút Kiểm tra đường truyền 1 chạm đo RTT MQTT và đánh giá chất lượng', true],
        ['Cấu hình máy chủ Custom TURN riêng tư (URL, User, Credential)', true],
        ['Đồng bộ tự động cấu hình Custom TURN từ PC Host sang máy người yêu', true],
        ['Hàng đợi ứng viên ICE (ICE Candidate Queue) tránh mất gói SDP sớm', true],
        ['Hỗ trợ iceCandidatePoolSize=4 rút ngắn thời gian bắt tay cuộc gọi', true],
        ['Tự động tái tạo kết nối luồng stream nếu ICE chuyển sang failed', true],
        ['Bắt buộc dùng chuẩn TLS 1.3 trên toàn bộ kênh báo hiệu MQTT WSS', true],
        ['Cơ chế phát hiện mất kết nối có độ trễ 16s tránh báo offline giả', true],
        ['Đồng bộ lại toàn bộ trạng thái stream ngay khi đối phương tải lại trang', true],
        ['Gửi lại lời mời gọi điện nếu đối phương vừa mở link lúc đang đổ chuông', true],
        ['Đo lường độ dao động gói tin (Jitter ms) để tinh chỉnh bộ đệm', false],
        ['Tự động ưu tiên IPv4/IPv6 ổn định nhất giữa hai nhà mạng VN', false],
        ['Đánh dấu QoS DSCP cho gói tin âm thanh tránh nghẽn do video nặng', false],
        ['Dự phòng bộ đệm chống giật thông minh (Adaptive Jitter Buffer)', false],
        ['Cảnh báo sớm khi chất lượng Wi-Fi trên điện thoại suy giảm', false],
        ['Hiển thị biểu tượng 3/4/5 vạch sóng chất lượng kết nối trực quan', false],
        ['Tự động chuyển sang 30 FPS trước khi giảm độ phân giải khi lag nhẹ', false],
        ['Tự động tạm ngưng camera phụ nếu băng thông ưu tiên cho game', false],
        ['Nén dữ liệu bản tin tín hiệu JSON nhỏ gọn tiết kiệm pin di động', false],
        ['Theo dõi tổng dung lượng data 4G đã tiêu thụ trong buổi xem', false],
        ['Kiểm tra xung đột tường lửa doanh nghiệp hoặc trường học', false],
        ['Chế độ reconnect theo chu kỳ backoff mượt mà tránh spam mạng', false],
        ['Tự động dọn dẹp kết nối RTC cũ (graceful close) khi đổi vai trò', true],
        ['Hỗ trợ chuyển đổi liền mạch giữa Wi-Fi và 5G không văng phòng', true],
        ['Cảnh báo khi có 2 tab cùng mở vai trò PC Host gây trùng lặp', false],
        ['Thống kê lịch sử Ping trung bình và tối đa sau mỗi buổi xem', false],
        ['Đồng bộ danh sách STUN đa khu vực (Google, Cloudflare, Twilio, Metered)', true],
        ['Chế độ siêu ổn định Ultra-Safe cho mạng ký túc xá / quán cà phê yếu', false]
      ],
      ux: [
        ['Giao diện tối OLED chuyên biệt bảo vệ mắt khi xem phim ban đêm', true],
        ['4 chủ đề màu phòng đôi: Hồng Đôi Ta, Đêm Điện Ảnh, Tím Lo-Fi, Rừng Xanh', true],
        ['Đồng bộ tức thì chủ đề màu tùy chọn từ Host hoặc đổi riêng từng máy', true],
        ['Cơ chế Live Auto-Update không gián đoạn khi đang gọi hoặc đang stream', true],
        ['Thanh thông báo bản cập nhật mới ở cạnh dưới cho phép bấm cập nhật sau', true],
        ['Tự động lưu toàn bộ tùy chỉnh giao diện & cài đặt vào bộ nhớ máy', true],
        ['Bảng hướng dẫn phím tắt nhanh trực quan ngay trong giao diện PC', true],
        ['Phím tắt B bật/tắt làm mờ nhanh màn hình stream (Boss Key)', true],
        ['Phím tắt M bật/tắt nhanh Micro mọi lúc khi không gõ phím chat', true],
        ['Phím tắt F vào/thoát chế độ rạp chiếu toàn màn hình', true],
        ['Phím tắt L bật/tắt đèn rạp chiếu phim (Ambient Dimmer)', true],
        ['Phím tắt H gửi hiệu ứng thả tim & chạm nhẹ (Nudge) nhanh', true],
        ['Phím Space giữ để nói (Push-to-Talk) tiện lợi khi chơi game ồn', true],
        ['Tự động ẩn thanh công cụ không cần thiết khi ở vai trò người xem', true],
        ['Gợi ý thao tác bằng tiếng Việt tự nhiên, không thuật ngữ khó hiểu', true],
        ['Thông báo toast rõ ràng phân loại màu Thành công / Cảnh báo / Thông tin', true],
        ['Nút cuộn mượt và phân trang nhẹ 60 mục/trang trong kho 600 tính năng', true],
        ['Bộ lọc nhanh 12 nhóm và lọc trạng thái hoạt động ngay trong Tab 4', true],
        ['Hiệu ứng chuyển cảnh nút bấm phản hồi xúc giác (micro-interactions)', true],
        ['Hỗ trợ chuẩn prefers-reduced-motion giảm hoạt ảnh khi người dùng cần', true],
        ['Tối ưu kích thước vùng chạm ngón tay lớn dễ bấm trên màn hình điện thoại', true],
        ['Bố cục đáp ứng mượt từ màn hình nhỏ iPhone đến màn cong 34 inch', true],
        ['Kéo đổi góc khung camera PiP linh hoạt 3 vị trí tránh che phụ đề', true],
        ['Chế độ rạp chiếu ẩn thanh điều khiển sau 3 giây không di chuột', false],
        ['Kéo thả tự do khung camera PiP đến bất kỳ vị trí nào trên màn hình', true],
        ['Phóng to riêng khung camera người yêu khi chỉ muốn gọi video tâm sự', true],
        ['Đổi kích thước khung camera PiP Nhỏ / Vừa / Lớn theo ý thích', true],
        ['Cỡ chữ chat tùy chỉnh Nhỏ / Vừa / Lớn cho mắt cận khi nằm xem', false],
        ['Hỗ trợ cuộn kéo kéo xem lại tin nhắn chat cũ mà không tự nhảy xuống cuối', false],
        ['Chế độ xem nhanh bảng thiết lập Audio ngay trên màn hình chính', true],
        ['Lưu vị trí tab đang mở để tiện thao tác khi kiểm tra nhiều mục', false],
        ['Giao diện tối giản kiểu Zen Mode chỉ còn màn hình phim và hai khuôn mặt', true],
        ['Chỉ báo pin và trạng thái giữ sáng màn hình gọn góc trên iPhone', false],
        ['Chạm đúp (Double-Tap) vào màn hình stream để bật/tắt toàn màn hình', true],
        ['Chạm đúp thả tim ngay tại vị trí vừa bấm trên video như Instagram', false],
        ['Hoàn tác nhanh khi lỡ tay xóa một bộ phim khỏi Watchlist', false],
        ['Tự động chọn văn bản liên kết khi bấm vào ô sao chép 2 link', false],
        ['Biểu tượng trạng thái màu rõ ràng ngay cả với người mắt nhạy sáng', true],
        ['Cài đặt đặt lại mặc định (Reset Settings) chỉ với 1 xác nhận', true],
        ['Hỗ trợ hiển thị tiếng Việt có dấu sắc nét với font Plus Jakarta Sans', true],
        ['Không quảng cáo, không popup rác, hoàn toàn sạch cho hai người', true],
        ['Tải trang cực nhanh nhờ tách module pro-suite.js độc lập', true]
      ],
      couple_pro: [
        ['Trỏ Laser neon & vẽ tay chỉ điểm trực tiếp lên màn hình game/phim', true],
        ['Đồng bộ nét vẽ Laser chính xác theo tọa độ chuẩn hóa giữa hai màn hình', true],
        ['Nét vẽ Laser tự động mờ dần sau 2 giây không làm rối tầm nhìn', true],
        ['Bình luận bay ngang kiểu Danmaku vui nhộn (có nút bật/tắt riêng)', true],
        ['Bình chọn nhanh 2 người (Mini Poll) quyết định tối nay xem phim gì', true],
        ['Đồng bộ lựa chọn và kết quả phiếu bầu trực tiếp theo thời gian thực', true],
        ['Đồng hồ đếm ngày yêu nhau lưu ngày kỷ niệm đồng bộ hai máy', true],
        ['Nhật ký tự động ghi lại các buổi xem phim và thời lượng gọi chung', true],
        ['Nút gửi Chạm nhẹ / Nhớ em (Nudge) kèm hiệu ứng tim nổ và rung nhẹ', true],
        ['Hàng 6 biểu cảm bay nổi tức thì (Tim, Cười, Ngạc nhiên, Cháy, 🥺, Bỏng ngô)', true],
        ['Soundboard Vỗ tay, Cười haha, Kịch tính, Hôn gió phát cùng lúc hai máy', true],
        ['Hiệu ứng Ting ting, Nhịp tim, Giật mình, Chiến thắng đồng bộ hai đầu', true],
        ['Tin nhắn trả lời nhanh ngay trên màn hình cuộc gọi đến kiểu iPhone', true],
        ['Đồng bộ danh sách phim & game muốn xem chung (Watchlist) 2 chiều', true],
        ['Đánh dấu hoàn thành phim đã cày chung gạch ngang đẹp mắt', true],
        ['Gợi ý lời chúc ngủ ngon ấm áp khi hẹn giờ ngủ kết thúc buổi xem', true],
        ['Ghi chú chung nhanh cho hai đứa (ví dụ: link quán ăn, lịch hẹn cuối tuần)', false],
        ['Nút chúc mừng kỷ niệm tháng/năm với hiệu ứng pháo hoa toàn màn hình', false],
        ['Bảng tâm trạng hôm nay (Mood Status: Vui, Nhớ anh, Mệt, Đói bụng)', false],
        ['Mini-game Cờ Caro (Tic-Tac-Toe) chơi trực tiếp trong lúc chờ tải game', false],
        ['Mini-game Oẳn Tù Tì quyết định ai chọn phim tối nay', false],
        ['Mini-game Bầu chọn câu hỏi tâm sự ban đêm (Deep Talk Cards)', false],
        ['Nút Đếm ngược 3-2-1 đồng bộ để cùng bấm Play trên ứng dụng khác', false],
        ['Đánh dấu ảnh chụp màn hình vào Album kỷ niệm nội bộ trình duyệt', false],
        ['Gửi tin nhắn thoại ngắn (Voice Note) khi một người đang bận không nghe máy', false],
        ['Tạo thiệp hẹn xem phim tối thứ 7 gửi ngay qua Zalo/Messenger', false],
        ['Đếm tổng số bộ phim hai người đã xem cùng nhau trên ứng dụng', false],
        ['Hiệu ứng mưa tim lãng mạn khi cả hai cùng bấm nút thả tim liên tục', false],
        ['Hộp câu hỏi bất ngờ mỗi tối giúp trò chuyện không bao giờ cạn ý', false],
        ['Bảng đếm thời gian call kỷ lục dài nhất của hai đứa', false],
        ['Tùy chỉnh tên hiển thị thân mật của Anh và Em thay cho nhãn mặc định', false],
        ['Hiển thị lời nhắn trạng thái nhỏ dưới tên đối phương (VD: Đang pha trà)', false],
        ['Tự động đổi hình nền màn chờ theo buổi (Sáng / Chiều / Đêm khuya)', false],
        ['Nút Vỗ vai gọi nhẹ nếu đối phương đang tắt mic quên bật lại', false],
        ['Hiệu ứng pháo giấy chúc mừng khi chiến thắng ván game đang stream', false],
        ['Nhật ký cảm xúc ngắn sau mỗi bộ phim cùng xem xong', false],
        ['Danh sách món ăn vặt yêu thích khi cày phim đêm khuya', false],
        ['Bật/tắt hiệu ứng rung phản hồi cho các nút tương tác trên điện thoại', false],
        ['Hiệu ứng mưa sao băng nhẹ trên màn hình chờ lúc rảnh rỗi', false],
        ['Chế độ Chúc ngủ ngon tắt dần âm thanh và màn hình trong 30 giây', false],
        ['Huy hiệu cặp đôi dễ thương hiển thị số lần chạm nhẹ trong ngày', false],
        ['Lịch hẹn xem phim tiếp theo hiển thị đếm ngược trên màn chờ', false]
      ],
      obs_pro: [
        ['Chuyển cảnh mượt kiểu OBS (Scene Switcher) 4 chế độ không ngắt stream', true],
        ['Cảnh Đang phát chính trả về màn hình game/phim tức thì 1 chạm', true],
        ['Cảnh Nghỉ giải lao 5 phút đồng bộ lớp phủ sang máy người yêu', true],
        ['Cảnh Đang vào game tạo không khí chờ đợi chuyên nghiệp', true],
        ['Cảnh Chờ anh xíu nha với tông màu ấm áp riêng cho đôi lứa', true],
        ['Ghi hình cục bộ (Local Recording WebM) kèm âm thanh trực tiếp từ PC', true],
        ['Tự động tải file video kỷ niệm .webm về máy ngay khi dừng ghi hình', true],
        ['Phát file phim cục bộ từ PC (Local Cinema Player) không cần upload', true],
        ['Thanh Play / Pause / Tua đồng bộ khi phát file phim cục bộ cho người yêu', true],
        ['Đổi nguồn màn hình / cửa sổ nóng (Hot-swap) không rớt cuộc gọi', true],
        ['Loại trừ tab trình duyệt điều khiển khỏi hộp chọn màn hình (selfBrowserSurface)', true],
        ['Cài đặt bitrate & profile mã hóa trực tiếp kiểu OBS Output Settings', true],
        ['Đo thông số encoder thực tế qua WebRTC getStats() trực tiếp', true],
        ['Tùy chọn hiển thị/ẩn thanh thông số kỹ thuật trên góc màn hình', false],
        ['Cắt nhanh khoảnh khắc 30 giây gần nhất (Instant Replay Buffer)', false],
        ['Tự động chèn khung bo góc (Rounded Frame) đẹp cho webcam PiP', false],
        ['Chèn đồng hồ thời gian thực nhỏ gọn góc màn hình cho host kiểm soát', false],
        ['Tự động đổi cảnh sang "Nghỉ giải lao" khi chuyển sang tab khác quá 2 phút', false],
        ['Bảng nút tắt điều khiển nhanh kiểu Stream Deck ngay trên điện thoại', false],
        ['Tạo lớp chữ chạy thông báo (Ticker Banner) tự nhập ngay trên stream', false],
        ['Hỗ trợ chèn logo watermark riêng của phòng đôi khi ghi hình', false],
        ['Kiểm soát nguồn âm thanh game và mic độc lập như OBS Audio Mixer', true],
        ['Chế độ Studio Mode xem trước cảnh mới trước khi chuyển thật lên live', false],
        ['Lưu ảnh chụp màn hình vào Clipboard để dán nhanh vào Zalo/Messenger', false],
        ['Tự động đặt tên file ghi hình theo ngày giờ chuẩn ISO dễ quản lý', true],
        ['Hỗ trợ chọn định dạng ghi hình VP9 / VP8 / H.264 tùy trình duyệt', false],
        ['Ghi lại riêng âm thanh cuộc trò chuyện thành file audio kỷ niệm', false],
        ['Cảnh báo khi dung lượng ổ cứng hoặc bộ nhớ RAM trình duyệt tăng cao', false],
        ['Tự động ngắt ghi hình an toàn khi người dùng bấm Dừng Stream', true],
        ['Phím tắt chuyển cảnh nhanh Alt+1, Alt+2, Alt+3, Alt+4 cho PC', true],
        ['Hiển thị đồng hồ đếm thời gian đang phát LIVE (Uptime Counter)', false],
        ['Khung viền neon mảnh báo hiệu trạng thái đang phát sóng thực tế', true],
        ['Tùy chỉnh độ mờ lớp phủ Scene Switcher theo sở thích', false],
        ['Chế độ tạm dừng gửi hình ảnh (Freeze Frame) khi cần chỉnh cài đặt PC', false],
        ['Tự động cân bằng tỷ lệ khi chia sẻ cửa sổ game không phải 16:9', false],
        ['Tích hợp kéo thả file phim trực tiếp vào khung rạp chiếu phim', true],
        ['Hỗ trợ danh sách phát nhiều tập phim liên tiếp từ ổ cứng PC', false],
        ['Hiển thị tên file phim đang chiếu rõ ràng trên thanh giám sát nguồn', true],
        ['Khóa nút Dừng Stream cần xác nhận tránh lỡ tay tắt giữa trận game', false],
        ['Hỗ trợ đọc phụ đề rời (.srt / .vtt) chồng lên phim cục bộ', false],
        ['Chỉnh kích thước và màu chữ phụ đề rời khi xem phim đêm', false],
        ['Nhớ vị trí phút đang xem dở của file phim cục bộ trên trình duyệt', false]
      ],
      ios_pro: [
        ['Chuẩn Web App Manifest standalone loại bỏ thanh địa chỉ Safari', true],
        ['Thẻ video và audio gắn playsinline tránh iOS tự bung toàn màn hình', true],
        ['Tôn trọng vùng an toàn Dynamic Island và tai thỏ (safe-area-inset)', true],
        ['Chặn gọi navigator.vibrate khi chưa có thao tác chạm tránh lỗi console', true],
        ['Bộ icon Apple Touch Icon sắc nét trên Màn hình chính iPhone', true],
        ['Giữ màn hình không tự khóa (Screen Wake Lock API) suốt buổi xem', true],
        ['Tự động kết nối lại tín hiệu MQTT ngay khi mở lại app từ nền iOS', true],
        ['Xử lý quy tắc autoplay WebKit với nút bật tiếng lớn rõ 1 chạm', true],
        ['Hỗ trợ chụm 2 ngón tay Zoom khung stream mượt trên màn cảm ứng iOS', true],
        ['Ngăn cuộn giật đàn hồi (overscroll-behavior) khi vẽ trỏ Laser trên iPhone', false],
        ['Tự động hạ tần suất cập nhật biểu đồ khi chuyển sang tab nền tiết kiệm pin', true],
        ['Chế độ Tiết kiệm 4G giảm bitrate và kích thước render cho máy pin yếu', true],
        ['Cảnh báo thân thiện khi mở link trong Zalo/Messenger thay vì Safari gốc', false],
        ['Tối ưu cỡ chữ >= 14.5px tránh Safari iOS tự phóng to khi bấm ô chat', true],
        ['Tương thích mượt cả chế độ xoay dọc nằm xem lẫn xoay ngang rạp chiếu', true],
        ['Tách riêng thẻ <audio> giúp iPhone vẫn nghe giọng ổn khi khóa màn ngắn', true],
        ['Tương thích âm lượng phần cứng nút cạnh bên iPhone đồng bộ mượt', true],
        ['Không sử dụng Web Audio createMediaStreamSource lên luồng thoại nhận', true],
        ['Tự động đóng bàn phím ảo sau khi gửi tin nhắn chat nhanh trên iOS', false],
        ['Giữ tỷ lệ khung hình chuẩn khi bật Split View / Slide Over trên iPad', false],
        ['Hỗ trợ thanh thông báo Live Activity trạng thái kết nối phòng (giới hạn PWA)', false],
        ['Nút thêm nhanh ra Màn hình chính nổi bật cho người dùng lần đầu', false],
        ['Giảm độ bóng mờ backdrop-blur nặng khi phát video 60 FPS tránh nóng máy', false],
        ['Hỗ trợ điều khiển âm lượng ngay trên màn hình khóa qua Media Session API', false],
        ['Tối ưu bộ nhớ giải mã video tránh Safari tự tải lại tab khi xem dài', false],
        ['Gửi thông báo cuộc gọi cục bộ khi đã cấp quyền Notification trên iOS 16.4+', true],
        ['Hỗ trợ rung phản hồi xúc giác nhẹ sau khi người dùng chạm màn hình', true],
        ['Tự động khôi phục luồng video khi người dùng quay lại từ Control Center', false],
        ['Chống tắt màn hình bằng video fallback nếu Wake Lock tạm không khả dụng', false],
        ['Bố cục nút bấm đáy màn hình tránh chạm nhầm thanh Home Indicator', true],
        ['Tương thích mượt với tai nghe AirPods Pro / AirPods Max qua Bluetooth', true],
        ['Giữ nguyên tỷ lệ camera trước iPhone không bị bẹt hoặc méo mặt', true],
        ['Chuyển đổi nhanh Camera trước / sau trên iPhone ngay trong cuộc gọi', true],
        ['Tối ưu header gọn gàng trên màn hình iPhone SE và iPhone Mini', true],
        ['Chế độ Dark Mode tuyệt đối giúp tiết kiệm pin màn hình OLED iPhone', true],
        ['Hỗ trợ cử chỉ vuốt cạnh để đóng bảng điều khiển phụ trên di động', false],
        ['Tự động ẩn thanh cập nhật nếu đang trong cuộc gọi hoặc đang xem phim', true],
        ['Hỗ trợ lưu tạm cài đặt trên localStorage bền vững trên Safari PWA', true],
        ['Giảm tiêu thụ băng thông TLS nhờ tái sử dụng phiên WebSocket liên tục', true],
        ['Kiểm tra an toàn phiên bản Service Worker không cache cứng HTML cũ', true],
        ['Tối ưu nạp script bên ngoài song song không chặn hiển thị giao diện', true],
        ['Hỗ trợ mượt iOS 16, iOS 17, iOS 18 và Safari trên Mac', true]
      ],
      sec_pro: [
        ['Mã hóa đầu cuối mặc định WebRTC (DTLS-SRTP) cho toàn bộ hình và tiếng', true],
        ['Kênh báo hiệu hoàn toàn qua WSS mã hóa TLS cổng 443', true],
        ['Không ghi âm hay lưu trữ bất kỳ video cuộc gọi nào trên máy chủ', true],
        ['Mã phòng bí mật riêng tư phân tách luồng tín hiệu theo từng cặp đôi', true],
        ['Khóa phòng bằng mã PIN 4 số tùy chọn bảo vệ phòng riêng tư', true],
        ['Đồng bộ trạng thái khóa PIN từ PC Host sang màn hình khóa Viewer', true],
        ['Phím tắt Boss Key (B) làm mờ tức thì màn hình cả hai đầu', true],
        ['Hiển thị chấm xanh/đỏ trực quan báo hiệu micro và camera đang hoạt động', true],
        ['Không nhúng mã theo dõi quảng cáo hay analytics của bên thứ ba', true],
        ['Xác thực quyền vai trò Host / Viewer chống xung đột tin nhắn cùng phía', true],
        ['Tự động làm sạch dữ liệu tin nhắn bằng textContent chống mã độc XSS', true],
        ['Chặn tự động đường dẫn tệp script và duyệt thư mục trên server cục bộ', true],
        ['Tùy chọn Xóa sạch lịch sử chat tức thì (Ephemeral Clear Chat)', true],
        ['Xác nhận trước khi đổi mã phòng tránh mất liên lạc ngoài ý muốn', false],
        ['Nút Đuổi thiết bị lạ (Kick Extra Viewer) nếu phát hiện truy cập thứ 3', false],
        ['Tự động khóa quyền vẽ Laser của người xem khi chủ phòng đang thi đấu', false],
        ['Chế độ Ẩn tên phòng trên giao diện khi quay màn hình hoặc chụp ảnh', false],
        ['Chống lặp lệnh tín hiệu giả mạo thông qua clientId duy nhất từng phiên', true],
        ['Tự động xóa dữ liệu Retained Presence khi đóng tab (MQTT LWT)', true],
        ['Nút Xóa toàn bộ dữ liệu cục bộ (Wipe Local Storage) 1 chạm', false],
        ['Cảnh báo khi người dùng chia sẻ nhầm toàn màn hình có cửa sổ cá nhân', true],
        ['Chặn chia sẻ mật khẩu hoặc thông tin TURN trong URL chia sẻ công khai', true],
        ['Tùy chọn ẩn nội dung tin nhắn trên thông báo đẩy màn hình khóa', false],
        ['Bảo vệ giới hạn tốc độ tin nhắn chống spam nút emoji hoặc nudge', false],
        ['Hiển thị thông tin xác nhận mã hóa E2EE ngay trên thanh thông số', false],
        ['Tự động ngắt phiên sau 4 giờ không có bất kỳ tương tác nào', false],
        ['Kiểm tra tính hợp lệ URL trước khi phát nhạc từ đường dẫn bên ngoài', true],
        ['Hạn chế chia sẻ dữ liệu vị trí địa lý IP với trình duyệt bên ngoài', false],
        ['Chỉ sử dụng các máy chủ STUN/WSS uy tín có chứng chỉ SSL hợp lệ', true],
        ['Hỗ trợ nhập TURN riêng tư cá nhân không lưu trên server công cộng', true],
        ['Ẩn nội dung phòng chờ cho đến khi nhập đúng PIN 4 số', true],
        ['Chế độ Khách xem tạm (View-Only) khóa gửi mic và chat khi cần', false],
        ['Ghi chú minh bạch các quyền trình duyệt Micro / Camera đang dùng', true],
        ['Bảo toàn cấu trúc phòng cố định không để lộ ID thiết bị gốc', true],
        ['Tự động dừng stream khi thoát khỏi trình duyệt hoặc tắt màn hình host', false],
        ['Tùy chọn tắt lưu lịch sử các buổi xem chung nếu muốn riêng tư tối đa', false],
        ['Chặn tự động phát file video độc hại bằng kiểm tra MIME type cơ bản', true],
        ['Không tự động tải về bất kỳ tệp nào nếu người dùng chưa bấm nút', true],
        ['Bảo vệ bộ nhớ đệm khỏi lưu lại ảnh chụp kỷ niệm cũ', false],
        ['Phát hiện và cảnh báo trình duyệt quá cũ không hỗ trợ mã hóa mới', false],
        ['Tách biệt hoàn toàn phiên thử nghiệm khỏi phòng DUO-2909 chính', true],
        ['Kiểm soát minh bạch mã nguồn mở tĩnh ngay trên GitHub của chính bạn', true]
      ],
      watch_pro: [
        ['Tab Nhạc chung tích hợp 4 giai điệu tổng hợp chill phát đồng bộ hai máy', true],
        ['Hỗ trợ dán link nhạc MP3/Audio bất kỳ phát đồng bộ cả hai đầu', true],
        ['Chỉnh âm lượng nhạc nền chung riêng biệt với tiếng phim và giọng nói', true],
        ['Tự động đồng bộ trạng thái Phát / Tạm dừng nhạc cho người vào phòng sau', true],
        ['Đồng bộ nhạc chuông cuộc gọi từ kho 5 giai điệu tích hợp sẵn', true],
        ['Hỗ trợ tải file nhạc chuông riêng (MP3, WAV, M4A) từ máy cá nhân', true],
        ['Phát phim cục bộ từ PC kèm thanh điều khiển Play / Pause / Tua', true],
        ['Tự động đồng bộ danh sách phim & game xem chung (Watchlist)', true],
        ['Thêm / xóa / đánh dấu đã xem phim đồng bộ trực tiếp không cần reload', true],
        ['Tắt đèn rạp chiếu (Ambient Dimmer) đồng bộ không gian xem phim', true],
        ['Hẹn giờ ngủ tự ngắt cả stream, nhạc chung và cuộc gọi đồng bộ', true],
        ['Chế độ Rạp chiếu toàn màn hình hỗ trợ cả PC màn cong lẫn iPhone', true],
        ['Bộ sưu tập nhạc mưa rơi / tiếng lửa trại thư giãn để ngủ chung', false],
        ['Trình tạo danh sách nhạc nền (Playlist Queue) tự chuyển bài tiếp theo', false],
        ['Chế độ lặp lại 1 bài hoặc lặp toàn bộ danh sách nhạc chung', false],
        ['Hiển thị sóng nhạc (Audio Visualizer) nhẹ nhàng theo nhịp nhạc nền', false],
        ['Tự động hạ âm lượng nhạc chung khi cuộc gọi video đang kết nối', false],
        ['Đánh dấu mốc thời gian hay (Bookmarks) cho từng bộ phim đã xem', false],
        ['Gợi ý ngẫu nhiên 1 bộ phim trong Watchlist chưa xem khi cả hai phân vân', false],
        ['Phân loại Watchlist theo thẻ: Phim lẻ, Phim bộ, Anime, Game Co-op', false],
        ['Tự động sắp xếp các phim chưa xem lên đầu danh sách', false],
        ['Gắn biểu tượng sao ưu tiên cho bộ phim muốn xem cuối tuần này', false],
        ['Hiển thị thanh tiến trình % số phim đã cày chung trong Watchlist', false],
        ['Đồng bộ âm lượng loa nghe phim mượt mà không bị giật cục', true],
        ['Hỗ trợ phát lại nhanh từ đầu đối với file phim cục bộ', true],
        ['Tua nhanh / lùi 10 giây dễ dàng khi xem phim cục bộ từ PC', true],
        ['Phát đồng bộ tiếng chúc ngủ ngon nhẹ nhàng khi bật hẹn giờ ngủ', false],
        ['Lưu tạm thể loại nhạc ưa thích cho các buổi học/làm việc chung', false],
        ['Hiển thị lời nhắc uống nước hoặc nghỉ mắt mỗi 60 phút cày phim', false],
        ['Tích hợp danh sách podcast thư giãn từ đường dẫn RSS/MP3 cá nhân', false],
        ['Tự động chuyển sang chế độ phim (1080p30) khi mở Local Cinema Player', true],
        ['Tự động nhớ bài nhạc chung gần nhất đã nghe của hai bạn', false],
        ['Bộ cân bằng âm thanh EQ riêng cho trình phát nhạc nền (Bass Boost)', false],
        ['Nút chuyển nhanh bài kế tiếp trong danh sách nhạc tích hợp', false],
        ['Chế độ nền yên tĩnh (White / Brown Noise) giúp dễ ngủ hơn', false],
        ['Hẹn giờ dừng riêng cho nhạc nền mà không ngắt cuộc gọi thoại', false],
        ['Thả nốt nhạc hoặc tim bay theo bài hát đang phát chung', false],
        ['Ghi chú lý do chọn phim ngay dưới từng mục trong Watchlist', false],
        ['Nút chia sẻ nhanh tên phim đang xem lên khung chat chỉ 1 chạm', false],
        ['Phát âm báo nhẹ khi đến mốc hẹn giờ ngủ còn 5 phút cuối', false],
        ['Đồng bộ giao diện rạp chiếu ấm áp khi cả hai đang bật nhạc đêm khuya', false],
        ['Xuất danh sách phim đã cày chung thành file văn bản lưu kỷ niệm', false]
      ],
      auto_pro: [
        ['Tự động phát hiện tỷ lệ màn hình dọc và bật chế độ Control Deck', true],
        ['Tự động kết nối lại luồng stream ngay khi người yêu mở lại Link 2', true],
        ['Tự động đẩy cài đặt chất lượng & Watchlist cho Viewer mới vào phòng', true],
        ['Tự động đẩy trạng thái nhạc chung hiện tại cho Viewer mới vào phòng', true],
        ['Tự động hạ sang gọi thoại nếu PC không gắn webcam hoặc bị chặn cam', true],
        ['Tự động hạ bitrate mượt mà khi ABR phát hiện mạng kém ổn định', true],
        ['Tự động chuyển sang Relay giọng nói WSS nếu 4G chặn P2P sau 5.5s', true],
        ['Tự động chuyển đổi sang máy chủ MQTT dự phòng khi mất kết nối', true],
        ['Tự động đồng bộ phiên bản mới (Live Auto-Update) qua version.json', true],
        ['Tự động hoãn tải lại trang nếu đang stream hoặc đang gọi điện', true],
        ['Tự động giữ nguyên toàn bộ tùy chọn người dùng sau khi cập nhật', true],
        ['Tự động cập nhật thông số độ phân giải & FPS ngay khi đổi cửa sổ game', true],
        ['Tự động tắt tiếng bản xem trước phía Host chống dội tiếng vang (Echo)', true],
        ['Tự động bật thanh kiểm tra Mic và đường tiếng ngay khi nhấc máy', true],
        ['Tự động dọn dẹp luồng camera/mic và bộ đếm khi kết thúc cuộc gọi', true],
        ['Tự động phát hiện và cảnh báo nếu lỡ chọn chia sẻ nhầm màn hình dọc', true],
        ['Tự động khôi phục âm thanh phim sau khi người nói ngừng trò chuyện', true],
        ['Tự động xuất bản thay đổi lên GitHub Pages chỉ bằng 1 script duy nhất', true],
        ['Tự động bỏ qua file không đổi khi xuất bản để tăng tốc deploy', true],
        ['Tự động ghim khung xem trước lên đầu khi cuộn trang trên màn dọc', true],
        ['Tự động đề xuất chế độ 1440p/4K khi phát hiện màn hình cong rộng', false],
        ['Tự động thông báo khi cuộc gọi nhỡ xảy ra lúc người kia rời màn hình', false],
        ['Tự động trả lời bận sau 45 giây đổ chuông nếu không có người nghe', false],
        ['Tự động chuyển chế độ Motion/Detail theo tên cửa sổ (Game vs Chrome)', false],
        ['Tự động lưu nháp tin nhắn đang gõ nếu lỡ chuyển tab kiểm tra cài đặt', false],
        ['Tự động tắt chế độ Laser sau 60 giây không di chuột tránh bấm nhầm', false],
        ['Tự động đồng bộ chủ đề màu theo khung giờ sáng/tối trong ngày', false],
        ['Tự động kiểm tra tình trạng mạng ngầm trước mỗi buổi chiếu phim', false],
        ['Tự động nén ảnh chụp màn hình quá nặng để lưu nhanh trên iPhone', false],
        ['Tự động hiển thị thông báo khi đối phương vừa nâng cấp phiên bản app', false],
        ['Tự động tạo mã phòng ngẫu nhiên mới nếu muốn tạo buổi chiếu riêng lẻ', false],
        ['Tự động kiểm tra quyền thông báo mỗi khi mở PWA ngoài Home Screen', true],
        ['Tự động cập nhật thời lượng cuộc gọi vào Nhật ký khi gác máy', true],
        ['Tự động hiển thị lời chào cá nhân hóa theo buổi trong ngày', false],
        ['Tự động thu nhỏ khung chat phụ khi màn hình xoay ngang xem phim', false],
        ['Tự động cân bằng số lần xuất bản trên GitHub tránh lỗi ghi đè SHA', true],
        ['Tự động dọn dẹp bộ nhớ blob URL khi đổi file phim hoặc nhạc chuông', true],
        ['Tự động dừng nhạc thử ngay khi có cuộc gọi đến thật', true],
        ['Tự động cập nhật trạng thái nút Đang phát / Chọn lại nguồn trực quan', true],
        ['Tự động bỏ qua lỗi nhỏ khi thiết bị không hỗ trợ API thử nghiệm', true],
        ['Tự động điều chỉnh chất lượng demo canvas khớp với tỷ lệ khung hình', true],
        ['Tự động bảo toàn vị trí cuộn của khung điều khiển màn hình dọc', false]
      ],
      dual_pro: [
        ['Chế độ Control Deck 1 cột rộng tối ưu riêng cho màn hình dọc PC', true],
        ['Nút chuyển đổi thủ công giữa Tự động / Màn dọc / Màn ngang', true],
        ['Ghim khung xem trước (Sticky Preview) luôn thấy hình khi cuộn cài đặt', true],
        ['Thanh giám sát nguồn đang phát (Active Source Monitor) hiển thị rõ loại màn', true],
        ['Cảnh báo thông minh nếu chia sẻ nhầm màn hình dọc thay vì màn hình cong', true],
        ['Nút Đổi ngay chuyển thẳng từ màn dọc sang màn cong không mất kết nối', true],
        ['Hỗ trợ preset riêng cho màn hình cong 2K Ultrawide (1440p60 / 1440p30)', true],
        ['Hỗ trợ preset riêng cho màn hình 4K Ultrawide (2160p60 / 2160p30)', true],
        ['Chiều cao khung chat mở rộng tối ưu khi dùng trên màn hình dọc', true],
        ['Nút truy cập nhanh Mic / Loa / Chuông ngay trên màn hình điều khiển chính', true],
        ['Quét liệt kê toàn bộ Micro, Webcam và Loa thật gắn trên máy tính', true],
        ['Chuyển thiết bị đầu ra loa / tai nghe nóng trên Chrome/Edge qua setSinkId', true],
        ['Hỗ trợ chọn Webcam rời, Camera laptop hoặc OBS Virtual Camera', true],
        ['Tự động phát hiện khi cả hai dùng màn hình khác tỷ lệ (21:9 vs 19.5:9)', true],
        ['Chuyển tiếp tay cầm game từ xa (Co-op Gamepad API) dạng tương lai', false],
        ['Hỗ trợ mở cửa sổ Chat nổi (Pop-out Window) sang góc màn hình dọc', false],
        ['Gợi ý đặt trình duyệt Edge bên màn dọc, game toàn màn hình bên màn cong', false],
        ['Tích hợp phím tắt toàn cục chuyển đổi nhanh màn hình đang phát', false],
        ['Hỗ trợ chia sẻ từng cửa sổ ứng dụng (Window Capture) tránh lộ thông báo PC', true],
        ['Hỗ trợ chia sẻ riêng tab trình duyệt phim (Tab Audio) tiếng sạch tuyệt đối', true],
        ['Tự động ẩn khung thông số phụ trên màn dọc khi cần gọn gàng hơn', false],
        ['Bảng điều khiển nhanh âm lượng kép (Phim/Game & Giọng nói) cỡ lớn dễ kéo', true],
        ['Hỗ trợ hiển thị biểu đồ mạng sparkline ngay bên dưới trên màn dọc', true],
        ['Đo chính xác độ phân giải pixel thực của màn hình cong đang bắt hình', true],
        ['Cập nhật tức thì khi kéo thay đổi kích thước cửa sổ giữa hai màn hình', true],
        ['Lưu riêng tùy chọn bố cục Màn dọc/Màn ngang trên từng máy tính', true],
        ['Nút làm mờ khẩn cấp ngay cạnh nút đổi màn hình trên Control Deck', true],
        ['Hỗ trợ nhiều màn hình phụ (Màn 2 / Màn 3) qua hộp thoại gốc trình duyệt', true],
        ['Chế độ tương thích GPU rời NVIDIA / AMD / Intel Arc khi chơi game nặng', false],
        ['Hỗ trợ bộ chuyển đổi Capture Card HDMI khi stream máy chơi game Console', false],
        ['Chế độ độ trễ siêu thấp cho Stream Nintendo Switch / PS5 qua Capture Card', false],
        ['Hỗ trợ tai nghe không dây gaming 2.4GHz lẫn mic USB phòng thu', true],
        ['Điều khiển góc nhìn màn hình dọc nhanh bằng cuộn chuột mượt mà', true],
        ['Kiểm tra âm lượng loa nhanh bằng nút Phát âm thử loa riêng biệt', true],
        ['Hiển thị nhãn loại nguồn: Toàn màn hình / Cửa sổ Game / Tab phim', true],
        ['Tự động co giãn thanh công cụ điều khiển tránh tràn lề ở màn dọc hẹp', true],
        ['Tách riêng vai trò PC Host và iPhone Viewer qua tham số URL rõ ràng', true],
        ['Cung cấp liên kết trực tiếp sẵn sàng dán lên thanh dấu trang trình duyệt', true],
        ['Tự động phát hiện loại thiết bị đối phương (PC Windows / iPhone Safari)', true],
        ['Bố cục thẻ gọn gàng theo nhóm chức năng dễ quét mắt khi đang chơi game', true],
        ['Tối ưu tương phản cao để nhìn rõ từ khóe mắt trên màn dọc khi combat', true]
      ],
      pers_pro: [
        ['4 bộ giao diện màu sắc tùy chọn (Hồng Đôi Ta, Xanh Rạp Chiếu, Tím Lo-Fi, Lục)', true],
        ['Bộ đếm ngày yêu nhau hiển thị số ngày gắn bó ngay trong tab Tiện ích', true],
        ['Đồng bộ ngày kỷ niệm yêu nhau giữa cả hai máy qua MQTT', true],
        ['Nhật ký lịch sử các buổi gọi và thời lượng trò chuyện tự động lưu lại', true],
        ['Tùy chọn xóa nhanh lịch sử nhật ký buổi xem bất cứ lúc nào', true],
        ['Hỗ trợ tải lên bài hát yêu thích làm nhạc chuông cuộc gọi riêng', true],
        ['Ghi nhớ nhạc chuông và mức âm lượng chuông đã chọn trên máy', true],
        ['Ghi nhớ bộ lọc màu phim và mức zoom ưa thích trên mỗi thiết bị', true],
        ['Lưu tạm danh sách phim xem chung trên trình duyệt phòng trường hợp mất mạng', true],
        ['Đồng bộ tùy chọn tắt đèn rạp giữa hai máy tạo không khí riêng tư', true],
        ['Tự động đánh dấu tiến độ các tính năng yêu thích trong kho 600 tính năng', true],
        ['Cung cấp ô tìm kiếm tức thì theo từ khóa trong toàn bộ 600 tính năng', true],
        ['Bộ đếm tiến độ hoàn thành rõ ràng theo % và số lượng X / 600', true],
        ['Hiển thị trạng thái huy hiệu "Đang hoạt động" cho từng tính năng đã tích hợp', true],
        ['Cho phép tùy chỉnh mã phòng riêng theo ngày kỷ niệm hoặc biệt danh', true],
        ['Tự động tạo ngay 2 đường link Host / Viewer mới khi đổi mã phòng', true],
        ['Trang hướng dẫn cài đặt Safari PWA iPhone từng bước trực quan 4 bước', true],
        ['Sao chép nhanh file cấu hình manifest.json và sw.js cho mục đích lưu trữ', true],
        ['Hỗ trợ in dấu ngày giờ kỷ niệm ngay trên mỗi bức ảnh chụp màn hình', true],
        ['Tùy chọn lưu file video kỷ niệm WebM từ các buổi stream vui vẻ', true],
        ['Cho phép tùy biến khung ảnh đại diện riêng của Anh và Em thay chữ viết tắt', false],
        ['Tạo bộ sticker riêng từ ảnh kỷ niệm đôi để thả nhanh khi xem phim', false],
        ['Chế độ hiển thị lời chúc kỷ niệm đặc biệt vào ngày sinh nhật hoặc lễ', false],
        ['Tùy biến biểu tượng trái tim bay nổi theo mùa (Noel, Trung Thu, Valentine)', false],
        ['Bộ đếm ngược đến buổi hẹn gặp trực tiếp tiếp theo của hai người', false],
        ['Lưu bảng màu cá nhân tùy chỉnh (Custom Accent Color Picker)', false],
        ['Tùy chỉnh phông chữ giao diện (Hiện đại / Mềm mại / Rạp chiếu)', false],
        ['Bật/tắt âm báo tin nhắn chat mới riêng biệt với nhạc chuông gọi', false],
        ['Ghi chú nhật ký kỷ niệm theo từng tuần hoặc từng tháng', false],
        ['Đề xuất danh sách hoạt động cuối tuần (Xem phim gì, Chơi game gì)', false],
        ['Sao lưu và khôi phục toàn bộ cài đặt cá nhân qua file JSON nhỏ gọn', false],
        ['Đồng bộ lời chào mở đầu tùy chỉnh khi đối phương vừa bấm vào link', false],
        ['Hiển thị số lượng ảnh kỷ niệm đã chụp trong phiên xem hiện tại', false],
        ['Huy hiệu thành tựu dễ thương (VD: 10 buổi cày phim chung, 100 giờ gọi)', false],
        ['Lưu danh sách các câu trả lời nhanh tự soạn thay cho mẫu mặc định', false],
        ['Gắn biểu tượng cảm xúc đại diện cho phòng riêng ngay trên thanh tiêu đề', false],
        ['Tùy chỉnh tốc độ bay của chữ bình luận Danmaku (Chậm / Vừa / Nhanh)', false],
        ['Tùy chỉnh màu tia sáng của Trỏ Laser (Hồng, Xanh neon, Vàng, Trắng)', false],
        ['Lưu tùy chọn mặc định có bật Danmaku hay không khi mới mở phòng', true],
        ['Lưu tùy chọn mặc định có bật ABR tự động hay không khi mới mở phòng', true],
        ['Gói hướng dẫn triển khai vĩnh viễn 24/7 sẵn ngay trong kho GitHub cá nhân', true]
      ]
    };

    const list = [];
    let nextId = 101;
    Object.keys(raw).forEach(cat => {
      raw[cat].forEach(item => {
        if (list.length >= 500) return;
        list.push({
          id: nextId++,
          cat,
          title: item[0],
          built: !!item[1]
        });
      });
    });
    return list;
  }

  const FEATURES_500 = buildFeatures500();

  const THEMES = {
    rose: { name: 'Hồng Đôi Ta', canvas: '#121113', surface: '#1b191d', elevated: '#242128', border: '#312d36', accent: '#f4647b', hover: '#ff7a8f' },
    cinema: { name: 'Đêm Điện Ảnh', canvas: '#0d111a', surface: '#141a26', elevated: '#1c2435', border: '#2a354d', accent: '#3b82f6', hover: '#60a5fa' },
    lofi: { name: 'Tím Lo-Fi', canvas: '#120f1a', surface: '#1b1627', elevated: '#251e36', border: '#372e4f', accent: '#a855f7', hover: '#c084fc' },
    forest: { name: 'Rừng Tĩnh Lặng', canvas: '#0d1412', surface: '#14201c', elevated: '#1c2c27', border: '#2a413a', accent: '#10b981', hover: '#34d399' }
  };

  const PICTURE_PRESETS = {
    normal: { name: 'Chuẩn gốc', b: 100, c: 100, s: 100 },
    cinema: { name: 'Rạp chiếu', b: 96, c: 114, s: 108 },
    vivid: { name: 'Game Vivid', b: 105, c: 118, s: 128 },
    anime: { name: 'Anime', b: 104, c: 112, s: 138 },
    noir: { name: 'Noir', b: 102, c: 122, s: 0 },
    night: { name: 'Ban đêm dịu', b: 86, c: 96, s: 88 }
  };

  const SCENES = [
    { id: 'live', label: 'Đang phát chính', icon: '📺', title: '', sub: '' },
    { id: 'brb', label: 'Nghỉ giải lao 5p', icon: '☕', title: 'Nghỉ giải lao 5 phút', sub: 'Hai đứa đi lấy nước/ăn nhẹ xíu rồi quay lại nha!' },
    { id: 'game', label: 'Đang vào game', icon: '🎮', title: 'Đang khởi động game...', sub: 'Chuẩn bị bùng nổ nào! Giữ kết nối gọi nhé!' },
    { id: 'wait', label: 'Chờ anh xíu nha', icon: '💖', title: 'Chờ anh xíu nha', sub: 'Anh đang chỉnh lại màn hình/cài đặt cho em xem đẹp nhất!' }
  ];

  const SOUNDBOARD_ITEMS = [
    { id: 'clap', label: 'Vỗ tay', icon: '👏' },
    { id: 'laugh', label: 'Cười haha', icon: '😂' },
    { id: 'drama', label: 'Kịch tính', icon: '🥁' },
    { id: 'kiss', label: 'Hôn gió', icon: '💋' },
    { id: 'sparkle', label: 'Ting ting', icon: '✨' },
    { id: 'heart', label: 'Nhịp tim', icon: '💓' },
    { id: 'gasp', label: 'Giật mình', icon: '😱' },
    { id: 'win', label: 'Chiến thắng', icon: '🏆' }
  ];

  const proState = {
    theme: 'rose',
    codec: 'auto',
    customBitrateMbps: 0, // 0 = auto per quality preset
    abrEnabled: true,
    abrFactor: 1.0,
    abrGoodTicks: 0,
    dataSaver: false,
    picture: { preset: 'normal', b: 100, c: 100, s: 100 },
    zoomMode: 'contain', // 'contain' | 'cover' | '1.25' | '1.5' | '2'
    pinchScale: 1,
    rotateDeg: 0,
    micDspPreset: 'natural', // 'natural' | 'radio' | 'podcast' | 'hum'
    micBoostPct: 100,
    micLimiter: true,
    laserEnabled: false,
    laserColor: '#f4647b',
    danmakuEnabled: true,
    currentScene: 'live',
    roomPin: '',
    pinUnlocked: false,
    loveStartDate: '',
    poll: { question: 'Tối nay hai đứa xem gì?', options: [{ text: 'Phim tình cảm', votes: 0 }, { text: 'Chơi game co-op', votes: 0 }], myVote: -1 },
    sparkPoints: [],
    lastStats: null,
    roadmapPage: 1,
    roadmapStatusFilter: 'all',
    roadmapCatFilter: 'all',
    isRecording: false
  };

  let App = null;
  let allFeatures = [];
  let mediaRecorder = null;
  let recordedChunks = [];
  let localCinemaEl = null;
  let localCinemaUrl = null;
  let localCinemaActive = false;
  let laserStrokes = [];
  let laserAnimId = null;
  let isPointerDrawing = false;
  let lastLaserSentAt = 0;
  let micDspNodes = null;
  let micRawAudioTrack = null;
  let speakingTimer = null;
  let sessionStartAt = null;
  let historyList = [];
  let customTurn = null;
  let netTestPendingTs = 0;
  let netTestResultText = '';

  function loadProData() {
    try {
      const saved = JSON.parse(localStorage.getItem(PRO_PREFS_KEY) || '{}');
      if (saved.theme && THEMES[saved.theme]) proState.theme = saved.theme;
      if (saved.codec) proState.codec = saved.codec;
      if (typeof saved.customBitrateMbps === 'number') proState.customBitrateMbps = saved.customBitrateMbps;
      if (typeof saved.abrEnabled === 'boolean') proState.abrEnabled = saved.abrEnabled;
      if (typeof saved.danmakuEnabled === 'boolean') proState.danmakuEnabled = saved.danmakuEnabled;
      if (saved.picture && typeof saved.picture === 'object') proState.picture = { ...proState.picture, ...saved.picture };
      if (saved.loveStartDate) proState.loveStartDate = saved.loveStartDate;
      if (typeof saved.roomPin === 'string') proState.roomPin = saved.roomPin;
      if (saved.micDspPreset) proState.micDspPreset = saved.micDspPreset;
      if (typeof saved.micBoostPct === 'number') proState.micBoostPct = saved.micBoostPct;
      if (typeof saved.micLimiter === 'boolean') proState.micLimiter = saved.micLimiter;
      if (saved.laserColor) proState.laserColor = saved.laserColor;
      if (saved.poll && Array.isArray(saved.poll.options)) proState.poll = saved.poll;
    } catch (e) {}

    try {
      historyList = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
      if (!Array.isArray(historyList)) historyList = [];
    } catch (e) { historyList = []; }

    try {
      const ct = JSON.parse(localStorage.getItem(CUSTOM_TURN_KEY) || 'null');
      if (ct && ct.urls) customTurn = ct;
    } catch (e) {}
  }

  function saveProData() {
    try {
      localStorage.setItem(PRO_PREFS_KEY, JSON.stringify({
        theme: proState.theme,
        codec: proState.codec,
        customBitrateMbps: proState.customBitrateMbps,
        abrEnabled: proState.abrEnabled,
        danmakuEnabled: proState.danmakuEnabled,
        picture: proState.picture,
        loveStartDate: proState.loveStartDate,
        roomPin: proState.roomPin,
        micDspPreset: proState.micDspPreset,
        micBoostPct: proState.micBoostPct,
        micLimiter: proState.micLimiter,
        laserColor: proState.laserColor,
        poll: proState.poll
      }));
    } catch (e) {}
  }

  function saveHistory() {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(historyList.slice(0, 20)));
    } catch (e) {}
  }

  function addHistoryEntry(label) {
    const now = new Date();
    const stamp = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')} ${now.getDate()}/${now.getMonth() + 1}`;
    historyList.unshift({ label, stamp });
    historyList = historyList.slice(0, 20);
    saveHistory();
    renderHistoryUI();
  }

  // ==================== CSS INJECTION & THEMES ====================
  function injectStyles() {
    if (document.getElementById('pro-suite-styles')) return;
    const st = document.createElement('style');
    st.id = 'pro-suite-styles';
    st.textContent = `
      @keyframes danmakuSlide {
        0% { transform: translateX(0); opacity: 0; }
        8% { opacity: 0.95; }
        92% { opacity: 0.95; }
        100% { transform: translateX(-1600px); opacity: 0; }
      }
      .danmaku-msg {
        position: absolute;
        left: 102%;
        white-space: nowrap;
        font-size: 14px;
        font-weight: 700;
        color: #ffffff;
        text-shadow: 0 1px 4px rgba(0,0,0,0.9), 0 0 8px rgba(0,0,0,0.65);
        animation: danmakuSlide 7.5s linear forwards;
        pointer-events: none;
      }
      #partner-cam-box.speaking-ring {
        border-color: #22c55e !important;
        box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.55), 0 10px 25px rgba(0,0,0,0.5) !important;
      }
      #cinema-container.laser-active {
        cursor: crosshair;
        touch-action: none;
      }
      .pro-accent-bg { background-color: var(--accent) !important; }
      .pro-accent-text { color: var(--accent) !important; }
      #scene-overlay { z-index: 25; }
      body.pro-custom-theme {
        background-color: var(--bg-canvas) !important;
      }
      body.pro-custom-theme .bg-\\[\\#1b191d\\] { background-color: var(--bg-surface) !important; }
      body.pro-custom-theme .bg-\\[\\#242128\\] { background-color: var(--bg-elevated) !important; }
      body.pro-custom-theme .bg-\\[\\#121113\\] { background-color: var(--bg-canvas) !important; }
      body.pro-custom-theme .border-\\[\\#312d36\\] { border-color: var(--border-subtle) !important; }
      body.pro-custom-theme .bg-\\[\\#f4647b\\] { background-color: var(--accent) !important; }
      body.pro-custom-theme .text-\\[\\#f4647b\\] { color: var(--accent) !important; }
    `;
    document.head.appendChild(st);
  }

  function applyTheme(themeId, broadcast = false) {
    const t = THEMES[themeId] || THEMES.rose;
    proState.theme = THEMES[themeId] ? themeId : 'rose';
    const root = document.documentElement;
    root.style.setProperty('--bg-canvas', t.canvas);
    root.style.setProperty('--bg-surface', t.surface);
    root.style.setProperty('--bg-elevated', t.elevated);
    root.style.setProperty('--border-subtle', t.border);
    root.style.setProperty('--accent', t.accent);
    root.style.setProperty('--accent-hover', t.hover);
    document.body.classList.toggle('pro-custom-theme', proState.theme !== 'rose');
    document.querySelectorAll('[data-pro-theme]').forEach(btn => {
      const active = btn.dataset.proTheme === proState.theme;
      btn.classList.toggle('ring-2', active);
      btn.classList.toggle('ring-white', active);
    });
    saveProData();
    if (broadcast && App) App.sendSignal({ type: 'pro-theme-sync', theme: proState.theme });
  }

  // ==================== PICTURE ENHANCER & ZOOM ====================
  function applyPictureFilters() {
    const { b, c, s } = proState.picture;
    const sv = document.getElementById('screen-video');
    const dc = document.getElementById('demo-stream-canvas');
    const ri = document.getElementById('screen-relay-img');
    const f = `brightness(${b}%) contrast(${c}%) saturate(${s}%)`;
    if (sv) sv.style.filter = f;
    if (dc) dc.style.filter = f;
    if (ri) ri.style.filter = f;

    const lb = document.getElementById('pro-val-bright');
    const lc = document.getElementById('pro-val-contrast');
    const ls = document.getElementById('pro-val-sat');
    const ib = document.getElementById('pro-bright');
    const ic = document.getElementById('pro-contrast');
    const is = document.getElementById('pro-sat');
    if (lb) lb.textContent = `${b}%`;
    if (lc) lc.textContent = `${c}%`;
    if (ls) ls.textContent = `${s}%`;
    if (ib) ib.value = b;
    if (ic) ic.value = c;
    if (is) is.value = s;

    document.querySelectorAll('[data-pic-preset]').forEach(btn => {
      const act = btn.dataset.picPreset === proState.picture.preset;
      btn.className = act
        ? 'btn-interactive px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#f4647b] text-white'
        : 'btn-interactive px-2.5 py-1 rounded-lg text-xs font-medium bg-[#121113] text-[#a69fb0] border border-[#312d36] hover:text-white';
    });
  }

  function applyZoomMode() {
    const targets = [document.getElementById('screen-video'), document.getElementById('screen-relay-img')].filter(Boolean);
    if (!targets.length) return;
    const m = proState.zoomMode;
    const rot = proState.rotateDeg ? ` rotate(${proState.rotateDeg}deg)` : '';
    targets.forEach(el => {
      el.classList.remove('object-contain', 'object-cover');
      if (m === 'cover') {
        el.classList.add('object-cover');
        el.style.transform = (proState.pinchScale > 1.02 ? `scale(${proState.pinchScale.toFixed(2)})` : '') + rot;
      } else if (m === 'contain') {
        el.classList.add('object-contain');
        el.style.transform = (proState.pinchScale > 1.02 ? `scale(${proState.pinchScale.toFixed(2)})` : '') + rot;
      } else {
        el.classList.add('object-contain');
        el.style.transform = `scale(${m})${rot}`;
      }
    });
    document.querySelectorAll('[data-zoom-mode]').forEach(btn => {
      const act = btn.dataset.zoomMode === m;
      btn.className = act
        ? 'btn-interactive px-2 py-1 rounded-lg text-xs font-semibold bg-[#f4647b] text-white'
        : 'btn-interactive px-2 py-1 rounded-lg text-xs bg-[#121113] text-[#a69fb0] border border-[#312d36] hover:text-white';
    });
  }

  function wirePinchToZoom() {
    const el = document.getElementById('cinema-container');
    if (!el) return;
    let startDist = 0;
    let startScale = 1;
    el.addEventListener('touchstart', (e) => {
      if (proState.laserEnabled) return;
      if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        startDist = Math.hypot(dx, dy);
        startScale = proState.pinchScale || 1;
      }
    }, { passive: true });
    el.addEventListener('touchmove', (e) => {
      if (proState.laserEnabled || e.touches.length !== 2 || !startDist) return;
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      proState.pinchScale = Math.max(1, Math.min(3, startScale * (dist / startDist)));
      applyZoomMode();
    }, { passive: true });
  }

  // ==================== LASER POINTER & DRAW ====================
  function resizeLaserCanvas() {
    const c = document.getElementById('laser-canvas');
    const wrap = document.getElementById('cinema-container');
    if (!c || !wrap) return;
    const rect = wrap.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      if (c.width !== Math.round(rect.width) || c.height !== Math.round(rect.height)) {
        c.width = Math.round(rect.width);
        c.height = Math.round(rect.height);
      }
    }
  }

  function addLaserPoint(nx, ny, color, isStart) {
    laserStrokes.push({ x: nx, y: ny, color: color || proState.laserColor, t: Date.now(), start: !!isStart });
    if (laserStrokes.length > 260) laserStrokes.splice(0, laserStrokes.length - 260);
    if (!laserAnimId) runLaserLoop();
  }

  function runLaserLoop() {
    const c = document.getElementById('laser-canvas');
    if (!c) { laserAnimId = null; return; }
    resizeLaserCanvas();
    const ctx = c.getContext('2d');
    const now = Date.now();
    ctx.clearRect(0, 0, c.width, c.height);

    laserStrokes = laserStrokes.filter(p => (now - p.t) < 2000);
    if (laserStrokes.length > 0) {
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (let i = 1; i < laserStrokes.length; i++) {
        const a = laserStrokes[i - 1];
        const b = laserStrokes[i];
        if (b.start || (b.t - a.t) > 260) continue;
        const age = now - b.t;
        const alpha = Math.max(0, 1 - age / 2000);
        ctx.strokeStyle = b.color;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = 4;
        ctx.shadowColor = b.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.moveTo(a.x * c.width, a.y * c.height);
        ctx.lineTo(b.x * c.width, b.y * c.height);
        ctx.stroke();
      }
      const last = laserStrokes[laserStrokes.length - 1];
      const dotAlpha = Math.max(0, 1 - (now - last.t) / 1400);
      if (dotAlpha > 0) {
        ctx.globalAlpha = dotAlpha;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(last.x * c.width, last.y * c.height, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      laserAnimId = requestAnimationFrame(runLaserLoop);
    } else {
      laserAnimId = null;
    }
  }

  function wireLaserEvents() {
    const wrap = document.getElementById('cinema-container');
    if (!wrap) return;
    const emit = (ev, isStart) => {
      if (!proState.laserEnabled) return;
      const rect = wrap.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const pt = ev.touches ? ev.touches[0] : ev;
      const nx = Math.max(0, Math.min(1, (pt.clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, (pt.clientY - rect.top) / rect.height));
      addLaserPoint(nx, ny, proState.laserColor, isStart);
      const now = Date.now();
      if (isStart || now - lastLaserSentAt > 35) {
        lastLaserSentAt = now;
        App.sendSignal({ type: 'pro-laser', x: nx, y: ny, color: proState.laserColor, start: isStart });
      }
    };
    wrap.addEventListener('pointerdown', (e) => {
      if (!proState.laserEnabled) return;
      isPointerDrawing = true;
      emit(e, true);
    });
    wrap.addEventListener('pointermove', (e) => {
      if (!proState.laserEnabled || !isPointerDrawing) return;
      emit(e, false);
    });
    window.addEventListener('pointerup', () => { isPointerDrawing = false; });
    window.addEventListener('resize', resizeLaserCanvas);
  }

  // ==================== DANMAKU COMMENTS ====================
  function spawnDanmaku(text, sender, isSelf) {
    if (!proState.danmakuEnabled) return;
    const layer = document.getElementById('danmaku-layer');
    if (!layer || !text) return;
    const el = document.createElement('div');
    el.className = 'danmaku-msg';
    el.style.top = (12 + Math.floor(Math.random() * 58)) + '%';
    el.style.color = isSelf ? '#ffccd5' : '#ffffff';
    el.textContent = `${sender ? sender + ': ' : ''}${text}`;
    layer.appendChild(el);
    setTimeout(() => el.remove(), 7600);
  }

  // ==================== SCENE SWITCHER (OBS) ====================
  function applySceneOverlay(sceneId, broadcast = false) {
    proState.currentScene = sceneId;
    const ov = document.getElementById('scene-overlay');
    const sc = SCENES.find(x => x.id === sceneId) || SCENES[0];
    if (ov) {
      if (sc.id === 'live') {
        ov.classList.add('hidden');
        ov.innerHTML = '';
      } else {
        ov.classList.remove('hidden');
        ov.innerHTML = `
          <div class="text-5xl mb-3">${sc.icon}</div>
          <div class="text-xl sm:text-2xl font-bold text-white mb-1">${sc.title}</div>
          <div class="t-sm text-[#a69fb0] max-w-sm">${sc.sub}</div>
        `;
      }
    }
    document.querySelectorAll('[data-scene-id]').forEach(btn => {
      const act = btn.dataset.sceneId === sceneId;
      btn.className = act
        ? 'btn-interactive px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#f4647b] text-white'
        : 'btn-interactive px-2.5 py-1.5 rounded-lg text-xs bg-[#121113] text-[#a69fb0] border border-[#312d36] hover:text-white';
    });
    if (broadcast && App) App.sendSignal({ type: 'pro-scene', sceneId });
  }

  // ==================== SOUNDBOARD (WEB AUDIO SYNTH) ====================
  function playSoundEffect(id, broadcast = false) {
    if (!App) return;
    const ctx = App.ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    const tone = (freq, start, dur, type = 'sine', vol = 0.16, endFreq = null) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, now + start);
      if (endFreq) o.frequency.exponentialRampToValueAtTime(endFreq, now + start + dur);
      g.gain.setValueAtTime(0.0001, now + start);
      g.gain.exponentialRampToValueAtTime(vol, now + start + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);
      o.connect(g);
      g.connect(ctx.destination);
      o.start(now + start);
      o.stop(now + start + dur + 0.02);
    };

    const noiseBurst = (start, dur, vol = 0.12) => {
      const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (data.length * 0.4));
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const g = ctx.createGain();
      g.gain.value = vol;
      src.connect(g);
      g.connect(ctx.destination);
      src.start(now + start);
    };

    switch (id) {
      case 'clap':
        for (let i = 0; i < 6; i++) noiseBurst(i * 0.09, 0.07, 0.13);
        break;
      case 'laugh':
        [0, 0.14, 0.28, 0.42].forEach((t, i) => tone(520 - i * 35, t, 0.11, 'triangle', 0.14, 380));
        break;
      case 'drama':
        tone(110, 0, 0.22, 'sawtooth', 0.15, 70);
        tone(95, 0.24, 0.22, 'sawtooth', 0.15, 60);
        tone(82, 0.48, 0.65, 'sawtooth', 0.18, 52);
        break;
      case 'kiss':
        tone(1200, 0, 0.12, 'sine', 0.14, 2400);
        noiseBurst(0.08, 0.06, 0.1);
        break;
      case 'sparkle':
        [880, 1174.66, 1567.98, 2093].forEach((f, i) => tone(f, i * 0.07, 0.35, 'sine', 0.11));
        break;
      case 'heart':
        tone(95, 0, 0.16, 'sine', 0.28, 48);
        tone(85, 0.2, 0.16, 'sine', 0.22, 42);
        tone(95, 0.62, 0.16, 'sine', 0.28, 48);
        tone(85, 0.82, 0.16, 'sine', 0.22, 42);
        break;
      case 'gasp':
        tone(420, 0, 0.22, 'triangle', 0.15, 980);
        tone(980, 0.24, 0.25, 'sine', 0.1, 660);
        break;
      case 'win':
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.1, i === 3 ? 0.55 : 0.16, 'triangle', 0.15));
        break;
    }

    if (broadcast) {
      App.sendSignal({ type: 'pro-soundboard', id });
      const item = SOUNDBOARD_ITEMS.find(x => x.id === id);
      if (item) App.showToast(`Đã phát âm thanh: ${item.icon} ${item.label}`, 'success');
    }
  }

  // ==================== LOCAL MIC DSP (STRICTLY LOCAL MIC ONLY!) ====================
  async function applyLocalMicDsp() {
    const pc = App && App.getCallPC();
    const localStream = App && App.getLocalStream();
    if (!pc || !localStream || !localStream.getAudioTracks().length) return;
    const sender = pc.getSenders().find(s => s.track && s.track.kind === 'audio');
    if (!sender) return;

    // Save/refresh raw local mic track whenever a new call starts
    if (!micRawAudioTrack || micRawAudioTrack.readyState === 'ended') {
      micRawAudioTrack = localStream.getAudioTracks()[0];
    }

    // If natural & boost=100, bypass DSP cleanly
    if (proState.micDspPreset === 'natural' && proState.micBoostPct === 100) {
      if (micRawAudioTrack && sender.track !== micRawAudioTrack) {
        await sender.replaceTrack(micRawAudioTrack).catch(() => {});
      }
      if (micDspNodes) {
        try { micDspNodes.src.disconnect(); } catch (e) {}
        micDspNodes = null;
      }
      return;
    }

    try {
      const ctx = App.ensureAudioCtx();
      if (!ctx || !micRawAudioTrack) return;
      if (micDspNodes) {
        try { micDspNodes.src.disconnect(); } catch (e) {}
        micDspNodes = null;
      }
      const cloned = new MediaStream([micRawAudioTrack.clone()]);
      const src = ctx.createMediaStreamSource(cloned);
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = proState.micDspPreset === 'hum' ? 110 : (proState.micDspPreset === 'podcast' ? 80 : 40);

      const eq = ctx.createBiquadFilter();
      if (proState.micDspPreset === 'radio') {
        eq.type = 'lowshelf'; eq.frequency.value = 180; eq.gain.value = 5.5;
      } else if (proState.micDspPreset === 'podcast') {
        eq.type = 'peaking'; eq.frequency.value = 2800; eq.Q.value = 1.1; eq.gain.value = 4.5;
      } else {
        eq.type = 'peaking'; eq.frequency.value = 1000; eq.gain.value = 0;
      }

      const gain = ctx.createGain();
      gain.gain.value = Math.max(0.5, Math.min(2.0, proState.micBoostPct / 100));

      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = proState.micLimiter ? -12 : 0;
      comp.ratio.value = proState.micLimiter ? 8 : 1;

      const dest = ctx.createMediaStreamDestination();
      src.connect(hp);
      hp.connect(eq);
      eq.connect(gain);
      gain.connect(comp);
      comp.connect(dest);

      micDspNodes = { src, dest, cloned };
      const outTrack = dest.stream.getAudioTracks()[0];
      if (outTrack) {
        outTrack.enabled = App.state.micOn;
        await sender.replaceTrack(outTrack).catch(() => {});
      }
    } catch (e) {}
  }

  // ==================== PARTNER SPEAKING RING (VIA GETSTATS) ====================
  function startPartnerSpeakingMonitor() {
    if (speakingTimer) clearInterval(speakingTimer);
    speakingTimer = setInterval(async () => {
      const box = document.getElementById('partner-cam-box');
      if (!box) return;
      const pc = App && App.getCallPC();
      if (!App.state.inCall || !pc || pc.connectionState === 'closed') {
        box.classList.remove('speaking-ring');
        if (sessionStartAt && !App.state.inCall) {
          const secs = Math.round((Date.now() - sessionStartAt) / 1000);
          sessionStartAt = null;
          if (secs >= 5) addHistoryEntry(`Cuộc gọi ${Math.floor(secs / 60)}p${secs % 60}s`);
        }
        return;
      }
      if (!sessionStartAt) sessionStartAt = Date.now();
      try {
        const stats = await pc.getStats();
        let level = 0;
        stats.forEach(r => {
          if (r.type === 'inbound-rtp' && r.kind === 'audio' && typeof r.audioLevel === 'number') {
            level = Math.max(level, r.audioLevel);
          }
        });
        box.classList.toggle('speaking-ring', level > 0.035);
      } catch (e) {}
    }, 280);
  }

  // ==================== LOCAL CINEMA PLAYER (MP4/WEBM) ====================
  function loadLocalCinemaFile(file) {
    if (!file) return;
    if (localCinemaUrl) URL.revokeObjectURL(localCinemaUrl);
    if (!localCinemaEl) {
      localCinemaEl = document.createElement('video');
      localCinemaEl.playsInline = true;
      localCinemaEl.loop = false;
      localCinemaEl.muted = false;
      localCinemaEl.style.display = 'none';
      document.body.appendChild(localCinemaEl);
      localCinemaEl.addEventListener('timeupdate', updateLocalCinemaProgress);
    }
    localCinemaUrl = URL.createObjectURL(file);
    localCinemaEl.src = localCinemaUrl;
    localCinemaEl.onloadedmetadata = () => {
      const nameEl = document.getElementById('pro-local-file-name');
      if (nameEl) nameEl.textContent = file.name;
      const ctrl = document.getElementById('pro-local-cinema-ctrl');
      if (ctrl) ctrl.classList.remove('hidden');
      const seek = document.getElementById('pro-local-seek');
      if (seek && isFinite(localCinemaEl.duration)) seek.max = Math.floor(localCinemaEl.duration);
    };
    App.showToast(`Đã nạp phim: ${file.name}. Bấm "Phát cho Em xem" để truyền trực tiếp!`, 'success');
  }

  async function startLocalCinemaBroadcast() {
    if (!localCinemaEl || !localCinemaUrl) {
      App.showToast('Hãy chọn file phim MP4/WebM trên PC trước nhé!', 'warn');
      return;
    }
    try {
      await localCinemaEl.play();
      const capFn = localCinemaEl.captureStream || localCinemaEl.mozCaptureStream;
      if (!capFn) {
        App.showToast('Trình duyệt này chưa hỗ trợ captureStream từ file video cục bộ.', 'warn');
        return;
      }
      const stream = capFn.call(localCinemaEl);
      localCinemaActive = true;
      App.setScreenStream(stream);
      App.state.isStreaming = true;
      App.state.isDemoStream = false;

      const qEl = document.getElementById('select-quality');
      if (qEl && qEl.value === '2160p60') { qEl.value = '1080p30'; App.updateStreamUI(); }

      const screenEl = document.getElementById('screen-video');
      screenEl.srcObject = stream;
      screenEl.muted = true; // Host hears from localCinemaEl directly (avoids echo)
      screenEl.classList.remove('hidden');
      screenEl.play().catch(() => {});
      document.getElementById('demo-stream-canvas').classList.add('hidden');
      document.getElementById('stream-idle-overlay').classList.add('hidden');
      document.getElementById('stream-telemetry-bar').classList.remove('hidden');

      App.updateStreamUI();
      App.updateActiveSourceInspector();
      if (App.isPartnerConnected()) {
        App.sendScreenToPartner();
        App.showToast('Đang phát file phim cục bộ trực tuyến cho người yêu!', 'success');
      } else {
        App.showToast('Đang phát phim trên PC — khi người yêu vào link sẽ xem ngay!', 'success');
      }
      addHistoryEntry(`Chiếu phim cục bộ`);
    } catch (e) {
      App.showToast('Không thể phát file video này (thử file .MP4 chuẩn H.264).', 'warn');
    }
  }

  function updateLocalCinemaProgress() {
    if (!localCinemaEl || !isFinite(localCinemaEl.duration)) return;
    const seek = document.getElementById('pro-local-seek');
    const lbl = document.getElementById('pro-local-time');
    if (seek && document.activeElement !== seek) seek.value = Math.floor(localCinemaEl.currentTime);
    const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
    if (lbl) lbl.textContent = `${fmt(localCinemaEl.currentTime)} / ${fmt(localCinemaEl.duration)}`;
  }

  // ==================== LOCAL RECORDING (WEBM) ====================
  function toggleRecording() {
    const btn = document.getElementById('pro-btn-record');
    if (proState.isRecording && mediaRecorder) {
      try { mediaRecorder.stop(); } catch (e) {}
      proState.isRecording = false;
      if (btn) btn.innerHTML = '⏺ Ghi hình';
      return;
    }
    const stream = App.getScreenStream();
    if (!stream) {
      App.showToast('Hãy bật stream trước khi bắt đầu ghi hình kỷ niệm.', 'warn');
      return;
    }
    if (typeof MediaRecorder === 'undefined') {
      App.showToast('Trình duyệt hiện tại không hỗ trợ MediaRecorder.', 'warn');
      return;
    }
    try {
      recordedChunks = [];
      const opts = MediaRecorder.isTypeSupported('video/webm;codecs=vp9,opus')
        ? { mimeType: 'video/webm;codecs=vp9,opus' }
        : (MediaRecorder.isTypeSupported('video/webm') ? { mimeType: 'video/webm' } : {});
      mediaRecorder = new MediaRecorder(stream, opts);
      mediaRecorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) recordedChunks.push(ev.data);
      };
      mediaRecorder.onstop = () => {
        const blob = new Blob(recordedChunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `doi-ta-clip-${new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-')}.webm`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
        App.showToast('Đã lưu file video kỷ niệm (.webm) về máy!', 'success');
      };
      mediaRecorder.start(1000);
      proState.isRecording = true;
      if (btn) btn.innerHTML = '⏹ Dừng ghi';
      App.showToast('Đang ghi hình cục bộ (sẽ tải file .webm khi dừng).', 'info');
    } catch (e) {
      App.showToast('Không thể bắt đầu ghi hình trên trình duyệt này.', 'warn');
    }
  }

  // ==================== SPARKLINE & ABR NETWORK ENGINE ====================
  function drawSparkline() {
    const c = document.getElementById('pro-net-sparkline');
    if (!c) return;
    const ctx = c.getContext('2d');
    const w = c.width, h = c.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#121113';
    ctx.fillRect(0, 0, w, h);
    const pts = proState.sparkPoints;
    if (pts.length < 2) {
      ctx.fillStyle = '#7c7486';
      ctx.font = '11px Plus Jakarta Sans, sans-serif';
      ctx.fillText('Chờ dữ liệu luồng stream...', 8, h / 2 + 4);
      return;
    }
    const maxMbps = Math.max(4, ...pts.map(p => p.mbps || 0));
    const step = w / Math.max(1, pts.length - 1);
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    pts.forEach((p, i) => {
      const x = i * step;
      const y = h - 6 - ((p.mbps || 0) / maxMbps) * (h - 14);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();

    const maxPing = Math.max(100, ...pts.map(p => p.rtt || 0));
    ctx.strokeStyle = '#f4647b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    pts.forEach((p, i) => {
      const x = i * step;
      const y = h - 6 - ((p.rtt || 0) / maxPing) * (h - 14);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
  }

  function runNetworkSelfTest() {
    const out = document.getElementById('pro-net-test-result');
    if (!App.isMqttConnected()) {
      if (out) out.textContent = 'Chưa kết nối máy chủ tín hiệu WSS. Đang thử lại...';
      App.initPeer();
      return;
    }
    netTestPendingTs = Date.now();
    if (out) out.textContent = 'Đang đo độ trễ MQTT WSS & đường truyền WebRTC...';
    App.sendSignal({ type: 'pro-ping', ts: netTestPendingTs });
    setTimeout(() => {
      if (netTestPendingTs > 0) {
        netTestPendingTs = 0;
        const broker = App.getMqttBrokerName();
        const st = proState.lastStats;
        const cand = st && st.candidateType ? st.candidateType : 'Chưa phát stream';
        if (out) out.textContent = `Máy chủ: ${broker} OK · Loại ICE: ${cand}`;
      }
    }, 2800);
  }

  // ==================== PIN LOCK ====================
  function enforcePinIfNeeded() {
    if (App.state.role !== 'viewer') return;
    const modal = document.getElementById('pro-pin-modal');
    if (!modal) return;
    if (proState.roomPin && proState.roomPin.length === 4 && !proState.pinUnlocked) {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    } else {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
  }

  // ==================== UI BUILDERS ====================
  function injectModalsAndOverlays() {
    // 1. Shortcuts Modal
    const shortcutsHtml = `
      <div id="pro-shortcuts-modal" class="hidden fixed inset-0 z-50 bg-black/75 backdrop-blur-sm items-center justify-center p-4">
        <div class="w-full max-w-md bg-[#1b191d] border border-[#312d36] rounded-2xl p-5 shadow-2xl">
          <div class="flex items-center justify-between mb-3">
            <h3 class="t-heading text-white">Phím tắt nhanh (PC)</h3>
            <button type="button" id="pro-close-shortcuts" class="text-[#a69fb0] hover:text-white p-1">✕</button>
          </div>
          <div class="space-y-2 text-sm">
            ${[
              ['C', 'Tắt / Hiện khung gọi khi đang chơi game (tiếng vẫn chạy)'],
              ['- / +', 'Thu nhỏ / Phóng to khung gọi (Siêu nhỏ → Toàn khung)'],
              ['P', 'Mở / Tắt Cửa sổ nổi luôn trên cùng (kéo sang màn game)'],
              ['Z', 'Chế độ Zen rạp chiếu tối giản (Esc để thoát)'],
              ['B', 'Làm mờ khẩn cấp màn hình stream (Boss Key)'],
              ['M', 'Bật / Tắt Micro nhanh'],
              ['F', 'Bật / Thoát Toàn màn hình (hoặc nhấp đúp màn hình)'],
              ['L', 'Tắt / Bật đèn rạp chiếu phim'],
              ['H', 'Gửi tim & chạm nhẹ (Nudge) cho người yêu'],
              ['Alt+1..4', 'Chuyển nhanh 4 cảnh OBS (Phát / Nghỉ / Game / Chờ)'],
              ['Space', 'Giữ để nói khi bật Push-to-Talk']
            ].map(([k, d]) => `
              <div class="flex items-center justify-between p-2 rounded-xl bg-[#121113] border border-[#312d36]">
                <span class="text-[#d4cedb]">${d}</span>
                <kbd class="px-2 py-0.5 rounded bg-[#242128] border border-[#312d36] text-xs font-bold text-[#f4647b]">${k}</kbd>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
      <div id="pro-pin-modal" class="hidden fixed inset-0 z-50 bg-[#0d0c0f]/95 backdrop-blur-xl items-center justify-center p-4">
        <div class="w-full max-w-xs bg-[#1b191d] border border-[#312d36] rounded-2xl p-6 text-center shadow-2xl">
          <div class="text-3xl mb-2">🔒</div>
          <h3 class="t-heading text-white mb-1">Phòng riêng đang khóa</h3>
          <p class="t-sm text-[#a69fb0] mb-4">Nhập mã PIN 4 số do Anh đặt để vào phòng.</p>
          <input type="password" id="pro-pin-input" maxlength="4" inputmode="numeric" placeholder="••••" class="w-full text-center tracking-[0.6em] text-xl bg-[#121113] border border-[#312d36] rounded-xl py-2.5 text-white mb-3 outline-none focus:border-[#f4647b]" />
          <button type="button" id="pro-pin-submit" class="btn-interactive w-full py-2.5 rounded-xl bg-[#f4647b] hover:bg-[#ff7a8f] text-white font-semibold t-sm">Mở khóa phòng</button>
          <p id="pro-pin-err" class="text-xs text-[#ef4444] mt-2 hidden">Sai mã PIN rồi, thử lại nha!</p>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', shortcutsHtml);
    document.getElementById('pro-close-shortcuts')?.addEventListener('click', () => {
      const m = document.getElementById('pro-shortcuts-modal');
      m.classList.add('hidden'); m.classList.remove('flex');
    });
    document.getElementById('pro-pin-submit')?.addEventListener('click', () => {
      const v = (document.getElementById('pro-pin-input').value || '').trim();
      if (v === proState.roomPin) {
        proState.pinUnlocked = true;
        enforcePinIfNeeded();
        App.showToast('Đã mở khóa phòng riêng!', 'success');
      } else {
        document.getElementById('pro-pin-err').classList.remove('hidden');
      }
    });
  }

  function injectProControlPanels() {
    const sideCol = document.getElementById('stage-side-col');
    if (!sideCol || document.getElementById('pro-engine-panel')) return;

    const panel = document.createElement('div');
    panel.id = 'pro-engine-panel';
    panel.className = 'bg-[#1b191d] border border-[#312d36] rounded-2xl p-4 space-y-3';
    panel.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <h2 class="t-body font-bold text-white flex items-center gap-1.5">⚡ Tối ưu Pro (Hình ảnh & Mạng)</h2>
        <button type="button" id="pro-btn-shortcuts" class="btn-interactive px-2 py-1 rounded-lg bg-[#242128] hover:bg-[#312d36] text-[11px] text-[#a69fb0] hover:text-white border border-[#312d36]">Phím tắt</button>
      </div>

      <!-- Theme Switcher -->
      <div class="flex items-center justify-between gap-2">
        <span class="text-xs text-[#a69fb0]">Giao diện:</span>
        <div class="flex items-center gap-1.5">
          ${Object.entries(THEMES).map(([id, t]) => `
            <button type="button" data-pro-theme="${id}" title="${t.name}" class="w-5 h-5 rounded-full border border-white/25 transition-transform active:scale-90" style="background:${t.accent}"></button>
          `).join('')}
        </div>
      </div>

      <!-- Codec & Custom Bitrate -->
      <div class="grid grid-cols-2 gap-2">
        <div>
          <label for="pro-select-codec" class="block text-[11px] text-[#a69fb0] mb-1">Codec video ưu tiên</label>
          <select id="pro-select-codec" class="w-full bg-[#121113] border border-[#312d36] rounded-lg px-2 py-1.5 text-xs text-white outline-none">
            <option value="auto">Tự động (Khuyên dùng)</option>
            <option value="av1">AV1 (Siêu nét / nhẹ)</option>
            <option value="h265">H.265 / HEVC</option>
            <option value="h264">H.264 (GPU ổn định)</option>
            <option value="vp9">VP9 (Nét cho game)</option>
          </select>
        </div>
        <div>
          <div class="flex items-center justify-between mb-1">
            <label for="pro-bitrate" class="text-[11px] text-[#a69fb0]">Bitrate tối đa</label>
            <span id="pro-val-bitrate" class="text-[11px] text-white tabular font-semibold">Auto</span>
          </div>
          <input type="range" id="pro-bitrate" min="0" max="20" step="1" value="0" class="w-full" />
        </div>
      </div>

      <!-- Picture Enhancer -->
      <div class="pt-2 border-t border-[#312d36]/80 space-y-2">
        <div class="flex items-center justify-between">
          <span class="text-xs font-semibold text-[#f5f3f7]">Màu sắc & Độ nét phim/game</span>
          <div class="flex gap-1 flex-wrap justify-end">
            ${Object.entries(PICTURE_PRESETS).map(([id, p]) => `
              <button type="button" data-pic-preset="${id}" class="btn-interactive px-2 py-0.5 rounded-lg text-[11px] bg-[#121113] text-[#a69fb0] border border-[#312d36]">${p.name}</button>
            `).join('')}
          </div>
        </div>
        <div class="grid grid-cols-3 gap-2 text-[11px] text-[#a69fb0]">
          <div>
            <div class="flex justify-between"><span>Sáng</span><span id="pro-val-bright" class="tabular">100%</span></div>
            <input type="range" id="pro-bright" min="70" max="140" value="100" class="w-full" />
          </div>
          <div>
            <div class="flex justify-between"><span>T.Phản</span><span id="pro-val-contrast" class="tabular">100%</span></div>
            <input type="range" id="pro-contrast" min="75" max="150" value="100" class="w-full" />
          </div>
          <div>
            <div class="flex justify-between"><span>Màu</span><span id="pro-val-sat" class="tabular">100%</span></div>
            <input type="range" id="pro-sat" min="50" max="160" value="100" class="w-full" />
          </div>
        </div>
      </div>

      <!-- Zoom & Aspect Fit + Laser + Danmaku -->
      <div class="pt-2 border-t border-[#312d36]/80 space-y-2">
        <div class="flex items-center justify-between gap-1 flex-wrap">
          <span class="text-xs text-[#a69fb0]">Tỷ lệ / Zoom:</span>
          <div class="flex gap-1 flex-wrap justify-end">
            ${[['contain', 'Vừa'], ['cover', 'Lấp đầy'], ['1.25', '1.25×'], ['1.5', '1.5×'], ['2', '2×']].map(([val, lbl]) => `
              <button type="button" data-zoom-mode="${val}" class="btn-interactive px-2 py-1 rounded-lg text-[11px] bg-[#121113] text-[#a69fb0] border border-[#312d36]">${lbl}</button>
            `).join('')}
            <button type="button" id="pro-btn-rotate" class="btn-interactive px-2 py-1 rounded-lg text-[11px] bg-[#121113] text-[#a69fb0] border border-[#312d36] hover:text-white" title="Xoay khung stream 90°">↻ 90°</button>
          </div>
        </div>
        <div class="flex flex-wrap gap-1.5">
          <button type="button" id="pro-btn-laser" class="btn-interactive flex-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#121113] text-[#f5f3f7] border border-[#312d36]">🎯 Trỏ Laser</button>
          <button type="button" id="pro-btn-danmaku" class="btn-interactive flex-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#f4647b]/20 text-[#f4647b] border border-[#f4647b]/40">💬 Chữ bay: Bật</button>
          <button type="button" id="pro-btn-record" class="btn-interactive px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#121113] text-[#f5f3f7] border border-[#312d36]">⏺ Ghi hình</button>
        </div>
      </div>

      <!-- Scene Switcher & Local Cinema Player (Host) -->
      <div id="pro-host-studio-box" class="pt-2 border-t border-[#312d36]/80 space-y-2">
        <div class="text-xs font-semibold text-[#f5f3f7]">Chuyển cảnh OBS & Phát phim từ PC</div>
        <div class="grid grid-cols-2 gap-1.5">
          ${SCENES.map(s => `
            <button type="button" data-scene-id="${s.id}" class="btn-interactive px-2.5 py-1.5 rounded-lg text-xs bg-[#121113] text-[#a69fb0] border border-[#312d36] text-left truncate">${s.icon} ${s.label}</button>
          `).join('')}
        </div>
        <div class="flex items-center gap-2 pt-1">
          <label for="pro-local-file" class="btn-interactive cursor-pointer flex-1 text-center px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#242128] hover:bg-[#312d36] text-white border border-[#312d36]">📁 Chọn phim MP4/WebM trên PC</label>
          <input type="file" id="pro-local-file" accept="video/mp4,video/webm,video/*" class="hidden" />
        </div>
        <div id="pro-local-cinema-ctrl" class="hidden p-2 rounded-xl bg-[#121113] border border-[#312d36] space-y-1.5">
          <div class="flex items-center justify-between gap-2 text-xs">
            <span id="pro-local-file-name" class="text-white truncate flex-1">video.mp4</span>
            <span id="pro-local-time" class="text-[#a69fb0] tabular shrink-0">0:00 / 0:00</span>
          </div>
          <input type="range" id="pro-local-seek" min="0" max="100" value="0" class="w-full" />
          <div class="flex gap-1.5">
            <button type="button" id="pro-local-play" class="btn-interactive flex-1 py-1 rounded-lg bg-[#f4647b] text-white text-xs font-semibold">Phát cho Em xem</button>
            <button type="button" id="pro-local-pause" class="btn-interactive px-3 py-1 rounded-lg bg-[#242128] text-white text-xs border border-[#312d36]">Tạm dừng</button>
          </div>
        </div>
      </div>

      <!-- Network Stability & Sparkline -->
      <div class="pt-2 border-t border-[#312d36]/80 space-y-2">
        <div class="flex items-center justify-between">
          <label class="inline-flex items-center gap-1.5 text-xs text-[#f5f3f7] cursor-pointer">
            <input type="checkbox" id="pro-toggle-abr" checked class="accent-[#22c55e] w-3.5 h-3.5" />
            <span>Tự tối ưu bitrate (ABR)</span>
          </label>
          <button type="button" id="pro-btn-datasaver" class="btn-interactive px-2 py-0.5 rounded-lg text-[11px] bg-[#121113] text-[#a69fb0] border border-[#312d36]">Tiết kiệm 4G</button>
        </div>
        <canvas id="pro-net-sparkline" width="320" height="44" class="w-full h-11 rounded-lg border border-[#312d36]"></canvas>
        <div class="flex items-center justify-between gap-2 text-[11px]">
          <span id="pro-net-summary" class="text-[#a69fb0] truncate">Loss: 0% · ICE: Sẵn sàng</span>
          <button type="button" id="pro-btn-nettest" class="btn-interactive px-2 py-1 rounded-lg bg-[#242128] hover:bg-[#312d36] text-white border border-[#312d36] shrink-0">Đo mạng</button>
        </div>
        <div id="pro-net-test-result" class="text-[11px] text-[#22c55e] min-h-[14px]"></div>
      </div>
    `;

    // Insert right after the first card (Stream Quality & Mode Panel)
    const firstCard = sideCol.firstElementChild;
    if (firstCard && firstCard.nextSibling) sideCol.insertBefore(panel, firstCard.nextSibling);
    else sideCol.appendChild(panel);

    wireProPanelEvents();
    drawSparkline();
    applySceneOverlay(proState.currentScene, false);
    applyPictureFilters();
    applyZoomMode();
  }

  function injectExtrasSubtab() {
    const subRow = document.getElementById('subtab-chat')?.parentElement;
    const watchPanel = document.getElementById('panel-watchlist');
    if (!subRow || !watchPanel || document.getElementById('subtab-extras')) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'subtab-extras';
    btn.className = 'btn-interactive px-2.5 py-1 rounded-md t-sm font-medium text-[#a69fb0] hover:text-white';
    btn.textContent = 'Tiện ích';
    subRow.appendChild(btn);

    const panel = document.createElement('div');
    panel.id = 'panel-extras';
    panel.className = 'hidden space-y-3';
    panel.innerHTML = `
      <!-- Love Counter -->
      <div class="p-3 rounded-xl bg-[#121113] border border-[#312d36] flex items-center justify-between gap-2">
        <div>
          <div class="text-xs text-[#a69fb0]">Đồng hồ đếm ngày yêu</div>
          <div id="pro-love-days" class="text-lg font-extrabold text-[#f4647b] tabular">Chưa chọn ngày</div>
        </div>
        <input type="date" id="pro-love-date" class="bg-[#1b191d] border border-[#312d36] rounded-lg px-2 py-1 text-xs text-white outline-none" />
      </div>

      <!-- Soundboard 8 FX -->
      <div>
        <div class="text-xs font-semibold text-white mb-1.5">Soundboard (phát đồng bộ cả 2 máy)</div>
        <div class="grid grid-cols-4 gap-1.5">
          ${SOUNDBOARD_ITEMS.map(s => `
            <button type="button" data-sfx="${s.id}" class="btn-interactive p-1.5 rounded-lg bg-[#121113] hover:bg-[#242128] border border-[#312d36] text-center">
              <div class="text-base leading-none">${s.icon}</div>
              <div class="text-[10px] text-[#a69fb0] mt-1 truncate">${s.label}</div>
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Mini Poll -->
      <div class="p-2.5 rounded-xl bg-[#121113] border border-[#312d36] space-y-2">
        <div class="flex items-center justify-between gap-2">
          <div id="pro-poll-q" class="text-xs font-semibold text-white truncate">Tối nay hai đứa xem gì?</div>
          <button type="button" id="pro-poll-reset" class="text-[10px] text-[#a69fb0] hover:text-white">Tạo mới</button>
        </div>
        <div id="pro-poll-opts" class="space-y-1.5"></div>
      </div>

      <!-- Session History -->
      <div>
        <div class="flex items-center justify-between mb-1">
          <span class="text-xs font-semibold text-white">Nhật ký buổi xem / gọi</span>
          <button type="button" id="pro-history-clear" class="text-[10px] text-[#a69fb0] hover:text-[#ef4444]">Xóa</button>
        </div>
        <div id="pro-history-list" class="max-h-24 overflow-y-auto space-y-1 text-[11px] text-[#a69fb0]"></div>
      </div>
    `;
    watchPanel.parentElement.appendChild(panel);

    const activateExtras = () => {
      ['panel-chat', 'panel-music', 'panel-watchlist'].forEach(id => document.getElementById(id)?.classList.add('hidden'));
      panel.classList.remove('hidden');
      ['subtab-chat', 'subtab-music', 'subtab-watchlist'].forEach(id => {
        const b = document.getElementById(id);
        if (b) b.className = 'btn-interactive px-2.5 py-1 rounded-md t-sm font-medium text-[#a69fb0] hover:text-white';
      });
      btn.className = 'btn-interactive px-2.5 py-1 rounded-md t-sm font-semibold bg-[#f4647b] text-white';
    };
    btn.addEventListener('click', activateExtras);
    ['subtab-chat', 'subtab-music', 'subtab-watchlist'].forEach(id => {
      document.getElementById(id)?.addEventListener('click', () => {
        panel.classList.add('hidden');
        btn.className = 'btn-interactive px-2.5 py-1 rounded-md t-sm font-medium text-[#a69fb0] hover:text-white';
      });
    });

    panel.querySelectorAll('[data-sfx]').forEach(b => b.addEventListener('click', () => playSoundEffect(b.dataset.sfx, true)));
    const ld = document.getElementById('pro-love-date');
    if (ld) {
      ld.value = proState.loveStartDate || '';
      ld.addEventListener('change', () => {
        proState.loveStartDate = ld.value;
        saveProData();
        renderLoveDays();
        App.sendSignal({ type: 'pro-love-sync', loveStartDate: proState.loveStartDate });
      });
    }
    document.getElementById('pro-poll-reset')?.addEventListener('click', () => {
      const q = prompt('Nhập câu hỏi bình chọn mới:', proState.poll.question);
      if (!q) return;
      const o1 = prompt('Lựa chọn 1:', 'Phim Netflix');
      const o2 = prompt('Lựa chọn 2:', 'Chơi game PC');
      if (!o1 || !o2) return;
      proState.poll = { question: q, options: [{ text: o1, votes: 0 }, { text: o2, votes: 0 }], myVote: -1 };
      saveProData();
      renderPollUI();
      App.sendSignal({ type: 'pro-poll-sync', poll: proState.poll });
    });
    document.getElementById('pro-history-clear')?.addEventListener('click', () => {
      historyList = [];
      saveHistory();
      renderHistoryUI();
    });

    renderLoveDays();
    renderPollUI();
    renderHistoryUI();
  }

  function renderLoveDays() {
    const el = document.getElementById('pro-love-days');
    if (!el) return;
    if (!proState.loveStartDate) { el.textContent = 'Chưa chọn ngày'; return; }
    const start = new Date(proState.loveStartDate + 'T00:00:00');
    const diff = Math.max(0, Math.floor((Date.now() - start.getTime()) / 86400000));
    el.textContent = `${diff} ngày bên nhau ❤️`;
  }

  function renderPollUI() {
    const q = document.getElementById('pro-poll-q');
    const box = document.getElementById('pro-poll-opts');
    if (!q || !box) return;
    q.textContent = proState.poll.question;
    const total = proState.poll.options.reduce((a, b) => a + (b.votes || 0), 0);
    box.innerHTML = proState.poll.options.map((o, idx) => {
      const pct = total > 0 ? Math.round((o.votes / total) * 100) : 0;
      const voted = proState.poll.myVote === idx;
      return `
        <button type="button" data-poll-idx="${idx}" class="btn-interactive w-full p-2 rounded-lg border text-left relative overflow-hidden ${voted ? 'border-[#f4647b] bg-[#f4647b]/10' : 'border-[#312d36] bg-[#1b191d]'}">
          <div class="relative z-10 flex items-center justify-between text-xs text-white">
            <span>${o.text}</span>
            <span class="tabular font-bold">${o.votes} phiếu (${pct}%)</span>
          </div>
          <div class="absolute inset-y-0 left-0 bg-[#f4647b]/25" style="width:${pct}%"></div>
        </button>
      `;
    }).join('');
    box.querySelectorAll('[data-poll-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.pollIdx);
        if (proState.poll.myVote === idx) return;
        if (proState.poll.myVote >= 0 && proState.poll.options[proState.poll.myVote]) {
          proState.poll.options[proState.poll.myVote].votes = Math.max(0, proState.poll.options[proState.poll.myVote].votes - 1);
        }
        proState.poll.myVote = idx;
        proState.poll.options[idx].votes = (proState.poll.options[idx].votes || 0) + 1;
        saveProData();
        renderPollUI();
        App.sendSignal({ type: 'pro-poll-sync', poll: { question: proState.poll.question, options: proState.poll.options, myVote: -1 } });
      });
    });
  }

  function renderHistoryUI() {
    const box = document.getElementById('pro-history-list');
    if (!box) return;
    if (!historyList.length) {
      box.innerHTML = '<div class="text-[#7c7486]">Chưa có nhật ký buổi gọi/xem nào.</div>';
      return;
    }
    box.innerHTML = historyList.slice(0, 8).map(h => `
      <div class="flex items-center justify-between py-1 px-2 rounded bg-[#121113] border border-[#312d36]/60">
        <span class="truncate text-[#d4cedb]">${h.label}</span>
        <span class="tabular shrink-0 ml-2">${h.stamp}</span>
      </div>
    `).join('');
  }

  function injectTab2ProCards() {
    const devGrid = document.querySelector('#view-devices > div');
    if (!devGrid || document.getElementById('pro-devices-card')) return;

    const card = document.createElement('div');
    card.id = 'pro-devices-card';
    card.className = 'lg:col-span-12 bg-[#1b191d] border border-[#312d36] rounded-2xl p-5 grid grid-cols-1 md:grid-cols-3 gap-5';
    card.innerHTML = `
      <!-- Mic DSP -->
      <div class="space-y-3">
        <h3 class="t-body font-bold text-white">🎙️ Xử lý giọng nói Mic Studio</h3>
        <div>
          <label for="pro-mic-dsp" class="block text-xs text-[#a69fb0] mb-1">Chế độ EQ Micro của bạn (chỉ xử lý mic gửi đi)</label>
          <select id="pro-mic-dsp" class="w-full bg-[#121113] border border-[#312d36] rounded-xl px-3 py-2 text-xs text-white outline-none">
            <option value="natural">Tự nhiên (Gốc - an toàn nhất)</option>
            <option value="radio">Ấm áp Radio (Dễ nghe ban đêm)</option>
            <option value="podcast">Trong trẻo Podcast (Rõ lời)</option>
            <option value="hum">Lọc ù quạt / máy lạnh (110Hz)</option>
          </select>
        </div>
        <div>
          <div class="flex justify-between text-xs mb-1">
            <span class="text-[#a69fb0]">Khuếch đại Mic Boost</span>
            <span id="pro-val-micboost" class="text-white tabular">100%</span>
          </div>
          <input type="range" id="pro-mic-boost" min="50" max="200" value="100" class="w-full" />
        </div>
        <label class="inline-flex items-center gap-2 text-xs text-[#f5f3f7] cursor-pointer">
          <input type="checkbox" id="pro-mic-limiter" checked class="accent-[#22c55e] w-4 h-4" />
          <span>Giới hạn chống vỡ tiếng (Limiter)</span>
        </label>
      </div>

      <!-- Broker & Custom TURN -->
      <div class="space-y-2.5">
        <h3 class="t-body font-bold text-white">🌐 Máy chủ Tín hiệu & TURN riêng</h3>
        <div class="flex items-center justify-between gap-2 text-xs">
          <span class="text-[#a69fb0]">WSS hiện tại: <strong id="pro-broker-name" class="text-white">--</strong></span>
          <button type="button" id="pro-btn-switch-broker" class="btn-interactive px-2.5 py-1 rounded-lg bg-[#242128] hover:bg-[#312d36] text-white border border-[#312d36]">Đổi máy chủ</button>
        </div>
        <input type="text" id="pro-turn-url" placeholder="turn:domain:3478 (Tùy chọn)" class="w-full bg-[#121113] border border-[#312d36] rounded-lg px-3 py-1.5 text-xs text-white outline-none" />
        <div class="grid grid-cols-2 gap-1.5">
          <input type="text" id="pro-turn-user" placeholder="Username" class="bg-[#121113] border border-[#312d36] rounded-lg px-2.5 py-1.5 text-xs text-white outline-none" />
          <input type="password" id="pro-turn-cred" placeholder="Credential" class="bg-[#121113] border border-[#312d36] rounded-lg px-2.5 py-1.5 text-xs text-white outline-none" />
        </div>
        <button type="button" id="pro-btn-save-turn" class="btn-interactive w-full py-1.5 rounded-lg bg-[#242128] hover:bg-[#312d36] text-xs font-semibold text-white border border-[#312d36]">Lưu & Đồng bộ TURN riêng</button>
      </div>

      <!-- PIN Lock & Reset -->
      <div class="space-y-3">
        <h3 class="t-body font-bold text-white">🔒 Khóa phòng PIN 4 số & Quản lý</h3>
        <div class="flex gap-2">
          <input type="text" id="pro-set-pin" maxlength="4" inputmode="numeric" placeholder="VD: 2909" class="flex-1 bg-[#121113] border border-[#312d36] rounded-xl px-3 py-2 text-xs text-white outline-none" />
          <button type="button" id="pro-btn-save-pin" class="btn-interactive px-3 py-2 rounded-xl bg-[#f4647b] text-white text-xs font-semibold">Đặt PIN</button>
        </div>
        <p class="text-[11px] text-[#a69fb0]">Để trống rồi bấm Đặt PIN để tắt khóa phòng.</p>
        <div class="flex gap-2 pt-1">
          <button type="button" id="pro-btn-clear-chat" class="btn-interactive flex-1 py-1.5 rounded-lg bg-[#242128] hover:bg-[#312d36] text-xs text-[#f5f3f7] border border-[#312d36]">Xóa chat</button>
          <button type="button" id="pro-btn-reset-prefs" class="btn-interactive flex-1 py-1.5 rounded-lg bg-[#ef4444]/20 hover:bg-[#ef4444]/30 text-xs text-[#fca5a5] border border-[#ef4444]/30">Reset cài đặt</button>
        </div>
      </div>
    `;
    devGrid.appendChild(card);

    const dspEl = document.getElementById('pro-mic-dsp');
    const boostEl = document.getElementById('pro-mic-boost');
    const limEl = document.getElementById('pro-mic-limiter');
    dspEl.value = proState.micDspPreset;
    boostEl.value = proState.micBoostPct;
    document.getElementById('pro-val-micboost').textContent = `${proState.micBoostPct}%`;
    limEl.checked = proState.micLimiter;

    const syncDsp = () => {
      proState.micDspPreset = dspEl.value;
      proState.micBoostPct = Number(boostEl.value);
      proState.micLimiter = limEl.checked;
      document.getElementById('pro-val-micboost').textContent = `${proState.micBoostPct}%`;
      saveProData();
      applyLocalMicDsp();
    };
    dspEl.addEventListener('change', syncDsp);
    boostEl.addEventListener('input', () => { document.getElementById('pro-val-micboost').textContent = `${boostEl.value}%`; });
    boostEl.addEventListener('change', syncDsp);
    limEl.addEventListener('change', syncDsp);

    const bName = document.getElementById('pro-broker-name');
    if (bName) bName.textContent = App.getMqttBrokerName();
    document.getElementById('pro-btn-switch-broker')?.addEventListener('click', () => {
      const nextIdx = (App.getMqttBrokerIdx() + 1) % App.MQTT_BROKERS.length;
      App.initPeer(nextIdx);
      if (bName) bName.textContent = App.getMqttBrokerName();
      App.showToast(`Đã chuyển máy chủ tín hiệu sang: ${App.getMqttBrokerName()}`, 'info');
    });

    if (customTurn) {
      document.getElementById('pro-turn-url').value = customTurn.urls || '';
      document.getElementById('pro-turn-user').value = customTurn.username || '';
      document.getElementById('pro-turn-cred').value = customTurn.credential || '';
    }
    document.getElementById('pro-btn-save-turn')?.addEventListener('click', () => {
      const u = document.getElementById('pro-turn-url').value.trim();
      if (!u) {
        customTurn = null;
        localStorage.removeItem(CUSTOM_TURN_KEY);
        App.showToast('Đã xóa Custom TURN riêng.', 'info');
        return;
      }
      customTurn = {
        urls: u,
        username: document.getElementById('pro-turn-user').value.trim(),
        credential: document.getElementById('pro-turn-cred').value.trim()
      };
      localStorage.setItem(CUSTOM_TURN_KEY, JSON.stringify(customTurn));
      App.sendSignal({ type: 'pro-turn-sync', turn: customTurn });
      App.showToast('Đã lưu & đồng bộ TURN riêng cho cuộc gọi/stream kế tiếp!', 'success');
    });

    document.getElementById('pro-set-pin').value = proState.roomPin || '';
    document.getElementById('pro-btn-save-pin')?.addEventListener('click', () => {
      const v = document.getElementById('pro-set-pin').value.trim().replace(/\D/g, '').slice(0, 4);
      proState.roomPin = v;
      saveProData();
      App.sendSignal({ type: 'pro-pin-sync', pin: v });
      App.showToast(v ? `Đã đặt khóa phòng PIN: ${v}` : 'Đã tắt khóa phòng PIN.', 'success');
    });
    document.getElementById('pro-btn-clear-chat')?.addEventListener('click', () => {
      const box = document.getElementById('chat-messages');
      if (box) box.innerHTML = '';
      App.appendSystemMessage('Đã xóa sạch lịch sử chat tạm trên màn hình.');
    });
    document.getElementById('pro-btn-reset-prefs')?.addEventListener('click', () => {
      if (!confirm('Đặt lại toàn bộ cài đặt Pro về mặc định?')) return;
      localStorage.removeItem(PRO_PREFS_KEY);
      window.location.reload();
    });
  }

  function wireProPanelEvents() {
    document.getElementById('pro-btn-shortcuts')?.addEventListener('click', () => {
      const m = document.getElementById('pro-shortcuts-modal');
      m.classList.remove('hidden'); m.classList.add('flex');
    });
    document.querySelectorAll('[data-pro-theme]').forEach(btn => {
      btn.addEventListener('click', () => applyTheme(btn.dataset.proTheme, true));
    });
    const codecEl = document.getElementById('pro-select-codec');
    if (codecEl) {
      codecEl.value = proState.codec;
      codecEl.addEventListener('change', () => {
        proState.codec = codecEl.value;
        saveProData();
        App.showToast(`Đã chọn codec ưu tiên: ${codecEl.value.toUpperCase()} (áp dụng khi phát lại).`, 'info');
      });
    }
    const brEl = document.getElementById('pro-bitrate');
    const brVal = document.getElementById('pro-val-bitrate');
    if (brEl && brVal) {
      brEl.value = proState.customBitrateMbps;
      brVal.textContent = proState.customBitrateMbps > 0 ? `${proState.customBitrateMbps} Mbps` : 'Auto';
      brEl.addEventListener('input', () => {
        const v = Number(brEl.value);
        brVal.textContent = v > 0 ? `${v} Mbps` : 'Auto';
      });
      brEl.addEventListener('change', () => {
        proState.customBitrateMbps = Number(brEl.value);
        saveProData();
        const pc = App.getScreenPC();
        if (pc) App.tuneScreenSenderBitrate(pc);
        App.showToast(proState.customBitrateMbps > 0 ? `Đã đặt trần Bitrate: ${proState.customBitrateMbps} Mbps` : 'Bitrate về chế độ Tự động', 'success');
      });
    }
    document.querySelectorAll('[data-pic-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.picPreset;
        const p = PICTURE_PRESETS[id] || PICTURE_PRESETS.normal;
        proState.picture = { preset: id, b: p.b, c: p.c, s: p.s };
        applyPictureFilters();
        saveProData();
        App.sendSignal({ type: 'pro-picture-sync', picture: proState.picture });
      });
    });
    ['pro-bright', 'pro-contrast', 'pro-sat'].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', () => {
        proState.picture = {
          preset: 'custom',
          b: Number(document.getElementById('pro-bright').value),
          c: Number(document.getElementById('pro-contrast').value),
          s: Number(document.getElementById('pro-sat').value)
        };
        applyPictureFilters();
      });
      el.addEventListener('change', () => {
        saveProData();
        App.sendSignal({ type: 'pro-picture-sync', picture: proState.picture });
      });
    });
    document.querySelectorAll('[data-zoom-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        proState.zoomMode = btn.dataset.zoomMode;
        proState.pinchScale = 1;
        applyZoomMode();
      });
    });
    document.getElementById('pro-btn-rotate')?.addEventListener('click', () => {
      proState.rotateDeg = (proState.rotateDeg + 90) % 360;
      applyZoomMode();
      App.showToast(proState.rotateDeg ? `Đã xoay khung stream ${proState.rotateDeg}°.` : 'Đã trả khung stream về góc gốc 0°.', 'info');
    });
    // Drag-and-drop local movie (.mp4/.webm/.mkv) directly onto cinema viewport
    const stageEl = document.getElementById('cinema-container');
    if (stageEl) {
      stageEl.addEventListener('dragover', (e) => {
        if (App.state.role === 'host') { e.preventDefault(); stageEl.classList.add('ring-2', 'ring-[#f4647b]'); }
      });
      stageEl.addEventListener('dragleave', () => stageEl.classList.remove('ring-2', 'ring-[#f4647b]'));
      stageEl.addEventListener('drop', (e) => {
        stageEl.classList.remove('ring-2', 'ring-[#f4647b]');
        if (App.state.role !== 'host') return;
        const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        if (f && f.type && f.type.startsWith('video/')) {
          e.preventDefault();
          loadLocalCinemaFile(f);
        }
      });
    }
    const laserBtn = document.getElementById('pro-btn-laser');
    laserBtn?.addEventListener('click', () => {
      proState.laserEnabled = !proState.laserEnabled;
      document.getElementById('cinema-container')?.classList.toggle('laser-active', proState.laserEnabled);
      laserBtn.className = proState.laserEnabled
        ? 'btn-interactive flex-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#f4647b] text-white'
        : 'btn-interactive flex-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#121113] text-[#f5f3f7] border border-[#312d36]';
      App.showToast(proState.laserEnabled ? 'Đã bật Trỏ Laser — di chuột/chạm để vẽ chỉ điểm!' : 'Đã tắt Trỏ Laser.', 'info');
    });
    const dmBtn = document.getElementById('pro-btn-danmaku');
    const syncDmBtn = () => {
      if (!dmBtn) return;
      dmBtn.textContent = proState.danmakuEnabled ? '💬 Chữ bay: Bật' : '💬 Chữ bay: Tắt';
      dmBtn.className = proState.danmakuEnabled
        ? 'btn-interactive flex-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#f4647b]/20 text-[#f4647b] border border-[#f4647b]/40'
        : 'btn-interactive flex-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#121113] text-[#a69fb0] border border-[#312d36]';
    };
    syncDmBtn();
    dmBtn?.addEventListener('click', () => {
      proState.danmakuEnabled = !proState.danmakuEnabled;
      saveProData();
      syncDmBtn();
    });
    document.getElementById('pro-btn-record')?.addEventListener('click', toggleRecording);
    document.querySelectorAll('[data-scene-id]').forEach(btn => {
      btn.addEventListener('click', () => applySceneOverlay(btn.dataset.sceneId, true));
    });

    document.getElementById('pro-local-file')?.addEventListener('change', (e) => {
      const f = e.target.files && e.target.files[0];
      if (f) loadLocalCinemaFile(f);
    });
    document.getElementById('pro-local-play')?.addEventListener('click', startLocalCinemaBroadcast);
    document.getElementById('pro-local-pause')?.addEventListener('click', () => {
      if (localCinemaEl) {
        if (localCinemaEl.paused) localCinemaEl.play().catch(() => {});
        else localCinemaEl.pause();
      }
    });
    document.getElementById('pro-local-seek')?.addEventListener('change', (e) => {
      if (localCinemaEl && isFinite(localCinemaEl.duration)) {
        localCinemaEl.currentTime = Number(e.target.value);
      }
    });

    const abrEl = document.getElementById('pro-toggle-abr');
    if (abrEl) {
      abrEl.checked = proState.abrEnabled;
      abrEl.addEventListener('change', () => {
        proState.abrEnabled = abrEl.checked;
        if (!proState.abrEnabled) proState.abrFactor = 1.0;
        saveProData();
      });
    }
    const dsBtn = document.getElementById('pro-btn-datasaver');
    dsBtn?.addEventListener('click', () => {
      proState.dataSaver = !proState.dataSaver;
      const qEl = document.getElementById('select-quality');
      if (proState.dataSaver) {
        if (qEl) { qEl.value = '720p30'; qEl.dispatchEvent(new Event('change')); }
        proState.customBitrateMbps = 1;
        dsBtn.className = 'btn-interactive px-2 py-0.5 rounded-lg text-[11px] font-semibold bg-[#22c55e] text-[#121113]';
        App.showToast('Đã bật Tiết kiệm 4G (720p30 · ~1.5 Mbps).', 'success');
      } else {
        proState.customBitrateMbps = 0;
        dsBtn.className = 'btn-interactive px-2 py-0.5 rounded-lg text-[11px] bg-[#121113] text-[#a69fb0] border border-[#312d36]';
        App.showToast('Đã tắt chế độ Tiết kiệm 4G.', 'info');
      }
      const pc = App.getScreenPC();
      if (pc) App.tuneScreenSenderBitrate(pc);
    });
    document.getElementById('pro-btn-nettest')?.addEventListener('click', runNetworkSelfTest);

    // Extra keyboard shortcuts (M, F, L, H, Alt+1..4)
    window.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT')) return;
      if (e.altKey && ['1', '2', '3', '4'].includes(e.key) && App.state.role === 'host') {
        e.preventDefault();
        const sc = SCENES[Number(e.key) - 1];
        if (sc) applySceneOverlay(sc.id, true);
        return;
      }
      const k = e.key.toLowerCase();
      if (k === 'm') App.setMicState(!App.state.micOn);
      else if (k === 'f') document.getElementById('btn-fullscreen')?.click();
      else if (k === 'l') document.getElementById('btn-dim-lights')?.click();
      else if (k === 'h') document.getElementById('btn-nudge')?.click();
    });
  }

  // ==================== UPGRADED 600-FEATURE ROADMAP (PAGINATED) ====================
  function upgradeRoadmapTab() {
    const view = document.getElementById('view-roadmap');
    if (!view) return;
    const h2 = view.querySelector('h2');
    if (h2) h2.textContent = '600 tính năng đỉnh cao (100 Cốt lõi + 500 Tối ưu Pro)';
    const sub = h2?.nextElementSibling;
    if (sub) sub.textContent = 'Hình ảnh Ultra-HD, âm thanh Studio 2 chiều, ổn định mạng ABR/Relay, UX đôi lứa, OBS Studio, đa màn hình & tối ưu iOS Safari.';

    const search = document.getElementById('roadmap-search');
    if (search) search.placeholder = 'Tìm trong 600 tính năng...';

    const catSel = document.getElementById('roadmap-cat-filter');
    if (catSel) {
      const counts = {};
      allFeatures.forEach(f => { counts[f.cat] = (counts[f.cat] || 0) + 1; });
      const oldLabels = [
        ['stream', 'Cốt lõi · Stream Phim & Game'],
        ['audio', 'Cốt lõi · Âm thanh & Giọng'],
        ['call', 'Cốt lõi · Video Call & Camera'],
        ['device', 'Cốt lõi · Thiết bị & Chuông'],
        ['presence', 'Cốt lõi · Online & Thông báo'],
        ['couple', 'Cốt lõi · Tương tác Đôi lứa'],
        ['studio', 'Cốt lõi · Studio OBS'],
        ['pwa', 'Cốt lõi · iOS Safari PWA'],
        ['network', 'Cốt lõi · Hạ tầng Mạng'],
        ['security', 'Cốt lõi · Riêng tư & Bảo mật']
      ];
      catSel.innerHTML = `<option value="all">Tất cả nhóm (${allFeatures.length})</option>` +
        PRO_CATEGORIES.map(c => `<option value="${c.id}">Pro · ${c.label} (${counts[c.id] || 0})</option>`).join('') +
        oldLabels.map(([id, lbl]) => `<option value="${id}">${lbl} (${counts[id] || 0})</option>`).join('');
      catSel.addEventListener('change', () => { proState.roadmapPage = 1; renderRoadmap(); });
    }

    if (search && !document.getElementById('roadmap-status-filter')) {
      const sf = document.createElement('select');
      sf.id = 'roadmap-status-filter';
      sf.className = 'bg-[#121113] border border-[#312d36] rounded-xl px-3 py-2 t-sm text-white focus:border-[#f4647b] outline-none';
      sf.innerHTML = `
        <option value="all">Mọi trạng thái</option>
        <option value="built">Đang hoạt động</option>
        <option value="ext">Tùy chọn mở rộng</option>
      `;
      sf.addEventListener('change', () => {
        proState.roadmapStatusFilter = sf.value;
        proState.roadmapPage = 1;
        renderRoadmap();
      });
      search.parentElement.appendChild(sf);
      search.addEventListener('input', () => { proState.roadmapPage = 1; });
    }

    if (!document.getElementById('roadmap-load-more-wrap')) {
      const wrap = document.createElement('div');
      wrap.id = 'roadmap-load-more-wrap';
      wrap.className = 'mt-4 flex justify-center';
      wrap.innerHTML = `<button type="button" id="btn-roadmap-more" class="hidden btn-interactive px-5 py-2.5 rounded-xl bg-[#242128] hover:bg-[#312d36] text-white font-semibold t-sm border border-[#312d36]">Xem thêm</button>`;
      document.getElementById('roadmap-grid')?.after(wrap);
      document.getElementById('btn-roadmap-more')?.addEventListener('click', () => {
        proState.roadmapPage++;
        renderRoadmap();
      });
    }
  }

  function renderRoadmap() {
    const grid = document.getElementById('roadmap-grid');
    if (!grid || !App) return;
    const search = (document.getElementById('roadmap-search')?.value || '').trim().toLowerCase();
    const cat = document.getElementById('roadmap-cat-filter')?.value || 'all';
    const status = proState.roadmapStatusFilter || 'all';

    const filtered = allFeatures.filter(f => {
      if (cat !== 'all' && f.cat !== cat) return false;
      if (status === 'built' && !App.state.checkedFeatures[f.id]) return false;
      if (status === 'ext' && App.state.checkedFeatures[f.id]) return false;
      if (search && !f.title.toLowerCase().includes(search)) return false;
      return true;
    });

    const totalAll = allFeatures.length;
    const doneCount = allFeatures.filter(f => App.state.checkedFeatures[f.id]).length;
    const pct = totalAll > 0 ? Math.round((doneCount / totalAll) * 100) : 0;
    const pt = document.getElementById('roadmap-progress-text');
    const pb = document.getElementById('roadmap-progress-bar');
    if (pt) pt.textContent = `${doneCount} / ${totalAll} (${pct}%)`;
    if (pb) pb.style.width = `${pct}%`;

    const limit = proState.roadmapPage * 60;
    const visible = filtered.slice(0, limit);
    grid.innerHTML = visible.map(f => {
      const checked = !!App.state.checkedFeatures[f.id];
      const badge = checked
        ? '<span class="ml-1.5 inline-block px-1.5 py-0.5 rounded bg-[#22c55e]/15 text-[#22c55e] text-[10px] font-semibold">Sẵn sàng</span>'
        : '';
      return `
        <label class="flex items-start gap-2.5 p-3 rounded-xl bg-[#121113] border ${checked ? 'border-[#22c55e]/35' : 'border-[#312d36]'} cursor-pointer hover:border-[#4b4554]">
          <input type="checkbox" data-fid="${f.id}" ${checked ? 'checked' : ''} class="mt-0.5 accent-[#f4647b] w-4 h-4 shrink-0" />
          <div class="min-w-0">
            <div class="t-sm leading-snug ${checked ? 'text-white' : 'text-[#d4cedb]'}">
              <span class="text-[#f4647b] font-bold tabular mr-1">#${f.id}</span>${f.title}${badge}
            </div>
          </div>
        </label>
      `;
    }).join('');

    grid.querySelectorAll('input[type="checkbox"]').forEach(cb => {
      cb.addEventListener('change', () => {
        App.state.checkedFeatures[Number(cb.dataset.fid)] = cb.checked;
        App.saveState();
        renderRoadmap();
      });
    });

    const moreBtn = document.getElementById('btn-roadmap-more');
    if (moreBtn) {
      if (filtered.length > limit) {
        moreBtn.classList.remove('hidden');
        moreBtn.textContent = `Xem thêm (${filtered.length - limit} tính năng nữa)`;
      } else {
        moreBtn.classList.add('hidden');
      }
    }
  }

  // ==================== PUBLIC HOOKS CALLED BY INDEX.HTML ====================
  window.DoiTaPro = {
    getCustomTurn: () => customTurn,
    getPreferredCodec: () => proState.codec,
    getTargetBitrateBps: (defaultBps) => {
      const base = proState.customBitrateMbps > 0 ? proState.customBitrateMbps * 1000000 : defaultBps;
      return Math.max(500000, Math.round(base * (proState.abrEnabled ? proState.abrFactor : 1.0)));
    },
    renderRoadmap,
    onChat: (sender, text, isSelf) => spawnDanmaku(text, sender, isSelf),
    onMicTrackChanged: (newTrack) => {
      micRawAudioTrack = newTrack;
      if (proState.micDspPreset !== 'natural' || proState.micBoostPct !== 100) {
        applyLocalMicDsp();
      }
    },
    onStats: (st) => {
      proState.lastStats = st;
      proState.sparkPoints.push({ mbps: st.mbps || 0, rtt: st.rttMs || 0 });
      if (proState.sparkPoints.length > 32) proState.sparkPoints.shift();
      drawSparkline();
      const sum = document.getElementById('pro-net-summary');
      if (sum) {
        const lossStr = (st.lossPct || 0).toFixed(1);
        const iceStr = st.candidateType ? st.candidateType.toUpperCase() : '--';
        sum.textContent = `Loss: ${lossStr}% · ICE: ${iceStr}`;
      }
      // ABR Auto-Pilot (Sender only)
      if (st.isSender && proState.abrEnabled && App.state.isStreaming) {
        const pc = App.getScreenPC();
        if (st.lossPct > 4 || (st.rttMs !== null && st.rttMs > 250)) {
          proState.abrGoodTicks = 0;
          if (proState.abrFactor > 0.5) {
            proState.abrFactor = Math.max(0.5, proState.abrFactor * 0.72);
            if (pc) App.tuneScreenSenderBitrate(pc);
          }
        } else {
          proState.abrGoodTicks++;
          if (proState.abrGoodTicks >= 6 && proState.abrFactor < 1.0) {
            proState.abrGoodTicks = 0;
            proState.abrFactor = Math.min(1.0, proState.abrFactor + 0.15);
            if (pc) App.tuneScreenSenderBitrate(pc);
          }
        }
      }
    },
    onSignal: (msg) => {
      if (!msg || !msg.type) return;
      switch (msg.type) {
        case 'pro-ping':
          App.sendSignal({ type: 'pro-pong', ts: msg.ts });
          break;
        case 'pro-pong':
          if (netTestPendingTs > 0 && msg.ts === netTestPendingTs) {
            const rtt = Date.now() - msg.ts;
            netTestPendingTs = 0;
            const grade = rtt < 80 ? 'Xuất sắc' : (rtt < 180 ? 'Tốt' : (rtt < 320 ? 'Trung bình' : 'Yếu'));
            const st = proState.lastStats;
            const ice = st && st.candidateType ? ` · ICE ${st.candidateType}` : '';
            const out = document.getElementById('pro-net-test-result');
            if (out) out.textContent = `Độ trễ tín hiệu: ${rtt} ms (${grade}) · ${App.getMqttBrokerName()}${ice}`;
          }
          break;
        case 'pro-laser':
          addLaserPoint(msg.x, msg.y, msg.color, msg.start);
          break;
        case 'pro-scene':
          if (msg.sceneId) applySceneOverlay(msg.sceneId, false);
          break;
        case 'pro-soundboard':
          if (msg.id) playSoundEffect(msg.id, false);
          break;
        case 'pro-picture-sync':
          if (msg.picture) {
            proState.picture = { ...proState.picture, ...msg.picture };
            applyPictureFilters();
          }
          break;
        case 'pro-theme-sync':
          if (msg.theme && THEMES[msg.theme]) applyTheme(msg.theme, false);
          break;
        case 'pro-love-sync':
          if (typeof msg.loveStartDate === 'string') {
            proState.loveStartDate = msg.loveStartDate;
            const ld = document.getElementById('pro-love-date');
            if (ld) ld.value = msg.loveStartDate;
            renderLoveDays();
          }
          break;
        case 'pro-poll-sync':
          if (msg.poll && Array.isArray(msg.poll.options)) {
            proState.poll = { ...msg.poll, myVote: proState.poll.myVote };
            saveProData();
            renderPollUI();
          }
          break;
        case 'pro-pin-sync':
          if (typeof msg.pin === 'string') {
            proState.roomPin = msg.pin;
            proState.pinUnlocked = false;
            saveProData();
            enforcePinIfNeeded();
          }
          break;
        case 'pro-turn-sync':
          if (msg.turn && msg.turn.urls) {
            customTurn = msg.turn;
            localStorage.setItem(CUSTOM_TURN_KEY, JSON.stringify(customTurn));
          }
          break;
        case 'who-is-there':
          if (App.state.role === 'host') {
            setTimeout(() => {
              if (proState.roomPin) App.sendSignal({ type: 'pro-pin-sync', pin: proState.roomPin });
              if (proState.loveStartDate) App.sendSignal({ type: 'pro-love-sync', loveStartDate: proState.loveStartDate });
              if (proState.currentScene !== 'live') App.sendSignal({ type: 'pro-scene', sceneId: proState.currentScene });
              App.sendSignal({ type: 'pro-picture-sync', picture: proState.picture });
            }, 300);
          }
          break;
      }
    }
  };

  function boot() {
    App = window.DoiTaApp;
    if (!App) return;
    loadProData();
    injectStyles();
    applyTheme(proState.theme, false);

    // Combine 100 core + 500 Pro features into one catalog
    allFeatures = App.FEATURES_100.concat(FEATURES_500);
    allFeatures.forEach(f => {
      if (typeof App.state.checkedFeatures[f.id] === 'undefined') {
        App.state.checkedFeatures[f.id] = !!f.built;
      }
    });

    injectModalsAndOverlays();
    injectProControlPanels();
    injectExtrasSubtab();
    injectTab2ProCards();
    upgradeRoadmapTab();
    wireLaserEvents();
    wirePinchToZoom();
    startPartnerSpeakingMonitor();
    enforcePinIfNeeded();
    renderRoadmap();

    // Refresh role-specific studio visibility on live role toggle
    const syncRoleUi = () => {
      const box = document.getElementById('pro-host-studio-box');
      if (box) box.classList.toggle('hidden', App.state.role === 'viewer');
      enforcePinIfNeeded();
    };
    syncRoleUi();
    document.querySelectorAll('.role-btn, .role-btn-mobile').forEach(btn => {
      btn.addEventListener('click', () => setTimeout(syncRoleUi, 50));
    });
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', () => setTimeout(boot, 0));
  } else {
    setTimeout(boot, 0);
  }
})();
