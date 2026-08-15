# FarmLog — Design System

**Reading this as:** short marketing landing plus a daily farm-profit app for Ghanaian farmers, with a trust-first field-notebook language, leaning toward customised shadcn/ui on Tailwind v4 (never the default zinc/violet theme).

This file is the visual source of truth. `PLAN.md` owns product scope, schema, and build order. If they conflict on *what* to build, PLAN wins. If they conflict on *how it looks*, this file wins.

---

## 1. Dials

| Surface | Variance | Motion | Density | Why |
| --- | --- | --- | --- | --- |
| Landing | 5 | 3 | 3 | Trust-first, one job: Sign in / Register |
| App (dashboard, plots, forms) | 4 | 3 | 6 | Daily tool. Numbers first. Phone in sunlight |
| Admin counts | 3 | 2 | 5 | Sparse internal page, not a second product |

Overrides from the generic Organic-Biophilic / harvest-gold kit:

- Not a wellness brand. No flowing SVG blobs, no mint wash, no 24px spa radii.
- Not a code dashboard. No Fira Code headlines.
- One brand accent: forest green. Harvest gold is **not** a second brand colour. It may appear only as a semantic warning (incomplete plot, missing harvest).
- Dashboard charts use forest, ink, and harvest-gold slices. Never the default shadcn violet palette.

---

## 2. Brand

**Name:** FarmLog  
**Promise (one line):** Record plot costs and harvests. See unit cost, revenue, and margin.  
**Voice:** Plain, concrete, Ghana. Talk like an extension officer, not a startup.  
**Mark:** Outfit semibold wordmark. Optional Phosphor `Plant` glyph at 20px beside the word, same ink colour. No custom SVG logo this pass.

Locale:

- Currency: GHS, formatted `GH₵ 1,200.00` (narrow no-break space after the symbol).
- Units: plot-owned `bags` or `kg`. Never mix on one plot.
- Dates: `14 Aug 2026` (day month year). No US `MM/DD`.

---

## 3. Colour

Theme lock: **light by default**, dark tokens defined from day one, `prefers-color-scheme` respected, manual toggle in the app sidebar. Landing and app share the same tokens. No section inverts the theme mid-page.

### 3.1 Brand (one accent)

| Token | Hex | Role |
| --- | --- | --- |
| `canvas` | `#F4F6F3` | Page background. Cool paper, not cream |
| `surface` | `#FFFFFF` | Cards, sheets, inputs |
| `surface-muted` | `#E8EDE7` | KPI wells, table header, skeleton fill |
| `ink` | `#1A241C` | Primary text |
| `ink-muted` | `#4F5D54` | Secondary text, labels (min 4.5:1 on canvas) |
| `line` | `#C9D3CB` | Borders, dividers |
| `forest` | `#1F6B3A` | **The** accent. Primary buttons, links, active nav, profit |
| `forest-hover` | `#185830` | Hover / pressed primary |
| `forest-fg` | `#F7FBF8` | Text on forest |
| `focus` | `#1F6B3A` | Focus ring. 2px offset |

Do not use `#22C55E` (neon sprout) or `#F0FDF4` (mint wash) as fills. Do not use beige/brass (`#F5F1EA`, `#B08947`) anywhere.

### 3.2 Semantic (not brand)

| Token | Hex | When |
| --- | --- | --- |
| `profit` | `#1F6B3A` | Positive margin. Same as forest |
| `loss` | `#9F2D20` | Negative margin, destructive, validation error |
| `loss-fg` | `#FFF7F6` | Text on loss |
| `warn` | `#8A6A12` | Incomplete plot (activities, no harvest yet) |
| `neutral` | `#4F5D54` | Archived plot |

Status colour is never the only signal. Pair with a text label: `Active`, `Harvested`, `Archived`.

### 3.3 Dark

| Token | Hex |
| --- | --- |
| `canvas` | `#121814` |
| `surface` | `#1A221C` |
| `surface-muted` | `#232C25` |
| `ink` | `#E6EEE8` |
| `ink-muted` | `#A3B3A8` |
| `line` | `#2F3A32` |
| `forest` | `#3D9A5F` |
| `forest-hover` | `#4AAB6C` |
| `forest-fg` | `#0C160F` |
| `loss` | `#E07064` |
| `warn` | `#D4A017` |

