import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const principles = [
  {
    title: "Scope before code",
    description: "The decision, user, and constraint are written down first.",
  },
  {
    title: "Show working progress",
    description: "Weekly increments are usable, reviewable, and tied to the next decision.",
  },
  {
    title: "Design the data early",
    description: "Schemas, roles, and API contracts are treated as product decisions.",
  },
  {
    title: "Leave the code better",
    description: "Handover includes structure, documentation, and the reasoning behind it.",
  },
];

const badges = [
  "Scope before code",
  "Weekly working previews",
  "Data model + API contracts",
  "Handover-ready codebase",
];

export function AboutHero() {
  return (
    <section className="border-b border-border bg-surface-subtle">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-14 lg:py-20">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-10">
          <Reveal>
            <p className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">About</p>
            <h1 className="mt-3 max-w-2xl text-[2rem] leading-[1.08] font-bold tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
              An engineering-led SaaS, ERP, and Next.js development partner
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
              RBM Digital Solution exists for teams that need software to solve a real operational or product problem, not just look finished in a demo.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className={cn(buttonVariants({ size: "lg" }), "w-full justify-center sm:w-auto")}
              >
                Start a project
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/work"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "w-full justify-center sm:w-auto",
                )}
              >
                See the work
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-1.5 sm:gap-2">
              {badges.map((badge) => (
                <Badge key={badge}>{badge}</Badge>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-lg border border-border bg-surface p-4 shadow-[0_12px_32px_rgba(15,23,42,0.06)] sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-xs tracking-wide text-text-muted uppercase">How we approach the work</p>
                <Badge>{principles.length} principles</Badge>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-text-secondary sm:text-sm">
                Every engagement starts with one question: what must be true for this release to be worth building?
              </p>
              <ul className="mt-5 space-y-4">
                {principles.map((principle) => (
                  <li key={principle.title} className="flex gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-text-primary sm:text-base">{principle.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-text-secondary sm:text-sm">{principle.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
