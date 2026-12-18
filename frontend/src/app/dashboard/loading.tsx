
export default function DashboardLoading() {
  return (
    <main className="min-h-screen bg-[#0B0D0F] text-[#F0EAE0]">
      <div className="mx-auto max-w-7xl px-5 py-9 sm:px-8 sm:py-12 animate-in fade-in duration-300">

        {/* Page heading */}
        <div className="mb-8">
          <div className="mb-3 h-3 w-36 animate-pulse bg-[#F5B04C]/20" />
          <div className="mb-3 h-9 w-56 animate-pulse bg-[#29313A]" />
          <div className="h-3 w-80 max-w-full animate-pulse bg-[#29313A]/70" />
        </div>

        {/* Stat cards */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="border border-[#29313A] border-t-2 border-t-[#F5B04C]/30 bg-[#111214] p-5"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="h-3 w-24 animate-pulse bg-[#29313A]" />
                <div className="size-8 animate-pulse border border-[#493722] bg-[#F5B04C]/5" />
              </div>
              <div className="mb-3 h-9 w-20 animate-pulse bg-[#29313A]" />
              <div className="h-2 w-28 animate-pulse bg-[#29313A]/60" />
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {[...Array(2)].map((_, i) => (
            <div
              key={i}
              className="border border-[#29313A] bg-[#111214] p-5"
            >
              <div className="mb-2 h-4 w-40 animate-pulse bg-[#29313A]" />
              <div className="mb-6 h-3 w-56 max-w-full animate-pulse bg-[#29313A]/60" />

              <div className="flex h-[280px] items-end gap-3 border-b border-[#29313A] px-3 pb-3">
                {[45, 70, 55, 85, 62, 95, 72, 48, 78, 60].map(
                  (height, index) => (
                    <div
                      key={index}
                      className="flex-1 animate-pulse bg-[#F5B04C]/10"
                      style={{ height: `${height}%` }}
                    />
                  )
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom sections */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {[...Array(2)].map((_, i) => (
            <div
              key={i}
              className="border border-[#29313A] bg-[#111214] p-5"
            >
              <div className="mb-2 h-4 w-40 animate-pulse bg-[#29313A]" />
              <div className="mb-6 h-3 w-52 max-w-full animate-pulse bg-[#29313A]/60" />

              <div className="space-y-3">
                {[...Array(5)].map((_, j) => (
                  <div
                    key={j}
                    className="flex items-center gap-4 border border-[#29313A]/70 bg-[#151515] p-3"
                  >
                    <div className="size-9 shrink-0 animate-pulse bg-[#F5B04C]/10" />
                    <div className="flex-1 space-y-2">
                      <div className="h-3 w-2/3 animate-pulse bg-[#29313A]" />
                      <div className="h-2 w-1/3 animate-pulse bg-[#29313A]/60" />
                    </div>
                    <div className="h-5 w-14 animate-pulse bg-[#29313A]" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Loading indicator */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <span className="size-1.5 animate-pulse rounded-full bg-[#F5B04C]" />
          <span className="font-mono text-[10px] tracking-[0.18em] text-[#777D83]">
            LOADING INTELLIGENCE DATA
          </span>
        </div>
      </div>
    </main>
  );
}
