"use client";

import dynamic from "next/dynamic";
import { LazySectionSkeleton } from "@/components/lazy/section-skeleton";

const WorkingAgreementTimeline = dynamic(
  () =>
    import("@/components/working-agreement-timeline").then(
      (mod) => mod.WorkingAgreementTimeline,
    ),
  {
    loading: () => <LazySectionSkeleton rows={3} />,
  },
);

export function LazyWorkingAgreementTimeline({
  items,
}: {
  items: { title: string; detail: string }[];
}) {
  return <WorkingAgreementTimeline items={items} />;
}
