import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Trophy,
  Award,
  Star,
  CheckCircle2,
  GraduationCap,
  Medal,
  Sparkles,
  ArrowRight
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { ACADEMIC_TOPPERS } from "@/data/schoolExtendedData";

export const metadata: Metadata = {
  title: "Achievements & Hall of Fame | P.P.M.H.S.S. Kottukkara",
  description:
    "Celebrating student achievements: 100% Full A+ board exam toppers, state Kalolsavam winners, district athletic champions, and institutional awards.",
};

export default function AchievementsPage() {
  const institutionalAwards = [
    {
      title: "Best Higher Secondary School in Kondotty Sub-District",
      awardedBy: "Department of General Education Kerala (2024–25)",
      description: "Recognized for exemplary academic performance, highest pass percentage across streams, and active student participation in civic programs."
    },
    {
      title: "State Green Campus Clean School Award",
      awardedBy: "Kerala State Pollution Control Board & Haritha Keralam",
      description: "Commended for zero-plastic protocol, 100% solar lighting transition, rainwater harvesting ponds, and 1,000+ campus trees."
    },
    {
      title: "Outstanding Student Police Cadet (SPC) Unit Trophy",
      awardedBy: "District Police Chief, Malappuram",
      description: "Awarded to P.P.M.H.S.S. SPC Cadets for exceptional traffic assistance, flood relief volunteerism, and anti-drug community rallies."
    }
  ];

  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        title="Student Achievements &"
        highlightedText="Hall of Fame"
        subtitle="Honoring the exemplary accomplishments of our scholars and mentors. From 100% Full A+ scores in board exams to state-level championships in Kalolsavam and sports."
        breadcrumbs={[
          { label: "Campus Life", href: "/campus-life" },
          { label: "Achievements" }
        ]}
      />

      {/* Section 1: Academic Toppers */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 uppercase tracking-wider">
              Academic Brilliance
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-2">
              Board Examination Toppers (2025)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Celebrating exceptional scholars who secured Full A+ grades across SSLC and Higher Secondary wings.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ACADEMIC_TOPPERS.map((topper, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-3xl bg-white border border-slate-200 shadow-xs hover:border-emerald-300 hover:shadow-lg transition-all flex-col justify-between ${
                  idx >= 2 ? "hidden sm:flex" : "flex"
                }`}
              >
                <div>
                  <div className="relative w-full h-48 rounded-2xl overflow-hidden bg-slate-100 mb-4 border border-slate-200">
                    <Image
                      src={topper.photo}
                      alt={topper.name}
                      fill
                      className="object-cover object-top"
                    />
                    <div className="absolute top-2 right-2">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 shadow-xs">
                        {topper.score}
                      </span>
                    </div>
                  </div>

                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-[#064E3B] border border-emerald-200">
                    {topper.stream}
                  </span>

                  <h3 className="text-lg font-bold text-slate-900 mt-1.5 leading-snug">
                    {topper.name}
                  </h3>

                  <p className="text-xs font-semibold text-emerald-700 mt-0.5">
                    {topper.achievement}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 text-[10px] text-slate-400 font-mono">
                  Batch: {topper.year}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Institutional Recognitions & Awards */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold text-amber-800 bg-amber-50 px-3.5 py-1.5 rounded-full border border-amber-200 uppercase tracking-wider">
              Institutional Honors
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-2">
              Awards Received by School & Faculty
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Testament to our 50-year commitment to academic rigor, environmental stewardship, and civic leadership.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {institutionalAwards.map((award, idx) => (
              <div
                key={idx}
                className="p-7 rounded-3xl bg-slate-50 border border-slate-200 hover:border-amber-300 hover:bg-white hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold text-sm mb-4">
                    <Trophy className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 leading-snug">
                    {award.title}
                  </h3>
                  <p className="text-xs font-semibold text-emerald-800 mt-1">
                    Conferred by: {award.awardedBy}
                  </p>
                  <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                    {award.description}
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