Forest lifts in dark mode so white-on-green contrast still holds. Do not desaturate it to grey-green.

### 3.4 shadcn mapping

Customise `globals.css` after `npx shadcn@latest init -d --base radix`. Never ship default violet/zinc.

| shadcn | FarmLog |
| --- | --- |
| `--background` | canvas |
| `--foreground` | ink |
| `--card` / `--popover` | surface |
| `--primary` | forest |
| `--primary-foreground` | forest-fg |
| `--secondary` | surface-muted |
| `--muted-foreground` | ink-muted |
| `--border` / `--input` | line |
| `--ring` | forest |
| `--destructive` | loss |
| `--radius` | `0.5rem` (8px) |

Base colour at init: **olive** or **stone**, then override primary to forest. Do not leave the default Recharts/shadcn violet palette.

---

## 4. Typography

Self-host with `next/font`. No Google Fonts `<link>`.

| Role | Face | Weights | Notes |
| --- | --- | --- | --- |
| UI, headings, body | **Geist** | 400, 500, 600 | One family. High legibility on phone |
| Money, yield, % | **Geist Mono** | 500 | `tabular-nums`, `font-variant-numeric: tabular-nums` |

Scale (app):

| Step | Size | Weight | Use |
| --- | --- | --- | --- |
| Display | 30 / 36 px | 600 | Landing H1 only. Max 2 lines |
| Title | 22 / 24 px | 600 | Page H1 in app (`Dashboard`, plot name) |
| KPI | 28 / 32 px | 600, mono | Cost, revenue, profit, margin |
| Section | 16 / 18 px | 600 | Card titles, form legends |
| Body | 15 / 16 px | 400 | Copy, descriptions. `leading-relaxed`, max 65ch |
| Label | 13 / 14 px | 500 | Form labels, nav, table headers |
| Meta | 12 / 13 px | 400 | Dates, helper, `2.4 acres · maize` |

Landing H1 default: `text-4xl md:text-5xl tracking-tight leading-[1.1]`. Not `text-8xl`.

Banned: Inter as the face, Fira Code as headlines, Fraunces / Instrument Serif, mixed-family italic emphasis, em-dash (`—`) in any visible string.

---

## 5. Shape, space, elevation

**Radius lock:** 8px for cards, inputs, dialogs. 6px for buttons and badges. No pills. No `rounded-full` except the avatar fallback (unused this pass) and radio dots.

**Elevation:** Prefer 1px `line` borders. Shadow only on floating layers (dropdown, dialog, toast):

```
0 8px 24px rgb(26 36 28 / 0.10)
```

Tinted to ink, never pure black. App cards: border, no drop shadow.

**Space:**

| Token | Value | Use |
| --- | --- | --- |
| page x | 16 / 24 / 32 | Mobile / md / lg |
| section y | 24 (app), 64-80 (landing) | |
| stack | 8 / 12 / 16 | Form fields / card body / page blocks |
| tap | 44px min | Every button, nav item, row action |

**Layout:** CSS Grid. App content `max-w-6xl mx-auto`. Landing `max-w-7xl`. Never `h-screen`; use `min-h-[100dvh]`.

**Z-index:**

| Layer | z |
| --- | --- |
| Base | 0 |
| Sticky app sidebar / mobile bar | 20 |
| Dropdown / popover | 30 |
| Dialog / sheet | 40 |
| Toast | 50 |

No ad-hoc `z-50` on cards.

---

## 6. Icons and motion

Icons: **Phosphor** (`@phosphor-icons/react`), regular, `weight="regular"`, 20px in UI, 16px in meta. One family. After shadcn init, `npx shadcn@latest migrate icons` if the CLI copied Lucide.

No emoji as icons. No decorative status dots unless they encode real state (and then only next to a text label).

Motion (`MOTION_INTENSITY: 3`):

- CSS only: colour, border, opacity. `150-200ms`, `cubic-bezier(0.16, 1, 0.3, 1)`.
- Buttons: `:active { transform: scale(0.98) }`.
- No page-load stagger, no marquee, no GSAP, no magnetic cursor.
- `prefers-reduced-motion: reduce` disables the scale press.

