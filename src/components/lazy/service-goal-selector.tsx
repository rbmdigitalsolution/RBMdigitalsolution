"use client";

import dynamic from "next/dynamic";
import { LazySectionSkeleton } from "@/components/lazy/section-skeleton";

const ServiceGoalSelector = dynamic(
  () =>
    import("@/components/service-goal-selector").then(
      (mod) => mod.ServiceGoalSelector,
    ),
  {
    loading: () => <LazySectionSkeleton rows={2} />,
  },
);

export function LazyServiceGoalSelector() {
  return <ServiceGoalSelector />;
}
