# RBM Digital Solution — Phase-by-Phase Website Roadmap

Goal: build and launch a professional agency website with **zero backend code and zero database**, while keeping lead tracking, SEO quality, and Upwork-safe portfolio pages.

Total planned build time: **14 days**.
Post-launch monitoring: **first 30 days**.

---

## 1. Analysis before building

### Business analysis

RBM Digital Solution needs a website that sells trust, not just information.

The site must do four jobs:

1. Explain the services clearly.
2. Show proof through real case studies.
3. Capture qualified leads.
4. Support Google indexing from day one.

### Technical analysis

The simplest safe setup is:

- Next.js App Router for pages and SEO.
- Local TypeScript or MDX files for content.
- Web3Forms or Formspree for form delivery.
- Calendly for discovery calls.
- Vercel for hosting.
- Gmail first, Zoho business email later.

### Why no backend is acceptable

This website does not need user accounts, payments, dashboards, or complex workflows.

The content is mostly static:

- Four service pages
- Three case studies
- A few resource/checklist pages
- Contact and legal pages

So a database would add cost and complexity without much benefit.

### Main risks

| Risk | Control |
| --- | --- |
| Leads getting lost | Send every form to email and use hidden source fields |
| Form spam | Web3Forms hCaptcha and honeypot |
| Free-tier limits | Track submission count weekly |
| Weak SEO | Canonical URLs, sitemap, robots, metadata, Search Console |
| Upwork circumvention | No aggressive contact popups on portfolio pages; tell buyers to reply on Upwork before contract |
| Broken deployment | Deploy a skeleton early and test production builds |
| Fake SEO dates | Use real `lastModified` dates in the sitemap |

### Success definition

The website is successful when:

- All pages load fast on Vercel.
- Forms reach `contact@rbmdigitalsolution.com`.
- Each form shows source page, service, budget, and timeline.
- Google can crawl and index the public pages.
- Case studies can be shared safely in Upwork proposals.
- Leads can book a call through Calendly.
- No backend or database is needed.

---

## 2. Phase map

| Phase | Focus | Days | Main output |
| --- | --- | --- | --- |
| Phase 0 | Final analysis and decisions | Day 0 | Locked scope and page list |
| Phase 1 | Email and form foundation | Day 1 | Working form endpoint |
| Phase 2 | Next.js project setup | Day 2 | Deployed skeleton |
| Phase 3 | Local content architecture | Days 3–4 | Service and case study data files |
| Phase 4 | Design system and layout | Days 5–6 | Header, footer, buttons, cards |
| Phase 5 | Core page build | Days 7–8 | All public routes live |
| Phase 6 | Lead capture and funnels | Days 9–10 | Forms, hidden fields, Calendly |
| Phase 7 | Technical SEO | Day 11 | Metadata, sitemap, robots |
| Phase 8 | QA and compliance | Day 12 | Tested and fixed site |
| Phase 9 | Domain and launch | Day 13 | Live website |
| Phase 10 | Post-launch monitoring | Days 14–44 | 30-day review and improvements |

---

## 3. Phase 0: Final analysis and decisions

**Purpose:** freeze decisions before writing code.

### Tasks

- Confirm brand name: RBM Digital Solution.
- Confirm receiving inbox: use `contact@rbmdigitalsolution.com`.
- Decide form provider: Web3Forms first, Formspree as backup.
- Decide booking tool: Calendly.
- Decide deployment mode: standard Next.js on Vercel, not static export.
- Lock the four service pillars.
- Lock the three case studies.
- Lock the page list.
- Decide that there will be no uploads and no autoresponders on the free tier.

### Locked service pillars

1. SaaS MVP Development
2. Custom ERP Portals
3. WordPress to Next.js Migration
4. AI/API Integration

### Locked page list

- `/`
- `/services`
- `/services/[slug]`
- `/work`
- `/work/[slug]`
- `/resources/[slug]`
- `/process`
- `/about`
- `/contact`
- `/privacy`
- `/terms`

