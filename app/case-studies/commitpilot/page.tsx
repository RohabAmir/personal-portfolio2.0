import type { Metadata } from "next";
import CaseStudy from "@/components/case-study/CaseStudy";
import CaseStudyNav from "@/components/case-study/CaseStudyNav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "CommitPilot × DocuMind · Case study · Rohab Aamir",
  description:
    "How I built CommitPilot, an autonomous AI maintainer that ships one tested, CI-gated pull request a day, and DocuMind, the multi-tenant RAG SaaS it is building.",
};

export default function CommitPilotCaseStudy() {
  return (
    <main className="relative mx-auto flex flex-col items-center overflow-clip bg-[#F3F3F3] bg-dot-black/[0.08] px-5 transition-colors duration-300 sm:px-10 dark:bg-black-100 dark:bg-dot-white/[0.15]">
      {/* top glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[700px]"
        style={{ background: "var(--tech-stack-glow)" }}
      />
      <CaseStudyNav />
      <CaseStudy />
      <div className="relative -mx-5 w-[calc(100%+2.5rem)] sm:-mx-10 sm:w-[calc(100%+5rem)]">
        <Footer />
      </div>
    </main>
  );
}
