import Link from "next/link";
import {
  ArrowUpRight,
  BrainCircuit,
  Github,
  ShieldCheck,
} from "lucide-react";

const navigation = [
  { label: "Platform", href: "#platform" },
  { label: "Workflow", href: "#workflow" },
  { label: "Technology", href: "#technology" },
  { label: "About", href: "#about" },
];

export default function LandingFooter() {
  return (
    <footer className="border-t border-[#29313A] bg-[#0B0D0F] px-6 py-14 text-[#F0EAE0]">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-[#29313A] pb-12 md:grid-cols-[1.5fr_1fr_1fr]">

          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex size-10 items-center justify-center border border-[#493722] bg-[#FF9A2E]/5 text-[#F5B04C]">
                <BrainCircuit size={22} strokeWidth={1.6} />
              </div>

              <span className="text-xl font-semibold tracking-tight">
                Verify<span className="text-[#F5B04C]">AI</span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-[#A7A7A7]">
              An AI-powered news intelligence platform combining machine
              learning, fact-checking, and explainable analysis to help
              users examine information.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 border border-[#29313A] px-3 py-2">
              <span className="size-1.5 rounded-full bg-[#F5B04C]" />
              <span className="font-mono text-[10px] tracking-wider text-[#A7A7A7]">
                NEWS INTELLIGENCE PLATFORM
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-[#F5B04C]">
              EXPLORE
            </p>

            <ul className="mt-6 space-y-4">
              {navigation.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-[#A7A7A7] transition-colors hover:text-[#F5B04C]"
                  >
                    {item.label}
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform */}
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-[#F5B04C]">
              PLATFORM
            </p>

            <Link
              href="/analyze"
              className="mt-6 inline-flex items-center gap-2 text-sm text-[#A7A7A7] transition-colors hover:text-[#F5B04C]"
            >
              Analyze Content
              <ArrowUpRight size={14} />
            </Link>

            <div className="mt-8 flex items-center gap-3 text-[#A7A7A7]">
              <ShieldCheck size={18} className="text-[#F5B04C]" />
              <span className="text-xs">
                Examine information critically.
              </span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#62676C]">
            © {new Date().getFullYear()} VerifyAI. All rights reserved.
          </p>

          <p className="font-mono text-[10px] tracking-wider text-[#62676C]">
            ANALYZE <span className="text-[#F5B04C]">/</span> EXAMINE{" "}
            <span className="text-[#F5B04C]">/</span> UNDERSTAND
          </p>
        </div>
      </div>
    </footer>
  );
}
