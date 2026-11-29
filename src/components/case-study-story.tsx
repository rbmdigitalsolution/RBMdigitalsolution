import { AlertTriangle, Check, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { CaseStudy } from "@/data/case-studies";

export function CaseStudyStory({ study }: { study: CaseStudy }) {
  return (
    <section id="challenge" className="mx-auto max-w-[1200px] scroll-mt-32 px-4 py-16 sm:px-6">
      <Reveal>
        <Badge className="border-accent/20 bg-accent-soft text-accent">Build</Badge>
        <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">Challenge and solution</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-secondary">
          The constraints, the technical risk, and the decisions that shaped the build.
        </p>
      </Reveal>

      <div className="mt-6 grid gap-5 sm:mt-8 md:grid-cols-2">
        <Reveal>
          <Card className="h-full overflow-hidden">
            <div className="flex items-center gap-3 border-b border-border bg-surface-subtle px-4 py-3.5 sm:px-5 sm:py-4">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-border bg-surface font-mono text-xs font-semibold text-text-primary">
                01
              </span>
              <div>
                <p className="font-mono text-[10px] tracking-wider text-text-muted uppercase">The challenge</p>
                <p className="text-sm font-semibold text-text-primary sm:text-base">What was broken</p>
              </div>
              <AlertTriangle className="ml-auto h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
            </div>
            <CardContent className="p-4 sm:p-6">
              <h3 className="text-base leading-snug font-semibold tracking-tight text-text-primary sm:text-lg">{study.challenge}</h3>
              <ul className="mt-4 space-y-2">
                {study.challengeDetails.map((item) => (
                  <li key={item} className="flex gap-2 text-xs leading-relaxed text-text-secondary sm:text-sm">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-text-muted" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-start gap-3 rounded-md border border-amber-200 bg-amber-50 p-3.5 sm:p-4">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-amber-900 sm:text-sm">
                  <span className="font-semibold">Technical risk:</span> {study.technicalRisk}
                </p>
              </div>
            </CardContent>
          </Card>
        </Reveal>

        <Reveal delay={80}>
          <Card id="solution" className="h-full scroll-mt-32 overflow-hidden">
            <div className="flex items-center gap-3 border-b border-border bg-surface-subtle px-4 py-3.5 sm:px-5 sm:py-4">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-border bg-surface font-mono text-xs font-semibold text-text-primary">
                02
              </span>
              <div>
                <p className="font-mono text-[10px] tracking-wider text-text-muted uppercase">The solution</p>
                <p className="text-sm font-semibold text-text-primary sm:text-base">What was built</p>
              </div>
              <CheckCircle2 className="ml-auto h-4 w-4 shrink-0 text-success" aria-hidden="true" />
            </div>
            <CardContent className="p-4 sm:p-6">
              <h3 className="text-base leading-snug font-semibold tracking-tight text-text-primary sm:text-lg">{study.solution}</h3>
              <ul className="mt-4 space-y-2">
                {study.solutionDetails.map((item) => (
                  <li key={item} className="flex gap-2 text-xs leading-relaxed text-text-secondary sm:text-sm">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
