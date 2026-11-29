"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export function ServiceFaq({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const open = openIndex === index;
        const panelId = `service-faq-panel-${index}`;
        const buttonId = `service-faq-button-${index}`;

        return (
          <div
            key={item.question}
            className={cn(
              "overflow-hidden rounded-lg border bg-surface transition-colors",
              open ? "border-border-strong" : "border-border hover:border-border-strong",
            )}
          >
            <button
              type="button"
              id={buttonId}
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpenIndex(open ? null : index)}
              className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent/40 focus-visible:outline-none sm:gap-4 sm:px-5 sm:py-4"
            >
              <span className="text-sm font-semibold text-text-primary sm:text-base">{item.question}</span>
              <span
                className={cn(
                  "grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-colors",
                  open
                    ? "border-accent/20 bg-accent-soft text-accent"
                    : "border-border bg-surface text-text-muted",
                )}
              >
                {open ? (
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </span>
            </button>

            <motion.div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!open}
              initial={false}
              animate={open ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.22, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <p className="px-4 pb-4 text-sm leading-relaxed text-text-secondary sm:px-5 sm:pb-5">{item.answer}</p>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
