# FARREL.DEV: Product Requirements Document

| Field | Value |
| --- | --- |
| Product | FARREL.DEV, personal developer portfolio |
| Document owner | Product team (AI-assisted), approved by site owner |
| Version | 1.0 |
| Status | Approved for Phase 1 |
| Last updated | 2026-12-01 |

## 1. Product overview

FARREL.DEV is a bilingual (English and Indonesian) personal portfolio website for a software developer. It presents who the owner is, what they build, how they think, and how to reach them. It is a content site with a small amount of server logic (a contact form endpoint). It is not a SaaS product and must not look like one.

Visual direction: editorial minimalist. Oversized type, warm ivory paper, strong black ink, asymmetric composition, monospace metadata, thin borders.

## 2. Vision and objectives

Vision: a portfolio that reads like a well-edited printed publication and behaves like a carefully engineered web application.

| ID | Objective | How it is observed |
| --- | --- | --- |
| O1 | Establish a strong personal developer brand | Consistent FARREL.DEV identity on every page, social preview, favicon |
| O2 | Showcase real projects with depth | Four case studies with problem, solution, architecture, challenges, lessons |
| O3 | Demonstrate technical skill through the site itself | Clean architecture, accessibility, performance, tests, public repository |
| O4 | Memorable browsing experience | Editorial layout and restrained motion that respects reduced-motion settings |
| O5 | Frictionless contact | Contact reachable in one click from any page; working, protected form |
| O6 | Support career opportunities | Recruiter can assess fit within 60 seconds of landing |

## 3. Target users

| Segment | Primary need | Time budget |
| --- | --- | --- |
| Recruiters | Quick fit assessment: role, stack, education, contact | 30 to 90 seconds |
| Hiring engineers and tech leads | Depth of technical thinking, code quality, architecture | 5 to 15 minutes |
| Startup founders and potential clients | Can this person ship a product for me? | 2 to 5 minutes |
| Software companies | Team fit, stack match, seniority signals | 2 to 5 minutes |
| Other developers | Inspiration, stack, source code | Variable |

## 4. User personas

### Persona A: Rina, technical recruiter (Jakarta)
- Screens 40+ candidates per week, mostly on mobile between meetings.
- Goals: confirm role title, core stack, education, location, availability, and a way to contact.
- Frustrations: slow sites, vague bios, hidden contact info, English-only content when hiring managers are local.
- Success: finds role, stack, and email in under one minute, downloads or requests a CV.

### Persona B: Daniel, senior engineer and hiring panelist
- Reviews portfolios on desktop before a technical interview.
- Goals: understand how the candidate approaches problems, architecture decisions, trade-offs.
- Frustrations: screenshots without context, inflated claims, no source code.
- Success: reads at least one full case study, opens a GitHub repository.

### Persona C: Sari, early-stage startup founder
- Needs a developer to build an MVP or internal tool, possibly AI-assisted.
- Goals: evidence of end-to-end delivery, AI integration experience, communication quality.
- Success: sends a contact form message with project context.

### Persona D: Bima, fellow student developer
- Browses for inspiration and stack choices.
- Success: explores projects and the site's own repository.

## 5. User journeys

### J1: Recruiter quick scan (mobile)
1. Opens link from LinkedIn or CV. Proxy detects browser language and serves /en or /id.
2. Hero shows title SOFTWARE DEVELOPER, short intro, availability status, core technologies.
3. Scrolls to Selected Works, sees four projects with one-line summaries.
4. Taps Contact in the navigation, copies email or opens LinkedIn.

### J2: Engineer deep dive (desktop)
1. Lands on the homepage, clicks Selected Work CTA.
2. Opens a project card, reaches /en/projects/flowerp-ai.
3. Reads overview, problem and solution, architecture diagram, challenges, lessons learned.
4. Opens the GitHub repository. Uses next project navigation to continue.

### J3: Founder inquiry
1. Arrives via search or referral, switches language to Indonesian. The current page and section are preserved.
2. Reads About and a case study involving AI integration.
3. Submits the contact form. Sees loading, then a clear success message. The owner receives an email through Resend.

### J4: Error and edge paths
- Visits an unknown project slug: localized 404 page with links back to projects.
- Submits invalid form data: inline field errors, focus moves to the first invalid field.
- Submits too often: rate limited with a polite localized message.
- Has reduced motion enabled: all content is visible without motion, smooth scrolling is disabled.

## 6. Functional requirements

