# Strategi Sistem, Legal, dan Pemasaran — Kuda Chess Studio

> **Tanggal penyusunan:** 14 Desember 2026  
> **Ruang lingkup:** Kesimpulan teknis arsitektur & infrastruktur, audit lisensi/hak cipta (non-komersial, donasi, komersial), serta strategi komersialisasi dan pemasaran untuk **Kuda Chess Studio**.  
> **Catatan hukum:** Bagian legal dalam dokumen ini merupakan rangkuman teknis berdasarkan berkas lisensi di repository serta dokumentasi publik pihak ketiga, **bukan nasihat hukum resmi**. Untuk peluncuran komersial skala besar, konsultasikan kembali dengan konsultan hukum/HAKI.

---

## Ringkasan Eksekutif

| Aspek | Kondisi Saat Ini di Codebase | Rekomendasi Utama |
| :--- | :--- | :--- |
| **Komputasi Engine** | Stockfish 19 WebAssembly berjalan 100% di browser pengguna (`src/lib/engine.ts`) | Pertahankan di browser untuk efisiensi biaya; pangkas/offload `stockfish-full.wasm` (95 MB) agar ukuran deploy turun dari ~99 MB menjadi ~4 MB |
| **Backend & DB** | Node.js native HTTP API (`server/`) + PostgreSQL 17 (`compose.yaml`), `scrypt` `N=131072` | VPS minimal **1 vCPU / 1 GB RAM + swap** (ideal **2 GB RAM**), atau ubah ke **static-only (Rp0)** jika tanpa akun/login |
| **Legal & Lisensi** | Stockfish (`GPL v3`), Bidak Cburnett/Merida (`GPL v2+`) & Celtic (`MIT`), Data Lichess (`CC0`), ObsidianUI (`MIT`), belum ada `LICENSE` di root | Tambahkan `LICENSE` di root, pertahankan seluruh notice/atribusi; untuk komersial: patuhi batasan GPL v3 & aturan merek/IP Chess.com PubAPI |
| **Pasar & Pemasaran** | UI & kurikulum bilingual (`id`/`en`), 12 opening + *spaced repetition*, 9 modul akademi | **Fokus Indonesia dulu**, mulai organik (video pendek + komunitas/turnamen mini), monetisasi lewat **Freemium + Kursus/AI Coach + B2B Klub/Pelatih** |
| **Modal Awal** | — | Validasi MVP: **~Rp300.000 – Rp1.000.000** · Komersial awal: **~Rp2.000.000 – Rp5.000.000** |

---

## 1. Strategi Sistem, Infrastruktur & Optimasi

### 1.1 Profil Teknis Codebase Aktual
Berdasarkan audit repository:
1. **Engine Catur Client-Side (`src/lib/engine.ts`):**
   - `LocalEngine` menjalankan Web Worker di perangkat pengguna (`/engine/stockfish.js` dan `/engine/stockfish-full.js`).
   - **Implikasi:** Server tidak menanggung beban CPU untuk analisis posisi, *Game Review*, atau lawan bot.
2. **Ukuran Aset Build (`dist/` total ~99 MB):**
   - Bundle JS/CSS/font inti (`dist/assets/`): **~1,8 MB**.
   - Aset bidak SVG (`public/pieces/`): **~208 KB**.
   - `public/engine/stockfish.wasm` (Lite): **1,8 MB**.
   - `public/engine/stockfish-full.wasm` (Full NNUE): **95 MB** (~96% dari total ukuran deploy).
3. **Backend API & Kebutuhan RAM (`server/`):**
   - HTTP server memakai `node:http` bawaan dengan dependensi tunggal `pg` (`pool.max = 10` di `server/db.mjs`).
   - **Bottleneck RAM utama ada di autentikasi:** `server/security.mjs` memakai `scrypt` dengan `N: 131072, r: 8, p: 1, maxmem: 256 MB` (~128 MB RAM per operasi hash), dengan batas konkurensi `activeHashes >= 2` di `server/app.mjs` (~256 MB lonjakan RAM saat 2 login/register bersamaan).
   - **Reverse Proxy Same-Origin:** `server/app.mjs` hanya melayani `/api/*` (bukan file statis `dist/`), dan session cookie memakai `SameSite=Strict` dengan `fetch("/api/...", { credentials: "same-origin" })`. Di production wajib memakai reverse proxy (Nginx/Caddy) pada **satu domain** agar `/` menyajikan `dist/` dan `/api/*` diarahkan ke Node API, dengan `COOKIE_SECURE=true` dan `APP_ORIGINS` sesuai domain HTTPS.
