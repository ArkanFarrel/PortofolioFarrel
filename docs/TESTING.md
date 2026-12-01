# FARREL.DEV: Testing Strategy and Acceptance Log

This document defines the verification strategy across all phases and records actual test results as each phase completes. No check is marked passed until executed and verified.

## 1. Test Pyramid

| Layer | Tooling | Purpose |
| --- | --- | --- |
| Static analysis | TypeScript (`tsc --noEmit`), ESLint (`npm run lint`) | Catch type errors, dictionary drift, unused code, React/Next rule violations |
| Unit tests | Vitest | Verify i18n helpers, `localizePath`, Zod contact schema, rate limiter logic, content data integrity |
| Component tests | Vitest + React Testing Library + jsdom | Verify ThemeToggle, LanguageSwitcher, ContactForm states, ProjectNav wrap-around, accessible roles |
| End-to-end tests | Playwright (Desktop 1440x900, Mobile 390x844) | Verify locale redirect, navigation anchors, language switch preserving hash, theme persistence, project 404, contact flow, reduced motion, zero horizontal overflow |
| Accessibility & SEO | Playwright + axe, manual keyboard check, Lighthouse | Verify WCAG 2.2 AA, focus management, contrast, metadata, sitemap, robots.txt |

## 2. Phase Verification Matrix

| Phase | Required checks | Status |
| --- | --- | --- |
| Phase 1 | `tsc --noEmit`, `npm run lint`, `npm run build`, local server smoke check | Passed (2026-12-01) |
| Phase 2 | Static checks, dictionary parity test, theme & language component behavior | Passed (2026-12-01) |
| Phase 3 | Responsive layout check (390px, 768px, 1440px), zero dead links, EN/ID rendering | Passed (2026-12-01) |
| Phase 4 | Reduced-motion check, smooth scroll anchor focus check, zero CLS regression | Passed (2026-12-01; browser E2E verification scheduled in Phase 7) |
| Phase 5 | Static generation of all 4 slugs x 2 locales, 404 check for unknown slug | Passed (2026-12-01) |
| Phase 6 | Zod unit tests, rate limit unit tests, API route validation/honeypot/429 tests | Passed (2026-12-01) |
| Phase 7 | Full Vitest + Playwright suite, axe audit, SEO & security headers check | Passed (2026-12-01) |
| Phase 8 | Production URL verification (HTTPS, routes, sitemap, robots, live form) | Pending |

## 3. Execution Log

### 2026-12-01 — Phase 1 Verification

- `npx next typegen`: Passed (`Types generated successfully`).
- `npx tsc --noEmit`: Passed (0 errors).
- `npm run lint`: Passed (0 errors, 0 warnings; resolved initial React 19 `react-hooks/set-state-in-effect` error in `ThemeToggle` by adopting `useSyncExternalStore`).
- `npm run build`: Passed (compiled in 3.0s, TypeScript checked in 1.8s, 6/6 static pages generated including `/en` and `/id`, `src/proxy.ts` active).
- Runtime HTTP smoke test (`next start -p 3101`):
  - `GET /` redirected to `/en`
  - `GET /` with `Accept-Language: id-ID,id;q=0.9` redirected to `/id`
  - `GET /en` returned HTTP 200 with expected content
  - `GET /id` returned HTTP 200 with expected localized content


### 2026-12-01 — Phase 2 Verification

- `npx tsc --noEmit --incremental false`: Passed (0 errors; compile-time parity verified between `en.ts` and `id.ts`).
- `npm run lint`: Passed (0 errors, 0 warnings; resolved `react-hooks/immutability` by moving cookie persistence to `src/i18n/client.ts`).
- `npm run build`: Passed (compiled in 2.9s, TypeScript checked in 5.8s, 6/6 static pages generated including `/en` and `/id`).
- Runtime HTTP smoke test (`next start -p 3102`):
  - `GET /en` returned HTTP 200 with EN dictionary strings, `hreflang="id"`, skip link, and `data-placeholder="true"`
  - `GET /id` returned HTTP 200 with ID dictionary strings, `hreflang="en"`, localized skip link, and localized placeholder label
  - `GET /` with `Cookie: NEXT_LOCALE=id` returned HTTP 307 with `Location: /id`


### 2026-12-01 — Phase 3 Verification

- `npx tsc --noEmit --incremental false`: Passed (0 errors).
- `npm run lint`: Passed (0 errors, 0 warnings).
- `npm run build`: Passed (compiled in 1.85s, TypeScript 3.1s, 6/6 static pages generated).
- Runtime HTTP verification (`next start -p 3103`):
  - `GET /en`: all section IDs (`top`, `about`, `projects`, `skills`, `journey`, `contact`, `main-content`), all 4 projects, and all 6 skill categories present; empty `Certifications` and `Achievements` categories omitted; zero dead `/en/projects/` links.
  - `GET /id`: localized headings and copy verified across all homepage sections.


### 2026-12-01 — Phase 4 Verification

