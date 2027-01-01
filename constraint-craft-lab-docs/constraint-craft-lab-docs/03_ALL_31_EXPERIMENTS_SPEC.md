# 03 — Spesifikasi Fungsional Lengkap 31 Eksperimen

Dokumen ini menjadi acuan wajib bagi AI/developer dalam mengimplementasikan setiap file di `src/experiments/`. Semua modul harus interaktif, memiliki kontrol input nyata, dan mematuhi aturan batasannya.

---

## Kelompok A: UI & Layout (Hari 01 – Hari 10)

### Day 01 — `Day01_EditorialMetricCard.tsx`
- **Judul:** Editorial Metric Card
- **Constraint:** Maksimal 2 warna netral + 1 warna aksen (`#2563EB`), tanpa ikon dekoratif maupun grafik hiasan.
- **Fitur Wajib:**
  - Kartu KPI editorial dengan angka utama monospace berukuran besar, label periode, delta persentase positif/negatif, dan catatan konteks singkat.
  - Panel kontrol di samping/bawah kartu untuk mengubah judul metrik, nilai utama, nilai pembanding periode sebelumnya, dan arah tren secara real-time.

### Day 02 — `Day02_ContrastRatioChecker.tsx`
- **Judul:** Live Contrast Checker
- **Constraint:** Hitung rasio kontras WCAG 2.1 secara murni menggunakan rumus luminansi relatif (tanpa library warna eksternal).
- **Fitur Wajib:**
  - Dua input warna (color picker + input HEX tervalidasi) untuk Foreground dan Background, plus tombol *Swap Colors*.
  - Tampilkan rasio kontras presisi (`contoh: 8.42 : 1`) dan status lulus/gagal untuk `AA Normal (4.5:1)`, `AA Large (3.0:1)`, `AAA Normal (7.0:1)`, dan `AAA Large (4.5:1)`.
  - Kartu pratinjau langsung dengan contoh teks paragraf dan tombol menggunakan pasangan warna tersebut.

### Day 03 — `Day03_SegmentedPillSwitch.tsx`
- **Judul:** Segmented Pill Switcher
- **Constraint:** Indikator latar belakang aktif harus bergeser mulus menggunakan `transform: translateX(...)` berdasarkan pengukuran elemen DOM aktif.
- **Fitur Wajib:**
  - Kontrol segmen berisi 4 opsi tampilan (misalnya: `Overview`, `Analytics`, `Releases`, `Settings`) dengan dukungan navigasi keyboard panah kiri/kanan.
  - Panel konten di bawahnya berubah sesuai tab aktif lengkap dengan opsi mengubah ukuran komponen (`Compact` vs `Comfortable`).

### Day 04 — `Day04_MinimalToastStack.tsx`
- **Judul:** Minimal Toast Stack
- **Constraint:** Maksimal 3 toast aktif bersamaan; jika toast ke-4 dipicu, toast terlama otomatis dihapus; timer jeda saat kursor melakukan *hover*.
- **Fitur Wajib:**
  - Tombol pemicu untuk 3 jenis toast (`Neutral Info`, `Action Confirmed`, `Validation Warning`) + tombol `Clear All`.
  - Setiap toast memiliki progress bar sisa waktu mundur, jeda otomatis saat `onMouseEnter`, dan tombol tutup manual.

### Day 05 — `Day05_AccessibleModalDrawer.tsx`
- **Judul:** Accessible Modal & Drawer
- **Constraint:** Fokus keyboard terkunci di dalam dialog (*focus trap*) saat terbuka dan kembali ke tombol pemicu saat ditutup.
- **Fitur Wajib:**
  - Dua pemicu terpisah: `Open Center Modal` dan `Open Side Drawer`.
  - Mendukung penutupan via tombol `Escape`, klik *backdrop*, atau tombol tutup, serta mengunci scroll latar saat terbuka.

