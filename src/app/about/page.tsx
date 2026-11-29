import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AboutHero } from "@/components/about-hero";
import { CtaBanner } from "@/components/cta-banner";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ServiceFaq } from "@/components/service-faq";
import { StructuredData } from "@/components/structured-data";
import { TechStack } from "@/components/tech-stack";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@/lib/site";

const faqs = [
  {
    question: "Who do you work with?",
    answer:
      "Founders, operations teams, and agencies that need a working first release, not a demo. Most projects are SaaS MVPs, custom ERP portals, or Next.js migrations.",
  },
  {
    question: "How do you keep projects from expanding?",
    answer:
      "The first release is written down before build starts, with assumptions and out-of-scope items. Weekly working previews keep the scope visible and give you a chance to correct course early.",
  },
  {
    question: "Do you work with existing teams or codebases?",
    answer:
      "Yes. We can join an existing Next.js or Node codebase, audit the data model, and define a focused release that fits the current system and team.",
  },
  {
    question: "Where are you based?",
    answer:
      "Delivery is remote-first and works with clients across time zones. Calls are scheduled around the decision points that need one, with written updates in between.",
  },
];

export const metadata: Metadata = {
  title: "About | SaaS & ERP Development",
  description:
    "RBM Digital Solution is an engineering-led agency for SaaS MVPs, custom ERP portals, Next.js migrations, and backend APIs. Clear scope and documented handover.",
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_US",
    title: `About | SaaS & ERP Development | ${siteConfig.name}`,
    description:
      "An engineering-led agency for SaaS MVPs, custom ERP portals, Next.js migrations, and backend APIs.",
    url: "/about",
  },
  twitter: {
    card: "summary_large_image",
    title: `About | SaaS & ERP Development | ${siteConfig.name}`,
    description:
      "An engineering-led agency for SaaS MVPs, custom ERP portals, Next.js migrations, and backend APIs.",
  },
};

export default function AboutPage() {
  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: `About ${siteConfig.name}`,
          url: `${siteConfig.url}/about`,
          description: siteConfig.description,
          mainEntity: {
            "@type": "Organization",
            name: siteConfig.name,
            url: siteConfig.url,
            email: siteConfig.email,
            description: siteConfig.description,
            knowsAbout: [
              "SaaS MVP development",
              "Custom ERP portals",
              "Next.js development",
              "PostgreSQL",
              "TypeScript",
              "Node.js",
            ],
          },
        }}
      />

      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: siteConfig.url,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "About",
              item: `${siteConfig.url}/about`,
            },
          ],
        }}
      />

      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }}
      />

      <AboutHero />

      <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6">
        <Reveal>
          <Card className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div>
              <p className="font-mono text-xs tracking-wide text-text-muted uppercase">Tooling</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight">Practical by default</h2>
              <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                The stack stays boring where it should and modern where it helps. Most products start with Next.js and React on the frontend, TypeScript throughout, a Node.js and Express REST API, and PostgreSQL with Prisma. That gives typed UI code, explicit data relationships, transactions, and migrations without unnecessary infrastructure.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                We add Supabase Auth, MySQL, Redis, TanStack Query, Redux Toolkit, Docker, AWS, GitHub Actions, Stripe, or webhooks only when an existing system, data shape, or operational requirement justifies them. Every build includes a written stack decision, schema, API contract, and handover notes.
              </p>
              <Link href="/work/enterprise-erp-portal" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:text-accent-hover">
                See the ERP case study
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="rounded-lg border border-border bg-surface-subtle p-4">
              <TechStack />
            </div>
          </Card>
        </Reveal>
      </section>

      <section id="about-faq" className="border-y border-border bg-surface-subtle/40">
        <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
            <Reveal>
              <SectionHeading
                eyebrow="Questions"
                title="How we work together"
                description="A few practical answers before you start a conversation."
              />
            </Reveal>
            <Reveal delay={100}>
              <ServiceFaq items={faqs} />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Working together"
        title="If you want clarity before commitment, start here"
        description="Share the problem in plain language. You will get an honest view of the first useful release and what it would take to ship it."
      />
    </>
  );
}
