"use client";

import Link from "next/link";
import { Fragment } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { cn } from "@/lib/utils";

const headlineLines = ["SaaS, ERP, and Next.js.", "Shipped without the guesswork."];

const boardRows = [
  [78, 44, 62],
  [36, 70, 52],
  [58, 38, 74],
  [46, 60, 34],
  [68, 52, 44],
  [40, 76, 58],
];

const boardColors = [
  "bg-sky-400/90",
  "bg-violet-400/90",
  "bg-emerald-400/80",
  "bg-amber-400/80",
  "bg-rose-400/80",
  "bg-blue-400/80",
];

const miniBars = [35, 60, 42, 78, 52, 88, 46, 70, 56, 82];
const qualityBars = [35, 62, 48, 80, 56, 92, 70, 44];
const releaseChecks = ["Build passed", "API contract", "RBAC verified"];

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.08,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48 },
  },
};

const visual: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.985 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, delay: 0.16 },
  },
};

const word: Variants = {
  hidden: { opacity: 0, y: "105%" },
  show: {
    opacity: 1,
    y: "0%",
    transition: { duration: 0.55 },
  },
};

export function HomeHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-border bg-surface-subtle/60"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.12),transparent_65%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex max-w-[1200px] flex-col items-center px-4 pt-10 pb-0 sm:px-6 sm:pt-16 lg:pt-20">
        <motion.div
          variants={container}
          initial={reduceMotion ? false : "hidden"}
          animate="show"
          className="mx-auto w-full max-w-5xl text-center"
        >
          <motion.h1
            id="hero-heading"
            variants={item}
            className="mx-auto max-w-4xl text-[clamp(2.25rem,7.8vw,5.35rem)] leading-[1.06] font-bold tracking-[-0.055em] text-slate-950"
          >
            {headlineLines.map((line, lineIndex) => (
              <span key={line} className="block">
                {line.split(" ").map((text, wordIndex, words) => (
                  <Fragment key={`${lineIndex}-${wordIndex}`}>
                    <span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
                      <motion.span variants={word} className="inline-block">
                        {text}
                      </motion.span>
                    </span>
                    {wordIndex < words.length - 1 ? " " : null}
                  </Fragment>
                ))}
              </span>
            ))}
          </motion.h1>

          <motion.p
            variants={item}
            className="mx-auto mt-5 max-w-2xl px-1 text-[15px] leading-relaxed text-text-secondary sm:mt-6 sm:text-lg"
          >
            We build SaaS MVPs, custom ERP portals, Next.js migrations, and backend APIs for founders, operations teams, and agencies that need a working first release, not another roadmap.
          </motion.p>

          <motion.div variants={item} className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:mt-8 sm:w-auto sm:flex-row">
            <motion.div whileHover={reduceMotion ? undefined : { y: -2 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }}>
              <Link
                href="/contact"
                className="group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-accent py-2 pr-2 pl-5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(37,99,235,0.28)] transition-colors hover:bg-accent-hover sm:w-auto"
              >
                Start a project
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </motion.div>

            <motion.div whileHover={reduceMotion ? undefined : { y: -2 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }}>
              <Link
                href="/work"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-slate-900/20 bg-transparent px-6 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-900 hover:bg-slate-900 hover:text-white sm:w-auto"
              >
                View selected work
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          variants={visual}
          initial={reduceMotion ? false : "hidden"}
          animate="show"
          className="relative mt-10 mb-6 w-full max-w-3xl sm:mt-16 md:hidden"
        >
          <div className="relative overflow-hidden rounded-[1.4rem] border border-slate-700/80 bg-[#0d111b] p-2 shadow-[0_30px_90px_rgba(15,23,42,0.28)]">
            <div className="overflow-hidden rounded-[1rem] border border-slate-700/70 bg-[#10151f]">
              <div className="flex items-center gap-2 border-b border-slate-700/70 bg-[#0b0f17] px-3 py-2.5">
                <div className="flex shrink-0 gap-1" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                  <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                  <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                </div>
                <div className="ml-auto flex shrink-0 items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  <span className="font-mono text-[9px] text-slate-400">Live preview</span>
                </div>
              </div>

              <div className="space-y-2 p-2">
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-lg border border-slate-700/70 bg-[#0b1019] p-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-mono text-[9px] tracking-wider text-slate-400 uppercase">Release status</p>
                      <span className="font-mono text-[9px] text-slate-500">•••</span>
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10">
                        <div className="absolute inset-1.5 rounded-full border border-emerald-400/20" aria-hidden="true" />
                        <Check className="relative h-4 w-4 text-emerald-400" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold text-white">Ready to ship</p>
                        <p className="text-[9px] text-slate-400">All checks passed</p>
                      </div>
                    </div>
                    <div className="mt-2 flex h-7 items-end gap-0.5 rounded-md border border-slate-700/60 bg-slate-800/30 p-1.5" aria-hidden="true">
                      {miniBars.slice(0, 7).map((height, index) => (
                        <span
                          key={index}
                          className="min-w-0 flex-1 rounded-sm bg-sky-400/70"
                          style={{ height: `${height}%` }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="rounded-lg border border-slate-700/70 bg-[#0b1019] p-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-mono text-[9px] tracking-wider text-slate-400 uppercase">Quality</p>
                      <span className="font-mono text-[9px] text-emerald-400">98%</span>
                    </div>
                    <div className="mt-2 flex h-10 items-end gap-1" aria-hidden="true">
                      {qualityBars.slice(0, 6).map((height, index) => (
                        <span
                          key={index}
                          className="min-w-0 flex-1 rounded-sm bg-emerald-400/80"
                          style={{ height: `${height}%` }}
                        />
                      ))}
                    </div>
                    <div className="mt-2 flex items-center gap-1.5 rounded-md border border-slate-700/60 bg-slate-800/30 px-2 py-1.5">
                      <span className="min-w-0 truncate font-mono text-[9px] text-slate-300">Build passed</span>
                      <Check className="ml-auto h-3 w-3 shrink-0 text-emerald-400" aria-hidden="true" />
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-slate-700/70 bg-[#0b1019] p-2.5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-400" aria-hidden="true" />
                      <p className="font-mono text-[9px] tracking-wider text-slate-400 uppercase">Sprint board</p>
                    </div>
                    <span className="rounded-full border border-slate-700/70 bg-slate-800/40 px-2 py-0.5 font-mono text-[8px] text-slate-400">
                      12 tasks
                    </span>
                  </div>

                  <div className="mt-2.5 space-y-1.5">
                    {boardRows.slice(0, 4).map((row, rowIndex) => (
                      <div
                        key={rowIndex}
                        className="flex items-center gap-1 rounded-md border border-slate-700/60 bg-slate-800/30 px-2 py-1.5"
                      >
                        <span className="h-1 w-1 shrink-0 rounded-full bg-slate-500" aria-hidden="true" />
                        {row.map((width, index) => (
                          <span
                            key={index}
                            className={cn("h-1.5 min-w-0 rounded-full", boardColors[(rowIndex + index) % boardColors.length])}
                            style={{ flexGrow: width }}
                          />
                        ))}
                      </div>
                    ))}
                  </div>

                  <div className="mt-2.5 flex items-center justify-between gap-3 border-t border-slate-700/60 pt-2">
                    <span className="font-mono text-[9px] text-slate-400">Build queue</span>
                    <span className="font-mono text-[9px] text-emerald-400">on track</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={visual}
          initial={reduceMotion ? false : "hidden"}
          animate="show"
          className="relative mt-10 hidden w-full max-w-3xl sm:mt-16 md:block lg:mt-20"
        >
          <div className="relative overflow-hidden rounded-t-[1.6rem] border border-slate-700/80 bg-[#0d111b] p-2 shadow-[0_30px_90px_rgba(15,23,42,0.28)] sm:p-3">
            <div className="overflow-hidden rounded-t-[1.1rem] border border-slate-700/70 bg-[#10151f]">
              <div className="flex items-center gap-3 border-b border-slate-700/70 bg-[#0b0f17] px-4 py-3">
                <div className="flex shrink-0 gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <div className="mx-auto hidden h-6 w-64 rounded-md border border-slate-700/70 bg-slate-800/40 sm:block" />
                <div className="ml-auto flex shrink-0 items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  <span className="font-mono text-[10px] text-slate-400">Live preview</span>
                </div>
              </div>

              <div className="grid gap-2 p-2 sm:gap-3 sm:p-3 md:grid-cols-[0.9fr_1.6fr_0.9fr]">
                <div className="hidden rounded-xl border border-slate-700/70 bg-[#0b1019] p-3 md:block">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">Release status</p>
                    <span className="font-mono text-[10px] text-slate-500">•••</span>
                  </div>

                  <div className="relative mx-auto mt-4 flex h-20 w-20 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10">
                    <div className="absolute inset-2 rounded-full border border-emerald-400/20" aria-hidden="true" />
                    <div className="absolute inset-4 rounded-full border border-emerald-400/15" aria-hidden="true" />
                    <Check className="relative h-8 w-8 text-emerald-400" aria-hidden="true" />
                  </div>

                  <p className="mt-3 text-center text-sm font-semibold text-white">Ready to ship</p>
                  <p className="mt-1 text-center text-[10px] text-slate-400">All checks passed</p>

                  <div className="mt-4 flex h-12 items-end gap-1 rounded-md border border-slate-700/60 bg-slate-800/30 p-2">
                    {miniBars.map((height, index) => (
                      <span
                        key={index}
                        className="min-w-0 flex-1 rounded-sm bg-sky-400/70"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-slate-700/70 bg-[#0b1019] p-3 sm:p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-sky-400" aria-hidden="true" />
                      <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">Sprint board</p>
                    </div>
                    <span className="rounded-full border border-slate-700/70 bg-slate-800/40 px-2 py-1 font-mono text-[9px] text-slate-400">
                      12 tasks
                    </span>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    {boardRows.map((row, rowIndex) => (
                      <div
                        key={rowIndex}
                        className="flex items-center gap-1.5 rounded-md border border-slate-700/60 bg-slate-800/30 px-2 py-2"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-slate-500" aria-hidden="true" />
                        {row.map((width, index) => (
                          <span
                            key={index}
                            className={cn("h-2 min-w-0 rounded-full", boardColors[(rowIndex + index) % boardColors.length])}
                            style={{ flexGrow: width }}
                          />
                        ))}
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-700/60 pt-3">
                    <span className="font-mono text-[10px] text-slate-400">Build queue</span>
                    <span className="font-mono text-[10px] text-emerald-400">on track</span>
                  </div>
                </div>

                <div className="hidden rounded-xl border border-slate-700/70 bg-[#0b1019] p-3 md:block">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">Quality</p>
                    <span className="font-mono text-[10px] text-emerald-400">98%</span>
                  </div>

                  <div className="mt-3 flex h-16 items-end gap-1">
                    {qualityBars.map((height, index) => (
                      <span
                        key={index}
                        className="min-w-0 flex-1 rounded-sm bg-emerald-400/80"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>

                  <div className="mt-4 rounded-md border border-slate-700/60 bg-slate-800/30 p-2">
                    <svg viewBox="0 0 180 48" className="h-12 w-full" aria-hidden="true">
                      <path
                        d="M0 24 C 12 24, 12 8, 24 8 S 36 40, 48 40 S 60 14, 72 14 S 84 32, 96 32 S 108 6, 120 6 S 132 38, 144 38 S 156 20, 168 20 S 174 24, 180 24"
                        stroke="#60a5fa"
                        strokeWidth="2"
                        strokeLinecap="round"
                        fill="none"
                      />
                      <path
                        d="M0 30 C 14 30, 14 16, 28 16 S 42 42, 56 42 S 70 10, 84 10 S 98 28, 112 28 S 126 12, 140 12 S 154 36, 168 36 S 176 30, 180 30"
                        stroke="#c084fc"
                        strokeWidth="2"
                        strokeLinecap="round"
                        fill="none"
                        opacity="0.8"
                      />
                    </svg>
                  </div>

                  <ul className="mt-3 space-y-1.5">
                    {releaseChecks.map((label) => (
                      <li
                        key={label}
                        className="flex items-center justify-between gap-2 rounded-md border border-slate-700/60 bg-slate-800/30 px-2.5 py-2"
                      >
                        <span className="font-mono text-[10px] text-slate-300">{label}</span>
                        <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
