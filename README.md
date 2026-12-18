# Free Travel Nurse Kit

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Tests](https://img.shields.io/badge/tests-passing-brightgreen.svg)](test.js)
[![Offline](https://img.shields.io/badge/works-offline-blue.svg)]()
[![No Account](https://img.shields.io/badge/no%20account-required-success.svg)]()

**License & Certification Tracker · Housing Checklist · Contract Review Worksheet · Tax-Home Worksheet · Packing List**

Created by **Asdale Dynamics, LLC** — Free, offline, no account needed. Print or fill digitally.

> **Built for travel nurses who cope with scattered emails, paper folders, and phone photos.** This kit consolidates everything into one printable/fillable package — no cloud, no subscription, no login.

---

## Quick Start

### Option A: Fillable HTML (Recommended)
```bash
# Open directly in any browser — no install needed
open index.html          # macOS
start index.html         # Windows
xdg-open index.html      # Linux
```
Or double-click `index.html` in your file manager.

**Features:**
- ✅ Fillable forms — type directly in browser
- ✅ Auto-saves to localStorage (persists across reloads)
- ✅ **Save Data Locally** / **Load Saved Data** buttons for backup/restore
- ✅ **Print / Save as PDF** button for paper copies
- ✅ 100% offline — no internet, no account, no cloud, no tracking

### Option B: Markdown Files (Git-friendly)
Each worksheet is a standalone `.md` file:
```bash
cat license-tracker.md       # License & Certification Tracker
cat housing-checklist.md     # Housing Checklist
cat contract-review.md       # Contract Review Worksheet
cat tax-home.md              # Tax-Home Worksheet
cat packing-list.md          # Packing List
```
Open in any Markdown editor (Obsidian, VS Code, Typora) or convert to PDF:
```bash
pandoc license-tracker.md -o license-tracker.pdf
```

### Print Tips (HTML)
- Click **Print / Save as PDF** button for best results
- Set margins to "Minimum" in print dialog
- Enable "Background graphics" for checkboxes and table shading
- Each section fits on 1–2 pages; print double-sided

---

## Worksheets Overview

| # | Worksheet | Key Features |
|---|-----------|--------------|
| 1 | **License & Certification Tracker** | State licenses (RN/LPN/CNA), NLC compact states (39 + Guam), certifications (BLS, ACLS, CCRN, etc.), verification portal links, expiration tracking |
| 2 | **Housing Checklist** | 3-option side-by-side comparison, move-in/out task timeline, red flags, stipend coverage calculator, GSA per diem links |
| 3 | **Contract Review Worksheet** | Pay breakdown (taxable vs. stipends), 15 red-flag checks (guaranteed hours, non-compete, GSA rates), recruiter Q&A, final verification checklist |
| 4 | **Tax-Home Worksheet** | IRS duplication test (Pub 463), documentation checklist, 12-month expense tracker, common pitfalls, CPA prep checklist |
| 5 | **Packing List** | Clinical essentials, credentials (carry-on only), tech, personal comfort, kitchen gear, climate add-ons, bag weight strategy, 48-hr pre-departure checklist |

---

## Why This Kit?

| Problem | How This Kit Solves It |
|---------|------------------------|
| Licenses scattered across emails/portals | Single tracker with compact-state map & verification links |
| Housing decisions rushed | 3-option comparison + stipend coverage % calculator |
| Contract red flags missed | 15-item checklist covering guaranteed hours, non-compete, GSA rates |
| Tax-home compliance unclear | IRS duplication test + documentation checklist + expense tracker |
| Packing is chaotic | Categorized list with bag strategy + climate add-ons |
| Apps require accounts/subscriptions | **Zero accounts, zero cloud, zero cost** — works offline forever |

---

## File Manifest

```
free-travel-nurse-kit/
├── index.html              # Single-file fillable kit (all 5 worksheets)
├── license-tracker.md      # License & certification tracker
├── housing-checklist.md    # Housing comparison + move-in/out tasks
├── contract-review.md      # Pay breakdown + 15 red-flag checks
├── tax-home.md             # IRS duplication test + expense tracker
├── packing-list.md         # Clinical, docs, tech, personal, kitchen
├── README.md               # This file
├── LICENSE                 # MIT License
├── idea.md                 # Quality gate (VERDICT: BUILD)
├── package.json            # npm test script
├── test.js                 # Automated validation (38 checks)
└── STATUS.md               # Build status & verification results
```

---

## License

MIT License — Copyright (c) 2026 Asdale Dynamics, LLC

See [LICENSE](LICENSE) for full terms.

---

## Credits

Created by **Asdale Dynamics, LLC** (Indiana, formed Oct 2026).
Founder: Dylan Asdale — RN turned AI author, *The Massive AI Manual*.
Hub: <https://dylanasdale.github.io>

---
*This kit is for organization only. Not tax, legal, or medical advice. Consult a CPA for tax-home questions.*