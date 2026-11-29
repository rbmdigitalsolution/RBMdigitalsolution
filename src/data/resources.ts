export type ResourceFaq = {
  question: string;
  answer: string;
};

export type Resource = {
  slug: string;
  title: string;
  seoTitle?: string;
  seoDescription?: string;
  description: string;
  type: string;
  filePath: string;
  duration: string;
  bullets: string[];
  faqs?: ResourceFaq[];
  lastModified: string;
};

export const resources: Resource[] = [
  {
    slug: "saas-mvp-scope-checklist",
    title: "SaaS MVP Scope Checklist",
    seoDescription:
      "Use this free SaaS MVP scope checklist to separate must-have flows from later features and define a first release you can build and test.",
    description:
      "A practical checklist to decide what belongs in the first release and what should wait.",
    type: "Checklist",
    filePath: "saas-mvp-scope-checklist.txt",
    duration: "5 minute read",
    bullets: [
      "Define the main user and the main problem",
      "Separate must-have flows from later features",
      "List the assumptions the first release must test",
      "Identify data and access requirements early",
    ],
    faqs: [
      {
        question: "What should be in a SaaS MVP?",
        answer:
          "Only the flows that test the core problem for the main user: sign-up, the primary workflow, and the minimum data needed to prove value. Admin tools, billing edge cases, and integrations can wait.",
      },
      {
        question: "How long should an MVP take?",
        answer:
          "A focused first release usually takes 6–10 weeks. The checklist helps expose scope that would push it beyond that window.",
      },
      {
        question: "Can I use this checklist for an existing product?",
        answer:
          "Yes. Use it to decide which existing features to keep, simplify, or defer in the next release.",
      },
    ],
    lastModified: "2026-11-29",
  },
  {
    slug: "wordpress-to-nextjs-migration-checklist",
    title: "WordPress to Next.js Migration Checklist",
    seoTitle: "WordPress to Next.js Checklist",
    seoDescription:
      "Use this free WordPress to Next.js migration checklist to inventory URLs, capture metadata, map redirects, and validate priority pages after launch.",
    description:
      "A migration checklist focused on URLs, metadata, redirects, and launch validation.",
    type: "Checklist",
    filePath: "wordpress-to-nextjs-migration-checklist.txt",
    duration: "7 minute read",
    bullets: [
      "Inventory all indexable URLs",
      "Capture current titles and descriptions",
      "Map redirects before launch",
      "Inspect priority pages after launch",
    ],
    faqs: [
      {
        question: "What is the biggest migration risk?",
        answer:
          "Unmapped URLs and lost metadata. Inventory every indexable URL and map redirects before launch so traffic and rankings do not depend on memory.",
      },
      {
        question: "Do I need to rebuild every page?",
        answer:
          "No. Rebuild the pages that earn traffic or support conversion first, then move the rest in a phased plan.",
      },
      {
        question: "How do I check the migration after launch?",
        answer:
          "Compare titles, descriptions, canonicals, redirects, and priority page performance against the pre-launch baseline.",
      },
    ],
    lastModified: "2026-11-29",
  },
  {
    slug: "erp-portal-readiness-audit",
    title: "ERP Portal Readiness Audit",
    seoDescription:
      "Use this free ERP portal readiness audit to map workflows, roles, permissions, and the first measurable efficiency gain before you build.",
    description:
      "A short audit sheet for teams preparing to replace spreadsheets with a structured internal portal.",
    type: "Audit sheet",
    filePath: "erp-portal-readiness-audit.txt",
    duration: "6 minute read",
    bullets: [
      "List current workflows and owners",
      "Identify approval states and exceptions",
      "Map roles and permission needs",
      "Define the first measurable efficiency gain",
    ],
    faqs: [
      {
        question: "When should a team replace spreadsheets with an ERP portal?",
        answer:
          "When work is blocked by manual handoffs, unclear ownership, or repeated data entry. The audit sheet helps confirm the first measurable gain before you commit to a build.",
      },
      {
        question: "What should the first ERP release include?",
        answer:
          "One core workflow with clear roles, approvals, and exceptions. Avoid trying to replace every spreadsheet at once.",
      },
      {
        question: "Who should be involved in the audit?",
        answer:
          "The people who own the workflow, approve exceptions, and use the data day to day.",
      },
    ],
    lastModified: "2026-11-29",
  },
];

export function getResource(slug: string) {
  return resources.find((resource) => resource.slug === slug);
}
