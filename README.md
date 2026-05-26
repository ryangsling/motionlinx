# Motionlinx

A console-styled marketing site for a precision SEO consultancy. Six tabs, snappy in-place transitions, no full-page reloads, and a containerized toolkit launched from a modal.

```
┌──────────────────────────────────────────────────────────────┐
│ SCRVCE DEVICE / IPX3-22       // Motionlinx Console      ✕   │
├──────────────────────────────────────────────────────────────┤
│ 🔍  [Home] [Lab 1] [Lab 2] [Lab 3] [SEO-Toolkit] [Marketing] │
└──────────────────────────────────────────────────────────────┘
```

## Stack

- **Next.js 14** (App Router, TypeScript, standalone output)
- **Tailwind CSS** with a custom dark-industrial palette
- **Framer Motion** for every interaction
- **lucide-react** for generic glyphs; hand-built SVGs for the decorative motifs
- **Inter** + **JetBrains Mono** + **Archivo Black** via `next/font`

## What's here

| Tab           | Style                 | What it shows                                                                  |
| ------------- | --------------------- | ------------------------------------------------------------------------------ |
| Home          | Dark hero banner      | Cinematic hero, 4 service preview cards, field-report panel                    |
| Lab 1/2/3     | Locked panels (mixed) | Sealed-content placeholders, alternating dark/light backgrounds                |
| SEO-Toolkit   | Light tool grid       | Sidebar + grid of containerized tool cards → modal → login → iframe            |
| Marketing     | Light card grid       | Three service tiers, four case-study cards, recent journal entries             |

## Two containers, two ports

Motionlinx is **two separate containers** wired together by docker-compose:

- **`motionlinx`** — this Next.js site, served on **`http://localhost:6700`**.
- **`motionlinx-toolkit`** — the `seo-utils-docker` container, served on **`http://localhost:6702`** (internal port `6970`).

The site embeds the toolkit through an `<iframe>` inside a modal — the browser loads the iframe directly from `localhost:6702`, so that URL must be reachable from your machine (it is, with the default port mapping).

## Behavior rules baked in

- **No `target="_blank"` anywhere.** Middle-click and Ctrl/Cmd-click still open new tabs via the browser default; left-click stays in-app.
- **No full reloads.** Every tab is a client-side route swap with Framer Motion `popLayout`.
- **`Q` / `E`** cycle tabs left/right. **`Esc`** closes the toolkit modal.
- **Page background crossfades** between dark (Home, Lab 1, Lab 3) and light (Lab 2, SEO-Toolkit, Marketing) modes over 320ms.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:6700`. (Dev server is bound to port `6700` via `package.json` scripts.)

## Docker (recommended)

The Dockerfile is multi-stage and emits a Next.js `standalone` build. The compose file wires the main site to the `seo-utils-docker` toolkit container sitting next to this project at `../seo-utils-docker`.

```bash
docker compose up --build
```

- Main site: `http://localhost:6700`
- Toolkit (iframe target): `http://localhost:6702`

### Configuration

Copy `.env.example` to `.env.local` (dev) or set these in your deployment environment:

```
NEXT_PUBLIC_TOOLKIT_URL=http://localhost:6702   # browser-reachable URL for the toolkit
NEXT_PUBLIC_SITE_URL=http://localhost:6700      # canonical site URL (sitemap, OG)
```

`NEXT_PUBLIC_TOOLKIT_URL` is consumed in the browser by `components/toolkit/ToolkitModal.tsx`. It must be a URL the user's browser can reach — not the in-network Docker hostname.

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
├── layout.tsx            # Root layout: fonts, metadata, Shell
├── page.tsx              # Home
├── lab-1|2|3/page.tsx    # Locked-panel stubs
├── seo-toolkit/page.tsx  # Tool grid + modal launcher
├── marketing/page.tsx    # Programs, case studies, posts
├── sitemap.ts            # Auto sitemap
├── robots.ts             # Robots policy
├── not-found.tsx         # Themed 404
├── icon.svg              # Favicon
└── globals.css           # Tokens + atmospheric utilities

components/
├── shell/                # Header, TabBelt, PageBackground, KeyboardHints, Shell
├── motion/               # PageTransition, StaggerChildren
├── ui/                   # Decorative primitives — corner brackets, caution rules, etc.
├── home/                 # HeroBanner, ServicePreview
├── toolkit/              # ToolkitGrid, ToolCard, ToolkitModal, LoginForm
├── lab/                  # LockedPanel
└── marketing/            # MarketingGrid

lib/
├── animations.ts         # Shared Framer Motion variants
├── tabs.ts               # Tab registry + helpers
└── cn.ts                 # clsx + tailwind-merge
```

## Animation primitives

All motion variants live in [`lib/animations.ts`](lib/animations.ts). Keep durations short (150–350ms) and reach for the spring variants when something should feel physical:

- `pageTransition` — direction-aware slide/scale used by `PageTransition`
- `staggerContainer` / `staggerItem` — 40ms-delay cascade for cards and rows
- `modalOverlay` / `modalPanel` — toolkit window open/close
- `headerSlide` / `tabBeltSlide` — initial boot-up cascade

## Authentication & the toolkit modal

`components/toolkit/LoginForm.tsx` accepts any credentials and transitions to the iframe after a 480ms artificial delay — purely cosmetic. Replace `onAuthenticated` with a real auth flow once the toolkit container exposes one.

## SEO

- `metadata` is set on every route via the App Router metadata API.
- `app/sitemap.ts` enumerates all six routes.
- `app/robots.ts` allows everything except `/api/`.
- Open Graph and Twitter cards are configured in `app/layout.tsx`.

## What's out of scope

- The actual toolkit application (lives in `seo-utils-docker`).
- Real authentication (login form is cosmetic).
- Mobile responsiveness (desktop-first; layouts don't break but aren't tuned).
- A CMS or backend (everything is component-local data).
