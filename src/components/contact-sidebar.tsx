import { Mail, MessageSquareText, ShieldCheck } from "lucide-react";
import { CalendlyButton } from "@/components/calendly-button";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@/lib/site";

export function ContactSidebar() {
  return (
    <Reveal>
      <Card className="overflow-hidden">
        <div className="border-b border-border p-4 sm:p-6">
          <p className="font-mono text-xs tracking-wide text-text-muted uppercase">Other ways to connect</p>
          <h2 className="mt-2 text-lg font-semibold tracking-tight sm:text-xl">Choose the route that fits</h2>
        </div>

        <div className="divide-y divide-border">
          <div className="p-4 sm:p-6">
            <div className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <div className="min-w-0">
                <p className="font-mono text-xs tracking-wide text-text-muted uppercase">Direct email</p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="mt-2 block break-all text-xs font-semibold text-text-primary hover:text-accent sm:text-sm"
                >
                  {siteConfig.email}
                </a>
                <p className="mt-2 text-xs leading-relaxed text-text-secondary sm:text-sm">
                  Best for detailed briefs, links to repos, or questions that need a written answer.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-start sm:justify-between sm:p-6">
            <div className="flex gap-3">
              <MessageSquareText className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <p className="font-mono text-xs tracking-wide text-text-muted uppercase">Live conversation</p>
                <h3 className="mt-2 text-sm font-semibold text-text-primary">Discovery call</h3>
                <p className="mt-2 text-xs leading-relaxed text-text-secondary sm:text-sm">
                  Talk through the workflow and constraints before writing anything.
                </p>
              </div>
            </div>
            <CalendlyButton
              label="Open Calendly"
              variant="outline"
              size="sm"
              className="w-full shrink-0 sm:w-auto"
            />
          </div>

          <div className="flex gap-3 bg-surface-subtle/60 p-4 sm:p-6">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            <div>
              <p className="font-mono text-xs tracking-wide text-text-muted uppercase">Current availability note</p>
              <p className="mt-2 text-xs leading-relaxed text-text-secondary sm:text-sm">
                If you found this site through Upwork, reply on Upwork before any external conversation so the work stays compliant with platform terms.
              </p>
            </div>
          </div>
        </div>
      </Card>
    </Reveal>
  );
}
