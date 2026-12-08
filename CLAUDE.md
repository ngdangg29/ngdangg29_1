# Quy ước làm việc với kho này

> **Từ 08/12/2026 quyền phát triển đã chuyển cho Gemini** (xem `GEMINI.md`). Claude chỉ sửa khi chủ kho yêu cầu trực tiếp; không tự làm tiếp lộ trình, không cập nhật Artifact.

- Mỗi lần sửa xong và kiểm thử đạt: commit, đẩy lên nhánh phát triển **và đẩy thẳng lên `main`** (GitHub Pages lấy từ `main`, app cài trên máy tự nhận bản mới). Không cần hỏi lại chủ kho — đã được cho phép thường trực (03/12/2026).
- Đồng thời cập nhật Artifact "Nhà Của Đôi Ta" (slug e99d4afa-06cb-46a7-b098-cc100c2982bf) bằng các tệp đã sửa; trang chính của Artifact là `love/app.html`.
- Trước khi đẩy: chạy `python3 build.py` trong `love/` (tạo index.html, version.json, sw.js). Nâng `APP_VERSION` trong `love/js/sys.js` khi có thay đổi đáng kể.
- Kiểm thử bằng Playwright qua file://, luôn chặn Firebase để không ghi vào dữ liệu thật.
- Trả lời bằng tiếng Việt, gọi người dùng là "đồng chí", xưng "tôi".
