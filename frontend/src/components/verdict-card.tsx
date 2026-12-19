"use client";

import { CheckCircle2, AlertTriangle, XCircle, Cpu } from "lucide-react";

interface VerdictCardProps {
  verdict: "Real" | "Misleading" | "Fake" | string;
  confidence: number;
  finalScore: number;
  modelUsed: string;
}

const VERDICT_CONFIG = {
  Real: {
    label: "REAL",
    text: "text-emerald-300",
    glow: "bg-emerald-400/10",
    border: "border-emerald-400/30",
    accent: "from-emerald-400 to-emerald-500",
    ringStroke: "stroke-emerald-400",
    icon: CheckCircle2,
  },
  Misleading: {
    label: "MISLEADING",
    text: "text-[#FFD27A]",
    glow: "bg-[#FFA53B]/10",
    border: "border-[#FFA53B]/35",
    accent: "from-[#FFD27A] to-[#FF9A2E]",
    ringStroke: "stroke-[#FFA53B]",
    icon: AlertTriangle,
  },
  Fake: {
    label: "FAKE",
    text: "text-red-300",
    glow: "bg-red-500/10",
    border: "border-red-400/30",
    accent: "from-red-400 to-red-500",
    ringStroke: "stroke-red-400",
    icon: XCircle,
  },
};

export function VerdictCard({
  verdict,
  confidence,
  finalScore,
  modelUsed,
}: VerdictCardProps) {
  const config =
    VERDICT_CONFIG[verdict as keyof typeof VERDICT_CONFIG] ||
    VERDICT_CONFIG.Misleading;

  const Icon = config.icon;
  const circumference = 2 * Math.PI * 42; // ~263.89
  const dash = confidence * circumference;

  return (
    <div
      className={`relative overflow-hidden border ${config.border} bg-[#0E1114]/80 backdrop-blur-sm`}
    >
      {/* Top accent line */}
      <div
        className={`h-px w-full bg-gradient-to-r from-transparent via-current to-transparent ${config.text} opacity-60`}
      />

      {/* Ambient glow */}
      <div
        className={`pointer-events-none absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full ${config.glow} blur-[80px]`}
      />

      {/* Corner brackets */}
      <span className={`absolute left-3 top-3 h-5 w-5 border-l border-t ${config.border}`} />
      <span className={`absolute right-3 top-3 h-5 w-5 border-r border-t ${config.border}`} />
      <span className={`absolute bottom-3 left-3 h-5 w-5 border-b border-l ${config.border}`} />
      <span className={`absolute bottom-3 right-3 h-5 w-5 border-b border-r ${config.border}`} />

      <div className="relative z-10 flex flex-col items-center px-8 py-10 text-center">
        {/* Verdict label chip */}
        <div
          className={`mb-5 inline-flex items-center gap-2 border ${config.border} ${config.glow} px-3 py-1.5`}
        >
          <Icon size={14} className={config.text} />
          <span
            className={`font-mono text-[10px] tracking-[0.22em] ${config.text}`}
          >
            VERDICT
          </span>
        </div>

        {/* Verdict */}
        <span
          className={`bg-gradient-to-b ${config.accent} bg-clip-text text-5xl font-bold tracking-tight text-transparent sm:text-6xl`}
        >
          {verdict}
        </span>

        {/* Confidence Ring */}
        <div className="relative mt-8 h-32 w-32">
          <svg className="h-32 w-32 -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              strokeWidth="7"
              className="stroke-[#1A1F25]"
            />
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={`${dash} ${circumference}`}
              className={config.ringStroke}
            />
          </svg>

          {/* Soft ring glow */}
          <div
            className={`pointer-events-none absolute inset-0 rounded-full ${config.glow} blur-2xl`}
          />

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-[#E7E9E9]">
              {Math.round(confidence * 100)}%
            </span>
            <span className="mt-0.5 font-mono text-[9px] tracking-[0.18em] text-[#929BA4]">
              CONFIDENCE
            </span>
          </div>
        </div>

        {/* Score + Model */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[#929BA4]">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] tracking-[0.16em]">
              SCORE
            </span>
            <span className="font-semibold text-[#E7E9E9]">
              {finalScore.toFixed(1)}
              <span className="text-[#929BA4]">/100</span>
            </span>
          </div>

          <span className="h-4 w-px bg-[#FFA53B]/15" />

          <div className="flex items-center gap-2">
            <Cpu size={12} className="text-[#FFA53B]" />
            <span className="font-mono text-[10px] tracking-[0.16em]">
              MODEL
            </span>
            <span className="font-semibold capitalize text-[#E7E9E9]">
              {modelUsed}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}