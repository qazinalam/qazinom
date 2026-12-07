# Noman Portfolio — Qazi Noman Alam

Production engineering portfolio for **Qazi Noman Alam** (`Data Engineer | Data Platform Engineer | AI & Distributed Systems`), built with Next.js 16 App Router, TypeScript, Tailwind CSS v4, Framer Motion, Lucide React, and Mermaid.

---

## Project Overview

- **Phase 1 — Foundation & UI:** Dark engineering design system (`#080B12`, `#0D111B`, `#111827`, `#38BDF8`, `#8B5CF6`, `#22C55E`), sticky navigation (`NOMAN.`), Hero with data topology graphic, resume-backed Engineering Highlights, About section, Experience timeline (**Cogrion** & **Okoders**), categorized Technical Skills, Education, and Certifications.
- **Phase 2 — Project Case Studies & Technical Deep Dives:** Centralized 13-project catalog (`/projects` and `/projects/[slug]`) separating verified resume-backed projects from `Needs Verification` entries, searchable/filterable across 6 categories, with dark-themed Mermaid architecture diagrams.
- **Phase 3 — Integrations & Interactive Features:** Server-side GitHub REST API integration (`src/lib/github.ts`), downloadable/viewable resume at `public/resume/Qazi-Noman-Alam-Data-Engineer.pdf`, transactional Resend contact handler (`POST /api/contact`), and interactive pipeline stage visualizers.
- **Phase 4 — SEO, Performance, Accessibility & Security Hardening:** Canonical URLs, dynamic `sitemap.xml`, `robots.txt`, dynamic Open Graph image (`opengraph-image.tsx`), Schema.org JSON-LD (`Person`, `WebSite`, `ProfilePage`, `SoftwareSourceCode`/`CreativeWork`), dynamic `mermaid` code-splitting, CSS `content-visibility: auto`, CSP & HTTP security headers, request payload size limits, and route-level loading/error boundaries.

---

## SEO Configuration

- **Metadata:** Configured in [src/app/layout.tsx](src/app/layout.tsx) with page-specific overrides in [src/app/page.tsx](src/app/page.tsx), [src/app/projects/page.tsx](src/app/projects/page.tsx), and [src/app/projects/[slug]/page.tsx](src/app/projects/[slug]/page.tsx).
- **Technical SEO:**
  - `robots.txt`: [src/app/robots.ts](src/app/robots.ts) allows `/` and disallows `/api/`.
  - `sitemap.xml`: [src/app/sitemap.ts](src/app/sitemap.ts) dynamically includes `/`, `/projects`, and all 13 `/projects/[slug]` routes.
  - `noindex` enforced on `not-found.tsx` and `/api/*` (`X-Robots-Tag: noindex, nofollow`).
- **Structured Data (JSON-LD):** Generated via [src/lib/structuredData.ts](src/lib/structuredData.ts) and [src/components/seo/JsonLd.tsx](src/components/seo/JsonLd.tsx) using only verified resume and repository information.

---

## Environment Variable Requirements

Copy `.env.example` to `.env.local` (never commit `.env.local`):

```bash
cp .env.example .env.local
```

| Variable | Required | Scope | Description |
| :--- | :--- | :--- | :--- |
| `GITHUB_USERNAME` | Optional | Server | GitHub handle to query (defaults to `qazinalam`). |
| `GITHUB_TOKEN` | Optional | Server-only | GitHub PAT to increase REST API rate limits beyond 60 req/hr. |
| `RESEND_API_KEY` | For email | Server-only | Resend API key for contact form delivery. |
| `CONTACT_EMAIL` | For email | Server-only | Portfolio owner destination inbox for contact form submissions. |
| `CONTACT_FROM_EMAIL` | For email | Server-only | Verified sender address configured in Resend (e.g. `Portfolio <contact@yourdomain.com>`). |
| `NEXT_PUBLIC_SITE_URL` | Optional | Public | Canonical site URL (defaults to `https://noman-portfolio.vercel.app`). |

---

## Security Configuration

- **HTTP Headers ([next.config.ts](next.config.ts)):**
  - `Content-Security-Policy` (`default-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'none'`)
  - `Strict-Transport-Security: max-age=31536000; includeSubDomains`
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
  - `Cross-Origin-Opener-Policy: same-origin-allow-popups`
  - `Cross-Origin-Resource-Policy: same-origin`
- **API Hardening ([src/lib/contact.ts](src/lib/contact.ts)):** Server-side input & email validation, control-character/CRLF sanitization, honeypot spam field, per-IP in-memory rate limiting (`5` req / `10` min), `16 KB` payload size limit (`413`), and zero message-body or credential logging.

---

## Performance & Accessibility Practices

- **Performance:** Self-hosted `@fontsource` fonts (zero external font-network roundtrips), dynamic `import("mermaid")` code-splitting inside [ProjectArchitecture.tsx](src/components/projects/ProjectArchitecture.tsx), Server Components by default, `<Suspense>` streaming for GitHub telemetry, and `content-visibility: auto` on below-the-fold sections.
- **Accessibility:** Skip-to-content link, semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`, `<search>`), single `<h1>` per page, sequential heading hierarchy, high-contrast `:focus-visible` rings, `:user-invalid` + `aria-invalid` form validation synced after interaction, `aria-live` status updates, and `prefers-reduced-motion` support (`<MotionConfig reducedMotion="user">`).

---

## Resume Replacement Instructions

Replace the placeholder PDF at `public/resume/Qazi-Noman-Alam-Data-Engineer.pdf` with your actual exported PDF resume. No component edits are required.

---

## Build & Testing Commands

```bash
# Install dependencies
npm install

# Local development server
npm run dev

# TypeScript strict check
npx tsc --noEmit

# ESLint check
npm run lint

# Production build & start
npm run build
npm run start
```
