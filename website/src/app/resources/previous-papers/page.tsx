"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Download } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { PREVIOUS_PAPERS } from "@/data/schoolExtendedData";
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

export default function PreviousPapersPage() {
  const [papers, setPapers] = useState<ResourceRecord[]>(PREVIOUS_PAPERS);
  const [selectedClass, setSelectedClass] = useState<string>("ALL");

  useEffect(() => {
    fetchPublicCollection<ResourceRecord[]>("/resources", PREVIOUS_PAPERS).then(
      (data) => {
        const questionPapers = data.filter(
          (item) => !item.category || item.category === "Question Paper"
        );
        if (questionPapers.length > 0) {
          setPapers(questionPapers);
        }
      }
    );
  }, []);

  const filteredPapers = papers.filter((paper) => {
    if (selectedClass === "ALL") return true;
    const lvl = (paper.classLevel || "").toLowerCase();
    if (selectedClass === "10") return lvl.includes("10") || lvl.includes("sslc");
    if (selectedClass === "12") return lvl.includes("12") || lvl.includes("plus two");
    if (selectedClass === "11") return lvl.includes("11") || lvl.includes("plus one");
    return true;
  });

  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        title="Previous Question Papers"
        highlightedText="(2022–2025 Archives)"
        subtitle="Download official Kerala Board SSLC and DHSE Higher Secondary examination question papers with detailed answer keys and scoring indicators."
        breadcrumbs={[
          { label: "Resources", href: "/resources" },
          { label: "Previous Question Papers" }
        ]}
      />

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Quick Filter Bar */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs mb-10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-500 mr-2">Filter by Class:</span>
              {[
                { key: "ALL", label: "All Classes" },
                { key: "10", label: "Class 10 (SSLC)" },
                { key: "12", label: "Class 12 (Plus Two)" },
                { key: "11", label: "Class 11 (Plus One)" },
              ].map((btn) => (
                <button
                  key={btn.key}
                  type="button"
                  onClick={() => setSelectedClass(btn.key)}
                  className={`px-3 py-1.5 rounded-full text-xs cursor-pointer transition-colors ${
                    selectedClass === btn.key
                      ? "font-bold bg-[#064E3B] text-white"
                      : "font-medium bg-slate-100 hover:bg-slate-200 text-slate-700"
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
            <div className="text-xs text-slate-500 font-medium">
              Showing {filteredPapers.length} Archived Examination Papers
            </div>
          </div>

          {/* Papers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPapers.map((paper, idx) => (
              <div
                key={paper._id || paper.id || idx}
                className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-[#064E3B] border border-emerald-200">
                      {paper.classLevel}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-500">
                      Year: {paper.year}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    {paper.title}
                  </h3>

                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {paper.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                    <span>{paper.fileType || "PDF"} • {paper.fileSize || "PDF"}</span>
                    <span>{paper.datePublished || paper.year}</span>
                  </div>
                </div>

                <div className="mt-5 pt-3">
                  {paper.fileUrl ? (
                    <a
                      href={paper.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-[#064E3B] hover:bg-emerald-700 text-white transition-all shadow-2xs"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download Paper (PDF)</span>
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

          {/* Model Exam Request Banner */}
          <div className="mt-14 p-8 rounded-3xl bg-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                Looking for Specific Subject Question Sets?
              </span>
              <h3 className="text-xl font-bold mt-1">
                Explore Chapter-Wise Practice Question Banks
              </h3>
              <p className="text-xs text-slate-300 mt-1 max-w-xl">
                Access SCERT Orukkam modules, focus area problem compilations, and model answers prepared by our teachers.
              </p>
            </div>
            <Link
              href="/resources/question-bank"
              className="px-6 py-3 rounded-full text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-colors whitespace-nowrap shadow-xs"
            >
              Go to Question Bank →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

