# PRD — Bumi Ternak Toto

## What to build

Landing page promosi satu halaman untuk peternakan Bumi Ternak Toto: menampilkan 3 layanan inti (titip pelihara kambing/domba, pembelian ternak, penjualan ternak), katalog statis kambing/domba, dan mengarahkan semua minat ke WhatsApp.

Core problem: calon pelanggan tidak punya satu tempat untuk melihat layanan, stok, harga, dan cara kerja titip pelihara sebelum menghubungi — informasi peternakan lokal umumnya cuma lewat chat/status.

Success criteria: pengunjung paham 3 layanan dalam 10 detik pertama, bisa menjelajah katalog di HP, dan menghubungi via WhatsApp dengan 1 klik.

## Target users

- Primary: calon pembeli kambing/domba (hobi, konsumsi, qurban) di sekitar lokasi peternakan — akses dari HP
- Secondary: orang yang ingin menitipkan modal/ternak untuk dipelihara (investasi ternak), dan pemasok yang mau menjual ternaknya
- Gap: belum ada halaman yang merangkum layanan + katalog + harga + cara kerja dalam satu tautan yang bisa dibagikan

## Features

### MVP
- [ ] Hero: nama, value prop, foto ternak, CTA "Lihat Katalog" + "Chat WhatsApp"
- [ ] Section 3 layanan: Titip Pelihara, Beli Ternak, Jual Ternak
- [ ] Katalog statis: grid kartu (foto, jenis, bobot, umur, harga) + filter sederhana (kambing/domba)
- [ ] Cara kerja titip pelihara (3 langkah)
- [ ] Testimoni (3 kutipan statis)
- [ ] FAQ singkat (4–6 pertanyaan)
- [ ] Footer: kontak, lokasi (placeholder), jam operasional
- [ ] Tombol WhatsApp melayang

### Out of scope (v1)
- Backend / API / database — katalog = data statis
- Transaksi online / keranjang
- Admin panel / CMS
- Halaman detail per-hewan (v1: katalog → langsung WA)
- Multi-bahasa, blog, dark mode
