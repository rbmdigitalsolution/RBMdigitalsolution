import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CtaBanner } from "@/components/cta-banner";
import { LazyServiceFaq } from "@/components/lazy/service-faq";
import { LazyServiceGoalSelector } from "@/components/lazy/service-goal-selector";
import { LazyWorkingAgreementTimeline } from "@/components/lazy/working-agreement-timeline";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ServicePillarCard } from "@/components/service-pillar-card";
import { ServicesHero } from "@/components/services-hero";
import { StructuredData } from "@/components/structured-data";
import { Badge } from "@/components/ui/badge";
import { services } from "@/data/services";
import { siteConfig } from "@/lib/site";

const commitments = [
  {
    title: "Written scope before code",
    detail: "The first release, constraints, and success criteria are agreed before implementation starts.",
  },
  {
    title: "Weekly working previews",
    detail: "You review usable product increments, not status reports or disconnected mockups.",
  },
  {
    title: "Documented handover",
    detail: "Architecture, schema, API contracts, stack decisions, and operating notes are delivered with the code.",
  },
];

const faqs = [
  {
    question: "How do we choose the right service?",
    answer:
      "Start with the bottleneck: an untested idea, scattered operations, site performance, or a manual process. If the answer is still unclear, send a short brief and you will get a direct recommendation.",
  },
  {
    question: "Do you work with existing codebases?",
    answer:
      "Yes. Migration and integration work often starts inside an existing WordPress site, product, or internal tool. The first step is an audit of what should be kept, changed, or retired.",
  },
  {
    question: "Is the first release the full product?",
    answer:
      "Not usually. The first release is the smallest version that can solve a real problem and produce useful feedback. Later releases are planned from what the launch actually shows.",
  },
  {
    question: "What do you need from the client to start?",
    answer:
      "A clear problem statement, access to the relevant system or repo, one decision-maker for reviews, and a shortlist of constraints such as deadlines, compliance, or existing integrations.",
  },
  {
    question: "How long does a first release take?",
    answer:
      "Timelines are scoped in weekly increments. After a short discovery call, you get a written first-release plan with the main dependencies, assumptions, and delivery sequence. The estimate changes only when the scope changes.",
  },
  {
    question: "How is pricing handled?",
    answer:
      "Pricing follows the agreed scope. The first deliverable, assumptions, and out-of-scope items are written down before work starts, so there is no open-ended monthly surprise.",
  },
  {
    question: "Do you work with clients outside your time zone?",
    answer:
      "Yes. Delivery is remote-first, with weekly working previews, written updates, and async review. Calls are scheduled around the decision points that need one.",
  },
];

export const metadata: Metadata = {
  title: "SaaS, ERP & Next.js Services",
  description:
    "SaaS MVP, custom ERP portal, and WordPress to Next.js migration services from RBM Digital Solution. Clear scope, weekly previews, and documented handover.",
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_US",
    title: `SaaS, ERP & Next.js Services | ${siteConfig.name}`,
    description:
      "Focused engineering services for SaaS MVPs, custom ERP portals, and Next.js migrations.",
    url: "/services",
  },
  twitter: {
    card: "summary_large_image",
    title: `SaaS, ERP & Next.js Services | ${siteConfig.name}`,
    description:
      "Focused engineering services for SaaS MVPs, custom ERP portals, and Next.js migrations.",
  },
};

export default function ServicesPage() {
  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "SaaS, ERP, and Next.js services",
          itemListElement: services.map((service, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: service.title,
            url: `${siteConfig.url}/services/${service.slug}`,
          })),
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
              name: "Services",
              item: `${siteConfig.url}/services`,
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

      <ServicesHero />

      <section id="service-pillars" className="mx-auto max-w-[1200px] scroll-mt-24 px-4 py-16 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Service pillars"
            title="Choose a SaaS, ERP, or Next.js engagement"
            description="Focused paths for SaaS MVPs, custom ERP portals, and Next.js migrations, each with a defined first deliverable and a clear handover."
            titleClassName="sm:text-5xl"
          />
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={index * 70} className="h-full">
              <ServicePillarCard service={service} index={index} />
            </Reveal>
          ))}
        </div>
      </section>

      <section id="goal-selector" className="scroll-mt-24 border-y border-border bg-surface-subtle/40">
        <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Choose by goal"
              title="Not sure what to call the project?"
              description="Describe the outcome you want. Pick a starting point and see the closest service."
              titleClassName="sm:text-5xl"
            />
          </Reveal>
          <LazyServiceGoalSelector />
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6">
        <div className="rounded-xl border border-border bg-surface-subtle/40 p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <SectionHeading
                eyebrow="Working agreement"
                title="What every engagement includes"
                description="The delivery wrapper stays consistent even when the technical work changes."
                titleClassName="sm:text-5xl"
              />
            </Reveal>
            <Reveal delay={80}>
              <Badge className="w-fit bg-surface text-text-secondary">One delivery system</Badge>
            </Reveal>
          </div>
          <LazyWorkingAgreementTimeline items={commitments} />
        </div>
      </section>

      <section className="border-y border-border bg-surface-subtle/40">
        <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div className="lg:sticky lg:top-24">
              <Reveal>
                <SectionHeading
                  eyebrow="Questions"
                  title="Before you book a call"
                  description="Short answers to the things most teams ask at the start."
                  titleClassName="sm:text-5xl"
                />
                <div className="mt-6 rounded-lg border border-border bg-surface p-4">
                  <p className="text-sm font-semibold text-text-primary">Still unsure?</p>
                  <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                    Send the workflow or idea and get a direct first-step recommendation.
                  </p>
                  <Link
                    href="/contact"
                    className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:text-accent-hover"
                  >
                    Ask directly
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            </div>
            <Reveal delay={100}>
              <LazyServiceFaq items={faqs} />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Turn a vague idea into a buildable scope"
        description="Send the workflow or idea in a few sentences. You will get a practical first-step recommendation, not a generic sales deck."
        secondaryLabel="See how we work"
        secondaryHref="/process"
      />
    </>
  );
}
