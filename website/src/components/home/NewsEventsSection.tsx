"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Bell,
  Calendar,
  Sparkles,
  ArrowRight,
  Megaphone,
  X,
  ChevronRight
} from "lucide-react";
import { NEWS_AND_EVENTS, NewsEventItem } from "@/data/schoolData";
import { fetchPublicCollection } from "@/lib/api";
import { StaggerContainer, StaggerItem, ScrollReveal } from "@/components/ui/ScrollReveal";

export default function NewsEventsSection() {
  const [selectedNotice, setSelectedNotice] = useState<NewsEventItem | null>(null);
  const [newsList, setNewsList] = useState<NewsEventItem[]>(NEWS_AND_EVENTS);

  useEffect(() => {
    fetchPublicCollection<NewsEventItem[]>("/news", NEWS_AND_EVENTS).then(
      (data) => setNewsList(data)
    );
  }, []);

  return (
    <section className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Urgent Announcement Marquee */}
        <div className="mb-12 rounded-2xl bg-[#064E3B] p-3 sm:p-4 text-white shadow-sm flex flex-col sm:flex-row items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider flex-shrink-0">
            <Megaphone className="w-3.5 h-3.5" />
            <span>Latest Notice</span>
          </div>

          <div className="flex-1 overflow-hidden w-full">
            <div className="flex items-center gap-4 text-xs sm:text-sm font-medium text-slate-100 truncate">
              <span className="inline-block w-2 h-2 rounded-full bg-amber-400 flex-shrink-0" />
              <span className="truncate">
                ★ <strong>Golden Jubilee 1976–2026:</strong> Registrations open for Higher Secondary Admissions 2026–27 (Science, CS, Commerce, Humanities). Office desks active Monday–Saturday.
              </span>
            </div>
          </div>

          <Link
            href="/contact#inquiry"
            className="flex-shrink-0 text-xs font-semibold px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors border border-white/20 whitespace-nowrap"
          >
            Inquire Desk
          </Link>
        </div>

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-200 text-slate-800 border border-slate-300">
              <Bell className="w-3.5 h-3.5 text-[#064E3B]" />
              Campus Happenings
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#064E3B] tracking-tight">
              News, Events & Milestones
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
              Celebrating the academic progress, artistic participation, and achievements of our student community.
            </p>
          </div>

          <Link
            href="/contact?tab=notices"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#064E3B] hover:text-slate-900 transition-colors self-start md:self-auto group"
          >
            <span>Official Circulars</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 3-Column Card Grid with Frosted Glassmorphic Accents & Staggered Scroll Animation */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" stagger={0.08}>
          {newsList.slice(0, 3).map((item, idx) => (
            <StaggerItem key={item.id || `${item.title}-${idx}`} className={idx >= 2 ? "hidden md:block" : ""}>
              <div
                className="rounded-3xl bg-white/95 backdrop-blur-xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-xl hover:border-emerald-200/80 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group h-full"
              >
                <div>
                  {/* News Card Image Thumbnail */}
                  <div className="relative w-full h-44 overflow-hidden bg-slate-100 border-b border-slate-100">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/90 backdrop-blur-md text-[#064E3B] border border-white/60 shadow-2xs">
                        {item.category}
                      </span>
                    </div>
                    {item.isUrgent && (
                      <div className="absolute top-3 right-3">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-900/80 backdrop-blur-md text-amber-300 border border-amber-300/40">
                          Priority
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-2">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{item.date}</span>
                    </div>

                    <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-800 transition-colors mb-2.5 leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setSelectedNotice(item)}
                      className="text-xs font-bold text-emerald-700 hover:text-emerald-900 transition-colors inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Read Notice Details</span>
                      <ArrowRight className="w-3 h-3 text-amber-600" />
                    </button>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      {/* Notice Detail Modal */}
      {selectedNotice && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedNotice(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-white shadow-2xl border border-slate-200 p-6 sm:p-7 animate-in zoom-in-95 duration-200"
            role="dialog"
            aria-modal="true"
            aria-labelledby="notice-dialog-title"
          >
            <div className="flex items-start justify-between pb-3 border-b border-slate-100">
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-[#064E3B]">
                {selectedNotice.category}
              </span>
              <button
                type="button"
                onClick={() => setSelectedNotice(null)}
                autoFocus
                aria-label="Close dialog"
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="my-4">
              <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-2">
                <Calendar className="w-3.5 h-3.5" />
                <span>Published: {selectedNotice.date}</span>
              </div>
              <h3
                id="notice-dialog-title"
                className="text-lg font-bold text-[#064E3B] mb-3"
              >
                {selectedNotice.title}
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed mb-4">
                {selectedNotice.summary}
              </p>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
                {selectedNotice.content}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] text-slate-400">
                School Code: 18083 • P.P.M.H.S.S.
              </span>
              <button
                type="button"
                onClick={() => setSelectedNotice(null)}
                className="px-4 py-1.5 rounded-xl text-xs font-bold bg-[#064E3B] text-white hover:bg-[#047857] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
