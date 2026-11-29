import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EngineeringServiceCard } from "@/components/engineering-service-card";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { services } from "@/data/services";

export function HomeServicesSection() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 pt-10 pb-16 sm:px-6 sm:pt-12 lg:pt-14 lg:pb-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <Reveal>
          <SectionHeading
            eyebrow="Built for clarity"
            title="SaaS, ERP, and Next.js services"
            description="How we help founders, operations teams, and agencies ship reliable first releases, migrations, and custom systems."
            titleClassName="sm:text-5xl"
          />
        </Reveal>
        <Reveal delay={80}>
          <Link
            href="/services"
            className="inline-flex w-fit items-center gap-1 text-sm font-semibold text-accent hover:text-accent-hover"
          >
            All services
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {services.map((service, index) => (
          <Reveal key={service.slug} delay={index * 70} className="h-full">
            <EngineeringServiceCard service={service} index={index} />
          </Reveal>
        ))}
        <Reveal delay={services.length * 70} className="h-full">
          <div className="flex h-full flex-col rounded-xl border border-dashed border-border bg-surface-subtle/60 p-5 sm:p-7">
            <Badge className="w-fit bg-surface text-text-secondary">
              Not sure where to start?
            </Badge>
            <h3 className="mt-5 text-xl font-bold tracking-tight text-text-primary sm:text-2xl">
              Bring the bottleneck, not a perfect brief.
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-text-secondary sm:text-sm">
              Tell us what is slow, manual, or hard to trust. We will recommend the
              smallest useful first release and the service that fits it.
            </p>
            <Link
              href="/contact"
              className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-semibold text-accent hover:text-accent-hover"
            >
              Discuss the problem
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
