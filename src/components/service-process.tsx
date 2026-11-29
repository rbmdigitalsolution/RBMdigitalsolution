import { CalendarCheck } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import type { Service } from "@/data/services";

export function ServiceProcess({ service }: { service: Service }) {
  return (
    <section id="process" className="border-y border-border bg-surface-subtle/40">
      <div className="mx-auto max-w-[1200px] scroll-mt-32 px-4 py-16 sm:px-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <Badge className="border-accent/20 bg-accent-soft text-accent">Delivery</Badge>
            <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">How it runs</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-secondary">
              A weekly rhythm keeps the work visible: scope, build, review, and launch evidence. No black-box handoff.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <span className="inline-flex self-start items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-text-secondary sm:self-auto">
              <CalendarCheck className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              Weekly working previews
            </span>
          </Reveal>
        </div>

        <div className="relative mt-8 sm:mt-10">
          <div className="absolute top-5 right-[12.5%] left-[12.5%] hidden h-px bg-border lg:block" aria-hidden="true" />
          <ol className="grid gap-4 lg:grid-cols-4">
            {service.process.map((item, index) => (
              <li key={item} className="relative">
                <Reveal delay={index * 70}>
                  <div className="flex gap-4 lg:block">
                    <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border-4 border-surface-subtle bg-surface font-mono text-xs font-semibold text-accent shadow-sm lg:mx-auto">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1 rounded-lg border border-border bg-surface p-4 sm:p-5 lg:mt-4">
                      <p className="font-mono text-[10px] tracking-wider text-text-muted uppercase">Stage {index + 1}</p>
                      <p className="mt-2 text-sm leading-relaxed text-text-secondary sm:text-base">{item}</p>
                    </div>
                  </div>
                </Reveal>
                {index < service.process.length - 1 ? (
                  <span className="absolute top-11 bottom-0 left-5 w-px bg-border lg:hidden" aria-hidden="true" />
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
