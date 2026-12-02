"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Download, ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { QUESTION_BANK_SETS } from "@/data/schoolExtendedData";
import { fetchPublicCollection } from "@/lib/api";

interface ResourceRecord {
  id?: string;
  _id?: string;
  title: string;
  category?: string;
  classLevel?: string;
  year?: string;
  datePublished?: string;
  fileSize?: string;
  fileType?: string;
  fileUrl?: string;
  description: string;
}

export default function QuestionBankPage() {
  const [sets, setSets] = useState<ResourceRecord[]>(QUESTION_BANK_SETS);

  useEffect(() => {
    fetchPublicCollection<ResourceRecord[]>("/resources", QUESTION_BANK_SETS).then(
      (data) => {
        const filtered = data.filter(
          (item) => item.category === "Question Paper"
        );
        if (filtered.length > 0) setSets(filtered);
      }
    );
  }, []);

  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        title="Question Bank &"
        highlightedText="Focus Practice Sets"
        subtitle="Curated by our senior educators and SCERT academic panels. Enhance board preparation with chapter-wise problem sets, formula capsules, and model solution schemes."
        breadcrumbs={[
          { label: "Resources", href: "/resources" },
          { label: "Question Bank" }
        ]}
      />

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 uppercase tracking-wider">
              Focus Area Materials
            </span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight mt-2">
              Curated Subject Practice Banks
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Download complete question modules with stepwise marking schemes for entrance and board exams.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sets.map((qb, idx) => (
              <div
                key={qb._id || qb.id || idx}
                className="p-7 rounded-3xl bg-white border border-slate-200 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded bg-teal-50 text-teal-800 border border-teal-200">
                      {qb.classLevel || "Classes 10–12"}
                    </span>
                    <span className="text-xs font-mono font-medium text-slate-400">
                      {qb.fileSize || "PDF"} • {qb.fileType || "PDF"}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 leading-snug">
                    {qb.title}
                  </h3>

                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {qb.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span>Published: {qb.datePublished || qb.year || "2026"}</span>
                    <span className="text-emerald-700 font-medium">Includes Answer Key</span>
                  </div>
                </div>

                <div className="mt-6 pt-3">
                  {qb.fileUrl ? (
                    <a
                      href={qb.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-[#064E3B] text-white hover:bg-emerald-800 transition-colors shadow-2xs"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download Question Bank (PDF)</span>
                    </a>
                  ) : (
                    <span className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-400 cursor-not-allowed">
                      <Download className="w-3.5 h-3.5" />
                      <span>PDF Pending Upload</span>
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Quick link to Holiday Worksheets */}
          <div className="mt-12 text-center">
            <Link
              href="/resources/holiday-worksheets"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#064E3B] hover:text-emerald-700"
            >
              <span>Explore Vacation Holiday Worksheets</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

