
import {
  ArrowUpRight,
  ShieldCheck,
  Activity,
  Globe2,
} from "lucide-react";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden border-t border-[#29313A] bg-[#111214] px-6 py-24 text-[#F0EAE0] sm:py-32">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -right-40 top-1/2 size-[450px] -translate-y-1/2 rounded-full bg-[#FF9A2E]/[0.07] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="relative overflow-hidden border border-[#493722] bg-[#151515] px-8 py-14 sm:px-14 sm:py-20">
          <div className="pointer-events-none absolute -right-20 -top-20 size-80 rounded-full border border-[#F5B04C]/10" />
          <div className="pointer-events-none absolute -right-10 -top-10 size-60 rounded-full border border-[#F5B04C]/10" />

          <div className="relative max-w-2xl">
            <div className="inline-flex items-center gap-2 border border-[#493722] bg-[#FF9A2E]/5 px-3 py-2">
              <span className="size-1.5 animate-pulse rounded-full bg-[#F5B04C]" />
              <span className="font-mono text-[10px] tracking-[0.16em] text-[#F5B04C]">
                READY TO EXAMINE INFORMATION?
              </span>
            </div>

            <h2 className="mt-8 text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
              Don't just read
              <span className="block text-[#F5B04C]">
                the information.
              </span>
              <span className="block text-[#A7A7A7]">
                Understand it.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-sm leading-8 text-[#A7A7A7]">
              Explore news and claims through AI-powered classification,
              fact-checking signals, and explainable analysis with VerifyAI.
            </p>

            <a
              href="/analyze"
              className="mt-10 inline-flex items-center gap-3 bg-[#F5B04C] px-6 py-4 text-sm font-semibold text-[#111214] transition-all hover:bg-[#FFD27A]"
            >
              Start Analyzing
              <ArrowUpRight size={17} />
            </a>

            <p className="mt-5 font-mono text-[10px] tracking-wider text-[#62676C]">
              ANALYZE • EXAMINE • UNDERSTAND
            </p>
          </div>

          <div className="relative mt-16 grid gap-5 border-t border-[#29313A] pt-8 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <ShieldCheck size={19} className="text-[#F5B04C]" />
              <span className="text-xs text-[#A7A7A7]">
                Multi-signal analysis
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Activity size={19} className="text-[#F5B04C]" />
              <span className="text-xs text-[#A7A7A7]">
                AI-powered insights
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Globe2 size={19} className="text-[#F5B04C]" />
              <span className="text-xs text-[#A7A7A7]">
                Understandable results
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
