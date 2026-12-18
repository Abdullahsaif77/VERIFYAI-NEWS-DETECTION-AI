
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import {
  BrainCircuit,
  FileText,
  Link2,
  Quote,
  SearchCheck,
  ShieldCheck,
  ScanEye,
  Sparkles,
  ArrowUpRight,
  LockKeyhole,
  Info,
  LoaderCircle,
  Activity,
  CheckCircle2,
} from "lucide-react";

import { analyzeContent, type InputType } from "@/lib/api";

const INPUT_TABS: {
  label: string;
  value: InputType;
  placeholder: string;
  description: string;
  icon: typeof FileText;
}[] = [
  {
    label: "Text",
    value: "text",
    placeholder:
      "Paste a news article, social media post, or any text you want to examine...",
    description: "Paste the article or text you want to analyze.",
    icon: FileText,
  },
  {
    label: "URL",
    value: "url",
    placeholder: "https://example.com/article-to-analyze",
    description: "Enter the URL of a news article or webpage.",
    icon: Link2,
  },
  {
    label: "Claim",
    value: "claim",
    placeholder:
      'Enter a claim to examine, e.g. "The earth is flat"...',
    description: "Submit a specific statement or factual claim.",
    icon: Quote,
  },
];

const CAPABILITIES = [
  {
    icon: BrainCircuit,
    title: "AI Classification",
    description:
      "Fine-tuned RoBERTa model examines the submitted content.",
    tag: "RoBERTa",
  },
  {
    icon: Activity,
    title: "Sentiment Analysis",
    description:
      "Examines emotional language, sensationalism, and clickbait signals.",
    tag: "NLP",
  },
  {
    icon: ShieldCheck,
    title: "Source Credibility",
    description:
      "Evaluates available source-related credibility information.",
    tag: "SOURCE SIGNALS",
  },
  {
    icon: SearchCheck,
    title: "Fact Checking",
    description:
      "Searches available fact-checking information for relevant claims.",
    tag: "FACT CHECK",
  },
  {
    icon: ScanEye,
    title: "Explainable Results",
    description:
      "Provides highlighted text and supporting analysis signals.",
    tag: "LIME",
  },
  {
    icon: Sparkles,
    title: "AI Explanation",
    description:
      "Helps explain the analysis in understandable language.",
    tag: "GEMINI",
  },
];

