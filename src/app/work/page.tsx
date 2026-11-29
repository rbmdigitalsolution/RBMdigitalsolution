import type { Metadata } from "next";
import { CaseStudyCard } from "@/components/case-study-card";
import { CtaBanner } from "@/components/cta-banner";
import { Reveal } from "@/components/reveal";
import { StructuredData } from "@/components/structured-data";
import { WorkHero } from "@/components/work-hero";
import { caseStudies } from "@/data/case-studies";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "SaaS, ERP & Next.js Case Studies",
  description:
    "Case studies in SaaS MVPs, custom ERP portals, and WordPress to Next.js migrations. See the problem, technical decisions, and practical outcomes.",
  alternates: { canonical: "/work" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_US",
    title: `SaaS, ERP & Next.js Case Studies | ${siteConfig.name}`,
    description:
      "Case studies in SaaS MVPs, custom ERP portals, and WordPress to Next.js migrations.",
    url: "/work",
  },
  twitter: {
    card: "summary_large_image",
    title: `SaaS, ERP & Next.js Case Studies | ${siteConfig.name}`,
    description:
      "Case studies in SaaS MVPs, custom ERP portals, and WordPress to Next.js migrations.",
  },
};

export default function WorkPage() {
  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "SaaS, ERP & Next.js Case Studies",
          description:
            "Case studies in SaaS MVPs, custom ERP portals, and WordPress to Next.js migrations.",
          url: `${siteConfig.url}/work`,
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
              name: "Work",
              item: `${siteConfig.url}/work`,
            },
          ],
        }}
      />

      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "SaaS, ERP & Next.js case studies",
          itemListElement: caseStudies.map((study, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: study.title,
            url: `${siteConfig.url}/work/${study.slug}`,
          })),
        }}
      />

      <WorkHero count={caseStudies.length} />

      <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6">
        <Reveal>
          <h2 className="text-2xl font-bold tracking-tight">Case studies</h2>
        </Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((study, index) => (
            <Reveal key={study.slug} delay={index * 70}>
              <CaseStudyCard study={study} />
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBanner
        eyebrow="Your project"
        title="Let’s define the first useful release"
        description="Bring the messy version. We will help turn it into a scope with clear boundaries and a launch path."
      />
    </>
  );
}
