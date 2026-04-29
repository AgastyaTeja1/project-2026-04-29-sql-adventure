# SQL Adventure — Database Detective Game

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-WASM-003B57?logo=sqlite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-3-06B6D4?logo=tailwindcss&logoColor=white)
![Tests](https://img.shields.io/badge/Tests-65%20passing-00ff88)
![License](https://img.shields.io/badge/License-MIT-green)

> **Master SQL by solving a $5 million corporate embezzlement case — chapter by chapter, query by query.**

---

## The Story

DataCorp's CFO just reported $5 million missing from the company accounts. You're the Database Detective — called in with emergency access to DataCorp's databases. Armed with nothing but SQL, you must interrogate the data, trace the money, and identify the culprits before they disappear.

Three chapters. 30 puzzles. One case to crack.

---

## Features

- **30 SQL Puzzles** — Covering SELECT through advanced window functions and CTEs
- **Story-Driven Narrative** — Each puzzle advances a real detective mystery
- **Real SQLite in the Browser** — Powered by sql.js (SQLite via WebAssembly) — zero backend required
- **Smart Validation** — Compare query results (not syntax), so multiple correct solutions work
- **3-Tier Hint System** — Reveal up to 3 progressively detailed hints per puzzle
- **9 Achievements** — Unlock badges for speed, persistence, accuracy, and completion
- **Progress Persistence** — Auto-saves to localStorage; resume any time
- **Chapter Unlock System** — Chapters 2 and 3 unlock as you solve more puzzles
- **Solution Viewer** — View the canonical solution after solving or using all hints
- **Glassmorphism UI** — Frosted glass panels, neon terminal aesthetic, smooth animations
- **Fully Offline** — No API calls, no server — runs entirely in the browser
- **Mobile Responsive** — Works on phones to 4K monitors

---

## Tech Stack

| Technology | Purpose | Why Chosen |
|---|---|---|
| **React 18** | UI framework | Concurrent rendering, hooks, excellent ecosystem |
| **TypeScript 5 (strict)** | Type safety | Catches errors at compile time, better DX |
| **Vite 6** | Build tool | Sub-second HMR, fast production builds |
| **sql.js** | SQLite in browser | Run real SQL queries via WebAssembly — no backend needed |
| **CodeMirror 6** | SQL editor | Syntax highlighting, autocomplete, vim-friendly |
| **@uiw/react-codemirror** | CodeMirror React wrapper | Clean React integration |
| **Framer Motion 11** | Animations | Declarative, performant spring animations |
| **Tailwind CSS 3** | Styling | Utility-first, dark mode, custom design tokens |
| **Vitest 2** | Testing | Vite-native, fast, compatible with jsdom |
| **Lucide React** | Icons | Consistent, tree-shakable icon set |
| **clsx** | Class merging | Conditional Tailwind classes |
| **nginx** | Production server | Serves static SPA with correct WASM headers |

---

## Architecture

```
Browser
  │
  ├── React App (Vite bundle)
  │     ├── App.tsx              ← State machine (home/chapters/game)
  │     ├── HomeScreen           ← Landing, stats, CTA
  │     ├── ChapterSelect        ← 3-chapter overview with progress
  │     └── GameView             ← Main game interface
  │           ├── SqlEditor      ← CodeMirror 6 SQL editor
  │           ├── ResultTable    ← Query results with validation feedback
  │           ├── PuzzleCard     ← Puzzle description + hints
  │           └── PuzzleNav      ← Puzzle navigation sidebar
  │
  ├── sql.js (WebAssembly SQLite)
  │     └── One in-memory DB per chapter, lazily initialized
  │
  ├── localStorage
  │     └── Progress: XP, solved puzzles, achievements, timestamps
  │
  └── No network calls after initial load
```

---

## Project Structure

```
sql-adventure/
├── public/
│   ├── favicon.svg            # App icon
│   └── sql-wasm.wasm          # SQLite WASM binary (copied at build time)
│
├── src/
│   ├── types/
│   │   └── index.ts           # All TypeScript interfaces and types
│   │
│   ├── data/
│   │   ├── chapters.ts        # Chapter registry + helper functions
│   │   └── puzzles/
│   │       ├── chapter1.ts    # 10 beginner puzzles + schema (employees/departments)
│   │       ├── chapter2.ts    # 10 intermediate puzzles + schema (+ transactions/logs)
│   │       └── chapter3.ts    # 10 advanced puzzles + schema (window fn, CTEs, UNION)
│   │
│   ├── lib/
│   │   ├── sqlEngine.ts       # sql.js wrapper: init DB, run queries
│   │   ├── puzzleValidator.ts # Result comparison (ordered/unordered, NULL-safe)
│   │   ├── progressStore.ts   # localStorage read/write + chapter unlock logic
│   │   └── achievements.ts    # 9 achievement definitions + unlock checker
│   │
│   ├── hooks/
│   │   ├── useSqlEngine.ts    # React hook: DB init, query execution, validation
│   │   └── useProgress.ts     # React hook: progress state + achievement toasts
│   │
│   ├── components/
│   │   ├── HomeScreen.tsx     # Landing page with stats and CTA
│   │   ├── ChapterSelect.tsx  # Chapter overview with unlock status
│   │   ├── GameView.tsx       # Main game layout and puzzle flow
│   │   ├── SqlEditor.tsx      # CodeMirror SQL editor with run button
│   │   ├── ResultTable.tsx    # Query results with validation feedback
│   │   ├── PuzzleCard.tsx     # Puzzle description, hints, concepts
│   │   ├── PuzzleNav.tsx      # Left sidebar puzzle list + header
│   │   ├── SuccessModal.tsx   # Puzzle completion celebration
│   │   ├── SolutionModal.tsx  # View canonical solution
│   │   └── AchievementToast.tsx # Pop-up achievement notifications
│   │
│   ├── App.tsx                # Root component with view state machine
│   ├── main.tsx               # React DOM entry point
│   └── index.css              # Tailwind + custom animations + scrollbar styles
│
├── tests/
│   ├── setup.ts               # localStorage mock for jsdom
│   ├── puzzleValidator.test.ts # 17 tests: result comparison logic
│   ├── progressStore.test.ts   # 14 tests: save/load/solve/unlock logic
│   ├── achievements.test.ts    # 11 tests: achievement unlock conditions
│   ├── chapters.test.ts        # 14 tests: puzzle data structure validation
│   └── sqlUtils.test.ts        # 9 tests: edge cases (NULL, numbers, case)
│
├── Dockerfile                 # Multi-stage build → nginx static server
├── Dockerfile.dev             # Development container
├── docker-compose.yml         # Production: port 3000
├── docker-compose.dev.yml     # Development: port 5173 with hot reload
├── nginx.conf                 # SPA routing + COOP/COEP headers for WASM
├── vite.config.ts             # Vite: manual chunks, sql.js optimization
├── vitest.config.ts           # Vitest: jsdom environment, setup file
├── tsconfig.json              # TypeScript strict mode
├── tailwind.config.js         # Custom design tokens + animations
├── .env.example               # Documented environment variables
└── .gitignore                 # Excludes node_modules, dist, .env
```

---

## Quick Start (Docker)

```bash
# Clone
git clone https://github.com/AgastyaTeja1/project-2026-04-29-sql-adventure.git
cd project-2026-04-29-sql-adventure

# Build and run
docker-compose up -d

# Open in browser
open http://localhost:3000
```

---

## Local Development Setup

### Prerequisites

- Node.js 20+ (`node --version`)
- npm 9+

### Install and Run

```bash
# 1. Clone the repo
git clone https://github.com/AgastyaTeja1/project-2026-04-29-sql-adventure.git
cd project-2026-04-29-sql-adventure

# 2. Install dependencies
npm install

# 3. Copy the SQLite WASM binary (done automatically by predev/prebuild scripts)
cp node_modules/sql.js/dist/sql-wasm.wasm public/

# 4. Start development server
npm run dev
# → http://localhost:5173

# 5. Run tests
npm test

# 6. Build for production
npm run build

# 7. Preview production build
npm run preview
```

---

## Environment Variables

| Variable | Required | Default | Description | Example |
|---|---|---|---|---|
| `VITE_APP_TITLE` | No | `SQL Adventure` | Browser tab title | `SQL Adventure` |
| `VITE_APP_VERSION` | No | `1.0.0` | App version string | `1.0.0` |

No backend secrets are needed — the entire app runs client-side.

---

## SQL Concepts Covered

### Chapter 1 — The Suspect List (Fundamentals)
| Puzzle | Concept |
|--------|---------|
| 1 | `SELECT *`, `FROM` |
| 2 | Select specific columns |
| 3 | `WHERE` with string comparison |
| 4 | `WHERE` with numeric comparison |
| 5 | `ORDER BY DESC` |
| 6 | `LIKE` pattern matching with `%` |
| 7 | Date comparison, `ORDER BY ASC` |
| 8 | `GROUP BY`, `COUNT`, column aliases |
| 9 | `LIMIT` with `ORDER BY` |
| 10 | Scalar subquery, `AVG` |

### Chapter 2 — Following the Money (JOINs & Aggregation)
| Puzzle | Concept |
|--------|---------|
| 1 | `INNER JOIN`, table aliases |
| 2 | Multi-column JOIN result |
| 3 | `LEFT JOIN`, `COUNT` with NULLs |
| 4 | `DISTINCT` with JOIN and WHERE |
| 5 | LEFT JOIN anti-join pattern, `IS NULL` |
| 6 | 3-table JOIN, `SUM`, `GROUP BY` |
| 7 | `strftime` datetime filtering |
| 8 | Subquery with `IN` |
| 9 | `HAVING`, `ROUND`, `AVG` |
| 10 | Multiple subqueries, AND intersection |

### Chapter 3 — The Evidence (Advanced SQL)
| Puzzle | Concept |
|--------|---------|
| 1 | `ROW_NUMBER() OVER (ORDER BY...)` |
| 2 | `RANK() OVER (PARTITION BY...)` |
| 3 | `SUM() OVER` running total, `ROWS BETWEEN` |
| 4 | `CASE WHEN ... THEN ... ELSE END` |
| 5 | `substr`, `instr` string functions |
| 6 | `julianday` date arithmetic, `CAST` |
| 7 | CTE with `WITH` clause |
| 8 | Self-join (same table twice) |
| 9 | `COALESCE`, LEFT JOIN aggregation |
| 10 | `UNION ALL`, CTE + multiple queries |

---

## API Documentation

This is a fully client-side app — there are no HTTP endpoints. The "API" is the internal SQL engine.

### SQL Engine (src/lib/sqlEngine.ts)

**`initDatabase(schemaId, schemaSql)`**
- Initializes a named SQLite database from a SQL script
- Idempotent: calling it twice with the same schemaId is safe
- Databases are cached in memory for the session

**`runQuery(schemaId, sql)`**
- Returns `QueryOutcome`: `{ success: true, result: QueryResult }` or `{ success: false, error: QueryError }`
- Times query execution
- Catches and classifies SQL errors (syntax vs runtime)

### Validator (src/lib/puzzleValidator.ts)

**`validateResults(userResult, expectedResult, isOrdered)`**
- Compares two result sets
- Case-insensitive column names
- Number normalization (185000 == 185000.0)
- NULL-safe comparison
- Ordered mode: exact row-by-row comparison
- Unordered mode: set comparison (any order accepted)

---

## Database Schema

All three chapters share the same base schema with chapters 2 and 3 adding more tables.

```
employees                    departments
─────────────────────────    ────────────────────
id          INTEGER PK       id          INTEGER PK
name        TEXT NOT NULL    name        TEXT NOT NULL
email       TEXT UNIQUE      budget      REAL
department_id INTEGER ──────→id          
job_title   TEXT             floor_number INTEGER
salary      REAL
hire_date   TEXT
status      TEXT DEFAULT 'active'

transactions (chapters 2+)   access_logs (chapters 2+)
──────────────────────────   ─────────────────────────
id          INTEGER PK       id          INTEGER PK
employee_id INTEGER ─────→   employee_id INTEGER ─────→
amount      REAL NOT NULL    system      TEXT NOT NULL
category    TEXT NOT NULL    action      TEXT NOT NULL
description TEXT             log_timestamp TEXT NOT NULL
tx_date     TEXT NOT NULL    ip_address  TEXT
approved_by INTEGER ─────→
```

---

## Design System

### Color Palette
| Token | Hex | Usage |
|-------|-----|-------|
| `bg` | `#080810` | Page background |
| `bg-surface` | `#10101c` | Card/panel background |
| `bg-surface2` | `#18182a` | Secondary surfaces |
| `primary` | `#00ff88` | Neon green — success, CTAs, SQL keywords |
| `secondary` | `#00d4ff` | Cyan — info, column names |
| `accent` | `#ff6b9d` | Pink — warnings, destructive |
| `warning` | `#ffd166` | Yellow — hints, XP |
| `error` | `#ff4757` | Red — SQL errors |
| `muted` | `#8892aa` | Secondary text |
| `border` | `#2a2a40` | Panel borders |

### Design Trends Implemented
1. **Glassmorphism** — `backdrop-blur-md`, `bg-white/5`, `border-white/10` on chapter cards and puzzle panels
2. **Motion UI** — Framer Motion spring animations for page transitions, staggered puzzle list, modal entrances
3. **Micro-interactions** — `whileHover={{ scale: 1.02 }}`, `whileTap={{ scale: 0.97 }}`, hover color shifts on all interactive elements
4. **Gradient accents** — Gradient border animations on the SQL editor, gradient text in headings, shimmer button
5. **Dark terminal aesthetic** — `bg-[#080810]` base, neon green/cyan accents, JetBrains Mono for code
6. **Skeleton loaders** — Animated placeholders for database initialization and query loading states
7. **Neubrutalism elements** — `shadow-brutal` (4px solid shadow in neon green), bold borders on CTA buttons

### Typography
- **Display**: Space Grotesk (headings, chapter titles)
- **Body**: Inter (narrative text, descriptions)
- **Code**: JetBrains Mono (SQL editor, results table, badges)

---

## Performance

### Client-Side Only
- No API latency — zero network round trips for game logic
- sql.js WASM binary (~1MB) loaded once and cached
- Database per chapter initialized lazily on first access

### Bundle Optimization
Manual code splitting via Vite `rollupOptions.manualChunks`:
- `sql-js`: ~40KB gzipped (loaded once)
- `codemirror`: ~142KB gzipped (loaded once)
- `framer`: ~41KB gzipped
- `index`: ~69KB gzipped (app code)

### Caching Strategy
- nginx serves static assets with `Cache-Control: immutable, 1 year`
- Progress stored in `localStorage` with `structuredClone` for safe mutation
- Database cache: `Map<string, Database>` keyed by chapter ID

---

## Security

- **Input validation**: `detectSqlIssues()` blocks `DROP`, `DELETE`, `TRUNCATE`, `INSERT`, `UPDATE`
- **No server-side execution**: All SQL runs in browser WASM sandbox
- **COOP/COEP headers**: Required for SharedArrayBuffer (WASM threads), prevents cross-origin attacks
- **No sensitive data**: All puzzle data is static; no user data sent to any server
- **Content Security**: nginx `X-Frame-Options`, `X-XSS-Protection`, `X-Content-Type-Options`
- **No eval()**: TypeScript compiled to ESModules, no dynamic code execution

---

## Deployment Guide

### Railway
```bash
# Connect GitHub repo to Railway
# Railway auto-detects Dockerfile
# Set port to 80 or let Railway handle it
```

### Fly.io
```bash
fly launch --dockerfile Dockerfile
fly deploy
```

### DigitalOcean App Platform
1. Connect GitHub repository
2. Select "Dockerfile" as build method
3. Set HTTP port to `80`
4. Deploy

### VPS / Self-hosted
```bash
git clone https://github.com/AgastyaTeja1/project-2026-04-29-sql-adventure.git
cd project-2026-04-29-sql-adventure
docker-compose up -d
# App running at http://your-ip:3000
```

### Static Hosting (GitHub Pages, Netlify, Vercel)
```bash
npm run build
# Upload dist/ folder to your static host
# Add _redirects file for Netlify: /* /index.html 200
```

> **Important**: Your server must send these headers for WASM to work:
> ```
> Cross-Origin-Opener-Policy: same-origin
> Cross-Origin-Embedder-Policy: require-corp
> ```
> The included nginx.conf handles this automatically.

---

## Known Limitations

1. **WASM load time**: sql.js takes ~500ms to initialize on first load — a skeleton loader covers this
2. **No persistence across devices**: Progress is localStorage-only; no account system
3. **Mobile editing**: The SQL editor is usable but not optimized for small touchscreens
4. **Browser support**: Requires WASM support (all modern browsers; no IE)
5. **Single solution validation**: The validator compares result sets; creative but wrong queries might accidentally pass if they return the correct output by coincidence

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/my-feature`
3. Follow TypeScript strict mode — no `any` types
4. Write tests for any new logic in `src/lib/`
5. Run `npm run lint && npm test` before submitting
6. Submit a pull request with a clear description

### Adding Puzzles
1. Add the puzzle object to the appropriate chapter file in `src/data/puzzles/`
2. Test the canonical solution manually
3. Add data structure tests in `tests/chapters.test.ts`

---

## License

MIT License — see [LICENSE](LICENSE) for details.

---

*Built in one session as part of the daily project series.*
