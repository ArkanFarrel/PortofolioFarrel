# FARREL.DEV: Implementation Log

Chronological record of architectural decisions, completed phases, verified commands, and deviations from initial plans.

## 2026-12-01: Planning and Specification

Completed:
- Inspected workspace (empty directory; Node v22.20.0, npm 11.6.2, Git 2.51.0 installed; pnpm not installed).
- Verified current package versions from npm registry (Next.js 16.4.6, React 19.3.1, Tailwind CSS 4.3.5, Motion 14.14.0, Lenis 1.3.29, next-themes 0.4.6, shadcn 4.23.1, Zod 4.6.7, React Hook Form 7.92.0, Resend 6.41.0, Vitest 5.1.2, Playwright 1.65.1, Lucide React 1.84.0).
- Verified Next.js 16 i18n routing convention (`src/proxy.ts` replacing `middleware.ts`) against official Next.js v16.4.5 documentation.
- Verified WCAG color contrast ratios for all brief color tokens.
- Authored core planning documents:
  - `docs/PRD.md`
  - `docs/DESIGN-SYSTEM.md`
  - `docs/ARCHITECTURE.md`
  - `docs/ROADMAP.md`
  - `docs/TESTING.md`
  - `docs/DEPLOYMENT.md`

Key decisions logged:
- DS-1: Adjusted Light Mode secondary text from `#77756E` (4.08:1) to `#6E6C65` (4.65:1) to satisfy WCAG 2.2 AA contrast.
- AD-1: Adopted `/[lang]/...` URL-based localization with `src/proxy.ts` redirect so pages stay statically generated with full SEO `hreflang` support.
- AD-11: Standardized on `npm` as package manager because `pnpm` is not installed locally.

Open items awaiting owner input:
- Reference portfolio screenshot (M1), personal identity/contact details (M2-M6), project case study specifics and screenshots (M7-M8), resume PDF (M10), Resend credentials and custom domain (M11-M12).

## 2026-12-01: Phase 1 — Project Foundation Completed

Completed:
- Scaffolded Next.js 16.4.6 (App Router, React 19.3.0, TypeScript strict, Tailwind CSS v4.3.3, ESLint 9 with `eslint-config-next`, `src/` directory, `@/*` import alias).
- Installed Phase 1 dependencies (`motion`, `lenis`, `next-themes`, `lucide-react`, `clsx`, `tailwind-merge`, `class-variance-authority`) with 0 npm vulnerabilities.
- Configured shadcn/ui (`components.json`, `src/lib/utils.ts`) for Tailwind CSS v4 and semantic CSS tokens.
- Created modular directory architecture under `src/` and `public/`.
- Configured `src/app/globals.css` with Light and Dark Mode tokens, `@custom-variant dark`, `@theme inline`, typography/spacing tokens, focus ring, and `prefers-reduced-motion` safeguards.
- Configured Geist Sans and Geist Mono via `next/font/google` in `src/app/[lang]/layout.tsx` along with `ThemeProvider`, `generateStaticParams`, and localized `generateMetadata`.
- Implemented `src/proxy.ts` for Next.js 16 locale detection (`NEXT_LOCALE` cookie, `Accept-Language` header, fallback `en`) and automatic locale prefix redirects.
- Created `src/components/layout/theme-toggle.tsx` using React 19 `useSyncExternalStore` hydration guard (eliminating ESLint `react-hooks/set-state-in-effect` violation).
- Created `src/app/icon.svg`, `.env.example`, `README.md`, and foundation verification page at `src/app/[lang]/page.tsx`.
- Initialized Git repository at workspace root.

Architectural update from Next.js 16.4.6 verification:
- Next.js 16.4.6 enables `cacheComponents: true` by default, which forbids exporting `dynamicParams = false`. Updated `docs/ARCHITECTURE.md` and `docs/ROADMAP.md` so Phase 5 project routes validate slugs and call `notFound()` explicitly while prerendering all known slugs via `generateStaticParams`.

Verified checks:
- `npx next typegen`: passed
- `npx tsc --noEmit`: passed (0 errors)
- `npm run lint`: passed (0 errors, 0 warnings)
- `npm run build`: passed (static generation of `/en` and `/id` succeeded, proxy recognized)
- Production server smoke test (`next start -p 3101`): `/` redirects to `/en`, `/` with `Accept-Language: id-ID` redirects to `/id`, `/en` and `/id` return HTTP 200.

## 2026-12-01: Phase 2 — Design System and UI Foundation Completed

