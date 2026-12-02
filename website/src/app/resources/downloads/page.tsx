"use client";

import React, { useEffect, useState } from "react";
import { Download, FileText, FolderDown } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import {
  CIRCULARS_AND_GOS,
  DOWNLOADABLE_FORMS,
} from "@/data/schoolExtendedData";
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

export default function DownloadsPage() {
  const defaultTimetables: ResourceRecord[] = [
    {
      id: "tt-1",
      title: "First Terminal Examination Timetable (August 2025)",
      classLevel: "Standards VIII to XII",
      fileSize: "450 KB",
      datePublished: "August 10, 2025",
      description: "First Terminal evaluation schedule across High School and HSE.",
    },
    {
      id: "tt-2",
      title: "Second Terminal (Christmas) Exam Schedule (December 2025)",
      classLevel: "Standards VIII to XII",
      fileSize: "510 KB",
      datePublished: "December 1, 2025",
      description: "Second Terminal evaluation dates and subject sessions.",
    },
    {
      id: "tt-3",
      title: "SSLC & Plus Two Model Examination Routine (February 2026)",
      classLevel: "Classes X & XII",
      fileSize: "620 KB",
      datePublished: "January 20, 2026",
      description: "Board model examination schedule and invigilation notes.",
    },
  ];

  const [circulars, setCirculars] = useState<ResourceRecord[]>(CIRCULARS_AND_GOS);
  const [timetables, setTimetables] = useState<ResourceRecord[]>(defaultTimetables);
  const [forms, setForms] = useState<ResourceRecord[]>(DOWNLOADABLE_FORMS);

  useEffect(() => {
    fetchPublicCollection<ResourceRecord[]>("/resources", []).then((data) => {
      if (!Array.isArray(data) || data.length === 0) return;
      const cir = data.filter((d) => d.category === "Circular");
      const tt = data.filter((d) => d.category === "Exam Time Table");
      const frm = data.filter((d) => d.category === "Form");
      if (cir.length > 0) setCirculars(cir);
      if (tt.length > 0) setTimetables(tt);
      if (frm.length > 0) setForms(frm);
    });
  }, []);

  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        title="Official Downloads,"
        highlightedText="Circulars & Forms"
        subtitle="Download official Government Orders, Department of General Education notifications, terminal examination timetables, and student administrative forms."
        breadcrumbs={[
          { label: "Resources", href: "/resources" },
          { label: "Downloads" },
        ]}
      />

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Section 1: Circulars & Government Orders (GOs) */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 uppercase tracking-wider">
                Official Gazettes
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Circulars &amp; Government Orders (GOs)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 mb-6">
              Chronological listing of official notifications issued by General Education Dept and School Management.
            </p>

            <div className="rounded-3xl bg-white border border-slate-200 overflow-hidden divide-y divide-slate-100 shadow-xs">
              {circulars.map((cir, idx) => (
                <div
                  key={cir._id || cir.id || idx}
                  className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-emerald-50 text-[#064E3B] border border-emerald-100 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                          {cir.datePublished || cir.year || "2026"}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">
                          {cir.fileType || "PDF"} • {cir.fileSize || "PDF"}
                        </span>
                      </div>
                      <h4 className="text-sm sm:text-base font-bold text-slate-900 mt-1">
                        {cir.title}
                      </h4>
                      <p className="text-xs text-slate-600 mt-0.5">{cir.description}</p>
                    </div>
                  </div>
                  {cir.fileUrl ? (
                    <a
                      href={cir.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-[#064E3B] text-white hover:bg-emerald-800 transition-colors self-start sm:self-auto shadow-2xs"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download Order</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-slate-100 text-slate-400 self-start sm:self-auto">
                      <Download className="w-3.5 h-3.5" />
                      <span>PDF Pending</span>
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: Exam Time Tables */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold text-teal-800 bg-teal-50 px-3 py-1 rounded-full border border-teal-200 uppercase tracking-wider">
                Evaluation Schedules
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Examination Timetables
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 mb-6">
              Class-wise schedules for terminal and board examinations.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {timetables.map((tt, idx) => (
                <div
                  key={tt._id || tt.id || idx}
                  className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-teal-50 text-teal-800 border border-teal-200">
                      {tt.classLevel || "Classes 8–12"}
                    </span>
                    <h4 className="text-base font-bold text-slate-900 mt-2 leading-snug">
                      {tt.title}
                    </h4>
                    <p className="text-xs text-slate-500 mt-2 font-mono">
                      Published: {tt.datePublished || tt.year || "2026"} • {tt.fileSize || "PDF"}
                    </p>
                  </div>
                  <div className="mt-5 pt-3">
                    {tt.fileUrl ? (
                      <a
                        href={tt.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold bg-[#064E3B] hover:bg-emerald-800 text-white transition-all shadow-2xs"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download Timetable (PDF)</span>
                      </a>
                    ) : (
                      <span className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-400">
                        <Download className="w-3.5 h-3.5" />
                        <span>PDF Pending Upload</span>
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: Student & Parent Common Forms */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold text-amber-800 bg-amber-50 px-3 py-1 rounded-full border border-amber-200 uppercase tracking-wider">
                Administrative Applications
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Standard School Application Forms
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 mb-6">
              Official downloadable PDF/DOC templates for certificates, leave notifications, and concession requests.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {forms.map((form, idx) => (
                <div
                  key={form._id || form.id || idx}
                  className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between hover:border-emerald-300 transition-all"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 flex items-center justify-center mb-3">
                      <FolderDown className="w-5 h-5" />
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 leading-snug">
                      {form.title}
                    </h4>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                      {form.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-slate-100">
                    {form.fileUrl ? (
                      <a
                        href={form.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold bg-[#064E3B] text-white hover:bg-emerald-800 transition-colors shadow-2xs"
                      >
                        <Download className="w-3 h-3" />
                        <span>Download Form</span>
                      </a>
                    ) : (
                      <span className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-400">
                        <Download className="w-3 h-3" />
                        <span>PDF Pending Upload</span>
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
