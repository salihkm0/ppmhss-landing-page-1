"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Calendar as CalendarIcon,
  Download,
  Clock,
  FileText,
  AlertCircle,
  Search,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { ACADEMIC_CALENDAR_EVENTS } from "@/data/schoolExtendedData";
import { fetchPublicCollection } from "@/lib/api";

interface CalendarEventItem {
  id?: string;
  _id?: string;
  month: string;
  date: string;
  title: string;
  category: string;
  description: string;
  isImportant?: boolean;
}

export default function AcademicCalendarPage() {
  const categories = ["All", "Exam", "Holiday", "Event", "Academic"];
  const [events, setEvents] = useState<CalendarEventItem[]>(ACADEMIC_CALENDAR_EVENTS);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    fetchPublicCollection<CalendarEventItem[]>(
      "/calendar",
      ACADEMIC_CALENDAR_EVENTS
    ).then((data) => {
      if (Array.isArray(data) && data.length > 0) setEvents(data);
    });
  }, []);

  // Next Board / Terminal Exam countdown target
  const targetExam = useMemo(() => {
    const examEvents = events.filter((e) => e.category === "Exam");
    return examEvents[examEvents.length - 1] || {
      title: "SSLC & Plus Two Public Board Examinations",
      date: "March 5, 2027",
      month: "March 2027",
    };
  }, [events]);

  useEffect(() => {
    const computeCountdown = () => {
      const now = new Date();
      let targetDate = new Date("2027-03-05T09:30:00");
      const parsed = Date.parse(targetExam.date);
      if (!Number.isNaN(parsed) && parsed > now.getTime()) {
        targetDate = new Date(parsed);
      } else if (targetDate.getTime() <= now.getTime()) {
        targetDate = new Date(now.getFullYear() + 1, 2, 5, 9, 30, 0);
      }

      const diff = Math.max(0, targetDate.getTime() - now.getTime());
      setCountdown({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    computeCountdown();
    const timer = setInterval(computeCountdown, 1000);
    return () => clearInterval(timer);
  }, [targetExam]);

  const filteredEvents = useMemo(() => {
    return events.filter((ev) => {
      if (selectedCategory !== "All" && ev.category !== selectedCategory) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          ev.title.toLowerCase().includes(q) ||
          ev.description.toLowerCase().includes(q) ||
          ev.date.toLowerCase().includes(q) ||
          ev.month.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [events, selectedCategory, searchQuery]);

  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        title="Academic Calendar &"
        highlightedText="Exam Countdown"
        subtitle="Keep track of term milestones, evaluation schedules, public holidays, cultural kalolsavams, and live examination countdowns across the academic year."
        breadcrumbs={[
          { label: "Academics", href: "/academics" },
          { label: "Academic Calendar" },
        ]}
      />

      {/* Live Exam Countdown Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20 space-y-4">
        <div className="p-6 sm:p-8 rounded-3xl bg-[#021812] text-white shadow-xl border border-emerald-800/60 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center justify-center flex-shrink-0">
              <Clock className="w-7 h-7" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                Live Examination Countdown
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white mt-0.5">
                {targetExam.title}
              </h2>
              <p className="text-xs text-slate-300 mt-1">
                Target Schedule: {targetExam.date} • Stay prepared with Previous Question Papers
              </p>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2.5 sm:gap-3 w-full lg:w-auto">
            {[
              { label: "Days", value: countdown.days },
              { label: "Hours", value: countdown.hours },
              { label: "Mins", value: countdown.minutes },
              { label: "Secs", value: countdown.seconds },
            ].map((unit) => (
              <div
                key={unit.label}
                className="px-3 sm:px-4 py-3 rounded-2xl bg-white/10 border border-white/15 text-center"
              >
                <p className="text-2xl sm:text-3xl font-black text-white tabular-nums">
                  {String(unit.value).padStart(2, "0")}
                </p>
                <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-300 mt-0.5">
                  {unit.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Downloadable PDF Calendars Banner */}
        <div className="p-6 sm:p-7 rounded-3xl bg-white border border-slate-200/90 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#064E3B] border border-emerald-200 flex items-center justify-center flex-shrink-0">
              <CalendarIcon className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                Official Publications
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                P.P.M.H.S.S. Academic Year Handbook &amp; Timetables
              </h3>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <Link
              href="/resources/downloads"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-[#064E3B] text-white hover:bg-emerald-800 transition-colors shadow-xs w-full sm:w-auto"
            >
              <Download className="w-4 h-4" />
              <span>Circulars &amp; Timetables</span>
            </Link>
            <Link
              href="/resources/previous-papers"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 transition-colors w-full sm:w-auto"
            >
              <FileText className="w-4 h-4" />
              <span>Previous Papers</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Key Dates Timeline */}
      <section className="py-14 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 uppercase tracking-wider">
              Interactive Schedule
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
              Academic Milestones
            </h3>
          </div>

          {/* Interactive Filter & Search Bar */}
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-colors ${
                    selectedCategory === cat
                      ? "bg-[#064E3B] text-white"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter events or months..."
                className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs focus:outline-none focus:bg-white focus:border-emerald-600"
              />
            </div>
          </div>

          {/* Timeline Cards */}
          <div className="space-y-4">
            {filteredEvents.map((event, idx) => {
              const categoryColor =
                event.category === "Exam"
                  ? "bg-rose-50 text-rose-800 border-rose-200"
                  : event.category === "Holiday"
                  ? "bg-amber-50 text-amber-800 border-amber-200"
                  : event.category === "Event"
                  ? "bg-teal-50 text-teal-800 border-teal-200"
                  : "bg-emerald-50 text-emerald-800 border-emerald-200";

              return (
                <div
                  key={event._id || event.id || idx}
                  className={`p-5 sm:p-6 rounded-2xl bg-white border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    event.isImportant
                      ? "border-emerald-300 shadow-sm"
                      : "border-slate-200/90 hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 flex-shrink-0 flex flex-col items-center justify-center text-center p-1 border border-slate-200">
                      <span className="text-[10px] font-bold text-slate-500 uppercase">
                        {(event.month || "").split(" ")[0].slice(0, 3)}
                      </span>
                      <span className="text-sm font-black text-slate-900 leading-none">
                        {(event.date || "").match(/\d+/)?.[0] || "•"}
                      </span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-bold text-emerald-900">
                          {event.date}
                        </span>
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${categoryColor}`}
                        >
                          {event.category}
                        </span>
                        {event.isImportant && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-200">
                            High Priority
                          </span>
                        )}
                      </div>
                      <h4 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
                        {event.title}
                      </h4>
                      <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                        {event.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
            {filteredEvents.length === 0 && (
              <div className="py-12 text-center text-xs text-slate-400 bg-white rounded-2xl border border-slate-200">
                No calendar milestones match your filter.
              </div>
            )}
          </div>

          <div className="mt-10 p-5 rounded-2xl bg-slate-100 border border-slate-200 text-xs text-slate-600 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-800">Notice on Government Notifications: </strong>
              Dates are subject to minor adjustments based on Government of Kerala Department of General Education notifications.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
