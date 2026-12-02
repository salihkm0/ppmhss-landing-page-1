import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  School,
  GraduationCap,
  Calendar,
  BookOpen,
  Award,
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Academic Programs & Wings | P.P.M.H.S.S. Kottukkara",
  description:
    "Explore academic programs at P.P.M.H.S.S. Kottukkara: High School, Higher Secondary streams (Science, CS, Commerce, Humanities), Academic Calendar, Curriculum, and Scholarships.",
};

export default function AcademicsHubPage() {
  const academicSections = [
    {
      title: "High School Section (Classes 8–10)",
      subtitle: "3.1 KBPE State Board",
      description: "State-recognized secondary education with 40+ divisions, smart IT classrooms, secondary science labs, and comprehensive foundational mentorship.",
      href: "/academics/high-school",
      badge: "High School",
      icon: School,
      image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Higher Secondary (Classes 11 & 12)",
      subtitle: "3.2 DHSE Kerala (Code: 18083)",
      description: "Pre-university streams in Science (PCMB), Computer Science (PCMC), Commerce with CA, and Humanities with integrated NEET/JEE coaching.",
      href: "/academics/higher-secondary",
      badge: "Higher Secondary",
      icon: GraduationCap,
      image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Academic Calendars & Term Dates",
      subtitle: "3.3 Working Days & Exam Timelines",
      description: "Downloadable PDF calendars for 2025–2026, terminal exam dates (Onam, Christmas, Model), public holidays, and parent-teacher conference schedules.",
      href: "/academics/calendar",
      badge: "Calendar",
      icon: Calendar,
      image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Curriculum & Syllabus",
      subtitle: "3.4 Class-wise Documents",
      description: "Detailed SCERT and DHSE curriculum learning outcomes, class-wise downloadable syllabus PDFs for Classes 8 to 12, and academic clubs overview.",
      href: "/academics/curriculum",
      badge: "Syllabus",
      icon: BookOpen,
      image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Scholarships & Financial Aid",
      subtitle: "3.5 Student Support",
      description: "Government scholarships (NMMS, Post-Matric, Vidyakiranam) and school-sponsored alumni merit endowments ensuring accessible education for all.",
      href: "/academics/scholarships",
      badge: "Scholarships",
      icon: Award,
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        title="Academic Excellence &"
        highlightedText="Curricular Wings"
        subtitle="Empowering over 4,500 scholars across High School and Higher Secondary. Fostering rigorous inquiry, moral character, and lifelong learning since 1976."
        breadcrumbs={[{ label: "Academics" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 uppercase tracking-wider">
              Educational Wings
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3">
              Explore Academics at Kottukkara
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Select an academic section to view facilities, faculty rosters, timetables, syllabus downloads, and scholarship options.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {academicSections.map((sec, idx) => {
              const Icon = sec.icon;
              return (
                <Link
                  key={idx}
                  href={sec.href}
                  className={`group rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-xs hover:border-emerald-400 hover:shadow-xl transition-all duration-300 flex-col justify-between ${
                    idx >= 3 ? "hidden md:flex" : "flex"
                  }`}
                >
                  <div>
                    <div className="relative w-full h-44 overflow-hidden bg-slate-100">
                      <Image
                        src={sec.image}
                        alt={sec.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                      <div className="absolute top-3 left-3">
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white border border-white/10">
                          {sec.badge}
                        </span>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#064E3B] border border-emerald-100 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider">
                          {sec.subtitle}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#064E3B] transition-colors leading-snug">
                        {sec.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                        {sec.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-5 pt-0">
                    <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#064E3B]">
                      <span>Explore Section</span>
                      <div className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        <span>View</span>
                        <ArrowRight className="w-4 h-4" />
                      </div>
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