---

## 7. Chrome

### 7.1 Landing header

Single row, max 64px. Wordmark left. Right: `Sign in` (ghost) + `Register` (primary). One line at `lg`. No extra nav items.

CTA intent lock:

- Primary: **Register**
- Secondary: **Sign in**
- Do not also add Get started, Join, or Create account.

### 7.2 App shell

```
┌──────────┬──────────────────────────────┐
│ FarmLog  │ page title              CTA  │
│ Dashboard│ content                      │
│ Analytics│                              │
│ Plots    │                              │
│ Calendar │                              │
│ Weather  │                              │
│ [user]   │                              │
└──────────┴──────────────────────────────┘
```

- Desktop: 240px left sidebar, `surface` fill, 1px right `line`, sticky full height. Content stays `max-w-6xl`.
- Nav: Dashboard, Analytics, Plots, Calendar, Weather, Profile. Admin sees Stats and Profile.
- User block at the bottom of the sidebar: name, location if set, theme toggle, Log out.
- Mobile `< 768px`: 64px top bar with wordmark + hamburger. Sheet from the left with the same items. Primary page CTA stays on the page, not inside the sheet.

Active nav: forest text, `surface-muted` fill, 2px forest left edge. Not a rounded pill.

### 7.3 Footer

Landing only: one line, `FarmLog` + `Sign in`. No locale strip, no weather, no version (`v0.1`). App pages: no marketing footer.

---

## 8. Screens

### 8.1 Landing (`/`)

Job: explain the loop in one viewport, then convert.

Pattern: **asymmetric split**, not a centered manifesto.

```
┌──────────────────────┬─────────────────────┐
│ FarmLog              │                     │
│                      │  [field photograph] │
│ See what a plot      │                     │
│ actually made.       │                     │
│                      │                     │
│ Log costs and        │                     │
│ harvests. Get unit   │                     │
│ cost, revenue, and   │                     │
│ margin in GHS.       │                     │
│                      │                     │
│ [Register] [Sign in] │                     │
└──────────────────────┴─────────────────────┘
         three facts, full width
```

Hero rules:

- Headline max 2 lines. Subtext max 20 words.
- Max 4 text elements: headline, subtext, CTAs. No eyebrow, no trust strip, no scroll cue.
- Top padding max `pt-24`.
- Mobile: image below copy, full width, 4:3, then CTAs stay with the copy (above the fold).

Below the hero:

1. Full-width sample band: cost, revenue, profit, margin from the maize seed math.
2. Asymmetric 2+1 bento: field photo + costs, harvest well, sample KPI.
3. Two-column record list (plots, costs, harvest and charts) plus a harvest photograph. Not three equal white cards.

No second CTA intent. Primary remains Register. Secondary remains Sign in.

**Hero image:** real photograph of a Ghanaian maize or vegetable plot, landscape, no text overlay, no pill labels. Until an asset exists, use a labelled slot:

```
<!-- TODO: hero field photo 1600x1200, Ghana plot, daylight -->
```

Do not fake a dashboard out of divs in the hero.

### 8.2 Register / Login

Split on `md+`: field photograph left, form right. Mobile is form-only so the first field stays above the fold.

Header: 64px. Wordmark left. The other action on the right (`Register` on `/login`, `Sign in` on `/register`). Same CTA labels as the landing.

Form column `max-w-md`. Title: `Register` or `Sign in`. One line of supporting copy. No card wrapper.

Fields, label above input, helper under, error under with `role="alert"`:

**Register:** Name, Email, Password, Phone (optional) and Location (optional) in one row on `sm+`.  
**Login:** Email, Password. Password fields have a show/hide control.

Primary button full width: `Create account` / `Sign in`. Footer link to the other screen. No social OAuth this build.

Password: min 8, shown as validation error under the field, not a toast.

Login may include a quiet demo-account well under the form. Do not put demo passwords in the header.

### 8.3 Dashboard (`/dashboard`)

Page title `Dashboard`. No extra eyebrow.

KPI row (4 cells, 2x2 on mobile, 4 across on `lg`):

