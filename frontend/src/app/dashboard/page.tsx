
"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { getStats, type StatsResponse } from "@/lib/api";
import {
  Activity,
  AlertCircle,
  ArrowRight,
  BarChart3,
  Clock3,
  Database,
  FileSearch,
  Globe2,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const VERDICT_COLORS: Record<string, string> = {
  Real: "#399B70",
  Misleading: "#F5B04C",
  Fake: "#D95656",
};

const VERDICT_STYLES: Record<string, string> = {
  Real: "border-emerald-500/30 bg-emerald-500/5 text-emerald-400",
  Misleading: "border-[#F5B04C]/30 bg-[#F5B04C]/5 text-[#F5B04C]",
  Fake: "border-red-500/30 bg-red-500/5 text-red-400",
};

export default function DashboardPage() {
  const { data: session } = useSession();
  const [stats, setStats] = useState<StatsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const email = session?.user?.email ?? undefined;

    getStats(email)
      .then(setStats)
      .catch((err) =>
        setError(
          err instanceof Error ? err.message : "Unable to load dashboard data."
        )
      )
      .finally(() => setLoading(false));
  }, [session]);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#0B0D0F] px-5 py-12 sm:px-8">
        <div className="mx-auto max-w-7xl animate-pulse space-y-7">
          <div className="h-9 w-56 bg-[#29313A]" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 border border-[#29313A] bg-[#111214]" />
            ))}
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="h-80 border border-[#29313A] bg-[#111214]" />
            ))}
          </div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#0B0D0F] px-5 text-[#F0EAE0]">
        <div className="w-full max-w-md border border-red-500/20 bg-[#111214] p-8 text-center">
          <AlertCircle className="mx-auto mb-4 text-red-400" size={30} />
          <h1 className="text-xl font-semibold">Dashboard unavailable</h1>
          <p className="mt-3 text-sm leading-6 text-[#A7A7A7]">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 inline-flex items-center gap-2 bg-[#F5B04C] px-5 py-3 text-sm font-semibold text-[#17120B] transition hover:bg-[#FFD27A]"
          >
            Try again <ArrowRight size={15} />
          </button>
        </div>
      </main>
    );
  }

  if (!stats) return null;

  const realCount =
    stats.verdict_distribution.find((v) => v.verdict === "Real")?.count || 0;

  const fakeCount =
    stats.verdict_distribution.find((v) => v.verdict === "Fake")?.count || 0;

  const misleadingCount =
    stats.verdict_distribution.find((v) => v.verdict === "Misleading")?.count ||
    0;

  const pieData = stats.verdict_distribution.map((v) => ({
    name: v.verdict,
    value: v.count,
  }));

  const chartTooltipStyle = {
    backgroundColor: "#151515",
    border: "1px solid #493722",
    borderRadius: "0px",
    color: "#F0EAE0",
    fontSize: "12px",
  };

  return (
    <main className="min-h-screen bg-[#0B0D0F] text-[#F0EAE0]">
      <div className="mx-auto max-w-7xl px-5 py-9 sm:px-8 sm:py-12 page-enter">

        {/* Dashboard heading */}
        <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-[#F5B04C]" />
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#F5B04C]">
                VERIFYAI / INTELLIGENCE OVERVIEW
              </span>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Dashboard<span className="text-[#F5B04C]">.</span>
            </h1>

            <p className="mt-2 text-sm leading-6 text-[#A7A7A7]">
              Monitor analysis activity, verdict distribution, and source
              credibility signals.
            </p>
          </div>

          <div className="flex w-fit items-center gap-3 border border-[#493722] bg-[#FF9A2E]/5 px-4 py-3">
            <Activity size={17} className="text-[#F5B04C]" />
            <div>
              <p className="font-mono text-[9px] tracking-wider text-[#A7A7A7]">
                SYSTEM STATUS
              </p>
              <p className="mt-1 text-xs font-medium">Dashboard data loaded</p>
            </div>
          </div>
        </div>

        {/* Summary cards */}
        <div className="mb-9 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 card-stagger">
          <StatCard
            label="Total Analyses"
            value={stats.total_analyses}
            icon={<Database size={18} />}
            color="text-[#F0EAE0]"
            description="All recorded analyses"
          />
          <StatCard
            label="Real"
            value={realCount}
            icon={<ShieldCheck size={18} />}
            color="text-emerald-400"
            description="Classified as real"
          />
          <StatCard
            label="Misleading"
            value={misleadingCount}
            icon={<AlertCircle size={18} />}
            color="text-[#F5B04C]"
            description="Requires closer review"
          />
          <StatCard
            label="Fake"
            value={fakeCount}
            icon={<FileSearch size={18} />}
            color="text-red-400"
            description="Classified as fake"
          />
        </div>

        {/* Charts */}
        <div className="mb-9 grid grid-cols-1 gap-6 xl:grid-cols-2">

          {/* Verdict distribution */}
          <section className="border border-[#29313A] bg-[#111214]">
            <SectionHeader
              icon={<BarChart3 size={16} />}
              eyebrow="CLASSIFICATION DATA"
              title="Verdict Distribution"
              description="Breakdown of recorded classification results."
            />

            <div className="p-5">
              {pieData.length > 0 ? (
                <div className="relative">
                  <ResponsiveContainer width="100%" height={280}>
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={68}
                        outerRadius={100}
                        paddingAngle={4}
                        dataKey="value"
                        stroke="none"
                        label={({ name, percent }: { name?: string; percent?: number }) =>
                          `${name ?? ""} ${((percent ?? 0) * 100).toFixed(0)}%`
                        }
                        labelLine={false}
                      >
                        {pieData.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={VERDICT_COLORS[entry.name] || "#777D83"}
                          />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={chartTooltipStyle} />
                    </PieChart>
                  </ResponsiveContainer>

                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <p className="font-mono text-2xl font-semibold">
                        {stats.total_analyses}
                      </p>
                      <p className="mt-1 font-mono text-[9px] tracking-wider text-[#777D83]">
                        TOTAL
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <EmptyState message="No verdict data available yet." />
              )}

              <div className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-3 border-t border-[#29313A] pt-5">
                {Object.entries(VERDICT_COLORS).map(([name, color]) => (
                  <div key={name} className="flex items-center gap-2">
                    <span
                      className="size-2 rounded-full"
                      style={{ backgroundColor: color }}
                    />
                    <span className="text-xs text-[#A7A7A7]">{name}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Analysis trends */}
          <section className="border border-[#29313A] bg-[#111214]">
            <SectionHeader
              icon={<TrendingUp size={16} />}
              eyebrow="ACTIVITY MONITOR"
              title="Analysis Trends"
              description="Analysis activity across the last 30 days."
            />

            <div className="p-5">
              {stats.trends.length > 0 ? (
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart
                    data={stats.trends}
                    margin={{ top: 10, right: 10, left: -15, bottom: 5 }}
                  >
                    <CartesianGrid
                      stroke="#29313A"
                      strokeDasharray="3 5"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="date"
                      tick={{ fontSize: 10, fill: "#777D83" }}
                      tickLine={false}
                      axisLine={{ stroke: "#29313A" }}
                      tickFormatter={(d) => {
                        const date = new Date(d);
                        return `${date.getMonth() + 1}/${date.getDate()}`;
                      }}
                    />
                    <YAxis
                      tick={{ fontSize: 10, fill: "#777D83" }}
                      tickLine={false}
                      axisLine={false}
                      allowDecimals={false}
                    />
                    <Tooltip
                      contentStyle={chartTooltipStyle}
                      labelFormatter={(d) => new Date(d).toLocaleDateString()}
                    />
                    <Legend
                      wrapperStyle={{
                        fontSize: "11px",
                        color: "#A7A7A7",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="count"
                      stroke="#F5B04C"
                      strokeWidth={2.5}
                      dot={{ r: 3, fill: "#F5B04C", stroke: "#111214" }}
                      activeDot={{ r: 6, fill: "#FFD27A" }}
                      name="Analyses"
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <EmptyState message="No trend data available yet." />
              )}
            </div>
          </section>
        </div>

        {/* Bottom sections */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

          {/* Recent analyses */}
          <section className="border border-[#29313A] bg-[#111214]">
            <SectionHeader
              icon={<Clock3 size={16} />}
              eyebrow="LATEST ACTIVITY"
              title="Recent Analyses"
              description="Recently submitted content and its classification."
            />

            <div className="p-4 sm:p-5">
              {stats.recent_analyses.length > 0 ? (
                <ul className="space-y-2">
                  {stats.recent_analyses.map((a) => (
                    <li key={a.id}>
                      <a
                        href={`/results/${a.id}`}
                        className="group flex items-center justify-between gap-3 border border-[#29313A]/70 bg-[#151515] p-3.5 transition-colors hover:border-[#493722] hover:bg-[#F5B04C]/[0.03]"
                      >
                        <div className="flex min-w-0 flex-1 items-center gap-3">
                          <div className="flex size-9 shrink-0 items-center justify-center border border-[#493722] bg-[#F5B04C]/5 text-[#F5B04C]">
                            <FileSearch size={15} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm text-[#E4DED4] transition-colors group-hover:text-[#FFD27A]">
                              {a.input_text}
                            </p>
                            <p className="mt-1 text-[10px] text-[#777D83]">
                              {a.input_type} <span className="mx-1">·</span>
                              {a.created_at
                                ? new Date(a.created_at).toLocaleDateString()
                                : ""}
                            </p>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <span
                            className={`border px-2 py-1 text-[10px] font-medium ${VERDICT_STYLES[a.verdict] || VERDICT_STYLES.Misleading}`}
                          >
                            {a.verdict}
                          </span>
                          <ArrowRight
                            size={14}
                            className="text-[#777D83] transition group-hover:translate-x-1 group-hover:text-[#F5B04C]"
                          />
                        </div>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <EmptyState message="No analyses have been recorded yet." />
              )}
            </div>
          </section>

          {/* Flagged sources */}
          <section className="border border-[#29313A] bg-[#111214]">
            <SectionHeader
              icon={<Globe2 size={16} />}
              eyebrow="SOURCE MONITORING"
              title="Most Flagged Sources"
              description="Domains with the highest recorded risk scores."
            />

            <div className="p-4 sm:p-5">
              {stats.flagged_sources.length > 0 ? (
                <ul className="space-y-2">
                  {stats.flagged_sources.map((s, i) => (
                    <li
                      key={`${s.domain}-${i}`}
                      className="flex items-center justify-between gap-3 border border-[#29313A]/70 bg-[#151515] p-3.5"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex size-9 shrink-0 items-center justify-center border border-[#29313A] text-[#A7A7A7]">
                          <Globe2 size={15} />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-mono text-xs text-[#E4DED4]">
                            {s.domain}
                          </p>
                          <p className="mt-1 text-[10px] text-[#777D83]">
                            {s.count} {s.count === 1 ? "analysis" : "analyses"}
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0 text-right">
                        <p
                          className={`font-mono text-sm font-semibold ${
                            s.avg_score >= 65
                              ? "text-red-400"
                              : s.avg_score >= 30
                                ? "text-[#F5B04C]"
                                : "text-emerald-400"
                          }`}
                        >
                          {s.avg_score.toFixed(1)}
                        </p>
                        <p className="mt-0.5 text-[9px] text-[#777D83]">
                          AVG SCORE
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <EmptyState message="No URL analyses available yet." />
              )}
            </div>
          </section>
        </div>

        {/* Footer note */}
        <div className="mt-8 flex items-start gap-3 border-t border-[#29313A] pt-5">
          <Activity size={15} className="mt-0.5 shrink-0 text-[#F5B04C]" />
          <p className="text-[11px] leading-5 text-[#777D83]">
            Dashboard statistics reflect recorded system analyses. Verdict
            counts and source scores are model-generated analytical signals,
            not independent confirmation of factual accuracy.
          </p>
        </div>
      </div>
    </main>
  );
}

function SectionHeader({
  icon,
  eyebrow,
  title,
  description,
}: {
  icon: React.ReactNode;
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="border-b border-[#29313A] bg-[#151515] px-5 py-5">
      <div className="flex items-center gap-2 text-[#F5B04C]">
        {icon}
        <span className="font-mono text-[9px] tracking-[0.17em]">
          {eyebrow}
        </span>
      </div>
      <h2 className="mt-2 text-sm font-semibold">{title}</h2>
      <p className="mt-1 text-xs text-[#777D83]">{description}</p>
    </div>
  );
}

function StatCard({
  label,
  value,
  color,
  icon,
  description,
}: {
  label: string;
  value: number;
  color: string;
  icon: React.ReactNode;
  description: string;
}) {
  return (
    <div className="group border border-[#29313A] border-t-2 border-t-[#F5B04C]/40 bg-[#111214] p-5 transition-all hover:border-[#493722]">
      <div className="mb-5 flex items-center justify-between">
        <p className="text-xs text-[#A7A7A7]">{label}</p>
        <div className="flex size-9 items-center justify-center border border-[#493722] bg-[#F5B04C]/5 text-[#F5B04C] transition-colors group-hover:bg-[#F5B04C]/10">
          {icon}
        </div>
      </div>

      <p className={`font-mono text-3xl font-semibold tracking-tight ${color}`}>
        {value.toLocaleString()}
      </p>

      <p className="mt-2 text-[10px] text-[#777D83]">{description}</p>
    </div>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex min-h-[220px] flex-col items-center justify-center text-center">
      <div className="mb-3 flex size-10 items-center justify-center border border-[#493722] bg-[#F5B04C]/5 text-[#F5B04C]">
        <BarChart3 size={17} />
      </div>
      <p className="text-xs text-[#777D83]">{message}</p>
    </div>
  );
}
