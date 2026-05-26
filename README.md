# Motionlinx

A tactical, industrial-sci-fi marketing platform — a full digital marketing arsenal with SEO tools, a marketing suite, and a video editing studio. Five tabs, snappy in-place transitions, no full-page reloads, real authentication, and a credit-based tool-unlock system.

```
┌──────────────────────────────────────────────────────────────────┐
│  MOTIONLINX · DIGITAL MARKETING ARSENAL          [◆ 30 CR]      │
├──────────────────────────────────────────────────────────────────┤
│  [Store] [SEO Tools ✦] [Marketing] [Video Studio ✦] [Knowledge] │
└──────────────────────────────────────────────────────────────────┘
```

## Stack

- **Next.js 14** (App Router, TypeScript, standalone output)
- **Tailwind CSS** with a custom dark-industrial / Endfield-inspired palette
- **Framer Motion** for page transitions and layout animations
- **GSAP** (ScrollTrigger + TextPlugin) for scroll-driven effects, timelines, and continuous animations
- **better-sqlite3** — embedded SQLite database (users, balances, tool purchases)
- **iron-session** — AES-encrypted, httpOnly session cookies (30-day expiry)
- **bcryptjs** — password hashing at 12 rounds
- **lucide-react** for icons; hand-built SVGs for decorative motifs
- **Inter** + **JetBrains Mono** + **Archivo Black** via `next/font`

## What's here

| Tab          | Route        | Mode  | What it shows                                                        |
| ------------ | ------------ | ----- | -------------------------------------------------------------------- |
| Store        | `/`          | Dark  | Arsenal banner, featured bundles, full tool catalog with unlock flow |
| SEO Tools    | `/seo-tools` | Dark  | 6-category tool catalog (30+ tools); auth-gated                      |
| Marketing    | `/marketing` | Light | Social scheduler, email campaigns, analytics, rank tracking          |
| Video Studio | `/video`     | Dark  | Browser editor, templates, export manager, screen recorder           |
| Knowledge    | `/knowledge` | Light | Searchable docs, tutorials, and terminal-style release notes         |

## Tool catalog

Tools span six categories in `lib/tools.ts`:

| Category       | Tools (examples)                                           | Cost range   |
| -------------- | ---------------------------------------------------------- | ------------ |
| Local Business | Keyword Research, GBP Audit, Heatmap, Citations            | 2–12 CR      |
| Web Search     | Schema Generator, Technical Audit, Site Tree, Bulk Index  | FREE–10 CR   |
| AI SEO         | AI Keyword Data, LLMS Validator, Crawler Access Checker   | FREE–6 CR    |
| Content        | Blog Post, Press Release, Generate Beyond Intent           | 4–6 CR       |
| Marketing      | Email Builder, Social Scheduler, Rank Tracker             | 3–6 CR       |
| Video Studio   | Video Editor, Template Studio, Screen Recorder            | FREE–8 CR    |

## Credit system

Every new account starts with **30 CR** (credits). Tools are unlocked by spending credits; the balance and purchases persist in SQLite and are available immediately after login.

| Currency     | Symbol | Earned by               |
| ------------ | ------ | ----------------------- |
| Credits      | CR     | Sign-up bonus, top-ups  |
| Gold Premium | GP     | Future purchase flow    |
| Unlock Keys  | KEYS   | Milestones (future)     |

API routes that back the store:

| Method | Route                    | What it does                          |
| ------ | ------------------------ | ------------------------------------- |
| GET    | `/api/store/balance`     | Returns current CR/GP/KEYS balances   |
| GET    | `/api/store/purchases`   | Lists all tool IDs the user owns      |
| POST   | `/api/store/purchase`    | Deducts credits and records a purchase|
| POST   | `/api/store/add-credits` | Dev/admin endpoint to top up credits  |

## Authentication

Authentication is **real** — not cosmetic. Sessions are AES-encrypted with `iron-session` and passwords are bcrypt-hashed before storage.

