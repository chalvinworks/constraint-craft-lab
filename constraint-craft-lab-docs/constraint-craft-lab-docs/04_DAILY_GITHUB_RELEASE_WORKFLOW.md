# 04 — Panduan Rilis Bertahap 31 Hari ke GitHub

Dokumen ini menjelaskan cara menyiapkan versi lengkap di lokal hari ini, lalu merilisnya **1 modul per hari** ke repository `https://github.com/chalvinworks/constraint-craft-lab.git`.

## 1. Struktur Dua Folder di Komputer Lokal
Simpan proyek dalam dua folder terpisah di drive lokalmu (misalnya di `D:\PROYEK\`):
1. **`D:\PROYEK\constraint-craft-lab-FULL`** → Berisi seluruh proyek lengkap (termasuk semua file `Day01` sampai `Day31`) sebagai brankas cadangan.
2. **`D:\PROYEK\constraint-craft-lab`** → Folder repository Git aktif yang terhubung ke GitHub (`origin`), tempat kamu menyalin dan meng-`commit` 1 modul per hari.

## 2. Langkah Hari 01 (Inisialisasi & Push Pertama)
1. Salin seluruh isi `constraint-craft-lab-FULL` ke `constraint-craft-lab`, **lalu hapus** file `Day02_*.tsx` sampai `Day31_*.tsx` di dalam `constraint-craft-lab/src/experiments/` sehingga hanya tersisa `Day01_EditorialMetricCard.tsx`.
2. Jalankan perintah berikut di terminal folder `constraint-craft-lab`:
   ```powershell
   npm install
   npm run build
   git init
   git remote add origin https://github.com/chalvinworks/constraint-craft-lab.git
   git branch -M main
   git add .
   git commit -m "Day 01: Initialize 31-Day Constraint & Craft Lab and Day 01 module"
   git push -u origin main
   ```

## 3. Langkah Hari 02 sampai Hari 31 (1 File = 1 Commit Harian)
Setiap hari, lakukan rutinitas berikut (< 2 menit):
1. Salin **1 file eksperimen** untuk hari tersebut dari `constraint-craft-lab-FULL\src\experiments\` ke `constraint-craft-lab\src\experiments\` (misalnya pada Hari 02 salin `Day02_ContrastRatioChecker.tsx`).
2. Pastikan aplikasi tetap lolos build (`npm run build` opsional untuk verifikasi cepat).
3. Jalankan perintah Git:
   ```powershell
   git add src/experiments/Day02_ContrastRatioChecker.tsx
   git commit -m "Day 02: Add Live Contrast Checker experiment"
   git push
   ```
4. Ulangi pola yang sama hingga `Day31_LabSummaryExporter.tsx` pada Hari ke-31.
