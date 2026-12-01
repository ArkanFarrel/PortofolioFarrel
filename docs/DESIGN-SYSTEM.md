# FARREL.DEV: Design System

Direction: editorial minimalist developer portfolio. The page should feel like a printed design annual set in a grotesque typeface, with technical metadata in monospace.

## 1. Principles

1. Type is the image. Headlines carry the composition; decoration is minimal.
2. Asymmetry with discipline. A 12-column grid with deliberate offsets, never random placement.
3. Whitespace is structure. Sections breathe; density is reserved for case study details.
4. Metadata is quiet. Small uppercase monospace labels, increased tracking, secondary color.
5. One accent, used sparingly. Sage marks state (availability, active nav, focus), not decoration.
6. Motion clarifies. Reveals and hovers are short, eased, and fully optional.

Explicitly avoided: dashboard layouts, dominant bento grids, colorful gradients, glassmorphism, heavy shadows, pill-everything rounding, floating decorative UI, fake telemetry, decorative numbering.

## 2. Color tokens

All colors live in src/app/globals.css as CSS variables and are exposed to Tailwind through @theme inline. Components use semantic utilities only (bg-background, text-muted-foreground, border-border). No raw hex values in components.

### 2.1 Brand palette

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| --background | #F3F1E9 | #141414 | Page background |
| --surface (shadcn --card, --muted, --popover) | #FAF9F5 | #1D1D1D | Raised areas, cards, inputs |
| --foreground | #080808 | #F5F3ED | Primary text, primary buttons |
| --muted-foreground | #6E6C65 (see 2.2) | #A5A39C | Secondary text, metadata |
| --border, --input | #D8D5CB | #363636 | Hairlines, dividers, input borders |
| --brand | #8B9B83 | #A4B59B | Accent: status dot, active indicator, focus ring, selection |
| --brand-strong | #5F6F58 | #A4B59B | Accent when used as text on background |

### 2.2 Contrast verification and one adjustment

Measured with the WCAG relative luminance formula on 2026-12-01:

| Pair | Ratio | Result |
| --- | --- | --- |
| #080808 on #F3F1E9 | 17.71 | AAA |
| #77756E on #F3F1E9 (brief value) | 4.08 | Fails AA for body text |
| #6E6C65 on #F3F1E9 (adjusted) | 4.65 | AA |
| #6E6C65 on #FAF9F5 | 4.99 | AA |
| #8B9B83 on #F3F1E9 | 2.61 | Not for text, decorative and UI states only (focus ring meets 3:1 against adjacent color when paired with foreground outline) |
| #080808 on #8B9B83 | 6.78 | AA, black text on sage fills is allowed |
| #5F6F58 on #F3F1E9 | 4.76 | AA, use for sage text |
| #F5F3ED on #141414 | 16.60 | AAA |
| #A5A39C on #141414 | 7.30 | AAA |
| #A5A39C on #1D1D1D | 6.68 | AA |
| #A4B59B on #141414 | 8.48 | AAA |

Decision DS-1: light mode secondary text uses #6E6C65 instead of #77756E. The visual difference is minimal and it satisfies the accessibility requirement in the PRD (NFR-5). The brief value can be restored for large text only (18.66 px bold or 24 px regular and above), where 3:1 is sufficient.

### 2.3 shadcn/ui token mapping

shadcn/ui expects its own variable names. They map onto the brand palette so shadcn primitives inherit the identity without custom overrides.

| shadcn variable | Maps to |
| --- | --- |
| --background, --foreground | brand background, foreground |
| --card, --popover, --muted | surface |
| --card-foreground, --popover-foreground | foreground |
| --muted-foreground | secondary text |
| --primary / --primary-foreground | foreground / background (ink buttons) |
| --secondary / --secondary-foreground | surface / foreground |
| --accent / --accent-foreground | surface / foreground (shadcn hover surface, not the brand accent) |
| --destructive | #B42318 light, #F97066 dark (form errors only) |
| --border, --input | border |
| --ring | brand |

Note: shadcn uses the word accent for hover surfaces. The brand accent is named --brand to avoid confusion.

## 3. Typography

Families, loaded with next/font/google (self-hosted at build, no runtime request to Google):
- Geist Sans: --font-sans. Headlines, body, UI.
- Geist Mono: --font-mono. Metadata, technology labels, code, small uppercase labels.

### 3.1 Scale

| Token | Size | Line height | Tracking | Weight | Use |
| --- | --- | --- | --- | --- | --- |
| --text-display | clamp(3.25rem, 8.8vw, 8.25rem) | 0.94 | -0.04em | 700 | Hero headline only |
| --text-headline | clamp(1.75rem, 3.2vw, 3rem) | 1.08 | -0.03em | 700 | Section titles (h2) |
| --text-title | clamp(1.25rem, 1.8vw, 1.625rem) | 1.15 | -0.02em | 600 | Project names, h3 |
| --text-body | 1.0625rem (17 px) | 1.6 | 0 | 400 | Paragraphs, lists |
| --text-meta | 0.8125rem (13 px) | 1.4 | 0.08em to 0.12em, uppercase, mono | 500 | Metadata, labels, nav |

