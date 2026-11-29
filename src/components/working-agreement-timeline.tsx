"use client";

import { motion, useReducedMotion } from "motion/react";
import { FileText, MonitorPlay, PackageCheck } from "lucide-react";

const icons = [FileText, MonitorPlay, PackageCheck];

export function WorkingAgreementTimeline({
  items,
}: {
  items: { title: string; detail: string }[];
}) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative mt-8 sm:mt-10">
      <div
        className="absolute left-5 top-0 h-full w-px bg-border md:left-0 md:top-5 md:h-px md:w-full"
        aria-hidden="true"
      />
      <motion.div
        className="absolute left-5 top-0 h-full w-px origin-top bg-accent md:hidden"
        initial={reduceMotion ? false : { scaleY: 0 }}
        whileInView={reduceMotion ? undefined : { scaleY: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        aria-hidden="true"
      />
      <motion.div
        className="absolute left-0 top-5 hidden h-px w-full origin-left bg-accent md:block"
        initial={reduceMotion ? false : { scaleX: 0 }}
        whileInView={reduceMotion ? undefined : { scaleX: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        aria-hidden="true"
      />

      <div className="relative grid gap-6 sm:gap-8 md:grid-cols-3 md:gap-6">
        {items.map((item, index) => {
          const Icon = icons[index] ?? FileText;

          return (
            <motion.div
              key={item.title}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: index * 0.12 }}
              className="relative pl-14 md:pl-0"
            >
              <div className="absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border border-border bg-surface text-accent shadow-sm md:static md:mb-5">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </div>
              <p className="font-mono text-[10px] font-semibold tracking-wider text-text-muted uppercase">
                {`Step ${String(index + 1).padStart(2, "0")}`}
              </p>
              <h3 className="mt-2 text-base font-semibold tracking-tight text-text-primary sm:text-lg">{item.title}</h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-text-secondary sm:text-base">{item.detail}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
