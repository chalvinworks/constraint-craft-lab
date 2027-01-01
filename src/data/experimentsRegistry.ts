import type React from 'react';
import type { ExperimentMeta, RegisteredExperiment } from '../types/experiment';

export const EXPERIMENTS_META: ExperimentMeta[] = [
  {
    day: 1,
    id: 'day-01',
    fileName: 'Day01_EditorialMetricCard',
    title: 'Editorial Metric Card',
    category: 'UI & Layout',
    constraintRule:
      'Maksimal 2 warna netral + 1 warna aksen (#2563EB), tanpa ikon dekoratif maupun grafik hiasan.',
    summary:
      'Kartu KPI editorial bertipografi tegas dengan kontrol langsung untuk judul metrik, angka utama, pembanding periode sebelumnya, dan arah tren.',
    acceptanceCriteria: [
      'Menampilkan angka utama monospace besar, label periode, delta persentase, dan catatan konteks.',
      'Panel kontrol real-time mengubah judul, nilai saat ini, nilai sebelumnya, dan tren.',
      'Mematuhi batasan palet 2 netral + 1 aksen #2563EB tanpa ikon/grafik dekoratif.',
    ],
  },
  {
    day: 2,
    id: 'day-02',
    fileName: 'Day02_ContrastRatioChecker',
    title: 'Live Contrast Checker',
    category: 'UI & Layout',
    constraintRule:
      'Hitung rasio kontras WCAG 2.1 secara murni menggunakan rumus luminansi relatif (tanpa library warna eksternal).',
    summary:
      'Pemeriksa rasio kontras warna foreground/background berbasis rumus luminansi relatif WCAG 2.1 lengkap dengan kartu pratinjau langsung.',
    acceptanceCriteria: [
      'Input color picker + HEX tervalidasi untuk Foreground dan Background beserta tombol Swap.',
      'Menampilkan rasio presisi dan status lulus/gagal AA Normal, AA Large, AAA Normal, AAA Large.',
      'Menyediakan pratinjau paragraf dan tombol secara langsung.',
    ],
  },
  {
    day: 3,
    id: 'day-03',
    fileName: 'Day03_SegmentedPillSwitch',
    title: 'Segmented Pill Switcher',
    category: 'UI & Layout',
    constraintRule:
      'Indikator latar belakang aktif harus bergeser mulus menggunakan transform: translateX(...) berdasarkan pengukuran elemen DOM aktif.',
    summary:
      'Kontrol segmen 4 opsi dengan indikator bergeser presisi hasil pengukuran DOM, navigasi keyboard panah kiri/kanan, dan mode ukuran Compact/Comfortable.',
    acceptanceCriteria: [
      '4 opsi (Overview, Analytics, Releases, Settings) dengan navigasi ArrowLeft/ArrowRight.',
      'Indikator aktif bergerak via transform: translateX berdasarkan posisi DOM aktual.',
      'Panel konten dinamis dan toggle ukuran Compact vs Comfortable.',
    ],
  },
  {
    day: 4,
    id: 'day-04',
    fileName: 'Day04_MinimalToastStack',
    title: 'Minimal Toast Stack',
    category: 'UI & Layout',
    constraintRule:
      'Maksimal 3 toast aktif bersamaan; jika toast ke-4 dipicu, toast terlama otomatis dihapus; timer jeda saat kursor melakukan hover.',
    summary:
      'Antrean notifikasi ringan dengan batas kapasitas ketat 3 item, progress bar hitung mundur, pause-on-hover, dan penutupan manual.',
    acceptanceCriteria: [
      'Pemicu untuk Neutral Info, Action Confirmed, Validation Warning, serta tombol Clear All.',
      'Toast ke-4 otomatis menggantikan toast terlama.',
      'Progress bar waktu mundur berhenti sementara saat di-hover.',
    ],
  },
  {
    day: 5,
    id: 'day-05',
    fileName: 'Day05_AccessibleModalDrawer',
    title: 'Accessible Modal & Drawer',
    category: 'UI & Layout',
    constraintRule:
      'Fokus keyboard terkunci di dalam dialog (focus trap) saat terbuka dan kembali ke tombol pemicu saat ditutup.',
    summary:
      'Implementasi modal terpusat dan side drawer yang aksesibel dengan focus trap, penguncian scroll latar, dan restorasi fokus otomatis.',
    acceptanceCriteria: [
      'Dua pemicu terpisah: Open Center Modal dan Open Side Drawer.',
      'Menutup via Escape, klik backdrop, atau tombol tutup.',
      'Fokus terperangkap dengan Tab/Shift+Tab dan kembali ke tombol pemicu saat ditutup.',
    ],
  },
  {
    day: 6,
    id: 'day-06',
    fileName: 'Day06_SingleOpenAccordion',
    title: 'Single-Open Accordion',
    category: 'UI & Layout',
    constraintRule:
      'Hanya maksimal 1 item yang dapat terbuka dalam satu waktu dengan transisi tinggi mulus tanpa layout jump.',
    summary:
      'Akordion 5 topik arsitektur frontend ber-ARIA lengkap dengan transisi tinggi grid mulus dan opsi Allow Collapse All.',
    acceptanceCriteria: [
      '5 topik teknis dengan aria-expanded dan aria-controls yang valid.',
      'Membuka satu item otomatis menutup item lain.',
      'Toggle Allow Collapse All untuk memilih apakah semua item boleh tertutup.',
    ],
  },
  {
    day: 7,
    id: 'day-07',
    fileName: 'Day07_KeyboardCommandPalette',
    title: 'Keyboard Command Palette',
    category: 'UI & Layout',
    constraintRule:
      'Navigasi daftar perintah dan eksekusi aksi dapat dilakukan 100% tanpa mouse (ArrowUp, ArrowDown, Enter, Escape).',
    summary:
      'Palet perintah interaktif berisi 12 aksi cepat dengan pencarian instan, navigasi keyboard penuh, dan log eksekusi aksi.',
    acceptanceCriteria: [
      'Pencarian menyaring 12 perintah berdasarkan nama maupun kategori.',
      'ArrowUp, ArrowDown, Enter, dan Escape berfungsi penuh tanpa mouse.',
      'Eksekusi perintah mencatat hasil ke panel log aksi terakhir.',
    ],
  },
  {
    day: 8,
    id: 'day-08',
    fileName: 'Day08_SmartPricingToggle',
    title: 'Smart Pricing & Tier Toggle',
    category: 'UI & Layout',
    constraintRule:
      'Perhitungan harga bulanan, tahunan, dan nominal penghematan dihitung otomatis dari satu sumber data tarif dasar.',
    summary:
      'Pembanding 3 paket harga dengan switch Monthly vs Annual (Save 20%), kalkulasi tagihan tahunan serta penghematan otomatis.',
    acceptanceCriteria: [
      'Switch Monthly vs Annual (Save 20%) untuk paket Starter, Pro Studio, dan Team.',
      'Menampilkan harga per bulan, total tahunan, dan nominal penghematan dari satu sumber tarif.',
      'Selector paket aktif memperbarui ringkasan pilihan.',
    ],
  },
  {
    day: 9,
    id: 'day-09',
    fileName: 'Day09_MultiStepStepper',
    title: 'Multi-Step Progress Stepper',
    category: 'UI & Layout',
    constraintRule:
      'Pengguna tidak dapat melompat ke langkah berikutnya sebelum seluruh field wajib pada langkah aktif valid.',
    summary:
      'Formulir terpandu 3 langkah dengan gerbang validasi ketat, pesan error inline per field, indikator centang, dan ringkasan konfirmasi.',
    acceptanceCriteria: [
      '3 langkah: Project Identity, Constraint Setup, dan Review & Confirm.',
      'Validasi inline mencegah perpindahan langkah jika ada field wajib belum valid.',
      'Indikator langkah selesai dan tombol Back/Next bekerja konsisten.',
    ],
  },
  {
    day: 10,
    id: 'day-10',
    fileName: 'Day10_StateGallerySwitcher',
    title: 'Empty, Loading & Error States',
    category: 'UI & Layout',
    constraintRule:
      'Ketiga state UI berbagi kerangka kontainer dan tinggi minimum yang konsisten agar tidak terjadi pergeseran layout.',
    summary:
      'Galeri pengalih 4 kondisi antarmuka (Loaded Data, Empty State, Loading Skeleton, Network Error) dengan dimensi stabil dan simulasi Retry.',
    acceptanceCriteria: [
      'Switcher 4 kondisi: Loaded Data, Empty State, Loading Skeleton, Network Error.',
      'Kontainer mempertahankan tinggi minimum konsisten tanpa layout shift.',
      'Tombol Retry pada Network Error memulihkan tampilan ke Loaded Data.',
    ],
  },
  {
    day: 11,
    id: 'day-11',
    fileName: 'Day11_FairSplitBill',
    title: 'Fair Split-Bill Calculator',
    category: 'Logic & Tools',
    constraintRule:
      'Total pembagian seluruh peserta harus selalu sama persis dengan total tagihan akhir (sisa pembulatan didistribusikan secara transparan).',
    summary:
      'Kalkulator patungan tagihan dengan pajak/servis, mode bagi rata dengan distribusi sisa pembulatan transparan, serta mode custom.',
    acceptanceCriteria: [
      'Input total tagihan, pajak/servis (%), dan tambah/hapus peserta.',
      'Mode Equal Split memastikan jumlah seluruh bagian tepat sama dengan total akhir.',
      'Mode Custom Amount menampilkan indikator selisih bila total belum pas.',
    ],
  },
  {
    day: 12,
    id: 'day-12',
    fileName: 'Day12_TimezoneScheduler',
    title: 'Timezone & WITA Scheduler',
    category: 'Logic & Tools',
    constraintRule:
      'Konversi waktu lintas zona menggunakan Intl.DateTimeFormat standar browser tanpa library tanggal eksternal.',
    summary:
      'Penjadwal rapat lintas zona waktu berbasis slider referensi WITA (Asia/Makassar) untuk 5 zona utama dengan indikator Working/Off Hours.',
    acceptanceCriteria: [
      'Slider referensi WITA 00:00–23:30 kelipatan 30 menit.',
      'Menampilkan WITA, WIB, UTC, JST, dan PST secara serentak via Intl.DateTimeFormat.',
      'Label Working Hours vs Off Hours otomatis per zona.',
    ],
  },
  {
    day: 13,
    id: 'day-13',
    fileName: 'Day13_SortFilterTable',
    title: 'Interactive Sort & Filter Table',
    category: 'Logic & Tools',
    constraintRule:
      'Seluruh operasi pencarian, filter, dan pengurutan berjalan secara immutable ([...data]) tanpa memodifikasi array sumber.',
    summary:
      'Tabel interaktif 12 entri komponen dengan pencarian, filter kategori, dan pengurutan kolom 3 tahap (ASC, DESC, Default) secara immutable.',
    acceptanceCriteria: [
      '12 entri dengan kolom Name, Category, Complexity (1-5), Bundle Size (KB), dan Status.',
      'Pencarian nama dan filter kategori real-time.',
      'Klik header kolom berganti urutan ASC, DESC, dan Default tanpa mutasi data sumber.',
    ],
  },
  {
    day: 14,
    id: 'day-14',
    fileName: 'Day14_TagChipManager',
    title: 'Tag & Chip Input Manager',
    category: 'Logic & Tools',
    constraintRule:
      'Mencegah duplikat case-insensitive, mendukung penambahan via Enter atau tanda koma, dan menghapus tag terakhir saat Backspace pada input kosong.',
    summary:
      'Pengelola chip/tag dengan kuota maksimal 8 tag, deteksi duplikat case-insensitive, saran cepat, dan tombol salin daftar tag.',
    acceptanceCriteria: [
      'Tambah tag via Enter atau koma, hapus tag terakhir via Backspace saat input kosong.',
      'Blokir duplikat case-insensitive dan tampilkan sisa kuota (maksimal 8).',
      'Saran cepat otomatis hilang saat dipilih serta tombol salin daftar tag.',
    ],
  },
  {
    day: 15,
    id: 'day-15',
    fileName: 'Day15_PrecisionStopwatch',
    title: 'Precision Stopwatch & Lap Log',
    category: 'Logic & Tools',
    constraintRule:
      'Pengukuran waktu berbasis selisih performance.now() agar tidak meleset akibat drift setInterval.',
    summary:
      'Stopwatch presisi tinggi menggunakan performance.now() dan requestAnimationFrame dengan tabel riwayat lap beserta penanda Fastest & Slowest.',
    acceptanceCriteria: [
      'Tampilan MM:SS.ms monospace dengan kontrol Start/Pause, Lap, dan Reset.',
      'Tabel lap mencatat durasi lap dan waktu kumulatif.',
      'Otomatis menandai Fastest dan Slowest ketika minimal ada 2 lap.',
    ],
  },
  {
    day: 16,
    id: 'day-16',
    fileName: 'Day16_HabitStreakMatrix',
    title: 'Daily Habit & Streak Matrix',
    category: 'Logic & Tools',
    constraintRule:
      'Perubahan status langsung tersimpan ke localStorage (ccl31:day16:habits) dengan perhitungan persentase penyelesaian harian dan mingguan otomatis.',
    summary:
      'Matriks pelacak kebiasaan mingguan (Mon–Sun) yang persisten di localStorage lengkap dengan tambah/hapus kebiasaan dan skor konsistensi.',
    acceptanceCriteria: [
      'Matriks 5 kebiasaan inti x 7 hari ramah keyboard.',
      'Persisten di localStorage (ccl31:day16:habits) dengan tombol tambah, hapus, dan Reset Week.',
      'Menghitung persentase harian dan konsistensi mingguan otomatis.',
    ],
  },
  {
    day: 17,
    id: 'day-17',
    fileName: 'Day17_TextDiffCounter',
    title: 'Text Diff & Word Counter',
    category: 'Logic & Tools',
    constraintRule:
      'Analisis statistik teks dan perbandingan dua versi teks berjalan instan secara lokal per baris.',
    summary:
      'Alat analisis statistik teks (kata, karakter, kalimat, waktu baca) sekaligus pembanding baris Original vs Revised secara lokal.',
    acceptanceCriteria: [
      'Dua panel teks Original vs Revised beserta tombol Load Sample Diff.',
      'Statistik kata, karakter (dengan/tanpa spasi), kalimat, dan estimasi waktu baca.',
      'Daftar perbandingan baris bertanda Unchanged, Added, dan Removed.',
    ],
  },
  {
    day: 18,
    id: 'day-18',
    fileName: 'Day18_JsonFormatterValidator',
    title: 'JSON Formatter & Validator',
    category: 'Logic & Tools',
    constraintRule:
      'Menangkap error JSON.parse dengan aman dan menampilkan pesan kesalahan yang mudah dipahami tanpa menghentikan aplikasi.',
    summary:
      'Validator dan pemformat JSON lokal dengan mode Format (2 spaces), Minify, Copy Output, dan ringkasan struktur root.',
    acceptanceCriteria: [
      'Tombol Format (2 Spaces), Minify, Load Sample, dan Copy Output.',
      'Banner status valid/invalid aman terhadap syntax error JSON.',
      'Menampilkan ringkasan tipe data root dan jumlah key/elemen saat valid.',
    ],
  },
  {
    day: 19,
    id: 'day-19',
    fileName: 'Day19_UnitStorageConverter',
    title: 'Unit & Storage Converter',
    category: 'Logic & Tools',
    constraintRule:
      'Konversi dua arah secara real-time saat pengguna mengetik di salah satu sisi input tanpa loop pembaruan tak terbatas.',
    summary:
      'Konverter dua arah real-time untuk Digital Storage (basis biner 1024 vs desimal 1000) dan Temperature (Celsius, Fahrenheit, Kelvin).',
    acceptanceCriteria: [
      'Mode Digital Storage (Bytes, KB, MB, GB, TB) dengan toggle basis 1024 vs 1000.',
      'Mode Temperature (Celsius, Fahrenheit, Kelvin).',
      'Input dua arah sinkron seketika tanpa loop state.',
    ],
  },
  {
    day: 20,
    id: 'day-20',
    fileName: 'Day20_WeightedDecisionWheel',
    title: 'Weighted Decision Wheel',
    category: 'Logic & Tools',
    constraintRule:
      'Probabilitas pemilihan berbanding lurus dengan bobot numerik tiap opsi menggunakan algoritma weighted random selection.',
    summary:
      'Pengambil keputusan berbobot dengan perhitungan peluang otomatis, animasi pemilihan singkat, sorotan pemenang, dan riwayat 5 hasil terakhir.',
    acceptanceCriteria: [
      'Tambah/edit/hapus opsi beserta bobot numerik 1–10 dan persentase peluang otomatis.',
      'Tombol Pick Weighted Option menjalankan pemilihan acak berbobot dengan animasi singkat.',
      'Menyorot pemenang dan menyimpan riwayat 5 hasil terakhir.',
    ],
  },
  {
    day: 21,
    id: 'day-21',
    fileName: 'Day21_EasingCurveLab',
    title: 'Easing & Spring Curve Lab',
    category: 'Motion & A11y',
    constraintRule:
      'Visualisasi kurva SVG cubic-bezier sinkron 100% dengan nilai koordinat (x1, y1, x2, y2) yang diterapkan pada elemen uji.',
    summary:
      'Laboratorium kurva easing CSS dengan 4 preset, 4 slider koordinat cubic-bezier, grafik SVG real-time, trek bola uji, dan tombol salin CSS.',
    acceptanceCriteria: [
      'Preset Linear, Ease Out, Ease In Out, Snappy Overshoot + 4 slider (x1, y1, x2, y2).',
      'Grafik kurva SVG sinkron 100% dengan timing function bola uji.',
      'Tombol Replay Motion dan salin kode CSS transition-timing-function.',
    ],
  },
  {
    day: 22,
    id: 'day-22',
    fileName: 'Day22_InteractiveTiltCard',
    title: 'Magnetic Hover & Tilt Card',
    category: 'Motion & A11y',
    constraintRule:
      'Efek rotasi 3D dibatasi maksimal ±8deg dan otomatis dinonaktifkan jika toggle Reduced Motion aktif.',
    summary:
      'Kartu showcase interaktif dengan perspektif 3D terkendali maksimal ±8deg, pengatur intensitas, dan kontrol Respect Reduced Motion.',
    acceptanceCriteria: [
      'Rotasi perspektif mengikuti kursor dengan batas keras maksimal ±8deg dan reset saat mouse keluar.',
      'Slider intensitas kemiringan (0%–100%).',
      'Switch Respect Reduced Motion menonaktifkan efek 3D seketika.',
    ],
  },
  {
    day: 23,
    id: 'day-23',
    fileName: 'Day23_ReadingProgressToc',
    title: 'Reading Progress & TOC Sync',
    category: 'Motion & A11y',
    constraintRule:
      'Pelacakan posisi baca dihitung dari container scrollable internal tanpa mengganggu scroll halaman utama.',
    summary:
      'Artikel teknis 4 bagian dalam kontainer scroll terisolasi dengan progress bar baca dan sinkronisasi Table of Contents otomatis.',
    acceptanceCriteria: [
      'Reading progress bar akurat berdasarkan posisi scroll kontainer internal.',
      'Daftar isi 4 bagian otomatis menyorot bagian aktif saat digulir.',
      'Klik item TOC melakukan smooth scroll ke bagian terkait.',
    ],
  },
  {
    day: 24,
    id: 'day-24',
    fileName: 'Day24_CopyFeedbackButton',
    title: 'Copy-to-Clipboard Micro-Feedback',
    category: 'Motion & A11y',
    constraintRule:
      'Setiap aksi salin memperbarui region aria-live="polite" untuk pembaca layar dan mengembalikan status tombol setelah 2000ms.',
    summary:
      'Daftar 4 snippet siap salin dengan umpan balik visual 2 detik dan inspektor log pengumuman aria-live="polite".',
    acceptanceCriteria: [
      '4 token/snippet siap salin dengan status tombol Copied ✓ selama 2000ms.',
      'Memperbarui region aria-live="polite" setiap kali salin dipicu.',
      'Panel inspeksi menampilkan riwayat pengumuman live region secara nyata.',
    ],
  },
  {
    day: 25,
    id: 'day-25',
    fileName: 'Day25_ViewportSandbox',
    title: 'Responsive Viewport Sandbox',
    category: 'Motion & A11y',
    constraintRule:
      'Pratinjau komponen merespons lebar kontainer sandbox (375px, 768px, 100%) sehingga simulasi responsif akurat di layar desktop.',
    summary:
      'Sandbox pratinjau responsif dengan preset Mobile (375px), Tablet (768px), Desktop (Full), dan pembacaan lebar piksel aktual.',
    acceptanceCriteria: [
      'Preset Mobile (375px), Tablet (768px), dan Desktop (Full) dengan pembacaan lebar piksel aktual.',
      'Komponen di dalam sandbox berubah tata letak kolom sesuai lebar kontainer.',
      'Simulasi akurat tanpa perlu mengubah ukuran jendela browser.',
    ],
  },
  {
    day: 26,
    id: 'day-26',
    fileName: 'Day26_ShortcutInspector',
    title: 'Keyboard Shortcut Inspector',
    category: 'Motion & A11y',
    constraintRule:
      'Menangkap kombinasi tombol modifier (Ctrl, Shift, Alt, Meta) + tombol utama secara akurat dan menampilkan event.code serta event.key.',
    summary:
      'Inspektor pintasan keyboard real-time dengan tombol modifier virtual yang menyala, detail event.key & event.code, dan riwayat 8 kombinasi terakhir.',
    acceptanceCriteria: [
      'Indikator tombol modifier virtual (Ctrl, Shift, Alt, Meta) menyala saat ditekan.',
      'Menampilkan detail event.key dan event.code secara akurat.',
      'Menyimpan daftar 8 riwayat kombinasi tombol terakhir.',
    ],
  },
  {
    day: 27,
    id: 'day-27',
    fileName: 'Day27_SkeletonShimmerLoader',
    title: 'Skeleton Shimmer Loader',
    category: 'Motion & A11y',
    constraintRule:
      'Dimensi elemen skeleton mencocokkan struktur kartu konten asli untuk mencegah Cumulative Layout Shift (CLS).',
    summary:
      'Simulasi loader shimmer CSS murni untuk 3 kartu proyek dengan dimensi 1:1 terhadap kartu final serta pilihan durasi 800ms, 1500ms, 2500ms.',
    acceptanceCriteria: [
      '3 kartu proyek dengan transisi skeleton shimmer CSS murni ke konten final.',
      'Tinggi dan struktur skeleton identik dengan kartu asli (0 layout shift).',
      'Pilihan durasi simulasi (800ms, 1500ms, 2500ms) dan tombol Simulate Reload.',
    ],
  },
  {
    day: 28,
    id: 'day-28',
    fileName: 'Day28_ColorScaleGenerator',
    title: 'Color Token & Palette Generator',
    category: 'Motion & A11y',
    constraintRule:
      'Menghasilkan 5 tingkat skala warna (100, 300, 500, 700, 900) dari satu warna HEX input menggunakan interpolasi HSL yang terkontrol.',
    summary:
      'Generator skala token warna 5 tingkat berbasis interpolasi HSL dengan analisis rasio kontras teks putih/gelap dan blok CSS Variables siap salin.',
    acceptanceCriteria: [
      'Input warna HEX dasar menghasilkan skala 100, 300, 500, 700, dan 900 via HSL.',
      'Setiap swatch menampilkan rasio kontras terhadap teks putih dan gelap.',
      'Menyediakan blok CSS Variables (--brand-100..900) siap salin.',
    ],
  },
  {
    day: 29,
    id: 'day-29',
    fileName: 'Day29_InputMaskValidator',
    title: 'Form Input Mask & Validation',
    category: 'Motion & A11y',
    constraintRule:
      'Pemformatan karakter otomatis menjaga posisi/nilai bersih tanpa mengunci pengguna saat menghapus karakter (Backspace).',
    summary:
      'Input bermasker otomatis untuk nomor telepon Indonesia (+62 8XX-XXXX-XXXX) dan kode lisensi (XXXX-XXXX-XXXX) dengan status validasi real-time.',
    acceptanceCriteria: [
      'Masking nomor telepon Indonesia dan kode lisensi tanpa mengunci Backspace.',
      'Status validasi real-time: Incomplete, Valid Format, dan Invalid Prefix.',
      'Menampilkan nilai mentah (unmasked value) secara langsung.',
    ],
  },
  {
    day: 30,
    id: 'day-30',
    fileName: 'Day30_PresetDataSwitcher',
    title: 'Preset Data & Surface Switcher',
    category: 'Motion & A11y',
    constraintRule:
      'Pergantian skenario data dan kepadatan tata letak (density) terjadi seketika tanpa re-mount atau reload halaman.',
    summary:
      'Pengalih 3 skenario domain data dan 2 tingkat kepadatan tata letak (Compact vs Spacious) yang memperbarui kartu ringkasan dan metrik seketika.',
    acceptanceCriteria: [
      '3 skenario domain: SaaS Product Metrics, Academic Lab Research, Creative Studio Sprint.',
      '2 tingkat kepadatan: Compact dan Spacious.',
      'Memperbarui seluruh kartu ringkasan dan daftar metrik secara serentak tanpa re-mount.',
    ],
  },
  {
    day: 31,
    id: 'day-31',
    fileName: 'Day31_LabSummaryExporter',
    title: 'Lab Summary & JSON Exporter',
    category: 'Motion & A11y',
    constraintRule:
      'Menghasilkan laporan terstruktur langsung dari metadata registry dan data localStorage pengguna tanpa backend.',
    summary:
      'Generator ringkasan progres 31 hari dari registry dinamis dan localStorage dengan pratinjau laporan serta unduhan file JSON dan Markdown nyata.',
    acceptanceCriteria: [
      'Menampilkan statistik Live vs Scheduled, distribusi kategori, dan daftar bookmark pengguna.',
      'Pratinjau laporan JSON/Markdown secara langsung.',
      'Tombol unduh menghasilkan file constraint-craft-lab-report.json dan .md nyata.',
    ],
  },
];

type ExperimentModule = {
  default?: React.ComponentType;
};

const experimentModules = import.meta.glob<ExperimentModule>('../experiments/*.tsx', {
  eager: true,
});

export const REGISTERED_EXPERIMENTS: RegisteredExperiment[] = EXPERIMENTS_META.map((meta) => {
  const targetSuffix = `/${meta.fileName}.tsx`;
  const matchedKey = Object.keys(experimentModules).find((path) => path.endsWith(targetSuffix));
  const mod = matchedKey ? experimentModules[matchedKey] : undefined;
  const Component = mod?.default;

  return {
    ...meta,
    isLive: Boolean(Component),
    Component,
  };
});

export function getExperimentById(id: string): RegisteredExperiment | undefined {
  return REGISTERED_EXPERIMENTS.find((item) => item.id === id);
}

export function getLiveExperimentsCount(): number {
  return REGISTERED_EXPERIMENTS.filter((item) => item.isLive).length;
}
