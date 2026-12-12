# LEAD RADAR — Complete Style Guide & Build Spec

> **Read this entire file before writing any code.**
> This is the single source of truth for all visual design decisions.

---

## 1. BRAND IDENTITY

- **Name:** LeadRadar (one word in logo, "Lead Radar" in copy)
- **Logo:** Signal Pulse icon (concentric circles) + two-tone wordmark
- **Palette:** Midnight Teal
- **Fonts:** DM Sans (text) + JetBrains Mono (scores/numbers)
- **Tagline:** AI-powered lead generation

### Logo Usage
- `logo-primary.svg` — Full logo, light backgrounds
- `logo-compact.svg` — Navbar logo (smaller)
- `logo-dark.svg` — For dark backgrounds
- `icon-mark.svg` — Signal pulse icon only (favicons, loading states)
- Use `LeadRadarLogo.tsx` React component (supports `variant`, `theme`, `size` props)

### Logo Rules
- Minimum clear space = half the icon height
- Never stretch, rotate, or recolor
- Dark backgrounds: use `logo-dark.svg` or `theme="dark"` prop
- Navbar: always use `variant="compact"`

---

## 2. COLOR SYSTEM

### Primary Colors — Midnight Teal

| Token | Hex | Tailwind | Usage |
|-------|-----|----------|-------|
| `teal-950` | `#0F2B2E` | `teal-950` | Primary dark: navbar bg, primary buttons, headings |
| `teal-900` | `#134E4A` | `teal-900` | Dark secondary |
| `teal-800` | `#115E59` | `teal-800` | Borders, secondary text, icon strokes |
| `teal-700` | `#0F766E` | `teal-700` | Active borders |
| `teal-600` | `#0D9488` | `teal-600` | Hover states on accent |
| `teal-500` | `#14B8A6` | `teal-500` | **Main accent**: CTAs, active nav, links, scores, badges |
| `teal-400` | `#2DD4BF` | `teal-400` | Light hover |
| `teal-300` | `#5EEAD4` | `teal-300` | Dark mode accents |
| `teal-200` | `#99F6E4` | `teal-200` | Dark mode text |
| `teal-100` | `#CCFBF1` | `teal-100` | Tag backgrounds, subtle highlights |
| `teal-50`  | `#F0FDFA` | `teal-50`  | Page background, card hover |

### Neutral Colors
Use default Tailwind `slate` palette:
- `slate-900`/`slate-800` — primary body text
- `slate-600` — secondary/muted text
- `slate-500` — placeholder text
- `slate-300`/`slate-200` — borders, dividers
- `slate-100` — card backgrounds
- `slate-50`/white — page backgrounds

### Semantic Colors (NOT for brand use)
- **Success:** `#16A34A` on `#ECFDF5`
- **Warning:** `#D97706` on `#FEF3C7`
- **Error:** `#DC2626` on `#FEF2F2`
- **Info:** `#2563EB` on `#EFF6FF`

### Lead Score Colors

| Score Range | Label | Color | Background | Tailwind |
|-------------|-------|-------|-----------|----------|
| 70-100 | Hot Lead | `#14B8A6` | `#CCFBF1` | `text-teal-500 bg-teal-100` |
| 40-69 | Warm | `#D97706` | `#FEF3C7` | `text-amber-600 bg-amber-100` |
| 0-39 | Cold | `#64748B` | `#F1F5F9` | `text-slate-500 bg-slate-100` |

### Weakness Badge Colors

| Severity | Background | Text | Tailwind |
|----------|-----------|------|----------|
| Critical (great lead signal) | `#CCFBF1` | `#115E59` | `bg-teal-100 text-teal-800` |
| Moderate | `#FEF3C7` | `#92400E` | `bg-amber-100 text-amber-800` |
| Minor | `#F1F5F9` | `#64748B` | `bg-slate-100 text-slate-500` |

---

## 3. TYPOGRAPHY

### Font Stack
```css
font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```
For scores, percentages, and numeric data:
```css
font-family: 'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace;
```

