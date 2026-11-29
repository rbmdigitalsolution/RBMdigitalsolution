import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { navItems, siteConfig } from "@/lib/site";

const copyrightYear = 2026;
const techItems = ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "REST APIs"];

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <Image
                src={siteConfig.logo}
                alt=""
                width={32}
                height={32}
                className="h-8 w-8 object-contain"
              />
              <span className="text-sm font-bold tracking-tight">{siteConfig.name}</span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-text-secondary">
              Engineering-led SaaS, ERP, and Next.js work for teams that need clear architecture and reliable delivery.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-5 inline-flex max-w-full items-center gap-2 break-all text-sm font-medium text-accent hover:text-accent-hover"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              {siteConfig.email}
            </a>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-wider text-text-muted uppercase">Explore</p>
            <ul className="mt-4 space-y-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-text-secondary hover:text-accent">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-wider text-text-muted uppercase">Company</p>
            <ul className="mt-4 space-y-3">
              <li>
                <Link href="/contact" className="text-sm text-text-secondary hover:text-accent">
                  Start a project
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-sm text-text-secondary hover:text-accent">
                  Privacy policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-sm text-text-secondary hover:text-accent">
                  Terms and conditions
                </Link>
              </li>
            </ul>
            <Link
              href="/services/wordpress-to-nextjs-migration"
              className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-text-primary hover:text-accent"
            >
              See migration offer
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-xs text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {copyrightYear} {siteConfig.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-4 gap-y-1 font-mono">
            {techItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