export default function AnalyzePage() {
  const router = useRouter();
  const { data: session } = useSession();

  const [inputType, setInputType] = useState<InputType>("text");
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const currentTab = INPUT_TABS.find(
    (tab) => tab.value === inputType
  )!;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const trimmedContent = content.trim();

    if (!trimmedContent || trimmedContent.length < 10) {
      setError("Please enter at least 10 characters to continue.");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const result = await analyzeContent({
        content: trimmedContent,
        input_type: inputType,
        user_id: session?.user?.id,
        user_email: session?.user?.email ?? undefined,
      });

      router.push(`/results/${result.id}`);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Analysis failed. Please try again."
      );

      setIsLoading(false);
    }
  }

  function changeInputType(value: InputType) {
    setInputType(value);
    setError(null);
    setContent("");
  }

  return (
    <main className="min-h-screen bg-[#0B0D0F] text-[#F0EAE0]">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">

{/* Analyze page heading */}
<div className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
  <div>
    <div className="mb-3 flex items-center gap-2">
      <span className="size-1.5 rounded-full bg-[#F5B04C]" />
      <span className="font-mono text-[10px] tracking-[0.2em] text-[#F5B04C]">
        VERIFYAI / ANALYSIS CENTER
      </span>
    </div>

    <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
      Analyze Information
      <span className="text-[#F5B04C]">.</span>
    </h1>

    <p className="mt-2 max-w-xl text-sm leading-6 text-[#A7A7A7]">
      Submit a news article, URL, or claim to examine it through
      multiple AI-powered analysis signals.
    </p>
  </div>

  <div className="flex w-fit items-center gap-3 border border-[#493722] bg-[#FF9A2E]/5 px-4 py-3">
    <Activity size={18} className="text-[#F5B04C]" />
    <div>
      <p className="font-mono text-[9px] tracking-wider text-[#A7A7A7]">
        SYSTEM
      </p>
      <p className="mt-1 text-xs font-medium text-[#F0EAE0]">
        Multi-signal analysis
      </p>
    </div>
  </div>
</div>


        

        {/* Main workspace */}
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(290px,0.85fr)]">

          {/* Analysis form */}
          <section className="min-w-0">
            <div className="relative overflow-hidden border border-[#493722] border-t-2 border-t-[#F5B04C] bg-[#111214] shadow-[0_20px_70px_rgba(0,0,0,0.25)]">

              {/* Form header */}
              <div className="flex items-center justify-between border-b border-[#29313A] bg-[#151515] px-6 py-6 sm:px-8">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.18em] text-[#F5B04C]">
                    INPUT WORKSPACE
                  </p>
                 <h2 className="mt-2 text-xl font-semibold tracking-tight">
  Submit content for analysis
</h2>
                </div>

                <div className="hidden items-center gap-2 text-xs text-[#A7A7A7] sm:flex">
                  <LockKeyhole size={14} />
                  <span>Secure submission</span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="p-6 sm:p-8">

                {/* Input type selection */}
                <div>
                  <label className="mb-3 block font-mono text-[10px] tracking-[0.15em] text-[#A7A7A7]">
                    SELECT INPUT TYPE
                  </label>

                  <div className="grid grid-cols-3 gap-2">
                    {INPUT_TABS.map((tab) => {
                      const Icon = tab.icon;
                      const active = inputType === tab.value;

                      return (
                        <button
                          key={tab.value}
                          type="button"
                          onClick={() => changeInputType(tab.value)}
                          className={`flex items-center justify-center gap-2 border px-3 py-3 text-sm font-medium transition-all ${
                            active
                              ? "border-[#F5B04C]/60 bg-[#FF9A2E]/10 text-[#F5B04C]"
                              : "border-[#29313A] bg-[#151515] text-[#A7A7A7] hover:border-[#493722] hover:text-[#F0EAE0]"
                          }`}
                        >
                          <Icon size={16} strokeWidth={1.7} />
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Input description */}
                <div className="mt-8 flex items-center justify-between gap-3">
                  <label
                    htmlFor="analysis-content"
                    className="text-sm font-medium"
                  >
                    {inputType === "text"
                      ? "News or article content"
                      : inputType === "url"
                        ? "Article URL"
                        : "Factual claim"}
                  </label>

                  <span className="font-mono text-[10px] text-[#62676C]">
                    MIN. 10 CHARACTERS
                  </span>
                </div>

                <p className="mt-2 text-xs leading-6 text-[#A7A7A7]">
                  {currentTab.description}
                </p>

                {/* Dynamic input */}
                <div className="relative mt-4">
                  {inputType === "url" ? (
                    <div className="relative">
                      <Link2
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#F5B04C]"
                      />

                      <input
                        id="analysis-content"
                        type="url"
                        value={content}
                        onChange={(e) => {
                          setContent(e.target.value);
                          setError(null);
                        }}
                        placeholder={currentTab.placeholder}
                        disabled={isLoading}
                        required
                        className="w-full border border-[#29313A] bg-[#0B0D0F] py-4 pl-11 pr-4 text-sm text-[#F0EAE0] outline-none transition-colors placeholder:text-[#62676C] focus:border-[#F5B04C]/70 disabled:opacity-50"
                      />
                    </div>
                  ) : (
                    <textarea
                      id="analysis-content"
                      value={content}
                      onChange={(e) => {
                        setContent(e.target.value);
                        setError(null);
                      }}
                      placeholder={currentTab.placeholder}
                      rows={inputType === "claim" ? 5 : 10}
                      disabled={isLoading}
                      required
                     className="w-full resize-y border border-[#29313A] bg-[#0B0D0F] px-5 py-5 text-sm leading-7 text-[#F0EAE0] outline-none transition-all placeholder:text-[#62676C] focus:border-[#F5B04C]/70 focus:ring-1 focus:ring-[#F5B04C]/20 disabled:opacity-50"
                    />
                  )}
                </div>

                {/* Character count */}
                <div className="mt-3 flex items-center justify-between">
                  <p className="text-xs text-[#62676C]">
                    {inputType === "url"
                      ? "Provide a publicly accessible article URL."
                      : "For better context, provide the complete claim or article."}
                  </p>

                  <span className="shrink-0 font-mono text-[10px] tabular-nums text-[#A7A7A7]">
                    {content.length} characters
                  </span>
                </div>

                {/* Error message */}
                {error && (
                  <div
                    role="alert"
                    className="mt-6 flex gap-3 border border-[#D95656]/40 bg-[#D95656]/10 p-4 text-sm text-[#F08080]"
                  >
                    <Info size={17} className="mt-0.5 shrink-0" />
                    <p>{error}</p>
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isLoading || !content.trim()}
                  className="mt-8 flex w-full items-center justify-center gap-3 bg-[#F5B04C] px-6 py-4 text-sm font-semibold text-[#111214] transition-all hover:bg-[#FFD27A] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {isLoading ? (
                    <>
                      <LoaderCircle size={18} className="animate-spin" />
                      Processing your submission...
                    </>
                  ) : (
                    <>
                      <BrainCircuit size={19} />
                      Analyze Content
                      <ArrowUpRight size={17} />
                    </>
                  )}
                </button>

                <div className="mt-5 flex items-start gap-2 text-xs leading-6 text-[#777777]">
                  <Info size={15} className="mt-0.5 shrink-0 text-[#F5B04C]" />
                  <p>
                    AI predictions are analytical signals, not definitive
                    proof of truth or falsehood. Always consider the
                    available evidence and context.
                  </p>
                </div>
              </form>
            </div>

            {/* Processing information */}
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                {
                  icon: BrainCircuit,
                  label: "CLASSIFY",
                  detail: "AI content analysis",
                },
                {
                  icon: SearchCheck,
                  label: "CROSS-CHECK",
                  detail: "Supporting signals",
                },
                {
                  icon: ScanEye,
                  label: "EXPLAIN",
                  detail: "Understand results",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 border border-[#29313A] bg-[#111214] p-4"
                  >
                    <Icon size={19} className="shrink-0 text-[#F5B04C]" />

                    <div>
                      <p className="font-mono text-[10px] tracking-wider text-[#F5B04C]">
                        {item.label}
                      </p>
                      <p className="mt-1 text-xs text-[#A7A7A7]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Capabilities sidebar */}
          <aside className="space-y-6">

            {/* Capabilities */}
            <div className="relative overflow-hidden border border-[#493722] border-t-2 border-t-[#F5B04C] bg-[#111214] shadow-[0_20px_70px_rgba(0,0,0,0.25)]">
              <div className="border-b border-[#29313A] px-6 py-5">
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#F5B04C]">
                  ANALYSIS FRAMEWORK
                </p>

                <h2 className="mt-2 text-lg font-semibold">
                  What we examine
                </h2>
              </div>

              <div className="divide-y divide-[#29313A] px-6">
                {CAPABILITIES.map((capability) => {
                  const Icon = capability.icon;

                  return (
                    <div
                      key={capability.title}
                      className="group flex gap-4 py-5"
                    >
                      <div className="flex size-10 shrink-0 items-center justify-center border border-[#493722] bg-[#FF9A2E]/5 text-[#F5B04C] transition-colors group-hover:border-[#F5B04C]/60">
                        <Icon size={19} strokeWidth={1.6} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-sm font-medium">
                            {capability.title}
                          </h3>

                          <span className="font-mono text-[9px] tracking-wider text-[#F5B04C]">
                            {capability.tag}
                          </span>
                        </div>

                        <p className="mt-2 text-xs leading-6 text-[#A7A7A7]">
                          {capability.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Result expectations */}
            <div className="border border-[#493722] bg-[#FF9A2E]/5 p-6">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#F5B04C]" />

                <p className="font-mono text-[10px] tracking-[0.15em] text-[#F5B04C]">
                  ANALYSIS OUTPUT
                </p>
              </div>

              <h3 className="mt-4 text-base font-semibold">
                Explore the results
              </h3>

              <p className="mt-2 text-xs leading-6 text-[#A7A7A7]">
                Your analysis report can include a model prediction,
                confidence score, credibility signals, and explainability
                information depending on the available data.
              </p>

              <div className="mt-5 border-t border-[#493722] pt-4">
                <p className="font-mono text-[10px] tracking-wider text-[#A7A7A7]">
                  POWERED BY
                </p>

                <p className="mt-2 text-sm font-medium text-[#F0EAE0]">
                  RoBERTa + NLP + Gemini
                </p>
              </div>
            </div>

          </aside>
        </div>

        {/* Bottom note */}
        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-[#29313A] pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[#62676C]">
            VERIFYAI / NEWS INTELLIGENCE PLATFORM
          </p>

          <p className="font-mono text-[10px] tracking-wider text-[#62676C]">
            ANALYZE <span className="text-[#F5B04C]">/</span> EXAMINE{" "}
            <span className="text-[#F5B04C]">/</span> UNDERSTAND
          </p>
        </div>
      </div>
    </main>
  );
}