### Google Fonts Import
```html
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700;9..40,800&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet">
```

### Type Scale

| Element | Font | Size | Weight | Tailwind Classes |
|---------|------|------|--------|------------------|
| Page title | DM Sans | 24px | 700 | `text-2xl font-bold` |
| Section header | DM Sans | 20px | 700 | `text-xl font-bold` |
| Lead business name | DM Sans | 16px | 700 | `text-md font-bold` |
| Body text | DM Sans | 14px | 400 | `text-sm font-normal` |
| Nav links | DM Sans | 13px | 500 | `text-[13px] font-medium` |
| Badges / labels | DM Sans | 12px | 600 | `text-xs font-semibold` |
| Micro labels | DM Sans | 10-11px | 600 | `text-[11px] font-semibold uppercase tracking-wide` |
| **Lead score** | JetBrains Mono | 24-28px | 700 | `font-mono text-2xl font-bold` |
| **Score subtitle (/100)** | JetBrains Mono | 10px | 500 | `font-mono text-[10px] font-medium` |
| **Percentages** | JetBrains Mono | 14-16px | 600 | `font-mono text-sm font-semibold` |
| **Stats/metrics** | JetBrains Mono | 14px | 500 | `font-mono text-sm font-medium` |

### Key Rules
- ALL lead scores use JetBrains Mono — they're the hero number
- ALL percentages and statistics use JetBrains Mono
- Everything else uses DM Sans
- Estonian diacritics (õ, ä, ö, ü) fully supported by both fonts

---

## 4. COMPONENT PATTERNS

### 4.1 Navbar
```
Layout: Fixed top, full width
Height: 56-64px
Background: white (light) / teal-950 (dark)
Border: 1px bottom border in teal-100
Shadow: shadow-sm

Logo: Left-aligned, use LeadRadarLogo variant="compact"
Nav links: Right-aligned, gap-6, text-[13px] font-medium text-teal-800
Active link: text-teal-500 font-semibold, 2px bottom border in teal-500
```

**Tailwind example:**
```jsx
<nav className="fixed top-0 w-full bg-white border-b border-teal-100 shadow-sm z-50">
  <div className="max-w-7xl mx-auto px-6 h-14 flex items-center">
    <LeadRadarLogo variant="compact" />
    <div className="ml-auto flex items-center gap-6 text-[13px] font-medium text-teal-800">
      <a className="text-teal-500 font-semibold border-b-2 border-teal-500 pb-1">Search</a>
      <a className="hover:text-teal-500 transition-colors">Leads</a>
      <a className="hover:text-teal-500 transition-colors">Outreach</a>
    </div>
  </div>
</nav>
```

### 4.2 Search/Filter Bar
```
Container: bg-white rounded-xl border border-slate-200 p-5 shadow-card
Layout: CSS Grid
  - Desktop: grid-cols-4 (Location, Industry, Min Score, Search button)
  - Optional second row: additional filters

Select inputs:
  - bg-white border border-teal-200 rounded-lg px-3 py-2.5
  - Focus: ring-2 ring-teal-500/30 border-teal-500
  - Label: text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5

Search button:
  - bg-teal-950 text-white font-semibold rounded-lg px-6 py-2.5
  - Hover: bg-teal-900
```

### 4.3 Lead Cards (THE CORE COMPONENT)
```
Container: bg-white rounded-xl border border-slate-200 overflow-hidden
Hover: shadow-card-hover, translateY(-2px), border-teal-200
Transition: all 200ms ease

Layout: Single row with score on right side
Padding: p-4

Top row (flex justify-between):
  LEFT:
    - Business name: font-bold text-md text-teal-950
    - Website + Industry: text-[13px] text-teal-800 (or slate-500 for cold leads)
  RIGHT:
    - Lead score: font-mono text-2xl font-bold (color by score range)
    - "/100" label: font-mono text-[10px] uppercase tracking-wide

Weakness badges row (flex gap-1.5, flex-wrap, mt-2):
  - "HOT LEAD" badge: bg-teal-500 text-white text-[10px] font-semibold px-2.5 py-1 rounded
  - Weakness tags: bg-teal-100 text-teal-800 text-[10px] font-medium px-2.5 py-1 rounded
    (or bg-amber-100 text-amber-800 for moderate, bg-slate-100 text-slate-500 for minor)

Action buttons row (flex gap-2, mt-3):
  - "Generate Pitch": bg-teal-950 text-white text-xs font-semibold px-4 py-2 rounded-lg
    Hover: bg-teal-900
  - "View Details": bg-teal-100 text-teal-800 text-xs font-semibold px-4 py-2 rounded-lg
    Hover: bg-teal-200
```

