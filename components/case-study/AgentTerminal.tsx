"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { terminalLines } from "@/data/caseStudy";
import { cn } from "@/utils/cn";

const toneClass: Record<string, string> = {
  accent: "text-[#634196] dark:text-purple",
  ok: "text-[#634196] dark:text-[#E2CBFF] font-medium",
  pr: "text-amber-600 dark:text-amber-300",
};

/**
 * A theme-aware terminal that "replays" one CommitPilot daily run, line by
 * line, the first time it scrolls into view.
 */
const AgentTerminal = ({
  className,
  title = "commitpilot · daily run",
}: {
  className?: string;
  title?: string;
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setShown(terminalLines.length);
      return;
    }
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setShown(i);
      if (i >= terminalLines.length) clearInterval(id);
    }, 650);
    return () => clearInterval(id);
  }, [inView, reduce]);

  const done = shown >= terminalLines.length;

  return (
    <div
      ref={ref}
      className={cn(
        "overflow-hidden rounded-2xl border text-left",
        "border-slate-200 bg-white/95 shadow-[0_24px_60px_-24px_rgba(99,65,150,0.45)]",
        "dark:border-white/[0.09] dark:bg-[#070919]/95 dark:shadow-[0_24px_70px_-24px_rgba(0,0,0,0.85)]",
        className,
      )}
    >
      {/* window chrome */}
      <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50/90 px-4 py-3 dark:border-white/[0.07] dark:bg-white/[0.03]">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-white/20" />
        <span className="ml-2 truncate font-mono text-[11px] text-slate-500 dark:text-neutral-400">
          {title}
        </span>
        <span className="ml-auto flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-slate-400 dark:text-neutral-500">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#634196]/60 dark:bg-purple/70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#634196] dark:bg-purple" />
          </span>
          live
        </span>
      </div>

      {/* log body — fixed height so the layout never jumps while typing */}
      <div className="space-y-2 px-4 py-5 font-mono text-[11.5px] leading-relaxed sm:px-5 sm:text-[13px]">
        {terminalLines.map((line, i) => (
          <motion.p
            key={line.text}
            initial={false}
            animate={{ opacity: i < shown ? 1 : 0, y: i < shown ? 0 : 6 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="flex gap-2 whitespace-pre-wrap break-words"
          >
            <span className="shrink-0 text-slate-400 dark:text-[#8f8cc9]">
              <span className="hidden sm:inline">[commitpilot]</span>
              <span className="sm:hidden">›</span>
            </span>
            <span className={cn("text-slate-700 dark:text-neutral-200", line.tone && toneClass[line.tone])}>
              {line.text}
            </span>
          </motion.p>
        ))}
        <p className="flex gap-2 pt-1">
          <span className="text-[#634196] dark:text-purple">$</span>
          <span
            aria-hidden
            className={cn(
              "inline-block h-4 w-2 translate-y-0.5 bg-[#634196]/80 dark:bg-purple/80",
              done && "animate-blink",
            )}
          />
        </p>
      </div>
    </div>
  );
};

export default AgentTerminal;
