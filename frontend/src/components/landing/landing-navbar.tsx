"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navigation = [
  { number: "01", label: "Platform", href: "#platform" },
  { number: "02", label: "Technology", href: "#technology" },
  { number: "03", label: "About", href: "#about" },
];

export default function LandingNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#FFA53B]/12 bg-[#0B0D0F]">
      {/* Subtle warm ambient tint matching hero */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FFA53B]/[0.04] to-transparent" />

      {/* Thin warm gradient line at top */}
      <div className="relative h-px w-full bg-gradient-to-r from-transparent via-[#FFA53B]/50 to-transparent" />

      <div className="relative mx-auto flex h-[82px] max-w-[1440px] items-center justify-between px-6 lg:px-12">
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center border border-[#FFA53B]/40 bg-[#FFA53B]/[0.08] transition-colors group-hover:border-[#FFA53B]/70">
            <span className="text-xl font-bold text-[#FFD27A]">V</span>
            <span className="absolute -inset-px rounded-sm bg-[#FFA53B]/0 blur-md transition-all group-hover:bg-[#FFA53B]/20" />
          </div>

          <div className="leading-tight">
            <span className="block text-lg font-semibold tracking-[0.16em] text-[#E7E9E9]">
              VERIFY<span className="text-[#FFD27A]">AI</span>
            </span>
            <span className="block text-[9px] tracking-[0.26em] text-[#929BA4]">
              NEWS INTELLIGENCE
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-9 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.number}
              href={item.href}
              className="group relative flex items-center gap-2 py-2 text-sm text-[#929BA4] transition-colors hover:text-[#E7E9E9]"
            >
              <span className="font-mono text-[10px] text-[#FFA53B]/80 transition-colors group-hover:text-[#FFD27A]">
                {item.number}
              </span>
              <span>{item.label}</span>
              <span className="absolute -bottom-[1px] left-0 h-px w-0 bg-gradient-to-r from-[#FFA53B] to-transparent transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-6 lg:flex">
          <div className="flex items-center gap-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FFA53B] opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#FFD27A]" />
            </span>
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#929BA4]">
              SYSTEM ONLINE
            </span>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-10 w-10 items-center justify-center border border-[#FFA53B]/20 text-[#E7E9E9] transition-colors hover:border-[#FFA53B]/50 hover:text-[#FFD27A] lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="relative border-t border-[#FFA53B]/12 bg-[#0B0D0F] lg:hidden">
          <nav className="mx-auto flex max-w-[1440px] flex-col gap-1 px-6 py-5">
            {navigation.map((item) => (
              <a
                key={item.number}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 border-b border-white/[0.04] py-3.5 text-sm text-[#E7E9E9]"
              >
                <span className="font-mono text-xs text-[#FFA53B]">
                  {item.number}
                </span>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}