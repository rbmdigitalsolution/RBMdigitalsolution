const tickerItems = [
  "SaaS MVPs",
  "Custom ERP portals",
  "Next.js migrations",
  "PostgreSQL schemas",
  "Role-based access",
  "REST API contracts",
  "Weekly working previews",
  "SEO-safe migrations",
  "Activity history",
  "Handover notes",
];

export function HomeTicker() {
  return (
    <section className="overflow-hidden border-b border-border bg-background py-3" aria-label="Capabilities">
      <div className="ticker-track">
        {[...tickerItems, ...tickerItems].map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="shrink-0 px-4 font-mono text-[10px] tracking-wide text-text-muted uppercase sm:px-6 sm:text-xs"
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
