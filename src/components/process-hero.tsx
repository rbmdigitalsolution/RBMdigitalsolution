import Link from "next/link";
import { ArrowUpRight, CalendarCheck, Check } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CalendlyButton } from "@/components/calendly-button";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const weeklyRhythm = [
  {
    title: "Monday",
    detail: "Confirm the highest-risk assumption and the exact outcome for the week.",
  },
  {
    title: "Midweek",
    detail: "Show a working preview, including data and error states where relevant.",
  },
  {
    title: "Friday",
    detail: "Decide what stays, what changes, and what belongs in the next increment.",
  },
];

const trustItems = ["Written scope", "Weekly previews", "Documented handover"];

export function ProcessHero() {
  return (
    <section className="border-b border-border bg-surface-subtle">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-14 lg:py-20">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Process" }]} />
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-10">
          <Reveal>
            <p className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">Delivery process</p>
            <h1 className="mt-3 max-w-2xl text-[2rem] leading-[1.08] font-bold tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
              A delivery process for SaaS, ERP, and Next.js projects
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
              The process is deliberately small: define the real problem, make the architecture explicit, build in working increments, then launch and measure.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className={cn(buttonVariants({ size: "lg" }), "w-full justify-center sm:w-auto")}
              >
                Start a project
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <CalendlyButton label="Walk through the process" variant="outline" size="lg" />
            </div>
            <div className="mt-8 flex flex-wrap gap-x-4 gap-y-2 text-xs text-text-muted sm:gap-x-5">
              {trustItems.map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-lg border border-border bg-surface p-4 shadow-[0_12px_32px_rgba(15,23,42,0.06)] sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-xs tracking-wide text-text-muted uppercase">The weekly loop</p>
                <Badge>{weeklyRhythm.length} checkpoints</Badge>
              </div>
              <ol className="mt-5 space-y-4">
                {weeklyRhythm.map((item, index) => (
                  <li key={item.title} className="flex gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-accent/20 bg-accent-soft font-mono text-[10px] font-semibold text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-text-primary sm:text-base">{item.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-text-secondary sm:text-sm">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-5 flex items-start gap-2 rounded-md border border-border bg-surface-subtle p-3">
                <CalendarCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-text-muted">
                  Progress is shown in something you can click, test, or review.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
