# Build Status — Free Travel Nurse Kit

## What Was Built

A complete, free printable kit for travel nurses with **5 worksheets** in two formats:

| Format | Files | Description |
|--------|-------|-------------|
| **HTML (fillable)** | `index.html` | Single-file, works offline in any browser. Fillable forms, localStorage save/load, print-to-PDF. |
| **Markdown** | `license-tracker.md`, `housing-checklist.md`, `contract-review.md`, `tax-home.md`, `packing-list.md` | Git-friendly, diffable, renderable in any Markdown editor. |

### Worksheets Included
1. **License & Certification Tracker** — State licenses, compact privileges, certifications (BLS, ACLS, etc.), NLC compact state reference
2. **Housing Checklist** — 3-option comparison table, move-in/out tasks, red flags, GSA per diem links
3. **Contract Review Worksheet** — Pay breakdown (taxable vs. stipends), 15 red-flag checks, recruiter questions
4. **Tax-Home Worksheet** — IRS duplication test, documentation checklist, annual expense tracker, Pub 463 rules
5. **Packing List** — Clinical gear, documents, tech, personal comfort, kitchen, climate add-ons, bag strategy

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
✓ All 11 required files present
✓ HTML: valid HTML5, 5 sections, localStorage, print button
✓ 5 Markdown files: each 300+ words, checkboxes throughout
✓ README: Usage section with copy-paste commands
✓ LICENSE: MIT with "Copyright (c) 2026 Asdale Dynamics, LLC"
✓ No TODOs, FIXMEs, lorem ipsum, or placeholder content
✓ Credit: Asdale Dynamics, LLC in README, HTML, LICENSE
✓ Tests: 38/38 passed (npm test)
✓ Git: initialized, committed
```

## Known Gaps / Future Improvements

- **No automated browser test** — HTML validated structurally only; manual print test recommended
- **Compact state list** current as of 2026; will need annual update
- **GSA per diem rates** change annually; links point to official source
- **No translations** — English only
- **No mobile app** — intentionally offline-first, no account, no cloud
- **Tax-home worksheet** is educational only; prominent disclaimer included

## License

MIT — Copyright (c) 2026 Asdale Dynamics, LLC