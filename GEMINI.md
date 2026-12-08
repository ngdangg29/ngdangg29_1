# Bàn giao phát triển app "Nhà Của Đôi Ta" (cho Gemini)

Từ ngày 08/12/2026, chủ kho chuyển quyền phát triển app sang Gemini. Tệp này là bối cảnh để tiếp tục công việc. Bản đã bàn giao là **4.40.0**, có 435 trò chơi.

## 1. Quy ước làm việc
- Trả lời chủ kho bằng tiếng Việt, gọi là "đồng chí", xưng "tôi"; ngắn gọn, đánh số mục.
- GitHub Pages lấy từ nhánh `main`. App cài trên máy (PWA) tự nhận bản mới qua `version.json` và `sw.js`.
- Mỗi lần sửa:
  1. Nâng `APP_VERSION` trong `love/js/sys.js`, ví dụ `'4.41.0'`.
  2. Cập nhật `RELEASE` trong `love/js/roadmap.js` (mục "Có gì mới").
  3. Chạy `cd love && python3 build.py`. Lệnh này sinh `index.html`, `version.json`, `sw.js`; không sửa tay ba tệp đó.
  4. Kiểm thử: `cd love && node tests/smoke.js`. Kết quả phải không có "Lỗi trang".
  5. Commit, rồi đẩy lên `main`.
- Khi kiểm thử bằng trình duyệt **luôn chặn Firebase**: `route(/googleapis|gstatic|firebase|jsdelivr/, abort)`. Nếu không chặn, bản thử sẽ ghi vào dữ liệu thật của hai người.
- Không dùng tên trò chơi có thương hiệu. Âm nhạc chỉ dùng giai điệu tự soạn hoặc phạm vi công cộng.

## 2. Cấu trúc
| Đường dẫn | Vai trò |
|---|---|
| `love/app.html` | Khung trang, gồm danh sách thẻ `<script src="js/…">` theo đúng thứ tự nạp. Tệp mới thêm vào đây. |
| `love/js/*.js` (127 tệp) | Mã thuần JS, không có bundler. Tệp đặt tên theo phiên bản (`ar440.js`, `life440.js`…). Tệp sau thường bọc (wrap) hàm của tệp trước. |
| `love/css/app.css` | Toàn bộ giao diện; khối mới nối vào cuối. |
| `love/docs/` | Danh sách ý tưởng và tiến độ (xem mục 4). |
| `love/ROADMAP.md`, `love/js/roadmap.js` | Lộ trình, ghi chú phát hành. |

## 3. Kiến trúc chính
- **Dữ liệu chung:** `S.state` và `setState(patch)` (gộp sâu, ghi vào Firestore `couples/{mã}/…`). Xoá phần tử trong map bằng `{del:1}`. `S.me` là `'A'` hoặc `'B'`; `partner()`, `nm()`, `uid()`.
- **Tiện ích:** `openSheet`, `toast`, `sendNote(text)`, `notify(title,body)`, `searchIndex` (ô 🔍), `hud('more')` (menu ⋯).
- **Đấu trường trò chơi** (`arena419.js`):
  - Đăng ký trò bằng `arReg`, danh sách nằm trong `ARG`.
  - Mỗi trò có `g.act(s,a,who)`, trả về trạng thái mới, và `g.view(el,s,me,p)` để vẽ giao diện.
  - Điều khiển ván: `arStart`, `arApply`, `arDone`; đồng bộ qua `arTx`/`arRx`.
  - Trò đố vui dạng đua: `race38` / `qa38`.
- **Thêm trên đấu trường** (`ar440.js`): chơi với máy (`ar4Best`), đi lại, xin hoà, biểu cảm, hình phạt, bộ âm thanh.
- **Âm thanh:** `actx()`, `tone`, `noise`, `chirp`. Nhạc trò chơi `GM9` và bộ trộn `openMx9` nằm trong `snd439.js`.
- **Cuộc gọi:** `cinema413.js` (đối tượng `CL`, WebRTC), `av415.js` (Opus, bitrate), `snd439.js` (xử lý micro, đổi giọng, đo chất lượng).
- **Đời sống đôi** (`life440.js`):
  - Hẹn giờ gọi: `cs440`.
  - Chi tiêu chung: `ex440`.
  - Thử thách 21 ngày: `ch440`.
  - Âm thanh ru ngủ: `SL4`.
  - Ngủ cùng qua cuộc gọi: `sleep4`.

## 4. Việc còn dở
- **85 ý tưởng đã chọn:** `love/docs/100-y-tuong-moi.md`. Đã xong 21; các ý ⏳ là việc cần làm, làm xen kẽ mỗi bản. Dự kiến cho 4.41:
  - hai người cùng phe đấu với máy
  - mời chơi qua thông báo
  - mùa giải tháng
  - phụ đề khi gọi
  - lịch hẹn chung
  - danh sách việc chung
  - thư tay hoạt hình
  - sắp xếp màn hình chính
- **Kho trò chơi:** từ 435 lên 500, xem `love/docs/1000-tro-choi.md`.
- **Tối ưu sảnh trò chơi:** 50 tính năng, gồm yêu thích, chơi gần đây, bộ lọc, vẽ chậm (lazy render), đồng hồ lượt, đấu lại, thống kê/Elo, thành tích…

## 5. Lưu ý
- Có tệp rác `love/undefined` từ trước; có thể xoá.
- Chưa kiểm thử trên hai điện thoại thật: cuộc gọi, đồng bộ chi tiêu và thử thách 21 ngày.
- Bản Artifact trên claude.ai thuộc tài khoản Claude và không còn được cập nhật. Bản chính thức là GitHub Pages.