4. **Kesiapan Mode Tanpa Login (`src/lib/user-state.ts`):**
   - `readUserStorageValue` dan `persistUserStorageValue` otomatis fallback ke `localStorage` murni tanpa memanggil API apabila `userId` kosong. Ketergantungan login hanya berada di lapisan UI (`src/main.tsx`, `src/components/AuthGate.tsx`, `src/App.tsx`, `src/pages/More.tsx`).

---

### 1.2 Spesifikasi Server & Perbandingan Provider

#### Spesifikasi VPS Tunggal (Dengan Akun + PostgreSQL)
| Tier | vCPU | RAM | Storage | Catatan Operasional |
| :--- | :--- | :--- | :--- | :--- |
| **Minimum (MVP / Traffic Kecil)** | 1 vCPU | **1 GB** (+ swap 1–2 GB) | 10–20 GB SSD | Hindari 512 MB RAM karena gabungan PostgreSQL + Node + `scrypt` rawan OOM |
| **Rekomendasi (Publik / Stabil)** | 2 vCPU | **2 GB** | 20–40 GB NVMe/SSD | Nyaman untuk puluhan–ratusan user aktif; pasang Cloudflare CDN di depan |

*Runtime:* Node.js 22.12+ (disarankan 24 LTS), PostgreSQL 17, Nginx atau Caddy (HTTPS otomatis + kompresi Gzip/Brotli).

#### Perbandingan Opsi Hosting / VPS Murah (Fokus Akses Indonesia)
*(Kisaran harga dapat berubah sewaktu-waktu sesuai promo, durasi kontrak, dan kurs).*

| Opsi / Provider | Lokasi Server | Kisaran Harga | Spesifikasi Awal | Kelebihan | Hal yang Perlu Diwaspadai |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Static Hosting** *(Cloudflare Pages / GitHub Pages / Vercel)* | Global CDN | **Rp0** | Tanpa backend/DB | Gratis permanen, bandwidth cepat, tanpa perawatan server | Wajib hapus login/DB; Cloudflare Pages membatasi ukuran per file 25 MiB (`stockfish-full.wasm` 95 MB harus dihapus atau dipindah ke R2) |
| **Oracle Cloud Always Free** | Singapura / Jakarta | **Rp0** | Hingga 2 OCPU ARM, 12 GB RAM | Gratis dengan spesifikasi sangat lega | Stok ARM di Singapura sering habis (*Out of Capacity*); verifikasi butuh kartu internasional |
| **Tencent Cloud Lighthouse** | Singapura | ~\$4,20/bln *(promo thn ke-1 sering ~\$10–\$15/thn)* | 1 vCPU, 1 GB RAM, 40 GB SSD | Sangat murah di tahun pertama, dekat dengan Indonesia | Harga *renewal* tahun ke-2 kembali normal; ada kuota traffic bulanan (wajib cache `.wasm` via Cloudflare) |
| **Alibaba Cloud SAS** | Jakarta / Singapura | Mulai ~\$3,50/bln *(promo)* | Entry 1–2 vCPU, 1 GB+ RAM | Ada region **Jakarta** langsung (latensi sangat rendah) | Perhatikan harga perpanjangan normal & batas kuota transfer bulanan |
| **Biznet Gio NEO Lite / IDCloudHost** | Indonesia | **Rp55.000 – Rp59.000/bln** | 1 vCPU, 1 GB RAM | Bayar Rupiah/QRIS/VA, IP Indonesia, tanpa jebakan *renewal* besar | Wajib pasang swap 1–2 GB & batasi `activeHashes` pada RAM 1 GB |
| **Hostinger KVM** | Singapura | ~\$4–\$6+/bln *(kontrak tahunan)* | 1 vCPU, 4 GB RAM, 50 GB NVMe | RAM awal besar, panel manajemen ramah pemula | Harga murah butuh bayar di muka 12–24 bulan |
| **Contabo** | Singapura | ~€4,88–€5+/bln *(+pajak/biaya lokasi)* | 4 vCPU, 8 GB RAM, 100 GB SSD | Rasio RAM/storage terbesar per rupiah | *Unmanaged*, bayar kartu kredit/PayPal |
| **Hetzner Cloud** | Singapura | Mulai €7,90/bln | 2 vCPU AMD, 2 GB RAM NVMe | Sangat stabil, transparan tanpa jebakan promo | Lebih mahal dibanding VPS lokal/promo Asia; butuh verifikasi identitas |