**Lead card grid:**
```
Desktop: Single column, max-w-3xl (leads are data-heavy, full width cards work better)
OR: grid-cols-2 gap-5 for compact view
Mobile: grid-cols-1 gap-4
```

### 4.4 Lead Detail Panel / Modal
```
Container: bg-white rounded-2xl shadow-lg border border-slate-200 max-w-2xl
Header: p-6 border-b border-slate-200
  - Business name: text-xl font-bold text-teal-950
  - Website URL: text-sm text-teal-500 (clickable link)
  - Score badge: large, font-mono text-3xl font-bold

Sections (p-6, border-b between):
  1. "Digital Weaknesses" — list of issues with severity badges
  2. "Contact Info" — scraped email, phone, address
  3. "AI Analysis" — generated text about the business
  4. "Generated Pitch" — editable cold outreach email

Each section:
  - Section title: text-sm font-semibold text-teal-950 uppercase tracking-wide mb-3
  - Content: text-sm text-slate-700
```

### 4.5 Outreach/Pitch Preview
```
Container: bg-teal-50 rounded-xl border border-teal-200 p-5
Header: "Generated Pitch" + "Copy" + "Send" buttons
Email fields:
  - To: font-mono text-sm text-slate-800
  - Subject: text-sm font-semibold
Body: text-sm text-slate-700, editable textarea with border-teal-200

Send button: bg-teal-500 text-white font-semibold rounded-lg px-6 py-2.5
  Hover: bg-teal-600
Copy button: border border-teal-300 text-teal-700 font-medium rounded-lg px-4 py-2
  Hover: bg-teal-100
```

### 4.6 Buttons

| Type | Classes |
|------|---------|
| Primary | `bg-teal-950 text-white font-semibold rounded-lg px-5 py-2.5 hover:bg-teal-900 transition-colors` |
| Accent | `bg-teal-500 text-white font-semibold rounded-lg px-5 py-2.5 hover:bg-teal-600 transition-colors` |
| Secondary | `bg-teal-100 text-teal-900 font-semibold rounded-lg px-5 py-2.5 hover:bg-teal-200 transition-colors` |
| Ghost | `text-teal-600 font-medium hover:text-teal-900 hover:bg-teal-50 rounded-lg px-4 py-2 transition-colors` |
| Danger | `bg-red-600 text-white font-semibold rounded-lg px-5 py-2.5 hover:bg-red-700 transition-colors` |
| Outline | `border border-teal-300 text-teal-700 font-medium rounded-lg px-5 py-2.5 hover:bg-teal-50 hover:border-teal-500 transition-colors` |

### 4.7 Score Display Component
```
The lead score is the HERO element of each card.

Large (detail view):
  - font-mono text-4xl font-bold
  - Color: teal-500 (hot), amber-600 (warm), slate-500 (cold)
  - Below: "/100" in font-mono text-xs text-slate-400

Card (list view):
  - font-mono text-2xl font-bold
  - Same color logic
  - Below: "/100" in font-mono text-[10px]

Mini (table/list):
  - font-mono text-sm font-semibold
  - Colored dot indicator before the number
```

### 4.8 Empty States
```
Container: flex flex-col items-center justify-center py-16 px-8
Icon: text-teal-300 text-4xl mb-4
Heading: text-lg font-bold text-slate-800 mb-2
Description: text-sm text-slate-500 text-center max-w-md mb-6
CTA: bg-teal-950 text-white font-semibold px-6 py-2.5 rounded-lg
```

