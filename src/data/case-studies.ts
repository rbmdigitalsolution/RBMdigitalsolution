export type CaseStudyProof = {
  intro: string;
  demoNote: string;
  evidence: { label: string; detail: string }[];
  screenshots?: {
    src: string;
    alt: string;
    label: string;
    width: number;
    height: number;
  }[];
  roleMatrix: { role: string; access: string }[];
  checks: string[];
  confidentiality: string;
  tags: string[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  seoTitle?: string;
  seoDescription?: string;
  industry: string;
  summary: string;
  stack: string[];
  challenge: string;
  challengeDetails: string[];
  technicalRisk: string;
  solution: string;
  solutionDetails: string[];
  impact: string;
  metrics: { label: string; value: string }[];
  proofPoints: string[];
  backendProof: string[];
  workingProof?: CaseStudyProof;
  cta: string;
  lastModified: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "enterprise-erp-portal",
    title: "Beverage Manufacturing ERP",
    seoTitle: "Beverage ERP Case Study",
    seoDescription:
      "How a beverage manufacturer replaced spreadsheets with a role-based ERP portal for inventory, recipes, orders, and customer balances.",
    industry: "Beverage manufacturing",
    summary:
      "A role-based operations portal that brings inventory, recipes, containers, packaging, customers, and orders into one system.",
    stack: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Redux Toolkit",
      "TanStack Query",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Supabase Auth",
    ],
    challenge:
      "Inventory, packaging, customer balances, and order status were tracked across separate sheets and manual follow-ups. Staff could complete a transaction without a reliable shared view of stock or account status.",
    challengeDetails: [
      "Raw materials, containers, packaging, and finished stock lived in separate views",
      "Order status and customer balances depended on manual reconciliation",
      "Role permissions were not consistently enforced across modules",
      "Leadership had no single daily view of stock, orders, and revenue",
    ],
    technicalRisk:
      "The main risk was consistency: an order, cancellation, or payment update changes stock and customer balances at the same time. A partial write would leave the business with data it could not trust.",
    solution:
      "Built a modular ERP with a React frontend, an Express REST API, and a relational PostgreSQL model. Role-based middleware protects operational routes, and order, stock, and customer-balance changes run inside database transactions.",
    solutionDetails: [
      "Separated admin, manager, and staff permissions across inventory, customers, and orders",
      "Modeled materials, recipes, containers, packaging, products, customers, orders, and stock movements",
      "Created orders transactionally, with stock deduction and customer balance updates",
      "Restored stock and reversed balances when an order was cancelled or deleted",
      "Added dashboard KPIs, server-side pagination, search, filtering, and request validation",
    ],
    impact:
      "The client gained one operational system for inventory, recipes, containers, packaging, customers, and orders. Role boundaries are enforced in the API, stock changes are tied to order events, and leadership has a shared dashboard instead of separate spreadsheets.",
    metrics: [
      {
        label: "Operational visibility",
        value: "One dashboard for stock, orders, and customer balances",
      },
      {
        label: "Access control",
        value: "Admin, manager, and staff permissions enforced by API middleware",
      },
      {
        label: "Inventory consistency",
        value: "Stock changes tied to order creation, cancellation, and deletion",
      },
    ],
    proofPoints: [
      "Role-based access control",
      "Order-to-stock transaction flow",
      "Dashboard KPIs",
      "REST API surface",
      "Relational PostgreSQL model",
      "Private sanitized demo",
    ],
    backendProof: [
      "A relational PostgreSQL model connects materials, recipes, containers, packaging, products, customers, orders, and stock transactions.",
      "Order creation, cancellation, deletion, and payment updates run inside transactions so stock and customer balances stay consistent.",
      "Supabase handles authentication; API middleware checks the user record, active status, and role before allowing access.",
      "Joi validates auth requests, every query is parameterized, and Helmet, rate limiting, and CORS are enabled.",
    ],
    workingProof: {
      intro:
        "A private, sanitized demo is available on request. Screenshots are cropped to remove client branding, user accounts, and customer details; client and product names are withheld.",
      demoNote:
        "Demo access is scoped to a dedicated account in a separate, sanitized staging environment. Client production data is not used.",
      evidence: [
        {
          label: "Walkthrough video (on request)",
          detail:
            "Login, dashboard, order creation, stock deduction, role restriction, and cancellation with stock restoration.",
        },
        {
          label: "Screenshots",
          detail:
            "Dashboard, inventory, recipes, production, finished stock, order entry, and stock history, cropped to exclude branding, accounts, and customer details.",
        },
        {
          label: "Role matrix",
          detail:
            "Admin, manager, and staff access by module, including the actions each role cannot perform.",
        },
        {
          label: "API surface",
          detail:
            "Auth, dashboard, materials, recipes, containers, packaging, products, customers, orders, and users.",
        },
      ],
      screenshots: [
        {
          src: "/images/case-studies/beverage-erp/operations-dashboard.png",
          alt: "Operations dashboard showing revenue, order status, low-stock alerts, and recent orders.",
          label: "Operations dashboard",
          width: 1679,
          height: 835,
        },
        {
          src: "/images/case-studies/beverage-erp/inventory-controls.png",
          alt: "Inventory controls showing material stock levels, minimum thresholds, and stock adjustments.",
          label: "Inventory controls",
          width: 1468,
          height: 574,
        },
        {
          src: "/images/case-studies/beverage-erp/order-entry.png",
          alt: "Order entry form showing customer selection, product line items, taxes, payment status, and totals.",
          label: "Order entry",
          width: 1774,
          height: 726,
        },
        {
          src: "/images/case-studies/beverage-erp/recipe-management.png",
          alt: "Recipe management screen showing flavours and ingredient quantities per 50-litre batch.",
          label: "Recipe management",
          width: 1483,
          height: 598,
        },
        {
          src: "/images/case-studies/beverage-erp/production-containers.png",
          alt: "Production containers showing active batches, remaining volume, and production history.",
          label: "Production containers",
          width: 1323,
          height: 795,
        },
        {
          src: "/images/case-studies/beverage-erp/finished-stock.png",
          alt: "Finished stock showing product volumes, quantities, litres, and active status.",
          label: "Finished stock",
          width: 1414,
          height: 757,
        },
        {
          src: "/images/case-studies/beverage-erp/inventory-history.png",
          alt: "Inventory history showing stock additions, packaging usage, production deductions, and dates.",
          label: "Stock movement history",
          width: 1719,
          height: 885,
        },
      ],
      roleMatrix: [
        {
          role: "Admin",
          access:
            "Full operational access, user management, payments, cancellations, and deletes.",
        },
        {
          role: "Manager",
          access:
            "Inventory setup, recipes, containers, packaging, customers, orders, and payments. No user administration.",
        },
        {
          role: "Staff",
          access:
            "Dashboard, stock view, customer view, order creation, and order status updates. No inventory setup, payments, cancellations, or deletes.",
        },
      ],
      checks: [
        "Role and active-account checks are enforced by API middleware.",
        "Order, stock, and customer-balance changes run inside database transactions.",
        "Auth requests are validated and every query is parameterized.",
        "Helmet, rate limiting, and CORS are enabled on the API.",
      ],
      confidentiality:
        "Client and product names are withheld. Screenshots are cropped to remove branding, user accounts, and customer details. Source code is not linked. The private demo is shared only on request.",
      tags: [
        "Cropped screenshots",
        "Private demo",
        "No source links",
        "Client-approved scope",
      ],
    },
    cta: "Discuss a similar ERP build",
    lastModified: "2026-11-29",
  },
  {
    slug: "marketplace-booking-platform",
    title: "Marketplace and Booking Platform",
    industry: "Marketplace and services",
    summary:
      "A structured booking experience with searchable listings, clear status flow, and an admin side for managing supply.",
    stack: ["Next.js", "TypeScript", "Search", "Booking Flows", "PostgreSQL", "Prisma", "Vercel"],
    challenge:
      "Bookings were handled through scattered messages. Customers could not easily compare options, and the team had no clean view of availability.",
    challengeDetails: [
      "Listings were inconsistent and hard to maintain",
      "Customers asked repetitive questions before booking",
      "Admin visibility into confirmed work was weak",
    ],
    technicalRisk:
      "The risk was creating a booking flow that felt simple to users while still handling real availability, status, and admin exceptions.",
    solution:
      "Created a listing-first experience with structured booking states, a clear confirmation path, and an admin view for managing offerings and reservations.",
    solutionDetails: [
      "Built searchable listing pages",
      "Added a step-by-step booking flow",
      "Defined confirmed, pending, and cancelled states",
      "Created admin controls for listings and bookings",
    ],
    impact:
      "Customers could self-serve more confidently, and the team reduced the back-and-forth needed to manage bookings.",
    metrics: [
      { label: "Business growth", value: "Clearer path from discovery to booking" },
      { label: "Operational efficiency", value: "Less manual coordination" },
      { label: "Technical quality", value: "Structured booking states" },
    ],
    proofPoints: [
      "Searchable listings",
      "Multi-step booking flow",
      "Admin management views",
      "Status tracking",
    ],
    backendProof: [
      "Listing, availability, and booking states were defined before the user interface was built.",
      "A structured data model connected listings, reservations, and admin exceptions.",
      "Explicit status changes kept customer and admin views aligned without manual reconciliation.",
    ],
    cta: "Plan your booking platform",
    lastModified: "2026-11-27",
  },
  {
    slug: "wordpress-to-nextjs-migration",
    title: "WordPress to Next.js Performance and SEO Migration",
    industry: "Websites and content platforms",
    summary:
      "A careful migration that preserved SEO structure while moving the frontend to a faster Next.js stack.",
    stack: ["Next.js", "SEO Audits", "Redirects", "Metadata", "Content Modeling", "Vercel"],
    challenge:
      "The WordPress site had grown slow and difficult to maintain. Plugin dependencies made routine changes risky, and technical SEO was inconsistent.",
    challengeDetails: [
      "Duplicate metadata and unclear canonical rules",
      "Slow page delivery on important landing pages",
      "High risk of losing rankings during migration",
    ],
    technicalRisk:
      "The risk was not the rebuild itself. It was breaking URLs, metadata, or crawl paths that existing pages depended on.",
    solution:
      "Mapped every indexable URL, audited metadata, created a redirect plan, rebuilt clean page templates, and validated indexing after launch.",
    solutionDetails: [
      "Audited titles, descriptions, and canonical tags",
      "Created a URL-by-URL redirect map",
      "Rebuilt reusable page templates in Next.js",
      "Submitted a clean sitemap and inspected priority URLs",
    ],
    impact:
      "The site became faster and easier to maintain while keeping a controlled SEO transition and a clearer publishing workflow.",
    metrics: [
      { label: "Business growth", value: "Cleaner foundation for organic traffic" },
      { label: "Operational efficiency", value: "Faster content and template updates" },
      { label: "Technical quality", value: "Controlled metadata and redirects" },
    ],
    proofPoints: [
      "SEO parity audit",
      "Redirect mapping",
      "Canonical cleanup",
      "Search Console validation",
    ],
    backendProof: [
      "Content fields and canonical rules were mapped before templates were rebuilt.",
      "Redirects and metadata were treated as data contracts, not launch-day cleanup.",
      "The publishing model stayed simple so content changes did not require code edits.",
    ],
    cta: "Book a pre-migration audit",
    lastModified: "2026-11-27",
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
