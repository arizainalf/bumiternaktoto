# Rules

## What to use

- Tailwind utility classes langsung di JSX; CSS custom hanya theme tokens di `styles/`
- Semua konten (teks, harga, nomor WA, foto) dibaca dari `src/data/` — dilarang hardcode di komponen
- Ikon: lucide-react saja
- TypeScript strict; komponen kecil, satu tanggung jawab
- Mobile-first: rancang di 360–430px dulu, baru desktop

## What to avoid

- Tanpa state management (Redux/Zustand) — landing tidak punya state global
- Tanpa router sampai benar-benar ada halaman kedua
- Tanpa dependency baru tanpa approval
- Jangan refactor file di luar scope tugas
- Placeholder harus jelas terlihat contoh (nomor WA dummy, harga uji) — jangan sampai dianggap data asli

## Boundaries for AI

- Never commit unless asked
- Never add dependencies without approval
- Match existing conventions before introducing new abstractions
- Minimize diff size — smallest correct change wins