### 4.9 Stats/Metrics Cards
```
For dashboard summary stats (total leads, avg score, emails found, etc.)

Container: bg-white rounded-xl border border-slate-200 p-5
Label: text-xs font-semibold text-slate-500 uppercase tracking-wide
Value: font-mono text-2xl font-bold text-teal-950
Change indicator: font-mono text-xs, green for up, red for down
```

---

## 5. PAGE LAYOUTS

### 5.1 Search Page
```
┌──────────────────────────────────────────────────┐
│ NAVBAR (fixed, 56px)                              │
│ [Signal Logo LeadRadar]     [Search] [Leads] [Out]│
├──────────────────────────────────────────────────┤
│                                                    │
│  ┌─────────────────────────────────────────────┐  │
│  │ SEARCH BAR                                   │  │
│  │ [Location ▼] [Industry ▼] [Min Score] [SCAN] │  │
│  └─────────────────────────────────────────────┘  │
│                                                    │
│  ┌─── STATS BAR ──────────────────────────────┐   │
│  │ 47 leads found  │  Avg score: 62  │ 23 hot │   │
│  └────────────────────────────────────────────┘   │
│                                                    │
│  ┌─────────────────────────────────────────────┐  │
│  │ LEAD CARD                                    │  │
│  │ Tartu Hambakliinik OÜ              [78/100] │  │
│  │ hambakliinik.ee · Hambaravi                  │  │
│  │ [HOT] [Slow site] [3 reviews] [No SSL]      │  │
│  │ [Generate Pitch] [View Details]              │  │
│  └─────────────────────────────────────────────┘  │
│  ┌─────────────────────────────────────────────┐  │
│  │ LEAD CARD                                    │  │
│  │ ...                                          │  │
│  └─────────────────────────────────────────────┘  │
│                                                    │
└──────────────────────────────────────────────────┘

Max width: max-w-4xl mx-auto (narrower, data-focused)
Content padding: px-6
Lead cards: single column, gap-4
```

### 5.2 Leads Dashboard
```
┌──────────────────────────────────────────────────┐
│ NAVBAR                                            │
├──────────────────────────────────────────────────┤
│                                                    │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐             │
│  │Total │ │ Hot  │ │Emails│ │Pitches│  ← Stats    │
│  │  47  │ │  23  │ │  38  │ │  12  │             │
│  └──────┘ └──────┘ └──────┘ └──────┘             │
│                                                    │
│  ┌── FILTERS ──────────────────────────────────┐  │
│  │ [All] [Hot] [Warm] [Cold]   [Sort: Score ▼] │  │
│  └─────────────────────────────────────────────┘  │
│                                                    │
│  ┌─────────────────────────────────────────────┐  │
│  │ LEAD TABLE or CARD LIST                      │  │
│  │ (sortable, filterable, with checkboxes)      │  │
│  └─────────────────────────────────────────────┘  │
│                                                    │
└──────────────────────────────────────────────────┘

Stats grid: grid-cols-4 gap-4
Max width: max-w-6xl mx-auto
```

### 5.3 Outreach Page
```
┌──────────────────────────────────────────────────┐
│ NAVBAR                                            │
├──────────────────────────────────────────────────┤
│                                                    │
│  ┌── SIDEBAR (w-80) ──┐ ┌── MAIN ────────────┐  │
│  │                     │ │                     │  │
│  │ Lead list           │ │ Generated Pitch     │  │
│  │ (scrollable)        │ │                     │  │
│  │                     │ │ To: email@biz.ee    │  │
│  │ [Lead 1] ← active  │ │ Subject: ...        │  │
│  │ [Lead 2]            │ │                     │  │
│  │ [Lead 3]            │ │ Body (editable)     │  │
│  │ ...                 │ │                     │  │
│  │                     │ │ [Copy] [Send Email] │  │
│  └─────────────────────┘ └─────────────────────┘  │
│                                                    │
└──────────────────────────────────────────────────┘

Sidebar: fixed width 320px, border-r border-slate-200
Main: flex-1
```