### Done when

- Scope is fixed.
- No backend/database is planned.
- Page list is approved.
- Form provider is selected.

---

## 4. Phase 1: Email and form foundation

**Purpose:** make sure leads can arrive before the site is built.

### Tasks

- Use Gmail now, or create Zoho inbox if the domain is ready.
- Create a Web3Forms access key.
- Add Web3Forms to `.env.local`.
- Enable spam protection.
- Enable honeypot.
- Define hidden field names.
- Send two test submissions.
- Confirm both emails arrive.
- Confirm hidden fields appear in the submission.

### Hidden fields to define

- `sourcePage`
- `leadMagnet`
- `servicePillar`
- `budgetRange`
- `timeline`
- `currentSiteUrl`

### Rules

- Do not add file uploads.
- Ask users to paste website, Figma, GitHub, or Drive links.
- Treat the email inbox as the long-term record.
- Treat the Web3Forms dashboard as short-term history.

### Done when

- A test form reaches the chosen inbox.
- Hidden fields are visible.
- Spam protection is active.
- Access key is stored safely and not committed.

---

## 5. Phase 2: Next.js project setup

**Purpose:** create the technical skeleton and deploy it early.

### Tasks

- Create a Next.js App Router project.
- Use TypeScript.
- Use Tailwind CSS.
- Add the folder structure.
- Create basic `layout.tsx`.
- Create placeholder home page.
- Connect the repo to Vercel.
- Deploy a test version.
- Confirm the Vercel preview URL works.

### Folder structure to create

- `app/`
- `components/`
- `data/`
- `public/downloads/`

### Rules

- Do not build full design yet.
- Do not add a backend.
- Do not add API routes.
- Do not add a database.
- Do not use static export yet.

### Done when

- The skeleton is deployed on Vercel.
- The preview URL loads without errors.
- Future changes can be deployed through Git.

---

## 6. Phase 3: Local content architecture

**Purpose:** write all content as local files.

### Tasks

- Create `data/services.ts`.
- Create `data/case-studies.ts`.
- Create `data/resources.ts`.
- Add typed content models.
- Write final service copy.
- Write three full case studies.
- Write resource titles and descriptions.
- Add downloadable checklist files to `public/downloads/`.
- Remove placeholder text.

### Content rules

Service pages should explain:

- Who it is for
- What problem it solves
- What is delivered
- How the work happens
- What proof exists
- What the next step is

Case studies should follow:

1. Client Challenge
2. Architecture and Solution
3. Business Impact
4. Context-matched CTA

### Done when

- All four services are written.
- All three case studies are written.
- All resource landing pages have real titles and descriptions.
- No dummy content remains.

---

## 7. Phase 4: Design system and layout

**Purpose:** create reusable UI pieces before building pages.

### Tasks

- Build header navigation.
- Build footer.
- Build button component.
- Build service card component.
- Build case study card component.
- Build section heading component.
- Build CTA section component.
- Build badge or tech stack component.
- Make everything responsive.
- Check mobile spacing.

### Design direction

- Clean agency style.
- Dark or neutral professional palette.
- Strong typography.
- Plenty of white space.
- Simple cards and borders.
- Minimal animation.
- No heavy visual effects.

### Rules

- Clarity is more important than decoration.
- Case study pages must stay proof-focused.
- No aggressive popups.
- No fake testimonials.
- No fake client logos.

### Done when

- Shared components render correctly.
- Header and footer work on all screen sizes.
- Visual style is consistent.

---

## 8. Phase 5: Core page build

**Purpose:** build all public pages with real content.

### Tasks

- Build home page.
- Build `/services`.
- Build `/services/[slug]` using local service data.
- Build `/work`.
- Build `/work/[slug]` using local case study data.
- Build `/resources/[slug]`.
- Build `/process`.
- Build `/about`.
- Build `/privacy`.
- Build `/terms`.
- Add `generateStaticParams()` for dynamic routes.
- Add internal links between related pages.

