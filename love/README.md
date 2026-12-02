# Nhà Của Đôi Ta

App đếm ngày yêu nhau cho hai người: biệt thự trang trí có 2 nhân vật tương tác trực tiếp (đi lại, nói chuyện, ôm/hôn/nhảy cùng), thú cưng, cây tình yêu, album ảnh, mini game (caro đôi, ai hiểu ai hơn, lật thẻ, hứng tim…), sổ lời nhắn, ngày quan trọng, bảng duyệt tính năng.

## Tính năng chính
- Đếm ngày, điểm danh tâm trạng, cột mốc, ngày quan trọng, nút “Nhớ”.
- Biệt thự 4 phòng: mua & sắp xếp nội thất, đổi tường/sàn; **2 nhân vật tương tác trực tiếp** (đi lại, nói, biểu cảm, ôm/hôn/nhảy, ngồi/nằm/chơi đồ vật).
- **Phòng thay đồ**: kiểu áo (cả áo dài, quân phục), màu, mũ, kính, đồ cầm tay, tự thêm bằng emoji, lưu bộ đồ, phối đồ gửi người ấy, chat trong tủ đồ, tên nhân vật, biệt danh (ẩn/hiện).
- **Khung chat** (nút 💬): chữ, ảnh, video, link (thẻ xem trước YouTube/Maps…), tệp; thả cảm xúc, thu hồi, “Đã xem”, số tin chưa đọc. Video/tệp được cắt mảnh lưu trong Firestore (không cần gói Blaze): tối đa 25 MB/tệp với Firebase, 8 MB trong Claude, 1,5 MB khi chỉ lưu trên máy.
- Thú cưng, cây tình yêu, album ảnh, mini game (caro đôi, ai hiểu ai, lật thẻ, hứng tim, câu hỏi, vòng quay hẹn hò), bảng duyệt tính năng.
- **Hầm kho báu** 8 phòng, 16 loại câu đố (3 loại phải hai người phối hợp), kho báu huyền thoại, cuộc săn mới mỗi ngày.
- **Kết nối trực tiếp P2P** (WebRTC) cho độ trễ thấp khi hai người cùng chơi; tự quay về Firebase nếu mạng chặn.
- Dễ dùng cho người mới: link mời vào thẳng, mã QR, hướng dẫn cài app theo iPhone/Android/Zalo, hướng dẫn nhanh, chữ to.

## Tệp
- `app.html` — khung trang (cũng là bản Artifact trên claude.ai); mã nằm trong `js/*.js`, giao diện trong `css/app.css`.
- `index.html` — bản web độc lập, **tự sinh** bằng `python3 build.py`. Không sửa trực tiếp.
- `sw.js`, `manifest.webmanifest`, `icon-*.png` — để cài như app (PWA) và hiện thông báo.

## Ba chế độ lưu dữ liệu (tự nhận)
1. **Trong Claude (Artifact)**: dùng kho dữ liệu chung của Artifact; người kia cần được mời qua Share (Contributor/Editor).
2. **Firebase** (bản web độc lập): hai máy đồng bộ qua Firestore, mời bằng link `#join=…` hoặc mã QR.
3. **Trên máy**: lưu trong trình duyệt (localStorage).

## Bật Firebase (miễn phí, ~5 phút)
1. console.firebase.google.com → Thêm dự án.
2. Build → Firestore Database → Tạo (asia-southeast1).
3. Build → Authentication → bật **Anonymous**.
4. Firestore → Rules:
   ```
   rules_version='2';
   service cloud.firestore {
     match /databases/{d}/documents {
       match /couples/{c}/{p=**} { allow read, write: if request.auth != null; }
     }
   }
   ```
5. Project settings → Web app → sao chép `firebaseConfig` → dán vào app: ⚙️ Cài đặt → "Kết nối & tạo nhà chung".
6. Gửi link mời cho người ấy. Link chứa mã nhà ngẫu nhiên — chỉ gửi cho người ấy.
