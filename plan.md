# Motionlinx · Endfield Store Overhaul — Execution Plan

**Goal:** Transform Motionlinx into a digital-marketing hub (SEO + marketing + video editing) with Arknights Endfield's store UI aesthetic — tactical, industrial-sci-fi, clean HUD panels — using GSAP + Framer Motion, without infringing IP.

**Design Pillars (Endfield Store UI):**
| Pillar | Implementation |
|---|---|
| Dark industrial | `#0a0a0c` base, `#18181a` panels, cool-grey gradients |
| Yellow accent | `#f5e60a` — primary interactive / highlight / CTA |
| Cyan accent | `#5fb9d4` — info / data / secondary accent |
| Corner brackets | SVG corner brackets on panels — already have `CornerBrackets` component |
| Monospace HUD | JetBrains Mono for data, labels, metrics |
| Clip-corners / diagonal cuts | `clip-path` on panels, cards, buttons |
| Scrolling data feeds | GSAP-powered ticker / data-stream overlays |
| Tactile cards | Hover lift, glow borders, status dots |

---

## Phase 1: Foundation & Cleanup (Day 1–2)

### 1.1 Strip unused pages, consolidate routing
- Delete `lab-1/`, `lab-2/`, `lab-3/` locked pages (they're placeholders)
- Delete `app/robots.ts` (recreate with proper indexing)
- Update `lib/tabs.ts` — new tab structure:

| Tab | Route | Content |
|---|---|---|
| **Store** | `/` | Main storefront — tool bundles, featured items, currency |
| **SEO Tools** | `/seo-tools` | All SEO tool catalog (existing tools) |
| **Marketing** | `/marketing` | Marketing suite — social, email, analytics |
| **Video Studio** | `/video` | Video editing suite — editor, templates, exports |
| **Knowledge** | `/knowledge` | Docs, tutorials, changelog |

### 1.3 Install GSAP
```bash
npm install gsap @gsap/react
```
- Create `lib/gsap-register.ts` — register ScrollTrigger, TextPlugin, etc.
- Create `hooks/useGsapAnimation.ts` — reusable GSAP hook
- Keep Framer Motion for layout/page transitions; GSAP for scroll-driven / timeline-heavy / futuristic effects

---

## Phase 2: Endfield Store UI — Visual System (Day 3–5)

### 2.1 Tailwind config — Endfield palette

| Token | Current | New / Keep |
|---|---|---|
| `bg-base` | `#0a0a0c` | **Keep** — perfect match |
| `bg-panel` | `#1f1f22` | **Keep** |
| `accent.yellow` | `#f5e60a` | **Keep** — core Endfield accent |
| `accent.cyan` | `#5fb9d4` | **Keep** |
| `accent.orange` | `#ff9a3c` | **Keep** — used for "purchase" / CTA |
| `accent.green` | `#4ade80` | **Keep** — "in stock" indicators |
| `ink.primary` | `#ffffff` | **Keep** |
| `ink.secondary` | `#a0a0a8` | **Keep** |

Add new tokens:
```
endfield:
  surface:     "#141416"  // card surface
  surface-hover: "#1c1c20"
  border:      "rgba(255,255,255,0.06)"
  border-hover:"rgba(255,255,255,0.12)"
  glow-yellow: "0 0 12px rgba(245,230,10,0.25)"
  glow-cyan:   "0 0 12px rgba(95,185,212,0.25)"
```

### 2.2 Globals.css — Endfield HUD additions

```css
/* Scan-line overlay for HUD panels */
.scanlines {
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(255,255,255,0.015) 2px,
    rgba(255,255,255,0.015) 4px
  );
}

/* Glitch text utility */
@keyframes glitch {
  0% { transform: translate(0); }
  20% { transform: translate(-1px, 1px); }
  40% { transform: translate(1px, -1px); }
  60% { transform: translate(-1px, -1px); }
  80% { transform: translate(1px, 1px); }
  100% { transform: translate(0); }
}
```

### 2.3 Core UI Components — Endfield-ify

| Component | Changes |
|---|---|
| `PressableButton` | Add clip-corner variant (`clip-path: polygon(...)`), glow on hover |
| `CornerBrackets` | Keep — it's already Endfield-native. Add size variants. |
| `TechLabel` | Keep — already monospace HUD style |
| New: `HudPanel` | Bordered container with corner brackets + scanline overlay + optional status dot |
| New: `StoreCard` | Product card with currency badge, rarity stripe, "owned" overlay |
| New: `CurrencyBadge` | Inline currency chip (Oroberyl-style) — cyan diamond + number |
| New: `StatusDot` | Green/yellow/red pulse dot for system status |
| New: `ScanDivider` | Animated horizontal scan-line divider between sections |
| New: `DataStream` | GSAP horizontal scrolling data feed (fake metrics ticking) |

---

## Phase 3: Storefront — Main Page (Day 5–7)

### 3.1 Hero → Store Banner
Replace existing hero with an Endfield store-style banner:
- **Background:** Animated gradient mesh (GSAP timeline)
- **Heading:** "DIGITAL MARKETING ARSENAL" in Archivo Black, yellow glow
- **Subtext:** Monospace spec list — "v2.4.1 // 47 TOOLS // 3 SUITES"
- **CTA:** "ACCESS TERMINAL" — large clip-corner button with glow
- **Decorative:** Floating data-stream (GSAP horizontal scroll), corner brackets, scanlines

### 3.2 Featured Bundles Section
Grid of 3-4 "bundles" styled as Endfield gacha/store packs:
- **SEO Suite** — 24 tools, cyan accent
- **Marketing Suite** — social + email + analytics, orange accent  
- **Video Studio** — editor + templates + exports, purple accent
- **Full Arsenal** — everything, yellow / rare accent

Each bundle card:
- Corner-bracket border
- Rarity stripe (4-blue / 5-purple / 6-amber / special-yellow)
- Tool count badge
- Price in "CR" (credits)
- "OWNED" overlay if purchased

### 3.3 Currency Display (Header)
Replace the existing credits pill with an Endfield-style multi-currency strip:
```
[◆ 1,248 CR]  [◇ 340 GP]  [⬡ 12 KEYS]
```
- CR = Credits (earned)
- GP = Gold Premium (purchased)
- KEYS = Unlock tokens (earned via milestones)

### 3.4 Catalog Section — All Tools
Grid of all tools (SEO + marketing + video) with:
- Category filter tabs (pill style, Endfield tab design)
- Search bar with keyboard shortcut hint
- Tool cards with status badges (Stable/Beta/New/WIP)
- "Unlock" / "Purchased" states

---

## Phase 4: New Service Pages (Day 7–10)

### 4.1 `/seo-tools` — Full SEO Toolkit
- Migrate existing `DiverseCatalog` + `ToolkitGrid` here
- Add GSAP scroll-triggered reveal on category sections
- Category sidebar with active indicator line (Endfield style)

### 4.2 `/marketing` — Marketing Suite
Transform existing marketing page:
- **Social Media Manager** — post scheduler, analytics dashboard
- **Email Campaigns** — drag-and-drop builder, template gallery
- **Analytics Dashboard** — traffic, conversions, ROI tracking
- Replace tier pricing cards with Endfield-style "Protocol Pass" subscription cards

### 4.3 `/video` — Video Studio (New)
Build from scratch:
- **Editor** — browser-based trim/cut/merge UI (iframe or container)
- **Templates** — pre-built intro/outro/animation templates grid
- **Exports** — export queue with format/quality selector
- **Storage** — project library with folder tree

Each tool gets a card in the store catalog with `"VIDEO"` category.

### 4.4 `/knowledge` — Docs & Tutorials
- Searchable knowledge base
- Tutorial videos with progress tracking
- Changelog / release notes in terminal style (GSAP typewriter effect)

---

## Phase 5: GSAP Animations — Futuristic Vibe (Day 10–12)

### 5.1 Page-Level Effects
| Effect | Where | GSAP Feature |
|---|---|---|
| Scan-line slide-in | Page mount, panels | `gsap.from()` with clip-path |
| Data stream ticker | Header / footer background | `gsap.to()` x-repeat |
| Glitch on hover | Hero title, CTA buttons | `gsap.timeline()` with skew/translate |
| Scroll-driven reveal | Section titles, card grids | `ScrollTrigger` |
| Parallax depth | Background grid, fog layers | `ScrollTrigger` with `scrub` |
| Pulse grid | Background decorative | `gsap.to()` stagger on grid dots |

### 5.2 Component Animations
| Component | GSAP Effect |
|---|---|
| `StoreCard` | Mount: stagger-fade + scale. Hover: glow + translateY -2px |
| `CurrencyBadge` | Count-up animation on change |
| `StatusDot` | Continuous pulse (GSAP repeat:-1) |
| `DataStream` | Horizontal infinite scroll (fake metrics) |
| `ScanDivider` | Scan-line sweep left-to-right every 3s |
| `TabBelt` | Active tab indicator: smooth follow (keep Framer `layoutId`) |

### 5.3 GSAP + Framer Motion split
```
Framer Motion:  page transitions, layout animations, exit animations
GSAP:          scroll effects, continuous animations, timeline sequences,
               glitch/text effects, parallax, data streams
```

---

## Phase 6: Data Enrichment & New Features (Day 12–14)

### 6.1 Tool Catalog Expansion
Add new tool categories to `lib/tools.ts`:

**Marketing tools:**
| id | name | description |
|---|---|---|
| `social-scheduler` | Social Scheduler | Auto-post across platforms with AI captions |
| `email-builder` | Email Campaign Builder | Drag-drop email editor with templates |
| `analytics-dashboard` | Analytics Dashboard | Traffic, conversions, ROI in one view |
| `seo-audit-reporter` | SEO Audit Reporter | Generate PDF audit reports |
| `keyword-tracker` | Keyword Rank Tracker | Daily SERP position monitoring |

**Video tools:**
| id | name | description |
|---|---|---|
| `video-editor` | Video Editor | Browser-based trim, cut, merge |
| `template-studio` | Template Studio | Pre-built animation templates |
| `export-manager` | Export Manager | Queue exports in any format/quality |
| `project-library` | Project Library | Browse, search, organize projects |
| `screen-recorder` | Screen Recorder | Capture browser tab or full screen |

### 6.2 Currency & Purchase System
- Expand `iron-session` to store credit balances
- Add `/api/store/purchase` endpoint
- Add `/api/store/balance` endpoint
- Store front: "Unlock with CR" / "Buy with GP" flow

### 6.3 SEO Metadata Overhaul
Update every page with:
- Proper `title` templates
- `description` per page
- `og:image` generation
- `twitter:card`
- `structuredData` (JSON-LD) for SoftwareApplication type
- `sitemap.ts` — comprehensive sitemap
- `robots.ts` — allow indexing

---

## Phase 7: Polish & Testing (Day 14–15)

### 7.1 Responsive Audit
- Mobile: Endfield's mobile-first layout adapts well — stack grids, condense tabs
- Tablet: 2-column grids, collapsible sidebar
- Desktop: Full 4-column grid, sidebar persistent

### 7.2 Performance
- GSAP tree-shaking — only import what's used
- Lazy-load heavy tool cards
- Dynamic import for video editor iframe

### 7.3 Accessibility
- Focus indicators (yellow outline — already done)
- Keyboard nav for tool grids
- ARIA labels on all interactive cards

### 7.4 Lint & Build
```bash
npm run lint       # fix any issues
npm run build      # verify production build
```

---

## File-by-File Change Log

| File | Action |
|---|---|
| `package.json` | Add `gsap`, `@gsap/react` |
| `app/globals.css` | Add scanlines, glitch, terminal utilities |
| `tailwind.config.ts` | Add `endfield` token group + new keyframes |
| `lib/tabs.ts` | Rewrite tabs: Store, SEO, Marketing, Video, Knowledge |
| `lib/tools.ts` | Add marketing + video tool categories |
| `lib/gsap-register.ts` | **NEW** — register GSAP plugins |
| `hooks/useGsapAnimation.ts` | **NEW** — reusable GSAP hooks |
| `components/ui/HudPanel.tsx` | **NEW** — Endfield HUD panel |
| `components/ui/StoreCard.tsx` | **NEW** — store product card |
| `components/ui/CurrencyBadge.tsx` | **NEW** — currency chip |
| `components/ui/StatusDot.tsx` | **NEW** — status indicator |
| `components/ui/ScanDivider.tsx` | **NEW** — scan-line divider |
| `components/ui/DataStream.tsx` | **NEW** — scrolling data feed |
| `components/shell/Header.tsx` | Rewrite currency section |
| `components/shell/TabBelt.tsx` | Update tabs, add GSAP hover effects |
| `components/home/HeroBanner.tsx` | Rewrite to store banner |
| `components/home/DiverseCatalog.tsx` | Move to SEO tools page |
| `components/home/ServicePreview.tsx` | Repurpose as bundle card |
| `app/page.tsx` | Rewrite as main storefront |
| `app/seo-tools/page.tsx` | **NEW** — SEO tools catalog |
| `app/marketing/page.tsx` | Rewrite as marketing suite |
| `app/video/page.tsx` | **NEW** — video studio landing |
| `app/knowledge/page.tsx` | **NEW** — docs & tutorials |
| `app/layout.tsx` | Update metadata, add GSAP provider |
| `app/robots.ts` | Allow indexing |
| `app/sitemap.ts` | Update with all new routes |
| Delete | `app/lab-1/`, `app/lab-2/`, `app/lab-3/` |

---

## Copyright Safety Checklist

- [ ] No Arknights / Endfield character names, faction names, or NPC names
- [ ] No Hypergryph / Gryphline branding
- [ ] No direct asset copies (sprites, icons, fonts from the game)
- [ ] Custom SVG illustrations only (no game rips)
- [ ] Fonts: Inter + JetBrains Mono + Archivo Black (all open-source)
- [ ] "Inspired by" in README, not "based on"
- [ ] Color palette is derived (yellow/cyan/dark), not exact hex-match of game
- [ ] UI patterns are generic sci-fi HUD tropes (corner brackets, scanlines, grids — these are unprotectable)

---

## Order of Execution (Recommended)

```
Day 1  →  Phase 1: Cleanup, install GSAP, delete dead pages
Day 2  →  Phase 2: Tailwind config, globals.css, new UI components
Day 3  →  Phase 3: Storefront main page (Hero + Bundles + Catalog)
Day 4  →  Phase 3: Currency system, header rewrite
Day 5  →  Phase 4: /seo-tools page
Day 6  →  Phase 4: /marketing page rewrite
Day 7  →  Phase 4: /video page (new)
Day 8  →  Phase 4: /knowledge page (new)
Day 9  →  Phase 5: GSAP animations — page-level
Day 10 →  Phase 5: GSAP animations — component-level
Day 11 →  Phase 6: Tool catalog expansion
Day 12 →  Phase 6: Purchase flow & currency
Day 13 →  Phase 6: SEO metadata & structured data
Day 14 →  Phase 7: Polish, responsive, accessibility, build
```

---

## Success Criteria

- [ ] Every page uses Endfield-style HUD panels (corner brackets, scanlines, dark surfaces)
- [ ] GSAP animations active on scroll, hover, and page mount
- [ ] 3 service suites represented (SEO, Marketing, Video) with visible tool cards
- [ ] Store currency system (CR/GP/KEYS) displayed in header
- [ ] No copyright-risk text or assets
- [ ] `npm run build` passes with zero errors
- [ ] All pages have proper SEO metadata
- [ ] 47+ tools catalogued across all categories
