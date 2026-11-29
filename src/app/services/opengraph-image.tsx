import { createOgImage, ogImageContentType, ogImageSize } from "@/lib/og-image";

export const alt = "SaaS, ERP & Next.js services";
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function Image() {
  return createOgImage({
    eyebrow: "Services",
    title: "SaaS, ERP & Next.js Services",
    description: "Focused engineering for SaaS MVPs, custom ERP portals, and Next.js migrations.",
  });
}
