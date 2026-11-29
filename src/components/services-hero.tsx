import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Reveal } from "@/components/reveal";
import { buttonVariants } from "@/components/ui/button";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

export function ServicesHero() {
  return (
    <section className="border-b border-border bg-surface-subtle">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-14 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12">
          <div>
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services" }]} />
            <Reveal>
              <p className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">Services</p>
              <h1 className="mt-4 max-w-3xl text-[2rem] leading-[1.08] font-bold tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
                SaaS, ERP, and Next.js services built around the{" "}
                <span className="highlight-mark">bottleneck</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
                We do not sell open-ended months. Each engagement is a focused path to a
                working SaaS MVP, custom ERP portal, or Next.js migration, with a clear
                first deliverable.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact"
                  className={cn(buttonVariants({ size: "lg" }), "w-full justify-center sm:w-auto")}
                >
                  Describe your bottleneck
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="#service-pillars"
                  className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full justify-center sm:w-auto")}
                >
                  Explore the services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-4 gap-y-2 text-xs text-text-muted sm:gap-x-5">
                {["Focused engagements", "Weekly working previews", "Documented handover"].map((item) => (
                  <span key={item} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <div className="relative">
              <div className="rounded-xl border border-border bg-surface p-4 shadow-[0_12px_32px_rgba(15,23,42,0.06)] sm:p-5">
                <div className="flex items-end justify-between gap-4 border-b border-border pb-4">
                  <div>
                    <p className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                      Pick your starting point
                    </p>
                    <p className="mt-1 text-sm font-semibold text-text-primary">{services.length} focused paths</p>
                  </div>
                  <p className="font-mono text-[11px] font-semibold tracking-wider text-text-muted uppercase">
                    {String(services.length).padStart(2, "0")} services
                  </p>
                </div>
                <div className="divide-y divide-border">
                  {services.map((service, index) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="group flex items-center gap-4 py-4"
                    >
                      <span className="font-mono text-xs text-text-muted">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm leading-snug font-semibold text-text-primary transition-colors group-hover:text-accent sm:text-base">
                          {service.shortTitle}
                        </span>
                        <span className="mt-1 block text-xs leading-relaxed text-text-secondary sm:text-sm">
                          {service.outcome}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
                <Link
                  href="#goal-selector"
                  className="group mt-4 flex items-center justify-between gap-3 rounded-lg border border-dashed border-border bg-surface-subtle px-4 py-3 text-sm font-medium text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
                >
                  Not sure which fits? Describe your bottleneck.
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-accent transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
              <div className="absolute -bottom-3 -left-3 hidden rounded-md border border-border bg-surface px-3 py-2 shadow-sm sm:block">
                <p className="font-mono text-[10px] tracking-wider text-text-muted uppercase">Starting point</p>
                <p className="mt-0.5 text-xs font-semibold text-text-primary">Pick the bottleneck</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
