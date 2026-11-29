import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function CtaBanner({
  eyebrow = "Next step",
  title = "Ready to build the right thing first?",
  description = "Share the workflow, product idea, or migration you want to fix. You will get a practical scope and a clear technical starting point.",
  secondaryLabel = "See the audit offer",
  secondaryHref = "/services/wordpress-to-nextjs-migration",
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="py-12 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <Card className="overflow-hidden border-0 bg-surface-dark text-text-on-dark">
          <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[1.4fr_0.6fr] lg:items-center lg:p-12">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-sky-300 uppercase">{eyebrow}</p>
              <h2 className="mt-3 max-w-2xl text-xl leading-tight font-bold tracking-tight text-white sm:text-4xl">
                {title}
              </h2>
              <p className="mt-4 max-w-2xl text-xs leading-relaxed text-slate-300 sm:text-base">{description}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link href="/contact" className={cn(buttonVariants({ size: "lg" }), "w-full justify-center sm:w-auto")}>
                Start a project
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={secondaryHref}
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className:
                    "w-full justify-center border-slate-600 bg-transparent text-white hover:bg-slate-800 sm:w-auto",
                })}
              >
                {secondaryLabel}
              </Link>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