### Day 06 — `Day06_SingleOpenAccordion.tsx`
- **Judul:** Single-Open Accordion
- **Constraint:** Hanya maksimal 1 item yang dapat terbuka dalam satu waktu dengan transisi tinggi mulus tanpa *layout jump*.
- **Fitur Wajib:**
  - Daftar 5 topik teknis arsitektur frontend dengan atribut ARIA lengkap (`aria-expanded`, `aria-controls`).
  - Opsi toggle `Allow Collapse All` untuk mengizinkan menutup semua item vs selalu menjaga 1 item terbuka.

### Day 07 — `Day07_KeyboardCommandPalette.tsx`
- **Judul:** Keyboard Command Palette
- **Constraint:** Navigasi daftar perintah dan eksekusi aksi dapat dilakukan 100% tanpa mouse (`ArrowUp`, `ArrowDown`, `Enter`, `Escape`).
- **Fitur Wajib:**
  - Input pencarian instan yang menyaring 12 perintah aksi berdasarkan nama maupun kategori.
  - Sorotan item aktif mengikuti keyboard maupun mouse, dan mengeksekusi perintah menampilkan log aksi terakhir di panel bawah.

### Day 08 — `Day08_SmartPricingToggle.tsx`
- **Judul:** Smart Pricing & Tier Toggle
- **Constraint:** Perhitungan harga bulanan, tahunan, dan nominal penghematan dihitung otomatis dari satu sumber data tarif dasar.
- **Fitur Wajib:**
  - Switch `Monthly` vs `Annual (Save 20%)` dengan 3 kartu paket (`Starter`, `Pro Studio`, `Team`).
  - Menampilkan harga per bulan, total tagihan tahunan, nominal rupiah/dolar yang dihemat, dan selector paket aktif.

### Day 09 — `Day09_MultiStepStepper.tsx`
- **Judul:** Multi-Step Progress Stepper
- **Constraint:** Pengguna tidak dapat melompat ke langkah berikutnya sebelum seluruh field wajib pada langkah aktif valid.
- **Fitur Wajib:**
  - Alur 3 langkah: `1. Project Identity`, `2. Constraint Setup`, `3. Review & Confirm`.
  - Pesan validasi inline per field, indikator langkah selesai (centang), tombol `Back` / `Next`, dan ringkasan akhir sebelum konfirmasi.

### Day 10 — `Day10_StateGallerySwitcher.tsx`
- **Judul:** Empty, Loading & Error States
- **Constraint:** Ketiga *state* UI berbagi kerangka kontainer dan tinggi minimum yang konsisten agar tidak terjadi pergeseran layout.
- **Fitur Wajib:**
  - Switcher 4 kondisi: `Loaded Data`, `Empty State`, `Loading Skeleton`, dan `Network Error` (lengkap dengan tombol `Retry` yang menyimulasikan pemulihan ke data berhasil).

---

## Kelompok B: Logic & Tools (Hari 11 – Hari 20)

### Day 11 — `Day11_FairSplitBill.tsx`
- **Judul:** Fair Split-Bill Calculator
- **Constraint:** Total pembagian seluruh peserta harus selalu sama persis dengan total tagihan akhir (sisa pembulatan didistribusikan secara transparan).
- **Fitur Wajib:**
  - Input total tagihan, persentase pajak/servis, dan daftar peserta (tambah/hapus peserta).
  - Dua mode pembagian: `Equal Split` (bagi rata) dan `Custom Amount / Weight` dengan indikator selisih jika total belum pas.

### Day 12 — `Day12_TimezoneScheduler.tsx`
- **Judul:** Timezone & WITA Scheduler
- **Constraint:** Konversi waktu lintas zona menggunakan `Intl.DateTimeFormat` standar browser tanpa library tanggal eksternal.
- **Fitur Wajib:**
  - Slider jam referensi (`00:00` – `23:30` dalam kelipatan 30 menit) berbasis **WITA (Asia/Makassar, UTC+8)**.
  - Menampilkan waktu padanan secara serentak untuk `WITA (Bali)`, `WIB (Jakarta)`, `UTC`, `JST (Tokyo)`, dan `PST (San Francisco)` beserta label `Working Hours` vs `Off Hours`.

