"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, Check, Lightbulb, Table2 } from "lucide-react";
import { WordPressLogo } from "@/components/brand-logos";
import { ServiceVisual } from "@/components/service-visual";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getCaseStudy } from "@/data/case-studies";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

const goals = [
  {
    slug: "saas-mvp-development",
    label: "Validate a product idea",
    detail: "MVP scope → first working release",
  },
  {
    slug: "custom-erp-portals",
    label: "Replace spreadsheet operations",
    detail: "Workflow map → role-based portal",
  },
  {
    slug: "wordpress-to-nextjs-migration",
    label: "Rescue a slow WordPress site",
    detail: "SEO audit �+' safe Next.js rebuild",
  },
];

function GoalIcon({ slug }: { slug: string }) {
  if (slug === "saas-mvp-development") {
    return <Lightbulb className="h-4 w-4" aria-hidden="true" />;
  }

  if (slug === "custom-erp-portals") {
    return <Table2 className="h-4 w-4" aria-hidden="true" />;
  }

  if (slug === "wordpress-to-nextjs-migration") {
    return <WordPressLogo className="h-5 w-5" />;
  }

  return null;
}

export function ServiceGoalSelector() {
  const [activeSlug, setActiveSlug] = useState(goals[0].slug);
  const reduceMotion = useReducedMotion();
  const activeGoal = goals.find((goal) => goal.slug === activeSlug) ?? goals[0];
  const service = services.find((item) => item.slug === activeGoal.slug);

  if (!service) {
    return null;
  }

  const proof = service.proofSlugs[0] ? getCaseStudy(service.proofSlugs[0]) : undefined;

  return (
    <div className="mt-10 grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
      <div className="space-y-3" role="group" aria-label="Choose by goal">
        {goals.map((goal) => {
          const active = goal.slug === activeSlug;

          return (
            <button
              key={goal.slug}
              type="button"
              aria-pressed={active}
              aria-controls="goal-preview"
              onClick={() => setActiveSlug(goal.slug)}
              className={cn(
                "group relative flex w-full items-start gap-3 overflow-hidden rounded-lg border p-3.5 text-left transition-all duration-200 sm:gap-4 sm:p-4",
                active
                  ? "border-accent bg-surface shadow-sm"
                  : "border-border bg-surface/60 hover:border-border-strong hover:bg-surface",
              )}
            >
              {active ? (
                <span className="absolute inset-y-3 left-0 w-0.5 rounded-full bg-accent" aria-hidden="true" />
              ) : null}
              <span
                className={cn(
                  "grid h-9 w-9 shrink-0 place-items-center rounded-md border transition-colors sm:h-10 sm:w-10",
                  active
                    ? "border-accent/20 bg-accent-soft text-accent"
                    : "border-border bg-surface text-text-muted group-hover:text-accent",
                )}
              >
                <GoalIcon slug={goal.slug} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-text-primary sm:text-base">{goal.label}</span>
                  <ArrowRight
                    className={cn(
                      "h-4 w-4 shrink-0 transition-transform",
                      active ? "text-accent" : "text-text-muted group-hover:translate-x-0.5",
                    )}
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-1 block font-mono text-xs leading-relaxed text-text-secondary">{goal.detail}</span>
              </span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={service.slug}
          id="goal-preview"
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="overflow-hidden rounded-xl border border-border bg-surface shadow-[0_12px_32px_rgba(15,23,42,0.06)]"
        >
          <div className="relative aspect-[4/3] overflow-hidden border-b border-border bg-surface-subtle lg:aspect-[3/1]">
            <ServiceVisual slug={service.slug} framed={false} />
            <div className="absolute left-4 top-4">
              <Badge className="bg-surface text-text-secondary">Closest fit</Badge>
            </div>
          </div>

          <div className="p-5 sm:p-6">
            <p className="font-mono text-[10px] font-semibold tracking-wider text-accent uppercase">Recommended path</p>
            <h3 className="mt-2 text-xl font-bold tracking-tight text-text-primary sm:text-2xl">{service.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">{service.summary}</p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-md border border-border bg-surface-subtle p-3">
                <p className="font-mono text-[10px] tracking-wider text-text-muted uppercase">Outcome</p>
                <p className="mt-1 text-sm leading-relaxed font-medium text-text-primary">{service.outcome}</p>
              </div>
              <div className="rounded-md border border-border bg-surface-subtle p-3">
                <p className="font-mono text-[10px] tracking-wider text-text-muted uppercase">First deliverable</p>
                <p className="mt-1 flex gap-2 text-sm leading-relaxed font-medium text-text-primary">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" aria-hidden="true" />
                  {service.deliverables[0]}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {service.stack.slice(0, 4).map((item) => (
                <Badge key={item}>{item}</Badge>
              ))}
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Link
                href={`/services/${service.slug}`}
                className={cn(buttonVariants({ size: "sm" }), "w-full justify-center sm:w-auto")}
              >
                View service
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              {proof ? (
                <Link
                  href={`/work/${proof.slug}`}
                  className="inline-flex w-full items-center justify-center gap-1 text-sm font-semibold text-text-secondary hover:text-accent sm:w-auto sm:justify-start"
                >
                  See related proof
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ) : null}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
