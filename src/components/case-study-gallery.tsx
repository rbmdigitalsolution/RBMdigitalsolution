"use client";

import { useCallback, useState, type MouseEvent } from "react";
import { LazyScreenshotImage } from "@/components/lazy-screenshot-image";
import { ScreenshotLightbox } from "@/components/screenshot-lightbox";
import { buttonVariants } from "@/components/ui/button";
import type { CaseStudyProof } from "@/data/case-studies";
import { cn } from "@/lib/utils";

type Screenshot = NonNullable<CaseStudyProof["screenshots"]>[number];

export function CaseStudyGallery({
  screenshots,
  initialCount = 4,
}: {
  screenshots: Screenshot[];
  initialCount?: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const visible = expanded ? screenshots : screenshots.slice(0, initialCount);
  const remaining = screenshots.length - initialCount;
  const closeLightbox = useCallback(() => setActiveIndex(null), []);
  const handleOpenScreenshot = (
    event: MouseEvent<HTMLAnchorElement>,
    index: number,
  ) => {
    if (!window.matchMedia("(min-width: 768px)").matches) {
      return;
    }

    event.preventDefault();
    setActiveIndex(index);
  };

  return (
    <div>
      <div id="case-study-gallery" className="mt-4 grid gap-4 md:grid-cols-2">
        {visible.map((screenshot, index) => (
          <figure
            key={screenshot.src}
            className={cn(
              "overflow-hidden rounded-lg border border-border bg-surface",
              index === 0 && "md:col-span-2",
            )}
          >
            <a
              href={screenshot.src}
              target="_blank"
              rel="noreferrer"
              onClick={(event) => handleOpenScreenshot(event, index)}
              aria-label={`Open ${screenshot.label} full size`}
              className="block cursor-pointer focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent/40 focus-visible:outline-none md:cursor-zoom-in"
            >
              <LazyScreenshotImage
                src={screenshot.src}
                alt={screenshot.alt}
                sizes={
                  index === 0
                    ? "(min-width: 1200px) 1152px, 100vw"
                    : "(min-width: 1200px) 568px, (min-width: 768px) 50vw, 100vw"
                }
              />
            </a>
            <figcaption className="flex items-center justify-between gap-3 border-t border-border px-3 py-3 text-sm font-semibold text-text-primary sm:px-4">
              <span>{screenshot.label}</span>
              <a
                href={screenshot.src}
                target="_blank"
                rel="noreferrer"
                onClick={(event) => handleOpenScreenshot(event, index)}
                className="text-xs font-medium text-accent hover:underline"
              >
                View full size
              </a>
            </figcaption>
          </figure>
        ))}
      </div>

      {remaining > 0 ? (
        <div className="mt-4 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-text-muted">
            Showing {visible.length} of {screenshots.length} screenshots
          </p>
          <button
            type="button"
            onClick={() => setExpanded((current) => !current)}
            aria-expanded={expanded}
            aria-controls="case-study-gallery"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "w-full justify-center sm:w-auto",
            )}
          >
            {expanded
              ? "Show fewer screenshots"
              : `Load ${remaining} more screenshot${remaining === 1 ? "" : "s"}`}
          </button>
        </div>
      ) : null}

      <p className="mt-3 text-xs leading-relaxed text-text-muted">
        Screenshots are cropped to remove client branding, user accounts, and customer details.
      </p>

      <ScreenshotLightbox
        screenshots={screenshots}
        activeIndex={activeIndex}
        onClose={closeLightbox}
        onNavigate={setActiveIndex}
      />
    </div>
  );
}
