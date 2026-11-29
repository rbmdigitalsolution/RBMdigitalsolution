import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, ClipboardCheck, Table2 } from "lucide-react";
import { NextjsLogo, WordPressLogo } from "@/components/brand-logos";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { resources } from "@/data/resources";

function ResourceMark({ slug }: { slug: string }) {
  if (slug === "saas-mvp-scope-checklist") {
    return <ClipboardCheck className="h-4 w-4" aria-hidden="true" />;
  }

  if (slug === "wordpress-to-nextjs-migration-checklist") {
    return <WordPressLogo className="h-5 w-5" />;
  }

  return <Table2 className="h-4 w-4" aria-hidden="true" />;
}

function MigrationLogoRow() {
  return (
    <span className="mt-3 flex items-center gap-2" aria-hidden="true">
      <span className="grid h-7 w-7 place-items-center rounded-full border border-border bg-surface text-[#21759B]">
        <WordPressLogo className="h-4 w-4" />
      </span>
      <ArrowRight className="h-3.5 w-3.5 text-text-muted" />
      <span className="grid h-7 w-7 place-items-center rounded-full border border-border bg-surface text-text-primary">
        <NextjsLogo className="h-4 w-4" />
      </span>
    </span>
  );
}

export function HomeResourceList() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:py-20">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <SectionHeading
            eyebrow="Free resources"
            title="Start with a sharper checklist"
            description="Practical planning tools for MVP scope, migration risk, and ERP portal readiness."
          />
        </Reveal>
        <Reveal delay={100} className="space-y-4">
          {resources.map((resource) => (
            <Link
              key={resource.slug}
              href={`/resources/${resource.slug}`}
              className="flex items-start gap-3 rounded-lg border border-border bg-surface p-4 transition-colors hover:border-border-strong sm:gap-4 sm:p-5"
            >
              <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-sm bg-accent-soft text-accent">
                <ResourceMark slug={resource.slug} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="block font-semibold text-text-primary">{resource.title}</span>
                  <Badge>{resource.type}</Badge>
                  <Badge>{resource.duration}</Badge>
                </span>
                {resource.slug === "wordpress-to-nextjs-migration-checklist" ? <MigrationLogoRow /> : null}
                <span className="mt-2 block text-sm leading-relaxed text-text-secondary">{resource.description}</span>
              </span>
              <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-text-muted" aria-hidden="true" />
            </Link>
          ))}
          <p className="flex items-start gap-2 text-xs leading-relaxed text-text-muted sm:text-sm">
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" aria-hidden="true" />
            No file uploads required. Direct download after a simple email request.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
