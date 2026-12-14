# SHB Careers – web portal

Next.js (App Router) + Tailwind CSS implementation of the **“SHB Careers Portal – Redesign directions”** design (web 1440 px and mobile 390 px prototypes). The pages are responsive. Below 768 px they switch to the phone layouts from the mobile prototype.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Routes

| Route | Screen |
| --- | --- |
| `/` | Home: hero search, featured jobs, regions, why SHB, hiring process, news, CV banner, footer |
| `/viec-lam` | Job list with filters (sidebar on desktop, bottom sheet + quick chips on phones). Accepts `?q=` and repeated `?f=` filters from the home search |
| `/viec-lam/[id]` | Job detail + two-step apply dialog (bottom sheet on phones) |
| `/viec-lam/[id]/ung-tuyen-thanh-cong` | Application success |
| `/tin-tuc`, `/tin-tuc/[slug]` | News list with topic tabs, article page |
| `/kho-ung-vien` | Send a profile to the candidate pool |

The **Camie** assistant (launcher, chat panel, CV upload, talent-pool card) is mounted once in `app/layout.tsx`.

## Structure

- `app/globals.css`: design tokens in `@theme` (colours, Nunito), then the design's component classes in `@layer components`. The class names (`card`, `btn-primary`, `tag-hot`, `reg`, `nlb`, `inp`, …) are the same as in the design files, so you can compare the code with the design side by side. Layout is written with Tailwind utilities.
- `components/providers/interaction-effects.tsx`: the motion from the design: scroll reveal (`.rise`), tilt cards, magnetic buttons, hero spotlight, button ripples and parallax.
- `components/providers/app-provider.tsx`: the toast and Camie chat state, plus the canned replies.
- `lib/data.ts`: **sample content** (jobs, filters, articles, stats) copied from the prototype. Replace it with the ATS/CMS feed.

## Still mocked (as in the prototype)

- CV upload, applying, the newsletter and the candidate pool simulate a request (look for `TODO`).
- Camie's answers are scripted. Connect them to the real assistant API.
- The text search term is kept but does not filter results yet. Filters do.
- Nunito is self-hosted through `@fontsource-variable/nunito` (Latin + Vietnamese).
