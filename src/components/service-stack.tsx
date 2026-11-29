import { Check, FileCode2 } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import type { Service } from "@/data/services";

const principles = [
  "Chosen for the workflow, not the trend",
  "Small dependency surface",
  "Documented handover",
];

export function ServiceStack({ service }: { service: Service }) {
  return (
    <section id="stack" className="border-y border-border bg-surface-subtle/40">
      <div className="mx-auto max-w-[1200px] scroll-mt-32 px-4 py-16 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <Reveal>
            <Badge className="border-accent/20 bg-accent-soft text-accent">Stack</Badge>
            <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">Typical stack</h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-text-secondary">
              Tools are chosen for the problem, not for novelty. The final architecture is documented and handed over.
            </p>
            <ul className="mt-6 space-y-3">
              {principles.map((item) => (
                <li key={item} className="flex gap-2 text-sm text-text-secondary sm:text-base">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={80}>
            <div className="rounded-lg border border-border bg-surface p-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-xs tracking-wide text-text-muted uppercase">Toolbelt</p>
                <Badge>{service.stack.length} tools</Badge>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5 sm:gap-2">
                {service.stack.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-subtle px-2.5 py-1.5 text-xs font-medium text-text-primary sm:px-3 sm:text-sm"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                    {item}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex items-start gap-3 rounded-lg border border-border bg-surface-subtle p-4">
                <FileCode2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-text-secondary sm:text-sm">
                  The final architecture is documented and handed over, so your team is not locked into a black box.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
