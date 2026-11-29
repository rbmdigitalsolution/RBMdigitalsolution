import Link from "next/link";
import { ArrowUpRight, Check, ListChecks } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import type { Service } from "@/data/services";

export function ServiceDeliverables({ service }: { service: Service }) {
  return (
    <section id="deliverables" className="mx-auto max-w-[1200px] scroll-mt-32 px-4 py-16 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <Reveal>
          <Badge className="border-accent/20 bg-accent-soft text-accent">Scope</Badge>
          <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">What you get</h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-text-secondary">
            Deliverables are tied to the first useful release. Anything beyond that is planned after launch evidence exists.
          </p>
          <div className="mt-6 rounded-lg border border-border bg-surface-subtle p-4">
            <div className="flex items-center gap-2">
              <ListChecks className="h-4 w-4 text-accent" aria-hidden="true" />
              <p className="font-mono text-xs font-semibold tracking-wide text-text-primary uppercase">Scope rule</p>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              Every item below is agreed in writing before build starts. If it is not on the list, it is a separate decision.
            </p>
          </div>
          <Link
            href="/process"
            className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-1 rounded-md border border-accent/20 bg-accent-soft px-3 py-2 text-sm font-semibold text-accent transition-colors hover:text-accent-hover sm:w-auto sm:justify-start sm:border-0 sm:bg-transparent sm:p-0"
          >
            See how we scope work
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </Reveal>

        <div>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-xs tracking-wide text-text-muted uppercase">Included in the first release</p>
            <Badge>{service.deliverables.length} deliverables</Badge>
          </div>
          <ol className="space-y-3">
            {service.deliverables.map((item, index) => (
              <li key={item}>
                <Reveal delay={index * 60}>
                  <div className="flex gap-3 rounded-lg border border-border bg-surface p-4 transition-colors hover:border-border-strong sm:gap-4 sm:p-5">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-accent/20 bg-accent-soft font-mono text-xs font-semibold text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="flex-1 text-sm leading-relaxed text-text-secondary sm:text-base">{item}</p>
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
