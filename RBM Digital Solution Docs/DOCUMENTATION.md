# RBM Digital Solution — Zero-Backend Website Documentation

Prepared for: `contact@rbmdigitalsolution.com`
Brand: RBM Digital Solution
Date: 27 November 2026
Approach: Frontend-only website with no backend code and no database.

---

## 1. Overview

This documentation explains how to build and launch the RBM Digital Solution agency website using a pure frontend Next.js setup.

The website does not need:

- A custom server
- PostgreSQL
- Prisma
- Custom API routes
- Resend
- A CMS database

Instead, the website uses:

- Local files for content
- Web3Forms or Formspree for form delivery
- Calendly for discovery calls
- Vercel for hosting
- Next.js metadata, sitemap, and robots for SEO

This keeps the project simple, fast, and cheap while still supporting lead capture, lead qualification, case studies, and Search Engine Optimization.

---

## 2. Main goal

Build a professional website that:

1. Explains the four core services.
2. Shows proof through case studies.
3. Captures leads through simple forms.
4. Sends form submissions to email.
5. Tracks lead source using hidden fields.
6. Books calls through Calendly.
7. Ranks properly through clean SEO.
8. Stays safe for Upwork proposal use.

---

## 3. Final stack

| Area | Choice | Reason |
| --- | --- | --- |
| Framework | Next.js App Router | Fast React website with strong SEO support |
| Language | TypeScript | Reduces common coding mistakes |
| Styling | Tailwind CSS | Fast and consistent UI styling |
| UI components | shadcn/ui or simple custom components | Clean buttons, cards, forms, and sections |
| Hosting | Vercel | Best fit for Next.js |
| Content storage | Local TypeScript or MDX files | No database needed |
| Forms | Web3Forms or Formspree | Sends form data to email without backend |
| Main email | `contact@rbmdigitalsolution.com` | Used across the website |
| Business email | `contact@rbmdigitalsolution.com` via Zoho Mail | Single domain inbox for inquiries |
| Booking | Calendly | No custom booking API needed |
| SEO | Next.js metadata, sitemap, robots, Search Console | Keeps the site discoverable on Google |

---

## 4. What was removed from the earlier plan

| Earlier item | Replacement |
| --- | --- |
| PostgreSQL | Local content files |
| Prisma | TypeScript content models |
| `/api/leads` | Direct browser-to-Web3Forms submission |
| Resend | Web3Forms or Formspree email delivery |
| Database CRM tags | Hidden form fields plus email inbox |
| Custom booking API | Calendly link |
| Server-side checklist email | Instant download link on form success screen |

---

## 5. Suggested project structure

```text
rbm-digital-solution/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── services/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── work/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── resources/
│   │   └── [slug]/page.tsx
│   ├── process/page.tsx
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   ├── privacy/page.tsx
│   ├── terms/page.tsx
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── ContactForm.tsx
│   ├── ResourceForm.tsx
│   ├── ServiceCard.tsx
│   ├── CaseStudyCard.tsx
│   └── CalendlyButton.tsx
├── data/
│   ├── services.ts
│   ├── case-studies.ts
│   └── resources.ts
├── public/
│   └── downloads/
├── next.config.ts
└── .env.local
```

---

## 6. Local content model

All service, case study, and resource content stays inside the repository.

### `data/services.ts`

```ts
export type Service = {
  slug: string;
  title: string;
  summary: string;
  outcome: string;
  stack: string[];
};

export const services: Service[] = [
  {
    slug: "saas-mvp-development",
    title: "SaaS MVP Development",
    summary: "Fast, focused MVPs for validation and early users.",
    outcome: "Launch a working product without overbuilding.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Vercel"]
  },
  {
    slug: "custom-erp-portals",
    title: "Custom ERP Portals",
    summary: "Role-based internal tools for operations, teams, and approvals.",
    outcome: "Replace spreadsheets and manual workflows with one system.",
    stack: ["Next.js", "RBAC", "REST APIs", "PostgreSQL"]
  },
  {
    slug: "wordpress-to-nextjs-migration",
    title: "WordPress to Next.js Migration",
    summary: "Faster, safer migration with SEO parity and clean redirects.",
    outcome: "Keep rankings while improving speed and maintainability.",
    stack: ["Next.js", "SEO Audits", "Redirects", "Vercel"]
  },
  {
    slug: "ai-api-integration",
    title: "AI/API Integration",
    summary: "Practical AI and third-party API workflows for real business use.",
    outcome: "Automate repetitive work with reliable integrations.",
    stack: ["OpenAI API", "REST APIs", "Webhooks", "Next.js"]
  }
];
```

### `data/case-studies.ts`

