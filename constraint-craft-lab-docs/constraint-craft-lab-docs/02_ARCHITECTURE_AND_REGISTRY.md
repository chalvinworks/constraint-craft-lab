# 02 — Arsitektur Kode & Mekanisme Dynamic Registry

## 1. Struktur Direktori Wajib
```text
constraint-craft-lab/
├── index.html                        # Memuat Google Fonts Poppins & JetBrains Mono
├── package.json
├── tsconfig.json
├── vite.config.ts
├── .gitignore
├── README.md
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── styles/
    │   ├── tokens.css
    │   └── global.css
    ├── types/
    │   └── experiment.ts
    ├── data/
    │   └── experimentsRegistry.ts
    ├── components/
    │   ├── ShellHeader.tsx
    │   ├── DayGrid.tsx
    │   ├── ExperimentStage.tsx
    │   └── ScheduledPlaceholder.tsx
    └── experiments/
        ├── Day01_EditorialMetricCard.tsx
        ├── Day02_ContrastRatioChecker.tsx
        ├── ...
        └── Day31_LabSummaryExporter.tsx
```

## 2. Kontrak Tipe Data (`src/types/experiment.ts`)
```ts
export type ExperimentCategory = 'UI & Layout' | 'Logic & Tools' | 'Motion & A11y';

export interface ExperimentMeta {
  day: number;                 // 1..31
  id: string;                  // 'day-01'..'day-31'
  fileName: string;            // 'Day01_EditorialMetricCard'
  title: string;
  category: ExperimentCategory;
  constraintRule: string;
  summary: string;
  acceptanceCriteria: string[];
}

export interface RegisteredExperiment extends ExperimentMeta {
  isLive: boolean;
  Component?: React.ComponentType;
}
```

## 3. Mekanisme `import.meta.glob` (Kunci Rilis Bertahap)
Di `src/data/experimentsRegistry.ts`, gunakan `import.meta.glob('../experiments/*.tsx', { eager: true })`:
- Metadata ke-31 hari ditulis statis di array `EXPERIMENTS_META`.
- Peta modul dimuat secara dinamis menggunakan `import.meta.glob`.
- Untuk setiap item di `EXPERIMENTS_META`, sistem mencocokkan kunci path yang berakhiran `/${meta.fileName}.tsx`.
- **Jika file ditemukan:** `isLive = true` dan `Component` diambil dari `module.default`.
- **Jika file belum ada (misalnya saat baru Hari 01–05 diunggah ke GitHub):** `isLive = false` dan `Component = undefined`. Aplikasi **tidak melempar error compile maupun runtime**, serta tetap menampilkan kartu hari tersebut dengan badge `Scheduled` dan `ScheduledPlaceholder.tsx` saat diklik.

## 4. Aturan Isolasi Setiap Modul Eksperimen
1. Setiap file `src/experiments/DayXX_*.tsx` **wajib mengekspor komponen React sebagai `export default`**.
2. Setiap modul harus mandiri (*self-contained*): mengelola *state* lokalnya sendiri, tidak bergantung pada prop wajib dari `App.tsx`, dan membersihkan *timer*/*event listener* di dalam `useEffect` cleanup.
3. Jika modul menggunakan `localStorage`, gunakan prefix kunci `ccl31:dayXX:<key>` agar tidak bertabrakan antar hari.
