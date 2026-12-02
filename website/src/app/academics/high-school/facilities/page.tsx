import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "High School Facilities (Classes 8–10) | P.P.M.H.S.S. Kottukkara",
  description:
    "Explore High School learning infrastructure at P.P.M.H.S.S. Kottukkara: digital smart classrooms, secondary science laboratory, computer suite, and reading room.",
};

export default function HighSchoolFacilitiesPage() {
  const hsFacilities = [
    {
      title: "Hi-Tech Digital Classrooms",
      description:
        "Dedicated smart class divisions equipped with interactive digital panels, educational software, and audio systems.",
      image:
        "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Secondary Science Laboratory",
      description:
        "Practical physics, chemistry, and biology experimental desks with safe reagents and student microscope sets.",
      image:
        "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Junior Computer Suite",
      description:
        "Networked Linux terminals for High School IT curriculum, LibreOffice, scratch coding, and digital design.",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "High School Reading Room",
      description:
        "Curated collection of children's literature, Malayalam novels, dictionaries, and competitive exam guides.",
      image:
        "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        title="High School"
        highlightedText="Facilities"
        subtitle="Well-equipped smart classrooms, modern science laboratories, and digital learning suites crafted specifically for Classes 8 to 10."
        breadcrumbs={[
          { label: "Academics", href: "/academics" },
          { label: "High School", href: "/academics/high-school" },
          { label: "Facilities" },
        ]}
      />

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 uppercase tracking-wider">
                Learning Infrastructure
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3">
                High School Academic Facilities
              </h2>
            </div>
            <Link
              href="/academics/high-school/faculties"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-[#064E3B] text-white hover:bg-emerald-700 transition-colors self-start sm:self-auto"
            >
              <span>View High School Faculties</span>
              <ArrowRight className="w-4 h-4 text-amber-300" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {hsFacilities.map((fac, idx) => (
              <div
                key={idx}
                className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-xs hover:border-emerald-300 hover:shadow-md transition-all flex flex-col"
              >
                <div className="relative w-full h-52 sm:h-60 overflow-hidden bg-slate-100">
                  <Image
                    src={fac.image}
                    alt={fac.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    {fac.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                    {fac.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

