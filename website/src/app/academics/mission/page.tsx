import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  Target,
  ShieldCheck,
  Compass,
  Lightbulb,
  HeartHandshake,
  CheckCircle2,
  ChevronRight,
  ArrowRight,
  Quote,
  Sparkles
} from "lucide-react";
import AcademicsSubnav from "@/components/ui/AcademicsSubnav";
import { MISSION_PILLARS, SCHOOL_INFO } from "@/data/schoolData";

export const metadata: Metadata = {
  title: "Our Mission & 4 Core Pillars | P.P.M.H.S.S. Kottukkara",
  description:
    "Explore the official mission statement and four core educational pillars of P.P.M.H.S.S. Kottukkara: Value-based education, aptitude discovery, critical thinking, and inclusivity.",
};

export default function MissionPage() {
  const pillarIcons: Record<string, React.ReactNode> = {
    ShieldCheck: <ShieldCheck className="w-7 h-7 text-[#064E3B]" />,
    Compass: <Compass className="w-7 h-7 text-[#064E3B]" />,
    Lightbulb: <Lightbulb className="w-7 h-7 text-[#064E3B]" />,
    HeartHandshake: <HeartHandshake className="w-7 h-7 text-[#064E3B]" />,
  };

  const pillarDetails = [
    {
      title: "Value-Based Education",
      practices: [
        "Daily moral reflections and ethics assemblies",
        "Civic empathy and active community engagement",
        "Honesty, dignity, and personal accountability as core metrics",
        "Cultural sensitivity rooted in universal human compassion",
      ],
      quote: "Intellect without character produces pride; intellect guided by ethics produces leaders.",
    },
    {
      title: "Aptitude Discovery",
      practices: [
        "Comprehensive talent diagnostic screenings in Classes 8 & 11",
        "Personalized career counseling & entrance test mentoring",
        "Diverse club ecosystems spanning science, coding, arts & sports",
        "Individual student portfolios and mentoring parent-teacher interactions",
      ],
      quote: "Every child possesses a spark of genius; our duty is to fan it into a flame.",
    },
    {
      title: "Creative & Critical Thinking",
      practices: [
        "Inquiry-driven science and mathematics laboratories",
        "Model United Nations, debates, and public speaking circles",
        "Hands-on coding, computational logic, and robotics hackathons",
        "Projects addressing real-world local environmental & social challenges",
      ],
      quote: "Education is not memorizing facts; it is training the mind to think boldly.",
    },
    {
      title: "Inclusive & Harmonious Atmosphere",
      practices: [
        "Zero discrimination across communities, faiths, or economic tiers",
        "Robust gender equity with over 50% female student leadership",
        "Comprehensive fee concessions and textbook assistance endowments",
        "A peaceful, supportive school environment where every student belongs",
      ],
      quote: "In the garden of knowledge, every blossom has equal right to sunlight.",
    },
  ];

  return (
    <div className="bg-[#F8FAFC]">
      {/* Header Banner with Cinematic Campus Photo Background */}
      <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=2000&q=85"
            alt="P.P.M.H.S.S. Mission"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#021812] via-[#043324]/88 to-[#021812]/80" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.25),transparent_70%)]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-slate-300 mb-4">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-400">Academics</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-amber-300 font-semibold">Our Mission</span>
          </nav>

          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-white/10 text-amber-300 border border-white/15">
              <Target className="w-3.5 h-3.5" />
              Foundational Charter
            </span>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight">
              Our Educational Mission
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              Guiding 4,500+ young minds through ethical integrity, potential realization, analytical thought, and radical communal harmony.
            </p>
          </div>
        </div>
      </section>

      {/* Shared Academics Navigation Bar */}
      <AcademicsSubnav />

      {/* Main Mission Statement Card */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-white border border-slate-200 shadow-md relative overflow-hidden">
            <div className="max-w-4xl space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-800 border border-slate-200">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                The P.P.M.H.S.S. Mission Statement
              </span>

              <blockquote className="text-2xl sm:text-3xl font-extrabold text-[#064E3B] leading-snug">
                &ldquo;{SCHOOL_INFO.mission}&rdquo;
              </blockquote>

              <p className="text-sm text-slate-600 leading-relaxed">
                Formulated during the inception of the Nediyiruppu Muslim Educational Association and upheld with dedication for 50 years, this mission guides our pedagogy and mentoring practices every day.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The 4 Core Pillars Breakdown */}
      <section className="py-12 pb-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-200 text-slate-800 border border-slate-300">
              <Target className="w-3.5 h-3.5 text-[#064E3B]" />
              Four Foundational Pillars
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#064E3B] tracking-tight">
              Translating Our Mission into Daily Practice
            </h2>
            <p className="text-sm text-slate-600">
              How our faculty operationalizes these four tenets across all 71+ class divisions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {MISSION_PILLARS.map((pillar, idx) => {
              const details = pillarDetails[idx];

              return (
                <div
                  key={pillar.number}
                  className="rounded-3xl bg-white border border-slate-200 p-7 sm:p-8 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center">
                        {pillarIcons[pillar.icon]}
                      </div>
                      <span className="text-2xl font-black text-slate-300">
                        {pillar.number}
                      </span>
                    </div>

                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {pillar.subtitle}
                    </span>
                    <h3 className="text-2xl font-black text-[#064E3B] mt-1 mb-3">
                      {pillar.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed mb-6">
                      {pillar.description}
                    </p>

                    {/* Practices Checklist */}
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 mb-6">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Campus Implementation
                      </p>
                      {details.practices.map((practice) => (
                        <div
                          key={practice}
                          className="flex items-start gap-2.5 text-xs text-slate-700 font-medium"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#064E3B] flex-shrink-0 mt-0.5" />
                          <span>{practice}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pillar Quote */}
                  <div className="pt-4 border-t border-slate-100">
                    <p className="text-xs text-slate-700 font-medium italic flex items-start gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
                      <Quote className="w-4 h-4 text-slate-400 flex-shrink-0" />
                      <span>&ldquo;{details.quote}&rdquo;</span>
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Navigation to Vision CTA */}
      <section className="py-14 bg-[#064E3B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-2xl font-black">
              Explore Our Institutional Vision
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Discover how our vision aims to democratize excellence and catalyze regional development for the next 50 years.
            </p>
          </div>
          <Link
            href="/academics/vision"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold bg-amber-400 hover:bg-amber-300 text-slate-950 transition-colors shadow-md whitespace-nowrap"
          >
            <span>Read Our Vision</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
