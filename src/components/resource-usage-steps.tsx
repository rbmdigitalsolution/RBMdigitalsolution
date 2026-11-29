import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";

const steps = [
  {
    title: "Set a short session",
    detail: "Use 30 quiet minutes with the people who own the decision.",
  },
  {
    title: "Mark the unknowns",
    detail: "Unclear answers are more useful than confident guesses.",
  },
  {
    title: "Turn gaps into scope",
    detail: "Use the result to decide what belongs in the first release.",
  },
];

export function ResourceUsageSteps() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-16">
      <Reveal>
        <Badge className="border-accent/20 bg-accent-soft text-accent">After download</Badge>
        <h2 className="mt-4 text-xl font-bold tracking-tight sm:text-3xl">How to use it</h2>
        <p className="mt-3 max-w-2xl text-xs leading-relaxed text-text-secondary sm:text-sm">
          Three short moves turn a checklist into a usable scope decision.
        </p>
      </Reveal>

      <div className="relative mt-8 sm:mt-10">
        <div className="absolute top-5 right-[16.6%] left-[16.6%] hidden h-px bg-border md:block" aria-hidden="true" />
        <div className="grid gap-3 sm:gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 70}>
              <div className="relative flex gap-4 md:block">
                <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border-4 border-background bg-accent-soft font-mono text-xs font-semibold text-accent md:mx-auto">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="flex-1 rounded-lg border border-border bg-surface p-4 sm:p-5 md:mt-4">
                  <p className="text-sm font-semibold text-text-primary sm:text-base">{step.title}</p>
                  <p className="mt-2 text-xs leading-relaxed text-text-secondary sm:text-sm">{step.detail}</p>
                </div>
                {index < steps.length - 1 ? (
                  <span className="absolute top-10 -bottom-4 left-5 w-px bg-border md:hidden" aria-hidden="true" />
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
