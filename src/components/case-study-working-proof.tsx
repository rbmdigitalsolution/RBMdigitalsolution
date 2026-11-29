import Link from "next/link";
import { ArrowUpRight, Check, Lock, ShieldCheck } from "lucide-react";
import { CaseStudyGallery } from "@/components/case-study-gallery";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { CaseStudy } from "@/data/case-studies";
import { cn } from "@/lib/utils";

export function CaseStudyWorkingProof({
  study,
  contactHref,
}: {
  study: CaseStudy;
  contactHref: string;
}) {
  const proof = study.workingProof;

  if (!proof) {
    return null;
  }

  return (
    <section id="proof" className="scroll-mt-32 border-y border-border bg-surface">
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6">
        <Reveal>
          <Badge className="border-accent/20 bg-accent-soft text-accent">Working proof</Badge>
          <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">What is working today</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
                {proof.intro}
              </p>
            </div>
            <Link
              href={contactHref}
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "w-full shrink-0 justify-center sm:w-auto",
              )}
            >
              Request a walkthrough
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-4 sm:mt-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <Card className="h-full overflow-hidden">
              <CardHeader className="border-b border-border bg-surface-subtle px-4 py-4 sm:px-5">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-border bg-surface">
                    <Lock className="h-4 w-4 text-accent" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] tracking-wider text-text-muted uppercase">
                      Private demo
                    </p>
                    <p className="text-sm font-semibold text-text-primary">Available on request</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-4 sm:p-6">
                <p className="text-sm leading-relaxed text-text-secondary">{proof.demoNote}</p>
                <ul className="mt-4 space-y-2">
                  {proof.checks.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2 text-xs leading-relaxed text-text-secondary sm:text-sm"
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delay={80}>
            <Card className="h-full overflow-hidden">
              <CardHeader className="border-b border-border bg-surface-subtle px-4 py-4 sm:px-5">
                <p className="font-mono text-[10px] tracking-wider text-text-muted uppercase">
                  Proof pack
                </p>
                <p className="mt-1 text-sm font-semibold text-text-primary">
                  Walkthrough, screenshots, and technical evidence
                </p>
              </CardHeader>
              <CardContent className="p-4 sm:p-6">
                <ul className="grid gap-3 sm:grid-cols-2">
                  {proof.evidence.map((item) => (
                    <li
                      key={item.label}
                      className="rounded-md border border-border bg-surface-subtle/60 p-3"
                    >
                      <p className="text-sm font-semibold text-text-primary">{item.label}</p>
                      <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                        {item.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </Reveal>
        </div>

        {proof.screenshots?.length ? (
          <Reveal delay={120}>
            <CaseStudyGallery screenshots={proof.screenshots} />
          </Reveal>
        ) : null}

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <Card className="h-full overflow-hidden">
              <CardHeader className="border-b border-border bg-surface-subtle px-4 py-4 sm:px-5">
                <p className="font-mono text-[10px] tracking-wider text-text-muted uppercase">
                  Role matrix
                </p>
                <p className="mt-1 text-sm font-semibold text-text-primary">
                  Access enforced in the API, not only hidden in the UI
                </p>
              </CardHeader>
              <CardContent className="p-0">
                <dl className="divide-y divide-border">
                  {proof.roleMatrix.map((row) => (
                    <div
                      key={row.role}
                      className="grid gap-1 px-4 py-3 sm:grid-cols-[110px_1fr] sm:gap-4 sm:px-6 sm:py-4"
                    >
                      <dt className="text-sm font-semibold text-text-primary">{row.role}</dt>
                      <dd className="text-xs leading-relaxed text-text-secondary sm:text-sm">
                        {row.access}
                      </dd>
                    </div>
                  ))}
                </dl>
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delay={80}>
            <Card className="h-full overflow-hidden">
              <CardHeader className="border-b border-border bg-surface-subtle px-4 py-4 sm:px-5">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-border bg-surface">
                    <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] tracking-wider text-text-muted uppercase">
                      Confidentiality
                    </p>
                    <p className="text-sm font-semibold text-text-primary">
                      What is shown, what is withheld
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-4 sm:p-6">
                <p className="text-sm leading-relaxed text-text-secondary">
                  {proof.confidentiality}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {proof.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
