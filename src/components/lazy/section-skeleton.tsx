import { cn } from "@/lib/utils";

export function LazyFormSkeleton() {
  return (
    <div role="status" aria-label="Loading form">
      <div className="animate-pulse space-y-4" aria-hidden="true">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="h-10 rounded-md bg-surface-subtle" />
          <div className="h-10 rounded-md bg-surface-subtle" />
        </div>
        <div className="h-10 rounded-md bg-surface-subtle" />
        <div className="h-28 rounded-md bg-surface-subtle" />
        <div className="h-10 w-40 rounded-md bg-surface-subtle" />
      </div>
    </div>
  );
}

export function LazySectionSkeleton({
  rows = 3,
  className,
}: {
  rows?: number;
  className?: string;
}) {
  return (
    <div role="status" aria-label="Loading section">
      <div
        className={cn(
          "animate-pulse rounded-lg border border-border bg-surface p-5",
          className,
        )}
        aria-hidden="true"
      >
        <div className="h-4 w-1/3 rounded bg-surface-subtle" />
        <div className="mt-4 space-y-3">
          {Array.from({ length: rows }).map((_, index) => (
            <div key={index} className="h-12 rounded-md bg-surface-subtle" />
          ))}
        </div>
      </div>
    </div>
  );
}
