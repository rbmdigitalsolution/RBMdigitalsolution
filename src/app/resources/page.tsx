import type { Metadata } from "next";
import { CtaBanner } from "@/components/cta-banner";
import { ResourceCard } from "@/components/resource-card";
import { ResourcesHero } from "@/components/resources-hero";
import { Reveal } from "@/components/reveal";
import { StructuredData } from "@/components/structured-data";
import { resources } from "@/data/resources";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "SaaS, ERP & Next.js Resources",
  description:
    "Free SaaS MVP scope, ERP readiness, and WordPress to Next.js migration checklists built from real delivery questions. No account or gated PDFs.",
  alternates: { canonical: "/resources" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_US",
    title: `SaaS, ERP & Next.js Resources | ${siteConfig.name}`,
    description:
      "Free SaaS MVP scope, ERP readiness, and WordPress to Next.js migration checklists built from real delivery questions. No account or gated PDFs.",
    url: "/resources",
  },
  twitter: {
    card: "summary_large_image",
    title: `SaaS, ERP & Next.js Resources | ${siteConfig.name}`,
    description:
      "Free SaaS MVP scope, ERP readiness, and WordPress to Next.js migration checklists built from real delivery questions.",
  },
};

export default function ResourcesPage() {
  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "SaaS, ERP & Next.js Resources",
          description:
            "Free SaaS MVP scope, ERP readiness, and WordPress to Next.js migration checklists.",
          url: `${siteConfig.url}/resources`,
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
              name: "Resources",
              item: `${siteConfig.url}/resources`,
            },
          ],
        }}
      />

      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Free SaaS, ERP, and Next.js resources",
          numberOfItems: resources.length,
          itemListElement: resources.map((resource, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: resource.title,
            url: `${siteConfig.url}/resources/${resource.slug}`,
          })),
        }}
      />

      <ResourcesHero />

      <section id="checklists" className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 scroll-mt-24">
        <Reveal>
          <h2 className="text-2xl font-bold tracking-tight">Checklists</h2>
        </Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource, index) => (
            <Reveal key={resource.slug} delay={index * 70}>
              <ResourceCard resource={resource} index={index} />
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBanner
        eyebrow="Need a second opinion?"
        title="Use the checklist, then pressure-test the answer"
        description="Send the filled-in answers and get a direct read on what is essential, what can wait, and where the technical risk sits."
      />
    </>
  );
}
