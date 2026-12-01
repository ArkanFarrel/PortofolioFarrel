# FARREL.DEV: Eight-Phase Implementation Roadmap

Status legend:
- [ ] Not started
- [~] In progress
- [x] Completed and verified

---

## Phase 1: Project Foundation [x]

Objectives:
Establish the Next.js 16 App Router environment, tooling, design tokens, typography, theme provider, and clean folder architecture.

Requirements and tasks:
- [x] Scaffold Next.js 16 project with App Router, TypeScript, Tailwind CSS v4, ESLint, src/ directory
- [x] Install core runtime dependencies: motion, lenis, next-themes, lucide-react
- [x] Initialize shadcn/ui configured for Tailwind CSS v4 and semantic CSS tokens
- [x] Create modular folder structure under src/ and public/
- [x] Configure src/app/globals.css with Light and Dark CSS variables and @theme inline mapping
- [x] Configure Geist Sans and Geist Mono via next/font/google
- [x] Configure ThemeProvider (next-themes, system detection, class strategy)
- [x] Configure base i18n routing skeleton (src/i18n/config.ts, src/proxy.ts, src/app/[lang]/layout.tsx)
- [x] Configure base application metadata and favicon
- [x] Build a minimal verification page testing tokens, typography, and theme switching
- [x] Initialize Git repository and verify clean status

Deliverables:
- Running Next.js 16 application with App Router and TypeScript strict mode
- Configured Tailwind CSS v4 tokens and shadcn/ui base setup
- ThemeProvider and Geist font setup
- Verification page rendering tokens and dark mode toggle
- Initialized Git repository

Testing and acceptance criteria:
- Development server starts without runtime errors
- Production build (npm run build) succeeds
- TypeScript check (npx tsc --noEmit) passes with zero errors
- ESLint (npm run lint) passes with zero errors
- Light and dark CSS tokens resolve properly

---

## Phase 2: Design System and UI Foundation [x]

Objectives:
Implement reusable UI primitives, layout utilities, theme toggle, language switcher, typed bilingual dictionaries, and base animation wrappers.

Tasks:
- [x] Finalize spacing, typography, and editorial grid utility classes
- [x] Build layout primitives: Container, Section, EditorialGrid, Meta, Placeholder
- [x] Configure shadcn/ui primitives: Button, Badge, Card, Separator, Input, Textarea, Label, Sheet
- [x] Implement ThemeToggle (light, dark, system) with accessible labels
- [x] Implement LanguageSwitcher (EN / ID) preserving path, query, and section hash + NEXT_LOCALE cookie
- [x] Implement typed dictionaries: src/i18n/dictionaries/en.ts, id.ts, and server loader get-dictionary.ts
- [x] Define TypeScript content interfaces in src/types/content.ts
- [x] Implement reusable motion primitives (Reveal, StaggerText) with LazyMotion and reduced-motion support

Deliverables:
- Complete UI component library aligned with DESIGN-SYSTEM.md
- Working bilingual dictionary system with compile-time key parity
- Working theme and language controls

Acceptance criteria:
- All primitives match design tokens in light and dark modes
- Missing translation keys fail TypeScript compilation
- Language switching keeps current route and section hash
- No duplicated styling logic across components

---

## Phase 3: Main Website Development [x]

Objectives:
Assemble the complete editorial minimalist homepage using modular server-first sections and centralized data files.

Tasks:
- [x] Populate centralized data files: profile.ts, projects.ts, skills.ts, experience.ts (clearly labeling pending owner data)
- [x] Build SiteHeader and accessible MobileNav (focus trap, Escape key, skip link)
- [x] Build Hero section (aligned with user reference screenshot once provided)
- [x] Build About section
- [x] Build Selected Works section with editorial project cards
- [x] Build Technical Skills section (6 categories, zero fabricated proficiency bars)
- [x] Build Experience and Education section (hides empty categories gracefully)
- [x] Build Contact section layout (links, closing statement, form slot)
- [x] Build SiteFooter

Deliverables:
- Full bilingual homepage at /en and /id
- Responsive editorial composition across mobile, tablet, and desktop

Acceptance criteria:
- All sections render in both English and Indonesian
- Navigation anchors and CTAs work
- Zero horizontal overflow at 390px, 768px, and 1440px
- No dead buttons or broken links

---

## Phase 4: Advanced Animation and Interaction [x]

Objectives:
Add refined, lightweight motion choreography and smooth scrolling while preserving accessibility and Core Web Vitals.

Tasks:
- [x] Integrate SmoothScroll provider using Lenis (disabled automatically under prefers-reduced-motion)
- [x] Implement hero entrance and staggered typography reveal
- [x] Implement scroll-triggered section reveals (visible at rest, small Y offset)
- [x] Add project card hover and subtle image zoom interactions
- [x] Implement active navigation section indicator via IntersectionObserver
- [x] Add button micro-interactions and subtle theme transition
- [x] Verify prefers-reduced-motion disables transforms and smooth scrolling

Deliverables:
- Cohesive motion system across navigation, hero, sections, and project cards

Acceptance criteria:
- Zero layout shift caused by animations
- Reduced-motion preference disables transform animations and Lenis
- Smooth scroll does not hijack keyboard navigation or break anchor focus

---

## Phase 5: Project Detail and Case Studies [x]

Objectives:
Build data-driven dynamic case study pages for all four featured projects with complete technical storytelling.

