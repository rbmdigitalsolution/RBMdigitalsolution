import Link from "next/link";
import { ArrowRight, Check, Database } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { TiltCard } from "@/components/tilt-card";
import type { Service } from "@/data/services";

const cardMeta: Record<
  string,
  {
    label: string;
    headline: string;
    description: string;
  }
> = {
  "saas-mvp-development": {
    label: "SaaS MVPs",
    headline: "Fast-to-market MVP builds.",
    description:
      "From authentication to databases and billing, we build secure first-release products with robust features that scale.",
  },
  "custom-erp-portals": {
    label: "Business Portals & ERPs",
    headline: "Replace fragile spreadsheets.",
    description:
      "Custom dashboards, CRM tools, inventory, and administrative workflows modeled around your actual operations.",
  },
  "wordpress-to-nextjs-migration": {
    label: "WordPress to Next.js Migrations",
    headline: "SEO-safe headless migrations.",
    description:
      "Boost speed and protect search rankings. Port your existing content with a 301 redirect map and a headless CMS setup.",
  },
};

export function EngineeringServiceCard({
  service,
  index,
}: {
  service: Service;
  index: number;
}) {
  const meta = cardMeta[service.slug];

  if (!meta) {
    return null;
  }

  return (
    <Link href={`/services/${service.slug}`} className="block h-full">
      <TiltCard className="h-full p-5 sm:p-7">
        <div className="grid h-full gap-5 sm:gap-6 xl:grid-cols-[minmax(0,1fr)_200px]">
          <div className="flex h-full min-w-0 flex-col">
            <Badge className="w-fit bg-surface text-text-secondary">
              {String(index + 1).padStart(2, "0")} · {meta.label}
            </Badge>
            <h3 className="mt-5 text-xl font-bold tracking-tight text-text-primary transition-colors group-hover:text-accent sm:text-2xl">
              {meta.headline}
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-text-secondary sm:text-sm">
              {meta.description}
            </p>
            <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
              {service.stack.slice(0, 5).map((tag) => (
                <Badge key={tag} className="border-transparent bg-accent-soft text-text-secondary">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          <div className="w-full max-w-full self-start transition-transform duration-300 group-hover:scale-[1.02] sm:max-w-[240px] xl:w-[200px] xl:max-w-none">
            <EngineeringServiceVisual slug={service.slug} />
          </div>
        </div>
      </TiltCard>
    </Link>
  );
}

function EngineeringServiceVisual({ slug }: { slug: string }) {
  if (slug === "saas-mvp-development") {
    return <SaasVisual />;
  }

  if (slug === "custom-erp-portals") {
    return <ErpVisual />;
  }

  if (slug === "wordpress-to-nextjs-migration") {
    return <MigrationVisual />;
  }

  return null;
}

function SaasVisual() {
  return (
    <div aria-hidden="true" className="rounded-lg border border-border bg-surface p-3 shadow-sm">
      <div className="flex items-center gap-1.5 border-b border-border pb-2">
        <span className="h-2 w-2 rounded-full bg-red-400" />
        <span className="h-2 w-2 rounded-full bg-amber-400" />
        <span className="h-2 w-2 rounded-full bg-emerald-400" />
        <span className="ml-2 h-1.5 w-16 rounded-full bg-surface-subtle" />
      </div>
      <div className="mt-3 grid grid-cols-[0.9fr_1.1fr] gap-2">
        <div className="rounded-md border border-dashed border-border-strong bg-surface-subtle p-2">
          <p className="font-mono text-[8px] text-text-muted">schema.prisma</p>
          <div className="mt-2 space-y-1.5">
            <span className="block h-1 w-10 rounded-full bg-border-strong" />
            <span className="block h-1 w-8 rounded-full bg-border" />
            <span className="block h-1 w-12 rounded-full bg-border" />
            <span className="block h-1 w-7 rounded-full bg-border" />
          </div>
        </div>
        <div className="space-y-2">
          <div className="rounded-md border border-accent/20 bg-accent-soft px-1.5 py-1.5 font-mono text-[8px] text-text-primary">
            User authentication
          </div>
          <div className="rounded-md border border-success/20 bg-success/10 px-1.5 py-1.5 font-mono text-[8px] text-text-primary">
            Subscription model
          </div>
        </div>
      </div>
    </div>
  );
}

function ErpVisual() {
  return (
    <div aria-hidden="true" className="rounded-lg border border-border bg-surface p-3 shadow-sm">
      <div className="rounded-md bg-slate-700 px-3 py-2 font-mono text-[9px] text-white">
        Data Model
      </div>
      <div className="mt-3 space-y-2">
        <div className="rounded-md border border-border bg-surface-subtle px-3 py-2 font-mono text-[10px] text-text-primary">
          users
        </div>
        <div className="flex items-center gap-1.5 pl-4">
          <span className="h-px flex-1 bg-border-strong" />
          <ArrowRight className="h-3 w-3 shrink-0 text-text-muted" />
          <span className="rounded-md border border-border bg-surface px-2 py-1 font-mono text-[9px] text-text-primary">
            approvals
          </span>
        </div>
        <div className="flex items-center gap-1.5 pl-8">
          <span className="h-px flex-1 bg-border-strong" />
          <ArrowRight className="h-3 w-3 shrink-0 text-text-muted" />
          <span className="flex items-center gap-1 rounded-md border border-border bg-surface px-2 py-1 font-mono text-[9px] text-text-primary">
            <Database className="h-3 w-3" />
            DB logs
          </span>
        </div>
      </div>
    </div>
  );
}

function MigrationVisual() {
  return (
    <div aria-hidden="true" className="rounded-lg border border-border bg-surface p-4 shadow-sm">
      <p className="font-mono text-[9px] tracking-wide text-text-muted uppercase">SEO migration</p>
      <div className="mt-3 space-y-2">
        {["URL map", "301 redirects", "Metadata"].map((label) => (
          <div
            key={label}
            className="flex items-center justify-between gap-2 rounded-md border border-border bg-surface-subtle px-2.5 py-1.5"
          >
            <span className="font-mono text-[9px] text-text-primary">{label}</span>
            <Check className="h-3 w-3 shrink-0 text-success" />
          </div>
        ))}
      </div>
    </div>
  );
}