```ts
export type CaseStudy = {
  slug: string;
  title: string;
  challenge: string;
  solution: string;
  impact: string;
  proofPoints: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "enterprise-erp-portal",
    title: "Enterprise ERP Portal with RBAC and APIs",
    challenge: "Manual approvals and scattered spreadsheets slowed daily operations.",
    solution: "Built a role-based portal with dashboards, workflow states, and REST APIs.",
    impact: "Reduced manual coordination and gave managers one reliable operating view.",
    proofPoints: ["Role-based access", "Approval workflows", "API integrations"]
  },
  {
    slug: "marketplace-booking-platform",
    title: "Marketplace and Booking Platform",
    challenge: "The client needed a structured way to manage listings and bookings.",
    solution: "Created a clean booking flow, admin controls, and searchable listings.",
    impact: "Improved booking clarity and reduced back-and-forth communication.",
    proofPoints: ["Listing management", "Booking flow", "Admin dashboard"]
  },
  {
    slug: "wordpress-to-nextjs-migration",
    title: "WordPress to Next.js Performance and SEO Migration",
    challenge: "The old WordPress site was slow and had weak technical SEO structure.",
    solution: "Migrated pages, preserved SEO metadata, and added proper redirects.",
    impact: "Improved speed, cleaner indexing, and a more maintainable frontend.",
    proofPoints: ["SEO parity", "Redirect mapping", "Faster page delivery"]
  }
];
```

---

## 7. Form setup

### Email receiving options

Use one of these:

- `contact@rbmdigitalsolution.com` through Zoho Mail.
- No separate personal inbox is needed.

The form endpoint does not need to change when the receiving email changes.

### Form provider options

| Provider | Free limit | Notes |
| --- | --- | --- |
| Web3Forms | 250 submissions/month | Unlimited forms and domains, hCaptcha, honeypot, 30-day dashboard history |
| Formspree | 50 submissions/month | Supports chat alerts on free tier through supported integrations |

Recommended starting choice: Web3Forms.

### Free-tier limits

Free plans do not include:

- File uploads
- Automatic reply emails

So do not add upload fields to the contact form.

Ask visitors to paste links to:

- Their current website
- A Figma file
- A GitHub repo
- A Google Drive document

---

## 8. Environment variable

Create `.env.local` in the project root:

```text
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_access_key_here
```

Add `.env.local` to `.gitignore`.

Do not commit real keys.

---

## 9. Contact form flow

The form runs in the browser and posts directly to Web3Forms.

```tsx
"use client";

export function ContactForm() {
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    const payload = {
      access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
      name: data.get("name"),
      email: data.get("email"),
      servicePillar: data.get("servicePillar"),
      budgetRange: data.get("budgetRange"),
      timeline: data.get("timeline"),
      currentSiteUrl: data.get("currentSiteUrl"),
      sourcePage: "contact",
      subject: "New RBM Digital Solution lead"
    };

    await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    form.reset();
  }

  return <form onSubmit={handleSubmit}>Contact form fields go here.</form>;
}
```

---

## 10. Lead tracking fields

Even without a database, every form should carry useful tracking information.

| Field | Purpose |
| --- | --- |
| `sourcePage` | Shows which page generated the lead |
| `leadMagnet` | Shows which checklist or resource was requested |
| `servicePillar` | Shows which service the visitor needs |
| `budgetRange` | Filters low-budget inquiries |
| `timeline` | Shows urgency |
| `currentSiteUrl` | Gives context before the call |

The Web3Forms dashboard keeps 30 days of history. The email inbox should be treated as the long-term lead record.

---

## 11. Website routes

| Route | Purpose |
| --- | --- |
| `/` | Home page with hero, services, proof, and CTA |
| `/services` | Services overview |
| `/services/saas-mvp-development` | SaaS MVP service page |
| `/services/custom-erp-portals` | ERP and internal portal service page |
| `/services/wordpress-to-nextjs-migration` | Migration service page |
| `/services/ai-api-integration` | AI/API integration service page |
| `/work` | Case studies listing |
| `/work/[slug]` | Individual case study page |
| `/resources/[slug]` | Checklist or short video landing page |
| `/process` | Working process |
| `/about` | About RBM Digital Solution |
| `/contact` | Qualified contact form and Calendly link |
| `/privacy` | Privacy policy |
| `/terms` | Terms and conditions |

---

## 12. Home page content order

1. Outcome-led hero headline.
2. Short positioning line.
3. Primary CTA: “Book a Discovery Call”.
4. Tech stack proof bar.
5. Four service cards.
6. Three featured case studies.
7. Four-step process.
8. Lead magnet or audit CTA.
9. Contact CTA.
10. Footer with email and legal links.

Example hero meaning:

“RBM Digital Solution builds SaaS MVPs, custom ERP portals, WordPress-to-Next.js migrations, and AI/API integrations for teams that need practical, production-ready software.”

---

## 13. Service page structure

Each service page should include:

1. Clear service headline.
2. Who the service is for.
3. Problems solved.
4. What is built.
5. Delivery process.
6. Proof/case study links.
7. pricing or starting offer, if public.
8. CTA to contact or Calendly.