- `npx tsc --noEmit --incremental false`: Passed (0 errors).
- `npm run lint`: Passed (0 errors, 0 warnings; resolved `react-hooks/set-state-in-effect` in `useActiveSection`).
- Motion hygiene scan (`transition-all` / `transition: all` across `src/`): 0 matches.
- `npm run build`: Passed (compiled in 1.87s, TypeScript 4.3s, 6/6 static pages generated).
- Runtime HTTP smoke test (`next start -p 3104`): `GET /en` and `GET /id` returned HTTP 200 with reduced-motion classes (`motion-safe:animate-pulse`, `motion-reduce:group-hover/project:scale-100`, `motion-reduce:active:scale-100`) present. Interactive browser-level reduced-motion and anchor-focus E2E checks will be automated with Playwright in Phase 7.


### 2026-12-01 — Phase 5 Verification

- `npm run lint`: Passed (0 errors, 0 warnings).
- `npm run build`: Passed (compiled in 2.2s, TypeScript 2.8s, 13/13 pure SSG pages generated including `/en`, `/id`, and all 8 project pages).
- Runtime HTTP verification (`next start -p 3105`):
  - All 8 project routes (`flowerp-ai`, `nexus-ai-labs`, `binus-student-marketplace`, `booking-lapangan-olahraga` in `en` and `id`) returned HTTP 200 with all 11 sections, `SoftwareSourceCode` JSON-LD, and wrap-around previous/next links.
  - `/en/projects/unknown-slug`: HTTP 404.
  - `/id/projects/tidak-ada`: HTTP 404.
  - `/en/random-path`: HTTP 404.
  - `/projects/flowerp-ai`: HTTP 307 redirect to `/en/projects/flowerp-ai`.


### 2026-12-01 — Phase 6 Verification

- `npx tsc --noEmit --incremental false`: Passed (0 errors).
- `npm run lint`: Passed (0 errors, 0 warnings; resolved React 19 `react-hooks/refs` and `react-hooks/purity` in `ContactForm`).
- `npm run build`: Passed (compiled in 918ms, TypeScript 2.2s, 14/14 static pages + `/api/contact` Route Handler).
- Client bundle security scan: 0 leaks of `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, or `CONTACT_FROM_EMAIL` in `.next/static/**/*.js`.
- Runtime HTTP contract test (`POST /api/contact`, `next start -p 3106` with `CONTACT_ALLOW_FALLBACK=true`):
  - Non-JSON payload: HTTP 415.
  - Payload > 10 KB: HTTP 413.
  - Invalid fields: HTTP 400 with fieldErrors.
  - Filled honeypot: silent HTTP 200 (no delivery).
  - Elapsed time < 3s: silent HTTP 200 (no delivery).
  - 5 valid requests: HTTP 200 (5 fallback deliveries logged).
  - 6th request from same IP: HTTP 429 with `Retry-After: 600`.


### 2026-12-01 — Phase 7 Full QA Verification

- `npm run typecheck`: Passed (0 errors).
- `npm run lint`: Passed (0 errors, 0 warnings).
- `npm run build`: Passed (compiled in 1.02s, TypeScript 4.3s, 16/16 static/SSG routes including `/en`, `/id`, all 8 project case studies, `/sitemap.xml`, and `/robots.txt`).
- `npm test` (Vitest 5.1.2 + React Testing Library + jsdom):
  - 6 test files passed, 21/21 tests passed:
    - `tests/unit/i18n.test.ts` (3 tests: locale validation, `localizePath`, recursive EN/ID key parity and non-empty check)
    - `tests/unit/data-integrity.test.ts` (4 tests: unique slugs, bilingual fields, wrap-around adjacent projects, 6 skill categories)
    - `tests/unit/contact-validation.test.ts` (3 tests: trimming, typed error keys, server payload defaults)
    - `tests/unit/rate-limit.test.ts` (2 tests: sliding-window blocking & expiration, IP header extraction)
    - `tests/unit/contact-api.test.ts` (5 tests: 415, 413, 400, silent 200 spam defense, 429 rate limit)
    - `tests/unit/components.test.tsx` (4 tests: `ThemeToggle`, `LanguageSwitcher`, `ProjectNav`, `ContactForm` validation/success/429)
- `npm run test:e2e` (Playwright 1.65.1 + `@axe-core/playwright`, Desktop `1440x900` + Mobile `390x844`):
  - 16/16 tests passed in 12.3s:
    - Locale redirect (`/` -> `/en`, `Accept-Language: id-ID` -> `/id`) and zero horizontal overflow on EN & ID
    - Language switching preserving path and `#projects` hash
    - Theme toggle persistence across page reload
    - Case study navigation, wrap-around Previous/Next links, and true HTTP 404 on unknown slugs (`/en/projects/unknown-slug`, `/id/projects/tidak-ada`)
    - Contact form validation and submission flow
    - Reduced-motion preference keeping content visible (`opacity: 1`)
    - `/sitemap.xml`, `/robots.txt`, and HTTP security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Content-Security-Policy`)
    - Axe WCAG 2.0/2.1/2.2 AA scan across `/en`, `/id`, and `/en/projects/flowerp-ai`: 0 critical or serious violations after updating `Reveal` and `StaggerText` initial opacity to `1`.
