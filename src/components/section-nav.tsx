"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type SectionItem = {
  href: string;
  label: string;
};

export function SectionNav({ items }: { items: SectionItem[] }) {
  const [active, setActive] = useState(items[0]?.href ?? "");

  useEffect(() => {
    const sections = items
      .map((item) => document.querySelector(item.href))
      .filter((section): section is Element => Boolean(section));

    if (!sections.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActive(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav
      className="sticky top-16 z-30 border-b border-border bg-background/95 backdrop-blur"
      aria-label="On this page"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-2 sm:px-6 sm:py-2.5">
        <div className="flex items-center gap-2 overflow-x-auto scroll-px-4 snap-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-3">
          <span className="shrink-0 font-mono text-[10px] font-semibold tracking-wide text-accent uppercase sm:hidden">
            Jump
          </span>
          <span className="hidden shrink-0 font-mono text-xs font-semibold tracking-wide text-accent uppercase sm:inline">
            On this page
          </span>
          {items.map((item) => {
            const isActive = active === item.href;

            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "inline-flex h-11 shrink-0 snap-start items-center rounded-full border px-3 text-xs font-semibold whitespace-nowrap transition-colors sm:px-3.5",
                  isActive
                    ? "border-accent/20 bg-accent-soft text-accent"
                    : "border-transparent text-text-secondary hover:bg-surface-subtle hover:text-text-primary",
                )}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