Completed:
- Read all existing documentation files in `docs/` prior to implementation.
- Installed minimal Radix UI primitives (`@radix-ui/react-dialog`, `@radix-ui/react-label`, `@radix-ui/react-separator`, `@radix-ui/react-slot`) and `server-only` (0 vulnerabilities).
- Finalized editorial utility classes in `src/app/globals.css`: `.text-display`, `.text-headline`, `.text-title`, `.text-body`, `.text-meta`, `.prose-editorial`, `.container-editorial`, `.py-section`, `.gap-block`, `.editorial-grid`, and `.skip-link`.
- Defined domain TypeScript interfaces in `src/types/content.ts` (`Localized`, `Profile`, `Project`, `SkillCategory`, `JourneyEntry`, `ImageAsset`, diagram types).
- Implemented compile-time synchronized bilingual dictionaries: `src/i18n/dictionaries/en.ts` (deriving recursive `Dictionary` type), `src/i18n/dictionaries/id.ts`, `src/i18n/get-dictionary.ts` (`server-only`), and client cookie helper `src/i18n/client.ts`.
- Built editorial layout primitives in `src/components/ui/`: `Container`, `Section`, `EditorialGrid`, `Meta`, `Placeholder`.
- Built shadcn/ui-aligned primitives in `src/components/ui/`: `Button`, `Badge`/`TechLabel`, `Card`, `Separator`, `Input`, `Textarea`, `Label`, `Sheet`.
- Upgraded `ThemeToggle` with localized labels and compact mode, and built `LanguageSwitcher` preserving pathname, query string, and hash while setting `NEXT_LOCALE` cookie without breaking static prerendering.
- Built `MotionProvider` (`LazyMotion` with `domAnimation` strict + `MotionConfig reducedMotion="user"`), `Reveal`, and `StaggerText` wrappers, wired `MotionProvider` into `src/app/[lang]/layout.tsx`, and assembled Phase 2 verification showcase at `src/app/[lang]/page.tsx`.

Resolved during Phase 2 verification:
- Extended `MetaTag` union in `src/components/ui/meta.tsx` to include semantic headings (`h2`, `h3`, `h4`).
- Extracted `document.cookie` mutation into `src/i18n/client.ts` (`persistLocalePreference`) to satisfy React 19 ESLint `react-hooks/immutability`.

Verified checks:
- `npx tsc --noEmit --incremental false`: passed (0 errors, dictionary parity enforced)
- `npm run lint`: passed (0 errors, 0 warnings)
- `npm run build`: passed (compiled in 2.9s, TypeScript 5.8s, 6/6 static pages generated)
- Runtime HTTP smoke test (`next start -p 3102`): verified EN & ID rendered strings, `hreflang`, skip link, placeholder markers, and HTTP 307 redirect to `/id` when `NEXT_LOCALE=id` cookie is sent.

## 2026-12-01: Phase 3 — Main Website Development Completed

Completed:
- Read all existing documentation files in `docs/` prior to implementation.
- Created centralized, typed data modules without fabricated claims or metrics:
  - `src/data/profile.ts` (`profile`, `heroCoreStack`, `aboutContent`)
  - `src/data/skills.ts` (6 genuine categories, zero fabricated proficiency indicators)
  - `src/data/projects.ts` (4 projects: FlowERP-AI, NEXUS AI LABS, BINUS Student Marketplace, Booking Lapangan Olahraga)
  - `src/data/experience.ts` (labeled education placeholder, development journey milestones, empty categories omitted automatically)
- Built layout shell: `src/components/layout/site-header.tsx`, `src/components/layout/mobile-nav.tsx`, `src/components/layout/site-footer.tsx`, and inline brand icons `src/components/ui/brand-icons.tsx`.
- Built editorial visual & project components: `src/components/projects/project-visual.tsx` (custom theme-aware SVG architectural schematics per slug) and `src/components/projects/project-card.tsx`.
- Built all homepage editorial sections: `Hero`, `About`, `SelectedWorks`, `Skills`, `Journey`, and `Contact`.
- Wired `SiteHeader`, `SiteFooter`, and accessible skip link in `src/app/[lang]/layout.tsx`, and assembled the bilingual homepage in `src/app/[lang]/page.tsx`.
- Kept unbuilt Phase 5 case study links and unprovided owner links conditionally hidden or replaced with explicit placeholders so zero dead links exist.

Verified checks:
- `npx tsc --noEmit --incremental false`: passed (0 errors)
- `npm run lint`: passed (0 errors, 0 warnings)
- `npm run build`: passed (compiled in 1.85s, 6/6 static pages generated)
- Runtime HTTP verification (`next start -p 3103`): verified all section anchors (`top`, `about`, `projects`, `skills`, `journey`, `contact`, `main-content`), all 4 projects, all 6 skill categories, automatic hiding of empty Journey categories, Indonesian localization, and zero broken links.

## 2026-12-01: Phase 4 — Advanced Animation and Interaction Completed

