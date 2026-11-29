import { createOgImage, ogImageContentType, ogImageSize } from "@/lib/og-image";

export const alt = "Free SaaS, ERP & Next.js resources";
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function Image() {
  return createOgImage({
    eyebrow: "Resources",
    title: "SaaS, ERP & Next.js Resources",
    description: "Free checklists for MVP scope, ERP readiness, and WordPress to Next.js migration.",
  });
}
