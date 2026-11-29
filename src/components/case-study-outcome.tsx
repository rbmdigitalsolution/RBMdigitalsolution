import { ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import type { CaseStudy } from "@/data/case-studies";

export function CaseStudyOutcome({ study }: { study: CaseStudy }) {
  return (
    <section id="outcome" className="border-y border-border bg-surface-subtle/40">
      <div className="mx-auto max-w-[1200px] scroll-mt-32 px-4 py-16 sm:px-6">
        <Reveal>
          <Badge className="border-success/20 bg-success/5 text-success">Outcome</Badge>
          <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">Practical outcome</h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-text-secondary sm:text-base">{study.impact}</p>
        </Reveal>

        <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-3">
          {study.metrics.map((metric, index) => (
            <Reveal key={metric.label} delay={index * 60}>
              <div className="h-full rounded-lg border border-border bg-surface p-4 sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-xs tracking-wide text-text-muted uppercase">{metric.label}</p>
                  <span className="font-mono text-[10px] text-text-muted">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <p className="mt-3 text-base leading-snug font-semibold text-text-primary sm:text-lg">{metric.value}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
              <div className="h-full rounded-lg border border-border bg-surface p-4 sm:p-5">
              <p className="font-mono text-xs tracking-wide text-text-muted uppercase">Proof points</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {study.proofPoints.map((point) => (
                  <Badge key={point}>{point}</Badge>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="flex h-full items-start gap-3 rounded-lg border border-border bg-background p-4 sm:p-5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-text-muted" aria-hidden="true" />
              <p className="text-xs leading-relaxed text-text-muted sm:text-sm">
                Proof note: client names and private metrics are intentionally omitted. Every point above describes a delivery decision or an observable change, not an invented percentage.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
