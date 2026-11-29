import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

const usefulLinks = [
  { label: "Services", href: "/services", detail: "See what can be built." },
  { label: "Selected work", href: "/work", detail: "Read proof-led case studies." },
  { label: "Free resources", href: "/resources", detail: "Start with a planning checklist." },
  { label: "Contact", href: "/contact", detail: "Send a practical project brief." },
];

export default function NotFound() {
  return (
    <section className="mx-auto max-w-[900px] px-4 py-24 sm:px-6">
      <p className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">404</p>
      <h1 className="mt-4 text-4xl leading-tight font-bold tracking-tight sm:text-5xl">
        That page is not here.
      </h1>
      <p className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary">
        The page may have moved, or the link may be incomplete. Start from the home page or use one of the useful exits below.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className={buttonVariants()}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back home
        </Link>
        <Link href="/services" className={buttonVariants({ variant: "outline" })}>
          View services
        </Link>
      </div>

      <div className="mt-12 grid gap-3 sm:grid-cols-2">
        {usefulLinks.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group rounded-lg border border-border bg-surface p-5 transition-colors hover:border-border-strong"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="font-semibold text-text-primary">{item.label}</p>
              <ArrowUpRight className="h-4 w-4 text-text-muted transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </div>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">{item.detail}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
