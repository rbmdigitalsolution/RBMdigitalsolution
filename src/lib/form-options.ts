export type FormOption = {
  value: string;
  label: string;
};

export const REGION_OPTIONS: FormOption[] = [
  { value: "india", label: "India" },
  { value: "usa", label: "USA" },
  { value: "canada", label: "Canada" },
  { value: "uk", label: "UK" },
  { value: "europe", label: "Europe" },
  { value: "middle-east", label: "Middle East" },
  { value: "australia-nz", label: "Australia / New Zealand" },
  { value: "other", label: "Other country" },
];

export const CURRENCY_OPTIONS: FormOption[] = [
  { value: "inr", label: "INR (₹)" },
  { value: "usd", label: "USD ($)" },
  { value: "cad", label: "CAD (CA$)" },
  { value: "eur", label: "EUR (€)" },
  { value: "gbp", label: "GBP (£)" },
  { value: "aed", label: "AED (د.إ)" },
  { value: "aud", label: "AUD (A$)" },
  { value: "other", label: "Other currency" },
];

const REGION_CURRENCY_MAP: Record<string, string> = {
  india: "inr",
  usa: "usd",
  canada: "cad",
  uk: "gbp",
  europe: "eur",
  "middle-east": "aed",
  "australia-nz": "aud",
  other: "usd",
};

export function getSuggestedCurrency(region: string) {
  return REGION_CURRENCY_MAP[region];
}

export const BUDGET_OPTIONS_BY_CURRENCY: Record<string, FormOption[]> = {
  inr: [
    { value: "inr-starter", label: "₹10,000 – ₹20,000 — Starter project" },
    { value: "inr-small", label: "₹20,000 – ₹35,000 — Small project" },
    { value: "inr-custom", label: "₹35,000 – ₹1,00,000 — Custom project" },
    { value: "inr-large", label: "₹1,00,000+ — Larger scope project" },
    { value: "not-sure", label: "Not sure yet — suggest a range" },
  ],
  usd: [
    { value: "usd-starter", label: "Under $300 — Starter project" },
    { value: "usd-small", label: "$300 – $700 — Small project" },
    { value: "usd-custom", label: "$700 – $2,000 — Custom project" },
    { value: "usd-large", label: "$2,000+ — Larger scope project" },
    { value: "not-sure", label: "Not sure yet — suggest a range" },
  ],
  cad: [
    { value: "cad-starter", label: "Under CA$350 — Starter project" },
    { value: "cad-small", label: "CA$350 – CA$800 — Small project" },
    { value: "cad-custom", label: "CA$800 – CA$2,500 — Custom project" },
    { value: "cad-large", label: "CA$2,500+ — Larger scope project" },
    { value: "not-sure", label: "Not sure yet — suggest a range" },
  ],
  eur: [
    { value: "eur-starter", label: "Under €300 — Starter project" },
    { value: "eur-small", label: "€300 – €700 — Small project" },
    { value: "eur-custom", label: "€700 – €2,000 — Custom project" },
    { value: "eur-large", label: "€2,000+ — Larger scope project" },
    { value: "not-sure", label: "Not sure yet — suggest a range" },
  ],
  gbp: [
    { value: "gbp-starter", label: "Under £250 — Starter project" },
    { value: "gbp-small", label: "£250 – £600 — Small project" },
    { value: "gbp-custom", label: "£600 – £1,800 — Custom project" },
    { value: "gbp-large", label: "£1,800+ — Larger scope project" },
    { value: "not-sure", label: "Not sure yet — suggest a range" },
  ],
  aed: [
    { value: "aed-starter", label: "Under AED 1,000 — Starter project" },
    { value: "aed-small", label: "AED 1,000 – 2,500 — Small project" },
    { value: "aed-custom", label: "AED 2,500 – 8,000 — Custom project" },
    { value: "aed-large", label: "AED 8,000+ — Larger scope project" },
    { value: "not-sure", label: "Not sure yet — suggest a range" },
  ],
  aud: [
    { value: "aud-starter", label: "Under A$350 — Starter project" },
    { value: "aud-small", label: "A$350 – A$800 — Small project" },
    { value: "aud-custom", label: "A$800 – A$2,500 — Custom project" },
    { value: "aud-large", label: "A$2,500+ — Larger scope project" },
    { value: "not-sure", label: "Not sure yet — suggest a range" },
  ],
  other: [
    { value: "other-starter", label: "Starter project" },
    { value: "other-small", label: "Small project" },
    { value: "other-custom", label: "Custom project" },
    { value: "other-large", label: "Larger scope project" },
    { value: "not-sure", label: "Not sure yet — suggest a range" },
  ],
};

export const PROJECT_STAGE_OPTIONS: FormOption[] = [
  { value: "idea-only", label: "Idea only" },
  { value: "prototype", label: "Prototype / wireframe" },
  { value: "mvp-built", label: "MVP already built" },
  { value: "live-product", label: "Live product" },
  { value: "fix-rescue", label: "Existing project needs fixing" },
  { value: "scaling", label: "Scaling / enterprise" },
];

export const TIMELINE_OPTIONS: FormOption[] = [
  { value: "asap", label: "ASAP — urgent" },
  { value: "2-4-weeks", label: "In 2–4 weeks" },
  { value: "1-3-months", label: "In 1–3 months" },
  { value: "exploring", label: "Just exploring" },
];

export const ENGAGEMENT_OPTIONS: FormOption[] = [
  { value: "fixed-scope", label: "Fixed-scope project" },
  { value: "monthly-retainer", label: "Monthly retainer" },
  { value: "hourly-advisory", label: "Hourly advisory / consulting" },
  { value: "milestone-based", label: "Milestone-based delivery" },
  { value: "not-sure", label: "Not sure — recommend something" },
];

export const ROLE_OPTIONS: FormOption[] = [
  { value: "founder", label: "Founder / Co-founder" },
  { value: "product", label: "Product" },
  { value: "engineering", label: "Engineering" },
  { value: "design", label: "Design" },
  { value: "operations", label: "Operations" },
  { value: "marketing", label: "Marketing / Growth" },
  { value: "agency-partner", label: "Agency / Partner" },
  { value: "student", label: "Student / Researcher" },
  { value: "other", label: "Other" },
];

export function getServiceOptions(services: string[]): FormOption[] {
  return [
    ...services.map((service) => ({ value: service, label: service })),
    { value: "not-sure", label: "Not sure yet — help me choose" },
  ];
}

export function getBudgetOptions(currency: string): FormOption[] {
  return BUDGET_OPTIONS_BY_CURRENCY[currency] ?? BUDGET_OPTIONS_BY_CURRENCY.usd;
}

export function containsOption(options: FormOption[], value: string) {
  return options.some((option) => option.value === value);
}
