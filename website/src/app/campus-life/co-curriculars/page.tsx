import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Sparkles,
  Trophy,
  Users,
  HeartHandshake,
  ShieldCheck,
  FlaskConical,
  BookOpen,
  Sprout,
  ArrowRight,
  Music,
  CheckCircle2
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { SCHOOL_CLUBS, SPORTS_DISCIPLINES } from "@/data/schoolExtendedData";

export const metadata: Metadata = {
  title: "Co-Curriculars, Arts & Clubs | P.P.M.H.S.S. Kottukkara",
  description:
    "Explore student co-curricular opportunities: Kerala School Kalolsavam cultural arts, student clubs (NSS, SPC, Eco, Science), and athletic sports teams.",
};

export default function CoCurricularsPage() {
  const artsPrograms = [
    {
      title: "Kerala School Kalolsavam Disciplines",
      description: "Our troupes are recognized champions at Sub-District and Revenue District Kalolsavams across classic genres.",
      events: ["Oppana (Girls)", "Daffmuttu & Kolkali", "Mappilappattu", "Arabic & Urdu Recitation", "Classical Malayalam Drama"],
      instructor: "Janab Abdul Gafoor & Cultural Mentor Team",
      image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Fine Arts, Calligraphy & Design Circle",
      description: "Nurturing creative visual talents in painting, pencil sketching, water coloring, and authentic Arabic calligraphy.",
      events: ["Arabic Calligraphy Exhibition", "Water Color & Oil Painting", "Clay Modeling", "Poster & Digital Cartooning"],
      instructor: "Sri. K.V. Sudheesh (Art Mentor)",
      image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <div className="bg-white">
      <PageHero
        title="Co-Curriculars, Arts &"
        highlightedText="Student Clubs"
        subtitle="Cultivating talent, civic empathy, and physical resilience. From Kalolsavam stage performances to cadet parades and athletic championships, our students shine across all spheres."
        breadcrumbs={[
          { label: "Campus Life", href: "/campus-life" },
          { label: "Co-Curriculars" }
        ]}
      />

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Section 1: Cultural Arts Programs */}
          <div>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 uppercase tracking-wider">
                Cultural Heritage
              </span>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight mt-2">
                Arts, Music & Dramatic Performances
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Preserving regional art traditions alongside modern dramatic expressions.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {artsPrograms.map((art, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs hover:border-emerald-300 transition-all flex flex-col justify-between"
                >
                  <div className="relative w-full h-56 overflow-hidden bg-slate-100">
                    <Image
                      src={art.image}
                      alt={art.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-slate-900">{art.title}</h3>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {art.description}
                    </p>
                    <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                      {art.events.slice(0, 3).map((ev, eIdx) => (
                        <span
                          key={eIdx}
                          className="text-xs font-medium px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-100"
                        >
                          {ev}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: Student Clubs & Youth Wings */}
          <div>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold text-teal-800 bg-teal-50 px-3.5 py-1.5 rounded-full border border-teal-200 uppercase tracking-wider">
                Leadership & Service
              </span>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight mt-2">
                Active Student Clubs & Youth Wings
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Building civic character, disaster response capabilities, and environmental consciousness.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SCHOOL_CLUBS.map((club, idx) => (
                <div
                  key={club.id || idx}
                  className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  {club.image && (
                    <div className="relative w-full h-44 bg-slate-100 overflow-hidden">
                      <Image
                        src={club.image}
                        alt={club.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full bg-white/95 text-slate-800 shadow-xs backdrop-blur-xs">
                        {club.membersCount}
                      </span>
                    </div>
                  )}

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      {!club.image && (
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                            {club.membersCount}
                          </span>
                        </div>
                      )}

                      <h3 className="text-base font-bold text-slate-900 leading-snug">
                        {club.name}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                        {club.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                      {club.activities.slice(0, 2).map((act, aIdx) => (
                        <span
                          key={aIdx}
                          className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600"
                        >
                          {act}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: Physical Education & Sports Teams */}
          <div>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold text-amber-800 bg-amber-50 px-3.5 py-1.5 rounded-full border border-amber-200 uppercase tracking-wider">
                Athletic Arena
              </span>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight mt-2">
                Sports Programs & Coaching
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Trained by NIS-qualified physical education coaches on our outdoor sports grounds.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SPORTS_DISCIPLINES.map((sport, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs hover:border-amber-300 hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  {sport.image && (
                    <div className="relative w-full h-44 bg-slate-100 overflow-hidden">
                      <Image
                        src={sport.image}
                        alt={sport.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 text-xs font-black px-2.5 py-1 rounded-full bg-white/95 text-amber-600 font-mono shadow-xs">
                        0{idx + 1}
                      </span>
                    </div>
                  )}

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      {!sport.image && (
                        <span className="text-2xl font-black text-amber-500 font-mono">0{idx + 1}</span>
                      )}
                      <h3 className="text-lg font-bold text-slate-900">{sport.name}</h3>
                      <p className="text-xs font-semibold text-emerald-800 mt-0.5">Coach: {sport.coach}</p>
                      <p className="text-xs text-slate-600 mt-2.5 leading-relaxed">
                        <strong className="text-slate-700">Facilities: </strong>
                        {sport.facilities}
                      </p>
                    </div>
                    <div className="mt-4 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                      <strong>Recent Glory: </strong>{sport.achievements}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

