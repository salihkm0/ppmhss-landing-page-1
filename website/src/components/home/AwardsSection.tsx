"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Trophy, ArrowRight, Award, ArrowUpRight } from "lucide-react";
import AccentDivider from "@/components/ui/AccentDivider";
import { INSTITUTIONAL_AWARDS, type AwardItem } from "@/data/schoolData";
import { fetchPublicCollection } from "@/lib/api";
import { StaggerContainer, StaggerItem } from "@/components/ui/ScrollReveal";

export default function AwardsSection() {
  const [awards, setAwards] = useState<AwardItem[]>(INSTITUTIONAL_AWARDS);

  useEffect(() => {
    fetchPublicCollection<AwardItem[]>("/awards", INSTITUTIONAL_AWARDS).then(
      (data) => setAwards(data)
    );
  }, []);

  const featuredAwards = awards.slice(0, 4);

  return (
    <section className="py-16 sm:py-20 bg-[#F8FAFC] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold uppercase tracking-wider mb-2">
              <Trophy className="w-3.5 h-3.5 text-amber-600" />
              Honors &amp; Recognition
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Institutional Awards
            </h2>
            <AccentDivider />
            <p className="text-xs sm:text-sm text-slate-600 max-w-xl mt-1">
              Celebrating half a century of state and district accolades in academics, green initiatives, arts, and youth leadership.
            </p>
          </div>

          <Link
            href="/awards"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-[#064E3B] hover:bg-emerald-700 text-white shadow-xs transition-all self-start md:self-auto group whitespace-nowrap"
          >
            <span>View All Awards</span>
            <ArrowRight className="w-4 h-4 text-amber-300 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 4 Crisp Light Architectural Award Cards in a Single Line */}
        <StaggerContainer
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          stagger={0.08}
        >
          {featuredAwards.map((award, idx) => (
            <StaggerItem
              key={award.id || `${award.title}-${idx}`}
              className={idx >= 2 ? "hidden sm:block" : ""}
            >
              <Link
                href="/awards"
                className="group h-full rounded-2xl bg-white border border-slate-200/90 hover:border-emerald-300 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                {/* Top Gradient Hairline */}
                <div className="h-1 w-full bg-gradient-to-r from-[#064E3B] via-emerald-500 to-amber-400" />

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    {/* Top Row: Medal Icon + Year/Category */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200/80 text-amber-600 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                        <Award className="w-5 h-5" />
                      </div>

                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#064E3B] border border-emerald-200/70">
                          {award.category}
                        </span>
                        <span className="text-[11px] font-mono font-bold text-slate-500">
                          {award.year}
                        </span>
                      </div>
                    </div>

                    {/* Title & Issuer */}
                    <h3 className="text-base font-extrabold text-slate-900 group-hover:text-[#064E3B] transition-colors leading-snug line-clamp-2">
                      {award.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1.5 line-clamp-1 font-medium">
                      {award.awardedBy}
                    </p>
                  </div>

                  {/* Inset Framed Photo + Subtle Action Row */}
                  <div className="space-y-3">
                    <div className="relative w-full h-32 rounded-xl overflow-hidden bg-slate-100 border border-slate-100">
                      <Image
                        src={award.image}
                        alt={award.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-bold text-[#064E3B]">
                      <span>Honor #{String(idx + 1).padStart(2, "0")}</span>
                      <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#064E3B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
