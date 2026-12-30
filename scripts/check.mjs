// Check kontrak helpers (Task 2 plan). Jalankan: npm run check
import assert from "node:assert/strict";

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

console.log("check: semua assert lolos");
