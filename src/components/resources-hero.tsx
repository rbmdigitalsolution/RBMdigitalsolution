import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const usageSteps = [
  {
    title: "Pick the closest tool",
    detail: "Start with the checklist that matches the decision in front of you.",
  },
  {
    title: "Answer honestly",
    detail: "Gaps are useful. They show where the real technical risk sits.",
  },
  {
    title: "Pressure-test it",
    detail: "Send the answers if you want a direct second opinion on scope.",
  },
];

const badges = ["No account required", "Direct download", "Built from real delivery questions"];

export function ResourcesHero() {
  return (
    <section className="border-b border-border bg-surface-subtle">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-14 lg:py-20">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Resources" }]} />
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-10">
          <Reveal>
            <p className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">Free resources</p>
            <h1 className="mt-3 max-w-2xl text-[2rem] leading-[1.08] font-bold tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
              Free SaaS, ERP, and Next.js planning resources
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
              Each checklist is built from the questions that should be answered before scope, migration, or internal tooling begins.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#checklists"
                className={cn(buttonVariants({ size: "lg" }), "w-full justify-center sm:w-auto")}
              >
                Browse checklists
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "w-full justify-center sm:w-auto",
                )}
              >
                Discuss your scope
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-1.5 sm:gap-2">
              {badges.map((badge) => (
                <Badge key={badge}>{badge}</Badge>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-lg border border-border bg-surface p-4 shadow-[0_12px_32px_rgba(15,23,42,0.06)] sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-xs tracking-wide text-text-muted uppercase">How to use these</p>
                <Badge>{usageSteps.length} steps</Badge>
              </div>
              <ol className="mt-5 space-y-4">
                {usageSteps.map((step, index) => (
                  <li key={step.title} className="flex gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-accent/20 bg-accent-soft font-mono text-[10px] font-semibold text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-text-primary sm:text-base">{step.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-text-secondary sm:text-sm">{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-5 flex items-start gap-2 rounded-md border border-border bg-surface-subtle p-3">
                <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-text-muted">
                  No account, no gated PDFs. Download what you need and use it immediately.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
