param(
    [Parameter(Mandatory = $true)]
    [ValidateRange(1, 31)]
    [int]$Day,

    [string]$Date = ""
)

$ErrorActionPreference = "Stop"

$commitMessages = @{
    1  = "Day 01 (UI): Initialize lab shell, design tokens, dynamic registry & Editorial Metric Card"
    2  = "Day 02 (UI & A11y): Add WCAG 2.1 Live Contrast Checker with AA/AAA validation & live preview"
    3  = "Day 03 (UI): Add Segmented Pill Switcher with DOM-measured translateX & keyboard nav"
    4  = "Day 04 (UI): Add Minimal Toast Stack with 3-item cap, auto-evict & hover pause timer"
    5  = "Day 05 (A11y & UI): Add Accessible Modal & Drawer with focus trap, scroll lock & Esc support"
    6  = "Day 06 (UI & A11y): Add Single-Open Accordion with ARIA attributes & smooth height transition"
    7  = "Day 07 (UI & A11y): Add keyboard-driven Command Palette with instant search & action log"
    8  = "Day 08 (UI & Logic): Add Smart Pricing toggle with monthly/annual calculation & savings"
    9  = "Day 09 (UI & Logic): Add Multi-Step Stepper with strict step validation & summary review"
    10 = "Day 10 (UI): Add Empty, Loading Skeleton & Error state switcher in fixed-height container"
    11 = "Day 11 (Logic): Add Fair Split-Bill calculator with tax/service & exact remainder split"
    12 = "Day 12 (Logic): Add WITA timezone scheduler using native Intl.DateTimeFormat & work hours"
    13 = "Day 13 (Logic & UI): Add immutable Sort & Filter table with search, category & column sort"
    14 = "Day 14 (UI & Logic): Add Tag & Chip manager with case-insensitive dedupe & Backspace delete"
    15 = "Day 15 (Logic): Add Precision Stopwatch using performance.now() with fastest/slowest laps"
    16 = "Day 16 (Logic & Storage): Add localStorage Habit & Streak matrix with weekly completion score"
    17 = "Day 17 (Logic): Add Text Diff & Word Counter with word/read-time stats & line diff"
    18 = "Day 18 (Logic): Add JSON Formatter & Validator with safe parse error & root summary"
    19 = "Day 19 (Logic): Add two-way Digital Storage (1024/1000) & Temperature unit converter"
    20 = "Day 20 (Logic): Add Weighted Decision Wheel with weighted probability & recent spin log"
    21 = "Day 21 (Motion): Add Easing Curve Lab with live SVG cubic-bezier curve & CSS export"
    22 = "Day 22 (Motion & A11y): Add Magnetic Tilt Card capped at +-8deg with reduced-motion toggle"
    23 = "Day 23 (Motion & UI): Add Reading Progress & synced TOC inside isolated scroll container"
    24 = "Day 24 (A11y & UI): Add Copy-to-Clipboard button with 2s feedback & aria-live log"
    25 = "Day 25 (UI): Add Responsive Viewport Sandbox (375px, 768px, full) with ResizeObserver"
    26 = "Day 26 (A11y & Logic): Add Keyboard Shortcut Inspector for modifier keys, key & code log"
    27 = "Day 27 (Motion & UI): Add Skeleton Shimmer Loader matching card dimensions to prevent CLS"
    28 = "Day 28 (UI & Logic): Add HSL Color Token generator with contrast checks & CSS variables"
    29 = "Day 29 (UI & Logic): Add Input Mask & Validator for ID phone & license codes with Backspace"
    30 = "Day 30 (UI & Logic): Add Preset Data & Density switcher across domains without re-mount"
    31 = "Day 31 (Logic & Export): Add Lab Summary Exporter generating JSON & Markdown reports"
}

$dayPadded = "{0:D2}" -f $Day
$expPattern = "Day${dayPadded}_*.tsx"
$expFile = Get-ChildItem -Path "src\experiments" -Filter $expPattern -File | Select-Object -First 1

if (-not $expFile) {
    Write-Error "File untuk Day $dayPadded ($expPattern) tidak ditemukan di src\experiments."
}

$relExpPath = "src/experiments/$($expFile.Name)"

if ($Day -eq 1) {
    git branch -M main

    git add -A
    $allExpFiles = Get-ChildItem -Path "src\experiments" -Filter "Day*.tsx" -File
    foreach ($f in $allExpFiles) {
        if ($f.Name -ne $expFile.Name) {
            git reset -q HEAD -- "src/experiments/$($f.Name)" 2>$null
        }
    }
}
else {
    git add -- $relExpPath
}

git diff --cached --quiet
if ($LASTEXITCODE -eq 0) {
    Write-Host "Tidak ada perubahan baru yang di-stage untuk Day $dayPadded." -ForegroundColor Yellow
    exit 0
}

if ($Date -ne "") {
    $env:GIT_AUTHOR_DATE = "${Date}T20:00:00+08:00"
    $env:GIT_COMMITTER_DATE = "${Date}T20:00:00+08:00"
}

$commitMsg = $commitMessages[$Day]
git commit -m $commitMsg
git push -u origin main

Remove-Item Env:\GIT_AUTHOR_DATE -ErrorAction SilentlyContinue
Remove-Item Env:\GIT_COMMITTER_DATE -ErrorAction SilentlyContinue

Write-Host "Berhasil commit & push Day ${dayPadded}: $commitMsg" -ForegroundColor Green
