import { createOgImage, ogImageContentType, ogImageSize } from "@/lib/og-image";

export const alt = "SaaS, ERP & Next.js case studies";
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function Image() {
  return createOgImage({
    eyebrow: "Work",
    title: "SaaS, ERP & Next.js Case Studies",
    description: "Selected work in SaaS MVPs, custom ERP portals, and WordPress to Next.js migrations.",
  });
}
