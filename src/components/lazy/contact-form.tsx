"use client";

import dynamic from "next/dynamic";
import { LazyFormSkeleton } from "@/components/lazy/section-skeleton";

const ContactForm = dynamic(
  () => import("@/components/contact-form").then((mod) => mod.ContactForm),
  {
    loading: () => <LazyFormSkeleton />,
  },
);

export function LazyContactForm({
  services,
  defaultService,
}: {
  services: string[];
  defaultService?: string;
}) {
  return <ContactForm services={services} defaultService={defaultService} />;
}
