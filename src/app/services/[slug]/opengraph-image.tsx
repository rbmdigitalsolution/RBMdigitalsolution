import { getService } from "@/data/services";
import { createOgImage, ogImageContentType, ogImageSize } from "@/lib/og-image";

export const alt = "RBM Digital Solution service preview";
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);

  return createOgImage({
    eyebrow: "Service",
    title: service?.seoTitle ?? service?.title ?? "Services",
    description:
      service?.seoDescription ??
      service?.summary ??
      "SaaS MVP, ERP, and Next.js engineering services.",
  });
}