---

### 1.3 Checklist Optimasi Teknis agar Lebih Ringan
Urutan berdasarkan dampak terbesar terhadap biaya dan performa:

1. **Pangkas atau Offload `stockfish-full.wasm` (95 MB → ~4 MB):**
   - Jika tidak wajib memakai varian Full, hapus penyalinan `stockfish-full` di `scripts/prepare-engine.mjs` dan sembunyikan opsi `full` di `src/components/EngineOptions.tsx`.
   - Jika tetap dibutuhkan, taruh file `.wasm` di CDN/Object Storage (mis. Cloudflare R2) dengan header `Cache-Control: public, max-age=31536000, immutable` dan aktifkan Brotli/Gzip.
2. **Tuning Memori Backend (`server/`):**
   - Ubah `activeHashes >= 2` menjadi `activeHashes >= 1` di `server/app.mjs` untuk memotong lonjakan RAM auth hingga 50% pada VPS 1 GB / container 512 MB.
   - Turunkan `max: 10` menjadi `max: 5` pada pool PostgreSQL di `server/db.mjs` untuk skala kecil.
   - Tambahkan pembersihan periodik tabel `sessions` (`DELETE FROM sessions WHERE expires_at <= now()`), karena saat ini di `server/index.mjs` hanya dieksekusi saat startup.
3. **Kompresi HTTP untuk `/api/state` dan Aset Statis:**
   - Aktifkan Gzip/Brotli di Nginx/Caddy (atau `node:zlib`) karena `GET /api/state` mengirim seluruh `user_state` (termasuk hingga 20 cache review permainan di `kuda-game-reviews`) sebagai JSON mentah.
4. **Sederhanakan Arsitektur Sesuai Kebutuhan:**
   - **Jika tanpa akun/sync:** Bypass `AuthGate` di `src/main.tsx` dan sembunyikan menu `Profil` di `src/App.tsx` & `src/pages/More.tsx` → deploy 100% static (Rp0).
   - **Jika perlu akun di 1 VPS termurah:** Pertimbangkan migrasi PostgreSQL ke **SQLite** agar tidak perlu menjalankan container database terpisah.
5. **Self-Host Database Puzzle CC0 (Untuk Skala Publik / Komersial):**
   - Unduh `lichess_db_puzzle.csv.zst` dari `https://database.lichess.org/#puzzles`, filter sesuai tema/rating, dan sajikan dari database/API sendiri agar tidak terkena rate-limit `429` dari live API Lichess.

---

## 2. Strategi Legal, Hak Cipta & Kepatuhan

### 2.1 Audit Lisensi Komponen dalam Repository
Berdasarkan `THIRD_PARTY_NOTICES.md`, `public/engine/COPYING.txt`, `public/pieces/ATTRIBUTION.md`, `public/pieces/LICHESS-COPYING.md`, dan `docs/OPENING_AUDIT.md`:

| Komponen | Lokasi di Repo | Lisensi | Boleh Non-Komersial / Donasi? | Boleh Komersial? | Kewajiban / Catatan Penting |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Kode Utama (`Kuda Chess Studio`)** | Root repo (`src/`, `server/`) | **Belum ada file `LICENSE`** *(tercatat `by FechL` di `AboutModal.tsx`)* | Jika karya sendiri: Ya | Jika karya sendiri: Ya | **Wajib tambahkan `LICENSE`** jika kamu pemilik aslinya. Jika milik orang lain, tidak boleh dipublish/dikomersialkan tanpa izin tertulis. |
| **Stockfish & Stockfish.js** | `public/engine/` | **GNU GPL v3** | Ya | Ya *(dengan syarat)* | Sertakan `COPYING.txt`, atribusi, dan akses source code Stockfish. Lihat analisis mendalam di bagian 2.2. |
| **Bidak Classic (Cburnett) & Merida** | `public/pieces/` | **GNU GPL v2+** | Ya | Ya *(dengan syarat)* | Sertakan `ATTRIBUTION.md`, `LICHESS-COPYING.md`, & `LICENSE`. Jika ingin closed-source tanpa GPL, ganti ke **Celtic (MIT)**. |
| **Bidak Celtic** | `public/pieces/celtic/` | **MIT** | Ya | Ya | Bebas komersial & closed-source; cukup pertahankan file `LICENSE`. |
| **Opening Book & Opening Lines** | `src/data/opening-*.json` | **CC0 (Public Domain)** | Ya | Ya | Berasal dari `lichess-org/chess-openings`; bebas tanpa batasan hak cipta. |
| **Teks Akademi & Penjelasan Opening** | `src/data/content.ts`, `academy.ts`, `academy-lessons.json` | **Karya Asli** | Ya | Ya | Ditulis asli (tidak menyalin teks platform lain); partai historis seperti Morphy 1858 berstatus domain publik. |
| **ObsidianUI Dashboard Shell** | `src/components/block/` | **MIT** | Ya | Ya | Pertahankan copyright notice MIT (`THIRD_PARTY_NOTICES.md`). |
| **Library npm (`react`, `chess.js`, `pg`, dll.)** | `package.json` | **MIT / ISC / Apache-2.0** | Ya | Ya | Umumnya permisif; aman untuk donasi maupun komersial. |

> **Peringatan aset baru:** Jika di masa depan ingin menambah tema bidak dari Lichess (`LICHESS-COPYING.md`), **hindari tema berlisensi `CC BY-NC-SA`** (seperti `california`, `maestro`, `horsey`, `fresca`, `cardinal`) karena klausul `NC` melarang penggunaan komersial. Pilih hanya yang berlisensi `MIT`, `CC0`, atau `Apache-2.0`.

---

### 2.2 Analisis Mendalam GPL v3 (Stockfish WebAssembly)

Lisensi **GPL v3 tidak pernah melarang komersialisasi maupun donasi**. Isu utamanya murni soal **kewajiban membuka source code (*copyleft*)**:

1. **Skenario 1 — Non-Komersial atau Gratis + Donasi Sukarela (Paling Aman):**
   - Tidak ada satu pun komponen di repo ini yang melarang donasi (`NC`).
   - Rilis source code proyek di bawah **GPL v3** (mis. di GitHub), pertahankan semua file lisensi, dan pastikan seluruh fitur tetap gratis (donasi murni sukarela untuk mendukung pengembang/server, bukan *paywall* fitur).
2. **Skenario 2 — Komersial dengan Frontend Open-Source (GPL v3):**
   - Sah secara hukum: kamu tetap menjalankan Stockfish WASM di browser user (biaya server super murah), kode frontend terbuka di bawah GPL v3, sementara kamu memonetisasi **hosting/cloud sync, paket konten kurasi, AI Coach API di backend, atau layanan B2B pelatih/klub**.
3. **Skenario 3 — Komersial dengan Frontend Tertutup (*Closed-Source / Proprietary*):**
   - **Area abu-abu pada Web Worker / UCI:** Banyak produk web komersial tetap menjalankan `stockfish.js` di Web Worker sambil menutup kode UI-nya, dengan argumen bahwa Stockfish berjalan di proses terpisah dan berkomunikasi hanya lewat protokol teks standar **UCI (`postMessage`)** sehingga dianggap *aggregate*, bukan satu *combined work*. Namun interpretasi ini **tetap memiliki risiko hukum berbeda-beda**; jika memilih jalur ini, kamu tetap wajib menampilkan kredit Stockfish, menyertakan teks GPL v3, tidak mengobfuskasi file `stockfish.js`/`stockfish.wasm`, dan menyediakan tautan langsung ke source code versi Stockfish & `stockfish.js` yang dipakai.
   - **Cara paling bersih untuk *Closed-Source* (Server-Side SaaS):** Jalankan Stockfish hanya di **server backend** (karena Stockfish berlisensi **GPL v3**, bukan AGPL v3, interaksi lewat API jaringan tidak memicu kewajiban distribusi biner ke klien). **Konsekuensinya:** biaya server melonjak drastis karena seluruh komputasi CPU catur berpindah ke servermu.

