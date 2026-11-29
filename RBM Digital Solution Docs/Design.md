---
colors:
  background: "#F8FAFC"
  surface: "#FFFFFF"
  surface-subtle: "#F1F5F9"
  surface-dark: "#0F172A"
  text-primary: "#0F172A"
  text-secondary: "#475569"
  text-muted: "#64748B"
  text-on-dark: "#F8FAFC"
  accent: "#2563EB"
  accent-hover: "#1D4ED8"
  accent-soft: "#EFF6FF"
  border: "#E2E8F0"
  border-strong: "#CBD5E1"
  success: "#059669"
  warning: "#D97706"
  destructive: "#DC2626"
typography:
  font-sans: "Plus Jakarta Sans, Inter, system-ui, sans-serif"
  font-mono: "JetBrains Mono, ui-monospace, monospace"
  headline-display:
    size: "48px"
    lineHeight: "1.1"
    weight: "700"
    letterSpacing: "-0.025em"
  headline-lg:
    size: "36px"
    lineHeight: "1.18"
    weight: "700"
    letterSpacing: "-0.02em"
  headline-md:
    size: "24px"
    lineHeight: "1.3"
    weight: "600"
  body-lg:
    size: "18px"
    lineHeight: "1.6"
    weight: "400"
  body-md:
    size: "16px"
    lineHeight: "1.6"
    weight: "400"
  body-sm:
    size: "14px"
    lineHeight: "1.5"
    weight: "400"
  label-sm:
    size: "12px"
    lineHeight: "1.4"
    weight: "600"
spacing:
  base: "16px"
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "48px"
  section-y: "80px"
  container-max: "1200px"
  gutter: "24px"
rounded:
  none: "0px"
  sm: "6px"
  md: "8px"
  lg: "12px"
  full: "9999px"
motion:
  state-change:
    duration: "150ms"
    delay: "0ms"
    timingFunction: "ease-out"
---

# RBM Digital Solution — UI Design Specification

## Overview

RBM Digital Solution is an engineering-led Next.js, PERN, and AI integration agency. The UI must project technical precision, speed, and reliability—resembling modern developer tooling (Stripe, Linear, Vercel docs) rather than a generic marketing template. Use a crisp light-first canvas (`{colors.background}`) with high-contrast slate typography (`{colors.text-primary}`) and restrained cobalt blue (`{colors.accent}`) strictly for primary actions and interactive focus.

## Colors

- Page canvas uses `{colors.background}`; cards and elevated panels sit on `{colors.surface}` separated by `{colors.border}`.
- Reserve `{colors.surface-dark}` for a single high-contrast technical proof band, architecture diagram frame, or final CTA banner—never make the entire site dark-mode by default.
- Use `{colors.accent}` only for the primary CTA button, active navigation indicators, and focus rings. Never use rainbow gradients or multiple competing accent hues.
- Maintain WCAG AA contrast (`>= 4.5:1`) for all body and label text.

## Typography

- Use `{typography.font-sans}` for headings and body copy; use `{typography.font-mono}` strictly for tech stack tags (`Next.js`, `PostgreSQL`, `Prisma`), API metrics, code snippets, and eyebrow labels.
- Never write body paragraphs wider than `65ch`.
- Long case study or service titles must wrap cleanly on 375px mobile viewports without overflowing or clipping.
- Use at most two font weights (`400` and `600`/`700`) per section.

## Layout

- Max content container width is `1200px` centered with `24px` horizontal padding on desktop and `16px` on mobile.
- Vertical section spacing is `80px` desktop / `56px` mobile so sections breathe clearly.
- **Sticky Header:** Single-row navbar (`64px` height), logo left, 5 links max (`Services`, `Work`, `Process`, `Resources`, `About`), and one sticky primary CTA button (`Book Audit` or `Start a Project`) on the right.
- **Home Hero:** Left column holds eyebrow, outcome-led H1, 2-line subheadline stating who we help, **1 primary CTA** + **1 lower-commitment secondary CTA** (`View Case Studies`). Right column displays an authentic UI/architecture preview card (database schema, Core Web Vitals score, or system dashboard)—never stock office photos.
- **Objection-Handling Flow:** Place tech stack logos and proof metrics immediately below the hero; place relevant case study snippets directly beside service claims; show the 4-step post-signing onboarding timeline right above the `/contact` form.
- **Grid Discipline:** Use equal-height card grids (`grid-cols-1 md:grid-cols-2` for the 4 service pillars; `grid-cols-1 md:grid-cols-3` for the 3 flagship case studies).

## Elevation & Depth

- Default cards are flat on `{colors.surface}` with a crisp `1px solid {colors.border}` and zero drop shadow.
- Only dropdown menus, popovers, and the sticky scrolled header receive a subtle shadow (`0 8px 24px rgba(15, 23, 42, 0.08)`).
- Never use glassmorphism (`backdrop-blur` frosted cards over busy blobs) or glowing neon borders.

## Shapes

- Buttons, inputs, and selects: `8px` radius (`{rounded.md}`).
- Service cards, case study cards, and diagram containers: `12px` radius (`{rounded.lg}`).
- Tech stack pills and status badges: `6px` (`{rounded.sm}`) or `{rounded.full}`—never mix pill buttons with rectangular buttons in the same button row.

## Components

- **Tech Stack:** Build exclusively with Next.js App Router, Tailwind CSS, and `shadcn/ui` primitives.
- **Buttons:** One solid `{colors.accent}` primary button per screen section; secondary actions use an outline style (`1px solid {colors.border-strong}`, `{colors.surface}` background). Never place two solid primary buttons side-by-side.
- **Case Study Page (`/work/[slug]`):**
  1. Outcome-led headline + industry/stack metadata.
  2. Three isolated KPI callout boxes directly under the hero (Business Growth, Operational Efficiency, Technical/Speed Metric).
  3. Sticky/anchored "In this case study" section jump links.
  4. Structured narrative: Challenge -> Migration/Technical Risk Handled -> Architecture & Solution -> Measurable Impact -> Context-matched CTA.
  5. Keep `/work/[slug]` clean and free of intrusive contact popups so links remain Upwork-safe.
- **Forms:**
  - Resource/Checklist pages (`/resources/[slug]`): maximum 3–4 fields (`Name`, `Work Email`, `Role`).
  - `/contact` intake form: 4–5 clear fields (`Name`, `Work Email`, `Service Needed`, `Budget Range`, `Project URL / Brief`) with inline live validation, single-column layout on mobile, and a secondary Calendly link beside it.

## Do's and Don'ts

- **Do** show real system metrics, architectural diagrams, and before/after benchmarks.
- **Do** keep navigation scannable with short labels and clear visual hierarchy.
- **Do** make sure every primary CTA button across all pages uses the exact same `{colors.accent}` styling.
- **Don't** use stock photos of people shaking hands, pointing at laptops, or abstract 3D blobs.
- **Don't** use gradient backgrounds on buttons, rainbow text gradients, or excessive hover bounce/scale animations.
- **Don't** center-align long body paragraphs, feature descriptions, or table cells.
- **Don't** render autoplay background videos that hurt Core Web Vitals.
- **Don't** build 8-field contact forms or hide pricing/engagement expectations until the bottom of the page.