| Label | Source |
| --- | --- |
| Total cost | sum of activity costs |
| Revenue | sum of harvest revenue |
| Profit | revenue minus cost |
| Margin | percent, or `n/a` when revenue is 0 |

Use the letters `n/a` for undefined metrics (`unitCost` when yield is 0). Do not use an em-dash.

KPI cell: `surface` + `line` border. Label (meta, muted). Figure (KPI, mono). Profit figure uses `profit` or `loss` colour **and** a prefix `+` / `-`.

Under KPIs: **Recent activity** (latest 8 activity and harvest logs, newest first). Each row links to the plot. Empty: `No activity yet.` Then **Plots** heading + plot cards. `New plot` sits in the page header. Charts live on `/analytics`, not here.

### 8.3b Analytics (`/analytics`)

Page title `Analytics`. Monthly spend vs revenue, cost by activity, unit cost by plot and season. By-crop rollup when more than one crop exists.

### 8.3c Calendar (`/calendar`)

Page title `Calendar`. Month grid (Monday first). Tap a day to see that day's task list. Add a task with a title and optional note. Tick done, or delete.

### 8.3d Weather (`/weather`)

Page title `Weather`. Sample 7-day forecast (not live). Today featured, then six days: temperature, rain chance, humidity, wind.

**Plot card** (grid, 1 / 2 / 3 cols):

- Plot name (section size)
- Meta: `{crop} · {acreage} acres · {status}`
- Three figures: cost, revenue, margin
- Entire card is a link to plot detail. `cursor-pointer`. Hover: border turns forest.

Empty: `No plots yet.` + `New plot`.  
Loading: four KPI skeletons + three card skeletons, same geometry.  
Error: inline alert, `Could not load dashboard.` + retry.

### 8.4 Plots list / CRUD

List can reuse dashboard cards. Create and edit are a page or a dialog. Prefer a **page** (`/plots/new`, `/plots/[id]/edit`) so mobile keyboards do not fight a modal.

Fields: Plot name, Crop type, Acreage, Planting date, Unit (`bags` | `kg`), Status (edit only).

Unit helper: `Harvests on this plot must use this unit.` Once harvests exist, unit is read-only.

Delete: dialog. Title `Delete {plot name}?` Body: this removes activities and harvests. Confirm button is `loss` filled, label `Delete plot`.

### 8.5 Plot detail (`/plots/[id]`)

Header: plot name + status badge + `Edit plot`.

**Computed panel** (sticky on `lg`, stacked first on mobile): unit cost, cost per acre, revenue, profit, margin. Same KPI treatment as dashboard. This is the point of the screen. Do not bury it.

Then two stacks, not two competing card grids:

1. **Activities** - chronological table/list + `Log activity`
2. **Harvests** - chronological + `Log harvest`

Mobile: activities first, harvests second. Each row: date, type or qty, amount. Overflow menu: edit / delete if we ship those later; this pass can be append-only if PLAN stays CRUD-light. PLAN says log forms, so include delete on the row with a confirm dialog.

Empty activities: `No costs logged.` + `Log activity`.  
Empty harvests: `No harvest yet. Margin stays n/a until you log one.` + `Log harvest`.

### 8.6 Log activity / Log harvest

Same form pattern as plot create. Prefer pages (`/plots/[id]/activities/new`, `/plots/[id]/harvests/new`).

Activity: Type (select), Description, Cost (GHS), Date.  
Harvest: Quantity (suffix = plot unit), Market price per unit (GHS), Date.

Cost and price inputs: numeric, 2 decimal places, prefix `GH₵` inside the field (not a placeholder-as-label).

Submit: `Save activity` / `Save harvest`. Pending: button disabled, label `Saving`. Success: redirect to plot detail, toast optional (`Activity saved`). Error: `role="alert"` at top of form plus field errors.

### 8.7 Admin (`/admin`)

Title `Stats`. Three figures: farmers, plots, harvests. No plot cards. No farmer PII table this pass. Seeded admin only.

---

## 9. Components (product)

Install from shadcn, then restyle to these tokens. Suggested first set:

