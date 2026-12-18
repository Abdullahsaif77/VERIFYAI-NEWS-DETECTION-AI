
export default function HistoryLoading() {
  return (
    <main className="min-h-screen bg-[#0B0D0F] text-[#F0EAE0]">
      <div className="mx-auto max-w-6xl animate-in fade-in duration-300 px-5 py-10 sm:px-8 sm:py-12">

        {/* Page heading */}
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2">
            <div className="size-1.5 rounded-full bg-[#F5B04C]" />
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#F5B04C]">
              VERIFYAI / RECORD ARCHIVE
            </span>
          </div>

          <div className="h-9 w-56 animate-pulse rounded bg-[#1B1D20] sm:h-10" />

          <div className="mt-3 h-4 w-80 max-w-full animate-pulse rounded bg-[#17191B]" />
        </div>

        {/* Filter toolbar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border border-[#29313A] bg-[#111214] p-4">
          <div className="flex flex-wrap gap-2">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className={`h-9 w-20 animate-pulse rounded-sm ${
                  i === 0 ? "bg-[#493722]/70" : "bg-[#1B1D20]"
                }`}
              />
            ))}
          </div>

          <div className="h-4 w-28 animate-pulse rounded bg-[#1B1D20]" />
        </div>

        {/* History records */}
        <div className="space-y-3">
          {[...Array(7)].map((_, i) => (
            <div
              key={i}
              className="animate-pulse border border-[#29313A] bg-[#111214] p-5 sm:p-6"
            >
              <div className="flex items-center gap-4">
                {/* Record indicator */}
                <div className="hidden size-9 shrink-0 rounded-sm bg-[#1B1D20] sm:block" />

                {/* Record content */}
                <div className="min-w-0 flex-1">
                  <div
                    className={`mb-3 h-4 rounded bg-[#1B1D20] ${
                      i % 2 === 0 ? "w-3/4" : "w-2/3"
                    }`}
                  />
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="h-3 w-20 rounded bg-[#17191B]" />
                    <div className="size-1 rounded-full bg-[#29313A]" />
                    <div className="h-3 w-28 rounded bg-[#17191B]" />
                  </div>
                </div>

                {/* Score and verdict */}
                <div className="flex shrink-0 flex-col items-end gap-2 sm:flex-row sm:items-center sm:gap-4">
                  <div className="h-5 w-12 rounded bg-[#1B1D20]" />
                  <div className="h-7 w-20 rounded-sm bg-[#1B1D20]" />
                  <div className="hidden size-4 rounded bg-[#1B1D20] sm:block" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination skeleton */}
        <div className="mt-7 flex items-center justify-between border-t border-[#29313A] pt-5">
          <div className="h-4 w-28 animate-pulse rounded bg-[#1B1D20]" />
          <div className="flex gap-2">
            <div className="h-9 w-9 animate-pulse rounded-sm bg-[#1B1D20]" />
            <div className="h-9 w-9 animate-pulse rounded-sm bg-[#1B1D20]" />
          </div>
        </div>
      </div>
    </main>
  );
}
