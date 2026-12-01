# FARREL.DEV

Editorial minimalist personal developer portfolio built with Next.js App Router, TypeScript, Tailwind CSS v4, Motion, and Lenis.

## Current Status

- Planning & Documentation: Complete (see `docs/`)
- Phase 1 (Project Foundation): Complete and verified (2026-12-01)
- Phase 2 (Design System & UI Foundation): Complete and verified (2026-12-01)
- Phase 3 (Main Website Development): Complete and verified (2026-12-01)
- Phase 4 (Advanced Animation & Interaction): Complete and verified (2026-12-01)
- Phase 5 (Project Detail & Case Studies): Complete and verified (2026-12-01)
- Phase 6 (Contact Form & Integration): Complete and verified (2026-12-01)
- Phase 7 (Quality Assurance & Optimization): Complete and verified (2026-12-01)
- Phase 8 (Deployment & Launch): Next

## Tech Stack

- Framework: Next.js 16 (App Router) + React 19 + TypeScript (strict)
- Styling: Tailwind CSS v4 + shadcn/ui (configured via `components.json`) + CSS Variables
- Typography: Geist Sans & Geist Mono (`next/font/google`)
- Motion & Scroll: Motion for React + Lenis
- Theme: `next-themes` (Light, Dark, System)
- Icons: Lucide React

## Project Structure

```text
docs/               PRD, Design System, Architecture, Roadmap, Logs, Testing, Deployment
public/             Static assets (project screenshots, icons, optional resume.pdf)
src/
  app/
    [lang]/         Localized routes (/en, /id)
    globals.css     Tailwind v4 setup and global design tokens
    icon.svg        Brand favicon
  components/       Modular UI, layout, section, animation, provider components
  data/             Centralized static portfolio content
  i18n/             Locale configuration and typed dictionaries
  hooks/            Custom React hooks
  lib/              Shared utilities, validation, rate limit, email
  types/            Shared TypeScript domain types
  proxy.ts          Next.js 16 locale detection and redirect proxy
```

## Getting Started

1. Copy `.env.example` to `.env.local` and fill in required values when configuring the contact form.
2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Verification commands:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Documentation

- [Product Requirements Document](docs/PRD.md)
- [Design System](docs/DESIGN-SYSTEM.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Implementation Log](docs/IMPLEMENTATION-LOG.md)
- [Testing](docs/TESTING.md)
- [Deployment](docs/DEPLOYMENT.md)
