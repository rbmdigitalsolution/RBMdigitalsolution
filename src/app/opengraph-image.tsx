import { createOgImage, ogImageContentType, ogImageSize } from "@/lib/og-image";
import { siteConfig } from "@/lib/site";

export const alt = `${siteConfig.name} — SaaS MVP, ERP, and Next.js development`;
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function Image() {
  return createOgImage({
    eyebrow: "Engineering partner",
    title: siteConfig.title,
    description: siteConfig.description,
  });
}
