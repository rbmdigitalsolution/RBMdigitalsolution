import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CaseStudyVisual } from "@/components/case-study-visual";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { CaseStudy } from "@/data/case-studies";
import type { Service } from "@/data/services";
import { cn } from "@/lib/utils";

export function CaseStudyHero({ study, relatedServices }: { study: CaseStudy; relatedServices: Service[] }) {
  const contactHref = relatedServices[0]
    ? `/contact?service=${encodeURIComponent(relatedServices[0].title)}`
    : "/contact";
  const coverageItems = [
    "Challenge and constraints",
    "Technical decision",
    ...(study.workingProof ? ["Working proof"] : []),
    "Practical outcome",
  ];

  return (
    <section className="border-b border-border bg-surface-subtle">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-14 lg:py-20">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Work", href: "/work" },
            { label: study.title },
          ]}
        />
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start lg:gap-10">
          <Reveal>
            <p className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
              Case study · {study.industry}
            </p>
            <h1 className="mt-3 max-w-2xl text-[2rem] leading-[1.08] font-bold tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
              {study.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">{study.summary}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {study.stack.map((item) => (
                <Badge key={item}>{item}</Badge>
              ))}
            </div>
            <div className="mt-8">
              <Link
                href={contactHref}
                className={cn(buttonVariants({ size: "lg" }), "w-full justify-center sm:w-auto")}
              >
                {study.cta}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-4 gap-y-2 text-xs text-text-muted sm:gap-x-5">
              {coverageItems.map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <Card className="overflow-hidden border-border bg-surface shadow-[0_12px_32px_rgba(15,23,42,0.06)]">
              <div className="relative aspect-[4/3] overflow-hidden border-b border-border bg-surface-subtle lg:aspect-[3/1]">
                <CaseStudyVisual slug={study.slug} framed={false} />
                <div className="absolute left-3 top-3 sm:left-4 sm:top-4">
                  <Badge className="bg-surface text-text-secondary">Case study</Badge>
                </div>
              </div>
              <CardHeader className="pt-5">
                <p className="font-mono text-xs tracking-wide text-text-muted uppercase">Engagement snapshot</p>
                <p className="mt-2 text-base leading-relaxed font-medium text-text-primary">{study.industry}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="font-mono text-xs tracking-wide text-text-muted uppercase">Connected services</p>
                  {relatedServices.length ? (
                    <ul className="mt-2 space-y-2">
                      {relatedServices.slice(0, 3).map((service) => (
                        <li key={service.slug}>
                          <Link
                            href={`/services/${service.slug}`}
                            className="group inline-flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-accent"
                          >
                            <Check className="h-3.5 w-3.5 shrink-0 text-success" aria-hidden="true" />
                            {service.shortTitle}
                            <ArrowUpRight
                              className="h-3 w-3 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 text-sm text-text-secondary">No linked service yet.</p>
                  )}
                </div>
                <div className="rounded-md border border-border bg-surface-subtle p-3">
                  <p className="font-mono text-[10px] tracking-wider text-text-muted uppercase">Proof focus</p>
                  <p className="mt-1 text-sm leading-relaxed font-medium text-text-primary">{study.proofPoints[0]}</p>
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