---

### 2.3 Kepatuhan API Pihak Ketiga (Lichess & Chess.com)

1. **Lichess API & Database (`src/lib/lichess-puzzles.ts`, `src/lib/online-games.ts`):**
   - **Status komersial:** Terms of Service Lichess **secara eksplisit mengizinkan** penggunaan API dan dataset mereka (yang berlisensi **CC0**) untuk proyek pribadi maupun **komersial**.
   - **Kewajiban:** Patuhi *fair usage* (rate limit, tidak spam, cache hasil — kode saat ini sudah baik karena men-cache maksimal 5 puzzle per filter di `localStorage`). Untuk produk komersial berskala besar, lebih andal mengunduh dump `lichess_db_puzzle.csv.zst` (CC0) dan menyajikannya dari server sendiri.

2. **Chess.com Published-Data API (`src/lib/online-games.ts`):**
   - **Status komersial:** Chess.com PubAPI **mengizinkan penggunaan komersial**, **TETAPI dengan syarat IP dan merek yang ketat**:
     - **Dilarang menyalin** palet warna papan Chess.com, desain bidak, efek suara, glyph klasifikasi langkah, layout UI, maupun **nama fitur merek dagang mereka (secara khusus dicontohkan: `"Game Review"`)**.
     - **Wajib mencantumkan disclaimer non-afiliasi** yang jelas (mis. *"Aplikasi ini tidak berafiliasi dengan Chess.com"*).
   - **Tindakan yang disarankan untuk Kuda Chess Studio sebelum komersial:**
     1. Ganti label bahasa Inggris `"Game Review"` menjadi nama fitur orisinal (mis. `"Match Analysis"` / `"Evaluasi Partai"`).
     2. Tambahkan pernyataan tegas di halaman *Tentang* (`src/components/AboutModal.tsx`) bahwa Kuda Chess Studio **independen dan tidak berafiliasi dengan Chess.com maupun Lichess**.
     3. Rapikan daftar referensi kompetitor (Chess.com, Chessify, ChessTempo) di `AboutModal.tsx` agar tidak terkesan ada kerja sama resmi; sisakan hanya atribusi lisensi wajib.

---

### 2.4 Kesiapan Pembayaran & Administrasi di Indonesia
- **Payment Gateway (Midtrans / Xendit):** Keduanya mendukung **pendaftaran perorangan (non-PT/CV)** cukup dengan KTP, foto/tautan produk digital, dan rekening bank pribadi. Tidak ada biaya pendaftaran atau bulanan tetap di paket standar.
- **Biaya QRIS:** Mengikuti regulasi MDR QRIS nasional (umumnya **0,7%** untuk transaksi reguler di luar ketentuan khusus nominal mikro; cek juga apakah ada *processing fee* tetap di masing-masing gateway sebelum integrasi).
- **Legalitas lanjutan:** Tahap validasi awal bisa berjalan sebagai usaha perorangan; ketika pendapatan sudah rutin, urus **NIB (OSS)** / **PT Perorangan** serta pencatatan pajak sesuai ketentuan UMKM/usaha digital yang berlaku.

---

## 3. Strategi Komersialisasi & Pemasaran

### 3.1 Posisi Produk & Fokus Pasar
- **Jangan bersaing head-to-head dengan fitur gratis Lichess.** Pemain catur tidak akan membayar hanya untuk papan analisis + Stockfish mentah.
- **Keunggulan alami Kuda Chess Studio:** Platform belajar catur **berbahasa Indonesia yang natural dan terstruktur** (Akademi interaktif + Opening Explorer dengan *spaced repetition* 1/3/7/14/30 hari + latihan ulang kesalahan).
- **Strategi Geografis: Fokus Indonesia Dulu (80% Effort) → Global Kemudian.**
  - *Mengapa Indonesia dulu:* Kompetisi produk lokal terstruktur sangat rendah, komunitas catur lokal (pelajar, kampus, klub daerah, penonton konten catur) sangat besar, dan biaya akuisisi jauh lebih murah dibanding pasar AS/Eropa.
  - *Kapan ekspansi global:* Karena aplikasi sudah bilingual (`id`/`en`), ekspansi global (via Stripe/LemonSqueezy/Paddle) dilakukan setelah retensi dan konversi pembayaran di Indonesia terbukti kuat.

