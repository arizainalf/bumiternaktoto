# Phases

## Phase 1: Fondasi (docs + wireframe + scaffold)

- [x] Isi 6 dokumen template (PRD, Architecture, Rules, Phases, Design, Memory)
- [x] Wireframe landing page via figcraft → Figma (`docs/wireframe-landing.figcraft`)
- [x] Scaffold React + Vite + TS + Tailwind, terapkan theme tokens dari Design.md
- [x] `src/data/` terisi konten placeholder (site, services, catalog, steps, testimonials, faqs)
  **Done when:** ✓ `npm run build` hijau, halaman menampilkan warna/font sesuai Design.md

## Phase 2: Landing page core (depends on Phase 1)

- [x] Hero + header nav + CTA
- [x] Section 3 layanan
- [x] Katalog statis (grid kartu + filter kambing/domba)
- [x] Footer + tombol WhatsApp melayang
  **Done when:** ✓ semua section tampil rapi di mobile & desktop (audit browser); setiap tombol WA membuka `wa.me` dengan nomor dari `site.ts` (12 link teraudit)

## Phase 3: Polish (depends on Phase 2)

- [x] Cara kerja titip pelihara (3 langkah)
- [x] Testimoni + FAQ (details/summary native)
- [x] Responsive audit 360px–1440px — tanpa overflow horizontal di 360px; foto asli menyusul (placeholder aktif)
- [x] SEO meta + OG tags + favicon (emoji 🐐 data-URI)
  **Done when:** Web Vitals lokal: TTFB 12ms, FCP/LCP 324ms, CLS 0. Lighthouse penuh belum dijalankan — jalankan `npx lighthouse` saat deploy.

## Do not touch until current phase is complete

- Backend / API / database
- Router & halaman kedua
- Admin panel / CMS
