import { createOgImage, ogImageContentType, ogImageSize } from "@/lib/og-image";

export const alt = "About RBM Digital Solution";
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function Image() {
  return createOgImage({
    eyebrow: "About",
    title: "Engineering-led SaaS & ERP Partner",
    description: "See how we scope, build, and hand over SaaS MVPs, ERP portals, and Next.js migrations.",
  });
}
