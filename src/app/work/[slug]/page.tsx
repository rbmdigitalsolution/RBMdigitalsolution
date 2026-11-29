import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyArchitecture } from "@/components/case-study-architecture";
import { CaseStudyHero } from "@/components/case-study-hero";
import { CaseStudyOutcome } from "@/components/case-study-outcome";
import { CaseStudyRelatedServices } from "@/components/case-study-related-services";
import { CaseStudyStory } from "@/components/case-study-story";
import { CaseStudyWorkingProof } from "@/components/case-study-working-proof";
import { DetailCta } from "@/components/detail-cta";
import { SectionNav } from "@/components/section-nav";
import { StructuredData } from "@/components/structured-data";
import { caseStudies } from "@/data/case-studies";
import { services } from "@/data/services";
import { siteConfig } from "@/lib/site";

export const instant = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyOrUndefined(slug);

  if (!study) {
    return { title: "Case study not found" };
  }

  const title = study.seoTitle ?? study.title;
  const description = study.seoDescription ?? study.summary;

  return {
    title,
    description,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: {
      type: "article",
      siteName: siteConfig.name,
      locale: "en_US",
      title: `${title} | ${siteConfig.name}`,
      description,
      url: `/work/${study.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
    },
  };
}

function getCaseStudyOrUndefined(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyOrUndefined(slug);

  if (!study) {
    notFound();
  }

  const relatedServices = services.filter((service) => service.proofSlugs.includes(study.slug));
  const contactHref = relatedServices[0]
    ? `/contact?service=${encodeURIComponent(relatedServices[0].title)}`
    : "/contact";
  const firstScreenshot = study.workingProof?.screenshots?.[0]?.src;

  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: study.title,
          description: study.summary,
          dateModified: study.lastModified,
          inLanguage: "en",
          articleSection: study.industry,
          ...(firstScreenshot ? { image: `${siteConfig.url}${firstScreenshot}` } : {}),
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
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": `${siteConfig.url}/work/${study.slug}`,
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
              name: "Work",
              item: `${siteConfig.url}/work`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: study.title,
              item: `${siteConfig.url}/work/${study.slug}`,
            },
          ],
        }}
      />

      <CaseStudyHero study={study} relatedServices={relatedServices} />

      <SectionNav
        items={[
          { href: "#challenge", label: "Challenge" },
          { href: "#solution", label: "Solution" },
          ...(study.workingProof ? [{ href: "#proof", label: "Working proof" }] : []),
          { href: "#outcome", label: "Outcome" },
          ...(relatedServices.length ? [{ href: "#related", label: "Related services" }] : []),
        ]}
      />

      <CaseStudyStory study={study} />

      <CaseStudyWorkingProof study={study} contactHref={contactHref} />

      <CaseStudyOutcome study={study} />

      <CaseStudyArchitecture study={study} />

      <CaseStudyRelatedServices relatedServices={relatedServices} />

      <DetailCta
        eyebrow="Similar project"
        title={study.cta}
        description="Share the workflow, constraints, and success criteria. You will get a first release plan with clear boundaries."
        primaryLabel="Start a project"
        primaryHref={contactHref}
      />
    </>
  );
}
