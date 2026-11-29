import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CaseStudyCard } from "@/components/case-study-card";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import type { CaseStudy } from "@/data/case-studies";

export function ServiceProof({ proof }: { proof: CaseStudy[] }) {
  if (!proof.length) {
    return null;
  }

  return (
    <section id="proof" className="mx-auto max-w-[1200px] scroll-mt-32 px-4 py-16 sm:px-6">
      <Reveal>
        <Badge className="border-accent/20 bg-accent-soft text-accent">Proof</Badge>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Related proof</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-secondary">
              The same delivery model applied to real workflows. Read the problem, the build, and the outcome.
            </p>
          </div>
          <Link
            href="/work"
            className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-1 rounded-md border border-accent/20 bg-accent-soft px-3 py-2 text-sm font-semibold text-accent transition-colors hover:text-accent-hover sm:w-auto sm:justify-start sm:border-0 sm:bg-transparent sm:p-0"
          >
            All case studies
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </Reveal>

      <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2">
        {proof.map((study, index) => (
          <Reveal key={study.slug} delay={index * 70}>
            <CaseStudyCard study={study} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
