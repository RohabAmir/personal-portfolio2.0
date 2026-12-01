"use client";
import React from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { LuArrowLeft, LuGithub } from "react-icons/lu";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { caseStudyLinks } from "@/data/caseStudy";

const CaseStudyNav = () => {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  return (
    <header className="fixed inset-x-3 top-3 z-[5000] sm:inset-x-0 sm:top-4 sm:mx-auto sm:max-w-5xl">
      <div className="relative flex items-center justify-between gap-3 overflow-hidden rounded-full border border-white/70 bg-white/80 px-2 py-2 shadow-[0_10px_40px_-14px_rgba(99,65,150,0.35),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/[0.08] dark:bg-[#07081c]/70 dark:shadow-[0_10px_40px_-12px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.06)]">
        <Link
          href="/#featured"
          className="group inline-flex h-9 items-center gap-2 rounded-full px-3 text-sm font-medium text-slate-700 transition-colors hover:bg-[#634196]/[0.08] hover:text-[#634196] sm:h-10 dark:text-neutral-300 dark:hover:bg-white/[0.06] dark:hover:text-purple"
        >
          <LuArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
          <span className="hidden xs:inline">Portfolio</span>
        </Link>

        <p className="hidden truncate font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-slate-500 sm:block dark:text-neutral-400">
          Case study<span className="text-[#634196] dark:text-purple"> · </span>CommitPilot × DocuMind
        </p>

        <div className="flex items-center gap-2">
          <a
            href={caseStudyLinks.myGithub}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-2 rounded-full bg-slate-900 px-4 text-xs font-semibold text-white transition-colors hover:bg-slate-800 sm:h-10 sm:text-sm dark:bg-white dark:text-slate-900 dark:hover:bg-neutral-200"
          >
            <LuGithub className="h-4 w-4" /> GitHub
          </a>
          <ThemeToggle />
        </div>

        {/* reading progress */}
        <motion.span
          aria-hidden
          style={{ scaleX: progress }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-[#634196] to-[#b89be0] dark:from-purple dark:to-[#E2CBFF]"
        />
      </div>
    </header>
  );
};

export default CaseStudyNav;
