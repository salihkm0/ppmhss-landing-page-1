import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Award,
  Download,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  ShieldCheck,
  FileText
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { SCHOLARSHIPS_LIST } from "@/data/schoolExtendedData";

export const metadata: Metadata = {
  title: "Scholarships & Financial Aid | P.P.M.H.S.S. Kottukkara",
  description:
    "Explore government scholarships, merit endowments, and financial aid available for High School and Higher Secondary students at P.P.M.H.S.S. Kottukkara.",
};

export default function ScholarshipsPage() {
  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        title="Student Scholarships &"
        highlightedText="Financial Endowments"
        subtitle="True to our 1976 charter, no student at P.P.M.H.S.S. Kottukkara shall be denied quality education due to economic barriers. Explore state, central, and alumni scholarships."
        breadcrumbs={[
          { label: "Academics", href: "/academics" },
          { label: "Scholarships" }
        ]}
      />

      {/* Scholarships Grid */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 uppercase tracking-wider">
              Student Welfare
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3">
              Available Scholarships & Grants
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Government and endowment schemes providing fee waivers, annual maintenance grants, and merit awards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SCHOLARSHIPS_LIST.map((sch) => (
              <div
                key={sch.id}
                className="p-7 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-emerald-50 text-[#064E3B] border border-emerald-200">
                      {sch.provider}
                    </span>
                    <span className="text-xs font-mono font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200">
                      {sch.benefitAmount}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mt-2 leading-snug">
                    {sch.title}
                  </h3>

                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    <strong className="text-slate-700">Beneficiary Group: </strong>
                    {sch.targetGroup}
                  </p>

                  <div className="mt-5 space-y-2">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Eligibility Requirements
                    </p>
                    {sch.eligibility.map((el, eIdx) => (
                      <div key={eIdx} className="flex items-start gap-2 text-xs text-slate-600">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{el}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between text-xs text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-amber-600" />
                      <span>Deadline: <strong className="text-slate-800">{sch.deadline}</strong></span>
                    </div>
                    <span className="text-[11px] text-slate-500">{sch.applicationMode}</span>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
                  <a
                    href={sch.formDownloadUrl}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-[#064E3B] text-white hover:bg-emerald-800 transition-colors shadow-2xs"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Form</span>
                  </a>
                  <Link
                    href="/contact#inquiry"
                    className="text-xs font-medium text-slate-600 hover:text-emerald-700 transition-colors"
                  >
                    Guidance Desk Query →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Scholarship Application Assistance Desk */}
          <div className="mt-14 p-8 rounded-3xl bg-emerald-950 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
            <div className="space-y-2">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                School Facilitation Desk
              </span>
              <h3 className="text-xl sm:text-2xl font-bold">
                Need Help with Scholarship Online Applications?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
                The School Career Guidance Cell and IT department assist students free of charge with National Scholarship Portal (NSP) biometric e-KYC and Kerala e-Grantz online submissions.
              </p>
            </div>
            <Link
              href="/contact#inquiry"
              className="px-6 py-3 rounded-full text-xs sm:text-sm font-bold bg-amber-400 hover:bg-amber-300 text-slate-950 transition-colors whitespace-nowrap shadow-xs"
            >
              Contact Guidance Desk
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

