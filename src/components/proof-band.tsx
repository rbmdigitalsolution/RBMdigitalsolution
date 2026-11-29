import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

const proofCards = [
  {
    eyebrow: "Case study",
    title: "Enterprise ERP portal",
    description: "Role-based access, approval workflows, audit history, and documented API boundaries.",
    href: "/work/enterprise-erp-portal",
    linkLabel: "Read the case study",
    className: "",
  },
  {
    eyebrow: "Process",
    title: "Scope before build",
    description: "Deliverables, assumptions, and out-of-scope items are agreed before implementation. You review a working increment every week.",
    href: "/process",
    linkLabel: "See the process",
    className: "",
  },
  {
    eyebrow: "Handover",
    title: "Documented handover",
    description: "Repo, docs, and the reasoning behind the build. You keep the code and the context.",
    href: "/about",
    linkLabel: "See how we work",
    className: "sm:col-span-2 md:col-span-1",
  },
];

export function ProofBand() {
  return (
    <div className="mt-8 grid gap-3 sm:grid-cols-2 md:grid-cols-3 md:gap-4">
      {proofCards.map((card, index) => (
        <Reveal key={card.title} delay={index * 70} className={cn("h-full", card.className)}>
          <Link
            href={card.href}
            className="group flex h-full flex-col rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent/30 hover:bg-accent-soft/30 sm:p-6"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2 font-mono text-[10px] tracking-wider text-text-muted uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                {card.eyebrow}
              </span>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface-subtle text-text-muted transition-colors group-hover:border-accent/20 group-hover:bg-accent-soft group-hover:text-accent">
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>

            <h3 className="mt-5 text-lg font-semibold tracking-tight text-text-primary">{card.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">{card.description}</p>

            <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-accent">
              {card.linkLabel}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
