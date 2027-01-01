# 01 — Design System & Pedoman UI/UX

## 1. Prinsip Visual Utama
- **Arah Estetika:** Minimalis modern terinspirasi permukaan bersih iOS/macOS dengan hierarki tipografi tegas, ruang napas (*whitespace*) lega, dan kontras tinggi.
- **Larangan Keras Visual:**
  - **DILARANG** memakai palet warna oranye-kuning atau kombinasi hangat yang bertabrakan.
  - **DILARANG** memakai *badge* pastel ber-kontras rendah.
  - **DILARANG** menambahkan label sudut dekoratif (*ribbon/corner tags*) atau elemen hiasan yang tidak fungsional.

## 2. Design Tokens (`src/styles/tokens.css`)
```css
:root {
  /* Surfaces */
  --bg-canvas: #F5F6F8;
  --bg-surface: #FFFFFF;
  --bg-surface-subtle: #EEF1F5;
  --bg-header-glass: rgba(255, 255, 255, 0.82);

  /* Text */
  --text-primary: #0F172A;
  --text-secondary: #475569;
  --text-muted: #64748B;
  --text-inverse: #FFFFFF;

  /* Brand & Semantic Accents */
  --accent-primary: #2563EB;
  --accent-primary-hover: #1D4ED8;
  --accent-primary-soft: rgba(37, 99, 235, 0.10);
  --status-live-bg: #ECFDF5;
  --status-live-text: #065F46;
  --status-live-border: #A7F3D0;
  --status-scheduled-bg: #F1F5F9;
  --status-scheduled-text: #334155;
  --status-scheduled-border: #CBD5E1;
  --danger-text: #B91C1C;
  --danger-bg: #FEF2F2;

  /* Borders & Shadows */
  --border-subtle: 1px solid rgba(15, 23, 42, 0.08);
  --border-strong: 1px solid rgba(15, 23, 42, 0.16);
  --shadow-card: 0 1px 3px rgba(15, 23, 42, 0.04), 0 4px 12px rgba(15, 23, 42, 0.03);
  --shadow-stage: 0 12px 32px rgba(15, 23, 42, 0.08);

  /* Radii */
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-pill: 9999px;

  /* Typography */
  --font-sans: 'Poppins', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}
```

## 3. Komponen Shell Aplikasi
1. **Sticky Header (`ShellHeader.tsx`)**
   - Latar `--bg-header-glass` dengan `backdrop-filter: blur(12px)`.
   - Kiri: Judul `31-Day Constraint & Craft Lab` + subjudul singkat.
   - Kanan: Indikator progres `X / 31 Live` + *progress bar* horizontal tipis (`4px`).
   - Baris kontrol: Input pencarian real-time (berdasarkan nomor hari, judul, atau *constraint*) + filter pill kategori (`All`, `UI & Layout`, `Logic & Tools`, `Motion & A11y`, `Bookmarked`).
2. **Catalog Grid (`DayGrid.tsx`)**
   - Layout grid: `repeat(4, minmax(0, 1fr))` pada `>= 1100px`, `repeat(2, minmax(0, 1fr))` pada `640px–1099px`, `1fr` pada `< 640px`.
   - Isi tiap kartu:
     - Baris atas: Nomor hari monospace (`DAY 01` – `DAY 31`), tombol ikon bookmark, dan pill status (`Live` atau `Scheduled`).
     - Judul eksperimen (`16px`, `font-weight: 600`).
     - Kotak *Constraint Rule* ringkas (`13px`, teks sekunder).
     - Footer kartu: Kategori + indikator aksi (`Open Lab →` untuk `Live`, `Queued for Release` untuk `Scheduled`).
3. **Interactive Stage (`ExperimentStage.tsx`)**
   - Dapat dibuka sebagai modal terpusat yang luas atau panel halaman penuh dengan tombol `← Back to All Days`.
   - Terdiri dari dua bagian:
     - **Header & Constraint Brief:** Nomor hari, judul, kategori, kotak aturan batasan (*Constraint Rule*), dan catatan teknis singkat.
     - **Live Interactive Canvas:** Area terisolasi dengan padding lega tempat komponen `DayXX_*.tsx` dijalankan.
     - **Inspection Notes (`localStorage`):** Kolom catatan pribadi kecil per hari yang otomatis tersimpan di browser.
     - **Footer Navigasi:** Tombol `Previous Day` dan `Next Day` + dukungan keyboard (`ArrowLeft`, `ArrowRight`, `Escape`).
