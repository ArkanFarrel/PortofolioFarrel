# FARREL.DEV: Deployment and Environment Guide

This document describes environment variables, local development setup, and Vercel deployment configuration. Production deployment executes only in Phase 8 after QA sign-off and explicit owner confirmation.

## 1. Environment Variables

Create `.env.local` locally (never committed to Git). See `.env.example` once created in Phase 1/6.

| Variable | Scope | Required | Description |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public | Yes (prod) | Canonical site URL, e.g. `https://farrel.dev` (defaults to `http://localhost:3000` locally) |
| `RESEND_API_KEY` | Server only | Yes (prod) | API key from Resend dashboard for sending contact emails |
| `CONTACT_TO_EMAIL` | Server only | Yes (prod) | Owner destination inbox for contact form submissions |
| `CONTACT_FROM_EMAIL` | Server only | Yes (prod) | Verified sender address in Resend, e.g. `portfolio@farrel.dev` |

Security rule: Never prefix `RESEND_API_KEY` or private contact configuration with `NEXT_PUBLIC_`.

## 2. Deployment Target

- Repository host: GitHub
- Hosting platform: Vercel (Next.js App Router native integration)
- Node.js runtime: 22.x
- Build command: `npm run build`
- Install command: `npm ci`

## 3. Pre-Launch Checklist (Phase 8)

- [ ] All Phase 7 tests and audits passing
- [ ] Environment variables configured in Vercel Project Settings (Production and Preview)
- [ ] Sending domain verified in Resend (SPF / DKIM DNS records)
- [ ] Custom domain attached and HTTPS certificate active (if available)
- [ ] `https://<domain>/sitemap.xml` and `https://<domain>/robots.txt` verified
- [ ] Open Graph previews tested for `/en` and `/id`
- [ ] Live contact form tested end-to-end

## 4. Rate Limiter Upgrade Path

v1 uses an in-memory sliding-window limiter behind the `RateLimiter` interface in `src/lib/rate-limit.ts`. On Vercel serverless functions, memory is isolated per warm instance. If traffic or abuse grows, implement an Upstash Redis adapter matching the same interface without modifying `src/app/api/contact/route.ts`.
