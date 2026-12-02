import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  School,
  BookOpen,
  FlaskConical,
  Laptop,
  Library,
  Users,
  CheckCircle2,
  Award,
  ArrowRight
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { HIGH_SCHOOL_FACULTY } from "@/data/schoolExtendedData";

export const metadata: Metadata = {
  title: "High School Section (Classes 8–10) | P.P.M.H.S.S. Kottukkara",
  description:
    "Comprehensive secondary education under Kerala State Syllabus (KBPE). Explore High School facilities, science labs, smart classrooms, and teaching faculty.",
};

export default function HighSchoolPage() {
  const hsFacilities = [
    {
      title: "Hi-Tech Digital Classrooms",
      description: "Dedicated smart class divisions equipped with interactive digital panels, educational software, and audio systems.",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
      features: ["Interactive Whiteboards", "Broadband Internet", "Ergonomic Furniture"]
    },
    {
      title: "Secondary Science Laboratory",
      description: "Practical physics, chemistry, and biology experimental desks with safe reagents and student microscope sets.",
      image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
      features: ["Optical Benches & Prisms", "Chemical Reagent Stands", "Demonstration Bench"]
    },
    {
      title: "Junior Computer Suite",
      description: "Networked Linux terminals for High School IT curriculum, LibreOffice, scratch coding, and digital design.",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
      features: ["50+ Workstations", "KITE Victers Media", "Python & Scratch Learning"]
    },
    {
      title: "High School Reading Room",
      description: "Curated collection of children's literature, Malayalam novels, dictionaries, and competitive exam guides.",
      image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80",
      features: ["5,000+ Junior Volumes", "Periodicals & Newspapers", "Quiet Study Tables"]
    }
  ];

  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        title="High School Section"
        highlightedText="(Classes VIII to X)"
        subtitle="Affiliated with the Kerala Board of Public Examinations (KBPE), our High School section provides solid conceptual foundations, moral development, and holistic co-curricular opportunities."
        breadcrumbs={[
          { label: "Academics", href: "/academics" },
          { label: "High School" }
        ]}
      />

      {/* Overview Snapshot */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100">
              <span className="text-2xl sm:text-3xl font-black text-[#064E3B] font-mono">40+</span>
              <p className="text-xs font-bold text-slate-600 mt-1 uppercase">Class Divisions</p>
            </div>
            <div className="p-4 rounded-2xl bg-teal-50/60 border border-teal-100">
              <span className="text-2xl sm:text-3xl font-black text-teal-800 font-mono">KBPE</span>
              <p className="text-xs font-bold text-slate-600 mt-1 uppercase">State Syllabus</p>
            </div>
            <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-100">
              <span className="text-2xl sm:text-3xl font-black text-amber-700 font-mono">100%</span>
              <p className="text-xs font-bold text-slate-600 mt-1 uppercase">SSLC Pass Record</p>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100">
              <span className="text-2xl sm:text-3xl font-black text-emerald-700 font-mono">Mal / Eng</span>
              <p className="text-xs font-bold text-slate-600 mt-1 uppercase">Instruction Media</p>
            </div>
          </div>
        </div>
      </section>

      {/* High School Facilities */}
      <section id="facilities" className="py-16 sm:py-20 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 uppercase tracking-wider">
              Learning Infrastructure
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3">
              High School Academic Facilities
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Well-equipped classrooms, modern science laboratories, and digital learning suites crafted specifically for secondary scholars.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {hsFacilities.map((fac, idx) => (
              <div
                key={idx}
                className={`rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex-col ${
                  idx >= 2 ? "hidden md:flex" : "flex"
                }`}
              >
                <div className="relative w-full h-52 sm:h-60 overflow-hidden bg-slate-100">
                  <Image
                    src={fac.image}
                    alt={fac.title}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">{fac.title}</h3>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {fac.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* High School Teaching Staff (Faculties) */}
      <section id="faculties" className="py-16 bg-white border-t border-slate-200 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 uppercase tracking-wider">
                Our Educators
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-2">
                High School Faculty Roster
              </h2>
              <p className="text-sm text-slate-600 mt-1 max-w-2xl">
                Experienced state-approved educators committed to conceptual clarity, moral mentorship, and entrance coaching.
              </p>
            </div>
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-[#064E3B] text-white hover:bg-emerald-800 transition-colors shadow-xs"
            >
              <span>Enroll in High School</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HIGH_SCHOOL_FACULTY.map((f) => (
              <div
                key={f.id}
                className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-emerald-300 hover:bg-white hover:shadow-md transition-all duration-300 flex flex-col justify-between"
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
                <div className="mt-4 pt-3 border-t border-slate-200/60 text-[10px] text-slate-400 font-mono">
                  {f.experienceYears}+ Years Teaching Experience
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

