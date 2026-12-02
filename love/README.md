# Nhà Của Đôi Ta

App đếm ngày yêu nhau cho hai người: biệt thự trang trí có 2 nhân vật tương tác trực tiếp (đi lại, nói chuyện, ôm/hôn/nhảy cùng), thú cưng, cây tình yêu, album ảnh, mini game (caro đôi, ai hiểu ai hơn, lật thẻ, hứng tim…), sổ lời nhắn, ngày quan trọng, bảng duyệt tính năng.

## Tệp
- `app.html` — mã nguồn chính (cũng là bản Artifact trên claude.ai).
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