### Home page order

1. Hero headline
2. Short agency positioning
3. Primary CTA to contact or Calendly
4. Tech stack proof bar
5. Four service cards
6. Three featured case studies
7. Four-step process
8. Resource or audit CTA
9. Contact CTA
10. Footer

### Service page order

1. Service headline
2. Who it is for
3. Problem statement
4. What is built
5. Delivery process
6. Proof links
7. Starting offer or CTA
8. Contact link

### Case study page order

1. Client Challenge
2. Architecture and Solution
3. Business Impact
4. Proof points
5. Next step CTA

### Done when

- Every route loads with real content.
- Dynamic pages generate correctly.
- Navigation works.
- No broken links remain.

---

## 9. Phase 6: Lead capture and funnels

**Purpose:** connect forms, qualification, downloads, and booking.

### Tasks

- Build `ContactForm.tsx`.
- Build `ResourceForm.tsx`.
- Connect forms to Web3Forms.
- Add hidden tracking fields.
- Add qualification fields to `/contact`.
- Add short fields to resource forms.
- Add success state.
- Reveal download link after submission.
- Add Calendly link or embed.
- Test spam fields.

### Contact form fields

- Name
- Email
- Service Pillar
- Budget Range
- Timeline
- Current Site URL
- Message

### Resource form fields

- Name
- Email
- Role
- Hidden `leadMagnet`
- Hidden `sourcePage`

### Lead flow

1. Visitor fills a form.
2. Browser sends data directly to Web3Forms.
3. Web3Forms sends the lead to email.
4. Email shows source and qualification fields.
5. Visitor sees success message.
6. Visitor gets download link or Calendly CTA.

### Upwork rule

Case study pages should not push external contact before contract.

If case studies are shared in Upwork proposals, the buyer should be told to reply on Upwork.

### Done when

- Contact form works.
- Resource form works.
- Hidden fields arrive in email.
- Download link opens.
- Calendly link works.
- Upwork-safe rules are respected.

---

## 10. Phase 7: Technical SEO

**Purpose:** make the site easy for Google to crawl, understand, and index.

### Tasks

- Set `metadataBase` in `app/layout.tsx`.
- Set `title.template`.
- Add default description.
- Add `generateMetadata()` to dynamic routes.
- Add self-referencing canonical URLs.
- Build `app/sitemap.ts`.
- Build `app/robots.ts`.
- Add structured data for Organization.
- Add BreadcrumbList where useful.
- Add RSS only after articles exist.
- Check that no private pages are included in the sitemap.

### Sitemap rules

Include:

- Home
- Services
- Four service pages
- Work
- Three case studies
- Resource pages
- Process
- About
- Contact
- Privacy
- Terms

Exclude:

- `/api/`
- `/admin/`
- `/dashboard/`
- `/auth/`
- `/thank-you`
- noindex pages

### Robots rules

Allow:

- `/`

Disallow:

- `/api/`
- `/admin/`
- `/dashboard/`
- `/auth/`
- `/thank-you`

### SEO quality rules

- Use real `lastModified` values.
- Do not use `new Date()` for every URL.
- Do not leave duplicate titles.
- Do not missing canonical tags on dynamic pages.
- Do not block CSS or JS files.

### Done when

- All pages have unique titles and descriptions.
- Sitemap is clean.
- Robots file is clean.
- Structured data matches visible content.
- No private route is indexable.

---

## 11. Phase 8: QA and compliance

**Purpose:** test everything before launch.

### Functional QA

- Test all navigation links.
- Test all buttons.
- Test all forms.
- Test all Calendly links.
- Test all download links.
- Test mobile menu.
- Test desktop and mobile layouts.
- Test page speed.
- Test production build.

### SEO QA

