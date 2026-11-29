import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailCta } from "@/components/detail-cta";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ServiceDeliverables } from "@/components/service-deliverables";
import { ServiceDetailHero } from "@/components/service-detail-hero";
import { ServiceFaq } from "@/components/service-faq";
import { ServiceFitCheck } from "@/components/service-fit-check";
import { ServiceProcess } from "@/components/service-process";
import { ServiceProof } from "@/components/service-proof";
import { ServiceStack } from "@/components/service-stack";
import { SectionNav } from "@/components/section-nav";
import { StructuredData } from "@/components/structured-data";
import { caseStudies } from "@/data/case-studies";
import { getService, services } from "@/data/services";
import { siteConfig } from "@/lib/site";

const notAFitBySlug: Record<string, string[]> = {
  "saas-mvp-development": [
    "You want the full platform in version one",
    "There is no decision-maker for weekly reviews",
    "Success is defined only as a finished feature list",
  ],
  "custom-erp-portals": [
    "Approval rules are still disputed between teams",
    "Nobody owns the current spreadsheet data",
    "You need a portal before the workflow is understood",
  ],
  "wordpress-to-nextjs-migration": [
    "You want a redesign without an SEO audit",
    "The current site owner cannot provide access",
    "Redirect and URL mapping is out of scope",
  ],
};

export const instant = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    return { title: "Service not found" };
  }

  const title = service.seoTitle ?? service.title;
  const description = service.seoDescription ?? service.summary;

  return {
    title,
    description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: "en_US",
      title: `${title} | ${siteConfig.name}`,
      description,
      url: `/services/${service.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    notFound();
  }

  const proof = caseStudies.filter((study) => service.proofSlugs.includes(study.slug));
  const notAFit = notAFitBySlug[service.slug] ?? [];
  const faqs = service.faqs ?? [];

  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.summary,
          serviceType: service.shortTitle,
          url: `${siteConfig.url}/services/${service.slug}`,
          areaServed: "Worldwide",
          provider: {
            "@type": "Organization",
            name: siteConfig.name,
            email: siteConfig.email,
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
              name: "Services",
              item: `${siteConfig.url}/services`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: service.title,
              item: `${siteConfig.url}/services/${service.slug}`,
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

      <ServiceDetailHero service={service} />

      <SectionNav
        items={[
          { href: "#deliverables", label: "Deliverables" },
          { href: "#process", label: "Process" },
          { href: "#fit", label: "Fit check" },
          { href: "#stack", label: "Stack" },
          ...(proof.length ? [{ href: "#proof", label: "Proof" }] : []),
          ...(faqs.length ? [{ href: "#faq", label: "FAQ" }] : []),
        ]}
      />

      <ServiceDeliverables service={service} />

      <ServiceProcess service={service} />

      <ServiceFitCheck service={service} notAFit={notAFit} />

      <ServiceStack service={service} />

      <ServiceProof proof={proof} />

      {faqs.length ? (
        <section id="faq" className="mx-auto max-w-[1200px] scroll-mt-32 px-4 py-16 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
            <Reveal>
              <SectionHeading
                eyebrow="Questions"
                title="Before you start"
                description="Timeline, scope, stack, and what happens after launch."
              />
            </Reveal>
            <Reveal delay={100}>
              <ServiceFaq items={faqs} />
            </Reveal>
          </div>
        </section>
      ) : null}

      <DetailCta
        eyebrow={`Next step · ${service.shortTitle}`}
        title="Get a practical first-step plan"
        description="Send the context in a few sentences. You will get a buildable scope, the main risks, and a clear recommendation."
        primaryLabel="Discuss this service"
        primaryHref={`/contact?service=${encodeURIComponent(service.title)}`}
      />
    </>
  );
}
