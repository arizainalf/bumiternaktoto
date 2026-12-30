# Landing Page Bumi Ternak Toto — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Landing page promosi satu halaman (React + Vite + TS + Tailwind 4) sesuai wireframe `docs/wireframe-landing.figcraft` dan PRD.

**Architecture:** One-pager statis tanpa router/backend. Semua konten dari `src/data/` (TS biasa), CTA WhatsApp via helper `waLink`, UI = section components tersusun di `App.tsx`.

**Tech Stack:** React 19, Vite 6, TypeScript 5.7 (strict), Tailwind CSS 4 (`@tailwindcss/vite`), lucide-react.

**Spec:** `PRD.md`, `Design.md`, `Architecture.md`, `Rules.md`, wireframe `docs/wireframe-landing.figcraft`.

## Global Constraints

- TS `strict: true`; `"build": "tsc --noEmit && vite build"`
- Dependencies final (tidak boleh nambah): `react`, `react-dom`, `lucide-react`; dev: `vite`, `@vitejs/plugin-react`, `typescript`, `tailwindcss`, `@tailwindcss/vite`, `@types/react`, `@types/react-dom`
- Semua konten (teks, harga, nomor WA) dari `src/data/` — tidak ada hardcode di komponen
- Token warna persis dari Design.md: forest `#2F5D3A`, wheat `#E9B44C`, cream `#FAF7EF`, white surface, line `#E6E0D2`, ink `#22301F`, moss `#6B7A64`, pine `#2F7D4F`
- Font: Fraunces 600/700 (display), Plus Jakarta Sans 400/500/600/700 (body), via Google Fonts di `index.html`
- Ikon hanya lucide-react; tanpa state library, tanpa router
- Nomor WA placeholder `6281234567890` hanya di `src/data/site.ts`; semua teks placeholder jelas tertanda "(placeholder)"
- `<html lang="id">`; semua copy Bahasa Indonesia
- Komponen section punya `id` anchor: `layanan`, `katalog`, `cara-kerja`, `testimoni`, `faq`, `kontak`

## Review Focus

1. Nomor WA satu sumber (`site.ts`) — ganti 1 file harus mengubah semua CTA. Test: grep `wa.me`/nomor di Task 6, hanya boleh muncul lewat `waLink`.
2. Overflow horizontal di 360px — halaman tidak boleh scroll samping. Test: capture 360px + `scrollWidth <= innerWidth` di Task 6.
3. Filter katalog — `Semua`=6 item, `Kambing`/`Domba` hanya kategorinya. Test: assert `filterCatalog` di Task 2.
4. Format harga Indonesia — `Rp 3.500.000` (titik ribuan, bukan koma). Test: assert `formatRupiah` di Task 2.
5. FAQ harus bisa dibuka tanpa JS/klik mouse — pakai `<details>/<summary>` native. Test: grep `<details` pada hasil build di Task 5.

---

### Task 1: Scaffold + tema

**Files:**
- Create: `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `.gitignore`, `src/main.tsx`, `src/vite-env.d.ts`, `src/styles/index.css`, `src/App.tsx`

**Interfaces (produces):**
- Kelas tema Tailwind untuk semua task: `bg-cream text-ink bg-forest text-forest bg-wheat text-ink bg-pine text-moss border-line font-display font-sans`
- `npm run dev` / `npm run build` jalan

- [ ] **Step 1: `git init` + `.gitignore`** (node_modules, dist)
- [ ] **Step 2: Tulis file scaffold** — `package.json`:

```json
{
  "name": "bumiternaktoto",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc --noEmit && vite build",
    "preview": "vite preview",
    "check": "esbuild src/utils/helpers.ts --bundle --format=esm --outfile=node_modules/.cache/helpers.mjs && node scripts/check.mjs"
  },
  "dependencies": {
    "lucide-react": "^0.469.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@tailwindcss/vite": "^4.0.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "@vitejs/plugin-react": "^4.3.4",
    "tailwindcss": "^4.0.0",
    "typescript": "~5.7.2",
    "vite": "^6.0.0"
  }
}
```

`tsconfig.json`: target ES2022, lib ES2022+DOM+DOM.Iterable, module ESNext, moduleResolution bundler, jsx react-jsx, strict, noUnusedLocals, noUnusedParameters, noEmit, skipLibCheck, isolatedModules, verbatimModuleSyntax, include `["src"]`.
`vite.config.ts`: plugins `react()` + `tailwindcss()`.
`src/styles/index.css`: `@import "tailwindcss";` + `@theme` berisi `--color-forest: #2F5D3A; --color-wheat: #E9B44C; --color-cream: #FAF7EF; --color-ink: #22301F; --color-moss: #6B7A64; --color-line: #E6E0D2; --color-pine: #2F7D4F; --font-display: "Fraunces", serif; --font-sans: "Plus Jakarta Sans", sans-serif;`
`index.html`: `lang="id"`, title `Bumi Ternak Toto — Titip Pelihara, Beli & Jual Kambing/Domba`, meta description, `og:title`/`og:description`/`og:type`, favicon SVG data-URI emoji 🐐, preconnect + Google Fonts link (Fraunces 600;700 + Plus Jakarta Sans 400;500;600;700).
- [ ] **Step 3: `npm install`**
- [ ] **Step 4: `npm run build`** — Expected: PASS (App.tsx sementara: `<main className="min-h-dvh bg-cream font-sans text-ink">Bumi Ternak Toto</main>`)

