# Nguyễn Thị Bảo Trang – Portfolio

Portfolio song ngữ (Tiếng Việt / English) xây bằng **Next.js 15 (App Router)**, **Tailwind CSS 4** và **Motion**.

## Chạy dự án

```bash
npm install
npm run dev      # http://localhost:3000 → tự chuyển sang /vi hoặc /en
npm run build && npm start
```

## Cấu hình

Tạo `.env.local` từ `.env.example` và đặt domain thật của bạn:

```
NEXT_PUBLIC_SITE_URL=https://ten-mien-cua-ban.com
```

Domain này dùng cho canonical URL, hreflang, sitemap, Open Graph và JSON-LD.

## Sửa nội dung

Toàn bộ nội dung nằm trong hai file:

- `src/i18n/dictionaries/vi.ts`: Tiếng Việt
- `src/i18n/dictionaries/en.ts`: English

Ảnh đại diện: `public/images/bao-trang.webp` (và `public/images/og-photo.jpg` cho ảnh chia sẻ mạng xã hội).
File CV để tải: `public/cv/Nguyen-Thi-Bao-Trang-CV.pdf`.

## Tính năng

- **Đa ngôn ngữ:** route `/vi` và `/en`; middleware tự chọn theo cookie hoặc ngôn ngữ trình duyệt.
- **SEO:** metadata theo từng ngôn ngữ, canonical + hreflang, `sitemap.xml`, `robots.txt`, `manifest`, JSON-LD (ProfilePage / Person), ảnh Open Graph tự sinh cho mỗi ngôn ngữ.
- **Responsive:** tối ưu từ 360px đến màn hình lớn, menu toàn màn hình trên mobile.
- **UX & accessibility:** link “bỏ qua đến nội dung”, focus rõ ràng, menu đóng bằng Esc, nút sao chép email, tải CV.
- **Animation:** tên xuất hiện theo chuỗi khi tải trang, khung ảnh dạng “story” (chạm trái/phải để chuyển), timeline kinh nghiệm vẽ theo cuộn trang. Tôn trọng `prefers-reduced-motion`.

## Deploy

Khuyến nghị Vercel: import repo, thêm biến môi trường `NEXT_PUBLIC_SITE_URL`, deploy.
