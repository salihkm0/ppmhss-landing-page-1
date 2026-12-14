"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Trophy, Award, ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { INSTITUTIONAL_AWARDS, type AwardItem } from "@/data/schoolData";
import { fetchPublicCollection } from "@/lib/api";

export default function AwardsPage() {
  const [awards, setAwards] = useState<AwardItem[]>([]);

  useEffect(() => {
    fetchPublicCollection<AwardItem[]>("/awards", INSTITUTIONAL_AWARDS).then(
      (data) => setAwards(data)
    );
  }, []);

  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        title="Institutional Awards &"
        highlightedText="Recognitions"
        subtitle="Honoring 50 years of excellence across Kerala State Board academics, green campus initiatives, Kalolsavam arts, and youth leadership."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Awards" },
        ]}
      />

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 bg-amber-50 px-3.5 py-1.5 rounded-full border border-amber-200 uppercase tracking-wider">
              <Trophy className="w-3.5 h-3.5 text-amber-600" />
              All Honors &amp; Trophies
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3">
              Complete Roll of Honor
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Every state and district recognition earned by our scholars, faculty, and campus wings.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {awards.map((award, idx) => (
              <div
                key={award.id || `${award.title}-${idx}`}
                className="group rounded-2xl bg-white border border-slate-200 hover:border-[#047835]/40 shadow-xs hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                <div className="relative w-full h-44 bg-slate-100 overflow-hidden">
                  <Image
                    src={award.image}
                    alt={award.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white/95 text-[#064E3B] shadow-xs">
                      {award.category}
                    </span>
                    <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-slate-950/75 text-white">
                      {award.year}
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-[#047835] transition-colors leading-snug">
                      {award.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#047835] mt-1">
                      {award.awardedBy}
                    </p>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed line-clamp-3">
                      {award.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                    <Award className="w-3.5 h-3.5 text-amber-600" />
                    <span>Institutional Honor</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/campus-life/achievements"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold bg-[#064E3B] hover:bg-emerald-700 text-white shadow-sm transition-all"
            >
              <span>Explore Student Toppers &amp; Hall of Fame</span>
              <ArrowRight className="w-4 h-4 text-amber-300" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
