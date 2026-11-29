export function ServiceVisual({
  slug,
  framed = true,
}: {
  slug: string;
  framed?: boolean;
}) {
  const frame = framed ? (
    <rect width="320" height="110" rx="8" fill="var(--color-surface)" stroke="var(--color-border)" />
  ) : null;

  if (slug === "saas-mvp-development") {
    return (
      <svg viewBox="0 0 320 110" aria-hidden="true" className="h-full w-full">
        {frame}
        <rect x="12" y="12" width="72" height="86" rx="6" fill="var(--color-surface-subtle)" />
        <rect x="22" y="22" width="52" height="7" rx="3" fill="var(--color-border-strong)" />
        <rect x="22" y="38" width="40" height="6" rx="3" fill="var(--color-border)" />
        <rect x="22" y="52" width="48" height="6" rx="3" fill="var(--color-border)" />
        <rect x="22" y="66" width="34" height="6" rx="3" fill="var(--color-border)" />
        <rect x="98" y="14" width="96" height="38" rx="6" fill="var(--color-accent-soft)" stroke="var(--color-border)" />
        <rect x="206" y="14" width="96" height="38" rx="6" fill="var(--color-surface)" stroke="var(--color-border)" />
        <rect x="98" y="62" width="204" height="36" rx="6" fill="var(--color-surface)" stroke="var(--color-border)" />
        <path d="M110 86 L140 76 L170 80 L200 70 L230 74 L270 64" stroke="var(--color-accent)" strokeWidth="2" fill="none" />
        <circle cx="270" cy="64" r="3" fill="var(--color-accent)" />
      </svg>
    );
  }

  if (slug === "custom-erp-portals") {
    return (
      <svg viewBox="0 0 320 110" aria-hidden="true" className="h-full w-full">
        {frame}
        <rect x="14" y="14" width="292" height="14" rx="4" fill="var(--color-surface-subtle)" />
        <rect x="24" y="19" width="42" height="4" rx="2" fill="var(--color-border-strong)" />
        <rect x="120" y="19" width="30" height="4" rx="2" fill="var(--color-border)" />
        <rect x="210" y="19" width="38" height="4" rx="2" fill="var(--color-border)" />
        {[38, 58, 78].map((y, index) => (
          <g key={y}>
            <rect x="14" y={y} width="292" height="16" rx="4" fill="var(--color-surface)" stroke="var(--color-border)" />
            <rect x="24" y={y + 6} width={64 - index * 8} height="4" rx="2" fill="var(--color-border-strong)" />
            <rect x="132" y={y + 6} width="46" height="4" rx="2" fill="var(--color-border)" />
            <circle cx="270" cy={y + 8} r="4" fill={index === 1 ? "var(--color-warning)" : "var(--color-success)"} />
          </g>
        ))}
      </svg>
    );
  }

  if (slug === "wordpress-to-nextjs-migration") {
    return (
      <svg viewBox="0 0 320 110" aria-hidden="true" className="h-full w-full">
        {frame}
        <rect x="16" y="28" width="84" height="54" rx="6" fill="var(--color-surface-subtle)" stroke="var(--color-border)" />
        <rect x="28" y="40" width="42" height="5" rx="2" fill="var(--color-border-strong)" />
        <rect x="28" y="54" width="56" height="5" rx="2" fill="var(--color-border)" />
        <rect x="28" y="68" width="34" height="5" rx="2" fill="var(--color-border)" />
        <path d="M110 55 H196" stroke="var(--color-accent)" strokeWidth="2" strokeDasharray="4 5" />
        <path d="M190 49 L198 55 L190 61" stroke="var(--color-accent)" strokeWidth="2" fill="none" />
        <rect x="210" y="20" width="94" height="70" rx="6" fill="var(--color-accent-soft)" stroke="var(--color-border)" />
        <rect x="222" y="34" width="54" height="6" rx="3" fill="var(--color-accent)" opacity="0.45" />
        <rect x="222" y="50" width="68" height="5" rx="2" fill="var(--color-border-strong)" />
        <rect x="222" y="64" width="44" height="5" rx="2" fill="var(--color-border)" />
        <path d="M222 80 L238 74 L254 77 L270 68 L288 71" stroke="var(--color-accent)" strokeWidth="2" fill="none" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 110" aria-hidden="true" className="h-full w-full">
      {frame}
      <rect x="20" y="40" width="66" height="30" rx="6" fill="var(--color-surface-subtle)" stroke="var(--color-border)" />
      <rect x="32" y="52" width="42" height="6" rx="3" fill="var(--color-border-strong)" />
      <path d="M90 55 H126" stroke="var(--color-accent)" strokeWidth="2" strokeDasharray="4 5" />
      <rect x="130" y="30" width="78" height="50" rx="6" fill="var(--color-accent-soft)" stroke="var(--color-border)" />
      <rect x="142" y="42" width="54" height="5" rx="2" fill="var(--color-accent)" opacity="0.5" />
      <rect x="142" y="56" width="42" height="5" rx="2" fill="var(--color-border)" />
      <path d="M212 55 H248" stroke="var(--color-accent)" strokeWidth="2" strokeDasharray="4 5" />
      <rect x="252" y="40" width="52" height="30" rx="6" fill="var(--color-surface)" stroke="var(--color-border)" />
      <circle cx="278" cy="55" r="8" fill="var(--color-success)" opacity="0.14" />
      <path d="M274 55 L277 58 L283 52" stroke="var(--color-success)" strokeWidth="2" fill="none" />
    </svg>
  );
}