Completed:
- Read all existing documentation files in `docs/` prior to implementation.
- Built `src/components/animations/smooth-scroll.tsx` integrating Lenis smooth scrolling with automatic teardown when `prefers-reduced-motion: reduce` is active, in-page anchor interception via `lenis.scrollTo` with header offset, and accessible target focus restoration on scroll completion.
- Built `src/hooks/use-active-section.ts` using `IntersectionObserver` and wired it into `SiteHeader` and `MobileNav` so active section indicators (`--brand` underline on desktop, sage dot on mobile) track scroll position automatically on the homepage.
- Built `src/components/animations/page-transition.tsx` using `LazyMotion`-compatible `m.div` with reduced-motion bypass and wired it with `SmoothScroll` in `src/app/[lang]/layout.tsx`.
- Built `src/lib/theme-transition.ts` and scoped `.theme-transitioning` CSS rules in `src/app/globals.css` (200ms color/background/border cross-fade only when clicking `ThemeToggle`, bypassed under reduced motion, avoiding FOUC and permanent scroll-time transitions); added `scroll-margin-top: 5rem` for native reduced-motion anchor jumps.
- Refined hero entrance choreography (`Hero` metadata bar, `StaggerText`, CTA group, visual reveal, and `motion-safe:animate-pulse` on the availability dot), project card hover border highlight and reduced-motion-safe subtle image zoom (`ProjectCard`, `ProjectVisual`), and tactile button press micro-interactions (`Button`, `ThemeToggle`).

Resolved during Phase 4 verification:
- Removed redundant synchronous `setActiveId(null)` inside `useActiveSection` effect to satisfy React 19 ESLint `react-hooks/set-state-in-effect` while keeping `enabled ? activeId : null` return semantics.

Verified checks:
- `npx tsc --noEmit --incremental false`: passed (0 errors)
- `npm run lint`: passed (0 errors, 0 warnings)
- Transition hygiene scan across `src/**/*.tsx` and `src/**/*.css`: 0 occurrences of `transition-all` or `transition: all`
- `npm run build`: passed (compiled in 1.87s, TypeScript 4.3s, 6/6 static pages generated)
- Runtime HTTP smoke test (`next start -p 3104`): HTTP 200 on `/en` and `/id` with reduced-motion safeguard classes rendered.

## 2026-12-01: Phase 5 — Project Detail and Case Studies Completed

Completed:
- Read all existing documentation files in `docs/` prior to implementation.
- Added wrap-around `getAdjacentProjects(slug)` helper and project-specific conceptual architecture nodes/edges in `src/data/projects.ts`.
- Built case study components in `src/components/projects/`: `ProjectSection`, `ProjectHero`, `ArchitectureDiagram` (accessible inline SVG with `<title>` and `<desc>`), `ScreenshotGallery`, and `ProjectNav`.
- Implemented dynamic static route `src/app/[lang]/projects/[slug]/page.tsx` covering all 11 PRD case study sections, per-project localized metadata (`canonical`, `hreflang`, Open Graph, Twitter), and safe `SoftwareSourceCode` JSON-LD.
- Implemented localized 404 handling via `src/components/layout/not-found-view.tsx`, `src/app/[lang]/not-found.tsx`, and `src/app/[lang]/[...rest]/page.tsx`.
- Enabled case study links on homepage `SelectedWorks` cards (`enableCaseStudyLinks = true`).
- Moved `PageTransition` into `src/app/[lang]/template.tsx` (official Next.js route transition convention) and wrapped `SiteHeader` in `<Suspense>` inside `layout.tsx`.

Architectural decision from Phase 5 HTTP verification:
- With `cacheComponents: true` + `partialPrefetching: true`, Next.js 16 returned HTTP 200 with a streamed fallback shell for unknown project slugs before invoking `notFound()`. Because the PRD requires true HTTP 404 status codes for unknown slugs, disabled `cacheComponents` and `partialPrefetching` in `next.config.ts` and restored `export const dynamicParams = false` on `/[lang]/projects/[slug]`. All valid routes now prerender as pure SSG (`●`) and all unknown slugs return true HTTP 404.

Verified checks:
- `npm run lint`: passed (0 errors, 0 warnings)
- `npm run build`: passed (13/13 static SSG pages generated, 0 TypeScript errors)
- Runtime HTTP verification (`next start -p 3105`):
  - All 8 project pages (4 slugs x 2 locales) returned HTTP 200 with all 11 sections, SVG diagram, JSON-LD, and wrap-around navigation.
  - `/en/projects/unknown-slug`, `/id/projects/tidak-ada`, and `/en/random-path` returned true HTTP 404.
  - `/projects/flowerp-ai` redirected HTTP 307 to `/en/projects/flowerp-ai`.

## 2026-12-01: Phase 6 — Contact Form and Integration Completed

