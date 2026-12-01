# FARREL.DEV: Architecture

## 1. Overview

A statically generated Next.js 16 App Router application with one dynamic server endpoint. Content lives in typed TypeScript files. No database, no separate backend.

```mermaid
flowchart LR
  V["Visitor browser"] -->|"GET /"| P["proxy.ts (locale detection)"]
  P -->|"307 to /en or /id"| R["app/[lang] routes (static HTML, SSG)"]
  R --> D["data/*.ts (typed localized content)"]
  R --> I["i18n/dictionaries (typed UI strings)"]
  V -->|"POST /api/contact"| A["Route Handler (Node runtime)"]
  A --> Z["Zod schema (shared with client)"]
  A --> L["Rate limiter + honeypot + timing check"]
  A --> S["Resend API"]
  S --> O["Owner inbox"]
```

## 2. Key decisions

| ID | Decision | Rationale | Alternatives rejected |
| --- | --- | --- | --- |
| AD-1 | Locale as the first URL segment: app/[lang]/... with proxy.ts redirecting / to the preferred locale | Official Next.js 16 i18n pattern. Each language gets its own indexable URL, hreflang works, pages stay statically generated, switching keeps the path | Cookie-only locale (forces dynamic rendering, one URL per two languages, weak SEO); next-intl (extra dependency not needed for two locales) |
| AD-2 | Typed dictionaries: en.ts defines the shape, id.ts must satisfy the Dictionary type | TypeScript fails the build when a key is missing in Indonesian | JSON dictionaries (no compile-time parity) |
| AD-3 | Localized content fields in data files via Localized<T> = Record<Locale, T> | Projects and profile copy stay next to their structured data; one source of truth | Separate content files per locale (drift risk) |
| AD-4 | Server Components by default; client islands for theme toggle, language switcher, mobile nav, motion wrappers, smooth scroll, contact form | Minimal client JS, better LCP and INP | Client-rendered page sections |
| AD-5 | Fonts through next/font/google (Geist, Geist_Mono) | Self-hosted at build, zero layout shift, no extra package | geist npm package (redundant) |
| AD-6 | Contact endpoint as Route Handler app/api/contact/route.ts outside [lang] | Single API surface; locale passed in the body for localized error messages | Server Actions (harder to rate limit and test as an HTTP contract) |
| AD-7 | Shared Zod schema in lib/validation/contact.ts used by client and server | One validation definition, identical rules | Duplicate validation logic |
| AD-8 | Rate limiter behind a small interface with an in-memory sliding window for v1 | No new infrastructure. Upgrade path to a distributed store without touching the handler | Upstash Redis now (extra service and secrets for a low-traffic site) |
| AD-9 | Lenis initialized once in a client provider, disabled under reduced motion; anchor links go through lenis.scrollTo | Consistent smooth scrolling and accessible fallback | CSS scroll-behavior only (no easing control) |
| AD-10 | Motion for React via the motion/react entry and LazyMotion with domAnimation features | Smaller bundle for simple reveal and hover animations | Full motion bundle everywhere |
| AD-11 | npm as package manager | pnpm not installed; npm 11 available | |

## 3. Routing

| Route | Type | Purpose |
| --- | --- | --- |
| / | Proxy redirect | Redirect to /en or /id from cookie NEXT_LOCALE, else Accept-Language, else en |
| /[lang] | SSG | Homepage with all sections |
| /[lang]/projects/[slug] | SSG via generateStaticParams, dynamicParams = false | Case study pages; unknown slug returns HTTP 404 directly (cacheComponents/partialPrefetching disabled so unknown dynamic segments return true HTTP 404 instead of a 200 streaming shell) |
| /[lang]/[...rest] | Catch-all calling notFound() | Localized 404 for unknown paths under a locale |
| /api/contact | Route Handler, POST only | Contact form submission |
| /sitemap.xml | app/sitemap.ts | Both locales with alternates |
| /robots.txt | app/robots.ts | Crawl rules and sitemap location |
| /opengraph-image | app/[lang]/opengraph-image.tsx (Could) | Generated social preview |