---

### 3.2 Apa yang Ditawarkan Jika User Membayar? (Value Proposition)

| Pilar Value | Fitur Gratis (Akuisisi User) | Fitur Berbayar (Monetisasi) |
| :--- | :--- | :--- |
| **Analisis & Coach** | Papan analisis, Stockfish Lite lokal, *rule-based coach notes*, *retry mistakes* | **AI Chess Coach Bahasa Indonesia** (penjelasan langkah berbasis LLM: alasan blunder, ancaman terlewat, rencana strategis) + opsional Cloud Engine depth tinggi |
| **Kurikulum & Opening** | 2–3 opening pengantar & 2–3 modul akademi dasar | **Seluruh kurikulum berjenjang** (0–800, 800–1400, 1400+ Elo), puluhan repertoire opening lengkap + *spaced repetition* penuh |
| **Analitik Pribadi** | Riwayat & statistik dasar lokal | **Dashboard Kelemahan Pribadi** (opening terlemah, pola taktik paling sering gagal, tren akurasi lintas waktu — model ala *Aimchess*) |
| **Penyimpanan & Sync** | `localStorage` perangkat (ekspor/impor PGN tetap gratis) | **Cloud Sync lintas perangkat** (PostgreSQL) & penyimpanan koleksi tanpa batas |
| **B2B Pelatih & Klub** | — | **Dashboard Pelatih/Sekolah:** pantau progres murid, kirim PR posisi/PGN, buat repertoire khusus klub |

---

### 3.3 Model Harga yang Direkomendasikan
Gunakan **Freemium** dikombinasikan dengan 3 jalur pendapatan sesuai karakter pasar Indonesia:

1. **Langganan Bulanan / Tahunan (*Subscription*):**
   - Cocok untuk fitur yang memiliki biaya berkelanjutan (AI Coach API, Cloud Sync, Analitik).
   - Kisaran harga ramah pasar Indonesia: **Rp29.000 – Rp59.000/bulan** (atau paket tahunan diskon ~25–35%).
2. **Beli Putus Paket Kursus / Repertoire (*One-Time Purchase* — Model ala *Chessable*):**
   - Sangat cocok bagi pelajar/pemain Indonesia yang enggan berlangganan bulanan.
   - Contoh: **Rp49.000 – Rp149.000 sekali bayar** untuk membuka akses permanen 1 paket repertoire (mis. *"Paket Lengkap Pertahanan Hitam: Sicilian & Caro-Kann"*). Margin sangat tinggi karena biaya server nyaris nol.
3. **Paket B2B Klub, Sekolah, & Pelatih Privat (Cashflow Tercepat):**
   - Contoh: **Rp250.000 – Rp500.000/bulan** per klub/pelatih (untuk 20–50 siswa). Segmen ini lebih bersedia membayar rutin karena membutuhkan alat pengajaran berbahasa Indonesia yang rapi.

---

### 3.4 Strategi Pemasaran Bertahap

#### Tahap 1 — Organik & Komunitas (Bulan 1–2, Modal Minim)
- **Konten Video Pendek (TikTok, Instagram Reels, YouTube Shorts):** Rekam analisis jebakan opening 30–60 detik, blunder viral, atau *review* partai penonton langsung memakai antarmuka Kuda Chess Studio. Ini promosi paling murah dan langsung mendemonstrasikan kualitas produk.
- **Komunitas & Turnamen Mini:** Aktif di grup catur Indonesia (Facebook, Discord, UKM catur kampus, klub daerah). Sponsori turnamen catur online komunitas dengan hadiah kecil (**Rp200.000 – Rp500.000**) — ROI akuisisi pengguna aktifnya sering jauh lebih tinggi dibanding sekali bayar iklan.
- **SEO Bahasa Indonesia:** Buat halaman landing/artikel untuk kata kunci lokal (mis. *"belajar Italian Game pemula"*, *"cara latihan taktik catur"*) yang langsung mengarah ke latihan interaktif di aplikasi.

