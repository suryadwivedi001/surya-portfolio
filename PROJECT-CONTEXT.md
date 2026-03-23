# PROJECT-CONTEXT.md

## Project Overview

**Name:** Surya Portfolio
**Type:** Personal portfolio website with filesystem CMS
**Owner:** Surya Prakash Dhar Dwivedi — Technical PM, FuturePath.AI
**Status:** Active — deployed on Netlify
**Deployment Target:** Netlify (`@netlify/plugin-nextjs`)

A single-page portfolio with narrative case studies, a blog, and a protected admin CMS. All content lives in MDX files — no database. The site has a click-to-cycle color theme system, smooth scroll animations, and a full navigation system with active-section tracking.

---

## Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | Next.js (App Router) | 16.1.6 |
| Language | TypeScript (strict) | 5.x |
| UI | React | 19.2.3 |
| Styling | Tailwind CSS v4 + @tailwindcss/typography | 4.x |
| Auth | Auth.js (next-auth v5 beta) | 5.0.0-beta.30 |
| Content | MDX (next-mdx-remote, gray-matter, remark-gfm, rehype-slug) | — |
| Admin Editor | @uiw/react-md-editor | 4.0.11 |
| Icons | Lucide React | 0.576.0 |
| Fonts | Inter (sans), Playfair Display (serif) via next/font | — |
| Testing | Vitest (node environment) | 4.x |
| Deployment | Netlify (@netlify/plugin-nextjs) | Node 20 |

---

## Architecture

### Data Layer — Filesystem CMS

No database. All content lives in `/content/` as MDX and JSON files:

```
content/
├── blogs/           # *.mdx — Blog posts
├── case-studies/    # *.mdx — Case studies (6 published)
├── projects/        # *.mdx — Project showcases
├── experience.json  # Career timeline (structured data)
└── profile.json     # Hero, about, skills, marquee items
```

CRUD is handled by `src/lib/content.ts` via direct filesystem reads/writes. `safeSlug()` prevents path traversal attacks.

**Critical slug rule:** A project's `slug` field must exactly match its case study filename. The `ProjectsSection` receives `caseStudySlugs: string[]` (plain array, NOT `Set` — Set is not RSC-serializable) from `page.tsx` and conditionally shows "Read Case Study" only when a matching file exists.

### Homepage Sections (in render order)

| Section | ID | Component |
|---------|-----|-----------|
| Hero | `#hero` | `HeroSection` |
| Projects & Case Studies | `#projects` | `ProjectsSection` |
| About / Journey | `#about` | `AboutSection` |
| Now (active builds) | `#now` | `NowSection` |
| Contact | `#contact` | `ContactSection` |

> Note: `CaseStudiesSection` and `ExperienceSection` exist as components but are **not** rendered on the homepage. They are legacy components kept for potential future use.

### Routing

**Public:**
- `/` — Single-page portfolio
- `/blog` — Blog listing
- `/blog/[slug]` — Individual blog post (SSG)
- `/case-studies` — Redirects to `/#projects` (no standalone listing)
- `/case-studies/[slug]` — Individual case study (SSG)
- `/login` — Admin login

**Protected (middleware-gated):**
- `/admin` — Dashboard
- `/admin/blogs`, `/admin/case-studies`, `/admin/projects` — List / New / Edit

**API (`/api/content/`):**
- Full CRUD for blogs, case-studies, projects (auth-required)
- Auth handler at `/api/auth/[...nextauth]`

### Navigation Architecture

The navigation system has three moving parts that must work together:

1. **`BackButton`** (`src/components/ui/BackButton.tsx`) — Always uses `router.push(fallbackHref)`, never `router.back()`. Reason: `window.history.length` includes external pages, making `router.back()` unreliable for in-site navigation.

2. **`HashScroller`** (`src/components/layout/HashScroller.tsx`) — Client component in root layout. Fires on `pathname` change and scrolls to `window.location.hash` after 300ms delay (lets sections hydrate before scroll). Required because Next.js App Router does not auto-scroll to hash anchors after client-side `router.push`.

3. **`ScrollAnimator`** (`src/components/layout/ScrollAnimator.tsx`) — IntersectionObserver that adds `.visible` to `.fade-in` elements. Subscribes to `pathname` (not `[]`) because the Root Layout never unmounts — running the observer only once means it misses new DOM nodes after client-side navigation.

**Known architectural constraint:** All three of the above are in the Root Layout which persists across navigations. Any `useEffect(fn, [])` in layout components runs exactly once at startup — this was the root cause of the blank page bug on back-navigation.

### Component Architecture

```
src/components/
├── admin/           # AdminSidebar, ContentEditor, ContentList, MarkdownEditor
├── blog/            # BlogCard
├── layout/
│   ├── TopBanner.tsx       # Scrolling marquee bar pinned above navbar
│   ├── Navbar.tsx          # Floating pill navbar with active-section tracking + Resume download
│   ├── Footer.tsx          # Back-to-top button
│   ├── HashScroller.tsx    # Post-navigation hash scroll (see Navigation Architecture)
│   ├── ScrollAnimator.tsx  # IntersectionObserver for .fade-in elements
│   ├── ThemeSwitcher.tsx   # Click-anywhere theme cycling with ripple + name pill
│   └── Container.tsx       # Max-width wrapper utility
├── mdx/             # MDXComponents (custom styled MDX elements)
├── sections/        # Homepage sections (see Homepage Sections table above)
└── ui/
    ├── BackButton.tsx      # Deterministic back navigation (see Navigation Architecture)
    ├── Badge.tsx
    ├── Card.tsx
    ├── SectionHeading.tsx
    └── Toast.tsx
```

