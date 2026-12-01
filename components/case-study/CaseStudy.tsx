"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  LuArrowDown,
  LuArrowRight,
  LuArrowUpRight,
  LuBot,
  LuCheck,
  LuChevronDown,
  LuCircleCheck,
  LuGitMerge,
  LuGitPullRequest,
  LuGithub,
  LuRotateCcw,
  LuShieldCheck,
  LuSearch,
  LuUser,
  LuX,
} from "react-icons/lu";
import { cn } from "@/utils/cn";
import GlowButton from "@/components/ui/GlowButton";
import { FeaturedVisual } from "@/components/FeaturedProject";
import { caseIcons } from "./icons";
import {
  architectureLayers,
  caseStudyLinks,
  decisions,
  failurePaths,
  firstPrFiles,
  headlineStats,
  ideaPillars,
  loopSteps,
  ragPipeline,
  roadmapPhases,
  roleSplit,
  techStack,
  tocSections,
  useCases,
  valueProps,
} from "@/data/caseStudy";

/* ── shared primitives ─────────────────────────────────────────────────── */

const card =
  "rounded-2xl border border-slate-200/90 bg-white/80 shadow-[0_10px_30px_-20px_rgba(99,65,150,0.4)] backdrop-blur-sm dark:border-white/[0.08] dark:bg-white/[0.03] dark:shadow-none";

const Accent = ({ children }: { children: React.ReactNode }) => (
  <span className="bg-gradient-to-r from-[#634196] via-[#7b55b5] to-[#a07ad8] bg-clip-text text-transparent dark:from-[#E2CBFF] dark:via-purple dark:to-[#9d8cf7]">
    {children}
  </span>
);

