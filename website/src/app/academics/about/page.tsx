import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  GraduationCap,
  FlaskConical,
  Laptop,
  TrendingUp,
  BookOpen,
  School,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Award,
  ChevronRight
} from "lucide-react";
import AcademicsSubnav from "@/components/ui/AcademicsSubnav";
import PageHero from "@/components/ui/PageHero";
import { ACADEMIC_STREAMS } from "@/data/schoolData";

export const metadata: Metadata = {
  title: "About Academics & Streams | P.P.M.H.S.S. Kottukkara",
  description:
    "Comprehensive breakdown of High School (KBPE) and Higher Secondary (DHSE Kerala) programs in Science, Computer Science, Commerce, and Humanities at P.P.M.H.S.S. Kottukkara.",
};

export default function AboutAcademicsPage() {
  const streamIcons: Record<string, React.ReactNode> = {
    science: <FlaskConical className="w-6 h-6 text-[#064E3B]" />,
    "computer-science": <Laptop className="w-6 h-6 text-[#064E3B]" />,
    commerce: <TrendingUp className="w-6 h-6 text-[#064E3B]" />,
    "humanities-sociology": <BookOpen className="w-6 h-6 text-[#064E3B]" />,
    "high-school": <School className="w-6 h-6 text-[#064E3B]" />,
  };

  const clubs = [
    {
      name: "National Cadet Corps (NCC)",
      description: "Instills military discipline, leadership, adventure training, and national integration.",
      badge: "Defense & Leadership",
    },
    {
      name: "National Service Scheme (NSS)",
      description: "Dedicated to community service, environmental afforestation, health camps, and social awareness.",
      badge: "Social Service",
    },
    {
      name: "Student Police Cadet (SPC)",
      description: "Fosters civic responsibility, law literacy, crime prevention, and community policing awareness.",
      badge: "Civic Honor",
    },
    {
      name: "Science & Innovation Club",
      description: "Prepares students for Children's Science Congress, research fairs, and model innovation projects.",
      badge: "STEM Research",
    },
    {
      name: "IT & Coding Society",
      description: "Fosters programming fluency in Python, C++, web design, and open-source computing.",
      badge: "Technology",
    },
    {
      name: "Arts & Literary Circle",
      description: "Nurtures creative writing, Arabic & Malayalam calligraphy, elocution, and stage arts for Kalolsavam.",
      badge: "Arts & Culture",
    },
  ];

  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        title="Academic Curricula &"
        highlightedText="Streams"
        subtitle="Offering secondary and higher secondary education aligned with Kerala KBPE and DHSE standards, preparing students for premier national universities."
        badge="State Board Accreditations"
        breadcrumbs={[
          { label: "Academics", href: "/academics" },
          { label: "Curricula & Streams" }
        ]}
      />

      {/* Shared Academics Navigation Bar */}
      <AcademicsSubnav />

      {/* Detailed Streams Section with Dummy Images */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-200 text-slate-800 border border-slate-300">
              <Award className="w-3.5 h-3.5 text-[#064E3B]" />
              Comprehensive Streams
            </span>
            <h2 className="text-3xl font-extrabold text-[#064E3B] tracking-tight mt-2">
              Higher Secondary & Secondary Offerings
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Select any program below to explore subjects, laboratory highlights, and career trajectories.
            </p>
          </div>

          <div className="space-y-8">
            {ACADEMIC_STREAMS.map((stream) => (
              <div
                key={stream.id}
                id={stream.id}
                className="scroll-mt-28 rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
                  {/* Left Column: Stream Dummy Photo (4 cols) */}
                  <div className="lg:col-span-4 relative h-64 lg:h-auto min-h-[240px] bg-slate-100 border-b lg:border-b-0 lg:border-r border-slate-100">
                    <Image
                      src={stream.image}
                      alt={stream.name}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent lg:hidden" />
                    <div className="absolute bottom-3 left-3 text-white text-xs font-mono font-medium lg:hidden">
                      {stream.code} • {stream.intakeCapacity}
                    </div>
                  </div>

                  {/* Right Column: Title, Description, Subjects, Careers (8 cols) */}
                  <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          {stream.level} • {stream.code}
                        </span>
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-[#064E3B] hidden lg:inline-block">
                          {stream.intakeCapacity}
                        </span>
                      </div>

                      <h3 className="text-2xl font-black text-[#064E3B] mb-3">
                        {stream.name}
                      </h3>

                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
                        {stream.description}
                      </p>

                      {/* Subjects */}
                      <div className="mb-4">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                          Prescribed Subject Combinations
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {stream.subjects.map((sub) => (
                            <span
                              key={sub}
                              className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 text-slate-800 border border-slate-200"
                            >
                              {sub}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Key Highlights */}
                      <div className="space-y-1.5">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                          Distinctive Highlights
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {stream.features.map((feat) => (
                            <div
                              key={feat}
                              className="flex items-center gap-2 text-xs font-medium text-slate-700"
                            >
                              <CheckCircle2 className="w-4 h-4 text-[#064E3B] flex-shrink-0" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="text-xs text-slate-500">
                        <span className="font-semibold text-slate-700">Career Trajectories: </span>
                        <span>{stream.careerProspects.slice(0, 2).join(", ")}</span>
                      </div>
                      <Link
                        href={`/contact?stream=${stream.id}#inquiry`}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-[#064E3B] hover:bg-[#047857] text-white transition-colors"
                      >
                        <span>Inquire About {stream.name.split(" ")[0]}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-amber-300" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Co-Curricular & Student Leadership Units */}
      <section className="py-16 bg-slate-100/70 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-200 text-slate-800 border border-slate-300">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              Beyond Textbooks
            </span>
            <h2 className="text-3xl font-extrabold text-[#064E3B] tracking-tight">
              Co-Curricular Clubs & Youth Wings
            </h2>
            <p className="text-sm text-slate-600">
              Developing civic consciousness, artistic talent, and leadership through active student organizations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clubs.map((club) => (
              <div
                key={club.name}
                className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-[#064E3B] border border-slate-200">
                      {club.badge}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#064E3B] mb-2">
                    {club.name}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {club.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-600 font-semibold">
                  <span>Open to all students</span>
                  <span>Active Wing</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Counseling Banner */}
      <section className="py-14 bg-[#064E3B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-2xl font-black">
              Career Counseling & Entrance Test Guidance
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Regular NEET, JEE, KEAM, CA-Foundation, and Civil Service guidance sessions conducted on campus.
            </p>
          </div>
          <Link
            href="/contact#inquiry"
            className="px-6 py-3 rounded-xl text-sm font-bold bg-amber-400 hover:bg-amber-300 text-slate-950 transition-colors shadow-md whitespace-nowrap"
          >
            Schedule Academic Visit
          </Link>
        </div>
      </section>
    </div>
  );
}
