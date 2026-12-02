import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  FlaskConical,
  Laptop,
  TrendingUp,
  BookOpen,
  CheckCircle2,
  Users,
  Award,
  ArrowRight,
  ShieldCheck
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { ACADEMIC_STREAMS } from "@/data/schoolData";
import { HIGHER_SECONDARY_FACULTY } from "@/data/schoolExtendedData";

export const metadata: Metadata = {
  title: "Higher Secondary Section (Classes 11 & 12) | P.P.M.H.S.S. Kottukkara",
  description:
    "Explore DHSE Kerala Higher Secondary streams at P.P.M.H.S.S. Kottukkara (School Code: 18083). Science (PCMB), Computer Science (PCMC), Commerce & Humanities.",
};

export default function HigherSecondaryPage() {
  const hseLabs = [
    {
      title: "Advanced Physics Laboratory",
      stream: "Science / PCMB & PCMC",
      description: "Equipped with precision optical benches, spectrometers, travelling microscopes, resonance columns, and electronic circuit boards.",
      image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
      features: ["Spectrometers & Prisms", "Digital Galvanometers", "Individual Test Benches"]
    },
    {
      title: "Chemistry Research & Volumetric Lab",
      stream: "Science / PCMB & PCMC",
      description: "State-of-the-art laboratory with acid-resistant ceramic tops, fume exhaust chambers, sensitive digital balances, and distillation apparatus.",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
      features: ["Fume Extraction System", "Volumetric Titration Stations", "Centrifuge & Heating Baths"]
    },
    {
      title: "Botany & Zoology Biology Lab",
      stream: "Science / PCMB",
      description: "Binocular research microscopes, extensive anatomical museum specimens, permanent histopathology slides, and micro-dissection tools.",
      image: "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=800&q=80",
      features: ["High-Magnification Microscopes", "Preserved Specimen Museum", "Dissection Kits"]
    },
    {
      title: "High-Tech Computer Science Lab",
      stream: "Computer Science / PCMC",
      description: "Networked high-speed core workstations running Ubuntu Linux and Windows with dedicated Python, C++, MySQL, and Web Technologies development stacks.",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
      features: ["100+ Network Terminals", "Gigabit Fiber Optical LAN", "UPS Power Backup (10 KVA)"]
    },
    {
      title: "Computerized Accounting & Commerce Lab",
      stream: "Commerce with CA",
      description: "Practical accounting workspace running certified business software (TallyPrime, GNU Khata) for GST filing, invoicing, and balance sheet preparation.",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
      features: ["TallyPrime Multi-User License", "GST & Taxation Training", "Financial Modeling"]
    },
    {
      title: "Social Research & Humanities Reference Wing",
      stream: "Humanities & Sociology",
      description: "Dedicated archival library housing historical maps, gazetteers, constitution volumes, and audio-visual archives for model parliament simulation.",
      image: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=800&q=80",
      features: ["Historical Gazetteers & Cartography", "Model Parliament Chamber", "Civil Services Reference"]
    }
  ];

  const streamIcons: Record<string, React.ReactNode> = {
    science: <FlaskConical className="w-5 h-5 text-emerald-700" />,
    "computer-science": <Laptop className="w-5 h-5 text-teal-700" />,
    commerce: <TrendingUp className="w-5 h-5 text-amber-700" />,
    "humanities-sociology": <BookOpen className="w-5 h-5 text-emerald-800" />,
  };

  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        title="Higher Secondary Section"
        highlightedText="(DHSE Kerala • Code: 18083)"
        subtitle="Upgraded in 2000 under the Directorate of Higher Secondary Education, our higher secondary wing delivers rigorous pre-university coaching across 4 specialized streams."
        breadcrumbs={[
          { label: "Academics", href: "/academics" },
          { label: "Higher Secondary" }
        ]}
      />

      {/* Stream Combinations Grid */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 uppercase tracking-wider">
              Academic Streams
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3">
              Higher Secondary Stream Programs
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Comprehensive curriculums with entrance-integrated coaching for NEET, JEE, KEAM, CA Foundation, and CUET.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {ACADEMIC_STREAMS.filter((s) => s.level === "Higher Secondary").map((stream, sIdx) => (
              <div
                key={stream.id}
                className={`group rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-sm hover:border-emerald-400 hover:shadow-xl transition-all duration-300 flex-col justify-between ${
                  sIdx >= 2 ? "hidden md:flex" : "flex"
                }`}
              >
                <div>
                  {/* High Quality Stream Image Banner */}
                  <div className="relative w-full h-48 sm:h-56 overflow-hidden bg-slate-100">
                    <Image
                      src={stream.image}
                      alt={stream.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

                    {/* Floating Stream Badges */}
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[#064E3B] border border-white/80 shadow-xs">
                        DHSE Kerala
                      </span>
                      <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-amber-300 border border-white/10">
                        {stream.code}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                      <span className="px-3 py-1 rounded-full bg-slate-950/70 backdrop-blur-md font-semibold border border-white/10">
                        {stream.intakeCapacity}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-emerald-600/90 backdrop-blur-md font-bold text-[11px]">
                        Classes 11 & 12
                      </span>
                    </div>
                  </div>

                  {/* Card Body Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-2.5">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#064E3B] border border-emerald-100 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                        {streamIcons[stream.id]}
                      </div>
                      <h3 className="text-xl font-black text-slate-900 group-hover:text-[#064E3B] transition-colors leading-tight">
                        {stream.name}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                      {stream.description}
                    </p>

                    {/* Core Subjects Badges */}
                    <div className="space-y-1.5 mb-4">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        Core Subjects
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {stream.subjects.slice(0, 4).map((s, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-900 border border-emerald-200/70"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Career Pathway Highlight */}
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-600 flex items-start gap-2">
                      <span className="font-bold text-slate-800 flex-shrink-0">Career Focus:</span>
                      <span className="text-slate-600">{stream.careerProspects.slice(0, 2).join(", ")}</span>
                    </div>
                  </div>
                </div>

                {/* Footer with Single Window badge & CTA */}
                <div className="px-6 pb-6 pt-0">
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      DHSE Single Window
                    </span>
                    <Link
                      href="/admissions"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-[#064E3B] hover:bg-emerald-700 text-white shadow-xs transition-all hover:scale-102"
                    >
                      <span>Admission Criteria</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stream-Specific Laboratory Infrastructure */}
      <section id="facilities" className="py-16 bg-white border-t border-slate-200 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 uppercase tracking-wider">
              Specialized Infrastructure
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3">
              Stream-Specific Labs & Research Centers
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              High-standard experimental facilities adhering strictly to Higher Secondary Directorate laboratory protocols.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hseLabs.map((lab, idx) => (
              <div
                key={idx}
                className={`rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden hover:border-emerald-300 hover:bg-white hover:shadow-md transition-all flex-col justify-between ${
                  idx >= 2 ? "hidden md:flex" : "flex"
                }`}
              >
                <div>
                  <div className="relative w-full h-44 overflow-hidden bg-slate-200">
                    <Image
                      src={lab.image}
                      alt={lab.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-2 left-2">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-900/80 text-white backdrop-blur-md">
                        {lab.stream}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-base font-bold text-slate-900">{lab.title}</h3>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {lab.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Higher Secondary Teaching Staff (Faculties) */}
      <section id="faculties" className="py-16 bg-[#F8FAFC] border-t border-slate-200 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 uppercase tracking-wider">
              Post-Graduate Mentors
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-2">
              Higher Secondary Faculty Roster
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Qualified Higher Secondary School Teachers (HSST) with Master&apos;s degrees, Ph.D.s, and State Eligibility Test (SET/NET) qualifications.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HIGHER_SECONDARY_FACULTY.map((f) => (
              <div
                key={f.id}
                className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-emerald-300 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative w-full h-44 rounded-xl overflow-hidden bg-slate-200 mb-4">
                    <Image
                      src={f.image}
                      alt={f.name}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-[#064E3B]">
                    {f.department}
                  </span>
                  <h4 className="text-base font-bold text-slate-900 mt-2 leading-snug">
                    {f.name}
                  </h4>
                  <p className="text-xs font-medium text-emerald-800 mt-0.5">
                    {f.designation}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1">
                    {f.qualification}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 text-[10px] text-slate-400 font-mono">
                  {f.experienceYears}+ Years HSE Teaching Experience
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

