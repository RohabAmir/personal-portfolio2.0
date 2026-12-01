"use client";
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  LuGitMerge,
  LuShieldCheck,
  LuRoute,
  LuRotateCcw,
  LuGithub,
  LuSparkles,
  LuCheck,
} from "react-icons/lu";
import AgentTerminal from "./case-study/AgentTerminal";
import GlowButton from "./ui/GlowButton";
import SketchHighlight from "./ui/SketchHighlight";
import {
  CASE_STUDY_PATH,
  caseStudyLinks,
  headlineStats,
  techStack,
} from "@/data/caseStudy";

const highlights = [
  {
    Icon: LuShieldCheck,
    title: "Two quality gates",
    body: "Local tests, then the repo's own CI. Nothing reaches main on red.",
  },
  {
    Icon: LuRotateCcw,
    title: "Self-correcting",
    body: "Failed tests go back to the model, with up to 3 retries.",
  },
  {
    Icon: LuRoute,
    title: "Cost-aware routing",
    body: "A cheap model by default; a stronger one only when needed.",
  },
];

/* ── the "featured image": a composed, theme-aware product shot ────────── */

export const FeaturedVisual = () => {
  const reduce = useReducedMotion();

  return (
    <div className="relative isolate flex h-full min-h-[420px] items-center justify-center overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-gradient-to-br from-[#f4effb] via-white to-[#ece4f8] p-5 sm:min-h-[480px] sm:p-10 dark:border-white/[0.07] dark:from-[#0d0b2b] dark:via-[#070919] dark:to-[#140c33]">
      {/* grid texture */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-grid-[rgba(99,65,150,0.09)] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)] dark:bg-grid-[rgba(255,255,255,0.05)]"
      />
      {/* glow orbs */}
      <div aria-hidden className="absolute -right-20 -top-24 -z-10 h-72 w-72 rounded-full bg-[#634196]/20 blur-3xl dark:bg-[#8b5cf6]/30" />
      <div aria-hidden className="absolute -bottom-28 -left-16 -z-10 h-72 w-72 rounded-full bg-[#b89be0]/30 blur-3xl dark:bg-[#393BB2]/40" />

      <div className="relative w-full max-w-[520px]">
        <AgentTerminal />

        {/* floating merged-PR card */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18, rotate: -2 }}
          whileInView={{ opacity: 1, y: 0, rotate: -2 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ delay: 0.9, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -bottom-16 -left-2 hidden w-[250px] sm:block rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-[0_20px_50px_-18px_rgba(99,65,150,0.55)] backdrop-blur sm:-left-8 sm:w-[280px] dark:border-white/10 dark:bg-[#0e1030]/95 dark:shadow-[0_20px_50px_-18px_rgba(0,0,0,0.9)]"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#8250df] px-2.5 py-1 text-[11px] font-semibold text-white">
            <LuGitMerge className="h-3.5 w-3.5" /> Merged
          </span>
          <p className="mt-2.5 text-[13px] font-semibold leading-snug text-slate-900 dark:text-white">
            feat: add X-Request-ID middleware{" "}
            <span className="font-normal text-slate-400 dark:text-neutral-500">#1</span>
          </p>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-neutral-400">
            opened by CommitPilot · 4 tests · auto-merged
          </p>
        </motion.div>

        {/* floating gate chip */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: -12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ delay: 1.3, duration: 0.5 }}
          className="absolute -right-2 -top-8 hidden items-center sm:flex gap-2 rounded-full border border-slate-200 bg-white/95 px-3 py-2 text-[11px] font-medium text-slate-700 shadow-[0_12px_30px_-14px_rgba(99,65,150,0.6)] backdrop-blur sm:-right-6 dark:border-white/10 dark:bg-[#0e1030]/95 dark:text-neutral-200"
        >
          <span className="flex items-center gap-1">
            <LuCheck className="h-3.5 w-3.5 text-[#634196] dark:text-purple" /> Gate 1
          </span>
          <span className="h-3 w-px bg-slate-200 dark:bg-white/15" />
          <span className="flex items-center gap-1">
            <LuCheck className="h-3.5 w-3.5 text-[#634196] dark:text-purple" /> Gate 2
          </span>
        </motion.div>
      </div>
    </div>
  );
};

/* ── section ───────────────────────────────────────────────────────────── */