### Day 13 — `Day13_SortFilterTable.tsx`
- **Judul:** Interactive Sort & Filter Table
- **Constraint:** Seluruh operasi pencarian, filter, dan pengurutan berjalan secara *immutable* (`[...data]`) tanpa memodifikasi array sumber.
- **Fitur Wajib:**
  - Tabel 12 entri komponen/tugas dengan kolom `Name`, `Category`, `Complexity (1-5)`, `Bundle Size (KB)`, dan `Status`.
  - Pencarian nama, filter kategori, dan klik header kolom untuk sort `ASC` / `DESC` / `Default`.

### Day 14 — `Day14_TagChipManager.tsx`
- **Judul:** Tag & Chip Input Manager
- **Constraint:** Mencegah duplikat *case-insensitive*, mendukung penambahan via `Enter` atau tanda koma `,`, dan menghapus tag terakhir saat menekan `Backspace` pada input kosong.
- **Fitur Wajib:**
  - Input tag interaktif dengan batas maksimal tag (misalnya maksimal 8 tag) + indikator sisa kuota.
  - Daftar tag saran cepat (*quick suggestions*) yang hilang otomatis saat sudah dipilih, serta tombol salin daftar tag.

### Day 15 — `Day15_PrecisionStopwatch.tsx`
- **Judul:** Precision Stopwatch & Lap Log
- **Constraint:** Pengukuran waktu berbasis selisih `performance.now()` agar tidak meleset akibat *drift* `setInterval`.
- **Fitur Wajib:**
  - Tampilan waktu `MM:SS.ms` monospace, tombol `Start / Pause`, `Lap`, dan `Reset`.
  - Tabel riwayat *lap* yang menampilkan durasi *lap* tersebut, waktu kumulatif, serta menandai otomatis *lap* tercepat (`Fastest`) dan terlambat (`Slowest`) jika minimal ada 2 lap.

### Day 16 — `Day16_HabitStreakMatrix.tsx`
- **Judul:** Daily Habit & Streak Matrix
- **Constraint:** Perubahan status langsung tersimpan ke `localStorage` (`ccl31:day16:habits`) dengan perhitungan persentase penyelesaian harian dan mingguan otomatis.
- **Fitur Wajib:**
  - Matriks 5 kebiasaan inti × 7 hari (`Mon`–`Sun`) dengan sel checkbox interaktif yang ramah keyboard.
  - Tambah kebiasaan baru, hapus kebiasaan, lihat skor konsistensi mingguan (%), dan tombol `Reset Week`.

### Day 17 — `Day17_TextDiffCounter.tsx`
- **Judul:** Text Diff & Word Counter
- **Constraint:** Analisis statistik teks dan perbandingan dua versi teks berjalan instan secara lokal per baris.
- **Fitur Wajib:**
  - Dua panel teks (`Original Text` vs `Revised Text`) lengkap dengan tombol `Load Sample Diff`.
  - Menampilkan jumlah kata, karakter (dengan/tanpa spasi), kalimat, estimasi waktu baca, dan daftar perbandingan baris (`Unchanged`, `Added`, `Removed`).

### Day 18 — `Day18_JsonFormatterValidator.tsx`
- **Judul:** JSON Formatter & Validator
- **Constraint:** Menangkap error `JSON.parse` dengan aman dan menampilkan pesan kesalahan yang mudah dipahami tanpa menghentikan aplikasi.
- **Fitur Wajib:**
  - Area input JSON mentah dengan tombol `Format (2 Spaces)`, `Minify`, `Load Sample`, dan `Copy Output`.
  - Banner status valid/invalid + ringkasan struktur (jumlah key root dan tipe data) saat JSON valid.

