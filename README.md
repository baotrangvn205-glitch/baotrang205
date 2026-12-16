# Nguyễn Thị Bảo Trang – Portfolio

Portfolio song ngữ (Tiếng Việt / English) xây bằng **Next.js 15 (App Router)**, **Tailwind CSS 4** và **Motion**.

## Lệnh npm

| Lệnh | Việc nó làm |
| --- | --- |
| `npm run dev` | Chạy dev server tại http://localhost:3000 |
| `npm run build` | Build Next.js rồi đóng gói thành Cloudflare Worker (thư mục `.open-next`) |
| `npm run start` | Chạy bản build bằng Node (`next start`), cần chạy `npm run build` trước |
| `npm run preview` | Build rồi chạy thử trong runtime Cloudflare Workers tại http://localhost:8787 |
| `npm run deploy` | Build rồi deploy lên Cloudflare Workers bằng Wrangler |
| `npm run upload` | Build rồi upload một phiên bản mới (không chuyển traffic ngay) |
| `npm run cf-typegen` | Sinh kiểu TypeScript cho các binding Cloudflare |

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

## Deploy lên Cloudflare

Dự án dùng adapter [OpenNext for Cloudflare](https://opennext.js.org/cloudflare). Cấu hình nằm trong `wrangler.jsonc` và `open-next.config.ts`.

**Cách 1: từ máy của bạn**

```bash
npx wrangler login   # đăng nhập Cloudflare một lần
npm run deploy
```

**Cách 2: Cloudflare tự build khi push lên GitHub** (Workers & Pages → Create → Import a repository)

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Biến môi trường khi build: `NEXT_PUBLIC_SITE_URL=https://domain-cua-ban`

Tên Worker là `baotrang205` (trong `wrangler.jsonc`). Nếu đổi tên, nhớ đổi cả `services[0].service` cho khớp.

> Trên Windows, OpenNext chạy ổn định nhất trong WSL. Nếu `npm run build` hoặc `npm run preview` báo lỗi đường dẫn trên Windows, dùng WSL hoặc để Cloudflare build (cách 2).
