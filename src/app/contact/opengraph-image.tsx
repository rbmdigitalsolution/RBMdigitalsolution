import { createOgImage, ogImageContentType, ogImageSize } from "@/lib/og-image";

export const alt = "Contact RBM Digital Solution";
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function Image() {
  return createOgImage({
    eyebrow: "Contact",
    title: "Start a SaaS, ERP, or Next.js Project",
    description: "Send the brief and get a practical first-step plan, scope, and technical recommendation.",
  });
}
