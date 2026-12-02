"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  GraduationCap,
  Calendar,
  CheckCircle2,
  FileText,
  HelpCircle,
  Phone,
  Mail,
  Download,
  ShieldCheck,
  ArrowRight,
  Info
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import {
  ADMISSION_STEPS,
  REQUIRED_DOCUMENTS,
  FEE_STRUCTURE_ITEMS
} from "@/data/schoolExtendedData";
import { FREQUENT_QUESTIONS, SCHOOL_INFO } from "@/data/schoolData";
import { submitPublicInquiry } from "@/lib/api";

export default function AdmissionsPage() {
  const [admForm, setAdmForm] = useState({
    studentName: "",
    parentName: "",
    phone: "",
    section: "High School (Class 8)",
    currentSchool: "",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [refId, setRefId] = useState("");

  const handleAdmissionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await submitPublicInquiry({
        type: "Admission",
        name: `${admForm.studentName} (Guardian: ${admForm.parentName})`,
        phone: admForm.phone,
        sectionOrBatch: admForm.section,
        organizationOrSchool: admForm.currentSchool,
        message: admForm.notes,
      });
      setRefId(res.referenceId);
      setAdmForm({
        studentName: "",
        parentName: "",
        phone: "",
        section: "High School (Class 8)",
        currentSchool: "",
        notes: "",
      });
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to submit inquiry");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        title="Admissions 2026–2027"
        highlightedText="Join Our 50-Year Legacy"
        subtitle="Step-by-step guidance for enrollment into High School (KBPE Classes VIII–X) and Higher Secondary (DHSE Single Window combinations: PCMB, PCMC, Commerce, Humanities)."
        breadcrumbs={[{ label: "Admissions" }]}
      />

      {/* Step-by-Step Admission Process */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 uppercase tracking-wider">
              Enrolment Roadmap
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3">
              Step-by-Step Admission Process
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Transparent, merit-grounded admission aligned with Government of Kerala General Education norms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {ADMISSION_STEPS.map((step) => (
              <div
                key={step.step}
                className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-3xl font-black text-emerald-700 font-mono">
                    {step.step}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mt-2 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Important Dates & Eligibility */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left: Important Dates */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 uppercase tracking-wider">
                  Timeline
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-2">
                  Key Admission Dates (2026–27)
                </h3>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-emerald-100 text-[#064E3B] flex items-center justify-center flex-shrink-0 font-bold text-xs">
                    01
                  </div>
                  <div>
                    <span className="text-xs font-bold text-emerald-800">May 15, 2026</span>
                    <h4 className="text-sm font-bold text-slate-900">DHSE Single Window Application Portal Opens</h4>
                    <p className="text-xs text-slate-600 mt-0.5">Online registration opens via HSCAP Kerala portal.</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-teal-100 text-teal-800 flex items-center justify-center flex-shrink-0 font-bold text-xs">
                    02
                  </div>
                  <div>
                    <span className="text-xs font-bold text-teal-800">May 28, 2026</span>
                    <h4 className="text-sm font-bold text-slate-900">Trial Allotment Published</h4>
                    <p className="text-xs text-slate-600 mt-0.5">Opportunity to modify school preferences and combination options.</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center flex-shrink-0 font-bold text-xs">
                    03
                  </div>
                  <div>
                    <span className="text-xs font-bold text-amber-800">June 5, 2026</span>
                    <h4 className="text-sm font-bold text-slate-900">First Allotment & Document Verification</h4>
                    <p className="text-xs text-slate-600 mt-0.5">Selected candidates report to P.P.M.H.S.S. school office.</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-emerald-100 text-[#064E3B] flex items-center justify-center flex-shrink-0 font-bold text-xs">
                    04
                  </div>
                  <div>
                    <span className="text-xs font-bold text-emerald-800">June 16, 2026</span>
                    <h4 className="text-sm font-bold text-slate-900">Commencement of Plus One Classes</h4>
                    <p className="text-xs text-slate-600 mt-0.5">Orientation session for parents and enrolled scholars.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Eligibility Criteria & Required Documents */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 uppercase tracking-wider">
                  Requirements
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-2">
                  Eligibility Criteria & Documents
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
                  <h4 className="text-sm font-bold text-[#064E3B] mb-2">High School (Classes 8–10)</h4>
                  <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4 leading-relaxed">
                    <li>Pass in preceding annual examination from a recognized school</li>
                    <li>Valid Transfer Certificate (TC) with Sampoorna ID</li>
                    <li>Priority to neighborhood residents & siblings</li>
                  </ul>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
                  <h4 className="text-sm font-bold text-[#064E3B] mb-2">Higher Secondary (Classes 11–12)</h4>
                  <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4 leading-relaxed">
                    <li>Pass in SSLC (Kerala Board), CBSE Class 10, ICSE, or equivalent</li>
                    <li>Weighted Grade Point Average (WGPA) calculation</li>
                    <li>Bonus points for NCC, SPC, Scouts, and Sports participation</li>
                  </ul>
                </div>
              </div>

              {/* Documents Checklist */}
              <div className="p-6 rounded-2xl bg-emerald-50/50 border border-emerald-200">
                <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-emerald-700" />
                  <span>Mandatory Documents Checklist (At Verification)</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                  {REQUIRED_DOCUMENTS.map((doc, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span>{doc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fee Structure Section */}
      <section className="py-16 bg-[#F8FAFC] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 uppercase tracking-wider">
              Affordable & Transparent
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-2">
              Annual Fee Structure & Concessions
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              As a Government-Aided institution, tuition fees are fully subsidized by the Government of Kerala.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {FEE_STRUCTURE_ITEMS.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <h4 className="text-base font-bold text-slate-900">{item.category}</h4>
                  <div className="mt-4 space-y-2 text-xs text-slate-600">
                    <div>
                      <span className="font-semibold text-slate-800">Tuition Fee: </span>
                      <span>{item.tuitionFee}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-800">Special / Lab Fee: </span>
                      <span>{item.specialFee}</span>
                    </div>
                    <div className="pt-2 border-t border-slate-100">
                      <span className="font-semibold text-emerald-800">Concessions: </span>
                      <span>{item.concessions}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/resources/downloads"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors shadow-2xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Government Fee Notification (PDF)</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Online Admission Enquiry Form & FAQs */}
      <section className="py-16 bg-white border-t border-slate-200" id="inquiry">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Online Enquiry Form */}
            <div className="lg:col-span-6 bg-slate-50 p-7 sm:p-8 rounded-3xl border border-slate-200">
              <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full uppercase tracking-wider">
                Online Registration
              </span>
              <h3 className="text-2xl font-bold text-slate-900 mt-3 mb-1">
                Admission Enquiry Form 2026–27
              </h3>
              <p className="text-xs text-slate-600 mb-6">
                Fill out the preliminary form to receive combination counseling and document verification slot booking.
              </p>

              {refId ? (
                <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-[#064E3B] mx-auto" />
                  <h4 className="text-lg font-bold text-[#064E3B]">
                    Admission Inquiry Submitted!
                  </h4>
                  <p className="inline-block px-3 py-1 rounded-full bg-white border border-emerald-200 text-xs font-mono font-bold text-[#064E3B]">
                    Reference ID: {refId}
                  </p>
                  <p className="text-xs text-slate-600">
                    Our admissions counselors will contact you shortly for counseling &amp; document verification.
                  </p>
                  <button
                    type="button"
                    onClick={() => setRefId("")}
                    className="px-5 py-2 rounded-full text-xs font-bold bg-[#064E3B] text-white cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
              <form onSubmit={handleAdmissionSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Student Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={admForm.studentName}
                    onChange={(e) => setAdmForm({ ...admForm, studentName: e.target.value })}
                    placeholder="Enter candidate's official name"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Parent / Guardian Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={admForm.parentName}
                      onChange={(e) => setAdmForm({ ...admForm, parentName: e.target.value })}
                      placeholder="Parent's name"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Contact Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={admForm.phone}
                      onChange={(e) => setAdmForm({ ...admForm, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Applying Section *
                    </label>
                    <select
                      value={admForm.section}
                      onChange={(e) => setAdmForm({ ...admForm, section: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-white"
                    >
                      <option>High School (Class 8)</option>
                      <option>High School (Class 9)</option>
                      <option>High School (Class 10)</option>
                      <option>HSE Science (PCMB)</option>
                      <option>HSE Computer Science (PCMC)</option>
                      <option>HSE Commerce with CA</option>
                      <option>HSE Humanities & Sociology</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Current School & Board
                    </label>
                    <input
                      type="text"
                      value={admForm.currentSchool}
                      onChange={(e) => setAdmForm({ ...admForm, currentSchool: e.target.value })}
                      placeholder="e.g. State Board / CBSE"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Questions or Special Notes
                  </label>
                  <textarea
                    rows={3}
                    value={admForm.notes}
                    onChange={(e) => setAdmForm({ ...admForm, notes: e.target.value })}
                    placeholder="Provide any additional questions about transport, hostel, or combination options..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 rounded-full text-xs font-bold bg-[#064E3B] hover:bg-emerald-800 text-white transition-colors shadow-sm cursor-pointer disabled:opacity-60"
                >
                  {submitting ? "Submitting..." : "Submit Admission Inquiry →"}
                </button>
              </form>
              )}
            </div>

            {/* FAQs & Contact Persons */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-wider">
                  Clarifications
                </span>
                <h3 className="text-2xl font-bold text-slate-900 mt-3 mb-1">
                  Frequently Asked Questions
                </h3>
              </div>

              <div className="space-y-3">
                {FREQUENT_QUESTIONS.slice(0, 4).map((faq, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 mb-1">
                      {faq.question}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>

              {/* Admission Helpdesk Contact Person Box */}
              <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="text-xs font-bold text-[#064E3B] uppercase tracking-wider">
                    Admission Query Officer
                  </h4>
                  <p className="text-sm font-bold text-slate-900 mt-0.5">
                    Sri. C.P. Usman (Admission Convener)
                  </p>
                  <p className="text-xs text-slate-600">
                    HS Office: +91 483 2711374 • HSE Office: +91 483 2714174
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="px-4 py-2 rounded-full text-xs font-bold bg-[#064E3B] text-white hover:bg-emerald-800 transition-colors whitespace-nowrap"
                >
                  Visit Campus Office →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