Proxy matcher excludes _next, api, static files with an extension, sitemap.xml, and robots.txt.

Not-found strategy: app/[lang]/not-found.tsx renders inside the localized root layout. Exact behavior for paths outside any locale is verified in Phase 5 (the proxy prefixes them with a locale first, so they reach the catch-all).

## 4. Folder structure

```text
.
├─ docs/                         Product and engineering documentation
├─ public/
│  ├─ images/projects/<slug>/    Project screenshots (cover, gallery)
│  ├─ icons/                     Favicon variants
│  └─ resume.pdf                 Optional, link shown only when present
├─ src/
│  ├─ app/
│  │  ├─ [lang]/
│  │  │  ├─ layout.tsx           Root layout: html lang, fonts, providers, header, footer
│  │  │  ├─ page.tsx             Homepage composition
│  │  │  ├─ not-found.tsx        Localized 404
│  │  │  ├─ [...rest]/page.tsx   Catch-all to notFound()
│  │  │  └─ projects/[slug]/page.tsx
│  │  ├─ api/contact/route.ts
│  │  ├─ globals.css             Tailwind v4, tokens, base styles
│  │  ├─ sitemap.ts
│  │  ├─ robots.ts
│  │  └─ icon.svg
│  ├─ proxy.ts                   Locale redirect (Next.js 16 proxy convention)
│  ├─ components/
│  │  ├─ animations/             Reveal, StaggerText, SmoothScroll
│  │  ├─ layout/                 SiteHeader, MobileNav, SiteFooter, ThemeToggle, LanguageSwitcher
│  │  ├─ projects/               ProjectCard, ProjectNav, ArchitectureDiagram, ScreenshotGallery
│  │  ├─ providers/              ThemeProvider
│  │  ├─ sections/               Hero, About, SelectedWorks, Skills, Journey, Contact
│  │  └─ ui/                     shadcn primitives and layout primitives
│  ├─ data/
│  │  ├─ profile.ts
│  │  ├─ projects.ts
│  │  ├─ skills.ts
│  │  └─ experience.ts
│  ├─ i18n/
│  │  ├─ config.ts               locales, defaultLocale, isLocale, localizePath
│  │  ├─ get-dictionary.ts       server-only loader
│  │  └─ dictionaries/
│  │     ├─ en.ts
│  │     └─ id.ts
│  ├─ hooks/                     use-active-section, use-reduced-motion wrappers
│  ├─ lib/
│  │  ├─ utils.ts                cn()
│  │  ├─ site.ts                 site URL, metadata helpers
│  │  ├─ validation/contact.ts   shared Zod schema
│  │  ├─ rate-limit.ts           limiter interface and memory implementation
│  │  └─ email/                  Resend client and email template (server only)
│  └─ types/                     content.ts (Project, Profile, Skill, Localized)
├─ tests/
│  ├─ unit/                      Vitest unit and component tests
│  └─ e2e/                       Playwright specs
└─ config files                  next.config.ts, tsconfig.json, eslint.config.mjs, vitest.config.ts, playwright.config.ts, components.json
```

## 5. Data model

```ts
type Locale = 'en' | 'id'
type Localized<T> = Record<Locale, T>

interface Profile {
  name: string                 // placeholder until provided
  brand: 'FARREL.DEV'
  role: Localized<string>
  headline: 'SOFTWARE DEVELOPER' | 'FULL-STACK DEVELOPER'
  intro: Localized<string>
  location: Localized<string> | null
  availability: { status: 'available' | 'limited' | 'unavailable'; label: Localized<string> }
  links: { email?: string; github?: string; linkedin?: string; resume?: string }
}

interface Project {
  slug: string
  name: string
  year: string | null
  role: Localized<string> | null
  featured: boolean
  summary: Localized<string>
  overview: Localized<string>
  objectives: Localized<string[]>
  problem: Localized<string>
  solution: Localized<string>
  features: Localized<{ title: string; description: string }[]>
  stack: string[]              // keys into skills data
  architecture: { summary: Localized<string>; nodes?: DiagramNode[]; edges?: DiagramEdge[] } | null
  process: Localized<{ title: string; description: string }[]>
  challenges: Localized<{ challenge: string; solution: string }[]>
  lessons: Localized<string[]>
  cover: ImageAsset | null
  screenshots: ImageAsset[]
  links: { github?: string; demo?: string }
  placeholder: boolean         // true while content awaits owner input
}

interface ImageAsset { src: string; alt: Localized<string>; width: number; height: number }

interface SkillCategory { id: string; label: Localized<string>; items: { id: string; name: string }[] }

interface JourneyEntry {
  kind: 'education' | 'experience' | 'certification' | 'achievement' | 'milestone'
  title: Localized<string>
  organization: string | null
  period: string | null
  description: Localized<string>
  url?: string
}
```

