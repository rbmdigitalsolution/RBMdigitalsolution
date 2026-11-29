import Link from "next/link";
import { Check, Clock, FileText } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { LazyResourceForm } from "@/components/lazy/resource-form";
import { RequestFileButton } from "@/components/request-file-button";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Resource } from "@/data/resources";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function ResourceDetailHero({ resource }: { resource: Resource }) {
  return (
    <section className="border-b border-border bg-surface-subtle">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-14 lg:py-20">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Resources", href: "/resources" },
            { label: resource.title },
          ]}
        />
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-10">
          <Reveal>
            <div className="flex flex-wrap items-center gap-2">
              <Badge>{resource.type}</Badge>
              <Badge>{resource.duration}</Badge>
              <Badge>Updated {resource.lastModified}</Badge>
            </div>
            <h1 className="mt-5 max-w-2xl text-[2rem] leading-[1.08] font-bold tracking-tight text-text-primary sm:text-5xl">
              {resource.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
              {resource.description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <RequestFileButton />
              <Link
                href="/resources"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "w-full justify-center sm:w-auto",
                )}
              >
                All resources
              </Link>
            </div>
            <div className="mt-8 rounded-lg border border-border bg-surface p-4 sm:p-5">
              <p className="flex items-center gap-2 font-mono text-xs tracking-wide text-text-muted uppercase">
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                What this answers
              </p>
              <ul className="mt-4 space-y-3">
                {resource.bullets.map((item) => (
                  <li key={item} className="flex gap-3 text-xs text-text-secondary sm:text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <Card id="request-file" className="scroll-mt-24 overflow-hidden">
              <div className="flex items-center gap-2 border-b border-border bg-surface-subtle/40 px-4 py-4 text-xs text-text-muted sm:px-5">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{resource.duration}</span>
              </div>
              <CardContent className="p-5 sm:p-6">
                <p className="font-mono text-xs tracking-wide text-text-muted uppercase">Get the file</p>
                <h2 className="mt-2 text-xl font-semibold tracking-tight">Request the direct download</h2>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  Leave your email and role. The request is delivered to {siteConfig.email}; no file upload or account is required.
                </p>
                <div className="mt-5">
                  <LazyResourceForm slug={resource.slug} title={resource.title} />
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
