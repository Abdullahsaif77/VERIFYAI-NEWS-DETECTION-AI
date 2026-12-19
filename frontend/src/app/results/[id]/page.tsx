"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Globe2,
  ShieldCheck,
  ThumbsUp,
  ThumbsDown,
  AlertTriangle,
  FileText,
  Sparkles,
} from "lucide-react";
import { getAnalysis, submitFeedback, type AnalyzeResponse } from "@/lib/api";
import { VerdictCard } from "@/components/verdict-card";
import { ScoreBreakdown } from "@/components/score-breakdown";
import { SentimentDisplay } from "@/components/sentiment-display";
import { CredibilityBadge } from "@/components/credibility-badge";
import { FactCheckSection } from "@/components/fact-check-section";
import { ExplainabilityReport } from "@/components/explainability-report";
import { ClickbaitDisplay } from "@/components/clickbait-display";
import { Button } from "@/components/ui/button";

export default function ResultsPage() {
  const params = useParams();
  const id = params.id as string;

  const [result, setResult] = useState<AnalyzeResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [feedbackSent, setFeedbackSent] = useState(false);

  useEffect(() => {
    if (!id) return;
    getAnalysis(id)
      .then(setResult)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleFeedback(isCorrect: boolean) {
    if (!result) return;
    try {
      await submitFeedback(result.id, isCorrect);
      setFeedbackSent(true);
    } catch {
      // Silently fail for feedback
    }
  }

  /* ---------- Loading skeleton ---------- */
  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B0D0F] text-[#E7E9E9]">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <div className="animate-pulse space-y-5">
            <div className="h-8 w-48 rounded bg-[#15191E]" />
            <div className="h-64 rounded border border-[#FFA53B]/10 bg-[#111418]" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="h-32 rounded border border-[#FFA53B]/10 bg-[#111418]" />
              <div className="h-32 rounded border border-[#FFA53B]/10 bg-[#111418]" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ---------- Error state ---------- */
  if (error || !result) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0B0D0F] px-6 text-[#E7E9E9]">
        <div className="pointer-events-none absolute -left-40 top-1/3 h-[560px] w-[560px] rounded-full bg-[#FFA53B]/[0.06] blur-[140px]" />
        <div className="pointer-events-none absolute right-0 top-0 h-[420px] w-[420px] rounded-full bg-[#FF9A2E]/[0.05] blur-[120px]" />

        <div className="relative z-10 max-w-md text-center">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center border border-[#FFA53B]/30 bg-[#FFA53B]/[0.08] text-[#FFD27A]">
            <AlertTriangle size={24} />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Analysis Not Found
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#929BA4]">
            {error || "The analysis you're looking for doesn't exist."}
          </p>
          <Link
            href="/"
            className="group mt-7 inline-flex items-center gap-2.5 bg-gradient-to-b from-[#FFB958] to-[#FF9A2E] px-5 py-3 text-[13px] font-semibold text-[#0B0D0F] shadow-[0_0_24px_-6px_rgba(255,165,59,0.65)] transition-all hover:shadow-[0_0_34px_-4px_rgba(255,165,59,0.85)]"
          >
            <ArrowLeft
              size={15}
              className="transition-transform group-hover:-translate-x-0.5"
            />
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  /* ---------- Main result ---------- */
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0B0D0F] text-[#E7E9E9]">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[560px] w-[560px] rounded-full bg-[#FFA53B]/[0.05] blur-[140px]" />
      <div className="pointer-events-none absolute right-0 top-0 h-[420px] w-[420px] rounded-full bg-[#FF9A2E]/[0.04] blur-[120px]" />

      {/* Dotted grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #FFA53B 1px, transparent 0)",
          backgroundSize: "44px 44px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 py-10">
        {/* Breadcrumb / top bar */}
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#929BA4] transition-colors hover:text-[#FFD27A]"
          >
            <ArrowLeft
              size={14}
              className="transition-transform group-hover:-translate-x-0.5"
            />
            BACK
          </Link>

          <div className="flex items-center gap-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FFA53B] opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#FFD27A]" />
            </span>
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#929BA4]">
              ANALYSIS COMPLETE
            </span>
          </div>
        </div>

        {/* Section header */}
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center border border-[#FFA53B]/30 bg-[#FFA53B]/[0.08] text-[#FFD27A]">
            <Sparkles size={16} />
          </div>
          <div>
            <h1 className="text-lg font-semibold tracking-tight">
              Analysis Result
            </h1>
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#929BA4]">
              ID · {result.id}
            </p>
          </div>
        </div>

        {/* Verdict */}
        <VerdictCard
          verdict={result.verdict}
          confidence={result.confidence}
          finalScore={result.final_score}
          modelUsed={result.model_used}
        />

        {/* Language badge */}
        {result.language && (
          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-[#929BA4]">
            <Globe2 size={14} className="text-[#FFA53B]" />
            <span>
              Detected language:{" "}
              <strong className="text-[#E7E9E9]">{result.language.name}</strong>
            </span>
            {result.language.code !== "en" && (
              <span className="border border-[#FFA53B]/25 bg-[#FFA53B]/[0.08] px-1.5 py-0.5 font-mono text-[10px] tracking-[0.12em] text-[#FFD27A]">
                MULTILINGUAL
              </span>
            )}
          </div>
        )}

        {/* Score Breakdown */}
        <section className="mt-10">
          <SectionHeading number="01" title="Analysis Breakdown" />
          <div className="mt-4 border border-[#FFA53B]/12 bg-[#0E1114]/60 p-5 backdrop-blur-sm">
            <ScoreBreakdown
              classification={result.classification}
              sentiment={result.sentiment}
              credibility={result.credibility}
              factCheck={result.fact_check}
            />
          </div>
        </section>

        {/* Details Grid */}
        <section className="mt-10">
          <SectionHeading number="02" title="Signals" />
          <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="border border-[#FFA53B]/12 bg-[#0E1114]/60 p-5 backdrop-blur-sm">
              <SentimentDisplay sentiment={result.sentiment} />
            </div>
            <div className="border border-[#FFA53B]/12 bg-[#0E1114]/60 p-5 backdrop-blur-sm">
              <CredibilityBadge credibility={result.credibility} />
            </div>
          </div>
        </section>

        {/* Fact Checks */}
        {result.fact_check.has_matches && (
          <section className="mt-10">
            <SectionHeading number="03" title="Fact Checks" />
            <div className="mt-4 border border-[#FFA53B]/12 bg-[#0E1114]/60 p-5 backdrop-blur-sm">
              <FactCheckSection factCheck={result.fact_check} />
            </div>
          </section>
        )}

        {/* Clickbait Analysis */}
        {result.clickbait?.available && (
          <section className="mt-10">
            <SectionHeading number="04" title="Clickbait Analysis" />
            <div className="mt-4 border border-[#FFA53B]/12 bg-[#0E1114]/60 p-5 backdrop-blur-sm">
              <ClickbaitDisplay clickbait={result.clickbait} />
            </div>
          </section>
        )}

        {/* Explainability Report */}
        {result.explainability && (
          <section className="mt-10">
            <SectionHeading number="05" title="Explainability Report" />
            <div className="mt-4 border border-[#FFA53B]/12 bg-[#0E1114]/60 p-5 backdrop-blur-sm">
              <ExplainabilityReport
                explainability={result.explainability}
                analyzedText={result.analyzed_text}
              />
            </div>
          </section>
        )}

        {/* Article Info */}
        {result.article_info && result.article_info.title && (
          <section className="mt-10">
            <SectionHeading number="06" title="Scraped Article" />
            <div className="mt-4 border border-[#FFA53B]/12 bg-[#0E1114]/60 p-5 backdrop-blur-sm">
              <div className="mb-4 flex items-center gap-2 text-[#FFD27A]">
                <FileText size={14} />
                <span className="font-mono text-[10px] tracking-[0.16em]">
                  SOURCE METADATA
                </span>
              </div>
              <dl className="space-y-3 text-sm">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-3">
                  <dt className="w-24 shrink-0 font-mono text-[10px] tracking-[0.14em] text-[#929BA4]">
                    TITLE
                  </dt>
                  <dd className="font-medium text-[#E7E9E9]">
                    {result.article_info.title}
                  </dd>
                </div>
                {result.article_info.source_domain && (
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-3">
                    <dt className="w-24 shrink-0 font-mono text-[10px] tracking-[0.14em] text-[#929BA4]">
                      SOURCE
                    </dt>
                    <dd className="text-[#E7E9E9]">
                      {result.article_info.source_domain}
                    </dd>
                  </div>
                )}
                {result.article_info.authors.length > 0 && (
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-3">
                    <dt className="w-24 shrink-0 font-mono text-[10px] tracking-[0.14em] text-[#929BA4]">
                      AUTHORS
                    </dt>
                    <dd className="text-[#E7E9E9]">
                      {result.article_info.authors.join(", ")}
                    </dd>
                  </div>
                )}
                {result.article_info.publish_date && (
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-3">
                    <dt className="w-24 shrink-0 font-mono text-[10px] tracking-[0.14em] text-[#929BA4]">
                      PUBLISHED
                    </dt>
                    <dd className="text-[#E7E9E9]">
                      {result.article_info.publish_date}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          </section>
        )}

        {/* Analyzed Text Preview */}
        {result.analyzed_text && (
          <section className="mt-10">
            <SectionHeading number="07" title="Analyzed Text" />
            <div className="mt-4 border border-[#FFA53B]/12 bg-[#0E1114]/60 p-5 backdrop-blur-sm">
              <p className="whitespace-pre-wrap text-sm leading-7 text-[#929BA4]">
                {result.analyzed_text}
              </p>
            </div>
          </section>
        )}

        {/* Feedback */}
        <section className="mt-12">
          <div className="relative overflow-hidden border border-[#FFA53B]/20 bg-gradient-to-b from-[#FFA53B]/[0.06] to-transparent p-6 text-center backdrop-blur-sm">
            <div className="pointer-events-none absolute -top-20 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-[#FFA53B]/10 blur-[60px]" />

            {feedbackSent ? (
              <div className="relative z-10">
                <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center border border-[#FFA53B]/30 bg-[#FFA53B]/[0.08] text-[#FFD27A]">
                  <ShieldCheck size={18} />
                </div>
                <p className="text-sm text-[#E7E9E9]">
                  Thank you for your feedback!
                </p>
                <p className="mt-1 text-xs text-[#929BA4]">
                  Your input helps improve the model.
                </p>
              </div>
            ) : (
              <div className="relative z-10">
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#FFD27A]">
                  FEEDBACK
                </p>
                <p className="mt-2 text-sm text-[#E7E9E9]">
                  Was this analysis accurate?
                </p>
                <div className="mt-4 flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleFeedback(true)}
                    className="group inline-flex items-center gap-2 border border-[#FFA53B]/25 bg-transparent px-4 py-2.5 text-xs font-medium text-[#E7E9E9] transition-colors hover:border-[#FFA53B]/60 hover:bg-[#FFA53B]/[0.06] hover:text-[#FFD27A]"
                  >
                    <ThumbsUp size={14} />
                    Yes, correct
                  </button>
                  <button
                    type="button"
                    onClick={() => handleFeedback(false)}
                    className="group inline-flex items-center gap-2 border border-[#FFA53B]/25 bg-transparent px-4 py-2.5 text-xs font-medium text-[#E7E9E9] transition-colors hover:border-[#FFA53B]/60 hover:bg-[#FFA53B]/[0.06] hover:text-[#FFD27A]"
                  >
                    <ThumbsDown size={14} />
                    No, incorrect
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Back */}
        <div className="mt-10 flex justify-center">
          <Link
            href="/"
            className="group relative inline-flex items-center gap-2.5 overflow-hidden bg-gradient-to-b from-[#FFB958] to-[#FF9A2E] px-5 py-3 text-[13px] font-semibold text-[#0B0D0F] shadow-[0_0_24px_-6px_rgba(255,165,59,0.65)] transition-all hover:shadow-[0_0_34px_-4px_rgba(255,165,59,0.85)]"
          >
            <span className="relative z-10">ANALYZE ANOTHER</span>
            <ArrowUpRight
              size={15}
              className="relative z-10 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
            <span className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-500 group-hover:translate-x-0" />
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ---------- Small helper ---------- */
function SectionHeading({ number, title }: { number: string; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="font-mono text-[10px] tracking-[0.18em] text-[#FFA53B]/80">
        {number}
      </span>
      <h2 className="text-base font-semibold tracking-tight text-[#E7E9E9]">
        {title}
      </h2>
      <span className="h-px flex-1 bg-gradient-to-r from-[#FFA53B]/30 to-transparent" />
    </div>
  );
}