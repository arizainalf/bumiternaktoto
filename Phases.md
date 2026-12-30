# Phases

## Phase 1: Fondasi (docs + wireframe + scaffold)

- [x] Isi 6 dokumen template (PRD, Architecture, Rules, Phases, Design, Memory)
- [x] Wireframe landing page via figcraft → Figma
- [ ] Scaffold React + Vite + TS + Tailwind, terapkan theme tokens dari Design.md
- [ ] `src/data/` terisi konten placeholder (site, services, catalog, testimonials, faqs)
  **Done when:** `npm run dev` jalan tanpa error dan halaman menampilkan warna/font sesuai Design.md

## Phase 2: Landing page core (depends on Phase 1)

- [ ] Hero + header nav + CTA
- [ ] Section 3 layanan
- [ ] Katalog statis (grid kartu + filter kambing/domba)
- [ ] Footer + tombol WhatsApp melayang
  **Done when:** semua section tampil rapi di mobile & desktop; setiap tombol WA membuka `wa.me` dengan nomor dari `site.ts`

## Phase 3: Polish (depends on Phase 2)

- [ ] Cara kerja titip pelihara (3 langkah)
- [ ] Testimoni + FAQ
- [ ] Responsive audit 360px–1440px, foto asli menggantikan placeholder
- [ ] SEO meta + OG tags + favicon
  **Done when:** Lighthouse mobile Performance & SEO ≥ 90, tidak ada overflow horizontal

## Do not touch until current phase is complete

- Backend / API / database
- Router & halaman kedua
- Admin panel / CMS
