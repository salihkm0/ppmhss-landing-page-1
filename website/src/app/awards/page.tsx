"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Trophy, Award, ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { INSTITUTIONAL_AWARDS, type AwardItem } from "@/data/schoolData";
import { fetchPublicCollection } from "@/lib/api";

export default function AwardsPage() {
  const [awards, setAwards] = useState<AwardItem[]>(INSTITUTIONAL_AWARDS);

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
                className="group rounded-2xl bg-white border border-slate-200/90 hover:border-emerald-300 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                <div className="h-1 w-full bg-gradient-to-r from-[#064E3B] via-emerald-500 to-amber-400" />

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200/80 text-amber-600 flex items-center justify-center flex-shrink-0">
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

                    <h3 className="text-base font-extrabold text-slate-900 group-hover:text-[#064E3B] transition-colors leading-snug">
                      {award.title}
                    </h3>
                    <p className="text-xs font-semibold text-emerald-700 mt-1">
                      {award.awardedBy}
                    </p>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed line-clamp-3">
                      {award.description}
                    </p>
                  </div>

                  <div className="relative w-full h-36 rounded-xl overflow-hidden bg-slate-100 border border-slate-100">
                    <Image
                      src={award.image}
                      alt={award.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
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
