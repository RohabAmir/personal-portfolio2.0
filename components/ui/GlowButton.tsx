import React from "react";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { cn } from "@/utils/cn";

type GlowButtonProps = {
  href: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
  ariaLabel?: string;
};

/**
 * The site's strongest call to action: a solid brand-violet pill with a
 * light sweep on hover and an arrow that nudges forward. Internal links use
 * next/link; external ones open in a new tab.
 */
const GlowButton = ({ href, children, icon, className, ariaLabel }: GlowButtonProps) => {
  const isExternal = href.startsWith("http");
  const classes = cn(
    "group relative inline-flex h-12 sm:h-14 shrink-0 items-center justify-center gap-3 overflow-hidden whitespace-nowrap rounded-full pl-6 pr-2 sm:pl-7 text-sm sm:text-base font-semibold",
    "bg-[#634196] text-white shadow-[0_14px_34px_-12px_rgba(99,65,150,0.75)]",
    "dark:bg-purple dark:text-[#120b24] dark:shadow-[0_14px_44px_-12px_rgba(203,172,249,0.6)]",
    "transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_44px_-12px_rgba(99,65,150,0.85)] dark:hover:shadow-[0_20px_56px_-10px_rgba(203,172,249,0.8)]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#634196] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3F3F3] dark:focus-visible:ring-purple dark:focus-visible:ring-offset-black-100",
    className,
  );

  const inner = (
    <>
      {/* light sweep */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[420%]"
      />
      {icon && <span className="relative">{icon}</span>}
      <span className="relative">{children}</span>
      <span
        aria-hidden
        className="relative flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-0.5 dark:bg-[#120b24]/10"
      >
        <LuArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      </span>
    </>
  );

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" aria-label={ariaLabel} className={classes}>
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} aria-label={ariaLabel} className={classes}>
      {inner}
    </Link>
  );
};

export default GlowButton;