Rules:
- Body prose max width 65ch.
- No text below 13 px anywhere.
- Below the hero, body text uses three steps only: title, body, meta. Hierarchy otherwise comes from weight, family, and color.
- Uppercase is reserved for monospace metadata and the hero headline.
- Numerals in metadata use tabular-nums.

## 4. Spacing and layout

### 4.1 Spacing scale
Tailwind default 4 px scale. Section rhythm tokens:

| Token | Value | Use |
| --- | --- | --- |
| --space-section | clamp(6rem, 12vw, 11rem) | Vertical padding between major sections |
| --space-block | clamp(2.5rem, 5vw, 4.5rem) | Between blocks within a section |
| --gutter | clamp(1.25rem, 3vw, 2.5rem) | Container side padding and grid gap |

### 4.2 Container
- Max width 1440 px plus gutters, centered.
- Full-bleed escape hatch for hero visual and project imagery.

### 4.3 Editorial grid
- 12 columns on desktop (1024 px+), 8 on tablet, 4 on mobile.
- Utility classes: .editorial-grid, plus Tailwind col-span and col-start for offsets.
- Typical asymmetric splits: 7/5, 8/4, 3/9 with a one-column offset, label column at 3 columns and content at 8 columns starting at column 5.

### 4.4 Breakpoints
Tailwind defaults: sm 640, md 768, lg 1024, xl 1280, 2xl 1536.

## 5. Shape, borders, elevation

| Token | Value |
| --- | --- |
| --radius | 0.375rem (6 px) for buttons and inputs |
| Cards and images | 2 px to 4 px radius, never more than 8 px |
| Border width | 1 px hairlines in --border |
| Shadows | None by default. A single subtle shadow on popovers only |

## 6. Components

All components live in src/components and are documented here as they are built.

### 6.1 UI primitives (src/components/ui)
| Component | Variants | Notes |
| --- | --- | --- |
| Button (shadcn, restyled) | primary (ink), outline (hairline), ghost, link; sizes sm, md, lg, icon | Arrow icon slides 2 px on hover; asChild for links |
| Badge / TechLabel | outline mono | Uppercase mono, hairline border, 6 px radius; for real technologies only |
| Card | plain surface, hairline | Used sparingly; no nested cards |
| Separator | horizontal, vertical | 1 px border color |
| Input, Textarea, Label | default, invalid | Hairline border, focus ring brand, error text in destructive |
| Sheet (mobile nav) | right side | Radix dialog semantics, focus trap |
| Meta | span with mono uppercase tracking | Single source for metadata styling |
| Container, Section, EditorialGrid | layout primitives | Prevent duplicated spacing logic |

### 6.2 Composite components
| Component | Location |
| --- | --- |
| SiteHeader, MobileNav, SiteFooter | components/layout |
| ThemeToggle, LanguageSwitcher | components/layout |
| Hero, About, SelectedWorks, Skills, Journey, Contact | components/sections |
| ProjectCard, ProjectHero, ProjectSection, ProjectNav, ArchitectureDiagram, ScreenshotGallery | components/projects |
| Reveal, StaggerText, SmoothScroll | components/animations |
| ThemeProvider | components/providers |
| ContactForm | components/sections/contact |

## 7. Iconography
Lucide React, stroke width 1.5, size 16 to 20 px, always paired with text or an aria-label. Brand icons for GitHub and LinkedIn are inline SVG components because Lucide no longer ships brand marks.

## 8. Imagery
- Hero visual: featured project showcase in a framed browser mockup. Until real screenshots exist, a crafted code editor composition in SVG and CSS is used.
- Screenshots: WebP or AVIF via next/image, 16:10 ratio for covers, explicit width and height.
- No stock photos, no profile photograph.

## 9. Motion

| Token | Value | Use |
| --- | --- | --- |
| --ease-out-expo | cubic-bezier(0.22, 1, 0.36, 1) | Default easing |
| --duration-fast | 160 ms | Hover, focus, button feedback |
| --duration-base | 240 ms | Small UI transitions |
| --duration-reveal | 700 ms | Section and text reveals |
| Stagger | 60 ms per line or word | Hero headline |

Rules:
- Animate transform, opacity, and clip-path only.
- Never transition: all.
- Content renders visible at rest; reveals start from a small offset (16 to 24 px), not from invisible off-screen positions that break no-JS rendering.
- prefers-reduced-motion: reduce disables transforms, Lenis smooth scroll, and theme cross-fade. Opacity fades may remain under 150 ms or be removed.
- No continuous looping animations except the availability dot, which is static under reduced motion.

## 10. Accessibility rules
- Focus ring: 2 px outline in --ring with 2 px offset on every interactive element.
- Hit areas at least 24 by 24 px (WCAG 2.2 target size), 44 px for primary mobile controls.
- Landmarks: header, nav, main, footer; one h1 per page.
- Language switcher uses hreflang and lang attributes on links.
