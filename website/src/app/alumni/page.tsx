"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Users,
  GraduationCap,
  Calendar,
  Sparkles,
  HeartHandshake,
  Mail,
  Phone,
  CheckCircle2,
  ArrowRight,
  Globe
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { NOTABLE_ALUMNI } from "@/data/schoolExtendedData";
import { submitPublicInquiry } from "@/lib/api";

export default function AlumniPage() {
  const [aluForm, setAluForm] = useState({
    name: "",
    batchYear: "",
    stream: "High School (SSLC)",
    city: "",
    email: "",
    phone: "",
    profession: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [refId, setRefId] = useState("");

  const handleAlumniSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await submitPublicInquiry({
        type: "Alumni",
        name: aluForm.name,
        email: aluForm.email,
        phone: aluForm.phone,
        sectionOrBatch: `${aluForm.batchYear} • ${aluForm.stream}`,
        location: aluForm.city,
        organizationOrSchool: aluForm.profession,
      });
      setRefId(res.referenceId);
      setAluForm({
        name: "",
        batchYear: "",
        stream: "High School (SSLC)",
        city: "",
        email: "",
        phone: "",
        profession: "",
      });
    } catch (err) {
      alert(err instanceof Error ? err.message : "Registration failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        title="P.P.M.H.S.S. Alumni Network &"
        highlightedText="Old Students Association"
        subtitle="Spanning 50 graduating batches since 1976. Over 25,000 alumni worldwide shaping healthcare, technology, civil governance, academia, and global entrepreneurship."
        breadcrumbs={[{ label: "Alumni" }]}
      />

      {/* Association Overview */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 uppercase tracking-wider">
                50-Year Community Bond
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                P.P.M.H.S.S. Old Students Association (OSA)
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Founded to preserve the lifelong bond forged under our campus trees, the P.P.M.H.S.S. OSA connects generations of students across Kerala, the GCC, Europe, and the Americas. The association actively finances merit scholarships, career mentorship circles for current students, and campus infrastructure development.
              </p>
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200">
                <div>
                  <span className="text-2xl font-black text-[#064E3B] font-mono">25,000+</span>
                  <p className="text-xs text-slate-500 font-medium">Global Alumni</p>
                </div>
                <div>
                  <span className="text-2xl font-black text-teal-800 font-mono">50</span>
                  <p className="text-xs text-slate-500 font-medium">Graduating Batches</p>
                </div>
                <div>
                  <span className="text-2xl font-black text-amber-700 font-mono">6 Chapters</span>
                  <p className="text-xs text-slate-500 font-medium">Kerala & GCC</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 p-7 rounded-3xl bg-emerald-950 text-white shadow-lg space-y-4">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                Golden Jubilee Milestone (1976–2026)
              </span>
              <h3 className="text-xl sm:text-2xl font-bold">
                Grand Global Alumni Reunion (Ormakkoot)
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Join thousands of batchmates on campus ground in Kottukkara for our 50th Anniversary Reunion. Reminisce with veteran teachers and celebrate half a century of shared heritage.
              </p>
              <div className="pt-2">
                <a
                  href="#register"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold bg-amber-400 hover:bg-amber-300 text-slate-950 transition-colors shadow-xs"
                >
                  <span>Register for Golden Jubilee Meet</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Notable Alumni Profiles */}
          <div className="mb-16">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 uppercase tracking-wider">
                Alumni Testimonials
              </span>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight mt-2">
                Voices of Our Distinguished Alumni
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Reflecting on how the values, discipline, and education at Kottukkara shaped their journeys.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {NOTABLE_ALUMNI.map((alumnus, idx) => (
                <div
                  key={idx}
                  className="p-7 rounded-3xl bg-white border border-slate-200 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start gap-4 mb-4">
                      <div className="relative w-16 h-16 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0 border border-slate-200">
                        <Image
                          src={alumnus.image}
                          alt={alumnus.name}
                          fill
                          className="object-cover object-top"
                        />
                      </div>
                      <div>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-[#064E3B] border border-emerald-200">
                          {alumnus.batch}
                        </span>
                        <h3 className="text-lg font-bold text-slate-900 mt-1">
                          {alumnus.name}
                        </h3>
                        <p className="text-xs font-semibold text-emerald-800">
                          {alumnus.currentRole} • {alumnus.organization}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          {alumnus.location}
                        </p>
                      </div>
                    </div>

                    <blockquote className="text-xs sm:text-sm text-slate-600 italic leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
                      &quot;{alumnus.testimonial}&quot;
                    </blockquote>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Registration Form & Coordinator Contacts */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10" id="register">
            {/* Left 7 Cols: Registration Form */}
            <div className="lg:col-span-7 bg-white p-7 sm:p-8 rounded-3xl border border-slate-200 shadow-xs">
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-wider">
                Alumni Network Directory
              </span>
              <h3 className="text-2xl font-bold text-slate-900 mt-3 mb-1">
                Alumni Registration Form
              </h3>
              <p className="text-xs text-slate-600 mb-6">
                Register to stay connected, receive Golden Jubilee newsletters, and participate in alumni mentorship.
              </p>

              <form onSubmit={handleAlumniSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={aluForm.name}
                      onChange={(e) => setAluForm({ ...aluForm, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Graduation Year / Batch *
                    </label>
                    <input
                      type="text"
                      required
                      value={aluForm.batchYear}
                      onChange={(e) => setAluForm({ ...aluForm, batchYear: e.target.value })}
                      placeholder="e.g. 1998 or 2015"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Section / Stream
                    </label>
                    <select
                      value={aluForm.stream}
                      onChange={(e) => setAluForm({ ...aluForm, stream: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-white"
                    >
                      <option>High School (SSLC)</option>
                      <option>HSE Science (PCMB)</option>
                      <option>HSE Computer Science</option>
                      <option>HSE Commerce</option>
                      <option>HSE Humanities</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Current City / Country *
                    </label>
                    <input
                      type="text"
                      required
                      value={aluForm.city}
                      onChange={(e) => setAluForm({ ...aluForm, city: e.target.value })}
                      placeholder="e.g. Dubai, UAE / Calicut, India"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={aluForm.email}
                      onChange={(e) => setAluForm({ ...aluForm, email: e.target.value })}
                      placeholder="you@email.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      WhatsApp / Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={aluForm.phone}
                      onChange={(e) => setAluForm({ ...aluForm, phone: e.target.value })}
                      placeholder="+91 / +971"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Current Profession / Organization
                  </label>
                  <input
                    type="text"
                    value={aluForm.profession}
                    onChange={(e) => setAluForm({ ...aluForm, profession: e.target.value })}
                    placeholder="e.g. Software Engineer at Infosys / Doctor at Govt Hospital"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                {refId ? (
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                    <p className="text-sm font-bold text-[#064E3B]">
                      Alumni Registration Confirmed!
                    </p>
                    <p className="inline-block px-3 py-1 rounded-full bg-white border border-emerald-200 text-xs font-mono font-bold text-[#064E3B]">
                      Membership Ref: {refId}
                    </p>
                  </div>
                ) : (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 rounded-full text-xs font-bold bg-[#064E3B] hover:bg-emerald-800 text-white transition-colors shadow-sm cursor-pointer disabled:opacity-60"
                  >
                    {submitting ? "Submitting..." : "Submit Alumni Membership Registration →"}
                  </button>
                )}
              </form>
            </div>

            {/* Right 5 Cols: Coordinator Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-7 rounded-3xl bg-slate-100 border border-slate-200">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Contact Officials
                </span>
                <h3 className="text-xl font-bold text-slate-900 mt-2 mb-4">
                  Alumni Relations Coordinators
                </h3>

                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-white border border-slate-200">
                    <h4 className="text-sm font-bold text-slate-900">Sri. K.V. Basheer Master</h4>
                    <p className="text-xs text-emerald-800 font-medium">Faculty Coordinator (Alumni Desk)</p>
                    <p className="text-xs text-slate-600 mt-1">Phone: +91 94471 98765 • Email: alumni.ppmhss@gmail.com</p>
                  </div>

                  <div className="p-4 rounded-xl bg-white border border-slate-200">
                    <h4 className="text-sm font-bold text-slate-900">Adv. Mohammed Musthafa</h4>
                    <p className="text-xs text-teal-800 font-medium">General Secretary, P.P.M.H.S.S. OSA</p>
                    <p className="text-xs text-slate-600 mt-1">Phone: +91 98460 12345 • Location: Kottukkara Campus</p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200/80 text-xs text-slate-600">
                  <p>
                    <strong>Overseas Chapters: </strong>UAE (Dubai/Abu Dhabi), Saudi Arabia (Jeddah/Riyadh), Qatar (Doha), and Kuwait. Contact the central coordinator for local chapter linkages.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

