export type ServiceFaq = {
  question: string;
  answer: string;
};

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  seoTitle?: string;
  seoDescription?: string;
  summary: string;
  outcome: string;
  audience: string[];
  deliverables: string[];
  process: string[];
  stack: string[];
  faqs?: ServiceFaq[];
  proofSlugs: string[];
  lastModified: string;
};

export const services: Service[] = [
  {
    slug: "saas-mvp-development",
    title: "SaaS MVP Development",
    shortTitle: "SaaS MVPs",
    seoTitle: "SaaS MVP Development Agency",
    seoDescription:
      "Launch a focused SaaS MVP with core product flows, backend APIs, database model, and deployment built for real users. Clear scope and weekly previews.",
    summary:
      "Launch a focused SaaS MVP with the core product flows, backend APIs, and database model built for real users, not a demo.",
    outcome: "A working product, a clean codebase, and a clear next release.",
    audience: [
      "Founders validating a new idea",
      "Teams replacing spreadsheets and manual workflows",
      "Operators who need an internal tool quickly",
      "Products that need a reliable data layer from day one",
    ],
    deliverables: [
      "Scope and architecture plan",
      "Core product flows and dashboard",
      "Authentication and role-based access",
      "PostgreSQL or Supabase schema with migrations",
      "REST API contracts and error handling",
      "Database indexes and query plan for key views",
      "Production deployment and handover",
    ],
    process: [
      "Define the risky assumptions and the smallest useful release.",
      "Design the data model, API boundaries, and main user journeys.",
      "Build in short weekly increments with working previews.",
      "Launch, measure usage, and plan the next iteration.",
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "Supabase", "REST APIs", "Vercel"],
    faqs: [
      {
        question: "How long does a SaaS MVP take?",
        answer:
          "Most focused MVPs take 4–8 weeks. The exact timeline depends on roles, integrations, and approval flows. You get a written first-release plan before build starts, and the estimate changes only when the scope changes.",
      },
      {
        question: "How much does SaaS MVP development cost?",
        answer:
          "Pricing follows the agreed scope. After a short discovery call, you get a written breakdown of the first release, assumptions, and out-of-scope items before work starts. No open-ended monthly estimate.",
      },
      {
        question: "What is included in the first SaaS MVP?",
        answer:
          "The first release usually includes core user flows, authentication and roles, a PostgreSQL or Supabase schema with migrations, REST API contracts, a production deployment, and documented handover. Anything outside that scope is planned after launch.",
      },
      {
        question: "Do you build with Next.js, TypeScript, and PostgreSQL?",
        answer:
          "Yes. The typical SaaS stack is Next.js, TypeScript, Node.js, PostgreSQL or Supabase, Prisma, and Vercel. The final stack is chosen around the product, the team, and the workflow rather than novelty.",
      },
      {
        question: "Can you join an existing codebase or team?",
        answer:
          "Yes, when there is a clear owner and access. We can audit the current Next.js or Node codebase, review the data model, and define a focused first release that fits the existing system.",
      },
      {
        question: "What happens after the MVP launches?",
        answer:
          "We review usage and launch issues, then plan the next release around evidence. Handover includes architecture notes, deployment steps, and a clear list of what to build next.",
      },
    ],
    proofSlugs: ["enterprise-erp-portal", "marketplace-booking-platform"],
    lastModified: "2026-11-29",
  },
  {
    slug: "custom-erp-portals",
    title: "Custom ERP and Business Portals",
    shortTitle: "ERP Portals",
    seoTitle: "Custom ERP Portal Development",
    seoDescription:
      "Replace spreadsheets with a custom ERP portal: role-based access, approval flows, audit trails, and a PostgreSQL data model. Clear scope and weekly previews.",
    summary:
      "Replace fragmented tools with one custom ERP portal backed by a structured database, clear permissions, and traceable workflows.",
    outcome: "One system of record with clear permissions and traceable workflows.",
    audience: [
      "Operations teams managing multi-step approvals",
      "Businesses outgrowing spreadsheets",
      "Companies needing client or partner portals",
      "Teams that need database-level accountability",
    ],
    deliverables: [
      "Role and permission model",
      "Admin, manager, and staff views",
      "Approval and status workflows",
      "PostgreSQL data model and migration plan",
      "Audit trail and reporting queries",
      "API integrations with existing tools",
      "Caching plan for high-read dashboards",
    ],
    process: [
      "Map current workflows and identify failure points.",
      "Define roles, states, audit requirements, and data ownership.",
      "Build the portal around the real approval path and database model.",
      "Train teams and document the operating flow.",
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "REST APIs", "PostgreSQL", "Prisma", "Redis", "MySQL"],
    faqs: [
      {
        question: "How long does a custom ERP portal take?",
        answer:
          "Most first releases take 6–10 weeks. The timeline depends on roles, approval steps, data migration, and integrations. You get a written first-release plan before build starts, and the estimate changes only when the scope changes.",
      },
      {
        question: "How much does custom ERP development cost?",
        answer:
          "Pricing follows the agreed scope. After a short discovery call, you get a written breakdown of the first release, assumptions, and out-of-scope items before work starts. No open-ended monthly estimate.",
      },
      {
        question: "Can you replace our spreadsheets and existing tools?",
        answer:
          "Yes, if the workflow is understood and one team owns the data. We map the current process, define the system of record, and migrate the data needed for the first release. We do not migrate every historical file by default.",
      },
      {
        question: "What is included in the first ERP release?",
        answer:
          "The first release usually includes a role and permission model, admin and staff views, approval or status workflows, a PostgreSQL data model, audit trail, key reports, and documented handover. Additional modules are planned after launch.",
      },
      {
        question: "Do you integrate with existing software?",
        answer:
          "Yes, when the other system has a usable API or export path. Typical integrations include accounting, inventory, CRM, payment, and internal tools. Each integration is scoped separately with error handling and ownership.",
      },
      {
        question: "How do you handle data migration and audit trails?",
        answer:
          "We define what data is required for launch, map it to the new schema, and run a controlled import. Audit trails capture who changed what and when for the workflows that need accountability.",
      },
    ],
    proofSlugs: ["enterprise-erp-portal"],
    lastModified: "2026-11-29",
  },
  {
    slug: "wordpress-to-nextjs-migration",
    title: "WordPress to Next.js Migration",
    shortTitle: "WP to Next.js",
    seoTitle: "WordPress to Next.js Migration",
    seoDescription:
      "Migrate from WordPress to Next.js without losing rankings. SEO parity audit, URL redirects, content mapping, and a faster headless site. Clear launch checks.",
    summary:
      "Move from a slow, hard-to-maintain WordPress site to a fast Next.js frontend while protecting rankings, URLs, and content structure.",
    outcome: "Faster pages, cleaner SEO structure, and a safer deployment workflow.",
    audience: [
      "Companies losing speed and rankings",
      "Teams worried about plugin maintenance",
      "Sites that need a modern frontend",
      "Teams that need a clear content data model",
    ],
    deliverables: [
      "Pre-migration SEO parity audit",
      "URL and redirect map",
      "Content field and data model mapping",
      "Design and component migration",
      "Technical metadata and sitemap setup",
      "Launch monitoring and indexing checks",
    ],
    process: [
      "Audit current pages, rankings, content fields, and technical gaps.",
      "Map every indexable URL, content type, and redirect rule.",
      "Rebuild the frontend with stable page templates and clean data contracts.",
      "Launch, inspect, and monitor Search Console.",
    ],
    stack: ["Next.js", "SEO Audits", "Redirects", "Content Modeling", "Vercel", "Structured Data"],
    faqs: [
      {
        question: "How long does a WordPress to Next.js migration take?",
        answer:
          "Most migrations take 3–6 weeks, depending on page count, content types, and integrations. You get a URL and content audit before the build starts, so the scope is fixed in writing.",
      },
      {
        question: "Will we lose SEO rankings during the migration?",
        answer:
          "Not if the URL map, redirects, metadata, and content parity are handled before launch. We audit indexable URLs, preserve the important ones with 301 redirects, and monitor Search Console after launch.",
      },
      {
        question: "Do you rebuild the design or keep the current one?",
        answer:
          "Either is possible. Most projects keep the existing visual system and rebuild it as reusable Next.js components. A redesign can be scoped separately, but it should not be mixed into a migration without an SEO plan.",
      },
      {
        question: "What happens to our WordPress content and blog?",
        answer:
          "We map posts, pages, categories, authors, media, and custom fields to a content model. You can keep WordPress as a headless CMS or move to another CMS; the frontend remains Next.js.",
      },
      {
        question: "How do you handle redirects and old URLs?",
        answer:
          "Every indexable URL is mapped to its new destination. Redirects are tested before launch, including trailing slashes, query strings, and legacy paths. The redirect map is delivered with the handover.",
      },
      {
        question: "Do you monitor SEO after launch?",
        answer:
          "Yes. We check indexing, sitemap submission, canonical tags, redirect behavior, and key page performance after launch. The goal is to catch migration issues while they are still easy to fix.",
      },
    ],
    proofSlugs: ["wordpress-to-nextjs-migration"],
    lastModified: "2026-11-29",
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
