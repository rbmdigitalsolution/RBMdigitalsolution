"use client";

import dynamic from "next/dynamic";
import { LazySectionSkeleton } from "@/components/lazy/section-skeleton";

const ServiceFaq = dynamic(
  () => import("@/components/service-faq").then((mod) => mod.ServiceFaq),
  {
    loading: () => <LazySectionSkeleton rows={4} />,
  },
);

export function LazyServiceFaq({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  return <ServiceFaq items={items} />;
}
