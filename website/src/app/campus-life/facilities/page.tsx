import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Building,
  CheckCircle2,
  Bus,
  Coffee,
  Library,
  FlaskConical,
  Laptop,
  Trophy,
  Tv,
  ArrowRight
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { CAMPUS_FACILITIES } from "@/data/schoolData";

export const metadata: Metadata = {
  title: "Campus Facilities & Infrastructure | P.P.M.H.S.S. Kottukkara",
  description:
    "Explore the 4.5-acre campus of P.P.M.H.S.S. Kottukkara: 71+ smart classrooms, central library, high-tech labs, sports stadium, hygienic cafeteria, and bus transport.",
};

export default function CampusFacilitiesPage() {
  const extraFacilities = [
    {
      id: "auditorium",
      title: "Panakkad Shihab Thangal Memorial Auditorium",
      category: "Assembly & Cultural Events",
      description: "A spacious 1,500-seater indoor auditorium equipped with acoustic treatment, professional stage lighting, and digital sound reinforcement for school assemblies and Kalolsavams.",
      features: ["1,500 Seating Capacity", "Acoustic Wall Panels", "Stage Green Rooms"],
      image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "transport",
      title: "School Transportation Fleet (12+ Buses)",
      category: "Safe Student Transit",
      description: "Our fleet of 12 modern yellow school buses covers Kondotty, Nediyiruppu, Airport junction, Pulikkal, and surrounding rural routes, driven by experienced staff.",
      features: ["GPS Tracking & Speed Governors", "Female Attendants on Board", "Comprehensive Route Network"],
      image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "canteen",
      title: "Hygienic Campus Cafeteria & Dining Hall",
      category: "Nutrition & Dining",
      description: "Clean, subsidized dining facility serving nutritious, freshly prepared snacks, noon meals, and clean reverse-osmosis (RO) purified drinking water.",
      features: ["RO Purified Drinking Water", "FSSAI Compliance Standards", "Subsidized Wholesome Meals"],
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80"
    }
  ];

  const allFacilities = [...CAMPUS_FACILITIES, ...extraFacilities];

  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        title="Campus Infrastructure &"
        highlightedText="Modern Facilities"
        subtitle="Spanning 4.5 verdant acres in Kottukkara, our campus is thoughtfully designed to facilitate intellectual exploration, physical fitness, and student well-being."
        breadcrumbs={[
          { label: "Campus Life", href: "/campus-life" },
          { label: "Facilities" }
        ]}
      />

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 uppercase tracking-wider">
              State-of-the-Art Spaces
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3">
              Comprehensive Campus Amenities
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Every facility adheres to safety, accessibility, and modern instructional technology standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {allFacilities.map((fac, idx) => (
              <div
                key={fac.id}
                className={`rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-xs hover:border-emerald-300 hover:shadow-md transition-all flex-col justify-between ${
                  idx >= 3 ? "hidden md:flex" : "flex"
                }`}
              >
                <div>
                  <div className="relative w-full h-52 overflow-hidden bg-slate-100">
                    <Image
                      src={fac.image}
                      alt={fac.title}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2.5 left-2.5">
                      <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-slate-950/80 text-white backdrop-blur-md">
                        {fac.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                      {fac.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                      {fac.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