- **Sign up** — `app/actions/auth.ts → signupAction`: validates email/name/password, hashes with bcrypt, inserts into the `users` table, starts a session.
- **Sign in** — `loginAction`: constant-time comparison to prevent timing-based email enumeration.
- **Sign out** — `logoutAction`: destroys the session cookie.
- Unauthenticated visitors who land on `/seo-tools` see a `LockedPreview` overlay with blurred content and prompted to sign in or create an account.
- The `AuthModal` (login + signup tabs) is wired via `AuthProvider` context throughout the shell.

## Behavior rules baked in

- **No `target="_blank"` anywhere.** Middle-click / Ctrl+click still open new tabs via browser default; left-click stays in-app.
- **No full reloads.** Every tab is a client-side route swap with Framer Motion `popLayout`.
- **`Q` / `E`** cycle tabs left/right. **`Esc`** closes any open modal.
- **Page background crossfades** between dark (Store, SEO Tools, Video Studio) and light (Marketing, Knowledge) modes over 320 ms.

## Two containers, two ports

Motionlinx is **two separate containers** wired together by docker-compose:

- **`motionlinx`** — this Next.js site, served on **`http://localhost:6700`**.
- **`motionlinx-toolkit`** — the `seo-utils-docker` container, served on **`http://localhost:6702`** (internal port `6970`).

The site can embed the toolkit through an `<iframe>` inside a modal. The iframe loads directly in the user's browser, so `NEXT_PUBLIC_TOOLKIT_URL` must be a URL the browser can reach, not a Docker-internal hostname.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:6700`. The dev server is bound to port `6700` in `package.json`.

> **SESSION_SECRET is required.** Set it in `.env.local` before running; it must be at least 32 characters. The app throws at startup if the secret is missing or too short.

```bash
# .env.local
SESSION_SECRET=your-random-32-plus-character-secret-here
NEXT_PUBLIC_SITE_URL=http://localhost:6700
NEXT_PUBLIC_TOOLKIT_URL=http://localhost:6702
```

## Docker (recommended)

The Dockerfile is multi-stage and emits a Next.js `standalone` build. The compose file wires the main site to the `seo-utils-docker` toolkit container sitting next to this project at `../seo-utils-docker`.

```bash
docker compose up --build
```

- Main site: `http://localhost:6700`
- Toolkit (iframe target): `http://localhost:6702`

The SQLite database is persisted to a named Docker volume (`motionlinx-data`) mounted at `/data` inside the container, so it survives rebuilds.

### Configuration

| Variable                  | Default                         | Required | Description                                      |
| ------------------------- | ------------------------------- | -------- | ------------------------------------------------ |
| `SESSION_SECRET`          | *(dev placeholder in compose)*  | **Yes**  | Cookie encryption key — must be 32+ characters   |
| `NEXT_PUBLIC_SITE_URL`    | `http://localhost:6700`         | No       | Canonical URL used in sitemap and OG tags         |
| `NEXT_PUBLIC_TOOLKIT_URL` | `http://localhost:6702`         | No       | Browser-reachable URL for the toolkit iframe      |
| `DATA_DIR`                | `./data` (dev) / `/data` (prod) | No       | Directory where `motionlinx.db` is stored         |

> Override `SESSION_SECRET` in production with a securely generated random string. The default in `docker-compose.yml` is intentionally weak and committed to the repo for dev convenience only.

### Swapping the toolkit

`docker-compose.yml` builds the toolkit from `../seo-utils-docker`. To pin a published image instead:

```yaml
toolkit:
  image: ghcr.io/your-org/seo-utils:latest
  ports:
    - "6702:6970"
```

If your toolkit exposes a different internal port, adjust the right side of the `ports:` mapping.

## File layout

