
"use client";

import { useState } from "react";
import { compareModels, type CompareResponse, type ModelResult } from "@/lib/api";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  BarChart3,
  Clock3,
  Cpu,
  Gauge,
  Layers3,
  Scale,
  ShieldCheck,
  Zap,
} from "lucide-react";

const VERDICT_STYLES: Record<string, { text: string; border: string; dot: string }> = {
  Real: {
    text: "text-emerald-400",
    border: "border-emerald-500/30",
    dot: "bg-emerald-400",
  },
  Misleading: {
    text: "text-[#F5B04C]",
    border: "border-[#F5B04C]/30",
    dot: "bg-[#F5B04C]",
  },
  Fake: {
    text: "text-red-400",
    border: "border-red-500/30",
    dot: "bg-red-400",
  },
};

export default function ComparePage() {
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<CompareResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleCompare(e: React.FormEvent) {
    e.preventDefault();

    if (!content.trim() || content.trim().length < 10) {
      setError("Please enter at least 10 characters.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await compareModels({
        content: content.trim(),
        input_type: "text",
      });
      setResult(res);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Comparison failed. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#0B0D0F] text-[#F0EAE0]">
      <div className="mx-auto max-w-7xl px-5 py-9 sm:px-8 sm:py-12 page-enter">

        {/* Page heading */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-[#F5B04C]" />
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#F5B04C]">
                VERIFYAI / MODEL LAB
              </span>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Model Comparison<span className="text-[#F5B04C]">.</span>
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#A7A7A7]">
              Evaluate how different machine learning models classify the same
              information and compare their prediction signals.
            </p>
          </div>

          <div className="flex w-fit items-center gap-3 border border-[#493722] bg-[#FF9A2E]/5 px-4 py-3">
            <Activity size={17} className="text-[#F5B04C]" />
            <div>
              <p className="font-mono text-[9px] tracking-wider text-[#A7A7A7]">
                COMPARISON MODE
              </p>
              <p className="mt-1 text-xs font-medium">Dual-model analysis</p>
            </div>
          </div>
        </div>

        {/* Model overview */}
        <div className="mb-7 grid gap-3 sm:grid-cols-2">
          <ModelOverview
            number="01"
            name="RoBERTa"
            type="Fine-tuned deep learning model"
            detail="Contextual language understanding"
            icon={<Cpu size={18} />}
          />
          <ModelOverview
            number="02"
            name="TF-IDF + Logistic Regression"
            type="Traditional machine learning baseline"
            detail="Text features and statistical classification"
            icon={<Layers3 size={18} />}
          />
        </div>

        {/* Input workspace */}
        <section className="mb-8 overflow-hidden border border-[#493722] border-t-2 border-t-[#F5B04C] bg-[#111214] shadow-[0_20px_70px_rgba(0,0,0,0.2)]">
          <div className="flex flex-col justify-between gap-3 border-b border-[#29313A] bg-[#151515] px-5 py-5 sm:flex-row sm:items-center sm:px-7">
            <div>
              <div className="flex items-center gap-2 text-[#F5B04C]">
                <Scale size={16} />
                <span className="font-mono text-[10px] tracking-[0.17em]">
                  COMPARISON WORKSPACE
                </span>
              </div>
              <h2 className="mt-2 text-lg font-semibold">
                Submit content for evaluation
              </h2>
            </div>

            <span className="w-fit border border-[#29313A] px-3 py-1.5 font-mono text-[10px] text-[#A7A7A7]">
              INPUT TYPE / TEXT
            </span>
          </div>

          <form onSubmit={handleCompare} className="p-5 sm:p-7">
            <div className="mb-3 flex items-center justify-between">
              <label
                htmlFor="comparison-content"
                className="text-xs font-medium text-[#D8D2C8]"
              >
                News article or claim
              </label>
              <span className="font-mono text-[10px] text-[#777D83]">
                {content.length} characters
              </span>
            </div>

            <textarea
              id="comparison-content"
              value={content}
              onChange={(e) => {
                setContent(e.target.value);
                setError(null);
              }}
              placeholder="Paste a news article, headline, or claim here to compare how both models interpret the same content..."
              rows={6}
              disabled={isLoading}
              className="w-full resize-y border border-[#29313A] bg-[#0B0D0F] px-5 py-4 text-sm leading-7 text-[#F0EAE0] outline-none transition-all placeholder:text-[#62676C] focus:border-[#F5B04C]/70 focus:ring-1 focus:ring-[#F5B04C]/20 disabled:opacity-50"
            />

            {error && (
              <div className="mt-4 border border-red-500/30 bg-red-500/5 px-4 py-3 text-sm text-red-400">
                {error}
              </div>
            )}

            <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <p className="max-w-md text-xs leading-5 text-[#777D83]">
                Both models will receive the same text. Their predictions and
                inference times will be displayed below.
              </p>

              <button
                type="submit"
                disabled={isLoading || !content.trim()}
                className="inline-flex items-center justify-center gap-3 bg-[#F5B04C] px-6 py-3.5 text-sm font-semibold text-[#17120B] transition-all hover:bg-[#FFD27A] disabled:cursor-not-allowed disabled:opacity-40"
              >
                {isLoading ? (
                  <>
                    <span className="size-4 animate-spin rounded-full border-2 border-[#17120B]/30 border-t-[#17120B]" />
                    Comparing models...
                  </>
                ) : (
                  <>
                    Compare models
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </div>
          </form>
        </section>

        {/* Results */}
        {result && (
          <section className="space-y-7">
            <div className="flex flex-col justify-between gap-3 border-b border-[#29313A] pb-4 sm:flex-row sm:items-end">
              <div>
                <div className="mb-2 flex items-center gap-2 text-[#F5B04C]">
                  <BarChart3 size={16} />
                  <span className="font-mono text-[10px] tracking-[0.17em]">
                    ANALYSIS OUTPUT
                  </span>
                </div>
                <h2 className="text-xl font-semibold">Comparison results</h2>
                <p className="mt-1 text-xs text-[#777D83]">
                  Side-by-side model predictions for the submitted content.
                </p>
              </div>

              <span className="w-fit border border-emerald-500/20 bg-emerald-500/5 px-3 py-1.5 font-mono text-[10px] text-emerald-400">
                <span className="mr-2 inline-block size-1.5 rounded-full bg-emerald-400" />
                ANALYSIS COMPLETE
              </span>
            </div>

            {/* Model result cards */}
            <div className="grid gap-5 md:grid-cols-2">
              {result.models.map((model, index) => (
                <ModelCard
                  key={model.model_name}
                  model={model}
                  index={index}
                />
              ))}
            </div>

            {/* Comparison table */}
            <ComparisonTable models={result.models} />

            {/* Speed comparison */}
            {result.models.filter((m) => m.available).length >= 2 && (
              <SpeedComparison
                models={result.models.filter((m) => m.available)}
              />
            )}

            <div className="flex gap-3 border border-[#29313A] bg-[#111214] p-4">
              <ShieldCheck
                size={18}
                className="mt-0.5 shrink-0 text-[#F5B04C]"
              />
              <p className="text-xs leading-6 text-[#A7A7A7]">
                Model predictions and confidence scores are statistical
                outputs, not proof that a claim is true or false. Differences
                between models should be interpreted as analytical signals.
              </p>
            </div>
          </section>
        )}

        {/* Empty state */}
        {!result && !isLoading && (
          <div className="flex flex-col items-center border border-dashed border-[#29313A] px-5 py-10 text-center">
            <div className="mb-4 flex size-12 items-center justify-center border border-[#493722] bg-[#F5B04C]/5 text-[#F5B04C]">
              <BarChart3 size={21} />
            </div>
            <h3 className="text-sm font-semibold text-[#D8D2C8]">
              Waiting for comparison input
            </h3>
            <p className="mt-2 max-w-sm text-xs leading-6 text-[#777D83]">
              Submit content above to see how the two classification models
              evaluate the same information.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}

function ModelOverview({
  number,
  name,
  type,
  detail,
  icon,
}: {
  number: string;
  name: string;
  type: string;
  detail: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-4 border border-[#29313A] bg-[#111214] p-5">
      <div className="flex size-10 shrink-0 items-center justify-center border border-[#493722] bg-[#F5B04C]/5 text-[#F5B04C]">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <div className="mb-1 flex items-center gap-2">
          <span className="font-mono text-[9px] text-[#F5B04C]">{number}</span>
          <span className="text-sm font-semibold">{name}</span>
        </div>
        <p className="text-xs text-[#A7A7A7]">{type}</p>
        <p className="mt-2 text-[11px] text-[#777D83]">{detail}</p>
      </div>
    </div>
  );
}

function ModelCard({
  model,
  index,
}: {
  model: ModelResult;
  index: number;
}) {
  if (!model.available) {
    return (
      <div className="border border-dashed border-[#29313A] bg-[#111214] p-7">
        <p className="font-mono text-[10px] text-[#777D83]">
          MODEL / 0{index + 1}
        </p>
        <h3 className="mt-3 text-lg font-semibold">{model.model_name}</h3>
        <p className="mt-2 text-sm text-[#777D83]">
          This model is currently unavailable.
        </p>
      </div>
    );
  }

  const style = VERDICT_STYLES[model.verdict] ?? VERDICT_STYLES.Misleading;

  return (
    <div className={`overflow-hidden border border-[#29313A] bg-[#111214]`}>
      <div className="flex items-center justify-between border-b border-[#29313A] bg-[#151515] px-5 py-4">
        <div>
          <p className="font-mono text-[9px] tracking-[0.15em] text-[#F5B04C]">
            MODEL / 0{index + 1}
          </p>
          <h3 className="mt-1 text-sm font-semibold">{model.model_name}</h3>
        </div>
        <div className="flex size-9 items-center justify-center border border-[#29313A] text-[#A7A7A7]">
          <Cpu size={17} />
        </div>
      </div>

      <div className="p-5">
        <p className="mb-2 font-mono text-[9px] tracking-wider text-[#777D83]">
          PREDICTED VERDICT
        </p>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <h4 className={`text-3xl font-semibold tracking-tight ${style.text}`}>
            {model.verdict}
          </h4>
          <span className={`flex items-center gap-2 border px-3 py-1.5 text-[10px] ${style.border} ${style.text}`}>
            <span className={`size-1.5 rounded-full ${style.dot}`} />
            {model.confidence >= 0.7
              ? "Higher confidence"
              : "Lower confidence"}
          </span>
        </div>

        <div className="my-6 space-y-4">
          <ProbabilityBar
            label="Fake probability"
            value={model.fake_probability}
            fill="bg-red-400"
          />
          <ProbabilityBar
            label="Real probability"
            value={model.real_probability}
            fill="bg-emerald-400"
          />
        </div>

        <div className="grid grid-cols-2 border-t border-[#29313A] pt-4">
          <div>
            <p className="text-[10px] text-[#777D83]">Confidence</p>
            <p className="mt-1 font-mono text-lg font-semibold">
              {(model.confidence * 100).toFixed(1)}%
            </p>
          </div>
          <div className="border-l border-[#29313A] pl-5">
            <p className="text-[10px] text-[#777D83]">Inference time</p>
            <p className="mt-1 font-mono text-lg font-semibold">
              {model.inference_time_ms.toFixed(1)}
              <span className="ml-1 text-xs font-normal text-[#777D83]">ms</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProbabilityBar({
  label,
  value,
  fill,
}: {
  label: string;
  value: number;
  fill: string;
}) {
  const percentage = Math.min(100, Math.max(0, value * 100));

  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-xs">
        <span className="text-[#A7A7A7]">{label}</span>
        <span className="font-mono text-[#F0EAE0]">
          {percentage.toFixed(1)}%
        </span>
      </div>
      <div className="h-1.5 overflow-hidden bg-[#29313A]">
        <div
          className={`h-full ${fill} transition-all duration-700`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

function ComparisonTable({ models }: { models: ModelResult[] }) {
  const metrics = [
    {
      label: "Verdict",
      render: (m: ModelResult) => m.verdict,
    },
    {
      label: "Confidence",
      render: (m: ModelResult) => `${(m.confidence * 100).toFixed(1)}%`,
    },
    {
      label: "Fake probability",
      render: (m: ModelResult) => `${(m.fake_probability * 100).toFixed(1)}%`,
    },
    {
      label: "Real probability",
      render: (m: ModelResult) => `${(m.real_probability * 100).toFixed(1)}%`,
    },
    {
      label: "Inference time",
      render: (m: ModelResult) => `${m.inference_time_ms.toFixed(1)} ms`,
    },
  ];

  return (
    <section className="overflow-hidden border border-[#29313A] bg-[#111214]">
      <div className="border-b border-[#29313A] bg-[#151515] px-5 py-4">
        <div className="flex items-center gap-2 text-[#F5B04C]">
          <BarChart3 size={15} />
          <span className="font-mono text-[10px] tracking-[0.15em]">
            METRIC BREAKDOWN
          </span>
        </div>
        <h3 className="mt-2 text-sm font-semibold">Side-by-side evaluation</h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] text-sm">
          <thead>
            <tr className="border-b border-[#29313A] text-[10px] text-[#777D83]">
              <th className="px-5 py-4 text-left font-medium">METRIC</th>
              {models.map((model) => (
                <th
                  key={model.model_name}
                  className="px-5 py-4 text-center font-medium"
                >
                  {model.model_name.split(" (")[0]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {metrics.map((metric) => (
              <tr
                key={metric.label}
                className="border-b border-[#29313A] last:border-0"
              >
                <td className="px-5 py-4 text-xs text-[#A7A7A7]">
                  {metric.label}
                </td>
                {models.map((model) => (
                  <td
                    key={model.model_name}
                    className="px-5 py-4 text-center text-xs font-medium"
                  >
                    {model.available ? metric.render(model) : "—"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function SpeedComparison({ models }: { models: ModelResult[] }) {
  const maxTime = Math.max(...models.map((m) => m.inference_time_ms));
  const fastest = models.reduce((a, b) =>
    a.inference_time_ms < b.inference_time_ms ? a : b
  );

  return (
    <section className="border border-[#29313A] bg-[#111214]">
      <div className="border-b border-[#29313A] bg-[#151515] px-5 py-4">
        <div className="flex items-center gap-2 text-[#F5B04C]">
          <Gauge size={16} />
          <span className="font-mono text-[10px] tracking-[0.15em]">
            PERFORMANCE METRICS
          </span>
        </div>
        <h3 className="mt-2 text-sm font-semibold">
          Inference speed comparison
        </h3>
        <p className="mt-1 text-xs text-[#777D83]">
          Time taken by each model to generate its prediction.
        </p>
      </div>

      <div className="space-y-5 p-5">
        {models.map((model) => {
          const percentage =
            maxTime > 0 ? (model.inference_time_ms / maxTime) * 100 : 0;
          const isFastest = model.model_name === fastest.model_name;

          return (
            <div key={model.model_name}>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium">
                    {model.model_name.split(" (")[0]}
                  </span>
                  {isFastest && (
                    <span className="border border-[#F5B04C]/30 bg-[#F5B04C]/5 px-2 py-0.5 font-mono text-[9px] text-[#F5B04C]">
                      FASTEST
                    </span>
                  )}
                </div>
                <span className="font-mono text-xs text-[#A7A7A7]">
                  {model.inference_time_ms.toFixed(1)} ms
                </span>
              </div>

              <div className="h-2 overflow-hidden bg-[#29313A]">
                <div
                  className={`h-full transition-all duration-700 ${
                    isFastest ? "bg-[#F5B04C]" : "bg-[#777D83]"
                  }`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-start gap-3 border-t border-[#29313A] px-5 py-4">
        <Clock3 size={16} className="mt-0.5 shrink-0 text-[#F5B04C]" />
        <p className="text-xs leading-5 text-[#777D83]">
          Inference time can vary depending on system resources, model
          availability, and execution conditions.
        </p>
      </div>
    </section>
  );
}
