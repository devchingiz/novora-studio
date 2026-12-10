"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

function BrowserMockup() {
  return (
    <div className="relative">
      {/* floating accent orb */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 -right-6 h-28 w-28 rounded-full bg-gradient-to-br from-[#8B85FF] to-[#635BFF] opacity-70 blur-[2px] animate-float-slow shadow-[0_20px_50px_rgba(99,91,255,0.35)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-8 h-20 w-20 rounded-2xl border border-white/70 bg-white/60 backdrop-blur-sm shadow-[0_10px_30px_rgba(17,24,39,0.08)] animate-float-slower"
        style={{ transform: "rotate(-12deg)" }}
      >
        <div className="absolute inset-2 rounded-xl bg-gradient-to-br from-[#F1F2FF] to-white border border-[#E9E8FF]" />
      </div>

      {/* main desktop browser */}
      <div
        className="relative z-10 rounded-2xl border border-border/90 bg-white shadow-[0_20px_60px_rgba(17,24,39,0.10),0_2px_8px_rgba(17,24,39,0.04)] overflow-hidden"
        style={{ transform: "perspective(1200px) rotateY(-6deg) rotateX(2deg)" }}
      >
        {/* browser top */}
        <div className="flex items-center gap-2 border-b border-border/80 bg-[#FAFAFB] px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FCA5A5]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FCD34D]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#86EFAC]" />
          </div>
          <div className="mx-auto flex h-7 w-[55%] items-center justify-center rounded-md bg-[#F1F3F6] px-3">
            <span className="text-[10px] tracking-wide text-[#94A3B8]">
              yourbusiness.com
            </span>
          </div>
          <div className="w-10" />
        </div>

        {/* website content mock */}
        <div className="bg-[#FCFCFD]">
          {/* mini nav */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-border/50">
            <div className="flex items-center gap-2">
              <div className="h-5 w-5 rounded-md bg-[#635BFF]" />
              <div className="h-2.5 w-16 rounded-full bg-[#1F2937]/80" />
            </div>
            <div className="hidden sm:flex items-center gap-4">
              <div className="h-2 w-10 rounded-full bg-[#D7DCE3]" />
              <div className="h-2 w-10 rounded-full bg-[#D7DCE3]" />
              <div className="h-2 w-10 rounded-full bg-[#D7DCE3]" />
              <div className="h-6 w-16 rounded-full bg-[#111827]" />
            </div>
          </div>

          {/* hero area */}
          <div className="grid grid-cols-2 gap-4 px-6 py-7">
            <div className="flex flex-col justify-center">
              <div className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#EEF0FF] px-2.5 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#635BFF]" />
                <span className="text-[8px] font-semibold tracking-[0.12em] text-[#635BFF] uppercase">
                  Growing with confidence
                </span>
              </div>
              <div className="space-y-1.5">
                <div className="h-3.5 w-[95%] rounded-full bg-[#111827]" />
                <div className="h-3.5 w-[80%] rounded-full bg-[#111827]" />
                <div className="h-3.5 w-[55%] rounded-full bg-[#635BFF]/80" />
              </div>
              <div className="mt-4 space-y-1.5">
                <div className="h-1.5 w-full rounded-full bg-[#D7DCE3]" />
                <div className="h-1.5 w-[90%] rounded-full bg-[#D7DCE3]" />
                <div className="h-1.5 w-[70%] rounded-full bg-[#D7DCE3]" />
              </div>
              <div className="mt-5 flex items-center gap-2">
                <div className="h-7 w-20 rounded-full bg-[#635BFF]" />
                <div className="h-7 w-20 rounded-full border border-[#D7DCE3] bg-white" />
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/4.5] overflow-hidden rounded-xl bg-gradient-to-br from-[#E8E9FF] via-[#F3F4FF] to-[#F9F7F4] border border-[#E9EAF0] p-3">
                <div className="h-full w-full rounded-lg bg-white/70 border border-white/80 p-3 shadow-sm">
                  <div className="h-2 w-14 rounded-full bg-[#E5E7EB] mb-3" />
                  <div className="grid grid-cols-2 gap-2">
                    <div className="aspect-square rounded-lg bg-gradient-to-br from-[#DCDFFF] to-[#F0F1FF]" />
                    <div className="aspect-square rounded-lg bg-gradient-to-br from-[#F5EDE6] to-[#FBF8F5]" />
                    <div className="aspect-square rounded-lg bg-gradient-to-br from-[#EDF7F2] to-[#F7FBF9]" />
                    <div className="aspect-square rounded-lg bg-gradient-to-br from-[#F2F3F8] to-[#FFFFFF]" />
                  </div>
                  <div className="mt-3 space-y-1.5">
                    <div className="h-1.5 w-full rounded-full bg-[#E8EAF0]" />
                    <div className="h-1.5 w-2/3 rounded-full bg-[#E8EAF0]" />
                  </div>
                </div>
              </div>
              {/* floating mini stat card */}
              <div className="absolute -left-5 bottom-5 rounded-xl border border-border/80 bg-white px-3 py-2.5 shadow-[0_10px_24px_rgba(17,24,39,0.10)] animate-float-gentle">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#ECFDF5]">
                    <svg className="h-3.5 w-3.5 text-[#10B981]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                      <path d="M5 12.5l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[9px] font-semibold text-[#111827] leading-none">More inquiries</p>
                    <p className="mt-1 text-[8px] text-[#64748B] leading-none">from the right visitors</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* mobile mockup */}
      <div
        className="absolute -bottom-8 -left-2 sm:-left-8 z-20 w-[38%] min-w-[130px] max-w-[180px] rounded-[1.6rem] border border-[#DADDE3] bg-white p-2 shadow-[0_18px_45px_rgba(17,24,39,0.16)] animate-float-slower"
        style={{ transform: "rotate(-4deg)" }}
      >
        <div className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-[#E5E7EB]" />
        <div className="overflow-hidden rounded-[1.1rem] border border-border/60 bg-[#FCFCFD]">
          <div className="px-3 py-3 border-b border-border/50 flex items-center justify-between">
            <div className="h-2 w-10 rounded-full bg-[#1F2937]/80" />
            <div className="h-2 w-2 rounded-full bg-[#D1D5DB]" />
          </div>
          <div className="p-3 space-y-2.5">
            <div className="h-1.5 w-10 rounded-full bg-[#D9DBFF]" />
            <div className="space-y-1">
              <div className="h-2.5 w-full rounded-full bg-[#111827]" />
              <div className="h-2.5 w-4/5 rounded-full bg-[#635BFF]/80" />
            </div>
            <div className="space-y-1">
              <div className="h-1 w-full rounded-full bg-[#E5E7EB]" />
              <div className="h-1 w-5/6 rounded-full bg-[#E5E7EB]" />
            </div>
            <div className="h-6 w-full rounded-full bg-[#635BFF] mt-1" />
            <div className="aspect-[4/3] rounded-lg bg-gradient-to-br from-[#ECECFF] to-[#F8F8FF] border border-[#ECECF6]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const reduce = useReducedMotion();

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36"
    >
      {/* background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-glow" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full border border-[#635BFF]/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-36 left-1/2 h-[340px] w-[340px] -translate-x-1/2 rounded-full border border-[#635BFF]/10"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 pb-16 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8 lg:pb-24">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-2xl"
        >
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D9DAFF] bg-white/70 px-4 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#635BFF] uppercase shadow-sm backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#635BFF]" />
              Independent Digital Studio
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-7 text-[2.6rem] font-semibold leading-[1.06] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-[3.65rem] xl:text-[4.1rem] text-balance"
          >
            Websites that turn{" "}
            <span className="relative inline-block text-[#635BFF]">
              visitors
              <svg
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-3 w-full text-[#D9DAFF]"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 9C35 4 70 3 100 5C130 7 165 6 198 3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            into customers.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-[1.05rem] leading-8 text-muted sm:text-lg"
          >
            We design and develop modern, high-performing websites that help
            ambitious businesses build credibility, attract customers, and grow
            online.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#contact");
              }}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#635BFF] px-7 py-3.5 text-[0.95rem] font-medium text-white shadow-[0_10px_24px_rgba(99,91,255,0.28)] transition-all duration-200 hover:bg-[#564EE8] hover:shadow-[0_14px_30px_rgba(99,91,255,0.34)] hover:-translate-y-px active:translate-y-0"
            >
              Start a Project
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#work");
              }}
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#D2D6DE] bg-white/70 px-7 py-3.5 text-[0.95rem] font-medium text-foreground transition-all duration-200 hover:border-[#BFC5D1] hover:bg-white"
            >
              Explore Our Work
              <ArrowUpRight className="h-4 w-4 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted"
          >
            <div className="inline-flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <span>Accepting new projects</span>
            </div>
            <span className="hidden sm:inline-block h-1 w-1 rounded-full bg-[#C7CED8]" aria-hidden="true" />
            <span>Serving clients worldwide</span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 30, scale: reduce ? 1 : 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] as const, delay: 0.25 }}
          className="relative mx-auto w-full max-w-[640px] lg:max-w-none lg:pl-4"
        >
          <BrowserMockup />
        </motion.div>
      </div>

      {/* bottom divider */}
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>
    </section>
  );
}

