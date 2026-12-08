# MATHDUO — Trợ lý Dạy Toán THPT bằng Tiếng Anh (GDPT 2018)

Ứng dụng web hỗ trợ giáo viên Toán THPT giảng dạy bằng Tiếng Anh (13 phân hệ: Dịch nhanh trên lớp, Tiếng Anh lớp học, Luyện phát âm, Đọc công thức Toán KaTeX, Soạn giáo án song ngữ, Diễn giải 3 mức, Tạo bài tập/đề thi, Tạo 9 slide PowerPoint `.pptx`, Từ điển Toán học, Hội thoại AI, Thư viện Tổ chuyên môn, Lộ trình 12 tuần và Cài đặt AI).

## 1. Chạy thử trên máy (Local)
Chỉ cần Python 3 (không cần Node.js):
```bash
python server.py
```
Sau đó mở trình duyệt tại `http://127.0.0.1:4173/`.

## 2. Đưa lên GitHub (`https://github.com/Nn6899`)
1. Tạo repository mới trên GitHub tại `https://github.com/Nn6899` (ví dụ: `mathduo-app`).
2. Tải toàn bộ thư mục `cover_app` lên repository đó (qua GitHub Web Upload hoặc `git push`).

## 3. Deploy lên Vercel (`https://vercel.com/nay20`)
1. Đăng nhập Vercel tại `https://vercel.com/nay20`.
2. Chọn **Add New → Project** → chọn repository vừa đẩy trên GitHub `Nn6899`.
3. Giữ nguyên cấu hình mặc định (**Framework Preset: Other**) và bấm **Deploy** (`vercel.json` và `api/ai.js` đã được cấu hình sẵn).
