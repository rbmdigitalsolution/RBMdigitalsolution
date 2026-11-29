import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/case-studies";
import { resources } from "@/data/resources";
import { services } from "@/data/services";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { path: "/", lastModified: "2026-11-29", changeFrequency: "monthly", priority: 1 },
    { path: "/services", lastModified: "2026-11-29", changeFrequency: "monthly", priority: 0.8 },
    { path: "/work", lastModified: "2026-11-29", changeFrequency: "monthly", priority: 0.7 },
    { path: "/resources", lastModified: "2026-11-29", changeFrequency: "monthly", priority: 0.6 },
    { path: "/process", lastModified: "2026-11-29", changeFrequency: "monthly", priority: 0.6 },
    { path: "/about", lastModified: "2026-11-29", changeFrequency: "yearly", priority: 0.5 },
    { path: "/contact", lastModified: "2026-11-29", changeFrequency: "yearly", priority: 0.5 },
    { path: "/privacy", lastModified: "2026-11-27", changeFrequency: "yearly", priority: 0.2 },
    { path: "/terms", lastModified: "2026-11-27", changeFrequency: "yearly", priority: 0.2 },
  ] as const;

  return [
    ...staticPages.map((page) => ({
      url: `${siteConfig.url}${page.path}`,
      lastModified: new Date(page.lastModified),
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    })),
    ...services.map((service) => ({
      url: `${siteConfig.url}/services/${service.slug}`,
      lastModified: new Date(service.lastModified),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...caseStudies.map((study) => ({
      url: `${siteConfig.url}/work/${study.slug}`,
      lastModified: new Date(study.lastModified),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
    ...resources.map((resource) => ({
      url: `${siteConfig.url}/resources/${resource.slug}`,
      lastModified: new Date(resource.lastModified),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
