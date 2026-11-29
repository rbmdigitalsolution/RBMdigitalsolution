"use client";

import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function RequestFileButton() {
  function handleClick() {
    const target = document.getElementById("request-file");
    if (!target) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const highlight = ["ring-2", "ring-accent/40", "ring-offset-2", "ring-offset-background"];

    target.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
    target.classList.add(...highlight);
    window.history.replaceState(null, "", "#request-file");

    let attempts = 0;
    function focusNameField() {
      const input = target?.querySelector<HTMLInputElement>('input[name="name"]');
      if (input) {
        input.focus({ preventScroll: true });
        return;
      }
      if (attempts < 20) {
        attempts += 1;
        window.setTimeout(focusNameField, 100);
      }
    }

    window.setTimeout(focusNameField, reduceMotion ? 0 : 350);
    window.setTimeout(() => target?.classList.remove(...highlight), 1400);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-controls="request-file"
      className={cn(buttonVariants({ size: "lg" }), "w-full justify-center sm:w-auto")}
    >
      Request the file
      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
