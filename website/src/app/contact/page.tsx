"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  ChevronDown,
  ShieldCheck,
  ChevronRight,
  School,
  Lock,
  UserCheck
} from "lucide-react";
import { SCHOOL_INFO, FREQUENT_QUESTIONS } from "@/data/schoolData";

function ContactFormInner() {
  const searchParams = useSearchParams();
  const preselectedStream = searchParams.get("stream") || "";

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    gradeStream: preselectedStream || "hse-science",
    department: "admissions",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [referenceId, setReferenceId] = useState("");

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = "Full name is required";
    if (!formData.phone.trim()) {
      errs.phone = "Phone number is required";
    } else if (!/^[0-9+\s-]{10,14}$/.test(formData.phone.trim())) {
      errs.phone = "Please enter a valid phone number";
    }
    if (!formData.email.trim()) {
      errs.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = "Please enter a valid email address";
    }
    if (!formData.message.trim()) {
      errs.message = "Please write a brief inquiry message";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const apiBase =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api";
      const res = await fetch(`${apiBase}/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "Contact",
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          sectionOrBatch: `${formData.gradeStream} (${formData.department})`,
          message: formData.message,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed");

      setReferenceId(data.referenceId || "");
      setIsSuccess(true);
      setFormData({
        name: "",
        phone: "",
        email: "",
        gradeStream: "hse-science",
        department: "admissions",
        message: "",
      });
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to submit inquiry");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      id="inquiry"
      className="scroll-mt-24 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-md"
    >
      <div className="mb-6">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-800 border border-slate-200">
          <Send className="w-3.5 h-3.5 text-[#064E3B]" />
          Admissions Inquiry Desk
        </span>
        <h2 className="text-2xl font-black text-[#064E3B] tracking-tight mt-2">
          Admissions & Campus Inquiry Form
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Submit your queries regarding High School and Higher Secondary (Science, Computer Science, Commerce, Humanities) admissions.
        </p>
      </div>

      {isSuccess ? (
        <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-4 animate-in fade-in duration-300">
          <div className="w-16 h-16 rounded-full bg-[#064E3B] text-white flex items-center justify-center mx-auto shadow-md">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-[#064E3B]">
            Inquiry Successfully Received!
          </h3>
          {referenceId && (
            <p className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-[#064E3B] text-xs font-mono font-bold">
              Reference ID: {referenceId}
            </p>
          )}
          <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
            Thank you for reaching out to P.P.M.H.S.S. Kottukkara. Our admissions counselors will contact you via phone or email within 1–2 working days.
          </p>
          <button
            type="button"
            onClick={() => setIsSuccess(false)}
            className="px-5 py-2 rounded-xl text-xs font-bold bg-[#064E3B] text-white hover:bg-[#047857] transition-colors cursor-pointer"
          >
            Submit Another Inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {/* Full Name */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Applicant or Guardian Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="e.g. Mohammed Farhan / Ayesha P."
              className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#064E3B] transition-all ${
                errors.name
                  ? "border-rose-400 bg-rose-50/50"
                  : "border-slate-200 bg-slate-50/50 focus:bg-white"
              }`}
            />
            {errors.name && (
              <p className="text-xs text-rose-600 mt-1">{errors.name}</p>
            )}
          </div>

          {/* Phone & Email Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Contact Phone *
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                placeholder="+91 98470 00000"
                className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#064E3B] transition-all ${
                  errors.phone
                    ? "border-rose-400 bg-rose-50/50"
                    : "border-slate-200 bg-slate-50/50 focus:bg-white"
                }`}
              />
              {errors.phone && (
                <p className="text-xs text-rose-600 mt-1">{errors.phone}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Email Address *
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="name@example.com"
                className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#064E3B] transition-all ${
                  errors.email
                    ? "border-rose-400 bg-rose-50/50"
                    : "border-slate-200 bg-slate-50/50 focus:bg-white"
                }`}
              />
              {errors.email && (
                <p className="text-xs text-rose-600 mt-1">{errors.email}</p>
              )}
            </div>
          </div>

          {/* Program Stream Selection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Target Stream / Standard
              </label>
              <select
                value={formData.gradeStream}
                onChange={(e) =>
                  setFormData({ ...formData, gradeStream: e.target.value })
                }
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#064E3B] transition-all cursor-pointer"
              >
                <option value="hse-science">Higher Secondary - Science (PCMB)</option>
                <option value="hse-cs">Higher Secondary - Computer Science (PCMC)</option>
                <option value="hse-commerce">Higher Secondary - Commerce with CA</option>
                <option value="hse-humanities">Higher Secondary - Humanities & Sociology</option>
                <option value="hs-std-8">High School - Standard 8 (KBPE)</option>
                <option value="hs-std-9">High School - Standard 9 (KBPE)</option>
                <option value="hs-std-10">High School - Standard 10 (Transfer)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Department / Query Purpose
              </label>
              <select
                value={formData.department}
                onChange={(e) =>
                  setFormData({ ...formData, department: e.target.value })
                }
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#064E3B] transition-all cursor-pointer"
              >
                <option value="admissions">New Admissions 2026–27</option>
                <option value="campus-visit">Schedule Campus & Lab Visit</option>
                <option value="transfer-certificate">TC & Verification</option>
                <option value="scholarship">Fee Concession & Scholarship</option>
                <option value="alumni">Alumni & Golden Jubilee</option>
              </select>
            </div>
          </div>

          {/* Detailed Message */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Inquiry Details / Message *
            </label>
            <textarea
              rows={4}
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              placeholder="Please specify any particular questions regarding marks criteria, bus routes, or combination choices..."
              className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#064E3B] transition-all ${
                errors.message
                  ? "border-rose-400 bg-rose-50/50"
                  : "border-slate-200 bg-slate-50/50 focus:bg-white"
              }`}
            />
            {errors.message && (
              <p className="text-xs text-rose-600 mt-1">{errors.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-6 rounded-xl font-bold text-sm bg-[#064E3B] hover:bg-[#047857] text-white shadow-md transition-all disabled:opacity-60 cursor-pointer flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <span>Transmitting Inquiry...</span>
              ) : (
                <>
                  <span>Submit Official Inquiry</span>
                  <Send className="w-4 h-4 text-amber-300" />
                </>
              )}
            </button>
            <p className="text-[11px] text-slate-400 text-center mt-2">
              All communications are confidential and processed in accordance with school admissions protocols.
            </p>
          </div>
        </form>
      )}
    </div>
  );
}

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-[#F8FAFC]">
      {/* Page Hero with Cinematic Campus Photo Background */}
      <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=2000&q=85"
            alt="P.P.M.H.S.S. Campus Contact Desk"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#021812] via-[#043324]/88 to-[#021812]/80" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.25),transparent_70%)]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-slate-300 mb-4">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-amber-300 font-semibold">Contact & Admissions</span>
          </nav>

          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-white/10 text-amber-300 border border-white/15">
              <Phone className="w-3.5 h-3.5" />
              Institutional Helpdesk
            </span>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight">
              Contact & Admissions Desk
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              We welcome prospective students, parents, and visitors to our campus in Kottukkara, Kondotty. Connect with our administrative offices below.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Split Grid */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Form (7 cols) */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="p-8 rounded-3xl bg-white shadow-xl border border-slate-100 text-center text-slate-500">
                    Loading Admissions Form...
                  </div>
                }
              >
                <ContactFormInner />
              </Suspense>
            </div>

            {/* Right Column: Contact Details & Map (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              {/* Dedicated Phone Lines Card */}
              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-md space-y-4">
                <h3 className="text-base font-bold text-[#064E3B] flex items-center gap-2">
                  <Phone className="w-4 h-4 text-amber-600" />
                  <span>Direct Telephone Lines</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                    <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      High School Office
                    </p>
                    <a
                      href={`tel:${SCHOOL_INFO.contact.phoneHS.replace(/\s+/g, "")}`}
                      className="text-base font-extrabold text-[#064E3B] hover:text-slate-900 transition-colors block mt-1"
                    >
                      {SCHOOL_INFO.contact.phoneHS}
                    </a>
                    <p className="text-[10px] text-slate-500 mt-0.5">Classes 8, 9 & 10 (KBPE)</p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                    <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      Higher Secondary Office
                    </p>
                    <a
                      href={`tel:${SCHOOL_INFO.contact.phoneHSE.replace(/\s+/g, "")}`}
                      className="text-base font-extrabold text-[#064E3B] hover:text-slate-900 transition-colors block mt-1"
                    >
                      {SCHOOL_INFO.contact.phoneHSE}
                    </a>
                    <p className="text-[10px] text-slate-500 mt-0.5">HSE Classes 11 & 12 (DHSE)</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2 text-xs text-slate-600">
                  <Mail className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <div>
                    <span className="text-slate-400">Official Inquiries: </span>
                    <a
                      href={`mailto:${SCHOOL_INFO.contact.email}`}
                      className="font-bold text-[#064E3B] hover:underline"
                    >
                      {SCHOOL_INFO.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 text-xs text-slate-600">
                  <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-800">Postal Address: </span>
                    <span>{SCHOOL_INFO.contact.address}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2 text-xs text-slate-600">
                  <Clock className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <span>{SCHOOL_INFO.contact.officeHours}</span>
                </div>
              </div>

              {/* Embedded Google Map Card */}
              <div className="rounded-3xl bg-white border border-slate-200 shadow-md overflow-hidden p-2">
                <div className="p-4 pb-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Location & Directions
                  </p>
                  <h4 className="text-sm font-bold text-[#064E3B]">
                    Kottukkara, Kondotty, Malappuram
                  </h4>
                </div>
                <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden border border-slate-100">
                  <iframe
                    title="P.P.M.H.S.S. Kottukkara Location Map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3913.68415715974!2d75.9529367!3d11.1448378!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba64e405a01fbaf%3A0xa6005b6fa72e50c4!2sPPMHSS%20Kottukkara!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full"
                  />
                </div>
              </div>

              {/* Social Media Channels */}
              <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Official Channels
                  </p>
                  <p className="text-sm font-bold text-[#064E3B]">
                    Connect on Social Media
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {[
                    { name: "Facebook", href: "https://facebook.com" },
                    { name: "Instagram", href: "https://instagram.com" },
                    { name: "YouTube", href: "https://youtube.com" },
                  ].map((s) => (
                    <a
                      key={s.name}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-[#064E3B] hover:text-white text-slate-700 text-xs font-bold transition-colors"
                    >
                      {s.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Portals Reference Strip */}
      <section id="portals" className="py-14 bg-slate-100/70 border-t border-slate-200 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-200 text-slate-800 border border-slate-300">
              <Lock className="w-3.5 h-3.5 text-[#064E3B]" />
              Quick Student & Parent Authentication
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#064E3B]">
              Institutional Web Portals
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Authorized gateways for enrolled students, guardians, and teaching faculty.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Student Corner Card */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 text-[#064E3B] flex items-center justify-center">
                    <School className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#064E3B]">
                      Students Corner
                    </h3>
                    <p className="text-xs text-slate-500">
                      Admission Number & DOB Login
                    </p>
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  Access examination schedules, previous year question banks, homework assignments, and notices for NCC, NSS, and SPC.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  alert(
                    "Student Portal Demo: For enrolled students, use your 5-digit Admission Number and Date of Birth as default credentials at the campus portal terminal."
                  )
                }
                className="w-full py-2.5 rounded-xl text-xs font-bold bg-[#064E3B] hover:bg-[#047857] text-white transition-colors cursor-pointer"
              >
                Access Students Corner
              </button>
            </div>

            {/* Parent Portal Card */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 text-[#064E3B] flex items-center justify-center">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#064E3B]">
                      Parents Login
                    </h3>
                    <p className="text-xs text-slate-500">
                      Registered Mobile OTP Access
                    </p>
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  Review daily attendance, term assessment marks, PTA meeting schedules, and submit leave requests directly to class teachers.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  alert(
                    "Parent Portal Demo: Login links are distributed via SMS OTP to each parent's registered mobile number during admission confirmation."
                  )
                }
                className="w-full py-2.5 rounded-xl text-xs font-bold bg-[#064E3B] hover:bg-slate-900 text-white transition-colors cursor-pointer"
              >
                Access Parents Portal
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions (FAQ) Accordion */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-800 border border-slate-200">
              <ShieldCheck className="w-3.5 h-3.5 text-[#064E3B]" />
              Help & Clarifications
            </span>
            <h2 className="text-3xl font-extrabold text-[#064E3B] tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-slate-600">
              Everything you need to know about enrollments, syllabus allotments, and visiting protocols.
            </p>
          </div>

          <div className="space-y-3">
            {FREQUENT_QUESTIONS.map((faq, idx) => {
              const isOpen = openFaq === idx;

              return (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-slate-200 overflow-hidden transition-all bg-slate-50 hover:bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between p-5 text-left font-bold text-sm sm:text-base text-[#064E3B] cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 flex-shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-white">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
