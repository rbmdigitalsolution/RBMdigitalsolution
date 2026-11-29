import { Database } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import type { CaseStudy } from "@/data/case-studies";

export function CaseStudyArchitecture({ study }: { study: CaseStudy }) {
  return (
    <section className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-16">
      <div className="grid gap-6 sm:gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <Reveal>
          <Badge className="border-accent/20 bg-accent-soft text-accent">Architecture</Badge>
          <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">Backend + database decisions</h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-text-secondary">
            These are architecture choices visible in the case, not invented performance numbers.
          </p>
          <div className="mt-5 inline-flex self-start items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs text-text-secondary">
            <Database className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            No invented benchmarks
          </div>
        </Reveal>

        <div className="grid gap-3">
          {study.backendProof.map((item, index) => (
            <Reveal key={item} delay={index * 60}>
              <div className="flex gap-3 rounded-lg border border-border bg-surface p-4 transition-colors hover:border-border-strong sm:gap-4 sm:p-5">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-accent/20 bg-accent-soft font-mono text-[10px] font-semibold text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-xs leading-relaxed text-text-secondary sm:text-sm">{item}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
