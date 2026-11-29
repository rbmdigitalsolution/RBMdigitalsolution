import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CalendlyButton } from "@/components/calendly-button";
import { Reveal } from "@/components/reveal";
import { ServiceVisual } from "@/components/service-visual";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { Service } from "@/data/services";
import { cn } from "@/lib/utils";

const trustItems = [
  "Written scope before code",
  "Weekly working previews",
  "Documented handover",
];

export function ServiceDetailHero({ service }: { service: Service }) {
  return (
    <section className="border-b border-border bg-surface-subtle">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-14 lg:py-20">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: service.title },
          ]}
        />
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start lg:gap-10">
          <Reveal>
            <p className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">Service</p>
            <h1 className="mt-3 max-w-2xl text-[2rem] leading-[1.08] font-bold tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
              {service.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">{service.summary}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                className={cn(buttonVariants({ size: "lg" }), "w-full justify-center sm:w-auto")}
              >
                Discuss this service
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <CalendlyButton variant="outline" label="Book a Discovery Call" size="lg" />
            </div>
            <div className="mt-8 flex flex-wrap gap-x-4 gap-y-2 text-xs text-text-muted sm:gap-x-5">
              {trustItems.map((item) => (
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
                <ServiceVisual slug={service.slug} framed={false} />
                <div className="absolute left-3 top-3 sm:left-4 sm:top-4">
                  <Badge className="bg-surface text-text-secondary">{service.shortTitle}</Badge>
                </div>
              </div>
              <CardHeader className="pt-4 sm:pt-5">
                <p className="font-mono text-xs tracking-wide text-text-muted uppercase">Expected outcome</p>
                <p className="mt-2 text-base leading-relaxed font-medium text-text-primary">{service.outcome}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="font-mono text-xs tracking-wide text-text-muted uppercase">Best fit</p>
                  <ul className="mt-2 space-y-2">
                    {service.audience.slice(0, 2).map((item) => (
                      <li key={item} className="flex gap-2 text-xs text-text-secondary sm:text-sm">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-md border border-border bg-surface-subtle p-3">
                  <p className="font-mono text-[10px] tracking-wider text-text-muted uppercase">First deliverable</p>
                  <p className="mt-1 flex gap-2 text-xs leading-relaxed font-medium text-text-primary sm:text-sm">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" aria-hidden="true" />
                    {service.deliverables[0]}
                  </p>
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
