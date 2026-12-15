"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { type LeadershipMessage } from "@/data/schoolData";
import { fetchPublicCollection } from "@/lib/api";

export default function LeadershipSection() {
  const [activeLeader, setActiveLeader] = useState<LeadershipMessage | null>(null);
  const [leaders, setLeaders] = useState<LeadershipMessage[]>([]);
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    fetchPublicCollection<LeadershipMessage[]>("/leadership", []).then(
      (data) => {
        setLeaders(Array.isArray(data) ? data : []);
      }
    );
  }, []);

  const current = leaders[slideIndex % Math.max(leaders.length, 1)] || leaders[0];

  const nextLeader = useCallback(() => {
    if (leaders.length > 1) {
      setSlideIndex((prev) => (prev + 1) % leaders.length);
    }
  }, [leaders.length]);

  const prevLeader = useCallback(() => {
    if (leaders.length > 1) {
      setSlideIndex((prev) => (prev - 1 + leaders.length) % leaders.length);
    }
  }, [leaders.length]);

  useEffect(() => {
    if (leaders.length <= 1 || activeLeader) return;
    const t = setInterval(nextLeader, 7000);
    return () => clearInterval(t);
  }, [nextLeader, leaders.length, activeLeader]);

  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-white border-t border-slate-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 mb-6 sm:mb-10">
          Words that guide us
        </p>

        {current && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 md:gap-12 items-center">
            {/* Quote & Author on Left */}
            <div className="md:col-span-7 space-y-4 sm:space-y-6 order-2 md:order-1">
              <div className="text-4xl sm:text-5xl font-serif text-[#047835] leading-none select-none">
                &ldquo;
              </div>
              <blockquote className="text-base sm:text-xl lg:text-2xl font-medium text-slate-800 leading-relaxed -mt-2">
                {current.shortQuote}
              </blockquote>

              <div className="flex items-center justify-between gap-4 pt-2">
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">
                    {current.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {current.role} • {current.designationNote}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveLeader(current)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#047835] hover:text-[#064E3B] cursor-pointer"
                >
                  <span>Read Message</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Clean Portrait on Right (top on mobile) */}
            <div className="md:col-span-5 flex justify-center md:justify-end order-1 md:order-2">
              <div className="relative w-48 h-52 sm:w-64 sm:h-68 lg:w-72 lg:h-72 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-sm">
                <Image
                  src={current.image}
                  alt={current.name}
                  fill
                  sizes="(max-width: 768px) 240px, 288px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        )}

        {/* Controls & Dots */}
        {leaders.length > 1 && (
          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              type="button"
              onClick={prevLeader}
              aria-label="Previous leadership quote"
              className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-1.5">
              {leaders.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`View quote ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === slideIndex
                      ? "w-5 bg-[#047835]"
                      : "w-1.5 bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={nextLeader}
              aria-label="Next leadership quote"
              className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Full Message Modal */}
      {activeLeader && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs"
          onClick={() => setActiveLeader(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden max-h-[88vh] flex flex-col"
          >
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-slate-200">
                  <Image
                    src={activeLeader.image}
                    alt={activeLeader.name}
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900">
                    {activeLeader.name}
                  </h4>
                  <p className="text-xs text-[#047835] font-medium">
                    {activeLeader.role} • {activeLeader.designationNote}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveLeader(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-4">
              <h5 className="text-lg font-bold text-slate-900">
                {activeLeader.title}
              </h5>
              {(activeLeader.fullMessage || []).map((para, i) => (
                <p key={i} className="text-sm text-slate-600 leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
