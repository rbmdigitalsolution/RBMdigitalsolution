import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CaseStudyCard } from "@/components/case-study-card";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { caseStudies } from "@/data/case-studies";

export function HomeProofSection() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:py-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <Reveal>
          <SectionHeading
            eyebrow="Selected proof"
            title="Work that shows the thinking, not just the stack"
            description="ERP, SaaS MVP, and migration case studies with the problem, technical decision, and practical outcome."
            titleClassName="sm:text-5xl"
          />
        </Reveal>
        <Reveal delay={80}>
          <Link
            href="/work"
            className="inline-flex w-fit items-center gap-1 text-sm font-semibold text-accent hover:text-accent-hover"
          >
            All case studies
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {caseStudies.slice(0, 3).map((study, index) => (
          <Reveal key={study.slug} delay={index * 80} className="h-full">
            <CaseStudyCard study={study} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
