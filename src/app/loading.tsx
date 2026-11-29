export default function Loading() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6" role="status" aria-label="Loading page">
      <div className="animate-pulse" aria-hidden="true">
        <div className="h-3 w-24 rounded bg-surface-subtle" />
        <div className="mt-5 h-10 w-2/3 rounded bg-surface-subtle sm:h-12" />
        <div className="mt-4 h-4 w-1/2 rounded bg-surface-subtle" />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <div className="h-40 rounded-lg border border-border bg-surface-subtle" />
          <div className="h-40 rounded-lg border border-border bg-surface-subtle" />
          <div className="h-40 rounded-lg border border-border bg-surface-subtle" />
        </div>
        <div className="mt-4 h-64 rounded-lg border border-border bg-surface-subtle" />
      </div>
      <span className="sr-only">Loading page</span>
    </div>
  );
}
