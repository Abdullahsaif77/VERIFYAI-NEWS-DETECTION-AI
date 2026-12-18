
"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import {
  getHistory,
  type AnalysisSummary,
  type HistoryResponse,
} from "@/lib/api";
import {
  Activity,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock3,
  FileSearch,
  Filter,
  History,
  Search,
  ShieldCheck,
} from "lucide-react";

const FILTERS = [undefined, "Real", "Misleading", "Fake"] as const;

const VERDICT_STYLES: Record<string, string> = {
  Real: "border-emerald-500/30 bg-emerald-500/5 text-emerald-400",
  Misleading: "border-[#F5B04C]/30 bg-[#F5B04C]/5 text-[#F5B04C]",
  Fake: "border-red-500/30 bg-red-500/5 text-red-400",
};

const VERDICT_DOTS: Record<string, string> = {
  Real: "bg-emerald-400",
  Misleading: "bg-[#F5B04C]",
  Fake: "bg-red-400",
};

export default function HistoryPage() {
  const { data: session } = useSession();
  const [data, setData] = useState<HistoryResponse | null>(null);
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    setLoading(true);
    const email = session?.user?.email ?? undefined;

    getHistory(page, 20, filter, email)
      .then((res) => {
        if (active) setData(res);
      })
      .catch(() => {
        if (active) setData(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [page, filter, session]);

  return (
    <main className="min-h-screen bg-[#0B0D0F] text-[#F0EAE0]">
      <div className="mx-auto max-w-7xl px-5 py-9 sm:px-8 sm:py-12 page-enter">

        {/* Page heading */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-[#F5B04C]" />
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#F5B04C]">
                VERIFYAI / RECORD ARCHIVE
              </span>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Analysis History<span className="text-[#F5B04C]">.</span>
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-[#A7A7A7]">
              Review previous content analyses, inspect classification
              results, and explore recorded intelligence signals.
            </p>
          </div>

          <div className="flex w-fit items-center gap-3 border border-[#493722] bg-[#FF9A2E]/5 px-4 py-3">
            <History size={17} className="text-[#F5B04C]" />
            <div>
              <p className="font-mono text-[9px] tracking-wider text-[#A7A7A7]">
                ARCHIVE STATUS
              </p>
              <p className="mt-1 text-xs font-medium">Analysis records</p>
            </div>
          </div>
        </div>

        {/* Archive toolbar */}
        <section className="mb-6 border border-[#29313A] bg-[#111214]">
          <div className="flex flex-col justify-between gap-4 border-b border-[#29313A] bg-[#151515] px-5 py-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
              <Filter size={15} className="text-[#F5B04C]" />
              <span className="font-mono text-[10px] tracking-[0.15em] text-[#A7A7A7]">
                FILTER RECORDS BY VERDICT
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {FILTERS.map((value) => {
                const active = filter === value;

                return (
                  <button
                    key={value ?? "all"}
                    onClick={() => {
                      setFilter(value);
                      setPage(1);
                    }}
                    className={`border px-4 py-2 text-xs font-medium transition-all ${
                      active
                        ? "border-[#F5B04C] bg-[#F5B04C] text-[#17120B]"
                        : "border-[#29313A] bg-[#111214] text-[#A7A7A7] hover:border-[#493722] hover:text-[#F0EAE0]"
                    }`}
                  >
                    {value ?? "All"}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
            <div className="flex items-center gap-2 text-xs text-[#777D83]">
              <Activity size={14} className="text-[#F5B04C]" />
              {loading
                ? "Retrieving archive records..."
                : `${data?.total_items ?? 0} total records`}
            </div>

            <span className="font-mono text-[9px] tracking-wider text-[#62676C]">
              PAGE SIZE / 20
            </span>
          </div>
        </section>

        {/* Loading state */}
        {loading ? (
          <div className="space-y-3">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="flex items-center gap-4 border border-[#29313A] bg-[#111214] p-5"
              >
                <div className="size-10 shrink-0 animate-pulse bg-[#F5B04C]/10" />
                <div className="flex-1 space-y-3">
                  <div className="h-3 w-3/4 animate-pulse bg-[#29313A]" />
                  <div className="h-2 w-1/3 animate-pulse bg-[#29313A]/60" />
                </div>
                <div className="h-6 w-16 animate-pulse bg-[#29313A]" />
              </div>
            ))}
          </div>
        ) : !data || data.items.length === 0 ? (
          /* Empty state */
          <div className="flex min-h-[350px] flex-col items-center justify-center border border-dashed border-[#29313A] bg-[#111214] px-5 text-center">
            <div className="mb-5 flex size-14 items-center justify-center border border-[#493722] bg-[#F5B04C]/5 text-[#F5B04C]">
              <FileSearch size={24} />
            </div>

            <h2 className="text-lg font-semibold">
              {filter ? `No ${filter} records found` : "No analysis records yet"}
            </h2>

            <p className="mt-2 max-w-sm text-sm leading-6 text-[#777D83]">
              {filter
                ? "There are no records matching this verdict filter. Try another filter to explore your archive."
                : "Your analysis history will appear here after you submit content for evaluation."}
            </p>

            <a
              href={filter ? "/history" : "/analyze"}
              onClick={filter ? (e) => {
                e.preventDefault();
                setFilter(undefined);
                setPage(1);
              } : undefined}
              className="mt-6 inline-flex items-center gap-2 bg-[#F5B04C] px-5 py-3 text-sm font-semibold text-[#17120B] transition hover:bg-[#FFD27A]"
            >
              {filter ? "Clear filters" : "Analyze content"}
              <ArrowRight size={15} />
            </a>
          </div>
        ) : (
          <>
            {/* Records list */}
            <div className="mb-6 overflow-hidden border border-[#29313A] bg-[#111214]">
              <div className="flex items-center justify-between border-b border-[#29313A] bg-[#151515] px-5 py-4">
                <div className="flex items-center gap-2 text-[#F5B04C]">
                  <Search size={15} />
                  <span className="font-mono text-[10px] tracking-[0.15em]">
                    ARCHIVED ANALYSES
                  </span>
                </div>
                <span className="font-mono text-[9px] text-[#777D83]">
                  RECORDS / {data.total_items}
                </span>
              </div>

              <div className="divide-y divide-[#29313A]">
                {data.items.map((item: AnalysisSummary, index) => (
                  <HistoryRecord
                    key={item.id}
                    item={item}
                    index={index}
                  />
                ))}
              </div>
            </div>

            {/* Pagination */}
            {data.total_pages > 1 && (
              <div className="flex flex-col justify-between gap-4 border border-[#29313A] bg-[#111214] px-5 py-4 sm:flex-row sm:items-center">
                <p className="text-xs text-[#777D83]">
                  Page{" "}
                  <span className="font-mono text-[#F0EAE0]">{data.page}</span>
                  {" "}of{" "}
                  <span className="font-mono text-[#F0EAE0]">
                    {data.total_pages}
                  </span>
                </p>

                <div className="flex items-center gap-2">
                  <button
                    disabled={page <= 1}
                    onClick={() => setPage((current) => current - 1)}
                    className="inline-flex items-center gap-2 border border-[#29313A] px-4 py-2 text-xs text-[#A7A7A7] transition hover:border-[#493722] hover:text-[#F0EAE0] disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <ChevronLeft size={14} />
                    Previous
                  </button>

                  <button
                    disabled={page >= data.total_pages}
                    onClick={() => setPage((current) => current + 1)}
                    className="inline-flex items-center gap-2 border border-[#29313A] px-4 py-2 text-xs text-[#A7A7A7] transition hover:border-[#493722] hover:text-[#F0EAE0] disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    Next
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {/* Footer note */}
        <div className="mt-8 flex items-start gap-3 border-t border-[#29313A] pt-5">
          <ShieldCheck size={15} className="mt-0.5 shrink-0 text-[#F5B04C]" />
          <p className="text-[11px] leading-5 text-[#777D83]">
            Historical verdicts and scores represent the system's recorded
            model outputs at the time of analysis. They should not be treated
            as independent proof of factual accuracy.
          </p>
        </div>
      </div>
    </main>
  );
}

function HistoryRecord({
  item,
  index,
}: {
  item: AnalysisSummary;
  index: number;
}) {
  const style =
    VERDICT_STYLES[item.verdict] ?? VERDICT_STYLES.Misleading;

  const dot = VERDICT_DOTS[item.verdict] ?? "bg-[#F5B04C]";

  return (
    <a
      href={`/results/${item.id}`}
      className="group flex flex-col gap-4 px-5 py-5 transition-colors hover:bg-[#F5B04C]/[0.025] sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex min-w-0 items-start gap-4">
        <div className="flex size-10 shrink-0 items-center justify-center border border-[#493722] bg-[#F5B04C]/5 text-[#F5B04C]">
          <FileSearch size={17} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="font-mono text-[9px] tracking-wider text-[#F5B04C]">
              RECORD / {(index + 1).toString().padStart(2, "0")}
            </span>
            <span className="text-[#493722]">·</span>
            <span className="text-[10px] uppercase text-[#777D83]">
              {item.input_type}
            </span>
          </div>

          <p className="truncate text-sm leading-6 text-[#E4DED4] transition-colors group-hover:text-[#FFD27A]">
            {item.input_text}
          </p>

          <div className="mt-2 flex items-center gap-2 text-[10px] text-[#777D83]">
            <Clock3 size={11} />
            {item.created_at
              ? new Date(item.created_at).toLocaleString()
              : "Date unavailable"}
          </div>
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-between gap-5 pl-14 sm:justify-end sm:pl-0">
        <div className="text-right">
          <p className="font-mono text-lg font-semibold text-[#F0EAE0]">
            {item.final_score.toFixed(0)}
            <span className="text-xs text-[#777D83]">/100</span>
          </p>
          <p className="text-[9px] tracking-wider text-[#777D83]">
            FINAL SCORE
          </p>
        </div>

        <span
          className={`inline-flex items-center gap-2 border px-3 py-2 text-[10px] font-medium ${style}`}
        >
          <span className={`size-1.5 rounded-full ${dot}`} />
          {item.verdict}
        </span>

        <ArrowRight
          size={15}
          className="text-[#777D83] transition group-hover:translate-x-1 group-hover:text-[#F5B04C]"
        />
      </div>
    </a>
  );
}
