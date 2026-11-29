import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";

const steps = [
  {
    number: "01",
    title: "Scope the real problem",
    description: "We identify the decision, workflow, or risk that the first release must solve.",
  },
  {
    number: "02",
    title: "Design the architecture",
    description: "We define data models, pages, roles, and integrations before writing feature code.",
  },
  {
    number: "03",
    title: "Build in working increments",
    description: "You review a usable product every week, not a slide deck or a promise.",
  },
  {
    number: "04",
    title: "Launch and measure",
    description: "We deploy, validate indexing and forms, then prioritize the next improvement.",
  },
];

export function ProcessTimeline() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-16">
      <Reveal>
        <Badge className="border-accent/20 bg-accent-soft text-accent">The path</Badge>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight sm:text-3xl">Four steps, one visible thread</h2>
            <p className="mt-3 max-w-2xl text-xs leading-relaxed text-text-secondary sm:text-sm">
              Each phase ends with something you can review, test, or use to make the next decision.
            </p>
          </div>
          <Badge>{steps.length} phases</Badge>
        </div>
      </Reveal>

      <div className="relative mt-8 sm:mt-10">
        <div className="absolute top-5 right-[12.5%] left-[12.5%] hidden h-px bg-border lg:block" aria-hidden="true" />
        <ol className="grid gap-3 sm:gap-4 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.number} className="relative">
              <Reveal delay={index * 70}>
                <div className="flex gap-4 lg:block">
                  <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border-4 border-background bg-surface font-mono text-xs font-semibold text-accent shadow-sm lg:mx-auto">
                    {step.number}
                  </span>
                  <div className="flex-1 rounded-lg border border-border bg-surface p-3.5 sm:p-4 lg:mt-4">
                    <p className="font-mono text-[10px] tracking-wider text-text-muted uppercase">Phase {step.number}</p>
                    <h3 className="mt-2 text-sm font-semibold tracking-tight text-text-primary sm:text-base">{step.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-text-secondary sm:text-sm">{step.description}</p>
                  </div>
                </div>
              </Reveal>
              {index < steps.length - 1 ? (
                <span className="absolute top-10 -bottom-4 left-5 w-px bg-border lg:hidden" aria-hidden="true" />
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
