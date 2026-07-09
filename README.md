# Anowara Medical Services — Website

A production marketing site for Anowara Medical Services, a specialist cytology
and pathology diagnostic center in Dhanmondi, Dhaka (established 1997).

Built with Next.js (App Router) + TypeScript, Tailwind CSS, and Framer Motion.
The site is fully static/SSG — no backend is required to run it.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build    # production build (SSG)
npm run start    # serve the production build
npm run lint     # ESLint
```

## Project structure

- `src/app` — routes (App Router): `/`, `/about`, `/services`, `/services/[slug]`, `/contact`
- `src/components/layout` — header, mobile drawer, sticky mobile action bar, footer
- `src/components/home` — homepage section components
- `src/components/ui` — shared primitives (Button, Section, Reveal/motion wrappers, ServiceCard, etc.)
- `src/components/forms/AppointmentForm.tsx` — the appointment request form
- `src/lib/business.ts` — **single source of truth** for all real business content
  (name, address, hours, phones, services, consultant, directors)
- `src/lib/appointment.ts` — the appointment submission seam (see below)

## Content placeholders the client must supply

Search the codebase for `{{` or `TODO` to find every placeholder. Notably, in
`src/lib/business.ts`:

- `directors` — real names, titles and photos for the Executive Director and
  Directors (the old site used a placeholder "xyz"; none were invented here).
- `social.facebook` — a real, current Facebook page URL. The footer renders a
  disabled icon until this is filled in.
- `reportPortalUrl` — set this if the client has an online report-check portal.
- The Chief Consultant's photo (`src/components/home/ConsultantHighlight.tsx`
  and `src/app/about/page.tsx`) and extended academic credentials on the About
  page are also marked as pending.
- `business.address.geo` is an approximate map pin for Dhanmondi Road 2 —
  confirm the exact coordinates before launch.

## Appointment form → automation seam

The appointment form (`src/components/forms/AppointmentForm.tsx`) is static for
this build. On submit it calls a single handler:

```ts
// src/lib/appointment.ts
export async function submitAppointment(payload: AppointmentPayload): Promise<AppointmentResult>
```

All form logic funnels through this one function and one payload shape. To
wire it up to a real backend later (e.g. an n8n webhook), replace the body of
`submitAppointment` with a `fetch()` call — no other component needs to
change. Until then, every submission shows a success state with a pre-filled
WhatsApp deep link and a `tel:` fallback, so no lead is lost.

## Design system

Tokens live in `src/app/globals.css` (`@theme`): a clinical teal-blue
`primary` scale, a warm `accent` scale used sparingly for CTAs, and a deep
`ink` neutral scale for text (never pure black). Headings use Lora (serif),
body text uses Inter — both loaded via `next/font`.

## SEO & accessibility

- Per-page metadata + Open Graph tags (`src/app/layout.tsx` and each page's
  `generateMetadata`/`metadata` export).
- `MedicalClinic` JSON-LD structured data (`src/components/JsonLd.tsx`).
- `sitemap.xml` and `robots.txt` are generated (`src/app/sitemap.ts`,
  `src/app/robots.ts`).
- Skip-to-content link, labeled form fields with error messaging, visible
  focus states, and `prefers-reduced-motion` support are built in.