Placeholder convention: missing text uses a visible marker rendered by a Placeholder component (dashed hairline and mono label "Content pending"), so placeholders are never mistaken for real claims.

## 6. Internationalization flow

1. proxy.ts reads the NEXT_LOCALE cookie, then Accept-Language, then falls back to en, and redirects.
2. app/[lang]/layout.tsx validates params.lang with isLocale; invalid values call notFound().
3. Server components call getDictionary(lang) and pass only the strings a client island needs as props.
4. LanguageSwitcher (client) builds the target URL by swapping the first path segment and appending window.location.hash, then sets the NEXT_LOCALE cookie.
5. generateMetadata emits alternates.languages for en, id, and x-default.

## 7. Theming

- next-themes ThemeProvider with attribute="class", defaultTheme="system", enableSystem, disableTransitionOnChange off only when the cross-fade is implemented.
- html has suppressHydrationWarning as required by next-themes.
- Tailwind v4 dark variant: @custom-variant dark (&:where(.dark, .dark *)).

## 8. Contact pipeline

1. Client: React Hook Form with zodResolver(contactSchema). Hidden honeypot field "website". Form render timestamp in a hidden field.
2. POST /api/contact with JSON { name, email, subject, message, website, startedAt, locale }.
3. Server: reject non-JSON or bodies over 10 KB (413). Parse with contactSchema (400 with field errors).
4. Honeypot filled or elapsed time under 3 s: return 200 without sending (do not reveal detection).
5. Rate limit: 5 requests per 10 minutes per IP (x-forwarded-for first entry); exceeded returns 429 with Retry-After.
6. Send with Resend: from CONTACT_FROM_EMAIL, to CONTACT_TO_EMAIL, replyTo visitor email, plain text plus escaped HTML.
7. Resend error: log server-side without message content, return 502 with a generic localized error key.

Environment variables (server only): RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL. Public: NEXT_PUBLIC_SITE_URL.

Limitation: the in-memory limiter is per serverless instance. It deters casual abuse only. Upgrade path documented in DEPLOYMENT.md.

## 9. SEO

- metadataBase from NEXT_PUBLIC_SITE_URL.
- Title template "%s | FARREL.DEV".
- Canonical per locale; alternates.languages for en, id, x-default.
- JSON-LD Person on home, CreativeWork on projects, rendered with JSON.stringify of trusted static data only, with "<" escaped.

## 10. Security headers

Configured in next.config.ts headers(): X-Content-Type-Options nosniff, Referrer-Policy strict-origin-when-cross-origin, X-Frame-Options DENY, Permissions-Policy restricting camera, microphone, geolocation. A strict nonce-based CSP is evaluated in Phase 7 because it forces dynamic rendering; a static CSP without nonces is the default candidate.

## 11. Testing architecture

| Layer | Tool | Scope |
| --- | --- | --- |
| Unit | Vitest | i18n helpers, localizePath, rate limiter, Zod schema, data integrity (unique slugs, both locales present) |
| Component | Vitest + React Testing Library + jsdom | ThemeToggle, LanguageSwitcher URL building, ContactForm states, ProjectNav wrap-around |
| End to end | Playwright (Chromium, WebKit, mobile viewport) | Locale redirect, navigation anchors, language switch preserves hash, theme persistence, project 404, contact form with mocked API, axe scan |
