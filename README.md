# Portfolio Nguyễn Văn Thắng

Portfolio cá nhân viết bằng Next.js App Router. Thiết kế gốc từ [v4 của Brittany Chiang](https://github.com/bchiang7/v4). Xem [LICENSE](./LICENSE).

## Phát triển

Sử dụng Node.js 20.9 trở lên.

```sh
npm ci
npm run dev
```

Mở [localhost:3000](http://localhost:3000).

## Build và triển khai

```sh
npm run build
npm start
```

Triển khai thư mục `out/` lên static hosting với directory indexes và dùng `404.html` cho URL không tồn tại. Đặt `SITE_URL` khi build để thêm URL canonical và sitemap theo tên miền triển khai.

Service worker của bản production lưu các trang và tài nguyên đã truy cập. Trên HTTPS hoặc localhost, người dùng có thể tải lại trang đã lưu khi mất mạng.

## Nội dung

- `src/config.js` chứa thông tin hồ sơ, liên hệ và điều hướng.
- `content/experience/` chứa kinh nghiệm làm việc dưới dạng Markdown.
- Phần giới thiệu, kỹ năng và học vấn nằm trong mục About Me. Nút CV liên kết đến `public/resume.pdf`.
- Ảnh About Me, liên kết mạng xã hội, dự án, Archive và Pensieve dùng dữ liệu mẫu của v4. Có thể thay dự án trong `content/featured/` và `content/projects/`, hoặc bài viết trong `content/posts/`.