### Day 19 — `Day19_UnitStorageConverter.tsx`
- **Judul:** Unit & Storage Converter
- **Constraint:** Konversi dua arah secara real-time saat pengguna mengetik di salah satu sisi input tanpa loop pembaruan tak terbatas.
- **Fitur Wajib:**
  - Dua mode konverter: `Digital Storage` (`Bytes`, `KB`, `MB`, `GB`, `TB` — dengan pilihan basis biner `1024` vs desimal `1000`) dan `Temperature` (`Celsius`, `Fahrenheit`, `Kelvin`).

### Day 20 — `Day20_WeightedDecisionWheel.tsx`
- **Judul:** Weighted Decision Wheel
- **Constraint:** Probabilitas pemilihan berbanding lurus dengan bobot numerik tiap opsi menggunakan algoritma *weighted random selection*.
- **Fitur Wajib:**
  - Daftar opsi dengan input nama dan angka bobot (`1`–`10`), serta persentase peluang aktual yang dihitung otomatis.
  - Tombol `Pick Weighted Option` dengan animasi acak singkat, sorotan pemenang, dan riwayat 5 hasil terakhir.

---

## Kelompok C: Motion & Accessibility (Hari 21 – Hari 31)

### Day 21 — `Day21_EasingCurveLab.tsx`
- **Judul:** Easing & Spring Curve Lab
- **Constraint:** Visualisasi kurva SVG `cubic-bezier` sinkron 100% dengan nilai koordinat `(x1, y1, x2, y2)` yang diterapkan pada elemen uji.
- **Fitur Wajib:**
  - Pilihan preset (`Linear`, `Ease Out`, `Ease In Out`, `Snappy Overshoot`) + 4 slider parameter `cubic-bezier`.
  - Grafik kurva SVG interaktif, trek bola uji animasi dengan tombol `Replay Motion`, dan tombol salin kode CSS `transition-timing-function`.

### Day 22 — `Day22_InteractiveTiltCard.tsx`
- **Judul:** Magnetic Hover & Tilt Card
- **Constraint:** Efek rotasi 3D dibatasi maksimal `±8deg` dan otomatis dinonaktifkan jika toggle *Reduced Motion* aktif.
- **Fitur Wajib:**
  - Kartu showcase interaktif yang merespons posisi kursor dengan rotasi perspektif halus dan reset mulus saat `onMouseLeave`.
  - Slider intensitas kemiringan dan switch `Respect Reduced Motion`.

### Day 23 — `Day23_ReadingProgressToc.tsx`
- **Judul:** Reading Progress & TOC Sync
- **Constraint:** Pelacakan posisi baca dihitung dari container scrollable internal tanpa mengganggu scroll halaman utama.
- **Fitur Wajib:**
  - Panel artikel teknis 4 bagian dengan *reading progress bar* di bagian atas dan daftar isi (*Table of Contents*) di sisi kiri.
  - Item daftar isi aktif otomatis tersorot saat pengguna menggulir artikel, dan dapat diklik untuk *smooth scroll* ke bagian terkait.

### Day 24 — `Day24_CopyFeedbackButton.tsx`
- **Judul:** Copy-to-Clipboard Micro-Feedback
- **Constraint:** Setiap aksi salin memperbarui region `aria-live="polite"` untuk pembaca layar dan mengembalikan status tombol setelah 2000ms.
- **Fitur Wajib:**
  - Daftar 4 token/snippet siap salin dengan tombol salin yang berubah menjadi `Copied ✓` selama 2 detik.
  - Panel inspeksi *Accessibility Live Region Log* yang menampilkan teks pengumuman `aria-live` secara nyata.

