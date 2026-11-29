import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5 sm:mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-text-muted sm:gap-2">
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex min-w-0 items-center gap-1.5 sm:gap-2">
            {item.href ? (
              <Link href={item.href} className="shrink-0 hover:text-accent hover:underline">
                {item.label}
              </Link>
            ) : (
              <span
                className={cn("min-w-0 max-w-full truncate text-text-secondary")}
                aria-current="page"
                title={item.label}
              >
                {item.label}
              </span>
            )}
            {index < items.length - 1 ? (
              <ChevronRight className="h-3 w-3 shrink-0 text-border-strong" aria-hidden="true" />
            ) : null}
          </li>
        ))}
      </ol>
    </nav>
  );
}
