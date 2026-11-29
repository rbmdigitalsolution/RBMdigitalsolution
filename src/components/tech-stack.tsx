import { Badge } from "@/components/ui/badge";

const stackGroups = [
  {
    label: "Core stack",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "REST APIs",
      "Tailwind CSS",
      "Vercel",
    ],
  },
  {
    label: "When needed",
    items: [
      "Supabase Auth",
      "MySQL",
      "Redis",
      "TanStack Query",
      "Redux Toolkit",
      "Docker",
      "AWS",
      "GitHub Actions",
      "Stripe",
      "Webhooks",
    ],
  },
];

export function TechStack({
  groups = stackGroups,
}: {
  groups?: { label: string; items: string[] }[];
}) {
  return (
    <div className="space-y-4" aria-label="Technology stack">
      {groups.map((group) => (
        <div key={group.label}>
          <p className="font-mono text-[10px] tracking-wide text-text-muted uppercase">
            {group.label}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5 sm:gap-2">
            {group.items.map((item) => (
              <Badge
                key={item}
                className="bg-surface text-[10px] text-text-secondary sm:text-xs"
              >
                {item}
              </Badge>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
