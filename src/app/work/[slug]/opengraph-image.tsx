import { getCaseStudy } from "@/data/case-studies";
import { createOgImage, ogImageContentType, ogImageSize } from "@/lib/og-image";

export const alt = "RBM Digital Solution case study preview";
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  return createOgImage({
    eyebrow: "Case study",
    title: study?.seoTitle ?? study?.title ?? "Case studies",
    description:
      study?.seoDescription ??
      study?.summary ??
      "Selected work in SaaS MVPs, ERP portals, and Next.js migrations.",
  });
}
