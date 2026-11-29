import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const flowNodes = [
  { label: "Scope", detail: "decision" },
  { label: "Model", detail: "data + roles" },
  { label: "Build", detail: "weekly preview" },
  { label: "Launch", detail: "measure" },
];

export function ArchitecturePreview() {
  return (
    <Card className="hero-float overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-dark px-4 py-3">
        <p className="font-mono text-xs text-slate-300">delivery-flow / live board</p>
        <div className="flex items-center gap-2">
          <span className="status-dot h-2 w-2 rounded-full bg-success" aria-hidden="true" />
          <span className="font-mono text-[10px] tracking-wide text-slate-400 uppercase">running</span>
        </div>
      </div>

      <div className="p-3 sm:p-5">
        <div className="relative">
          <div className="absolute top-5 right-[12.5%] left-[12.5%] hidden h-px bg-border sm:block" aria-hidden="true" />
          <ol className="grid gap-3 sm:grid-cols-4 sm:gap-2">
            {flowNodes.map((node, index) => (
              <li key={node.label} className="relative flex items-start gap-3 sm:flex-col sm:items-center sm:text-center">
                <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border-4 border-surface bg-accent-soft font-mono text-xs font-semibold text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1 rounded-md border border-border bg-surface-subtle p-2.5 sm:mt-2 sm:w-full sm:p-3">
                  <p className="text-xs font-semibold text-text-primary sm:text-sm">{node.label}</p>
                  <p className="mt-1 font-mono text-[10px] text-text-muted sm:text-[11px]">{node.detail}</p>
                </div>
                {index < flowNodes.length - 1 ? (
                  <span className="absolute top-10 -bottom-3 left-5 w-px bg-border sm:hidden" aria-hidden="true" />
                ) : null}
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-4 rounded-md border border-border bg-surface-subtle p-3 font-mono text-[10px] leading-relaxed text-text-secondary sm:text-[11px]">
          browser · static content · direct form delivery · inbox
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 border-t border-border bg-surface-subtle px-4 py-4 sm:px-5">
        <Badge>No database</Badge>
        <Badge>No API routes</Badge>
        <Badge>SEO ready</Badge>
      </div>
    </Card>
  );
}
