import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Clock, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { TiltCard } from "@/components/tilt-card";
import type { Resource } from "@/data/resources";

export function ResourceCard({ resource, index }: { resource: Resource; index: number }) {
  return (
    <Link href={`/resources/${resource.slug}`} className="group block h-full">
      <TiltCard className="flex h-full flex-col overflow-hidden">
        <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden border-b border-border bg-surface-subtle lg:aspect-[3/1]">
          <div className="absolute top-4 right-4 left-4">
            <Badge className="max-w-full whitespace-normal bg-surface text-text-secondary">
              {`${String(index + 1).padStart(2, "0")} • ${resource.type}`}
            </Badge>
          </div>
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-md border border-accent/20 bg-surface text-accent">
              <FileText className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-[10px] tracking-wider text-text-muted uppercase">Planning tool</p>
              <p className="text-sm font-semibold text-text-primary">Ready to use</p>
            </div>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-4 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-base leading-snug font-semibold tracking-tight text-text-primary transition-colors group-hover:text-accent sm:text-lg">
              {resource.title}
            </h3>
            <ArrowUpRight
              className="mt-0.5 h-4 w-4 shrink-0 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </div>
          <p className="mt-2 text-xs leading-relaxed text-text-secondary sm:text-sm">{resource.description}</p>

          <ul className="mt-4 space-y-2">
            {resource.bullets.slice(0, 2).map((bullet) => (
              <li key={bullet} className="flex gap-2 text-xs text-text-secondary sm:text-sm">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" aria-hidden="true" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
            <Badge>
              <Clock className="mr-1 h-3 w-3" aria-hidden="true" />
              {resource.duration}
            </Badge>
            <Badge>Updated {resource.lastModified}</Badge>
          </div>

          <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-accent">
            View checklist
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </div>
      </TiltCard>
    </Link>
  );
}
