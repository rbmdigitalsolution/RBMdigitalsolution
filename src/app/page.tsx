import type { Metadata } from "next";
import { CtaBanner } from "@/components/cta-banner";
import { HomeHero } from "@/components/home-hero";
import { HomeProofBandSection } from "@/components/home-proof-band-section";
import { HomeProofSection } from "@/components/home-proof-section";
import { HomeProcessSection } from "@/components/home-process-section";
import { HomeResourceList } from "@/components/home-resource-list";
import { HomeServicesSection } from "@/components/home-services-section";
import { HomeTicker } from "@/components/home-ticker";
import { StructuredData } from "@/components/structured-data";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: siteConfig.title },
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_US",
    title: siteConfig.title,
    description: siteConfig.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

export default function HomePage() {
  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: siteConfig.name,
          url: siteConfig.url,
          description: siteConfig.description,
          inLanguage: "en",
        }}
      />

      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Core services",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "SaaS MVP Development",
              url: `${siteConfig.url}/services/saas-mvp-development`,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Custom ERP and Business Portals",
              url: `${siteConfig.url}/services/custom-erp-portals`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: "WordPress to Next.js Migration",
              url: `${siteConfig.url}/services/wordpress-to-nextjs-migration`,
            },
          ],
        }}
      />

      <HomeHero />

      <HomeTicker />

      <HomeProofBandSection />

      <HomeServicesSection />

      <HomeProofSection />

      <HomeProcessSection />

      <HomeResourceList />

      <CtaBanner />
    </>
  );
}
