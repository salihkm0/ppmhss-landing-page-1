"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Calendar, ChevronLeft, ChevronRight, X } from "lucide-react";
import { type NewsEventItem } from "@/data/schoolData";
import { fetchPublicCollection } from "@/lib/api";

export default function NewsEventsSection() {
  const [selectedNotice, setSelectedNotice] = useState<NewsEventItem | null>(null);
  const [newsList, setNewsList] = useState<NewsEventItem[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    fetchPublicCollection<NewsEventItem[]>("/news", []).then((data) => {
      setNewsList(Array.isArray(data) ? data : []);
    });
  }, []);

  const featured = newsList.slice(0, 4);
  const current = featured[activeIndex % Math.max(featured.length, 1)] || featured[0];

  const handleNext = useCallback(() => {
    if (featured.length > 1) {
      setActiveIndex((prev) => (prev + 1) % featured.length);
    }
  }, [featured.length]);

  const handlePrev = useCallback(() => {
    if (featured.length > 1) {
      setActiveIndex((prev) => (prev - 1 + featured.length) % featured.length);
    }
  }, [featured.length]);

  useEffect(() => {
    if (featured.length <= 1) return;
    const t = setInterval(handleNext, 6000);
    return () => clearInterval(t);
  }, [handleNext, featured.length]);

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 leading-snug">
              Life at PPMHSS,{" "}
              <span className="text-[#047835]">beyond the classroom.</span>
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              From academic milestones to cultural celebrations, explore the
              activities, announcements, and events that bring our school
              community together.
            </p>
            <div className="pt-1">
              <Link
                href="/news-events"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#047835] hover:text-[#064E3B] transition-colors group"
              >
                <span>Explore All News</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right Featured News Card Slider */}
          <div className="lg:col-span-7">
            {current && (
              <div className="space-y-3">
                <div
                  onClick={() => setSelectedNotice(current)}
                  className="relative h-64 sm:h-80 lg:h-96 w-full rounded-2xl overflow-hidden bg-slate-900 cursor-pointer group shadow-md"
                >
                  <Image
                    src={current.image}
                    alt={current.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 flex items-end justify-between gap-4">
                    <div className="space-y-1.5 max-w-lg">
                      <span className="inline-block text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/15 text-emerald-200 backdrop-blur-sm border border-white/20">
                        {current.category} • {current.date}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                        {current.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-200 line-clamp-2">
                        {current.summary}
                      </p>
                    </div>
                    <span className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25 flex items-center justify-center flex-shrink-0 backdrop-blur-sm transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>

                {/* Controls & Dots */}
                {featured.length > 1 && (
                  <div className="flex items-center justify-between gap-3 pt-1">
                    <div className="flex items-center gap-1.5">
                      {featured.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          aria-label={`View news ${idx + 1}`}
                          className={`h-1.5 rounded-full transition-all cursor-pointer ${
                            idx === activeIndex
                              ? "w-5 bg-[#047835]"
                              : "w-1.5 bg-slate-300 hover:bg-slate-400"
                          }`}
                        />
                      ))}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous news slide"
                        className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next news slide"
                        className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Article Detail Modal */}
      {selectedNotice && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs"
          onClick={() => setSelectedNotice(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden max-h-[88vh] flex flex-col"
          >
            <div className="relative h-56 w-full bg-slate-900">
              <Image
                src={selectedNotice.image}
                alt={selectedNotice.title}
                fill
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedNotice(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-3">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#047835] font-semibold border border-emerald-200">
                  {selectedNotice.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {selectedNotice.date}
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                {selectedNotice.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                {selectedNotice.content || selectedNotice.summary}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
