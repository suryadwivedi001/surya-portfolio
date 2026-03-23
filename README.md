# Surya Prakash — Portfolio

Personal portfolio for **Surya Prakash Dhar Dwivedi** — Technical PM at FuturePath.AI, owning 9 AI products on a single orchestration platform.

Built with Next.js App Router, MDX filesystem content, and a click-to-cycle color theme system. No database — all content lives in files.

---

## What's Inside

- **Single-page portfolio** — Hero, Projects & Case Studies, About/Journey, Now, Contact
- **6 narrative case studies** — Full product stories for each major platform
- **Blog** — MDX-powered with tag filtering and reading time
- **Protected admin CMS** — Create, edit, and delete all content via a web UI
- **Resume download** — Direct PDF download from the navbar
- **6 color themes** — Click anywhere (non-interactive) to cycle themes
- **87 tests** — Navigation contracts, content existence, utility functions

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 (strict) |
| Styling | Tailwind CSS v4 |
| Fonts | Inter + Playfair Display via `next/font` |
| Auth | Auth.js v5 (Credentials provider) |
| Content | MDX on filesystem via `next-mdx-remote` + `gray-matter` |
| Testing | Vitest (node environment) |
| Deployment | Netlify |

---

## Local Setup

### Prerequisites

- Node.js 20+
- npm

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create `.env.local` in the project root:

```env
# Generate with: openssl rand -base64 32
AUTH_SECRET=your-secret-here

# Admin credentials
ADMIN_USERNAME=your-username

# Generate bcrypt hash: node -e "require('bcryptjs').hash('yourpassword',12).then(h=>console.log(h))"
# Escape $ signs with \$ in .env files
ADMIN_PASSWORD_HASH=\$2b\$12\$your-hash-here

# Your local or production URL
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

> **Note on bcrypt hashes:** The `$` signs must be escaped as `\$` because Next.js uses `dotenv-expand`, which interprets bare `$` as variable references.

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Run tests

```bash
npm test
```

### 5. Access the admin panel

Go to `/login` and sign in with the credentials from your `.env.local`. The admin panel at `/admin` lets you create, edit, and delete blog posts, case studies, and projects. Content is saved as MDX files in the `content/` directory.

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with Turbopack |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm test` | Run all 87 tests |

---

## Project Structure

```
surya-portfolio/
├── content/                    # All content — no database
│   ├── blogs/                  # Blog posts (.mdx)
│   ├── case-studies/           # Case studies (.mdx) — slug must match projects/
│   ├── projects/               # Projects (.mdx)
│   ├── experience.json         # Career timeline
│   └── profile.json            # Hero, about, skills, marquee items
├── public/
│   ├── images/profile/         # Profile photo
│   └── resume/                 # Downloadable resume PDF
├── src/
│   ├── app/
│   │   ├── admin/              # Protected admin CMS pages
│   │   ├── api/                # CRUD + auth API routes
│   │   ├── blog/               # Blog listing + [slug] pages
│   │   ├── case-studies/       # [slug] case study pages (index redirects to /#projects)
│   │   ├── login/              # Admin login
│   │   ├── globals.css         # Design system, themes, animations
│   │   ├── layout.tsx          # Root layout (TopBanner, Navbar, Footer, ScrollAnimator)
│   │   └── page.tsx            # Homepage (all sections)
│   ├── components/
│   │   ├── admin/              # AdminSidebar, ContentEditor, ContentList, MarkdownEditor
│   │   ├── blog/               # BlogCard
│   │   ├── layout/             # TopBanner, Navbar, Footer, HashScroller, ScrollAnimator, ThemeSwitcher
│   │   ├── mdx/                # MDXComponents (custom MDX element styling)
│   │   ├── sections/           # HeroSection, AboutSection, ProjectsSection, NowSection, ContactSection
│   │   └── ui/                 # BackButton, Badge, Card, SectionHeading, Toast
│   └── lib/
│       ├── constants.ts        # SITE_CONFIG, NAV_LINKS, SOCIAL_LINKS
│       ├── content.ts          # Filesystem CRUD engine
│       ├── types.ts            # TypeScript interfaces
│       ├── auth.ts / auth-config.ts  # Auth.js config (server + edge)
│       └── *.test.ts           # Test files
└── middleware.ts               # Protects /admin/* routes
```

---

## How Content Works

Content is stored as MDX files — edit them directly or use the admin panel at `/admin`.

### Content types

| Type | Location | Key frontmatter fields |
|------|----------|----------------------|
| Blog post | `content/blogs/<slug>.mdx` | `title`, `date`, `tags`, `published` |
| Case study | `content/case-studies/<slug>.mdx` | `title`, `role`, `duration`, `impact`, `order`, `published` |
| Project | `content/projects/<slug>.mdx` | `title`, `description`, `tags`, `liveUrl`, `githubUrl`, `order` |

### Slug matching (important)

A project's `slug` field must exactly match its case study filename for the "Read Case Study" button to appear on the homepage. For example:

- `content/projects/techops-platform.mdx` (slug: `techops-platform`)
- `content/case-studies/techops-platform.mdx` ← must match

### Profile and experience

- `content/profile.json` — Controls hero headline, about text, skills, marquee items
- `content/experience.json` — Career timeline (not currently rendered on homepage)

---

## Navigation Architecture

Three components work together for reliable client-side navigation:

**BackButton** — Always uses `router.push(fallbackHref)`, never `router.back()`. Reason: `window.history.length` includes external pages, so `router.back()` can navigate the user out of the site entirely.

**HashScroller** — Fires on every pathname change and scrolls to the URL hash after a 300ms delay. Required because Next.js App Router doesn't auto-scroll to hash anchors after `router.push`.

**ScrollAnimator** — Re-runs its IntersectionObserver on every pathname change. The Root Layout never unmounts in Next.js App Router, so `useEffect(fn, [])` runs only once at startup — which means `.fade-in` elements on revisited pages would stay invisible forever without this fix.

---

## Theming

Six accent color themes: **Ocean** (default), **Coral**, **Emerald**, **Violet**, **Amber**, **Rose**.

Click anywhere on a non-interactive area to cycle to the next theme. A floating pill shows the theme name briefly. A ripple animates from the click point.

Implementation: `ThemeSwitcher` sets `data-theme` on `<html>`. CSS custom properties (`--accent`, `--accent-hover`, etc.) cascade from the `:root` and `[data-theme="X"]` selectors in `globals.css`. All colored elements use `bg-accent`, `text-accent`, or `var(--accent)` — never hardcoded hex values.

---

## Deployment

Configured for Netlify with `@netlify/plugin-nextjs`.

```bash
npm run build   # Verify build passes locally before deploying
```

Set these environment variables in your Netlify dashboard:

| Variable | Value |
|----------|-------|
| `AUTH_SECRET` | A strong random string (`openssl rand -base64 32`) |
| `ADMIN_USERNAME` | Your admin username |
| `ADMIN_PASSWORD_HASH` | bcrypt hash with `\$` escaping |
| `NEXT_PUBLIC_SITE_URL` | Your production URL |

> **Admin panel on Netlify:** The admin panel works locally but content writes will fail on Netlify's read-only filesystem. Manage content locally and deploy via git, or migrate to a writable storage backend.

---

## Security

- Admin routes protected by Auth.js middleware + per-route session verification
- Slug inputs sanitized with `path.basename()` + regex (prevents path traversal)
- `/admin/` and `/api/` blocked in `robots.txt`
- Passwords hashed with bcrypt (cost factor 12)
- No credentials or secrets in source code
