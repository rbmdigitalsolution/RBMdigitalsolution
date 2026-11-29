import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactFormCard, ContactFormFallback } from "@/components/contact-form-card";
import { ContactHero } from "@/components/contact-hero";
import { ContactSidebar } from "@/components/contact-sidebar";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ServiceFaq } from "@/components/service-faq";
import { StructuredData } from "@/components/structured-data";
import { siteConfig } from "@/lib/site";

const faqs = [
  {
    question: "How quickly will you reply?",
    answer:
      "We reply by email within one business day. If the brief is urgent, say so in the message so it can be prioritized.",
  },
  {
    question: "What should I include in the brief?",
    answer:
      "The problem in plain language, who is affected, how the workflow works today, any constraints or deadlines, and links to a site or repo if useful. A short paragraph is enough.",
  },
  {
    question: "Do you sign NDAs?",
    answer:
      "Yes, when needed. Share the workflow at a high level first and mention the NDA requirement; the agreement can be put in place before detailed materials are exchanged.",
  },
  {
    question: "Can we work through Upwork?",
    answer:
      "Yes. If you found this site through Upwork, reply on Upwork before any external conversation so the work stays compliant with platform terms.",
  },
];

export const metadata: Metadata = {
  title: "Contact | SaaS & ERP Development",
  description:
    "Contact RBM Digital Solution about a SaaS MVP, custom ERP portal, backend system, or Next.js migration. Send a short brief and get a practical first step.",
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_US",
    title: `Contact | SaaS & ERP Development | ${siteConfig.name}`,
    description:
      "Send a short brief about your SaaS MVP, custom ERP portal, backend system, or Next.js migration.",
    url: "/contact",
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact | SaaS & ERP Development | ${siteConfig.name}`,
    description:
      "Send a short brief about your SaaS MVP, custom ERP portal, backend system, or Next.js migration.",
  },
};

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact RBM Digital Solution",
          description:
            "Contact RBM Digital Solution about a SaaS MVP, custom ERP portal, backend system, or Next.js migration.",
          url: `${siteConfig.url}/contact`,
          mainEntity: {
            "@type": "Organization",
            name: siteConfig.name,
            email: siteConfig.email,
            url: siteConfig.url,
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "sales",
              email: siteConfig.email,
              availableLanguage: "English",
            },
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
              name: "Contact",
              item: `${siteConfig.url}/contact`,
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

      <ContactHero />

      <section id="project-brief" className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 scroll-mt-24">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <Suspense fallback={<ContactFormFallback />}>
            <ContactFormCard searchParams={searchParams} />
          </Suspense>

          <ContactSidebar />
        </div>
      </section>

      <section id="contact-faq" className="border-t border-border bg-surface-subtle/40">
        <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
            <Reveal>
              <SectionHeading
                eyebrow="Questions"
                title="Before you send the brief"
                description="Practical answers about timing, NDAs, and how the first conversation works."
              />
            </Reveal>
            <Reveal delay={100}>
              <ServiceFaq items={faqs} />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
