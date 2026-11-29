import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ArchitecturePreview } from "@/components/architecture-preview";
import { CtaBanner } from "@/components/cta-banner";
import { ProcessHero } from "@/components/process-hero";
import { ProcessTimeline } from "@/components/process-timeline";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ServiceFaq } from "@/components/service-faq";
import { StructuredData } from "@/components/structured-data";
import { siteConfig } from "@/lib/site";

const faqs = [
  {
    question: "How long does a first release take?",
    answer:
      "Most focused first releases take 4–8 weeks. The exact timeline depends on roles, integrations, and approval flows. You get a written plan before build starts, and the estimate changes only when the scope changes.",
  },
  {
    question: "What do weekly previews include?",
    answer:
      "A working, reviewable increment tied to the week's highest-risk assumption. You can click through the flow, check data and error states, and decide what changes next.",
  },
  {
    question: "How do you handle scope changes?",
    answer:
      "Scope changes are written down and treated as separate decisions. The current release stays focused; new ideas are prioritized for the next increment instead of silently expanding the build.",
  },
  {
    question: "What happens at launch?",
    answer:
      "We deploy, validate forms and indexing where relevant, and hand over architecture notes, schema, API contracts, and deployment steps. Then we plan the next release from evidence.",
  },
];

export const metadata: Metadata = {
  title: "SaaS & ERP Development Process",
  description:
    "See how RBM Digital Solution scopes, designs, builds, and launches SaaS MVP, ERP, and Next.js projects. Weekly working previews and documented handover.",
  alternates: { canonical: "/process" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_US",
    title: `SaaS & ERP Development Process | ${siteConfig.name}`,
    description:
      "A clear path from idea to launch with usable progress every week.",
    url: "/process",
  },
  twitter: {
    card: "summary_large_image",
    title: `SaaS & ERP Development Process | ${siteConfig.name}`,
    description:
      "A clear path from idea to launch with usable progress every week.",
  },
};

export default function ProcessPage() {
  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "SaaS & ERP Development Process",
          description:
            "How RBM Digital Solution scopes, designs, builds, and launches SaaS MVP, ERP, and Next.js projects.",
          url: `${siteConfig.url}/process`,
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
              name: "Process",
              item: `${siteConfig.url}/process`,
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

      <ProcessHero />

      <ProcessTimeline />

      <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <Reveal>
            <SectionHeading
              eyebrow="Architecture first"
              title="Decisions are made before code becomes expensive"
              description="Data ownership, roles, integrations, and failure states are written down before implementation. That keeps the first release focused and the handover useful."
            />
            <ul className="mt-8 space-y-3 text-sm text-text-secondary">
              <li>What data exists, who owns it, and who can change it</li>
              <li>Which integrations are essential and which can wait</li>
              <li>How errors, empty states, and human review are handled</li>
              <li>What will be measured after the first launch</li>
            </ul>
            <Link href="/services" className="mt-8 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:text-accent-hover">
              See how this applies to each service
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal delay={80}>
            <ArchitecturePreview />
          </Reveal>
        </div>
      </section>

      <section id="process-faq" className="border-y border-border bg-surface-subtle/40">
        <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
            <Reveal>
              <SectionHeading
                eyebrow="Questions"
                title="Before the first sprint"
                description="Practical answers about timelines, weekly previews, scope changes, and launch."
              />
            </Reveal>
            <Reveal delay={100}>
              <ServiceFaq items={faqs} />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Start at step one"
        title="Bring the messy version of the idea"
        description="The first conversation is about the bottleneck, the constraints, and the smallest release that would be genuinely useful."
      />
    </>
  );
}
