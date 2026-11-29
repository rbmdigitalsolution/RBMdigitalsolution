import Link from "next/link";
import { ArrowUpRight, Check, FileText, Mail } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

const briefItems = [
  "The problem in plain language",
  "Who is affected and how today",
  "Any known constraints or deadlines",
  "Links to a site, repo, or workflow if useful",
];

const trustItems = ["Practical first step", "Main risks", "Clear next conversation"];

export function ContactHero() {
  return (
    <section className="border-b border-border bg-surface-subtle">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-14 lg:py-20">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-10">
          <Reveal>
            <p className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">Contact</p>
            <h1 className="mt-3 max-w-2xl text-[2rem] leading-[1.08] font-bold tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
              Contact us about your SaaS, ERP, or Next.js project
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
              A short brief is enough. You will get a practical first-step recommendation, the main risks, and a clear next conversation.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#project-brief"
                className={cn(buttonVariants({ size: "lg" }), "w-full justify-center sm:w-auto")}
              >
                Start the brief
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={`mailto:${siteConfig.email}`}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "w-full justify-center sm:w-auto",
                )}
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email us directly
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-4 gap-y-2 text-xs text-text-muted sm:gap-x-5">
              {trustItems.map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-lg border border-border bg-surface p-4 shadow-[0_12px_32px_rgba(15,23,42,0.06)] sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-xs tracking-wide text-text-muted uppercase">What to include in the brief</p>
                <Badge>{briefItems.length} points</Badge>
              </div>
              <ul className="mt-5 space-y-4">
                {briefItems.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                    <p className="text-xs leading-relaxed text-text-secondary sm:text-sm">{item}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-start gap-2 rounded-md border border-border bg-surface-subtle p-3">
                <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-text-muted">
                  No formal document needed. These four points are enough to start a useful conversation.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