---

## 6. RESPONSIVE BREAKPOINTS

| Breakpoint | Width | Notes |
|------------|-------|-------|
| Mobile | < 640px | Single column, stacked filters, full-width cards |
| Tablet | 640-1024px | 2-col stats, compact cards |
| Desktop | > 1024px | Full layout with sidebar on outreach page |

---

## 7. SHADOWS & BORDERS

| Element | Border | Shadow |
|---------|--------|--------|
| Lead cards (default) | `border border-slate-200` | `shadow-sm` |
| Lead cards (hover) | `border-teal-200` | `shadow-card-hover` |
| Search bar | `border border-slate-200` | `shadow-sm` |
| Navbar | `border-b border-teal-100` | `shadow-sm` |
| Modals | `border border-slate-200` | `shadow-lg` |
| Inputs (default) | `border border-teal-200` | none |
| Inputs (focus) | `border-teal-500 ring-2 ring-teal-500/30` | none |
| Pitch preview | `border border-teal-200` | none |

---

## 8. FAVICON & META SETUP

```html
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<meta name="theme-color" content="#0F2B2E">
```

---

## 9. IMPLEMENTATION CHECKLIST

### Phase 1: Setup
- [ ] Copy `tailwind.config.js` to project root (merge with existing)
- [ ] Copy `design-tokens.css` and import in global styles
- [ ] Copy `constants.ts` to `src/lib/` or `src/constants/`
- [ ] Copy `LeadRadarLogo.tsx` to `src/components/`
- [ ] Copy all icons to `public/` directory
- [ ] Add Google Fonts `<link>` to `<head>` or install via `@fontsource/dm-sans` + `@fontsource/jetbrains-mono`
- [ ] Add favicon and meta tags to `<head>`

### Phase 2: Kill Old Colors
- [ ] Search codebase for any old brand color hex codes
- [ ] Replace ALL brand-color usages with teal palette
- [ ] Keep semantic colors (red=error, green=success, amber=warning) untouched
- [ ] Replace any old logo with LeadRadarLogo component

### Phase 3: Navbar
- [ ] Replace logo with `<LeadRadarLogo variant="compact" />`
- [ ] Apply navbar styles per Section 4.1
- [ ] Active nav link: `text-teal-500 font-semibold border-b-2 border-teal-500`

### Phase 4: Search Page
- [ ] Style search bar per Section 4.2
- [ ] Scan button: `bg-teal-950 text-white`
- [ ] Style lead cards per Section 4.3
- [ ] Lead scores use `font-mono` with color based on score range
- [ ] Weakness badges use correct severity colors
- [ ] "Generate Pitch" button: `bg-teal-950`
- [ ] "View Details" button: `bg-teal-100 text-teal-800`

### Phase 5: Leads Dashboard
- [ ] Stats cards with `font-mono` values
- [ ] Filter tabs: Hot/Warm/Cold with correct colors
- [ ] Sortable lead list

### Phase 6: Outreach Page
- [ ] Sidebar + main layout
- [ ] Pitch preview in `bg-teal-50` container
- [ ] Editable pitch textarea
- [ ] Send/Copy buttons

### Phase 7: Polish
- [ ] Hover transitions on all interactive elements
- [ ] Consistent border-radius usage
- [ ] Test Estonian characters in all fonts
- [ ] Verify score colors match ranges
- [ ] Responsive breakpoints

---

## 10. DO NOT

- ❌ Use any color as brand accent other than teal-500 (#14B8A6)
- ❌ Use Inter, Arial, or other generic fonts (DM Sans is the body font)
- ❌ Put DM Sans on lead scores or numeric data (use JetBrains Mono)
- ❌ Use heavy shadows — keep it clean and subtle
- ❌ Make lead cards too small — the score needs room to breathe
- ❌ Mix score color logic — hot=teal, warm=amber, cold=slate, always
- ❌ Forget the signal pulse icon — it IS the brand mark
- ❌ Use the same teal-950 for both backgrounds and text without contrast