### Task 2: Data + helpers + satu check script

**Files:**
- Create: `src/data/site.ts`, `src/data/services.ts`, `src/data/catalog.ts`, `src/data/testimonials.ts`, `src/data/faqs.ts`, `src/utils/helpers.ts`, `scripts/check.mjs`

**Interfaces (produces — dipakai Task 3–6):**
- `site.ts`: `export const site = { brand: "Bumi Ternak Toto", tagline, waNumber: "6281234567890", waGreeting: "Halo, saya mau tanya soal ternak.", location: "... (placeholder)", hours: "... (placeholder)" }`
- `helpers.ts`:
  - `waLink(message: string): string` → `https://wa.me/${site.waNumber}?text=${encodeURIComponent(message)}`
  - `formatRupiah(value: number): string` → `"Rp 3.500.000"` (Intl `id-ID`)
  - `export type Category = "semua" | "kambing" | "domba"`
  - `export interface CatalogItem { id: string; name: string; category: "kambing" | "domba"; weightKg: number; ageMonths: number; price: number }`
  - `filterCatalog(items: CatalogItem[], category: Category): CatalogItem[]`
- `services.ts`: 3 item `{ id, title: "Titip Pelihara" | "Beli Ternak" | "Jual Ternak", description, message }` (message = teks WA per layanan)
- `catalog.ts`: 6 item sesuai wireframe (Etawah Jantan 3.500.000, Garut Betina 2.100.000, Boerwa Jantan 4.250.000, Merino Betina 1.950.000, Jawarandu Betina 2.400.000, Paket Qurban 2.750.000; 3 kambing + 3 domba)
- `testimonials.ts`: 3 item `{ name, city, quote }` bertanda placeholder
- `faqs.ts`: 5 item `{ q, a }` (topik: cara titip pelihara, garansi/keamanan, minimal titip, pembelian & pengiriman, jual ternak sendiri)

- [ ] **Step 1: Tulis data + helpers** (sesuai kontrak di atas)
- [ ] **Step 2: Tulis `scripts/check.mjs`** — assert: `waLink("x") === "https://wa.me/6281234567890?text=x"`; `formatRupiah(3500000) === "Rp 3.500.000"`; `filterCatalog(catalog, "domba").length === 3`; `filterCatalog(catalog, "semua").length === 6`; pesan gagal jelas per assert. `catalog` di-inline di script (kontrak data, bukan import).
- [ ] **Step 3: `npm run check`** — Expected: PASS, exit 0

### Task 3: Common + Header + Hero

**Files:**
- Create: `src/components/common/Button.tsx`, `src/components/common/SectionTitle.tsx`, `src/components/sections/Header.tsx`, `src/components/sections/Hero.tsx`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: kelas tema (Task 1), `site`, `waLink` (Task 2)
- Produces: `Button({ variant: "primary" | "secondary" | "wa", href, children, className? })` — selalu `<a>`; `SectionTitle({ title, subtitle? })` — heading `font-display` terpusat
- Konsumsi nanti: sections dipanggil dari `App.tsx` berurutan sesuai wireframe

