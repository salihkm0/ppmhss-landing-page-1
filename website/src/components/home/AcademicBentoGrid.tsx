"use client";

import React from "react";
import Link from "next/link";
import { School, ArrowRight } from "lucide-react";
import AccentDivider from "@/components/ui/AccentDivider";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export default function AcademicBentoGrid() {
  return (
    <section className="py-16 sm:py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section Intro with Accent Divider */}
        <div className="mb-10">
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Academic Programs
          </h2>
          <AccentDivider />
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mt-2">
            We Make Knowledge Come Alive.
          </h3>
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl mt-2 leading-relaxed">
            P.P.M.H.S.S. Kottukkara brings students, teachers, and possibilities together through rigorous academic inquiry and comprehensive moral grounding.
          </p>

          {/* Rounded Pill Action Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 mt-6">
            <Link
              href="/contact#inquiry"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-bold bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm transition-all hover:scale-102"
            >
              <span>Enquire Now</span>
              <ArrowRight className="w-4 h-4 text-emerald-200" />
            </Link>

            <Link
              href="/academics/about"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-bold bg-white hover:bg-slate-50 text-slate-800 border-2 border-slate-300 transition-all hover:border-slate-400"
            >
              <span>Our Programs</span>
              <ArrowRight className="w-4 h-4 text-slate-600" />
            </Link>
          </div>
        </div>

        {/* High School Section Callout with Glassmorphic Accent */}
        <ScrollReveal yOffset={24}>
          <div className="p-6 rounded-3xl bg-[#064E3B]/95 backdrop-blur-xl border border-emerald-500/20 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center flex-shrink-0">
                <School className="w-6 h-6 text-amber-300" />
              </div>
              <div>
                <h4 className="text-base sm:text-lg font-bold">
                  Secondary &amp; High School Admissions (Classes VIII to X)
                </h4>
                <p className="text-xs text-emerald-100/90">
                  Kerala Board of Public Examinations (KBPE) curriculum with dedicated entrance foundation and smart IT labs.
                </p>
              </div>
            </div>
            <Link
              href="/contact#inquiry"
              className="px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-amber-400 hover:bg-amber-300 text-slate-950 transition-colors whitespace-nowrap shadow-xs"
            >
              Inquire for Admissions →
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
