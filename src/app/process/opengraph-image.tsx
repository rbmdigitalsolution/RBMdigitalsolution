import { createOgImage, ogImageContentType, ogImageSize } from "@/lib/og-image";

export const alt = "SaaS, ERP & Next.js delivery process";
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function Image() {
  return createOgImage({
    eyebrow: "Process",
    title: "SaaS & ERP Development Process",
    description: "A delivery process for SaaS, ERP, and Next.js projects with weekly previews.",
  });
}