- [ ] **Step 1: Tulis Button + SectionTitle** — variant `primary` = `bg-wheat text-ink`, `secondary` = `bg-white border border-forest text-ink`, `wa` = `bg-pine text-white`; semua pill radius, padding konsisten
- [ ] **Step 2: Tulis Header** — logo teks, nav anchor (`#layanan`, `#katalog`, `#cara-kerja`, `#faq`, hidden di mobile), CTA `Button wa`; mobile: tombol ikon `Menu` toggle panel sederhana (`useState` lokal, satu-satunya state header)
- [ ] **Step 3: Tulis Hero** (bg-cream) — badge pill "PETERNAKAN KAMBING & DOMBA", h1 `font-display` "Titip pelihara & beli kambing/domba dengan aman", paragraf deskripsi 2 kalimat, CTA `primary` "Lihat Katalog" → `#katalog` + `secondary` "Chat WhatsApp" → `waLink(site.waGreeting)`; kanan: kotak placeholder foto (border line, ikon `ImagePlus`, caption "Foto ternak (placeholder)")
- [ ] **Step 4: Pasang Header + Hero di `App.tsx`** — `npm run build` PASS, halaman tampil dua section

### Task 4: Services + Catalog

**Files:**
- Create: `src/components/sections/Services.tsx`, `src/components/sections/Catalog.tsx`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: `services`, `catalog`, `filterCatalog`, `formatRupiah`, `waLink`, `Button`, `SectionTitle`
- Produces: section `id="layanan"` (3 kartu ikon+judul+desc, CTA WA per layanan pakai `message`), section `id="katalog"` (chips filter + grid kartu: placeholder foto, nama, `weightKg kg • ageMonths bln`, harga, `Button primary` kecil "Tanya WA" → `waLink` pesan item: `Halo, saya tertarik dengan ${name} (${formatRupiah(price)}).`)

- [ ] **Step 1: Tulis Services** — kartu `bg-white border-line rounded-xl`
- [ ] **Step 2: Tulis Catalog** — `useState<Category>("semua")`, chips `Semua/Kambing/Domba` (aktif = `bg-forest text-white`), grid 1→2→3 kolom responsive
- [ ] **Step 3: `npm run build` PASS + cek filter manual di dev** — klik Domba menyisakan 3 kartu domba

### Task 5: HowItWorks + Testimonials + FAQ

**Files:**
- Create: `src/components/sections/HowItWorks.tsx`, `src/components/sections/Testimonials.tsx`, `src/components/sections/Faq.tsx`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: data Task 2, `SectionTitle`
- Produces: `id="cara-kerja"` (3 langkah bernomor dari data, tanpa panah di mobile), `id="testimoni"` (3 kartu: nama — kota + quote), `id="faq"` (5 baris `<details><summary>` native, ikon `ChevronDown` berputar saat open via CSS `group-open:`)

- [ ] **Step 1: Tulis ketiga section** — FAQ wajib `<details>` (tanpa JS)
- [ ] **Step 2: `npm run build` PASS + `grep -c "<details" dist/assets/*.js`** — Expected: ≥ 1

### Task 6: Footer + FloatingWa + audit

**Files:**
- Create: `src/components/sections/Footer.tsx`, `src/components/sections/FloatingWa.tsx`
- Modify: `src/App.tsx`, `index.html`

**Interfaces:**
- Consumes: `site`, `waLink`, `Button`
- Produces: `id="kontak"` footer bg-ink (brand + deskripsi, kontak: WA `formatWaDisplay` dummy `0812-3456-7890 (placeholder)` + email placeholder, lokasi & jam dari `site`, `Button wa` "Chat WhatsApp", copyright); `FloatingWa` — `<a>` fixed kanan-bawah lingkaran `bg-pine` ikon WhatsApp-brand? lucide tidak punya logo WA → pakai ikon `MessageCircle`, `aria-label="Chat WhatsApp"`, href `waLink(site.waGreeting)`

- [ ] **Step 1: Tulis Footer + FloatingWa, lengkapi `App.tsx`** — urutan: Header, Hero, Services, Catalog, HowItWorks, Testimonials, Faq, Footer, FloatingWa
- [ ] **Step 2: `npm run build` PASS**
- [ ] **Step 3: Audit sumber WA** — `grep -rn "wa.me\|6281234567890" src/ | grep -v "data/site.ts\|utils/helpers.ts"` — Expected: kosong
- [ ] **Step 4: Audit visual + overflow** — buka dev server, screenshot 1440px & 360px, evaluasi `document.scrollingElement.scrollWidth <= window.innerWidth` di 360px; semua section sesuai wireframe

### Task 7: Update dokumen project

**Files:**
- Modify: `Phases.md`, `Memory.md`

- [ ] **Step 1: Centang task selesai di `Phases.md`, tulis handoff `Memory.md`** (keputusan: tanpa unit-test framework — `npm run check` via esbuild; tambah vitest saat katalog dinamis)
- [ ] **Step 2: Commit akhir** — hanya jika user menyetujui commit; jika tidak, biarkan working tree