#### Tahap 2 — Micro-Creator & Pelatih (Bulan 3+, Setelah Konversi Terbukti)
- **Hindari langsung endorse influencer hiburan besar di awal** (biaya mahal, audiens belum tentu ingin latihan catur serius).
- Gandeng **micro-creator catur / streamer lokal (1.000–50.000 follower)** serta **pelatih/atlet (MN/FM/WFM)** yang audiensnya memang ingin naik Elo.
- Gunakan **skema afiliasi / bagi hasil (komisi 20–30% per penjualan lewat kode promo)** agar risiko modal terbakar di depan nol.

---

### 3.5 Estimasi Modal Awal & Operasional

| Skenario | Domain | Server / Hosting | Payment Gateway | AI / Promosi | Total Modal Awal (Estimasi) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Validasi MVP Hemat** *(Engine di browser)* | Rp150rb–Rp300rb/thn | Rp0 (Static/Oracle Free) atau Rp55rb–Rp150rb/bln (VPS lokal/Tencent) | Rp0 tetap *(MDR ~0,7% QRIS)* | Rp0 (organik) – Rp500rb (tes turnamen/iklan kecil) | **Rp300.000 – Rp1.000.000** |
| **2. Komersial Awal** *(+ AI Coach & Promosi)* | Rp150rb–Rp300rb/thn | Rp150rb–Rp350rb/bln (VPS 2–4 GB + backup) | Rp0 tetap *(per transaksi)* | Rp300rb–Rp1jt/bln (AI kuota) + Rp1jt–Rp3jt (promosi 1–3 bln) | **Rp2.000.000 – Rp5.000.000** |
| **3. Komersial Backend Engine** *(Full Closed-Source SaaS)* | Rp150rb–Rp300rb/thn | Rp500rb–Rp2jt+/bln (CPU tinggi + worker queue) | Rp0 tetap *(per transaksi)* | Sama seperti Skenario 2 | **Rp3.500.000 – Rp8.000.000+** |

---

## 4. Rencana Aksi Bertahap (Roadmap 90 Hari)

### Hari 1–30: Fondasi Teknis & Legal
- [ ] Tentukan status kepemilikan kode & tambahkan file `LICENSE` di root repository.
- [ ] Putuskan model awal: **Gratis Static (Rp0)**, **Gratis + Donasi (GPL v3)**, atau **Freemium Komersial**.
- [ ] Optimasi build: putuskan hapus/offload `stockfish-full.wasm` (95 MB) agar loading & hosting ringan.
- [ ] Jika menuju komersial: ganti label `"Game Review"`, tambah disclaimer non-afiliasi Chess.com/Lichess di `AboutModal.tsx`, dan siapkan self-host puzzle dari dump CC0 Lichess.
- [ ] Deploy versi produksi dengan domain sendiri + Cloudflare CDN + kompresi Gzip/Brotli.

### Hari 31–60: Akuisisi 100–500 Pengguna Awal (Validasi Produk)
- [ ] Publikasikan 15–30 video pendek (TikTok/Reels/Shorts) menggunakan tampilan papan aplikasi.
- [ ] Sebarkan ke komunitas catur lokal/kampus dan adakan 1–2 turnamen mini komunitas.
- [ ] Kumpulkan feedback: ukur fitur mana yang paling sering dipakai ulang (Opening Trainer, Akademi, Game Review, atau Bot).

### Hari 61–90: Aktivasi Monetisasi Terukur
- [ ] Integrasikan payment gateway (Midtrans/Xendit QRIS) + tabel `subscriptions`/`entitlements` di PostgreSQL.
- [ ] Luncurkan penawaran berbayar pertama (pilih salah satu dulu agar fokus: **Paket Kursus Repertoire One-Time**, **AI Coach Pro Bulanan**, atau **Pilot B2B ke 3–5 klub/pelatih catur**).
- [ ] Buka program afiliasi (komisi 20–30%) untuk micro-creator dan pelatih catur lokal.