```
app/
├── layout.tsx              # Root layout: fonts, metadata, Shell, StoreProvider
├── page.tsx                # Store (arsenal banner, bundles, catalog)
├── seo-tools/page.tsx      # SEO tool catalog (auth-gated)
├── marketing/page.tsx      # Marketing suite
├── video/page.tsx          # Video studio
├── knowledge/page.tsx      # Docs & tutorials
├── actions/
│   └── auth.ts             # Server Actions: loginAction, signupAction, logoutAction
├── api/store/
│   ├── balance/route.ts    # GET  current credit balances
│   ├── purchases/route.ts  # GET  purchased tool IDs
│   ├── purchase/route.ts   # POST unlock a tool (deducts credits)
│   └── add-credits/route.ts# POST top up credits (dev/admin)
├── sitemap.ts              # Auto sitemap (5 routes)
├── robots.ts               # Robots policy
├── not-found.tsx           # Themed 404
├── icon.svg                # Favicon
└── globals.css             # Design tokens + atmospheric utilities

components/
├── shell/                  # Header, TabBelt, PageBackground, KeyboardHints, Shell
├── motion/                 # PageTransition, StaggerChildren
├── auth/                   # AuthModal, AuthProvider, Avatar, HeaderUserMenu, LockedPreview
├── store/                  # StoreProvider, PurchaseDialog, PurchaseCreditsDialog
├── home/                   # StoreBanner, FeaturedBundles, StoreCatalog, DiverseCatalog
├── seo-tools/              # SeoToolkitPage
├── toolkit/                # ToolkitGrid, ToolCard, ToolkitModal, LoginForm
├── marketing/              # MarketingSuite, MarketingGrid
├── video/                  # VideoStudio
├── knowledge/              # KnowledgeBase
└── ui/                     # CornerBrackets, CautionRule, TechLabel, HudPanel,
                            #   StoreCard, CurrencyBadge, StatusDot, ScanDivider,
                            #   DataStream, PressableButton, ToolIcon, TabIcon, ...

lib/
├── animations.ts           # Shared Framer Motion variants
├── auth.ts                 # iron-session helpers (server-only)
├── db.ts                   # better-sqlite3 singleton + schema migrations
├── store.ts                # Balance + purchase queries (server-only)
├── store-utils.ts          # parseCost() helper
├── tabs.ts                 # Tab registry + helpers
├── tools.ts                # Tool catalog + category definitions
├── users.ts                # createUser, verifyLogin, getUserById (server-only)
├── gsap-register.ts        # Register ScrollTrigger + TextPlugin
└── cn.ts                   # clsx + tailwind-merge

hooks/
└── useGsapAnimation.ts     # Reusable GSAP animation hook

data/
└── motionlinx.db           # SQLite database (gitignored in production)
```

## Database schema

Three tables are created on first boot via `lib/db.ts`:

```sql
users            -- id, uid (6-digit numeric), email, name, password_hash, timestamps
store_balances   -- user_id (FK), credits, gold_premium, unlock_keys
tool_purchases   -- id, user_id (FK), tool_id, purchased_at; UNIQUE(user_id, tool_id)
```

A new user row in `store_balances` is created lazily (on first balance read) with **30 starter credits**.

## Animation primitives

**Framer Motion** handles layout transitions; **GSAP** handles scroll-driven, continuous, and timeline-heavy effects.

Framer variants live in `lib/animations.ts`:

- `pageTransition` — direction-aware slide/scale used by `PageTransition`
- `staggerContainer` / `staggerItem` — 40 ms-delay cascade for card grids
- `modalOverlay` / `modalPanel` — modal open/close
- `headerSlide` / `tabBeltSlide` — boot-up cascade

GSAP plugins are registered client-side via `lib/gsap-register.ts` (ScrollTrigger, TextPlugin) and consumed through `hooks/useGsapAnimation.ts`.

## SEO

- `metadata` is set on every route via the App Router metadata API.
- `app/sitemap.ts` enumerates all five routes.
- `app/robots.ts` allows all crawlers except `/api/`.
- Open Graph, Twitter cards, and a `SoftwareApplication` JSON-LD block are configured in `app/layout.tsx`.

## What's out of scope

- The actual toolkit application (lives in `seo-utils-docker`).
- Mobile responsiveness (desktop-first; layouts don't break but aren't tuned for small screens).
- A CMS or backend for the Knowledge and Marketing content (data is component-local for now).
- Real payment processing (the credit top-up endpoint is a dev stub).
