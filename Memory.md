# Memory

## Completed

- 2026-12-30 — Phase 1: 6 dokumen template diisi (PRD, Architecture, Rules, Phases, Design, Memory) + wireframe landing dibuat via figcraft
- 2026-12-30 — Phase 2–3: landing page selesai (7 task, plan `docs/superpowers/plans/2026-12-30-landing-page.md`, branch `landing-page`)
- Decision: katalog statis dari `src/data/` tanpa backend — landing promosi dulu, katalog dinamis menyusul
- Decision: semua CTA menuju `wa.me` lewat satu helper `waLink` (nomor di `site.ts`) — tanpa form/backend
- Decision: fokus "lihat katalog dulu" sebagai aksi utama, chat WA sekunder
- Decision: gaya hijau alam, Fraunces + Plus Jakarta Sans — detail di Design.md
- Decision: tanpa framework test UI; satu check script `npm run check` (esbuild + assert) — tambah vitest saat katalog dinamis
- Decision: FAQ pakai `<details>/<summary>` native (jalan tanpa JS)

## Currently working on

- File: `-` (branch: `landing-page`)
- Task: selesai — menunggu review final + keputusan merge/deploy
- Blocker: konten asli (nomor WA, lokasi, foto ternak) belum ada — masih placeholder

Update at the end of every session — handoff note for the next prompt.
