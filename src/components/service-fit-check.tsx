import Link from "next/link";
import { ArrowUpRight, Check, X } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import type { Service } from "@/data/services";

export function ServiceFitCheck({ service, notAFit }: { service: Service; notAFit: string[] }) {
  return (
    <section id="fit" className="mx-auto max-w-[1200px] scroll-mt-32 px-4 py-16 sm:px-6">
      <Reveal>
        <Badge className="border-accent/20 bg-accent-soft text-accent">Fit check</Badge>
        <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">Is this the right starting point?</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-secondary">
          A quick filter before we talk. If most of the left column sounds familiar, the service is likely a fit.
        </p>
      </Reveal>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-lg border border-success/20 bg-success/5 p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-success/10 text-success">
                <Check className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[10px] tracking-wider text-success uppercase">Good fit</p>
                <h3 className="text-base font-semibold text-text-primary sm:text-lg">This service helps when</h3>
              </div>
            </div>
            <ul className="mt-5 space-y-3">
              {service.audience.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-text-secondary">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="h-full rounded-lg border border-border bg-surface-subtle p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-border bg-surface text-text-muted">
                <X className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[10px] tracking-wider text-text-muted uppercase">Not a fit</p>
                <h3 className="text-base font-semibold text-text-primary sm:text-lg">Better to wait if</h3>
              </div>
            </div>
            <ul className="mt-5 space-y-3">
              {notAFit.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-text-secondary">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-text-muted" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <Reveal delay={120}>
        <div className="mt-4 flex flex-col gap-3 rounded-lg border border-border bg-surface p-4 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-text-secondary">Two or more on the right? We should probably talk about sequencing first.</p>
          <Link
            href={`/contact?service=${encodeURIComponent(service.title)}`}
            className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-1 rounded-md border border-accent/20 bg-accent-soft px-3 py-2 font-semibold text-accent transition-colors hover:text-accent-hover sm:w-auto sm:border-0 sm:bg-transparent sm:p-0 sm:justify-start"
          >
            Discuss the fit
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
