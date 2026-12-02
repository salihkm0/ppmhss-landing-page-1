import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Compass,
  Target,
  Sparkles,
  ShieldCheck,
  HeartHandshake,
  Lightbulb,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { SCHOOL_INFO, MISSION_PILLARS, VISION_IMPERATIVES } from "@/data/schoolData";

export const metadata: Metadata = {
  title: "Vision & Mission | P.P.M.H.S.S. Kottukkara",
  description:
    "Explore the vision, mission, core values, and educational philosophy guiding P.P.M.H.S.S. Kottukkara (Estd. 1976).",
};

export default function VisionMissionPage() {
  const pillarIcons: Record<string, React.ReactNode> = {
    ShieldCheck: <ShieldCheck className="w-6 h-6 text-emerald-700" />,
    Compass: <Compass className="w-6 h-6 text-teal-700" />,
    Lightbulb: <Lightbulb className="w-6 h-6 text-amber-600" />,
    HeartHandshake: <HeartHandshake className="w-6 h-6 text-emerald-800" />,
  };

  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        title="Vision, Mission &"
        highlightedText="Core Philosophy"
        subtitle="Since 1976, P.P.M.H.S.S. Kottukkara has balanced rigorous academic preparation with steadfast moral grounding, preparing enlightened, compassionate global citizens."
        breadcrumbs={[
          { label: "Institute", href: "/about" },
          { label: "Vision & Mission" }
        ]}
      />

      {/* Vision & Mission Core Statements */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Vision Statement Box */}
            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm relative overflow-hidden">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#064E3B] border border-emerald-200 flex items-center justify-center mb-5">
                <Compass className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                Strategic Direction
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1 mb-4">
                Our Vision Statement
              </h2>
              <blockquote className="text-base sm:text-lg text-slate-700 leading-relaxed font-medium italic border-l-4 border-emerald-500 pl-4 bg-emerald-50/50 py-3 rounded-r-xl">
                &quot;{SCHOOL_INFO.vision}&quot;
              </blockquote>
              <div className="mt-6 space-y-3 pt-6 border-t border-slate-100">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Vision Priorities
                </h4>
                {VISION_IMPERATIVES.map((v, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-800">{v.title}: </strong>
                      {v.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mission Statement Box */}
            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm relative overflow-hidden">
              <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-800 border border-teal-200 flex items-center justify-center mb-5">
                <Target className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal-800">
                Institutional Mandate
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1 mb-4">
                Our Mission Statement
              </h2>
              <blockquote className="text-base sm:text-lg text-slate-700 leading-relaxed font-medium italic border-l-4 border-teal-500 pl-4 bg-teal-50/50 py-3 rounded-r-xl">
                &quot;{SCHOOL_INFO.mission}&quot;
              </blockquote>
              <div className="mt-6 space-y-3 pt-6 border-t border-slate-100">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Motto & Ethos
                </h4>
                <div className="p-4 rounded-2xl bg-slate-900 text-white flex items-center justify-between gap-4">
                  <div>
                    <span className="text-xs text-amber-300 font-semibold block">Institutional Motto</span>
                    <span className="text-xl font-bold font-arabic mt-1 block" dir="rtl">العلم نور</span>
                    <span className="text-xs text-slate-300 mt-0.5 block">{SCHOOL_INFO.mottoEnglish}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 block">Established</span>
                    <span className="text-lg font-bold text-emerald-400">1976</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Core Pillars of Educational Philosophy */}
      <section className="py-16 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 uppercase tracking-wider">
              Educational Philosophy
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3">
              The Four Pillars of Learning at Kottukkara
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Our holistic pedagogical framework balances moral consciousness, aptitude discovery, critical curiosity, and social inclusivity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {MISSION_PILLARS.map((p) => (
              <div
                key={p.number}
                className="p-6 rounded-3xl bg-slate-50 border border-slate-200 hover:border-emerald-300 hover:bg-white hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black text-slate-300 font-mono">
                      {p.number}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center shadow-2xs">
                      {pillarIcons[p.icon]}
                    </div>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    {p.title}
                  </h3>
                  <p className="text-xs font-semibold text-emerald-700 mt-0.5">
                    {p.subtitle}
                  </p>
                  <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                    {p.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold bg-[#064E3B] text-white hover:bg-emerald-800 transition-colors shadow-xs"
            >
              <span>Explore 50-Year Heritage & Founding History</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

