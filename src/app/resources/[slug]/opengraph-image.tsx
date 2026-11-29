import { getResource } from "@/data/resources";
import { createOgImage, ogImageContentType, ogImageSize } from "@/lib/og-image";

export const alt = "RBM Digital Solution resource preview";
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resource = getResource(slug);

  return createOgImage({
    eyebrow: "Checklist",
    title: resource?.seoTitle ?? resource?.title ?? "Resources",
    description:
      resource?.seoDescription ??
      resource?.description ??
      "Free planning checklists for SaaS MVPs, ERP portals, and Next.js migrations.",
  });
}