On the WordPress-to-Next.js migration page, include a low-friction offer:

**Pre-Migration SEO Parity Audit**
Example: `$490` or equivalent INR, credited toward the full rebuild if the client proceeds.

---

## 14. Case study rules

Each case study must follow this order:

1. Client Challenge
2. Architecture and Solution
3. Business Impact
4. Context-matched CTA

Good proof points:

- Role-based access control
- REST APIs
- Admin dashboards
- Booking flows
- Redirect mapping
- SEO parity
- Speed improvements
- Manual work reduction

Upwork-safe rules:

- Keep case study pages clean and proof-focused.
- Do not add aggressive external contact popups.
- When sharing in Upwork proposals, tell buyers to reply on Upwork before contract.
- Do not push pre-contract Upwork leads to an external contact form.

---

## 15. Lead magnets

Use different resources for different visitor stages.

| Stage | Resource idea |
| --- | --- |
| Early research | SaaS MVP Checklist |
| Comparing options | WordPress-to-Next.js Migration Checklist |
| High intent | SEO Parity Audit or Migration Readiness Audit |

Resource form fields:

- Name
- Email
- Role

Hidden fields:

- `leadMagnet`
- `sourcePage`

Store downloadable files in `public/downloads/` or link to Notion/Google Drive.

Show the download link immediately after form submission.

---

## 16. Build roadmap

| Timeline | Work |
| --- | --- |
| Day 1 | Set up Web3Forms, access key, receiving inbox, spam protection |
| Days 2–4 | Create local data files, core routes, service pages, case studies |
| Days 5–8 | Build frontend forms, hidden tracking fields, checklist delivery, Calendly CTA |
| Days 9–12 | Deploy to Vercel, complete SEO setup, test forms, submit sitemap |
| Launch day | Verify domain in Search Console and inspect key URLs |

---

## 17. Vercel deployment

### Recommended: standard Next.js deployment

Use normal Next.js hosting on Vercel.

Do not use static export unless required.

Benefits:

- `next/image` optimization works.
- `next.config` redirects work.
- `app/sitemap.ts` works.
- `app/robots.ts` works.
- Dynamic pages can still be pre-rendered.

Add `generateStaticParams()` for dynamic pages:

```ts
export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug
  }));
}
```

Use the same pattern for `/work/[slug]` and `/resources/[slug]`.

### Alternative: static export

Use `output: "export"` only if you need portable static HTML files.

Static export limitations:

- Images need `images: { unoptimized: true }`.
- Redirects in `next.config` are ignored.
- `cacheComponents` must remain off.
- `sitemap.ts` and `robots.ts` need static settings.

For `sitemap.ts` and `robots.ts` under static export:

```ts
export const dynamic = "force-static";
```

---

## 18. SEO requirements

### Root layout

In `app/layout.tsx`, set:

- `metadataBase`
- `title.template`
- Default description
- Open Graph metadata

### Dynamic routes

Use `generateMetadata()` for:

- `/services/[slug]`
- `/work/[slug]`
- `/resources/[slug]`

Each page should have:

- Unique title
- Unique description
- Self-referencing canonical URL

### Sitemap

In `app/sitemap.ts`:

- Include only indexable public pages.
- Use accurate `lastModified` values.
- Do not use `new Date()` for every URL.
- Do not include `/api/`, `/thank-you`, admin pages, or noindex pages.

### Robots

In `app/robots.ts`:

- Allow `/`
- Disallow `/api/`
- Disallow `/admin/`
- Disallow `/dashboard/`
- Disallow `/auth/`
- Disallow `/thank-you` if it is not meant for indexing

### Search Console

After launch:

1. Verify the domain property.
2. Submit `/sitemap.xml` once.
3. Inspect `/`.
4. Inspect all four service pages.
5. Confirm `200 OK`.
6. Confirm no unintended `noindex`.

---

## 19. Launch checklist

Before launch:

- Domain is connected to Vercel.
- Gmail or Zoho inbox receives test form submissions.
- Web3Forms spam protection is enabled.
- Hidden tracking fields appear in test submissions.
- Calendly link works.
- Checklists open correctly after form submission.
- All service pages have titles and descriptions.
- All case study pages have canonical URLs.
- Sitemap contains only public pages.
- Robots blocks private paths.
- Upwork case study pages have no aggressive external contact popups.
- Privacy and terms pages are live.
- Search Console is verified.
- `/sitemap.xml` is submitted.

---

## 20. Future upgrades

Move to a backend and database only when needed.

Upgrade triggers:

- More than 250 form submissions per month.
- Need long-term CRM-style lead history.
- Need user accounts or client dashboards.
- Need file uploads.
- Need automatic reply emails.
- Need payments inside the website.
- Need stored analytics beyond form provider limits.

Until then, the zero-backend setup is enough for a clean, credible, lead-generating agency website.
