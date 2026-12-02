import React from "react";

export default function AdminLoading() {
  return (
    <div className="h-screen flex bg-[#F1F5F9] overflow-hidden">
      {/* Dark Emerald Sidebar Skeleton */}
      <aside className="hidden lg:flex w-64 flex-col bg-[#021812] p-4 space-y-6 flex-shrink-0">
        <div className="flex items-center gap-3 pb-4 border-b border-white/10">
          <div className="w-9 h-9 rounded-full bg-white/15 animate-pulse" />
          <div className="space-y-1.5 flex-1">
            <div className="h-3.5 w-28 rounded bg-white/15 animate-pulse" />
            <div className="h-2.5 w-20 rounded bg-emerald-400/25 animate-pulse" />
          </div>
        </div>

        <div className="space-y-2.5">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <div
              key={n}
              className="h-9 rounded-xl bg-white/8 animate-pulse"
            />
          ))}
        </div>
      </aside>

      {/* Main Workspace Skeleton */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between">
          <div className="h-5 w-44 rounded-lg bg-slate-200 animate-pulse" />
          <div className="flex items-center gap-2.5">
            <div className="h-7 w-28 rounded-full bg-emerald-50 border border-emerald-200 animate-pulse" />
            <div className="h-8 w-24 rounded-lg bg-[#064E3B]/20 animate-pulse" />
          </div>
        </header>

        <main className="p-6 space-y-6 max-w-6xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-28 rounded-2xl bg-white border border-slate-200 p-5 space-y-3"
              >
                <div className="h-3 w-24 rounded bg-slate-200 animate-pulse" />
                <div className="h-7 w-16 rounded bg-slate-200 animate-pulse" />
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
            {[1, 2, 3, 4, 5].map((n) => (
              <div
                key={n}
                className="h-12 rounded-xl bg-slate-100 animate-pulse"
              />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

