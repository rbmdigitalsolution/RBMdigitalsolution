import { ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";

const readingNotes = [
  {
    title: "Problem first",
    detail: "Every case starts with what was broken, not with a feature list.",
  },
  {
    title: "Decision clarity",
    detail: "The important technical risk and the decision that reduced it are made explicit.",
  },
  {
    title: "Practical outcome",
    detail: "Outcomes describe what changed in operation, without invented numbers.",
  },
];

const serviceAreas = ["SaaS MVPs", "Backend + database systems", "ERP portals", "Next.js migrations"];

export function WorkHero({ count }: { count: number }) {
  return (
    <section className="border-b border-border bg-surface-subtle">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-14 lg:py-20">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Work" }]} />
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-10">
          <Reveal>
            <p className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">Selected work</p>
            <h1 className="mt-3 max-w-2xl text-[2rem] leading-[1.08] font-bold tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
              SaaS, ERP, and Next.js case studies
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
              Each example is written around the decision that mattered: what was broken, what risk had to be controlled, and what changed after launch.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {serviceAreas.map((area) => (
                <Badge key={area}>{area}</Badge>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-lg border border-border bg-surface p-4 shadow-[0_12px_32px_rgba(15,23,42,0.06)] sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-xs tracking-wide text-text-muted uppercase">How to read a case</p>
                <Badge>{count} case studies</Badge>
              </div>
              <ol className="mt-5 space-y-4">
                {readingNotes.map((note, index) => (
                  <li key={note.title} className="flex gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-accent/20 bg-accent-soft font-mono text-[10px] font-semibold text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-text-primary sm:text-base">{note.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-text-secondary sm:text-sm">{note.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-5 flex items-start gap-2 rounded-md border border-border bg-surface-subtle p-3">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-text-muted" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-text-muted">
                  Client names and private metrics are intentionally omitted. The focus is on architecture, delivery decisions, and practical outcomes.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