const FeaturedProject = () => {
  return (
    <section id="featured" className="relative pt-20 sm:pt-32" aria-labelledby="featured-title">
      <div className="flex flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#634196]/25 bg-[#634196]/[0.07] px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#634196] dark:border-purple/25 dark:bg-purple/[0.08] dark:text-purple">
          <LuSparkles className="h-3.5 w-3.5" /> Featured project
        </span>
        <h2 id="featured-title" className="heading mt-6 text-black dark:text-white">
          My flagship <SketchHighlight>agentic AI</SketchHighlight> build
        </h2>
      </div>

      {/* card with a gradient hairline border */}
      <div className="relative mt-14 rounded-[2.25rem] bg-gradient-to-b from-[#634196]/45 via-[#634196]/10 to-[#634196]/25 p-px shadow-[0_40px_100px_-40px_rgba(99,65,150,0.55)] sm:mt-20 dark:from-purple/50 dark:via-white/[0.06] dark:to-[#393BB2]/40 dark:shadow-[0_40px_120px_-40px_rgba(124,58,237,0.45)]">
        <article className="grid grid-cols-1 gap-10 rounded-[calc(2.25rem-1px)] bg-white/90 p-5 backdrop-blur-xl sm:p-8 lg:grid-cols-[1fr_1.08fr] lg:gap-12 lg:p-10 dark:bg-[#05071a]/90">
          {/* ── content ── */}
          <div className="order-2 flex flex-col lg:order-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#634196] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white dark:bg-purple dark:text-[#120b24]">
                Agentic AI
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-slate-600 dark:border-white/10 dark:text-neutral-300">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#634196]/60 dark:bg-purple/70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#634196] dark:bg-purple" />
                </span>
                Building in public
              </span>
            </div>

            <h3 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              CommitPilot <span className="text-[#634196] dark:text-purple">×</span> DocuMind
            </h3>
            <p className="mt-3 text-lg font-medium leading-snug text-slate-800 sm:text-xl dark:text-neutral-200">
              An AI engineer that ships tested code to my product every day, even while I sleep.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-neutral-400">
              <strong className="font-semibold text-slate-900 dark:text-white">CommitPilot</strong> is an
              autonomous maintainer that turns a roadmap into small, CI-gated pull requests.{" "}
              <strong className="font-semibold text-slate-900 dark:text-white">DocuMind</strong>, the
              multi-tenant RAG SaaS it is building, answers questions about a company&apos;s documents
              with citations back to the source.
            </p>

            <ul className="mt-6 space-y-3">
              {highlights.map(({ Icon, title, body }) => (
                <li key={title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#634196]/[0.09] text-[#634196] dark:bg-purple/[0.1] dark:text-purple">
                    <Icon className="h-4 w-4" />
                  </span>
                  <p className="text-sm leading-snug text-slate-600 dark:text-neutral-400">
                    <span className="font-semibold text-slate-900 dark:text-white">{title}.</span> {body}
                  </p>
                </li>
              ))}
            </ul>

            {/* stats */}
            <dl className="mt-7 grid grid-cols-2 overflow-hidden rounded-2xl border border-slate-200 sm:grid-cols-4 dark:border-white/[0.08]">
              {headlineStats.map((s, i) => (
                <div
                  key={s.label}
                  className={`px-4 py-3.5 ${i % 2 === 1 ? "border-l" : ""} ${i >= 2 ? "border-t sm:border-t-0" : ""} ${i === 2 ? "sm:border-l" : ""} border-slate-200 dark:border-white/[0.08]`}
                >
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">{s.value}</dd>
                  <p aria-hidden className="mt-0.5 text-[10.5px] font-medium uppercase tracking-wider text-slate-500 dark:text-neutral-500">
                    {s.label}
                  </p>
                </div>
              ))}
            </dl>

            <p className="mt-6 text-[13px] leading-relaxed text-slate-500 dark:text-neutral-500">
              {techStack.join(" · ")}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 lg:mt-auto lg:pt-8">
              <GlowButton href={CASE_STUDY_PATH} ariaLabel="Read the CommitPilot and DocuMind case study">
                Read the case study
              </GlowButton>
              <a
                href={caseStudyLinks.commitPilot}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="CommitPilot repository on GitHub"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-[#c6c3c4] bg-white/60 px-5 text-sm font-medium text-slate-800 transition-colors hover:border-[#634196]/60 hover:bg-[#634196]/[0.07] sm:h-14 dark:border-white/[0.14] dark:bg-white/[0.04] dark:text-white dark:hover:border-purple/60 dark:hover:bg-white/[0.08]"
              >
                <LuGithub className="h-5 w-5" /> Source
              </a>
            </div>
          </div>

          {/* ── featured image ── */}
          <div className="order-1 lg:order-2">
            <FeaturedVisual />
          </div>
        </article>
      </div>
    </section>
  );
};

export default FeaturedProject;
