# FarmLog — Build the System

**Decision:** Build the working FarmLog application only. Do not write CSCD602 phase docs, SRS, UCP, UML PDFs, or Sakai zips in this pass.

**Folder:** Rename `/home/pelitech/Desktop/BloodConnect` to `/home/pelitech/Desktop/FarmLog`, then scaffold the app in that folder. Reopen the workspace at the new path after the rename.

Exam write-up (requirements, estimation, debt PDFs, user manual) is deferred until you ask for it.

---

## Product

FarmLog is a farm input → yield → profit tracker.

```mermaid
flowchart LR
  Farmer --> Plot[CreatePlot]
  Plot --> Activity[LogActivityCost]
  Plot --> Harvest[LogHarvest]
  Activity --> Engine[ProfitEngine]
  Harvest --> Engine
  Engine --> Dashboard[UnitCostAndMargin]
```

A farmer records plot expenses and harvests, then sees cost per unit, revenue, and profit margin. No buyer matching, maps, or payments.

---

## Stack (locked)

| Layer | Choice |
| --- | --- |
| Folder | `/home/pelitech/Desktop/FarmLog` (renamed from BloodConnect) |
| App | Next.js App Router + TypeScript |
| UI | Tailwind v4 + shadcn/ui (customised) |
| Auth | Auth.js credentials + bcrypt |
| ORM | Drizzle |
| DB | Neon Postgres |
| Validation | Zod |
| Tests | Vitest on the profit engine only |
| Host | Vercel (`farmlog` on the Pelitech team) |

Roles: Farmer (own plots only) + one seeded Admin (counts). No buyer role.

Skip for this build: Redis, workers, PWA/offline, live market APIs, exam PDFs.

---

## Schema

```mermaid
erDiagram
  users ||--o{ plots : owns
  users ||--o{ todos : schedules
  plots ||--o{ farm_activities : has
  plots ||--o{ harvest_logs : has
  users {
    uuid id PK
    string name
    string email
    string password_hash
    string phone
    string location
    enum role
  }
  plots {
    uuid id PK
    uuid user_id FK
    string plot_name
    string crop_type
    numeric acreage
    date planting_date
    numeric latitude
    numeric longitude
    enum unit_of_measure
    enum status
  }
  farm_activities {
    uuid id PK
    uuid plot_id FK
    enum activity_type
    string description
    numeric cost_ghs
    date activity_date
  }
  harvest_logs {
    uuid id PK
    uuid plot_id FK
    numeric quantity
    enum unit_of_measure
    numeric market_price_per_unit
    date harvest_date
  }
  todos {
    uuid id PK
    uuid user_id FK
    string title
    string notes
    date due_date
    boolean done
  }
```

Rules:

- Money in GHS. Harvests store their own unit (`bags`, `kg`, or `crates`). Plot keeps a default unit.
- `activity_type`: seed_planting, fertilizer, pesticide_fungicide, weeding, irrigation, labour, transport.
- Plot `status`: active | harvested | inactive | archived.
- Each plot stores GPS latitude and longitude.

---

## Profit engine

File: `src/lib/profit-engine.ts` (pure functions, no DB).

- `totalCost = Σ activity.cost_ghs`
- `totalYield = Σ harvest.quantity`
- `totalRevenue = Σ (quantity × market_price_per_unit)`
- `unitCost = totalYield > 0 ? totalCost / totalYield : null`
- `grossProfit = totalRevenue - totalCost`
- `profitMarginPct = totalRevenue > 0 ? (grossProfit / totalRevenue) × 100 : null`
- `costPerAcre = acreage > 0 ? totalCost / acreage : null`

Dashboard also rolls up by crop. Metrics are computed on live rows (no cache). That is accepted technical debt, not a blocker.

---

## Screens to build

1. Short landing with Sign in / Register
2. Register / Login / Logout
3. Dashboard: KPIs and plot cards
3b. Analytics: monthly spend vs revenue, cost donut, unit-cost bars, by-crop rollup
3c. Calendar: month view with per-day to-do list
3d. Weather: sample 7-day forecast (mock data)
4. Plot CRUD (including GPS)
5. Plot detail: activities, harvests, computed panel
6. Log activity (FR-2.2 categories)
7. Log harvest (quantity, unit, selling price)
8. Admin counts (seeded admin)

Empty, loading, and validation-error states on forms.

**Out of this build:** CSV export, exam documentation.

---

## Build order

1. Rename `BloodConnect` → `FarmLog`, then save `PLAN.md` there
2. `create-next-app` in this folder (if empty)
3. Drizzle + Neon + Auth.js
4. Migrate + seed: 1 farmer, 1 admin, 2 plots, sample activities/harvests
5. Plot CRUD
6. Activity + harvest forms
7. Profit engine + dashboard KPIs
8. Admin stats
9. Landing polish
10. Deploy only after the loop works

Seed math for the demo plot, e.g. maize costs 1,200 GHS, yield 40 bags at 80 GHS/bag → unit cost 30, revenue 3,200, profit 2,000, margin 62.5%.

---

## Architecture

```mermaid
flowchart TB
  Browser --> NextApp
  subgraph next [Next.js]
    UI[AppRouter_UI]
    Actions[ServerActions]
    Engine[ProfitEngine]
    Auth[AuthJs]
  end
  Actions --> Drizzle
  Engine --> Drizzle
  Drizzle --> Neon[(Neon_Postgres)]
```

Ownership checks on the server: `plot.user_id === session.user.id`. Zod on all writes. No secrets in git.

---

## Deploy (Vercel)

Project: `farmlog` on the Pelitech team. Git: `DarkeyPeleg/FarmLog`, production branch `main`.

Set these on Vercel for Production, Preview, and Development:

| Variable | Notes |
| --- | --- |
| `DATABASE_URL` | Neon **pooled** connection string |
| `AUTH_SECRET` | `openssl rand -base64 32` |
| `AUTH_URL` | Production URL, e.g. `https://farmlog-pelitech.vercel.app` (Preview can omit this; Auth.js uses `trustHost`) |

Do not commit `.env.local`. After env vars are set, push to `main` or run `npx vercel --prod`.

---

## Deferred (not this pass)

- CSCD602 Phase 1–5 documents, SRS, UCP, UML, Sakai zip
- Open-Meteo weather
- Offline PWA / IndexedDB
- Live Esoko / GCX prices
- Materialized views / Redis