Completed:
- Read all existing documentation files in `docs/` prior to implementation.
- Installed `react-hook-form`, `@hookform/resolvers`, `zod`, and `resend` (0 vulnerabilities).
- Created shared Zod validation schema and payload limits (`10 KB`, `3s` minimum fill duration) in `src/lib/validation/contact.ts`.
- Built modular `RateLimiter` interface and `InMemorySlidingWindowRateLimiter` (5 requests per 10 minutes per IP via `x-forwarded-for`/`x-real-ip`) in `src/lib/rate-limit.ts`.
- Built server-only Resend email sender (`src/lib/email/send-contact-email.ts`) with strict HTML escaping, plain-text + HTML bodies, and documented local development fallback when Resend env vars are absent.
- Implemented `POST /api/contact` (`src/app/api/contact/route.ts`) with Content-Type check (415), 10 KB payload guard (413), silent honeypot + minimum fill time spam filter (200 without sending), server-side Zod validation (400 with `fieldErrors`), IP rate limiting (429 with `Retry-After`), and Resend delivery error handling (502).
- Built accessible bilingual `ContactForm` (`src/components/sections/contact/contact-form.tsx`) with React Hook Form + `zodResolver`, automatic focus on first invalid field, honeypot field, loading/success/error states announced via `aria-live="polite"` and `role="alert"`, and mounted it in `src/app/[lang]/page.tsx`.

Resolved during Phase 6 verification:
- Wrapped `handleSubmit(onSubmit)` inside a DOM submit callback `(event) => { void handleSubmit(onSubmit)(event); }` to satisfy React 19 ESLint `react-hooks/purity` and `react-hooks/refs`.

Verified checks:
- `npx tsc --noEmit --incremental false`: passed (0 errors)
- `npm run lint`: passed (0 errors, 0 warnings)
- `npm run build`: passed (14/14 static pages + dynamic `/api/contact` route)
- Client bundle secret scan (`.next/static/**/*.js`): 0 occurrences of `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, or `CONTACT_FROM_EMAIL`.
- Runtime HTTP API test (`next start -p 3106`): verified 415 non-JSON, 413 oversized payload, 400 validation errors, silent 200 for honeypot and fast submission (confirmed zero email triggers), 5 valid 200 submissions, and 6th request rejected with HTTP 429 and `Retry-After: 600`.

## 2026-12-01: Phase 7 — Quality Assurance and Optimization Completed

Completed:
- Read all existing documentation files in `docs/` prior to implementation.
- Implemented SEO endpoints and structured data: `src/app/sitemap.ts` (EN & ID home + all 4 project routes with alternates), `src/app/robots.ts` (allowing public crawl, disallowing `/api/`), and `Person` JSON-LD on `src/app/[lang]/page.tsx`.
- Configured security headers in `next.config.ts`: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, `Permissions-Policy`, static `Content-Security-Policy`, and `poweredByHeader: false`.
- Installed and configured Vitest (`vitest.config.mts`, `tests/setup.ts`), React Testing Library, jsdom, Playwright (`playwright.config.ts`), and `@axe-core/playwright`, upgrading `@types/node` to `^22` to match Node 22 and Vitest 5 cleanly.
- Authored 6 unit/component test suites (`tests/unit/`: `i18n.test.ts`, `data-integrity.test.ts`, `contact-validation.test.ts`, `rate-limit.test.ts`, `contact-api.test.ts`, `components.test.tsx`) and 8 Playwright E2E + Axe WCAG 2.2 AA scenarios executed across both desktop (`1440x900`) and mobile (`390x844`) viewports (`tests/e2e/portfolio.spec.ts`).

Real issues caught and fixed during Phase 7 QA:
- Defensive `typeof window.matchMedia === "function"` guard added in `src/lib/theme-transition.ts` after Vitest jsdom test uncovered an uncaught exception when `matchMedia` is absent.
- Axe WCAG 2.2 AA audit flagged `color-contrast` on below-the-fold sections while scrolled at `y = 0` because `Reveal` and `StaggerText` initialized at `opacity: 0.01`. Changed initial opacity to `1` (animating subtle vertical transform offset only), matching `DESIGN-SYSTEM.md` section 9 ("Content renders visible at rest") and eliminating all Axe violations.

Verified checks:
- `npm run typecheck`: passed (0 errors)
- `npm run lint`: passed (0 errors, 0 warnings)
- `npm run build`: passed (16/16 static SSG pages including `/sitemap.xml` and `/robots.txt`)
- `npm test` (Vitest): 6/6 test files, 21/21 tests passed
- `npm run test:e2e` (Playwright + Axe): 16/16 tests passed (8 desktop + 8 mobile), 0 critical/serious WCAG violations across `/en`, `/id`, and `/en/projects/flowerp-ai`.