### Day 25 — `Day25_ViewportSandbox.tsx`
- **Judul:** Responsive Viewport Sandbox
- **Constraint:** Pratinjau komponen merespons lebar kontainer sandbox (`375px`, `768px`, `100%`) sehingga simulasi responsif akurat di layar desktop.
- **Fitur Wajib:**
  - Tombol preset ukuran layar: `Mobile (375px)`, `Tablet (768px)`, dan `Desktop (Full)` + tampilan ukuran piksel aktual kontainer.
  - Komponen kartu profil/produk di dalamnya menyesuaikan susunan kolom dari vertikal ke horizontal sesuai mode viewport.

### Day 26 — `Day26_ShortcutInspector.tsx`
- **Judul:** Keyboard Shortcut Inspector
- **Constraint:** Menangkap kombinasi tombol modifier (`Ctrl`, `Shift`, `Alt`, `Meta`) + tombol utama secara akurat dan menampilkan `event.code` serta `event.key`.
- **Fitur Wajib:**
  - Area pendeteksi aktif yang menampilkan tombol virtual menyala saat ditekan, detail `key`, `code`, dan daftar 8 riwayat kombinasi tombol terakhir.

### Day 27 — `Day27_SkeletonShimmerLoader.tsx`
- **Judul:** Skeleton Shimmer Loader
- **Constraint:** Dimensi elemen skeleton mencocokkan struktur kartu konten asli untuk mencegah *Cumulative Layout Shift (CLS)*.
- **Fitur Wajib:**
  - Simulasi pemuatan daftar 3 kartu proyek dengan animasi shimmer CSS murni, pilihan durasi simulasi (`800ms`, `1500ms`, `2500ms`), dan tombol `Simulate Reload`.

### Day 28 — `Day28_ColorScaleGenerator.tsx`
- **Judul:** Color Token & Palette Generator
- **Constraint:** Menghasilkan 5 tingkat skala warna (`100`, `300`, `500`, `700`, `900`) dari satu warna HEX input menggunakan interpolasi HSL yang terkontrol.
- **Fitur Wajib:**
  - Input warna HEX dasar + swatch 5 tingkat warna dengan info rasio kontras teks putih/gelap di tiap tingkat.
  - Blok kode CSS Variables siap salin (`--brand-100` sampai `--brand-900`).

### Day 29 — `Day29_InputMaskValidator.tsx`
- **Judul:** Form Input Mask & Validation
- **Constraint:** Pemformatan karakter otomatis menjaga posisi/nilai bersih tanpa mengunci pengguna saat menghapus karakter (`Backspace`).
- **Fitur Wajib:**
  - Dua input terformat: Nomor Telepon Indonesia (`+62 8XX-XXXX-XXXX`) dan Kode Lisensi/Voucher (`XXXX-XXXX-XXXX`).
  - Validasi status real-time (`Incomplete`, `Valid Format`, `Invalid Prefix`) serta tampilan nilai mentah (*unmasked value*).

### Day 30 — `Day30_PresetDataSwitcher.tsx`
- **Judul:** Preset Data & Surface Switcher
- **Constraint:** Pergantian skenario data dan kepadatan tata letak (*density*) terjadi seketika tanpa *re-mount* atau *reload* halaman.
- **Fitur Wajib:**
  - Switcher 3 skenario domain (`SaaS Product Metrics`, `Academic Lab Research`, `Creative Studio Sprint`) dan 2 tingkat kepadatan (`Compact`, `Spacious`) yang memperbarui kartu ringkasan dan daftar metrik secara serentak.

### Day 31 — `Day31_LabSummaryExporter.tsx`
- **Judul:** Lab Summary & JSON Exporter
- **Constraint:** Menghasilkan laporan terstruktur langsung dari metadata registry dan data `localStorage` pengguna tanpa backend.
- **Fitur Wajib:**
  - Ringkasan statistik total eksperimen (`Live` vs `Scheduled`), distribusi per kategori, dan daftar eksperimen yang di-bookmark pengguna.
  - Pratinjau laporan + tombol unduh file nyata (`constraint-craft-lab-report.json` dan `constraint-craft-lab-report.md`).
