# 31-Day Constraint & Craft Lab

An interactive frontend engineering lab featuring **31 self-contained UI, logic, motion, and accessibility experiments** — each built under one explicit, measurable constraint using pure React, strict TypeScript, and CSS Custom Properties.

## Highlights

- **Zero UI Framework Bloat:** Built with React 18, TypeScript (`strict: true`), Vite, and explicit CSS design tokens (`src/styles/tokens.css`).
- **Dynamic Incremental Registry (`import.meta.glob`):** Metadata for all 31 days lives in `src/data/experimentsRegistry.ts`, while module files under `src/experiments/DayXX_*.tsx` are discovered dynamically. Missing modules automatically render as `Scheduled` cards and placeholders without breaking TypeScript or Vite builds — ideal for daily 1-module-per-day GitHub releases.
- **High-Contrast Minimalist Design System:** Crisp iOS/macOS-inspired light surfaces (`#F5F6F8` canvas, `#FFFFFF` cards, `#2563EB` primary accent) paired with `Poppins` and `JetBrains Mono`.
- **Local-First Persistence:** Bookmarks, per-day inspection notes, and stateful lab modules persist cleanly under the `ccl31:*` `localStorage` namespace.

## Tech Stack

- **Framework:** React 18 + TypeScript (`strict: true`)
- **Build Tool:** Vite 6
- **Styling:** Pure CSS with CSS Custom Properties (`tokens.css` + `global.css`)
- **Typography:** `Poppins` (UI & headings) + `JetBrains Mono` (metrics, tokens, timers, code)

## Project Structure

```text
constraint-craft-lab/
├── index.html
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
        ├── ...
        └── Day31_LabSummaryExporter.tsx
```

## 31-Day Catalog

### Group A: UI & Layout (Days 01–10)
| Day | Module | Constraint |
| --- | --- | --- |
| 01 | `Day01_EditorialMetricCard.tsx` | Max 2 neutrals + 1 accent (`#2563EB`), zero decorative icons or charts |
| 02 | `Day02_ContrastRatioChecker.tsx` | Pure WCAG 2.1 relative luminance calculation without external libraries |
| 03 | `Day03_SegmentedPillSwitch.tsx` | Active indicator slides via `transform: translateX(...)` from DOM measurements |
| 04 | `Day04_MinimalToastStack.tsx` | Max 3 active toasts, oldest auto-evicted on 4th trigger, pause timer on hover |
| 05 | `Day05_AccessibleModalDrawer.tsx` | Strict keyboard focus trap inside dialog & focus restoration on close |
| 06 | `Day06_SingleOpenAccordion.tsx` | Max 1 item open simultaneously with smooth height transition & no layout jump |
| 07 | `Day07_KeyboardCommandPalette.tsx` | 100% mouse-free navigation & execution (`ArrowUp`, `ArrowDown`, `Enter`, `Escape`) |
| 08 | `Day08_SmartPricingToggle.tsx` | Monthly, annual, and savings derived from one single base rate source |
| 09 | `Day09_MultiStepStepper.tsx` | Strict step validation gate preventing forward jump with invalid fields |
| 10 | `Day10_StateGallerySwitcher.tsx` | Consistent container frame & min-height across all 4 UI states (0 layout shift) |

### Group B: Logic & Tools (Days 11–20)
| Day | Module | Constraint |
| --- | --- | --- |
| 11 | `Day11_FairSplitBill.tsx` | Exact sum parity with final bill total via transparent cent-remainder distribution |
| 12 | `Day12_TimezoneScheduler.tsx` | Cross-timezone conversion using native `Intl.DateTimeFormat` anchored to WITA |
| 13 | `Day13_SortFilterTable.tsx` | Immutable search, filter, and 3-state sort (`[...data]`) |
| 14 | `Day14_TagChipManager.tsx` | Case-insensitive deduplication, `Enter`/`,` creation, `Backspace` deletion |
| 15 | `Day15_PrecisionStopwatch.tsx` | Drift-free timing via `performance.now()` delta & `requestAnimationFrame` |
| 16 | `Day16_HabitStreakMatrix.tsx` | Direct `localStorage` persistence (`ccl31:day16:habits`) with live completion rates |
| 17 | `Day17_TextDiffCounter.tsx` | Instant local text statistics and line-by-line LCS diff |
| 18 | `Day18_JsonFormatterValidator.tsx` | Safe `JSON.parse` error handling with readable status & root structure summary |
| 19 | `Day19_UnitStorageConverter.tsx` | Loop-free two-way conversion for binary/decimal storage & temperature |
| 20 | `Day20_WeightedDecisionWheel.tsx` | Weighted random selection strictly proportional to numeric weights |

### Group C: Motion & Accessibility (Days 21–31)
| Day | Module | Constraint |
| --- | --- | --- |
| 21 | `Day21_EasingCurveLab.tsx` | SVG `cubic-bezier` visualization 100% synced with live motion timing |
| 22 | `Day22_InteractiveTiltCard.tsx` | 3D perspective tilt clamped to `±8deg` and disabled on Reduced Motion |
| 23 | `Day23_ReadingProgressToc.tsx` | Scroll progress & TOC sync isolated inside internal scroll container |
| 24 | `Day24_CopyFeedbackButton.tsx` | `aria-live="polite"` screen-reader announcements & 2000ms button reset |
| 25 | `Day25_ViewportSandbox.tsx` | Container-driven responsive layout (`375px`, `768px`, `100%`) |
| 26 | `Day26_ShortcutInspector.tsx` | Accurate modifier + key capture displaying `event.key` and `event.code` |
| 27 | `Day27_SkeletonShimmerLoader.tsx` | 1:1 skeleton geometry matching final cards to eliminate CLS |
| 28 | `Day28_ColorScaleGenerator.tsx` | 5-step HSL color scale (`100`–`900`) with contrast ratios & CSS Variables export |
| 29 | `Day29_InputMaskValidator.tsx` | Non-blocking input masking (`+62` phone & license code) with Backspace safety |
| 30 | `Day30_PresetDataSwitcher.tsx` | Instant domain scenario & density switching without re-mount or reload |
| 31 | `Day31_LabSummaryExporter.tsx` | Client-side JSON & Markdown report exporter from registry + `localStorage` |

## Getting Started

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Type-check and build for production
npm run build

# Preview production build
npm run preview
```
