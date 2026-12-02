import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  FileText,
  HelpCircle,
  Calendar,
  Download,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Academic Resources & Downloads | P.P.M.H.S.S. Kottukkara",
  description:
    "Free academic resources repository: Previous board question papers, question banks, vacation worksheets, exam timetables, official circulars, and school application forms.",
};

export default function ResourcesHubPage() {
  const resourceCategories = [
    {
      title: "Previous Question Papers",
      subtitle: "5.1 Board & Model Exams",
      description: "Class 10 (SSLC) and Higher Secondary (Classes 11 & 12) examination papers with official valuation schemes and answer keys (2022–2025).",
      href: "/resources/previous-papers",
      icon: FileText,
      badge: "Classes 8–12",
      count: "50+ Papers"
    },
    {
      title: "Question Bank & Focus Area",
      subtitle: "5.2 Chapter Practice Sets",
      description: "SCERT Orukkam modules, chapter-wise numerical problem sets in Physics and Chemistry, and formula sheets curated by senior faculty.",
      href: "/resources/question-bank",
      icon: HelpCircle,
      badge: "Focus Modules",
      count: "30+ Sets"
    },
    {
      title: "Holiday Worksheets",
      subtitle: "5.3 Vacation Revision",
      description: "Structured vacation learning packages released during Summer vacation, Onam holidays, and Christmas breaks to maintain learning momentum.",
      href: "/resources/holiday-worksheets",
      icon: Calendar,
      badge: "Seasonal",
      count: "15+ Booklets"
    },
    {
      title: "Official Downloads & Forms",
      subtitle: "5.4 Circulars, Timetables & Forms",
      description: "Central repository of Government Orders (GOs), DHSE circulars, terminal exam timetables, transfer certificate requests, and bonafide forms.",
      href: "/resources/downloads",
      icon: Download,
      badge: "Essential",
      count: "25+ Documents"
    }
  ];

  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        title="Academic Resources &"
        highlightedText="Digital Downloads"
        subtitle="Access our open-access digital learning repository. Empowering students, parents, and teachers with board papers, question banks, worksheets, and official administrative forms."
        breadcrumbs={[{ label: "Resources" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 uppercase tracking-wider">
              Learning Repository
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3">
              Explore Resource Categories
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Select a section below to browse, search, and download curriculum-aligned materials.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {resourceCategories.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={idx}
                  href={cat.href}
                  className="group p-8 rounded-3xl bg-white border border-slate-200 shadow-xs hover:border-emerald-300 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#064E3B] border border-emerald-100 flex items-center justify-center group-hover:scale-105 transition-transform">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                        {cat.badge}
                      </span>
                    </div>

                    <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider">
                      {cat.subtitle}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 mt-1 group-hover:text-[#064E3B] transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#064E3B]">
                    <span>{cat.count} Available</span>
                    <div className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      <span>Access Category</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

