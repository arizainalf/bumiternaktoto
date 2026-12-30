// Check kontrak helpers (Task 2 plan). Jalankan: npm run check
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const { waLink, formatRupiah, filterCatalog } = await import(
  "../node_modules/.cache/helpers.mjs"
);

// Kontrak data catalog: 3 kambing + 3 domba (di-inline, bukan import — lihat plan Task 2)
const catalog = [
  { id: "etawah-jantan", name: "Kambing Etawah — Jantan", category: "kambing", weightKg: 45, ageMonths: 12, price: 3500000 },
  { id: "garut-betina", name: "Domba Garut — Betina", category: "domba", weightKg: 38, ageMonths: 10, price: 2100000 },
  { id: "boerwa-jantan", name: "Kambing Boerwa — Jantan", category: "kambing", weightKg: 52, ageMonths: 14, price: 4250000 },
  { id: "merino-betina", name: "Domba Merino — Betina", category: "domba", weightKg: 35, ageMonths: 9, price: 1950000 },
  { id: "jawarandu-betina", name: "Kambing Jawarandu — Betina", category: "kambing", weightKg: 33, ageMonths: 11, price: 2400000 },
  { id: "paket-qurban", name: "Paket Qurban — Domba", category: "domba", weightKg: 40, ageMonths: 12, price: 2750000 },
];

assert.equal(
  waLink("x"),
  "https://wa.me/6281234567890?text=x",
  "waLink harus menghasilkan URL wa.me dengan nomor placeholder + pesan ter-enkode",
);
assert.equal(
  formatRupiah(3500000),
  "Rp 3.500.000",
  "formatRupiah harus memakai pemisah ribuan titik (gaya id-ID), bukan koma",
);
assert.equal(
  filterCatalog(catalog, "domba").length,
  3,
  "filter 'domba' harus menyisakan tepat 3 item",
);
assert.equal(
  filterCatalog(catalog, "kambing").length,
  3,
  "filter 'kambing' harus menyisakan tepat 3 item",
);
assert.equal(
  filterCatalog(catalog, "semua").length,
  6,
  "filter 'semua' harus mengembalikan seluruh katalog (6 item)",
);

// ---- Kontras WCAG AA (temuan final review) — token dibaca langsung dari CSS tema
const lin = (c) => {
  c /= 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const luminance = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return (
    0.2126 * lin((n >> 16) & 255) +
    0.7152 * lin((n >> 8) & 255) +
    0.0722 * lin(n & 255)
  );
};
const contrast = (fg, bg) => {
  const a = luminance(fg);
  const b = luminance(bg);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
};
const css = readFileSync(
  new URL("../src/styles/index.css", import.meta.url),
  "utf8",
);
const token = (name) =>
  css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-fA-F]{6})`))?.[1];
const moss = token("moss");
const mist = token("mist");
assert.ok(moss, "token --color-moss harus ada di src/styles/index.css");
assert.ok(
  mist,
  "token --color-mist harus ada di src/styles/index.css (muted teks di footer gelap)",
);
assert.ok(
  contrast(moss, "#FAF7EF") >= 4.5,
  `muted moss (${moss}) di atas cream harus >= 4.5:1 (WCAG AA)`,
);
assert.ok(
  contrast(moss, "#FFFFFF") >= 4.5,
  `muted moss (${moss}) di atas surface putih harus >= 4.5:1 (WCAG AA)`,
);
assert.ok(
  contrast(mist, "#22301F") >= 4.5,
  `muted footer mist (${mist}) di atas ink harus >= 4.5:1 (WCAG AA)`,
);

console.log("check: semua assert lolos");
