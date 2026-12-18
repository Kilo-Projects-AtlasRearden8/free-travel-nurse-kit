# Build Status — Free Travel Nurse Kit

## What Was Built

A complete, free printable kit for travel nurses with **5 worksheets** in two formats:

| Format | Files | Description |
|--------|-------|-------------|
| **HTML (fillable)** | `index.html` | Single-file, works offline in any browser. Fillable forms, localStorage save/load, print-to-PDF, auto-calculations. |
| **Markdown** | `license-tracker.md`, `housing-checklist.md`, `contract-review.md`, `tax-home.md`, `packing-list.md` | Git-friendly, diffable, renderable in any Markdown editor. |

### Worksheets Included
1. **License & Certification Tracker** — State licenses (RN/LPN/CNA), NLC compact states (39 + Guam), certifications (BLS, ACLS, CCRN, etc.), verification portal links, expiration tracking, "Add Row" buttons
2. **Housing Checklist** — 3-option side-by-side comparison, move-in/out task timeline, red flags, stipend coverage calculator, GSA per diem links
3. **Contract Review Worksheet** — Pay breakdown (taxable vs. stipends) with auto-calculation, 15 red-flag checks (guaranteed hours, non-compete, GSA rates), recruiter Q&A, final verification checklist
4. **Tax-Home Worksheet** — IRS duplication test (Pub 463), documentation checklist, 12-month expense tracker with auto-column/row totals, common pitfalls, CPA prep checklist
5. **Packing List** — Clinical essentials, credentials (carry-on only), tech, personal comfort, kitchen gear, climate add-ons, bag weight strategy, 48-hr pre-departure checklist

### Key Technical Features
- **Zero dependencies** — single HTML file, no build step, no frameworks
- **localStorage persistence** — all 100+ form fields have unique IDs for save/load
- **Auto-calculations** — contract pay breakdown, tax-home expense tracker (row + column + grand totals)
- **Dynamic rows** — "Add License Row" / "Add Certification Row" buttons with generated IDs
- **Print-optimized** — `@media print` hides buttons, removes borders, preserves checkboxes
- **Offline-first** — works 100% without internet, no accounts, no cloud, no tracking

## How to Run

```bash
# Open fillable HTML (no install)
open index.html          # macOS
start index.html         # Windows
xdg-open index.html      # Linux

# Or view markdown
cat license-tracker.md
# Convert to PDF: pandoc license-tracker.md -o license-tracker.pdf
```

## Verification Results

```
✓ All 8 required files present (+ idea.md, package.json, test.js, STATUS.md = 12 total)
✓ HTML: valid HTML5, 5 sections, 100+ field IDs, localStorage, print, auto-calc, dynamic rows
✓ 5 Markdown files: each 300+ words, checkboxes, external links
✓ README: Quick Start section with copy-paste commands, badges, comparison table
✓ LICENSE: MIT with "Copyright (c) 2026 Asdale Dynamics, LLC"
✓ No TODOs, FIXMEs, lorem ipsum, or placeholder content in visible text
✓ Credit: Asdale Dynamics, LLC in README, HTML, LICENSE
✓ Tests: 158/158 passed (npm test)
✓ Git: initialized, committed (2 commits)
```

## Known Gaps / Future Improvements

- **No automated browser test** — HTML validated structurally only; manual print test recommended
- **Compact state list** current as of 2026; will need annual update (NLC changes)
- **GSA per diem rates** change annually; links point to official source
- **No translations** — English only
- **No mobile app** — intentionally offline-first, no account, no cloud
- **Tax-home worksheet** is educational only; prominent disclaimer included (not tax advice)
- **Dynamic rows** don't persist across sessions unless saved (by design — user must click Save)

## License

MIT — Copyright (c) 2026 Asdale Dynamics, LLC