# 00 — Product Requirements Document (PRD): 31-Day Constraint & Craft Lab

## 1. Ringkasan Produk
- **Nama Proyek:** `31-Day Constraint & Craft Lab`
- **Repository GitHub:** `https://github.com/chalvinworks/constraint-craft-lab.git`
- **Konsep Utama:** Sebuah *interactive web lab* berisi **31 eksperimen komponen UI, interaksi mikro, logika data, dan aksesibilitas**, di mana setiap modul dibangun di bawah satu aturan batasan (*constraint*) yang spesifik dan terukur.
- **Tujuan Portofolio & Kontribusi:**
  1. Menjadi proyek mandiri berkualitas portofolio dengan arsitektur bersih dan konsisten.
  2. Mendukung rilis dan *commit* harian bertahap (Hari 01 hingga Hari 31) tanpa merusak *build* meskipun baru sebagian modul yang diunggah ke repository publik.

## 2. Target Pengguna & Nilai Utama
- **Recruiter & Engineering Reviewer:** Melihat konsistensi rekayasa frontend, kerapian struktur komponen, pemisahan *state*, perhatian pada aksesibilitas, dan dokumentasi teknis selama 31 hari penuh.
- **Developer & Designer:** Mengeksplorasi solusi komponen interaktif ringan tanpa ketergantungan pada *library* UI pihak ketiga yang berat.

## 3. Tech Stack & Batasan Teknis
- **Framework:** React 18+ dengan TypeScript (`strict: true`)
- **Build Tool:** Vite
- **Styling:** Pure CSS dengan CSS Custom Properties (`src/styles/tokens.css`) + CSS Modules atau stylesheet terstruktur (tanpa Tailwind/Bootstrap/MUI agar kontrol *design tokens* sepenuhnya eksplisit).
- **Tipografi:**
  - `Poppins` (weights: `400`, `500`, `600`, `700`) untuk seluruh elemen antarmuka dan heading.
  - `JetBrains Mono` (weights: `400`, `500`, `600`) untuk metrik numerik, kode warna, *shortcut*, timer, dan output data.
- **Persistence:** `localStorage` dengan namespace terisolasi (`ccl31:*`) untuk bookmark, catatan inspeksi, dan *state* internal eksperimen tertentu.

## 4. Kriteria Keberhasilan (Definition of Done)
1. `npm run build` berjalan bersih dengan **0 error TypeScript** baik saat seluruh 31 modul ada maupun saat hanya sebagian modul (`Day01`..`DayXX`) tersedia di folder `src/experiments/`.
2. Seluruh 31 eksperimen interaktif benar-benar berfungsi penuh (bukan *placeholder* statis).
3. Antarmuka responsif di desktop (4 kolom grid), tablet (2 kolom), dan mobile (1 kolom).
4. Tersedia `README.md` profesional dan `.gitignore` standar Vite/Node.
