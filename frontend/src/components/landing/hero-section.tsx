"use client";

import Link from "next/link";
import { Activity, ShieldCheck, Globe2, ArrowUpRight } from "lucide-react";
import dynamic from "next/dynamic";

const Globe = dynamic(() => import("./globe"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative h-[80%] w-[80%] animate-pulse rounded-full bg-[#15191E]">
        <div className="absolute inset-0 rounded-full bg-[#FFA53B]/5 blur-[60px]" />
      </div>
    </div>
  ),
});

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#0B0D0F] text-[#E7E9E9]">
      {/* Warm ambient glow matching globe arcs */}
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[560px] w-[560px] rounded-full bg-[#FFA53B]/[0.06] blur-[140px]" />
      <div className="pointer-events-none absolute right-0 top-0 h-[420px] w-[420px] rounded-full bg-[#FF9A2E]/[0.05] blur-[120px]" />

      {/* Subtle dotted grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #FFA53B 1px, transparent 0)",
          backgroundSize: "44px 44px",
        }}
      />

      <div className="relative mx-auto grid max-w-[1440px] items-center gap-10 px-6 py-14 sm:py-16 lg:min-h-[calc(100vh-82px)] lg:grid-cols-[1fr_1.05fr] lg:gap-12 lg:px-12 lg:py-10">
        {/* LEFT — copy */}
        <div className="relative z-10 flex max-w-[520px] flex-col justify-center">
          <div className="mb-6 inline-flex w-fit items-center gap-2 border border-[#FFA53B]/25 bg-[#FFA53B]/[0.06] px-3 py-1.5 backdrop-blur-sm">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FFD27A] opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#FFD27A]" />
            </span>
            <span className="font-mono text-[10px] tracking-[0.18em] text-[#FFD27A]">
              NEWS INTELLIGENCE PLATFORM
            </span>
          </div>

          <h1 className="text-[2.25rem] font-semibold leading-[1.1] tracking-tight sm:text-[2.75rem] lg:text-[3.25rem] xl:text-[3.5rem]">
            Information moves fast.
            <span className="mt-1 block bg-gradient-to-r from-[#FFD27A] via-[#FFA53B] to-[#FF9A2E] bg-clip-text text-transparent">
              Verify what matters.
            </span>
          </h1>

          <p className="mt-5 max-w-md text-sm leading-7 text-[#929BA4] sm:text-[15px] sm:leading-7">
            Analyze news and claims using machine learning, fact-checking
            sources, and explainable AI signals — all in one unified pipeline.
          </p>

          {/* CTA buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/dashboard"
              className="group relative inline-flex items-center gap-2.5 overflow-hidden bg-gradient-to-b from-[#FFB958] to-[#FF9A2E] px-5 py-3 text-[13px] font-semibold text-[#0B0D0F] shadow-[0_0_24px_-6px_rgba(255,165,59,0.65)] transition-all hover:shadow-[0_0_34px_-4px_rgba(255,165,59,0.85)]"
            >
              <span className="relative z-10">GO TO DASHBOARD</span>
              <ArrowUpRight
                size={15}
                className="relative z-10 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
              <span className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-500 group-hover:translate-x-0" />
            </Link>

            <Link
              href="/auth/signin"
              className="group inline-flex items-center gap-2 border border-[#FFA53B]/25 bg-transparent px-5 py-3 text-[13px] font-medium text-[#E7E9E9] transition-colors hover:border-[#FFA53B]/60 hover:text-[#FFD27A]"
            >
              SIGNIN
              <span className="h-px w-4 bg-[#FFA53B]/40 transition-all group-hover:w-7 group-hover:bg-[#FFA53B]" />
            </Link>
          </div>

          {/* Stat / feature row */}
          <div className="mt-9 grid max-w-md grid-cols-2 gap-3 border-t border-[#FFA53B]/12 pt-5">
            <div className="group relative flex items-start gap-2.5 border border-transparent p-2 transition-colors hover:border-[#FFA53B]/20 hover:bg-[#FFA53B]/[0.03]">
              <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border border-[#FFA53B]/25 bg-[#FFA53B]/[0.07] text-[#FFA53B]">
                <ShieldCheck size={14} />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#E7E9E9]">
                  Multi-signal analysis
                </p>
                <p className="mt-1 text-[11px] leading-4 text-[#929BA4]">
                  More than a single prediction
                </p>
              </div>
            </div>

            <div className="group relative flex items-start gap-2.5 border border-transparent p-2 transition-colors hover:border-[#FFA53B]/20 hover:bg-[#FFA53B]/[0.03]">
              <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border border-[#FFA53B]/25 bg-[#FFA53B]/[0.07] text-[#FFA53B]">
                <Activity size={14} />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#E7E9E9]">
                  Explainable results
                </p>
                <p className="mt-1 text-[11px] leading-4 text-[#929BA4]">
                  Understand the signals behind a result
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — globe framed */}
        <div className="relative flex items-center justify-center">
          {/* Warm halo behind globe */}
          <div className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[#FFA53B]/[0.08] blur-[110px] sm:h-[520px] sm:w-[520px]" />

          {/* Corner brackets */}
          <div className="pointer-events-none absolute inset-4 hidden sm:block">
            <span className="absolute left-0 top-0 h-8 w-8 border-l border-t border-[#FFA53B]/30" />
            <span className="absolute right-0 top-0 h-8 w-8 border-r border-t border-[#FFA53B]/30" />
            <span className="absolute bottom-0 left-0 h-8 w-8 border-b border-l border-[#FFA53B]/30" />
            <span className="absolute bottom-0 right-0 h-8 w-8 border-b border-r border-[#FFA53B]/30" />
          </div>

          <div className="relative z-10 aspect-square w-full max-w-[560px]">
            <Globe />
          </div>

          {/* Floating monitor card */}
          <div className="absolute bottom-2 right-0 z-20 hidden border border-[#FFA53B]/25 bg-[#0E1114]/85 px-4 py-3 font-mono backdrop-blur-md sm:block">
            <div className="flex items-center gap-2 text-[#FFD27A]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FFA53B] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FFD27A]" />
              </span>
              <span className="text-[10px] tracking-[0.16em]">SYSTEM ONLINE</span>
            </div>
            <div className="mt-2 flex items-center gap-2 text-[10px] tracking-[0.14em] text-[#929BA4]">
              <Globe2 size={12} className="text-[#FFA53B]" />
              GLOBAL SIGNAL MONITOR
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}