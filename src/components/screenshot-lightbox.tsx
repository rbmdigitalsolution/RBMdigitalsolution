"use client";

import Image from "next/image";
import { useEffect, useRef, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { CaseStudyProof } from "@/data/case-studies";

type Screenshot = NonNullable<CaseStudyProof["screenshots"]>[number];

export function ScreenshotLightbox({
  screenshots,
  activeIndex,
  onClose,
  onNavigate,
}: {
  screenshots: Screenshot[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const isOpen = activeIndex !== null;
  const current = activeIndex === null ? null : screenshots[activeIndex];

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      if (dialog.open) {
        dialog.close();
      }
      previousFocus?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (activeIndex === null || screenshots.length < 2) {
      return;
    }

    [activeIndex - 1, activeIndex + 1].forEach((index) => {
      const target = screenshots[(index + screenshots.length) % screenshots.length];
      if (target) {
        const image = new window.Image();
        image.src = target.src;
      }
    });
  }, [activeIndex, screenshots]);

  if (!current || activeIndex === null) {
    return null;
  }

  const showPrevious = () => {
    onNavigate((activeIndex - 1 + screenshots.length) % screenshots.length);
  };

  const showNext = () => {
    onNavigate((activeIndex + 1) % screenshots.length);
  };

  function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPrevious();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      showNext();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="screenshot-viewer-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      onKeyDown={handleKeyDown}
      className="m-auto max-h-[calc(100vh-2rem)] w-[min(1400px,calc(100vw-2rem))] overflow-hidden rounded-xl border border-white/10 bg-slate-950 p-0 text-white shadow-2xl backdrop:bg-slate-950/85"
    >
      <div className="flex max-h-[calc(100vh-2rem)] flex-col">
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <p className="font-mono text-[10px] tracking-wider text-white/50 uppercase">
              Screenshot {activeIndex + 1} of {screenshots.length}
            </p>
            <h2
              id="screenshot-viewer-title"
              className="mt-1 truncate text-sm font-semibold text-white sm:text-base"
            >
              {current.label}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none"
            aria-label="Close full-size screenshot"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative flex min-h-0 flex-1 items-center justify-center bg-slate-900/60 p-3 sm:p-6">
          {screenshots.length > 1 ? (
            <button
              type="button"
              onClick={showPrevious}
              className="absolute left-2 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-slate-950/70 text-white backdrop-blur transition-colors hover:bg-slate-950/90 focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none sm:left-4"
              aria-label="Previous screenshot"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
          ) : null}

          <div className="max-h-[60vh] max-w-full overflow-auto rounded-md bg-white">
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              sizes="100vw"
              unoptimized
              loading="eager"
              className="h-auto w-auto max-w-none"
            />
          </div>

          {screenshots.length > 1 ? (
            <button
              type="button"
              onClick={showNext}
              className="absolute right-2 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-slate-950/70 text-white backdrop-blur transition-colors hover:bg-slate-950/90 focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none sm:right-4"
              aria-label="Next screenshot"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-3 text-xs text-white/60 sm:px-6">
          <span>Use arrow keys to browse</span>
          <a
            href={current.src}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-white hover:underline"
          >
            Open original
          </a>
        </div>
      </div>
    </dialog>
  );
}
