# Architecture

Tags: React, Vite, static (no BE yet)

## App flow

One-pager, scroll berurutan:
Hero → Layanan (3 kartu) → Katalog (grid + filter) → Cara Kerja Titip Pelihara → Testimoni → FAQ → Footer/Kontak.

- Semua konten & harga dari data statis `src/data/` (TS biasa, tanpa CMS)
- Semua CTA = link `wa.me/<nomor>` dengan pesan template per-layanan (`utils/waLink`)
- Layer: UI (sections) → data statis → (nanti saat katalog dinamis: API → service → DB)
- Tanpa auth, tanpa global state, tanpa router (satu halaman; router masuk saat ada halaman kedua)

## Folder structure (FE — React/Vite)

public/             # favicon, robots.txt, og-image
src/
  assets/           # foto ternak (placeholder), ikon
  components/
    common/         # Button, Badge, SectionTitle
    sections/       # Hero, Services, Catalog, HowItWorks, Testimonials, Faq, Footer
  data/             # site.ts (kontak/nomor WA), services.ts, catalog.ts, testimonials.ts, faqs.ts
  utils/            # waLink(number, message), format helpers (bobot/harga)
  styles/           # Tailwind entry + theme tokens Design.md
  App.jsx / main.jsx

pages/: tidak perlu untuk v1 — Landing ditulis langsung di App.jsx dari daftar sections.

Naming: komponen PascalCase, hook `useX`, file data camelCase.

## Tech stack

- FE: React 19 + Vite (versi stabil terbaru)
- TypeScript, Tailwind CSS 4
- lucide-react — satu-satunya dep UI (ikon)
- Deploy: statis (Vercel/Netlify/Cloudflare Pages), tanpa server
- BE (Express + Prisma, modular monolith) menyusul di fase katalog dinamis — struktur mengikuti template vibe-doc-template `Architecture.md` bagian BE
