# Hướng dẫn dự án HANUI cho Claude

## Quy tắc giao tiếp & làm việc
- Luôn giao tiếp với người dùng bằng **tiếng Việt**.
- Thư mục gốc của app: `d:\Hanui\app\HANUI` (mọi tìm kiếm, chỉnh sửa và lưu trữ liên quan đến app đều thực hiện tại đây).
- **Không** xóa hoặc thay đổi tài khoản GitHub cũ (`ziplylysky-png`) đang lưu trong Windows Credential Manager.

## Cấu trúc các tệp chính
- `index.html`: Giao diện và logic chính của ứng dụng (gồm phần từ vựng, luyện tập, ghép câu `build_sentence`, và tab Đọc hiểu & Đục lỗ tiếng Trung `#revReadingPane`).
- `vocab.js`: Dữ liệu từ vựng. Các mục tiếng Trung có dấu `/` (nhiều từ gộp chung 1 ô) sử dụng trường `extraExamples` để tạo bài ghép câu riêng cho từng từ.
- `reading-zh.js`: Dữ liệu bài đọc hiểu & đục lỗ tiếng Trung (`window.APP_ZH_READING`).

## Quy trình cập nhật & Deploy lên Web / Điện thoại
- App được host miễn phí trên **GitHub Pages**:
  - Link truy cập: `https://hanui-15.github.io/hanui-app/`
  - Repo GitHub: `Hanui-15/hanui-app` (nhánh `main`)
  - Remote `origin` trong `d:\Hanui\app\HANUI` đã được cấu hình sẵn token deploy riêng của repo này.
- Sau khi chỉnh sửa xong, chạy lần lượt các lệnh sau để cập nhật bản mới lên web và điện thoại:
  ```powershell
  git add .
  git commit -m "Cập nhật nội dung app HANUI"
  git push origin main
  ```
- Sau khi push khoảng 1–2 phút, tải lại trang trên máy tính hoặc điện thoại để nhận bản mới.
