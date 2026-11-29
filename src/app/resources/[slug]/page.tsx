import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBanner } from "@/components/cta-banner";
import { Reveal } from "@/components/reveal";
import { ResourceDetailHero } from "@/components/resource-detail-hero";
import { ResourceUsageSteps } from "@/components/resource-usage-steps";
import { SectionHeading } from "@/components/section-heading";
import { ServiceFaq } from "@/components/service-faq";
import { StructuredData } from "@/components/structured-data";
import { getResource, resources } from "@/data/resources";
import { siteConfig } from "@/lib/site";

export const instant = false;

export function generateStaticParams() {
  return resources.map((resource) => ({ slug: resource.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResource(slug);

  if (!resource) {
    return { title: "Resource not found" };
  }

  const title = resource.seoTitle ?? resource.title;
  const description = resource.seoDescription ?? resource.description;

  return {
    title,
    description,
    alternates: { canonical: `/resources/${resource.slug}` },
    openGraph: {
      type: "article",
      siteName: siteConfig.name,
      locale: "en_US",
      title: `${title} | ${siteConfig.name}`,
      description,
      url: `/resources/${resource.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
    },
  };
}

export default async function ResourceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resource = getResource(slug);

  if (!resource) {
    notFound();
  }

  const faqs = resource.faqs ?? [];

  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "DigitalDocument",
          name: resource.title,
          description: resource.description,
          url: `${siteConfig.url}/resources/${resource.slug}`,
          dateModified: resource.lastModified,
          encodingFormat: "text/plain",
          isAccessibleForFree: true,
          author: {
            "@type": "Organization",
            name: siteConfig.name,
            url: siteConfig.url,
          },
          publisher: {
            "@type": "Organization",
            name: siteConfig.name,
            url: siteConfig.url,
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
              name: "Resources",
              item: `${siteConfig.url}/resources`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: resource.title,
              item: `${siteConfig.url}/resources/${resource.slug}`,
            },
          ],
        }}
      />

      {faqs.length ? (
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
      ) : null}

      <ResourceDetailHero resource={resource} />

      <ResourceUsageSteps />

      {faqs.length ? (
        <section id="faq" className="mx-auto max-w-[1200px] scroll-mt-32 px-4 py-16 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
            <Reveal>
              <SectionHeading
                eyebrow="Questions"
                title="Before you download"
                description="What the checklist covers, who it is for, and how to use the answers."
              />
            </Reveal>
            <Reveal delay={100}>
              <ServiceFaq items={faqs} />
            </Reveal>
          </div>
        </section>
      ) : null}

      <CtaBanner
        eyebrow="After the checklist"
        title="Turn the answers into a buildable scope"
        description="If the checklist exposes a decision you are stuck on, send it over. You will get a direct technical recommendation."
      />
    </>
  );
}
