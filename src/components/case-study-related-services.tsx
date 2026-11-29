import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import type { Service } from "@/data/services";

export function CaseStudyRelatedServices({ relatedServices }: { relatedServices: Service[] }) {
  if (!relatedServices.length) {
    return null;
  }

  return (
    <section id="related" className="border-t border-border">
      <div className="mx-auto max-w-[1200px] scroll-mt-32 px-4 py-16 sm:px-6">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
            <div>
              <Badge className="border-accent/20 bg-accent-soft text-accent">Services</Badge>
              <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">Related services</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-secondary">
                The delivery services behind this case.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-1 rounded-md border border-accent/20 bg-accent-soft px-3 py-2 text-sm font-semibold text-accent transition-colors hover:text-accent-hover sm:w-auto sm:justify-start sm:border-0 sm:bg-transparent sm:p-0"
            >
              All services
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2">
          {relatedServices.map((service, index) => (
            <Reveal key={service.slug} delay={index * 70}>
              <Link
                href={`/services/${service.slug}`}
                className="group flex h-full flex-col rounded-lg border border-border bg-surface p-4 transition-all duration-300 hover:border-border-strong hover:shadow-[0_12px_28px_rgba(15,23,42,0.06)] sm:p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <Badge className="border-accent/20 bg-accent-soft text-accent">{service.shortTitle}</Badge>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-3 text-base leading-snug font-semibold tracking-tight text-text-primary sm:text-lg">
                  {service.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-text-secondary sm:text-sm">{service.summary}</p>
                <p className="mt-4 rounded-md bg-surface-subtle p-3 text-xs leading-relaxed text-text-secondary">
                  {service.outcome}
                </p>
                <span className="mt-auto inline-flex min-h-11 w-full items-center justify-center gap-1 rounded-md border border-accent/20 bg-accent-soft px-3 py-2 text-sm font-semibold text-accent sm:w-auto sm:justify-start sm:border-0 sm:bg-transparent sm:p-0">
                  View service
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
