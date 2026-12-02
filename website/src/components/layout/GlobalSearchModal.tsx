"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  X,
  Newspaper,
  FileText,
  Users,
  Calendar,
  Award,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { API_BASE } from "@/lib/api";

interface SearchResultItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  href: string;
}

export default function GlobalSearchModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<SearchResultItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || loaded) return;
    fetch(`${API_BASE}/public/site-data`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) return;
        const collected: SearchResultItem[] = [];

        (data.news || []).forEach((n: Record<string, unknown>, idx: number) => {
          collected.push({
            id: `news-${String(n._id || idx)}`,
            title: String(n.title || ""),
            subtitle: String(n.summary || n.date || ""),
            category: "News & Notices",
            href: "/news-events",
          });
        });

        (data.resources || []).forEach((r: Record<string, unknown>, idx: number) => {
          collected.push({
            id: `res-${String(r._id || idx)}`,
            title: String(r.title || ""),
            subtitle: `${String(r.category || "Resource")} • ${String(r.classLevel || "")} (${String(r.year || "")})`,
            category: "Downloads & Papers",
            href:
              r.category === "Question Paper"
                ? "/resources/previous-papers"
                : "/resources/downloads",
          });
        });

        (data.faculty || []).forEach((f: Record<string, unknown>, idx: number) => {
          collected.push({
            id: `fac-${String(f._id || idx)}`,
            title: String(f.name || ""),
            subtitle: `${String(f.designation || "")} • ${String(f.department || "")}`,
            category: "Faculty",
            href:
              f.wing === "HS"
                ? "/academics/high-school/faculties"
                : "/academics/higher-secondary/faculties",
          });
        });

        (data.calendar || []).forEach((c: Record<string, unknown>, idx: number) => {
          collected.push({
            id: `cal-${String(c._id || idx)}`,
            title: String(c.title || ""),
            subtitle: `${String(c.date || "")} • ${String(c.category || "")}`,
            category: "Academic Calendar",
            href: "/academics/calendar",
          });
        });

        (data.scholarships || []).forEach((s: Record<string, unknown>, idx: number) => {
          collected.push({
            id: `sch-${String(s._id || idx)}`,
            title: String(s.title || ""),
            subtitle: String(s.amount || s.eligibility || ""),
            category: "Scholarships",
            href: "/academics/scholarships",
          });
        });

        (data.clubs || []).forEach((cl: Record<string, unknown>, idx: number) => {
          collected.push({
            id: `club-${String(cl._id || idx)}`,
            title: String(cl.name || ""),
            subtitle: String(cl.coordinator || cl.description || ""),
            category: "Student Clubs",
            href: "/campus-life/co-curriculars",
          });
        });

        setItems(collected);
        setLoaded(true);
      })
      .catch(() => {});
  }, [open, loaded]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 8);
    return items
      .filter(
        (item) =>
          String(item.title || "").toLowerCase().includes(q) ||
          String(item.subtitle || "").toLowerCase().includes(q) ||
          String(item.category || "").toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [items, query]);

  if (!open) return null;

  const getIcon = (cat: string) => {
    if (cat.includes("News")) return Newspaper;
    if (cat.includes("Downloads")) return FileText;
    if (cat.includes("Faculty")) return Users;
    if (cat.includes("Calendar")) return Calendar;
    if (cat.includes("Scholarships")) return Award;
    return Sparkles;
  };

  return (
    <div
      className="fixed inset-0 z-[70] bg-slate-950/70 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200">
          <Search className="w-5 h-5 text-[#064E3B] flex-shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search news, question papers, faculty, calendar, scholarships..."
            className="flex-1 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-slate-100">
          {results.length === 0 ? (
            <div className="py-12 text-center text-xs text-slate-400">
              No matching results found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((item) => {
              const Icon = getIcon(item.category);
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={onClose}
                  className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-emerald-50/60 transition-colors group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#064E3B] flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-bold text-slate-900 truncate group-hover:text-[#064E3B]">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">
                        <span className="font-semibold text-emerald-700">
                          {item.category}
                        </span>{" "}
                        • {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#064E3B] flex-shrink-0" />
                </Link>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

