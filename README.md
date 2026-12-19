# SHB Careers – web portal

Next.js (App Router) + Tailwind CSS implementation of the **“SHB Careers Portal – Redesign directions”** design.

**Hai version trên cùng một app (19/12/2026)** – để so sánh:

- `/v1/...`: bản gốc (màu chủ đạo chàm). `/` và link cũ không có version (vd. `/viec-lam`) chuyển về `/v1`.
- `/v2/...`: Version 2 – màu chủ đạo cam theo app SAHA (tiêu đề chữ tối, footer cam đậm #AC4200 + logo trắng, nút bo 12px).
- Nút **V1 / V2** ở mép trái màn hình chuyển version ngay tại trang đang xem (giữ đường dẫn, bộ lọc và vị trí cuộn).
- Cách làm: mọi route nằm trong `app/[v]`; `<html data-v>` chọn bộ màu trong `globals.css` (mặc định V1, `[data-v="v2"]` ghi đè). Link nội bộ dùng `components/version/vlink.tsx` để giữ version.

**Cập nhật 17/12/2026 – theo design mới nhất:** brand SHB 2026 (màu Cam/Chàm, font SHB Sans + Inter, logo SVG), phong cách "Ấm áp SHB" (header sáng, hero gradient cam với visual cue), trang **Về SHB** mới, 6 tin tức + banner carousel, card chồng cho quy trình, bỏ newsletter và menu Tin tức. Spec chi tiết: xem gói handoff (`HANDOFF.md`, `tokens.css`).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Routes

| Route | Screen |
| --- | --- |
| `/` | Home: hero search (parallax theo chuột), featured jobs, regions, why SHB (sticky), 4 bước (card chồng), 6 tin tức, banner carousel, CV banner, footer |
| `/ve-shb` | Về SHB: hero parallax + số liệu đếm, Tầm nhìn & Sứ mệnh (highlight animation), 6 giá trị cốt lõi, giải thưởng (marquee), cập nhật mới |
| `/viec-lam` | Job list with filters (sidebar on desktop, bottom sheet + quick chips on phones). Accepts `?q=` and repeated `?f=` filters from the home search |
| `/viec-lam/[id]` | Job detail + two-step apply dialog (bottom sheet on phones) |
| `/viec-lam/[id]/ung-tuyen-thanh-cong` | Application success |
| `/tin-tuc/[slug]` | Trang đọc tin (tóm tắt) + nút "Đọc bài gốc trên SHB.com.vn". Không còn trang danh sách: "Xem tất cả tin tức" sẽ trỏ sang shb.com.vn (`NEWS_ALL_URL`) |
| `/thong-tin-ung-vien` | Menu "Ứng tuyển": gửi hồ sơ vào kho ứng viên (thay `/kho-ung-vien`) |

The **Camie** assistant (launcher, chat panel, CV upload, talent-pool card) is mounted once in `app/layout.tsx`.

## Structure

- `app/globals.css`: design tokens in `@theme` (SHB brand colours; token names giữ như v1 nên `bg-navy`, `text-orange`… vẫn dùng được), `@font-face` SHB Sans (`public/fonts`), then the design's component classes in `@layer components`, copied from `Prototype-Web.dc.html`. Class names are the same as in the design files. Layout is written with Tailwind utilities.
- `components/providers/interaction-effects.tsx`: the motion from the design: scroll reveal (`.rise`), tilt cards, magnetic buttons, hero spotlight, button ripples and parallax.
- `components/providers/app-provider.tsx`: the toast and Camie chat state, plus the canned replies.
- `lib/data.ts`: **sample content** (jobs, filters, articles, stats) copied from the prototype. Replace it with the ATS/CMS feed.

## Still mocked (as in the prototype)

- CV upload, applying, the newsletter and the candidate pool simulate a request (look for `TODO`).
- Camie's answers are scripted. Connect them to the real assistant API.
- The text search term is kept but does not filter results yet. Filters do.
- Inter is self-hosted through `@fontsource-variable/inter`; SHB Sans from `public/fonts/*.woff2`.

## Chờ SHB (`TODO(SHB)` trong code)

- Link Facebook / LinkedIn (`SOCIAL`), URL "Xem tất cả tin tức" (`NEWS_ALL_URL`) – hiện hiện toast.
- Nội dung chữ **TRÍ** trong giá trị cốt lõi; toàn văn 6 bài tin tức; xác nhận thumbnail bài Forbes.
- Logo giải thưởng và ảnh độ phân giải cao (ảnh hiện ~320 px).
- Shape / radius chuẩn của Button (đang dùng pill).
- Tương phản chữ trắng trên nút cam #F37021 chỉ 2.94:1 (chưa đạt WCAG AA) – cần Brand quyết.
