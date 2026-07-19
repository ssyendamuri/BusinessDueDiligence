# PRD — Business Due Diligence Pty Ltd (Marketing Site)

## Problem Statement
Award-worthy professional due diligence website for the Australian market. Navy + Gold theme, kinetic motion, one-page marketing site + legal pages. Booking/contact form saves to DB and emails info@businessduediligence.com.au.

## Contact
- Phone: (03) 7065 6335
- Email: info@businessduediligence.com.au
- Address: Melbourne, Victoria, Australia
- ABN: 23 700 179 264
- Note: Director name intentionally NOT displayed.

## Architecture
- Backend: FastAPI + MongoDB. `POST /api/inquiries` (save + Resend email), `GET /api/inquiries`.
- Email: Emergent-managed Resend (EMERGENT_EMAIL_KEY, EMAIL_FROM_NAME, NOTIFY_EMAIL in backend/.env).
- Frontend: React + framer-motion + lenis (smooth scroll) + react-fast-marquee. Fonts: Playfair Display + Manrope.
- Pages: `/` (Home), `/privacy`, `/disclaimer`.

## Implemented (2026-07-17)
- Kinetic hero (masked line reveal + parallax), editorial marquee, numbered About manifesto, 18 service cards, 10 Why-Choose points, 6-step process timeline, 19-item FAQ accordion, contact form (with shadcn Select + validation + success state + toast), footer, scroll-to-top.
- SEO: meta/OG tags + LocalBusiness JSON-LD schema.
- Testing: 100% pass backend (6 pytest) + frontend flows.

## Backlog / Next
- P1: Team/testimonials/case studies section for social proof
- P1: Admin dashboard to view inquiries (currently API-only)
- P2: Blog for SEO, Google Analytics, live chat, sitemap/robots.txt