const FadeIn = ({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

const Section = ({
  id,
  index,
  eyebrow,
  title,
  intro,
  children,
}: {
  id: string;
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children: React.ReactNode;
}) => (
  <section
    id={id}
    aria-labelledby={`${id}-title`}
    className="scroll-mt-28 border-t border-slate-200/80 py-16 first:border-t-0 sm:py-24 dark:border-white/[0.06]"
  >
    <FadeIn>
      <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#634196] dark:text-purple">
        {index} · {eyebrow}
      </p>
      <h2
        id={`${id}-title`}
        className="mt-4 max-w-3xl text-3xl font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl dark:text-white"
      >
        {title}
      </h2>
      {intro && (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-neutral-400">
          {intro}
        </p>
      )}
    </FadeIn>
    <div className="mt-10 sm:mt-14">{children}</div>
  </section>
);

const IconTile = ({ icon, className }: { icon: string; className?: string }) => {
  const Icon = caseIcons[icon];
  return (
    <span
      className={cn(
        "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#634196]/[0.09] text-[#634196] ring-1 ring-inset ring-[#634196]/15 dark:bg-purple/[0.1] dark:text-purple dark:ring-purple/20",
        className,
      )}
    >
      {Icon && <Icon className="h-5 w-5" />}
    </span>
  );
};

/* ── table of contents with scroll-spy ─────────────────────────────────── */

const useActiveSection = () => {
  const [active, setActive] = useState(tocSections[0].id);
  useEffect(() => {
    const els = tocSections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
};

const TableOfContents = () => {
  const active = useActiveSection();
  return (
    <nav aria-label="Case study sections" className="sticky top-28 hidden lg:block">
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-slate-400 dark:text-neutral-500">
        On this page
      </p>
      <ol className="mt-5 space-y-1 border-l border-slate-200 dark:border-white/[0.08]">
        {tocSections.map((s, i) => {
          const isActive = active === s.id;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "-ml-px flex items-center gap-3 border-l-2 py-1.5 pl-4 text-sm transition-colors",
                  isActive
                    ? "border-[#634196] font-semibold text-slate-900 dark:border-purple dark:text-white"
                    : "border-transparent text-slate-500 hover:text-slate-900 dark:text-neutral-500 dark:hover:text-neutral-200",
                )}
              >
                <span
                  className={cn(
                    "font-mono text-[10px]",
                    isActive ? "text-[#634196] dark:text-purple" : "text-slate-400 dark:text-neutral-600",
                  )}
                >
                  0{i + 1}
                </span>
                {s.label}
              </a>
            </li>
          );
        })}
      </ol>

      <div className={cn(card, "mt-8 p-4")}>
        <p className="text-xs font-semibold text-slate-900 dark:text-white">Explore the code</p>
        <div className="mt-3 space-y-2">
          {[
            { label: "commit-pilot", href: caseStudyLinks.commitPilot },
            { label: "documind", href: caseStudyLinks.documind },
          ].map((r) => (
            <a
              key={r.label}
              href={r.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 font-mono text-xs text-slate-600 hover:text-[#634196] dark:text-neutral-400 dark:hover:text-purple"
            >
              <LuGithub className="h-3.5 w-3.5" />
              {r.label}
              <LuArrowUpRight className="ml-auto h-3.5 w-3.5 opacity-50 transition group-hover:opacity-100" />
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

/* ── hero ──────────────────────────────────────────────────────────────── */

const Hero = () => (
  <header className="relative pt-32 sm:pt-40">
    <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
      <FadeIn>
        <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#634196] dark:text-purple">
          Case study · Agentic AI · Building in public
        </p>
        <h1 className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight text-slate-900 sm:text-6xl dark:text-white">
          I built an AI engineer that <Accent>ships tested code</Accent> every day.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-neutral-400">
          While I sleep, it reads the roadmap, writes the feature and its tests, opens a pull request,
          and merges it only when CI passes. This is the story of{" "}
          <strong className="font-semibold text-slate-900 dark:text-white">CommitPilot</strong>, the AI
          maintainer, and <strong className="font-semibold text-slate-900 dark:text-white">DocuMind</strong>,
          the AI SaaS it builds.
        </p>

        <div className="mt-8 flex items-center gap-4">
          <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full p-[2px] bg-gradient-to-br from-[#634196] to-[#b89be0] dark:from-purple dark:to-[#393BB2]">
            <Image
              src="/myProfile.png"
              alt="Rohab Aamir"
              width={112}
              height={112}
              className="h-full w-full rounded-full object-cover"
            />
          </span>
          <div>
            <p className="font-semibold text-slate-900 dark:text-white">Rohab Aamir</p>
            <p className="text-sm text-slate-500 dark:text-neutral-400">
              Full Stack Applied AI Engineer · Founder of DocuMind
            </p>
          </div>
        </div>

        <a
          href="#idea"
          className="group mt-10 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-[#634196] dark:text-neutral-400 dark:hover:text-purple"
        >
          Start reading
          <LuArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
        </a>
      </FadeIn>

      <FadeIn delay={0.15}>
        <FeaturedVisual />
      </FadeIn>
    </div>

    {/* project facts */}
    <FadeIn delay={0.1} className="mt-20 sm:mt-24">
      <dl className={cn(card, "grid grid-cols-1 divide-y divide-slate-200/80 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 dark:divide-white/[0.06]")}>
        {[
          { k: "My role", v: "Product, architecture & roadmap" },
          { k: "What it is", v: "Autonomous AI maintainer + RAG SaaS" },
          { k: "Core stack", v: "Claude · GitHub Actions · FastAPI · Next.js" },
          { k: "Status", v: "Live: shipping one tested PR a day" },
        ].map((f, i) => (
          <div
            key={f.k}
            className={cn(
              "p-5 sm:p-6",
              i > 0 && "lg:border-l lg:border-slate-200/80 lg:dark:border-white/[0.06]",
              i % 2 === 1 && "sm:border-l sm:border-slate-200/80 sm:dark:border-white/[0.06]",
              i >= 2 && "sm:border-t sm:border-slate-200/80 lg:border-t-0 sm:dark:border-white/[0.06]",
            )}
          >
            <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400 dark:text-neutral-500">{f.k}</dt>
            <dd className="mt-2 text-sm font-medium leading-snug text-slate-900 dark:text-neutral-100">{f.v}</dd>
          </div>
        ))}
      </dl>
    </FadeIn>
  </header>
);

/* ── 01 · idea ─────────────────────────────────────────────────────────── */

const IdeaSection = () => (
  <Section
    id="idea"
    index="01"
    eyebrow="The idea"
    title={
      <>
        Every codebase has a backlog. <Accent>Few teams have the hours.</Accent>
      </>
    }
    intro={
      <>
        So I designed <strong className="font-semibold text-slate-900 dark:text-white">CommitPilot</strong>: an
        autonomous maintainer you attach to any GitHub repository. You give it a roadmap and a test suite. It
        turns them into small, reviewed-by-CI pull requests, one every day.
      </>
    }
  >
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {ideaPillars.map((p, i) => (
        <FadeIn key={p.title} delay={i * 0.06}>
          <div className={cn(card, "group h-full p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#634196]/40 dark:hover:border-purple/30")}>
            <IconTile icon={p.icon} />
            <h3 className="mt-5 text-lg font-semibold text-slate-900 dark:text-white">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-neutral-400">{p.body}</p>
          </div>
        </FadeIn>
      ))}
    </div>
  </Section>
);

/* ── 02 · the loop ─────────────────────────────────────────────────────── */

const failureTone = {
  info: {
    wrap: "border-[#634196]/30 bg-[#634196]/[0.05] dark:border-purple/25 dark:bg-purple/[0.05]",
    title: "text-[#634196] dark:text-purple",
    Icon: LuShieldCheck,
  },
  warn: {
    wrap: "border-amber-400/40 bg-amber-50/70 dark:border-amber-300/25 dark:bg-amber-300/[0.05]",
    title: "text-amber-700 dark:text-amber-300",
    Icon: LuRotateCcw,
  },
  danger: {
    wrap: "border-rose-400/40 bg-rose-50/70 dark:border-rose-400/25 dark:bg-rose-400/[0.05]",
    title: "text-rose-700 dark:text-rose-300",
    Icon: LuX,
  },
} as const;

const LoopSection = () => {
  const reduce = useReducedMotion();
  return (
    <Section
      id="loop"
      index="02"
      eyebrow="How CommitPilot works"
      title={
        <>
          One loop. <Accent>Two quality gates.</Accent>
        </>
      }
      intro="Every day the same deterministic pipeline runs around a non-deterministic model. The model writes the code; the pipeline decides whether it ships."
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_300px] lg:gap-10">
        <ol className="relative">
          {/* the spine, drawn as you scroll */}
          <motion.span
            aria-hidden
            initial={reduce ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
            className="absolute bottom-8 left-[19px] top-8 w-px origin-top bg-gradient-to-b from-[#634196]/50 via-[#634196]/30 to-[#634196]/60 dark:from-purple/50 dark:via-purple/20 dark:to-purple/60"
          />
          {loopSteps.map((s, i) => {
            const isGate = s.kind === "gate";
            const isDone = s.kind === "done";
            return (
              <motion.li
                key={s.title}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex gap-5 pb-4 last:pb-0"
              >
                  <span
                    className={cn(
                      "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-semibold",
                      isDone
                        ? "bg-[#634196] text-white shadow-[0_8px_20px_-6px_rgba(99,65,150,0.7)] dark:bg-purple dark:text-[#120b24]"
                        : isGate
                          ? "border-2 border-[#634196] bg-white text-[#634196] dark:border-purple dark:bg-[#0b0d26] dark:text-purple"
                          : "border border-slate-200 bg-white text-slate-500 dark:border-white/10 dark:bg-[#0b0d26] dark:text-neutral-400",
                    )}
                  >
                    {isDone ? <LuCheck className="h-5 w-5" /> : i + 1}
                  </span>
                  <div
                    className={cn(
                      card,
                      "flex-1 px-5 py-4",
                      isGate && "border-[#634196]/40 dark:border-purple/30",
                      isDone && "border-[#634196]/50 bg-[#634196]/[0.06] dark:border-purple/40 dark:bg-purple/[0.07]",
                    )}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-slate-900 dark:text-white">{s.title}</h3>
                      {isGate && (
                        <span className="rounded-full bg-[#634196]/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#634196] dark:bg-purple/15 dark:text-purple">
                          quality gate
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-slate-600 dark:text-neutral-400">{s.detail}</p>
                  </div>
              </motion.li>
            );
          })}
        </ol>

        <div className="space-y-4 lg:sticky lg:top-28 lg:self-start">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-slate-400 dark:text-neutral-500">
            When things go wrong
          </p>
          {failurePaths.map((f, i) => {
            const t = failureTone[f.tone];
            return (
              <FadeIn key={f.title} delay={0.1 + i * 0.08}>
                <div className={cn("rounded-2xl border border-dashed p-5", t.wrap)}>
                  <div className="flex items-center justify-between gap-3">
                    <p className={cn("flex items-center gap-2 font-semibold", t.title)}>
                      <t.Icon className="h-4 w-4" /> {f.title}
                    </p>
                    <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-slate-400 dark:text-neutral-500">
                      {f.at}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-neutral-300">{f.body}</p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </Section>
  );
};

/* ── 03 · decisions ────────────────────────────────────────────────────── */

const DecisionsSection = () => (
  <Section
    id="decisions"
    index="03"
    eyebrow="Engineering decisions"
    title={
      <>
        Autonomous, but <Accent>built to be trusted.</Accent>
      </>
    }
  >
    <FadeIn>
      <blockquote className="relative overflow-hidden rounded-3xl border border-[#634196]/20 bg-gradient-to-br from-[#634196]/[0.08] via-transparent to-[#634196]/[0.04] px-6 py-8 sm:px-10 sm:py-10 dark:border-purple/20 dark:from-purple/[0.09] dark:to-[#393BB2]/[0.08]">
        <span aria-hidden className="absolute -top-6 left-5 font-serif text-[120px] leading-none text-[#634196]/15 dark:text-purple/15">
          &ldquo;
        </span>
        <p className="relative text-xl font-semibold leading-snug text-slate-900 sm:text-3xl dark:text-white">
          The interesting part of agentic AI isn&apos;t the prompt.{" "}
          <Accent>It&apos;s the system around it.</Accent>
        </p>
      </blockquote>
    </FadeIn>

    <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {decisions.map((d, i) => (
        <FadeIn key={d.title} delay={(i % 3) * 0.06}>
          <article className={cn(card, "flex h-full flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#634196]/40 dark:hover:border-purple/30")}>
            <IconTile icon={d.icon} />
            <h3 className="mt-5 text-lg font-semibold text-slate-900 dark:text-white">{d.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-neutral-400">{d.body}</p>
            <p className="mt-auto border-t border-slate-200/80 pt-4 text-[13px] leading-snug text-slate-700 dark:border-white/[0.06] dark:text-neutral-300">
              <span className="mr-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#634196] dark:text-purple">
                Why
              </span>
              {d.why}
            </p>
          </article>
        </FadeIn>
      ))}
    </div>
  </Section>
);

/* ── 04 · DocuMind ─────────────────────────────────────────────────────── */

const DocuMindSection = () => (
  <Section
    id="documind"
    index="04"
    eyebrow="Meet DocuMind"
    title={
      <>
        The AI SaaS my agent <Accent>is building, day by day.</Accent>
      </>
    }
    intro="Multi-tenant document intelligence. Companies upload their documents and ask questions in plain English. Answers come with citations back to the source."
  >
    <FadeIn>
      <div className={cn(card, "p-5 sm:p-8")}>
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-slate-400 dark:text-neutral-500">
          System architecture
        </p>
        <div className="mt-6">
          {architectureLayers.map((row, i) => (
            <div key={row.layer}>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-[110px_1fr] sm:items-center sm:gap-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500 dark:text-neutral-500">
                  {row.layer}
                </p>
                <div
                  className={cn(
                    "grid gap-3",
                    row.nodes.length === 3 ? "grid-cols-1 sm:grid-cols-3" : row.nodes.length === 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1",
                  )}
                >
                  {row.nodes.map((n) => {
                    const hl = "highlight" in n && n.highlight;
                    return (
                      <div
                        key={n.title}
                        className={cn(
                          "rounded-xl border px-4 py-3",
                          hl
                            ? "border-[#634196]/45 bg-[#634196]/[0.06] dark:border-purple/40 dark:bg-purple/[0.07]"
                            : "border-slate-200 bg-slate-50/80 dark:border-white/[0.08] dark:bg-white/[0.03]",
                        )}
                      >
                        <p className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                          {hl && <LuBot className="h-4 w-4 text-[#634196] dark:text-purple" />}
                          {n.title}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-neutral-400">{n.detail}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
              {i < architectureLayers.length - 1 && (
                <div className="grid grid-cols-1 sm:grid-cols-[110px_1fr] sm:gap-6">
                  <span className="hidden sm:block" />
                  <div className="flex justify-center py-2">
                    <LuChevronDown className="h-5 w-5 text-[#634196]/70 dark:text-purple/70" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </FadeIn>

    <FadeIn delay={0.05} className="mt-6">
      <div className="rounded-2xl border border-[#634196]/25 bg-gradient-to-br from-[#634196]/[0.07] to-transparent p-5 sm:p-8 dark:border-purple/20 dark:from-purple/[0.07]">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#634196] dark:text-purple">
          RAG pipeline
        </p>
        <ol className="mt-6 flex flex-col gap-3 md:flex-row md:items-stretch md:gap-0">
          {ragPipeline.map((s, i) => (
            <li key={s.title} className="flex flex-col items-center md:flex-1 md:flex-row">
              <div
                className={cn(
                  "w-full rounded-xl border px-4 py-4 text-center",
                  i === ragPipeline.length - 1
                    ? "border-[#634196]/50 bg-white dark:border-purple/45 dark:bg-[#0e1030]"
                    : "border-slate-200 bg-white/90 dark:border-white/[0.08] dark:bg-white/[0.03]",
                )}
              >
                <span className="font-mono text-[10px] text-slate-400 dark:text-neutral-500">0{i + 1}</span>
                <p className="mt-1 font-semibold text-slate-900 dark:text-white">{s.title}</p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-neutral-400">{s.detail}</p>
              </div>
              {i < ragPipeline.length - 1 && (
                <>
                  <LuArrowDown className="my-1 h-4 w-4 shrink-0 text-[#634196] md:hidden dark:text-purple" />
                  <LuArrowRight className="mx-2 hidden h-4 w-4 shrink-0 text-[#634196] md:block dark:text-purple" />
                </>
              )}
            </li>
          ))}
        </ol>
      </div>
    </FadeIn>
  </Section>
);

/* ── 05 · value ────────────────────────────────────────────────────────── */

const ValueSection = () => (
  <Section
    id="value"
    index="05"
    eyebrow="Business value"
    title={
      <>
        One platform, <Accent>every team&apos;s knowledge.</Accent>
      </>
    }
    intro="Each company gets its own isolated workspace, with no data shared between tenants."
  >
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {useCases.map((u, i) => (
        <FadeIn key={u.team} delay={(i % 2) * 0.06}>
          <article className={cn(card, "flex h-full flex-col p-6")}>
            <div className="flex items-center gap-3">
              <IconTile icon={u.icon} className="h-10 w-10" />
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{u.team}</h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-neutral-400">{u.body}</p>

            {/* example question, styled as a search prompt */}
            <div className="mt-auto pt-5">
              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/90 px-3.5 py-3 dark:border-white/[0.08] dark:bg-[#070919]">
                <LuSearch className="h-4 w-4 shrink-0 text-[#634196] dark:text-purple" />
                <p className="font-mono text-[12.5px] text-slate-700 dark:text-neutral-200">{u.query}</p>
                <span className="ml-auto hidden shrink-0 rounded-md bg-[#634196]/10 px-2 py-0.5 font-mono text-[10px] text-[#634196] xs:inline dark:bg-purple/15 dark:text-purple">
                  + sources
                </span>
              </div>
            </div>
          </article>
        </FadeIn>
      ))}
    </div>

    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
      {valueProps.map((v, i) => (
        <FadeIn key={v.title} delay={i * 0.06}>
          <div className={cn(card, "flex items-center gap-3 p-5")}>
            <LuCircleCheck className="h-5 w-5 shrink-0 text-[#634196] dark:text-purple" />
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">{v.title}</p>
              <p className="text-xs text-slate-500 dark:text-neutral-400">{v.body}</p>
            </div>
          </div>
        </FadeIn>
      ))}
    </div>
  </Section>
);

/* ── 06 · results ──────────────────────────────────────────────────────── */

const ResultsSection = () => {
  const reduce = useReducedMotion();
  return (
    <Section
      id="results"
      index="06"
      eyebrow="Day 1 results"
      title={
        <>
          First autonomous PR: <Accent>merged.</Accent>
        </>
      }
      intro="On its first run, CommitPilot implemented a feature, wrote 4 tests, passed CI and merged itself into main."
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.1fr_1fr]">
        <FadeIn className="flex flex-col gap-4">
          <a
            href={caseStudyLinks.firstPr}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(card, "group block overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#634196]/40 dark:hover:border-purple/30")}
          >
            <div className="p-6">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#8250df] px-3 py-1 text-xs font-semibold text-white">
                  <LuGitMerge className="h-3.5 w-3.5" /> Merged
                </span>
                <LuArrowUpRight className="h-5 w-5 text-slate-400 transition group-hover:text-[#634196] dark:group-hover:text-purple" />
              </div>
              <p className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
                feat: add X-Request-ID middleware <span className="font-normal text-slate-400">#1</span>
              </p>
              <p className="mt-1 text-sm text-slate-500 dark:text-neutral-400">
                opened by CommitPilot · CI passed (backend ✓ frontend ✓) · auto-merged
              </p>
            </div>
            <ul className="space-y-2 border-t border-slate-200/80 bg-slate-50/70 px-6 py-5 font-mono text-[12.5px] dark:border-white/[0.06] dark:bg-black/20">
              {firstPrFiles.map((f) => (
                <li key={f.path} className="flex items-baseline gap-2">
                  <span
                    className={cn(
                      "w-3 shrink-0",
                      f.change === "~" ? "text-slate-400" : "text-[#634196] dark:text-purple",
                    )}
                  >
                    {f.change}
                  </span>
                  <span className="break-all text-slate-700 dark:text-neutral-200">{f.path}</span>
                  {f.note && <span className="shrink-0 text-slate-400 dark:text-neutral-500">{f.note}</span>}
                </li>
              ))}
            </ul>
          </a>

          <div className="grid grid-cols-3 gap-4">
            {[
              { v: "107", l: "roadmap items" },
              { v: "7", l: "product phases" },
              { v: "1/day", l: "tested PRs" },
            ].map((s) => (
              <div key={s.l} className={cn(card, "p-4 text-center sm:p-5")}>
                <p className="text-2xl font-extrabold tracking-tight sm:text-4xl">
                  <Accent>{s.v}</Accent>
                </p>
                <p className="mt-1 text-[11px] text-slate-500 sm:text-xs dark:text-neutral-400">{s.l}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className={cn(card, "h-full p-6")}>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-slate-400 dark:text-neutral-500">
              Roadmap progress
            </p>
            <ul className="mt-5 space-y-4">
              {roadmapPhases.map((p, i) => (
                <li key={p.phase} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] items-center gap-4">
                  <span className="truncate text-sm text-slate-700 dark:text-neutral-300">
                    <span className="mr-1.5 font-mono text-xs text-slate-400 dark:text-neutral-500">{i}</span>
                    {p.phase}
                  </span>
                  <span className="h-2 overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/[0.07]">
                    <motion.span
                      className="block h-full rounded-full bg-gradient-to-r from-[#634196] to-[#a07ad8] dark:from-purple dark:to-[#8f8cf5]"
                      initial={reduce ? false : { width: 0 }}
                      whileInView={{ width: `${p.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1, delay: 0.2 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                      style={reduce ? { width: `${p.progress}%` } : undefined}
                    />
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs leading-relaxed text-slate-500 dark:text-neutral-500">
              107 items across auth, RAG, AI chat, billing and production hardening, shipped one tested PR at a time.
            </p>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
};

/* ── 07 · role ─────────────────────────────────────────────────────────── */

const principles = [
  "The prompt is the smallest part. The system around the model is the product.",
  "Treat model output as untrusted input, and check it like any other user input.",
  "Let tests and CI, not the model, decide what ships.",
  "Give autonomy clear limits: scoped tokens, capped changes and a human review every week.",
];

const RoleSection = () => (
  <Section
    id="role"
    index="07"
    eyebrow="My role"
    title={
      <>
        I design the system. <Accent>The agent ships it.</Accent> CI keeps it honest.
      </>
    }
    intro="I designed the product, the architecture and the roadmap. CommitPilot does the daily implementation, CI keeps it honest, and I review its work every week."
  >
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {roleSplit.map((r, i) => {
        const Icon = i === 0 ? LuUser : i === 1 ? LuBot : LuShieldCheck;
        return (
          <FadeIn key={r.who} delay={i * 0.08}>
            <div
              className={cn(
                card,
                "h-full p-6",
                i === 1 && "border-[#634196]/40 bg-[#634196]/[0.05] dark:border-purple/30 dark:bg-purple/[0.05]",
              )}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900">
                <Icon className="h-5 w-5" />
              </span>
              <p className="mt-5 text-lg font-semibold text-slate-900 dark:text-white">
                {r.who} <span className="font-normal text-slate-500 dark:text-neutral-400">{r.verb}</span>
              </p>
              <ul className="mt-4 space-y-2">
                {r.items.map((it) => (
                  <li key={it} className="flex items-start gap-2 text-sm text-slate-600 dark:text-neutral-400">
                    <LuCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#634196] dark:text-purple" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        );
      })}
    </div>

    <FadeIn delay={0.1} className="mt-10">
      <div className="grid grid-cols-1 gap-8 rounded-3xl border border-slate-200/80 bg-white/60 p-6 sm:p-10 lg:grid-cols-[1fr_1.3fr] dark:border-white/[0.06] dark:bg-white/[0.02]">
        <div>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#634196] dark:text-purple">
            Principles I build agents by
          </p>
          <p className="mt-4 text-xl font-semibold leading-snug text-slate-900 sm:text-2xl dark:text-white">
            The future of software teams: engineers designing systems and directing AI agents, with strong guardrails.
          </p>
        </div>
        <ol className="space-y-4">
          {principles.map((p, i) => (
            <li key={p} className="flex gap-4">
              <span className="font-mono text-sm font-semibold text-[#634196] dark:text-purple">0{i + 1}</span>
              <p className="text-[15px] leading-relaxed text-slate-700 dark:text-neutral-300">{p}</p>
            </li>
          ))}
        </ol>
      </div>
    </FadeIn>
  </Section>
);

/* ── closing CTA ───────────────────────────────────────────────────────── */

const repos = [
  {
    name: "commit-pilot",
    role: "The AI maintainer",
    body: "The autonomous agent: scheduler, guardrails, quality gates and model routing.",
    href: caseStudyLinks.commitPilot,
  },
  {
    name: "documind",
    role: "The AI SaaS it builds",
    body: "Multi-tenant document intelligence with RAG and cited answers.",
    href: caseStudyLinks.documind,
  },
];

const asks = [
  { title: "Hiring an Applied AI Engineer?", body: "I build full-stack AI products: agents, RAG, APIs and the guardrails around them." },
  { title: "Want DocuMind for your team?", body: "Early access for companies that want answers from their own documents." },
  { title: "Want CommitPilot on your repo?", body: "Let's talk about autonomous maintenance for your codebase." },
];

const ClosingCta = () => (
  <section aria-labelledby="cta-title" className="relative py-16 sm:py-24">
    <FadeIn>
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#634196]/50 via-[#634196]/15 to-[#634196]/35 p-px dark:from-purple/50 dark:via-white/[0.06] dark:to-[#393BB2]/50">
        <div className="relative overflow-hidden rounded-[calc(2rem-1px)] bg-white/95 px-5 py-12 sm:px-12 sm:py-16 dark:bg-[#05071a]">
          <div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#634196]/15 blur-3xl dark:bg-[#8b5cf6]/25" />
          <div aria-hidden className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#b89be0]/20 blur-3xl dark:bg-[#393BB2]/30" />

          <div className="relative text-center">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#634196] dark:text-purple">
              Open source · Building in public
            </p>
            <h2 id="cta-title" className="mx-auto mt-4 max-w-2xl text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
              Read the code behind <Accent>the agent.</Accent>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-600 dark:text-neutral-400">
              Both repositories are on GitHub, including the first pull request CommitPilot opened and merged on its own.
            </p>
          </div>

          <div className="relative mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {repos.map((r) => (
              <a
                key={r.name}
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#634196]/50 hover:shadow-[0_20px_44px_-20px_rgba(99,65,150,0.6)] dark:border-white/[0.09] dark:bg-white/[0.03] dark:hover:border-purple/40 dark:hover:shadow-[0_20px_50px_-20px_rgba(203,172,249,0.35)]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900">
                    <LuGithub className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-mono text-sm font-semibold text-slate-900 dark:text-white">
                      RohabAmir/{r.name}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-neutral-400">{r.role}</p>
                  </div>
                  <LuArrowUpRight className="ml-auto h-5 w-5 shrink-0 text-slate-400 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#634196] dark:group-hover:text-purple" />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-neutral-400">{r.body}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#634196] dark:text-purple">
                  View on GitHub <LuArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </a>
            ))}
          </div>

          <div className="relative mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <GlowButton href={caseStudyLinks.commitPilot} icon={<LuGithub className="h-5 w-5" />} ariaLabel="View CommitPilot on GitHub">
              View CommitPilot on GitHub
            </GlowButton>
            <a
              href={caseStudyLinks.firstPr}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-[#c6c3c4] bg-white/60 px-6 text-sm font-medium text-slate-800 transition-colors hover:border-[#634196]/60 hover:bg-[#634196]/[0.07] sm:h-14 dark:border-white/[0.14] dark:bg-white/[0.04] dark:text-white dark:hover:border-purple/60 dark:hover:bg-white/[0.08]"
            >
              <LuGitPullRequest className="h-4 w-4" /> See PR #1
            </a>
          </div>
        </div>
      </div>
    </FadeIn>

    <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
      {asks.map((a, i) => (
        <FadeIn key={a.title} delay={i * 0.06}>
          <Link
            href="/#contact"
            className={cn(card, "group flex h-full flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#634196]/40 dark:hover:border-purple/30")}
          >
            <p className="font-semibold text-slate-900 dark:text-white">{a.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-neutral-400">{a.body}</p>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-[#634196] dark:text-purple">
              Let&apos;s talk <LuArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </FadeIn>
      ))}
    </div>
  </section>
);

/* ── page body ─────────────────────────────────────────────────────────── */

const CaseStudy = () => (
  <div className="w-full max-w-7xl">
    <Hero />

    {/* stack strip */}
    <FadeIn className="mt-6">
      <div className="flex flex-wrap items-center gap-2">
        {headlineStats.map((s) => (
          <span key={s.label} className="rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs text-slate-600 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-neutral-300">
            <strong className="font-semibold text-slate-900 dark:text-white">{s.value}</strong> {s.label}
          </span>
        ))}
        <span className="mx-1 hidden h-4 w-px bg-slate-300 sm:block dark:bg-white/15" />
        {techStack.map((t) => (
          <span key={t} className="rounded-full bg-[#634196]/[0.07] px-3 py-1 text-xs font-medium text-[#634196] dark:bg-purple/[0.08] dark:text-purple">
            {t}
          </span>
        ))}
      </div>
    </FadeIn>

    <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[200px_minmax(0,1fr)] xl:gap-16">
      <aside>
        <TableOfContents />
      </aside>
      <div>
        <IdeaSection />
        <LoopSection />
        <DecisionsSection />
        <DocuMindSection />
        <ValueSection />
        <ResultsSection />
        <RoleSection />
      </div>
    </div>

    <ClosingCta />
  </div>
);

export default CaseStudy;
