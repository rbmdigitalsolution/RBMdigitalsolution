import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";
import { DesktopNav } from "./desktop-nav";
import { MobileNav } from "./mobile-nav";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex min-h-11 shrink-0 items-center gap-2" aria-label="RBM Digital Solution home">
          <Image
            src={siteConfig.logo}
            alt=""
            width={36}
            height={36}
            priority
            className="h-9 w-9 object-contain sm:h-8 sm:w-8"
          />
          <span className="hidden text-sm font-bold tracking-tight text-text-primary sm:inline">
            {siteConfig.name}
          </span>
        </Link>

        <DesktopNav />

        <div className="hidden sm:block md:hidden">
          <Link
            href="/contact"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }), "px-3")}
          >
            Contact
          </Link>
        </div>

        <div className="hidden md:block">
          <Link href="/contact" className={cn(buttonVariants({ size: "sm" }))}>
            Book Audit
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <MobileNav />
      </div>
    </header>
  );
}
