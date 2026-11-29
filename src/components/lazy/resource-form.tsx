"use client";

import dynamic from "next/dynamic";
import { LazyFormSkeleton } from "@/components/lazy/section-skeleton";

const ResourceForm = dynamic(
  () => import("@/components/resource-form").then((mod) => mod.ResourceForm),
  {
    loading: () => <LazyFormSkeleton />,
  },
);

export function LazyResourceForm({
  slug,
  title,
}: {
  slug: string;
  title: string;
}) {
  return <ResourceForm slug={slug} title={title} />;
}
