import { Breadcrumbs } from "@/components/breadcrumbs";
import { Reveal } from "@/components/reveal";
import { StructuredData } from "@/components/structured-data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { siteConfig } from "@/lib/site";

export type LegalSection = {
  title: string;
  body: string;
};

export function LegalPage({
  title,
  crumbLabel,
  path,
  lastUpdated,
  badges,
  sections,
}: {
  title: string;
  crumbLabel: string;
  path: string;
  lastUpdated: string;
  badges: string[];
  sections: LegalSection[];
}) {
  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: siteConfig.url,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: crumbLabel,
              item: `${siteConfig.url}${path}`,
            },
          ],
        }}
      />

      <section className="border-b border-border bg-surface-subtle">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:py-20">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: crumbLabel }]} />
          <div className="grid gap-8 lg:grid-cols-[1fr_0.6fr] lg:items-end">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">Legal</p>
              <h1 className="mt-3 text-[2rem] leading-[1.08] font-bold tracking-tight text-text-primary sm:text-5xl">
                {title}
              </h1>
              <p className="mt-4 text-sm text-text-muted">Last updated: {lastUpdated}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {badges.map((badge) => (
                <Badge key={badge}>{badge}</Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:py-20">
        <div className="grid gap-4 md:grid-cols-2">
          {sections.map((section, index) => (
            <Reveal key={section.title} delay={index * 30}>
              <Card className="h-full">
                <CardContent className="flex h-full flex-col p-5 sm:p-6">
                  <div className="flex items-start gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-accent/20 bg-accent-soft font-mono text-[10px] font-semibold text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="text-base font-semibold tracking-tight text-text-primary">{section.title}</h2>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed break-words text-text-secondary">{section.body}</p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
