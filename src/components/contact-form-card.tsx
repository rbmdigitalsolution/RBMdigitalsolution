import { LazyContactForm } from "@/components/lazy/contact-form";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { services } from "@/data/services";

export async function ContactFormCard({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const defaultService = services.find((item) => item.title === service)?.title;

  return (
    <Card className="overflow-hidden">
      <div className="border-b border-border bg-surface-subtle/40 p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-xs tracking-wide text-text-muted uppercase">Project inquiry</p>
          <Badge>No file uploads needed</Badge>
        </div>
        <h2 className="mt-3 text-xl font-bold tracking-tight sm:text-3xl">Send the brief</h2>
        <p className="mt-2 text-xs leading-relaxed text-text-secondary sm:text-sm">
          A few concrete details help us give you a useful first answer.
        </p>
      </div>
      <CardContent className="p-4 sm:p-6">
        <LazyContactForm
          services={services.map((item) => item.title)}
          defaultService={defaultService}
        />
      </CardContent>
    </Card>
  );
}

export function ContactFormFallback() {
  return (
    <Card className="overflow-hidden">
      <div className="border-b border-border bg-surface-subtle/40 p-4 sm:p-6">
        <p className="font-mono text-xs tracking-wide text-text-muted uppercase">Project inquiry</p>
        <h2 className="mt-3 text-xl font-bold tracking-tight sm:text-3xl">Loading the brief form...</h2>
      </div>
      <CardContent className="p-4 sm:p-6">
        <div className="space-y-4" aria-hidden="true">
          <div className="h-10 rounded-md bg-surface-subtle" />
          <div className="h-10 rounded-md bg-surface-subtle" />
          <div className="h-28 rounded-md bg-surface-subtle" />
        </div>
      </CardContent>
    </Card>
  );
}
