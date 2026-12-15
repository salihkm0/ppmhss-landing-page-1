import React from "react";
import Image from "next/image";

export default function WebsiteLoading() {
  return (
    <div className="min-h-screen bg-[#FAF9F5] flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(6,78,59,0.08),transparent_60%)]" />

      <div className="relative z-10 flex flex-col items-center text-center space-y-6">
        {/* Orbital Ring + School Crest */}
        <div className="relative w-24 h-24 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-2 border-emerald-200/80" />
          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#064E3B] border-r-amber-500 animate-spin" />
          <div className="relative w-16 h-16 rounded-full overflow-hidden bg-white p-1 shadow-md border border-slate-200">
            <Image
              src="https://d3bhuj7cikhbqd.cloudfront.net/school-website-media/settings/1797238051080-2caba5199312.webp"
              alt="P.P.M.H.S.S. Kottukkara"
              width={64}
              height={64}
              priority
              className="object-contain w-full h-full rounded-full"
            />
          </div>
        </div>

        {/* Title & Tagline */}
        <div className="space-y-1.5">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-700">
            Golden Jubilee • 1976 – 2026
          </p>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-[#064E3B]">
            P.P.M.H.S.S. Kottukkara
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Loading campus portal &amp; resources...
          </p>
        </div>

        {/* Sleek Animated Progress Bar */}
        <div className="w-48 h-1.5 rounded-full bg-slate-200/80 overflow-hidden">
          <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#064E3B] via-emerald-500 to-amber-500 animate-pulse" />
        </div>
      </div>
    </div>
  );
}

