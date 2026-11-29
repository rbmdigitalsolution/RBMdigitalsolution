import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CaseStudyVisual } from "@/components/case-study-visual";
import type { CaseStudy } from "@/data/case-studies";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <Link href={`/work/${study.slug}`} className="block h-full">
      <Card className="group flex h-full flex-col overflow-hidden transition-all duration-300 hover:border-border-strong hover:shadow-[0_12px_28px_rgba(15,23,42,0.06)]">
        <div className="relative aspect-[3/2] overflow-hidden border-b border-border bg-surface-subtle sm:aspect-[5/2]">
          <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
            <CaseStudyVisual slug={study.slug} framed={false} />
          </div>
        </div>
        <CardHeader className="px-4 pt-4 sm:px-6 sm:pt-5">
          <div className="flex items-center justify-between gap-3">
            <p className="font-mono text-xs tracking-wide text-text-muted uppercase">{study.industry}</p>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </div>
          <h3 className="mt-2 text-base leading-snug font-semibold tracking-tight text-text-primary sm:text-lg">
            {study.title}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-text-secondary sm:text-sm">{study.summary}</p>
        </CardHeader>
        <CardContent className="mt-auto space-y-3 px-4 pt-0 pb-4 sm:px-6 sm:pb-6">
          <Badge>{study.proofPoints[0]}</Badge>
          <div className="flex flex-wrap gap-1.5">
            {study.stack.slice(0, 3).map((item) => (
              <Badge key={item}>{item}</Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