- Check page titles.
- Check meta descriptions.
- Check canonical URLs.
- Check sitemap output.
- Check robots output.
- Check no accidental `noindex`.
- Check image alt text.

### Lead QA

- Submit contact form.
- Submit resource form.
- Confirm email delivery.
- Confirm hidden fields.
- Confirm success message.
- Confirm download link.

### Upwork QA

- Open case study pages.
- Confirm no aggressive contact popups.
- Confirm pages are suitable for proposal links.
- Confirm buyers are told to reply on Upwork before contract.

### Done when

- No broken links.
- No failed forms.
- No missing metadata.
- No Upwork compliance issue.
- Production build passes.

---

## 12. Phase 9: Domain and launch

**Purpose:** put the site live and make it discoverable.

### Tasks

- Buy or connect the final domain if ready.
- Point domain DNS to Vercel.
- Confirm HTTPS works.
- Verify domain in Google Search Console.
- Submit `/sitemap.xml`.
- Inspect `/`.
- Inspect four service pages.
- Confirm pages return `200 OK`.
- Confirm pages are not marked `noindex`.
- Send one final live test form.

### If no custom domain is ready

Launch on the Vercel URL first.

Later, add the custom domain without changing the website content or form provider.

### Done when

- Website is live.
- Domain works, or Vercel URL works.
- Search Console is verified.
- Sitemap is submitted.
- Live form works.

---

## 13. Phase 10: Post-launch monitoring

**Purpose:** protect lead flow and improve after real usage.

### Daily checks for first 7 days

- Check form delivery.
- Check spam submissions.
- Check broken links.
- Check Search Console messages.
- Check analytics if installed.

### Weekly checks for first 30 days

- Count form submissions.
- Review hidden source fields.
- See which pages generate leads.
- Fix weak copy.
- Improve case study pages.
- Add internal links to high-traffic pages.
- Check sitemap errors.

### 30-day decision point

Decide whether to keep the zero-backend setup or upgrade.

Keep it if:

- Forms remain under free limits.
- Email tracking is enough.
- Content changes are manageable.
- No user accounts are needed.

Upgrade only if:

- Lead volume exceeds free limits.
- Long-term CRM history is required.
- File uploads are required.
- Automatic replies are required.
- Client dashboards are required.
- Payments are required inside the website.

### Done when

- 30-day review is complete.
- Lead sources are understood.
- Next improvements are selected.

---

## 14. Phase gates

Do not move to the next phase until the current phase is complete.

| Gate | Required before moving forward |
| --- | --- |
| After Phase 0 | Scope and page list are locked |
| After Phase 1 | Test lead reaches email with hidden fields |
| After Phase 2 | Skeleton deploys successfully |
| After Phase 3 | All content is written |
| After Phase 4 | Shared UI components work |
| After Phase 5 | All routes load with real content |
| After Phase 6 | Forms, downloads, and Calendly work |
| After Phase 7 | SEO files and metadata are complete |
| After Phase 8 | QA checklist passes |
| After Phase 9 | Site is live and Search Console is verified |

---

## 15. What not to build now

Do not spend time on these yet:

- Custom backend
- PostgreSQL
- Prisma
- Resend
- Custom API routes
- User login
- Client dashboard
- Payment system
- Complex animations
- Heavy animation libraries
- Fake testimonials
- Fake logos
- Multiple calendar tools
- File upload forms
- Blog before core service pages are complete

These can wait until the website has real traffic and real leads.

---

## 16. Final execution order

Start in this order:

1. Freeze decisions.
2. Set up email and forms.
3. Create Next.js project.
4. Deploy skeleton.
5. Write local content.
6. Build shared components.
7. Build all pages.
8. Connect forms and Calendly.
9. Add SEO.
10. Test everything.
11. Launch.
12. Monitor for 30 days.

The strongest version of the site is not the one with the most effects.
It is the one with clear services, real proof, working forms, clean SEO, and fast pages.
