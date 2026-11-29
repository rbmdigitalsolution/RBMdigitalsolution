import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { CalendlyButton } from "@/components/calendly-button";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const trustItems = ["Practical first step", "No sales deck", "Direct reply"];

export function DetailCta({
  eyebrow,
  title,
  description,
  primaryLabel,
  primaryHref,
}: {
  eyebrow: string;
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
}) {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-[1200px] overflow-hidden rounded-lg bg-surface-dark text-text-on-dark">
        <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[1.4fr_0.6fr] lg:items-center lg:p-12">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-sky-300 uppercase">{eyebrow}</p>
            <h2 className="mt-3 max-w-2xl text-xl leading-tight font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
              {title}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">{description}</p>
            <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-300 sm:gap-x-5">
              {trustItems.map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link
              href={primaryHref}
              className={cn(buttonVariants({ size: "lg" }), "w-full justify-center sm:w-auto")}
            >
              {primaryLabel}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <CalendlyButton
              label="Book a Discovery Call"
              variant="outline"
              size="lg"
              className="border-slate-600 bg-transparent text-white hover:bg-slate-800"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