**Patterns:**
- Server Components by default; `"use client"` only for interactivity or browser APIs
- Reusable `ContentEditor` + `ContentList` shared across all admin content types
- Path alias: `@/*` → `./src/*`
- No barrel files — components imported directly by full path

### Theming System

Six accent color themes cycle on click anywhere (non-interactive area):
`ocean` (default) → `coral` → `emerald` → `violet` → `amber` → `rose`

- CSS custom properties on `:root` drive all accent colors (`--accent`, `--accent-hover`, `--accent-light`, `--accent-glow`)
- `ThemeSwitcher` sets `data-theme` attribute on `<html>`; removes it for default theme
- All accent-colored elements must use `text-accent`, `bg-accent`, or `var(--accent)` — never hardcoded hex values — so theme changes propagate everywhere
- Exception: semantic status colors (e.g., green for "SHIPPING", blue for "PILOTING") may use fixed colors when the color conveys specific meaning unrelated to theme
- Theme change announces to screen readers via `aria-live` region
- Floating theme name pill appears briefly on click (DOM-manipulated, no React state)
- `prefers-reduced-motion` disables all animations via CSS

### Styling Conventions

- `.fade-in` class: `opacity: 0; transform: translateY(30px)` → `.visible` adds opacity/transform
- `.hero-fade`: fired by `ScrollAnimator` on a 100ms staggered timeout for above-fold elements
- `ScrollAnimator` must re-run on pathname changes — see Navigation Architecture
- Spacing scale: Tailwind defaults (4px base). Section vertical padding: `py-16 md:py-[100px]`
- Max content width: `max-w-[1100px] mx-auto px-6`

### Public Assets

```
public/
├── images/profile/
│   ├── surya-profile.jpg   # Primary profile photo (About section)
│   └── surya-profile.png   # Legacy (kept as fallback)
└── resume/
    └── Surya_Dwivedi_PM_Resume.pdf   # Resume — linked from Navbar + downloadable
```

---

## Authentication

- **Auth.js v5** with Credentials Provider (single admin user)
- Two-layer config: `auth-config.ts` (edge-compatible for middleware) + `auth.ts` (full, server-only)
- Middleware at `src/middleware.ts` protects all `/admin/*` routes
- Env vars: `AUTH_SECRET`, `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH` (bcrypt)

---

## Environment Variables

| Variable | Required | Purpose |
|----------|----------|---------|
| `AUTH_SECRET` | Yes | Auth.js session encryption |
| `ADMIN_USERNAME` | Yes | Admin login username |
| `ADMIN_PASSWORD_HASH` | Yes | Bcrypt hash of admin password |
| `NEXT_PUBLIC_SITE_URL` | Yes | Public URL (sitemap, robots.txt) |

Dev defaults in `.env.local` (git-ignored).

---

## Testing

**87 tests across 6 test files** — run with `npm test`.

| File | What it tests |
|------|--------------|
| `src/lib/__tests__/content.test.ts` | `getAllCaseStudies`, `getCaseStudy`, `safeSlug`, frontmatter parsing |
| `src/lib/__tests__/utils.test.ts` | `formatDate`, `slugify`, `calculateReadingTime`, `cn` |
| `src/lib/__tests__/auth.test.ts` | Auth config, credential validation |
| `src/lib/__tests__/schemas.test.ts` | Zod schema validation for content types |
| `src/lib/content.test.ts` | Case study file existence, navigation contracts |
| `src/lib/navigation.test.ts` | BackButton uses `router.push` not `router.back`, RSC serialization (`string[]` not `Set`), slug linkage for 6 required case studies |

Test environment: `node` (no jsdom). Tests are file-based assertions — they read source files to verify structural contracts, ensuring regressions are caught before they reach production.

---

## Key Files

| File | Purpose |
|------|---------|
| `src/lib/content.ts` | Filesystem CRUD engine for all MDX content |
| `src/lib/auth.ts` | Auth.js full config (credentials provider) |
| `src/lib/auth-config.ts` | Edge-compatible auth config (middleware) |
| `src/lib/mdx.ts` | MDX compilation with remark/rehype plugins |
| `src/lib/types.ts` | All TypeScript interfaces |
| `src/lib/constants.ts` | SITE_CONFIG, NAV_LINKS, SOCIAL_LINKS (includes resume URL) |
| `src/middleware.ts` | Admin route protection |
| `src/app/globals.css` | Full design system (themes, animations, CSS variables) |

---

## Conventions

- **Content publishing:** `published: boolean` in frontmatter. Drafts visible only in admin.
- **Slugs:** Must match between `content/projects/*.mdx` and `content/case-studies/*.mdx` for "Read Case Study" button to appear. Auto-generated via `safeSlug()`.
- **Sorting:** Blogs by date (newest first). Case studies and projects by `order` field.
- **SEO:** Dynamic `sitemap.ts` and `robots.ts` (blocks `/admin`, `/api`).
- **Static generation:** Blog and case study pages use `generateStaticParams` for SSG.
- **RSC props:** Never pass `Set`, `Map`, `Date`, or class instances as props from Server → Client Components. Use plain arrays, objects, and primitives only.

---

## Current State

- 6 case studies published (techops-platform, cmdb-intelligence-engine, reality-correlation-engine, solutions-assist, ovis-crm, chessgambit-platform)
- 87 tests passing, navigation fully stable
- Admin CMS fully functional (blogs, case studies, projects CRUD)
- Resume download in navbar and public assets
- Active-section nav tracking, theme system with 6 themes
- Netlify deployment config ready
