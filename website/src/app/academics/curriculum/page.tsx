import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  BookOpen,
  Download,
  FileText,
  CheckCircle2,
  Layers,
  ArrowRight,
  ShieldCheck,
  Award
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { SYLLABUS_DOCUMENTS, SCHOOL_CLUBS } from "@/data/schoolExtendedData";

export const metadata: Metadata = {
  title: "Curriculum & Syllabus | P.P.M.H.S.S. Kottukkara",
  description:
    "Explore the Kerala State Syllabus (KBPE & DHSE) curriculum framework, class-wise downloadable syllabus documents, and academic club enrichments.",
};

export default function CurriculumPage() {
  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        title="Curriculum Framework &"
        highlightedText="Class Syllabus"
        subtitle="Designed in partnership with SCERT Kerala and the Directorate of Higher Secondary Education, our curriculum blends rigorous academics with continuous moral, physical, and technological growth."
        breadcrumbs={[
          { label: "Academics", href: "/academics" },
          { label: "Curriculum & Syllabus" }
        ]}
      />

      {/* Board & Framework Overview */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-[#064E3B] border border-emerald-200 uppercase tracking-wider">
                Secondary Education
              </span>
              <h2 className="text-2xl font-bold text-slate-900 mt-3 mb-2">
                Kerala Board of Public Examinations (KBPE)
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Standards 8 to 10 follow the SCERT Kerala state curriculum. Emphasis is placed on experiential science laboratories, continuous formative assessment (CE), interactive IT literacy, and multilingual competence across Malayalam, English, Hindi, Arabic, and Urdu.
              </p>
              <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-2 text-xs font-medium text-slate-700">
                <span className="px-2.5 py-1 bg-slate-100 rounded-md">SCERT Textbooks</span>
                <span className="px-2.5 py-1 bg-slate-100 rounded-md">Continuous Evaluation (CE)</span>
                <span className="px-2.5 py-1 bg-slate-100 rounded-md">Terminal Grading Scheme</span>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-teal-50 text-teal-800 border border-teal-200 uppercase tracking-wider">
                Higher Secondary
              </span>
              <h2 className="text-2xl font-bold text-slate-900 mt-3 mb-2">
                Directorate of Higher Secondary Education (DHSE)
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Standards 11 and 12 follow the NCERT-aligned state syllabus with centralized public board exams. Practical examinations in Science and Computer Science are conducted with rigorous external examiners, while Commerce features computerized accounting modules.
              </p>
              <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-2 text-xs font-medium text-slate-700">
                <span className="px-2.5 py-1 bg-slate-100 rounded-md">NCERT Core Alignment</span>
                <span className="px-2.5 py-1 bg-slate-100 rounded-md">Continuous Evaluation + TE</span>
                <span className="px-2.5 py-1 bg-slate-100 rounded-md">Practical Lab Evaluations</span>
              </div>
            </div>
          </div>

          {/* Downloadable Syllabus Documents */}
          <div className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-xs mb-16">
            <div className="p-6 sm:p-8 bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <span className="text-xs text-emerald-400 font-bold uppercase tracking-wider">
                  Academic Year 2025–2026
                </span>
                <h3 className="text-xl sm:text-2xl font-bold mt-1">
                  Class-wise Syllabus & Learning Outcomes
                </h3>
                <p className="text-xs text-slate-300 mt-1">
                  Official downloadable PDF syllabus documents published by SCERT & DHSE Kerala.
                </p>
              </div>
              <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white/10 text-slate-200 border border-white/20 self-start sm:self-auto">
                Updated July 2025
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {SYLLABUS_DOCUMENTS.map((doc) => (
                <div
                  key={doc.id}
                  className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-emerald-50 text-[#064E3B] border border-emerald-100 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-slate-900">
                        {doc.className} — {doc.subject}
                      </h4>
                      <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
                        <span>Year: {doc.academicYear}</span>
                        <span>•</span>
                        <span className="font-mono">{doc.fileType}</span>
                        <span>•</span>
                        <span>{doc.fileSize}</span>
                      </div>
                    </div>
                  </div>
                  <a
                    href={doc.downloadUrl}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-[#064E3B] text-white hover:bg-emerald-800 transition-colors self-start sm:self-auto shadow-2xs"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Syllabus</span>
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* School Academic Clubs Banner */}
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 uppercase tracking-wider">
              Enrichment Beyond Textbooks
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-2">
              Academic Co-Curricular Clubs
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Active clubs provide experiential learning, quiz circuits, scientific models, and manuscript publishing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SCHOOL_CLUBS.slice(0, 3).map((club) => (
              <div
                key={club.id}
                className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                    {club.membersCount}
                  </span>
                  <h4 className="text-base font-bold text-slate-900 mt-2">
                    {club.name}
                  </h4>
                  <p className="text-xs text-emerald-800 font-medium mt-0.5">
                    Lead: {club.coordinator}
                  </p>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {club.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-1">
                  {club.activities.slice(0, 2).map((act, aIdx) => (
                    <span
                      key={aIdx}
                      className="text-[10px] px-2 py-0.5 rounded bg-slate-50 text-slate-600 border border-slate-200"
                    >
                      {act}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/campus-life/co-curriculars"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#064E3B] hover:text-emerald-700"
            >
              <span>View All Campus Clubs & Youth Wings</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