Tasks:
- [x] Implement /[lang]/projects/[slug] with generateStaticParams and dynamicParams = false + explicit notFound() for true HTTP 404 on unknown slugs
- [x] Implement localized 404 route (/[lang]/not-found.tsx and catch-all /[lang]/[...rest]/page.tsx)
- [x] Build ProjectHero, ProjectSection, TechnologyList, ScreenshotGallery, and ArchitectureDiagram components
- [x] Implement all 11 case study sections with honest placeholders where owner details are pending
- [x] Add GitHub and Live Demo buttons (conditionally rendered when URLs exist)
- [x] Implement wrap-around Previous / Next project navigation
- [x] Add localized per-project metadata and CreativeWork JSON-LD

Deliverables:
- Four statically generated case studies in EN and ID
- Localized 404 handling for invalid slugs

Acceptance criteria:
- All four project routes build statically and return HTTP 200
- Unknown slugs return HTTP 404 with localized navigation back home
- Previous / Next links cycle cleanly through all projects

---

## Phase 6: Contact Form and Integration [x]

Objectives:
Implement a secure, accessible, bilingual contact form backed by Next.js Route Handler and Resend.

Tasks:
- [x] Install react-hook-form, @hookform/resolvers, zod, resend
- [x] Create shared validation schema in src/lib/validation/contact.ts
- [x] Build ContactForm client component with inline validation, loading, success, error states, and aria-live announcements
- [x] Implement POST /api/contact Route Handler with payload size guard and server-side Zod validation
- [x] Add honeypot field and minimum fill duration anti-spam check
- [x] Implement modular IP rate limiter (5 requests / 10 minutes) in src/lib/rate-limit.ts
- [x] Integrate Resend email delivery with escaped HTML and plain text fallback in src/lib/email/
- [x] Configure .env.example and verify zero secret exposure in client bundle

Deliverables:
- End-to-end contact workflow with validation, spam defense, rate limiting, and Resend integration

Acceptance criteria:
- Valid requests pass validation and trigger Resend (or documented dev mock when API key absent)
- Invalid payloads return HTTP 400 with field errors
- Spam traps return silent 200 without sending email
- Rate-limited requests return HTTP 429 with Retry-After header
- API keys never appear in client bundles

---

## Phase 7: Quality Assurance and Optimization [x]

Objectives:
Verify correctness, accessibility, SEO, responsive behavior, and performance through automated tests and audits.

Tasks:
- [x] Configure Vitest, React Testing Library, and jsdom; write unit and component tests
- [x] Configure Playwright and write E2E tests (desktop and 390x844 mobile)
- [x] Implement sitemap.ts, robots.ts, canonical URLs, hreflang alternates, and JSON-LD
- [x] Configure security headers in next.config.ts
- [x] Run TypeScript check, ESLint, unit tests, component tests, and Playwright E2E suite
- [x] Audit accessibility (keyboard nav, focus management, contrast, reduced motion, axe checks)
- [x] Optimize images, bundle size, and Core Web Vitals
- [x] Update TESTING.md with verified test and audit outputs

Deliverables:
- Passing automated test suite (Vitest + Playwright)
- Verified SEO and accessibility configuration
- Complete TESTING.md report

Acceptance criteria:
- Zero TypeScript errors, zero ESLint errors, 100% test pass rate
- Zero critical accessibility violations
- Production build succeeds with static generation intact

---

## Phase 8: Deployment and Launch [ ]

Objectives:
Prepare production configuration, verify environment variables, deploy to Vercel via GitHub, and run post-launch checks.

Tasks:
- [ ] Complete DEPLOYMENT.md and README.md
- [ ] Review environment variables (RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL, NEXT_PUBLIC_SITE_URL)
- [ ] Present local git diff and push commands to owner for confirmation before pushing to GitHub
- [ ] Connect GitHub repository to Vercel and verify preview/production build
- [ ] Verify HTTPS, custom domain (if provided), sitemap, robots, Open Graph previews, and live contact form
- [ ] Perform final PRD compliance review and produce release summary

Deliverables:
- Live portfolio deployed on Vercel with HTTPS
- Verified production contact form and SEO metadata
- Final release report

---

## Technical Risks and Mitigation

| ID | Risk | Impact | Mitigation |
| --- | --- | --- | --- |
| R1 | Missing visual reference screenshot delays exact hero layout alignment | Medium | Build semantic hero structure and design system tokens first; lock final hero composition after owner shares screenshot |
| R2 | Brief secondary text color (#77756E) on #F3F1E9 fails WCAG AA (4.08:1) | Medium | Adjust light secondary text token to #6E6C65 (4.65:1 AA) and document DS-1 in DESIGN-SYSTEM.md |
| R3 | Next.js 16 proxy.ts convention differs from older middleware.ts docs | High | Verified against Next.js 16.4.5 official docs via Context7; implement src/proxy.ts and test redirects explicitly |
| R4 | In-memory rate limiter resets across serverless cold starts on Vercel | Medium | Encapsulate limiter behind a RateLimiter interface so Upstash Redis or Vercel KV can be swapped in without modifying route.ts |
| R5 | Resend rejects arbitrary From domains without DNS verification | High | Document domain verification in DEPLOYMENT.md and support Resend sandbox sender for staging |
| R6 | Lenis smooth scrolling breaks reduced-motion or keyboard anchor focus | Medium | Disable Lenis completely when prefers-reduced-motion is active; call target focus after programmatic scroll |
| R7 | Translation drift between EN and ID over time | Medium | Enforce compile-time parity via TypeScript Dictionary type and unit test checking localized content completeness |
| R8 | Tailwind CSS v4 + shadcn/ui + React 19 peer compatibility issues | Medium | Verify clean install during Phase 1 and pin tested versions in package-lock.json |
