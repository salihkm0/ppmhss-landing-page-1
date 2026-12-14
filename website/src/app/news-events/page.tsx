"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Bell,
  Pin,
  Clock,
  FileText,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { NEWS_AND_EVENTS, type NewsEventItem } from "@/data/schoolData";
import { fetchPublicCollection } from "@/lib/api";

interface SiteSettingsData {
  urgentBannerActive: boolean;
  urgentBannerTitle: string;
  urgentBannerText: string;
  urgentBannerLink: string;
  urgentBannerLinkLabel: string;
}

const DEFAULT_SETTINGS: SiteSettingsData = {
  urgentBannerActive: true,
  urgentBannerTitle: "Urgent Announcement",
  urgentBannerText:
    "Golden Jubilee Commemorative Global Alumni Meet registrations now open! All alumni are invited to register.",
  urgentBannerLink: "/alumni",
  urgentBannerLinkLabel: "Alumni Registration →",
};

export default function NewsAndEventsPage() {
  const [newsList, setNewsList] = useState<NewsEventItem[]>([]);
  const [banner, setBanner] = useState<SiteSettingsData>(DEFAULT_SETTINGS);
  const [noticeTab, setNoticeTab] = useState<"active" | "archived">("active");

  useEffect(() => {
    fetchPublicCollection<NewsEventItem[]>("/news", NEWS_AND_EVENTS).then(
      (data) => setNewsList(data)
    );
    fetchPublicCollection<SiteSettingsData>("/settings", DEFAULT_SETTINGS).then(
      (data) => {
        if (data && data.urgentBannerText) setBanner(data);
      }
    );
  }, []);
  const urgentAnnouncements = [
    {
      id: "ann-1",
      date: "Active Notice • November 2026",
      title: "DHSE Single Window Plus One Supplementary Allotment Guidance",
      body: "Help desks are active in the school library from 9:30 AM to 4:00 PM for candidate combination changes.",
      isUrgent: true
    },
    {
      id: "ann-2",
      date: "Exam Alert • 2026",
      title: "Second Terminal Christmas Examination Fee Submission Due Date",
      body: "Class tutors must submit consolidated terminal evaluation fee statements by December 5, 2026.",
      isUrgent: false
    },
    {
      id: "ann-3",
      date: "Holiday Declaration",
      title: "District Revenue Sports Meet — Special Leave Notification",
      body: "Participating student athletes and contingent members report to Malappuram District Stadium.",
      isUrgent: false
    }
  ];

  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        title="News, Events &"
        highlightedText="Digital Noticeboard"
        subtitle="Keep up to date with P.P.M.H.S.S. Kottukkara: campus headlines, upcoming academic milestones, Kalolsavam schedules, urgent alerts, and official stamped notices."
        breadcrumbs={[{ label: "News & Events" }]}
      />

      {/* Urgent Announcements Ticker */}
      {banner.urgentBannerActive && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
          <div className="p-4 sm:p-5 rounded-2xl bg-white/95 backdrop-blur-xl text-slate-900 border border-slate-200/90 border-l-4 border-l-[#064E3B] shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#064E3B] border border-emerald-200/70 flex items-center justify-center flex-shrink-0">
                <Bell className="w-5 h-5" />
              </div>
              <div>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-[#064E3B] border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {banner.urgentBannerTitle}
                </span>
                <p className="text-xs sm:text-sm font-bold text-slate-800 mt-1">
                  {banner.urgentBannerText}
                </p>
              </div>
            </div>
            <Link
              href={banner.urgentBannerLink || "/alumni"}
              className="px-5 py-2.5 rounded-full text-xs font-bold bg-[#064E3B] text-white hover:bg-emerald-700 transition-colors whitespace-nowrap shadow-xs"
            >
              {banner.urgentBannerLinkLabel || "Alumni Registration →"}
            </Link>
          </div>
        </section>
      )}

      {/* Main Content Grid: Left News & Events, Right Digital Noticeboard */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left 8 Cols: News & Events Articles */}
            <div className="lg:col-span-8 space-y-12">
              <div>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 uppercase tracking-wider">
                  Chronicles & Updates
                </span>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight mt-2 mb-6">
                  Latest School News Articles
                </h2>

                <div className="space-y-6">
                  {newsList.map((item, idx) => (
                    <div
                      key={item.id || `${item.title}-${idx}`}
                      className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs hover:border-emerald-300 transition-all flex flex-col sm:flex-row gap-6"
                    >
                      <div className="relative w-full sm:w-48 h-40 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute top-2 left-2">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-950/80 text-white backdrop-blur-md">
                            {item.category}
                          </span>
                        </div>
                      </div>

                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-2 text-xs text-slate-400 mb-1 font-medium">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{item.date}</span>
                          </div>
                          <h3 className="text-lg font-bold text-slate-900 leading-snug">
                            {item.title}
                          </h3>
                          <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                            {item.summary}
                          </p>
                        </div>
                        <p className="text-xs text-emerald-700 font-semibold mt-3 pt-3 border-t border-slate-100">
                          {item.content}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right 4 Cols: Virtual Digital Noticeboard */}
            <div className="lg:col-span-4 space-y-8">
              {/* Noticeboard Box */}
              <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs sticky top-24">
                <div className="bg-[#064E3B] text-white p-5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Pin className="w-5 h-5 text-amber-300" />
                    <h3 className="text-base font-bold">Official Noticeboard</h3>
                  </div>
                  <div className="flex items-center gap-1 bg-white/15 p-0.5 rounded-lg text-[10px] font-bold">
                    <button
                      type="button"
                      onClick={() => setNoticeTab("active")}
                      className={`px-2 py-1 rounded-md cursor-pointer transition-colors ${
                        noticeTab === "active" ? "bg-white text-[#064E3B]" : "text-white/80"
                      }`}
                    >
                      Active
                    </button>
                    <button
                      type="button"
                      onClick={() => setNoticeTab("archived")}
                      className={`px-2 py-1 rounded-md cursor-pointer transition-colors ${
                        noticeTab === "archived" ? "bg-white text-[#064E3B]" : "text-white/80"
                      }`}
                    >
                      Archived
                    </button>
                  </div>
                </div>

                <div className="p-5 space-y-4">
                  <div className="max-h-[420px] overflow-y-auto divide-y divide-slate-100 pr-1">
                    {(() => {
                      const nowMs = Date.now();
                      const dynamicNotices = newsList
                        .filter((n) => n.category === "Notice" || n.isUrgent || (n as unknown as { isArchived?: boolean }).isArchived)
                        .map((n, idx) => {
                          const rec = n as unknown as { expiresAt?: string; isArchived?: boolean; _id?: string };
                          const expMs = rec.expiresAt ? Date.parse(rec.expiresAt) : NaN;
                          const expired = Boolean(rec.isArchived) || (!Number.isNaN(expMs) && expMs < nowMs);
                          return {
                            id: rec._id || n.id || `dyn-${idx}`,
                            date: n.date,
                            title: n.title,
                            body: n.summary,
                            isUrgent: Boolean(n.isUrgent),
                            expired,
                          };
                        });

                      const combined =
                        noticeTab === "active"
                          ? [
                              ...dynamicNotices.filter((d) => !d.expired),
                              ...urgentAnnouncements,
                            ]
                          : dynamicNotices.filter((d) => d.expired);

                      if (combined.length === 0) {
                        return (
                          <p className="text-xs text-slate-400 text-center py-6">
                            {noticeTab === "archived"
                              ? "No expired or archived notices yet."
                              : "No active notices."}
                          </p>
                        );
                      }

                      return combined.slice(0, 4).map((ann) => (
                        <div key={ann.id} className="py-3.5 first:pt-0 last:pb-0">
                          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-1">
                            <span className="truncate">{ann.date}</span>
                            {ann.isUrgent && (
                              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-rose-100 text-rose-800 flex-shrink-0">
                                Urgent
                              </span>
                            )}
                          </div>
                          <h4 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2">
                            {ann.title}
                          </h4>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed line-clamp-2">
                            {ann.body}
                          </p>
                        </div>
                      ));
                    })()}
                  </div>

                  <div className="pt-3 border-t border-slate-100">
                    <Link
                      href="/resources/downloads"
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-[#064E3B] hover:text-white text-slate-800 transition-all"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>View All Official Circulars & GOs</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

