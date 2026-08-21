# Mandi Khata — Offline Trading Ledger System

An offline-first desktop application built for grain traders in Pakistan's agricultural markets (*mandi*). It replaces a fragile set of macro-enabled Excel workbooks with a single application backed by SQLite — **no internet required, ever**.

**Live demo → https://YOUR-USERNAME.github.io/mandi-khata/**
Login: `demo` / `demo123` — then open **Settings → Sample data load karen** to fill it with realistic data.

> Built for a real grain trading business in Punjab, Pakistan, and in daily production use. The demo runs entirely in your browser; nothing is sent anywhere.

---

## The problem

The business ran on six separate `.xlsm` files — one per dealer — plus a hand-drawn ledger for credit accounts. This meant:

- **Corrupted dates.** Excel silently read `06/01/2026` (1 June) as 6 January. 693 of 1,915 rows were wrong.
- **No cross-dealer view.** Getting a season total meant opening six files and adding by hand.
- **Duplicate names.** `ZARGAM CHADAR` and `ZARGHAM CHADAR` were counted as two different farmers.
- **VBA forms that crashed**, and no way to search, filter or print an invoice.

## The solution

A single Electron app with a SQLite database, an Excel importer that repairs the historical data, and reporting that used to take an afternoon.

---

## Features

**Sales ledger**
- Multiple dealer address books with an **All** view that aggregates every dealer
- Automatic unit conversion — *man* (÷ 40) and *gari* (÷ 13,200 kg = 330 man)
- Target vs achieved gauges per dealer, editable targets
- Pagination, date presets, and party / godown / farmer filters
- DK slip and invoice printing (real text, multi-page, print-to-PDF)

**Mudda** (credit ledger, independent of the sales books)
- Multi-row entries with per-row dates
- **Deduction rows** — subtract weight later while keeping the record visible
- Open / Closed states with automatic cleanup one month after closing
- Per-transaction CSV export and a full PDF report

**Godown transfers**
- One source godown → many destination rows in a single entry
- In-transit / received status, route and balance summaries
- Feeds into godown totals across the app

**Sale orders** — a fully isolated ledger with mill-wise and party-wise PDF reports

**Reporting**
- Season-aware data (Summer: 1 Jun – 31 Oct · Winter: 1 Nov – 31 May), with year-on-year comparison
- Monthly pivots by party, unload point, dealer or farmer
- Daily stats with per-dealer gauges

**Data safety**
- SQLite (`khata.db`) with automatic daily backups, kept 30 days
- JSON backup / restore from inside the app
- Excel importer that auto-detects sheet type and repairs swapped dates

---

## Tech

| Layer | Choice | Why |
|---|---|---|
| Shell | Electron | Ships as a single `.exe`; no runtime for the end user |
| Database | SQLite via **sql.js** | No native compilation — the build works on any machine |
| UI | Vanilla JS, single file | No build step, no framework churn; one file to update in the field |
| Excel | SheetJS | Reads `.xlsx` / `.xlsm` / `.csv` and handles Excel's date quirks |

**Why no framework?** Updates are delivered by replacing one HTML file on a machine with no internet. A build pipeline would have made that impossible.

---

## Notable engineering details

**Excel date repair.** Excel had already committed the wrong dates to disk, so the importer detects the swap (day ≤ 12 → month/day transposed), clamps impossible months against neighbouring rows, and corrects stray years — 693 rows recovered without manual work.

**The freeze bug.** Native `window.confirm()` blocks Electron's renderer process: after deleting a record the entire UI stopped accepting input, including the login screen. Replaced with a promise-based in-app modal.

**Print that actually works.** The reports rendered as a single cropped page because the modal was a fixed-height scroll container. Fixed with `@page` sizing, `page-break-inside`, and `display: table-header-group` so table headers repeat on every page — and the output stays selectable text, not an image.

**Deduction arithmetic.** Deduction rows are stored as normal rows with a flag rather than negative weights, so `Total added`, `Minus` and `Net` can all be shown separately and every original figure stays auditable.

---

## Running it

```bash
git clone https://github.com/YOUR-USERNAME/mandi-khata.git
cd mandi-khata
npm install
npm start          # run in development
npm run dist       # build the Windows installer + portable .exe
```

Windows users can double-click `build.bat` instead. Output lands in `dist/`.

If the build fails with a symbolic-link error, run the terminal as Administrator and set `CSC_IDENTITY_AUTO_DISCOVERY=false` — electron-builder downloads a code-signing toolkit that Windows won't unpack without elevation.

**Data location:** `%APPDATA%/Mandi Khata/khata.db`, with backups alongside it.

---

## Project layout

```
├── main.js              Electron main process, menus, IPC
├── preload.js           Context-isolated bridge to the database
├── db.js                SQLite schema, load/save, daily backups
├── renderer/index.html  The entire application UI
└── docs/
    ├── index.html       Live demo build (GitHub Pages)
    └── *.md             End-user manuals (Roman Urdu)
```

The user documentation is written in **Roman Urdu** — the language the client actually reads.

---

## Screenshots

| Dashboard | Stats |
|---|---|
| ![Dashboard](screenshots/dashboard.png) | ![Stats](screenshots/stats.png) |

| Mudda ledger | PDF report |
|---|---|
| ![Mudda](screenshots/mudda.png) | ![Report](screenshots/report.png) |

---

## License

MIT — see [LICENSE](LICENSE).
