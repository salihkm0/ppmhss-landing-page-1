"use client";

import React, { useEffect, useState } from "react";
import { Download } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { HOLIDAY_WORKSHEETS } from "@/data/schoolExtendedData";
import { fetchPublicCollection } from "@/lib/api";

interface ResourceRecord {
  id?: string;
  _id?: string;
  title: string;
  category?: string;
  classLevel?: string;
  fileSize?: string;
  fileUrl?: string;
  description: string;
}

export default function HolidayWorksheetsPage() {
  const [worksheets, setWorksheets] = useState<ResourceRecord[]>(HOLIDAY_WORKSHEETS);

  useEffect(() => {
    fetchPublicCollection<ResourceRecord[]>("/resources", HOLIDAY_WORKSHEETS).then(
      (data) => {
        const filtered = data.filter((item) => item.category === "Worksheet");
        if (filtered.length > 0) setWorksheets(filtered);
      }
    );
  }, []);

  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        title="Vacation Worksheets &"
        highlightedText="Holiday Learning"
        subtitle="Keep minds active during vacation breaks. Class-wise activity booklets, creative problem capsules, and revision sets released for Summer, Onam, and Christmas holidays."
        breadcrumbs={[
          { label: "Resources", href: "/resources" },
          { label: "Holiday Worksheets" }
        ]}
      />

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Vacation Periods Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            <div className="p-6 rounded-3xl bg-amber-50/60 border border-amber-200">
              <span className="text-xl">☀️</span>
              <h3 className="text-lg font-bold text-slate-900 mt-2">Summer Vacation (April–May)</h3>
              <p className="text-xs text-slate-600 mt-1">Interdisciplinary creative learning, reading logs, and basic science home kits.</p>
            </div>
            <div className="p-6 rounded-3xl bg-emerald-50/60 border border-emerald-200">
              <span className="text-xl">🌾</span>
              <h3 className="text-lg font-bold text-slate-900 mt-2">Onam Holidays (Aug–Sept)</h3>
              <p className="text-xs text-slate-600 mt-1">First terminal revision capsules covering core mathematics and language skills.</p>
            </div>
            <div className="p-6 rounded-3xl bg-teal-50/60 border border-teal-200">
              <span className="text-xl">❄️</span>
              <h3 className="text-lg font-bold text-slate-900 mt-2">Christmas Break (December)</h3>
              <p className="text-xs text-slate-600 mt-1">Targeted board model problem sets for SSLC and Higher Secondary candidates.</p>
            </div>
          </div>

          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 uppercase tracking-wider">
              Downloadable Modules
            </span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight mt-2">
              Class-wise Holiday Worksheets
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {worksheets.map((hw, idx) => (
              <div
                key={hw._id || hw.id || idx}
                className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded bg-amber-50 text-amber-800 border border-amber-200">
                      {hw.classLevel || "Classes 8–12"}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      {hw.fileSize || "PDF"}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    {hw.title}
                  </h3>

                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {hw.description}
                  </p>
                </div>

                <div className="mt-6 pt-3">
                  {hw.fileUrl ? (
                    <a
                      href={hw.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-[#064E3B] text-white hover:bg-emerald-800 transition-colors shadow-2xs"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download Worksheet (PDF)</span>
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
        </div>
      </section>
    </div>
  );
}