`button`, `input`, `label`, `select`, `textarea`, `card`, `dialog`, `sheet`, `dropdown-menu`, `sonner`, `badge`, `separator`, `skeleton`, `alert`, `form`

Do not add `chart`, `calendar` unless date picking needs it. Native `type="date"` is enough.

### Button

| Variant | Use |
| --- | --- |
| `default` | Primary. Forest fill, forest-fg text. One per view. |
| `outline` | Secondary. Line border, ink text |
| `ghost` | Header Sign in, row actions |
| `destructive` | Delete confirms only |

Labels: 1-3 words, never wrap at desktop. `cursor-pointer`. Contrast AA on forest and on loss.

### Badge (plot status)

| Status | Style |
| --- | --- |
| active | forest text, `surface-muted` fill |
| harvested | ink text, `surface-muted` fill |
| inactive | ink-muted, no fill, line border |
| archived | ink-muted, no fill, line border |

### Table / list

On mobile, activities and harvests are stacked rows (date + amount prominent), not a sideways-scroll table. On `md+`, a real table with `line` row separators on `border-b` only (not both top and bottom).

### Toast

Transient success only. Validation stays on the form. Position: bottom-center on mobile, bottom-right on desktop.

---

## 10. Copy

Register: one voice. Concrete verbs. No Elevate, Seamless, Unleash, Next-gen.

| Place | Copy |
| --- | --- |
| Landing H1 | See what a plot actually made. |
| Landing sub | Log costs and harvests. Get unit cost, revenue, and margin in GHS. |
| Fact 1 | Log every cost against a plot. |
| Fact 2 | Record harvest in bags or kg. |
| Fact 3 | Read unit cost and margin. |
| Empty plots | No plots yet. |
| Empty activities | No costs logged. |
| Empty harvests | No harvest yet. Margin stays n/a until you log one. |
| Forbidden | em-dash, weather strip, Quietly trusted by, v0.1 in the footer |

Demo seed (visual QA, from PLAN): maize, costs `GH₵ 1,200.00`, 40 bags at `GH₵ 80.00` → unit cost `GH₵ 30.00`, revenue `GH₵ 3,200.00`, profit `GH₵ 2,000.00`, margin `62.5%`. Label sample figures on the landing as sample. Do not invent extra precision.

---

## 11. Accessibility and mobile

- WCAG AA body (4.5:1). KPI and H1 target AAA where possible.
- Labels associated with inputs. Placeholder is never the label.
- Errors: text + `role="alert"`, not colour alone.
- Focus visible: 2px forest ring, 2px offset, on every control.
- Hit targets 44px. Farmer-on-phone is the primary context.
- Test 375, 768, 1024, 1440.
- Images: descriptive alt (`Maize plot in late season light`). Decorative slots: empty alt.
- `lang="en-GH"` on `<html>`.

---

## 12. Anti-patterns (fail the screen)

- Default shadcn violet / zinc / Inter look
- Three equal feature cards on the landing
- Div-based fake dashboard in the hero
- Mint `#F0FDF4` page fill, neon `#22C55E` buttons, gold CTA plus green brand
- Eyebrow over every section (`YOUR PLOTS`, `HOW IT WORKS`)
- Scroll cue, version stamp, city/weather strip
- Charts, sparkline decoration, filled comparison bars
- Em-dash in UI copy
- Mixing Lucide and Phosphor
- `h-screen` heroes, `z-50` on static cards
- Placeholder-as-label, spinner-only loading, blank empty states

---

## 13. Implementation notes (when scaffolding)

1. Next.js App Router, Tailwind v4, `npx shadcn@latest init -d --base radix`.
2. Override CSS variables to the table in §3.4. Set `--radius: 0.5rem`.
3. `next/font`: Geist + Geist Mono on `<body>` in `layout.tsx`.
4. Phosphor icons. `cn()` for class merging.
5. Forms: Zod (already in PLAN) + shadcn Form. Server Actions for writes.
6. Landing polish is build-order step 9. Still apply these tokens from the first auth screen so the app does not need a visual rewrite.

Done means a farmer can complete Register → New plot → Log activity → Log harvest → read margin on a 375px phone, in both light and dark, without a control that fails contrast or tap size.