Priority uses MoSCoW (M = Must, S = Should, C = Could, W = Won't for v1).

### FR-NAV: Navigation
| ID | Requirement | Priority |
| --- | --- | --- |
| FR-NAV-1 | Minimal navbar with FARREL.DEV wordmark linking to home | M |
| FR-NAV-2 | Links: About, Projects, Skills, Contact (section anchors on home, absolute links from other pages) | M |
| FR-NAV-3 | Theme toggle: light, dark, system | M |
| FR-NAV-4 | Language switcher EN / ID, preserves path and hash | M |
| FR-NAV-5 | Accessible mobile menu (focus trap, Escape to close, aria-expanded) | M |
| FR-NAV-6 | Smooth section navigation (Lenis), native jump when reduced motion | M |
| FR-NAV-7 | Active section indicator | S |
| FR-NAV-8 | Skip to content link | M |

### FR-HERO: Hero
| ID | Requirement | Priority |
| --- | --- | --- |
| FR-HERO-1 | Headline SOFTWARE DEVELOPER (alternative FULL-STACK DEVELOPER configurable in data) | M |
| FR-HERO-2 | Supporting description (verbatim from brief, translated for ID) | M |
| FR-HERO-3 | Technology labels (only genuinely used technologies) | M |
| FR-HERO-4 | Availability status driven by profile data | M |
| FR-HERO-5 | Developer identity line (name, role, location placeholder) | M |
| FR-HERO-6 | Featured visual: featured project showcase (fallback: crafted code editor visual until screenshots exist) | M |
| FR-HERO-7 | CTAs: Selected Work (scroll to projects), Contact (scroll to contact) | M |
| FR-HERO-8 | Composition follows the user-provided reference screenshot | M (blocked: screenshot not yet received) |

### FR-ABOUT: About
| ID | Requirement | Priority |
| --- | --- | --- |
| FR-ABOUT-1 | Personal introduction, interests, philosophy, career direction, technical focus | M |
| FR-ABOUT-2 | Natural, specific writing. Owner-approved copy; drafts marked as placeholders | M |
| FR-ABOUT-3 | Resume download link, shown only when public/resume.pdf exists | S |

### FR-SKILL: Technical skills
| ID | Requirement | Priority |
| --- | --- | --- |
| FR-SKILL-1 | Six categories: Languages, Frontend, Backend, Database, Tools, AI and Automation | M |
| FR-SKILL-2 | No proficiency percentages, bars, or star ratings | M |
| FR-SKILL-3 | Each skill can link to the projects where it was used (derived from project data) | C |

### FR-PROJ: Featured projects and case studies
| ID | Requirement | Priority |
| --- | --- | --- |
| FR-PROJ-1 | Four projects: FlowERP-AI, NEXUS AI LABS, BINUS Student Marketplace, Booking Lapangan Olahraga | M |
| FR-PROJ-2 | Project cards on home: name, summary, year, role, stack, cover image | M |
| FR-PROJ-3 | Dynamic route /[lang]/projects/[slug], statically generated | M |
| FR-PROJ-4 | Detail sections: overview, objectives, problem and solution, architecture, features, stack, process, screenshots, challenges and solutions, lessons, links | M |
| FR-PROJ-5 | Previous / next project navigation | M |
| FR-PROJ-6 | Unknown slug returns 404 | M |
| FR-PROJ-7 | Missing data rendered as clearly labeled placeholders, never fabricated metrics | M |
| FR-PROJ-8 | Architecture diagram as accessible inline SVG or image with text alternative | S |
| FR-PROJ-9 | GitHub and live demo links hidden when not available (no dead buttons) | M |

### FR-EXP: Experience and education
| ID | Requirement | Priority |
| --- | --- | --- |
| FR-EXP-1 | Education and academic background | M |
| FR-EXP-2 | Development journey timeline | M |
| FR-EXP-3 | Relevant experience (only real entries; section hidden if empty) | M |
| FR-EXP-4 | Certifications and achievements (only real entries; hidden if empty) | S |

### FR-CONTACT: Contact
| ID | Requirement | Priority |
| --- | --- | --- |
| FR-CONTACT-1 | Email, GitHub, LinkedIn links | M |
| FR-CONTACT-2 | Form fields: name, email, subject, message | M |
| FR-CONTACT-3 | Client validation (React Hook Form + Zod) and identical server validation (shared schema) | M |
| FR-CONTACT-4 | Route Handler POST /api/contact sends email through Resend | M |
| FR-CONTACT-5 | Loading, success, and error states, announced via aria-live | M |
| FR-CONTACT-6 | Spam protection: honeypot field and minimum fill time | M |
| FR-CONTACT-7 | Rate limiting per IP | M |
| FR-CONTACT-8 | Localized validation and error messages | M |
| FR-CONTACT-9 | Professional closing statement | M |

### FR-I18N: Bilingual system
| ID | Requirement | Priority |
| --- | --- | --- |
| FR-I18N-1 | Locales: en (default), id | M |
| FR-I18N-2 | Locale in URL path (/en, /id); root / redirects by Accept-Language | M |
| FR-I18N-3 | Typed dictionaries; Indonesian must satisfy the English dictionary type (compile-time sync) | M |
| FR-I18N-4 | Project and profile content uses typed localized fields | M |
| FR-I18N-5 | Localized metadata, html lang attribute, hreflang alternates | M |
| FR-I18N-6 | Switching preserves current page and section hash | M |
| FR-I18N-7 | Remember last chosen locale (cookie) for future root visits | S |

### FR-THEME: Theme
| ID | Requirement | Priority |
| --- | --- | --- |
| FR-THEME-1 | Light, dark, system (next-themes, class strategy) | M |
| FR-THEME-2 | No flash of incorrect theme on load | M |
| FR-THEME-3 | Smooth color transition on theme change, disabled for reduced motion | S |

### FR-SEO
| ID | Requirement | Priority |
| --- | --- | --- |
| FR-SEO-1 | Per-page title, description, canonical, Open Graph, Twitter card | M |
| FR-SEO-2 | sitemap.xml with both locales and alternates | M |
| FR-SEO-3 | robots.txt | M |
| FR-SEO-4 | JSON-LD: Person on home, CreativeWork/SoftwareSourceCode on project pages | S |
| FR-SEO-5 | Generated Open Graph images | C |

## 7. Non-functional requirements

| ID | Category | Requirement |
| --- | --- | --- |
| NFR-1 | Performance | Server Components by default; client JS limited to interactive islands |
| NFR-2 | Performance | next/image for all raster images; below-the-fold images lazy loaded; explicit dimensions to avoid CLS |
| NFR-3 | Performance | Lighthouse target 95+ on Performance, Accessibility, Best Practices, SEO (target, not guarantee) |
| NFR-4 | Performance | Core Web Vitals target: LCP under 2.5 s, CLS under 0.1, INP under 200 ms on mid-range mobile |
| NFR-5 | Accessibility | WCAG 2.2 AA: contrast 4.5:1 for body text, visible focus, keyboard operable, semantic landmarks |
| NFR-6 | Accessibility | prefers-reduced-motion honored for all motion and smooth scroll |
| NFR-7 | Security | Secrets only in server environment variables; no NEXT_PUBLIC prefix on secrets |
| NFR-8 | Security | All external input validated server-side with Zod; no dangerouslySetInnerHTML with user data |
| NFR-9 | Security | Security headers (CSP-lite, X-Content-Type-Options, Referrer-Policy, frame-ancestors) |
| NFR-10 | Maintainability | Strict TypeScript, ESLint clean, centralized content and tokens, no duplicated styling logic |
| NFR-11 | Responsiveness | 360 px to 1920 px+ without horizontal overflow; tested at 390x844, 768x1024, 1440x900 |
| NFR-12 | Browser support | Latest two versions of Chrome, Edge, Firefox, Safari (desktop and iOS) |
| NFR-13 | Quality | Unit, component, and E2E tests pass in CI before deploy |

## 8. User stories and acceptance criteria

| ID | Story | Acceptance criteria |
| --- | --- | --- |
| US-1 | As a recruiter, I want to see the role and stack immediately so I can judge fit | Hero shows title, intro, and at least four technology labels within the first viewport at 390x844 |
| US-2 | As a recruiter, I want to contact the owner quickly | Contact link visible in nav on all pages; email is a working mailto link |
| US-3 | As an Indonesian visitor, I want to read in Bahasa Indonesia | Switching to ID translates all visible UI and content; URL changes to /id/...; hash preserved |
| US-4 | As an engineer, I want to read how a project was built | Each project page renders all eleven sections or a labeled placeholder for missing data |
| US-5 | As an engineer, I want to see the source code | GitHub button appears when a repository URL exists and opens in a new tab with rel="noopener noreferrer" |
| US-6 | As a visitor, I want to move between projects | Previous and next links exist on every project page and wrap around |
| US-7 | As a founder, I want to send a message | Valid submission returns success state; the owner receives an email |
| US-8 | As a visitor, I want clear feedback on mistakes | Invalid fields show localized messages; first invalid field receives focus |
| US-9 | As the owner, I want protection from spam | Honeypot-filled or too-fast submissions are silently dropped; more than 5 requests per 10 minutes per IP return 429 |
| US-10 | As a keyboard user, I want to use the whole site | All interactive elements reachable by Tab with visible focus; mobile menu traps focus and closes on Escape |
| US-11 | As a motion-sensitive user, I want no animations | With reduced motion enabled, no transform animations run and all content is visible |
| US-12 | As a visitor, I want my theme preference respected | First visit follows OS theme; manual choice persists across reloads without flash |
| US-13 | As a visitor following a broken link, I want guidance | Unknown routes show a localized 404 page with navigation home |

## 9. Feature prioritization (MoSCoW summary)

| Must | Should | Could | Won't (v1) |
| --- | --- | --- | --- |
| Navbar, hero, about, selected works, skills, experience and education, contact, footer | Active section indicator | Generated OG images per project | Blog or CMS |
| Bilingual routing and typed dictionaries | Locale cookie memory | Skill to project cross-links | Database, Express backend |
| Light, dark, system theme | Theme transition | Command palette | Authentication or admin panel |
| Four data-driven case studies with 404 handling | JSON-LD structured data | View Transitions API page transitions | Analytics dashboards |
| Contact form with Zod, Resend, honeypot, rate limit | Architecture diagrams | | Comments, newsletter |
| SEO basics: metadata, sitemap, robots, canonical, hreflang | Resume download | | More than two languages |
| Reduced motion, keyboard access, AA contrast | Security headers | | Distributed rate limiting (Redis), see risks |
| Unit, component, E2E tests; Vercel deploy | | | |

## 10. Scope

In scope for v1: everything marked Must and Should above, eight-phase delivery, documentation set in /docs.

Out of scope for v1: CMS, blog, database, user accounts, analytics beyond Vercel defaults, payment, chat widgets, third language, separate backend service.

## 11. Constraints

- Stack fixed by brief: Next.js App Router, React, TypeScript, Tailwind CSS v4, shadcn/ui, Lucide, Motion, Lenis, next-themes, React Hook Form, Zod, Resend, Vitest, React Testing Library, Playwright, GitHub, Vercel.
- Verified versions on 2026-12-01 via npm registry: next 16.4.6, react 19.3.1, tailwindcss 4.3.5, motion 14.14.0, lenis 1.3.29, next-themes 0.4.6, shadcn 4.23.1, zod 4.6.7, react-hook-form 7.92.0, resend 6.41.0, vitest 5.1.2, @playwright/test 1.65.1, lucide-react 1.84.0.
- Package manager: npm (pnpm is not installed on the development machine).
- No fabricated personal data, metrics, employment, certifications, or achievements.
- Every visible interactive element must have a working purpose.

## 12. Missing information (owner input required)

| # | Item | Needed by | Current handling |
| --- | --- | --- | --- |
| M1 | Design reference screenshot | Phase 2 (hero composition) | Composition derived from written brief; hero finalized after screenshot is received |
| M2 | Full public name and preferred display name | Phase 3 | Provided by owner (Nur Arkan Naka Farrel) in src/data/profile.ts |
| M3 | Location and availability status wording | Phase 3 | Placeholder |
| M4 | Public email, GitHub URL, LinkedIn URL | Phase 3 and 6 | Provided by owner and wired in src/data/profile.ts |
| M5 | Education: institution, program, years | Phase 3 | Placeholder |
| M6 | Experience, certifications, achievements (real only) | Phase 3 | Sections hidden when empty |
| M7 | Per-project details: description, role, year, problem, solution, features, stack, architecture, challenges, lessons, repo URL, demo URL | Phase 5 | Labeled placeholders |
| M8 | Project screenshots (PNG or WebP, at least 1600 px wide) | Phase 3 and 5 | Crafted SVG placeholder visuals |
| M9 | Confirmation that all listed skills were genuinely used | Phase 3 | Listed as provided in brief |
| M10 | Resume PDF | Phase 3 | Resume link hidden |
| M11 | Resend account, API key, verified sending domain | Phase 6 and 8 | Development fallback documented |
| M12 | Custom domain (for example farrel.dev) ownership | Phase 8 | Vercel default domain |
| M13 | Preferred default headline: SOFTWARE DEVELOPER or FULL-STACK DEVELOPER | Phase 3 | SOFTWARE DEVELOPER |

## 13. Success metrics

Product outcomes (measured after launch, no numbers are promised):
- Contact form submissions and email replies initiated from the site.
- Recruiter or interviewer feedback that the portfolio helped the evaluation.
- Case study engagement: share of visits that open at least one project page (via Vercel Web Analytics, if the owner enables it).

Quality gates (measured before launch):
- Lighthouse 95+ target on all four categories for home and one project page, both locales.
- Zero TypeScript errors, zero ESLint errors, all tests passing.
- Zero critical axe accessibility violations.
- Zero broken internal links (checked by Playwright).
- Production build succeeds on Vercel.

## 14. Acceptance criteria (release level)

1. All Must requirements implemented and verified in TESTING.md.
2. Both locales complete; TypeScript enforces dictionary parity.
3. Light and dark themes pass contrast checks for text tokens.
4. Contact form delivers email in production with a verified domain or documented fallback.
5. All routes return correct status codes: 200 for valid pages, 404 for unknown slugs and paths.
6. sitemap.xml, robots.txt, canonical URLs, hreflang, and Open Graph tags validated.
7. Documentation reflects the actual implementation.
