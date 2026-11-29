export function CaseStudyVisual({
  slug,
  framed = true,
}: {
  slug: string;
  framed?: boolean;
}) {
  const frame = framed ? (
    <rect width="320" height="128" rx="8" fill="var(--color-surface)" stroke="var(--color-border)" />
  ) : null;

  if (slug === "enterprise-erp-portal") {
    return (
      <svg viewBox="0 0 320 128" aria-hidden="true" className="h-full w-full">
        {frame}
        <rect x="16" y="16" width="288" height="18" rx="4" fill="var(--color-surface-subtle)" />
        <circle cx="28" cy="25" r="3" fill="var(--color-accent)" />
        <rect x="40" y="23" width="58" height="4" rx="2" fill="var(--color-border-strong)" />
        {[46, 70, 94].map((y, index) => (
          <g key={y}>
            <rect x="16" y={y} width="288" height="18" rx="4" fill="var(--color-surface)" stroke="var(--color-border)" />
            <rect x="28" y={y + 7} width={50 + index * 10} height="4" rx="2" fill="var(--color-border-strong)" />
            <rect x="132" y={y + 7} width="38" height="4" rx="2" fill="var(--color-border)" />
            <rect x="234" y={y + 5} width="56" height="8" rx="4" fill={index === 1 ? "var(--color-accent-soft)" : "var(--color-surface-subtle)"} />
            <circle cx="246" cy={y + 9} r="3" fill={index === 1 ? "var(--color-accent)" : "var(--color-success)"} />
          </g>
        ))}
      </svg>
    );
  }

  if (slug === "marketplace-booking-platform") {
    return (
      <svg viewBox="0 0 320 128" aria-hidden="true" className="h-full w-full">
        {frame}
        <rect x="16" y="16" width="88" height="42" rx="6" fill="var(--color-surface-subtle)" stroke="var(--color-border)" />
        <rect x="116" y="16" width="88" height="42" rx="6" fill="var(--color-surface)" stroke="var(--color-border)" />
        <rect x="216" y="16" width="88" height="42" rx="6" fill="var(--color-surface)" stroke="var(--color-border)" />
        <rect x="28" y="30" width="42" height="5" rx="2" fill="var(--color-border-strong)" />
        <rect x="28" y="44" width="60" height="4" rx="2" fill="var(--color-border)" />
        <rect x="128" y="30" width="50" height="5" rx="2" fill="var(--color-border-strong)" />
        <rect x="128" y="44" width="58" height="4" rx="2" fill="var(--color-border)" />
        <rect x="228" y="30" width="38" height="5" rx="2" fill="var(--color-border-strong)" />
        <rect x="228" y="44" width="62" height="4" rx="2" fill="var(--color-border)" />
        <path d="M20 82 H300" stroke="var(--color-border)" strokeWidth="1" />
        {[0, 1, 2, 3].map((index) => {
          const x = 28 + index * 74;
          return (
            <g key={x}>
              <circle cx={x} cy="102" r="6" fill={index === 3 ? "var(--color-accent-soft)" : "var(--color-surface-subtle)"} stroke="var(--color-border)" />
              <circle cx={x} cy="102" r="2" fill={index <= 2 ? "var(--color-success)" : "var(--color-accent)"} />
              {index < 3 ? <path d={`M${x + 10} 102 H${x + 60}`} stroke="var(--color-border-strong)" strokeWidth="2" /> : null}
            </g>
          );
        })}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 128" aria-hidden="true" className="h-full w-full">
      {frame}
      <rect x="16" y="20" width="76" height="88" rx="6" fill="var(--color-surface-subtle)" stroke="var(--color-border)" />
      <rect x="28" y="34" width="44" height="5" rx="2" fill="var(--color-border-strong)" />
      <rect x="28" y="50" width="52" height="4" rx="2" fill="var(--color-border)" />
      <rect x="28" y="64" width="38" height="4" rx="2" fill="var(--color-border)" />
      <path d="M102 64 H158" stroke="var(--color-accent)" strokeWidth="2" strokeDasharray="4 5" />
      <path d="M152 58 L160 64 L152 70" stroke="var(--color-accent)" strokeWidth="2" fill="none" />
      <rect x="174" y="20" width="130" height="88" rx="6" fill="var(--color-accent-soft)" stroke="var(--color-border)" />
      <rect x="188" y="34" width="72" height="6" rx="3" fill="var(--color-accent)" opacity="0.45" />
      <rect x="188" y="52" width="98" height="4" rx="2" fill="var(--color-border-strong)" />
      <rect x="188" y="66" width="64" height="4" rx="2" fill="var(--color-border)" />
      <path d="M188 92 L204 84 L220 88 L236 76 L252 80 L282 68" stroke="var(--color-accent)" strokeWidth="2" fill="none" />
      <circle cx="282" cy="68" r="3" fill="var(--color-accent)" />
    </svg>
  );
}
