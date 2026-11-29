import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ServiceVisual } from "@/components/service-visual";
import { TiltCard } from "@/components/tilt-card";
import type { Service } from "@/data/services";

export function ServicePillarCard({
  service,
  index,
}: {
  service: Service;
  index: number;
}) {
  return (
    <Link href={`/services/${service.slug}`} className="block h-full">
      <TiltCard className="flex h-full flex-col overflow-hidden">
        <div className="relative aspect-[4/3] overflow-hidden border-b border-border bg-surface-subtle lg:aspect-[3/1]">
          <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
            <ServiceVisual slug={service.slug} framed={false} />
          </div>
          <div className="absolute left-3 right-3 top-3 sm:left-4 sm:right-4 sm:top-4">
            <Badge className="max-w-full whitespace-normal bg-surface text-text-secondary">
              {`${String(index + 1).padStart(2, "0")} / ${service.shortTitle}`}
            </Badge>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg leading-snug font-semibold tracking-tight text-text-primary transition-colors group-hover:text-accent sm:text-xl">
              {service.title}
            </h3>
            <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </div>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary">{service.summary}</p>

          <div className="mt-4 rounded-md border border-border bg-surface-subtle p-3">
            <p className="font-mono text-[10px] tracking-wider text-text-muted uppercase">Outcome</p>
            <p className="mt-1 text-xs leading-relaxed font-medium text-text-primary sm:text-sm">{service.outcome}</p>
          </div>

          <ul className="mt-4 space-y-2">
            {service.deliverables.slice(0, 2).map((item) => (
              <li key={item} className="flex gap-2 text-xs text-text-secondary sm:text-sm">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
            {service.stack.slice(0, 4).map((item) => (
              <Badge key={item}>{item}</Badge>
            ))}
          </div>

          <span className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-1 rounded-md border border-accent/20 bg-accent-soft px-3 py-2 text-sm font-semibold text-accent sm:w-auto sm:justify-start sm:border-0 sm:bg-transparent sm:p-0">
            Explore service
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </div>
      </TiltCard>
    </Link>
  );
}
