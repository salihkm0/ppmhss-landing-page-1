"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Users,
  Award,
  Phone,
  Mail,
  Calendar,
  CheckCircle2,
  FileText,
  ShieldCheck,
  Building,
  UserCheck
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { LEADERSHIP_MESSAGES, SCHOOL_INFO, type LeadershipMessage } from "@/data/schoolData";
import { PTA_COMMITTEE, PTA_ACTIVITIES } from "@/data/schoolExtendedData";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/ScrollReveal";
import { fetchPublicCollection } from "@/lib/api";

interface PtaMemberRecord {
  id?: string;
  _id?: string;
  role: string;
  name: string;
  designation: string;
  category: string;
  image?: string;
  contact?: string;
}

interface GovernanceMemberRecord {
  _id?: string;
  category: "Management Committee" | "Former Principal" | "Former Headmaster";
  name: string;
  role: string;
  tenure?: string;
  qualificationOrNote?: string;
  image?: string;
}

export default function AdministrationPage() {
  const [leaders, setLeaders] = useState<LeadershipMessage[]>([]);
  const [ptaMembers, setPtaMembers] = useState<PtaMemberRecord[]>([]);
  const [governance, setGovernance] = useState<GovernanceMemberRecord[]>([]);

  useEffect(() => {
    fetchPublicCollection<LeadershipMessage[]>("/leadership", LEADERSHIP_MESSAGES).then(
      (data) => {
        if (Array.isArray(data) && data.length > 0) setLeaders(data);
      }
    );
    fetchPublicCollection<PtaMemberRecord[]>("/pta", PTA_COMMITTEE).then((data) => {
      if (Array.isArray(data) && data.length > 0) setPtaMembers(data);
    });
    fetchPublicCollection<GovernanceMemberRecord[]>("/governance", []).then((data) => {
      if (Array.isArray(data)) setGovernance(data);
    });
  }, []);

  const manager = leaders.find((l) => l.id === "manager" || l.role?.toLowerCase().includes("manager")) || leaders[0];
  const principal = leaders.find((l) => l.id === "principal" || l.role?.toLowerCase().includes("principal")) || leaders[2];
  const headmaster = leaders.find((l) => l.id === "headmaster" || l.role?.toLowerCase().includes("head")) || leaders[3];
  const secretary = leaders.find((l) => l.id === "secretary" || l.role?.toLowerCase().includes("secretary")) || leaders[1];

  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        title="School Administration &"
        highlightedText="PTA Governance"
        subtitle="Guided by the Nediyiruppu Muslim Educational Association (Estd. 1976), our administrative leadership and parent-teacher partnership ensure academic rigor, moral integrity, and student well-being."
        breadcrumbs={[
          { label: "Institute", href: "/about" },
          { label: "Administration" }
        ]}
      />

      {/* Main Leadership Section */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 uppercase tracking-wider">
              Executive Leadership
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3">
              Visionary Leadership Steering 50 Years of Excellence
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Our leadership combines community dedication, educational vision, and decades of instructional expertise.
            </p>
          </div>

          {/* Leaders Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Manager Card */}
            {manager && (
              <div className="rounded-3xl bg-white p-6 sm:p-7 border border-slate-200/90 shadow-sm hover:shadow-md transition-all">
                <div className="flex flex-col sm:flex-row gap-5 items-start">
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0 border-2 border-emerald-100 shadow-sm">
                    <Image
                      src={manager.image}
                      alt={manager.name}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="flex-1">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200">
                      {manager.role}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 mt-1.5">
                      {manager.name}
                    </h3>
                    <p className="text-xs font-medium text-emerald-700 mt-0.5">
                      {manager.designationNote}
                    </p>
                    <p className="text-xs text-slate-600 mt-2.5 italic leading-relaxed bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      &quot;{manager.shortQuote}&quot;
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Principal Card */}
            {principal && (
              <div className="rounded-3xl bg-white p-6 sm:p-7 border border-slate-200/90 shadow-sm hover:shadow-md transition-all">
                <div className="flex flex-col sm:flex-row gap-5 items-start">
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0 border-2 border-emerald-100 shadow-sm">
                    <Image
                      src={principal.image}
                      alt={principal.name}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="flex-1">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-teal-50 text-teal-800 border border-teal-200">
                      {principal.role}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 mt-1.5">
                      {principal.name}
                    </h3>
                    <p className="text-xs font-medium text-teal-700 mt-0.5">
                      {principal.designationNote}
                    </p>
                    <p className="text-xs text-slate-600 mt-2.5 italic leading-relaxed bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      &quot;{principal.shortQuote}&quot;
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Headmaster Card */}
            {headmaster && (
              <div className="rounded-3xl bg-white p-6 sm:p-7 border border-slate-200/90 shadow-sm hover:shadow-md transition-all">
                <div className="flex flex-col sm:flex-row gap-5 items-start">
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0 border-2 border-emerald-100 shadow-sm">
                    <Image
                      src={headmaster.image}
                      alt={headmaster.name}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="flex-1">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-amber-50 text-amber-800 border border-amber-200">
                      {headmaster.role}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 mt-1.5">
                      {headmaster.name}
                    </h3>
                    <p className="text-xs font-medium text-amber-700 mt-0.5">
                      {headmaster.designationNote}
                    </p>
                    <p className="text-xs text-slate-600 mt-2.5 italic leading-relaxed bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      &quot;{headmaster.shortQuote}&quot;
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* General Secretary Card */}
            {secretary && (
              <div className="rounded-3xl bg-white p-6 sm:p-7 border border-slate-200/90 shadow-sm hover:shadow-md transition-all">
                <div className="flex flex-col sm:flex-row gap-5 items-start">
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0 border-2 border-emerald-100 shadow-sm">
                    <Image
                      src={secretary.image}
                      alt={secretary.name}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="flex-1">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200">
                      {secretary.role}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 mt-1.5">
                      {secretary.name}
                    </h3>
                    <p className="text-xs font-medium text-emerald-700 mt-0.5">
                      {secretary.designationNote}
                    </p>
                    <p className="text-xs text-slate-600 mt-2.5 italic leading-relaxed bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      &quot;{secretary.shortQuote}&quot;
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* PTA (Parent-Teacher Association) Section */}
      <section className="py-16 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 uppercase tracking-wider">
                Community Partnership
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-2">
                Parent-Teacher Association (PTA)
              </h2>
              <p className="text-sm text-slate-600 mt-1 max-w-2xl">
                The PTA is an active pillar of P.P.M.H.S.S. Kottukkara, fostering democratic collaboration between educators and families to advance student academic, infrastructural, and moral welfare.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                Term: 2025–2026 Committee
              </span>
            </div>
          </div>

          {/* PTA Objectives & Key Activities */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
            {PTA_ACTIVITIES.map((act, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 text-[#064E3B] flex items-center justify-center font-bold text-sm mb-3">
                  0{idx + 1}
                </div>
                <h4 className="text-sm font-bold text-slate-900 leading-snug">
                  {act.title}
                </h4>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  {act.description}
                </p>
              </div>
            ))}
          </div>

          {/* PTA Executive Committee Cards */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#064E3B] text-white flex items-center justify-center">
                  <Users className="w-4 h-4 text-emerald-300" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black text-slate-900">
                    PTA Executive Committee Members (2025–26)
                  </h3>
                  <p className="text-xs text-slate-500">
                    Approved by General Body
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {ptaMembers.map((m, idx) => (
                <div
                  key={m._id || m.id || idx}
                  className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col"
                >
                  <div className="relative h-56 w-full bg-gradient-to-br from-[#021812] via-[#064E3B] to-[#047835] flex items-center justify-center overflow-hidden">
                    {m.image ? (
                      <Image
                        src={m.image}
                        alt={m.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-top"
                      />
                    ) : (
                      <div className="w-20 h-20 rounded-full bg-white/15 border border-white/25 backdrop-blur-md flex items-center justify-center text-2xl font-black text-white tracking-wider">
                        {m.name.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                    <span
                      className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-bold backdrop-blur-md border ${
                        m.category === "Executive"
                          ? "bg-emerald-950/80 text-emerald-200 border-emerald-400/30"
                          : m.category === "Parent Representative"
                          ? "bg-amber-950/80 text-amber-200 border-amber-400/30"
                          : "bg-slate-900/80 text-slate-200 border-white/20"
                      }`}
                    >
                      {m.category}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#047835]">
                        {m.role}
                      </p>
                      <h4 className="text-base font-black text-slate-900 mt-1">
                        {m.name}
                      </h4>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        {m.designation}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                      <span className="font-medium">Contact</span>
                      <span className="font-mono font-semibold text-slate-700">
                        {m.contact || "Via School Office"}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Meeting Schedule & Contact Banner */}
          <div className="mt-8 p-6 rounded-2xl bg-emerald-50 border border-emerald-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-700 text-white flex items-center justify-center flex-shrink-0">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#064E3B]">
                  Next PTA General Body & Executive Meeting
                </h4>
                <p className="text-xs text-slate-600">
                  Scheduled every second Saturday of the term at 2:00 PM in the School Main Auditorium.
                </p>
              </div>
            </div>
            <Link
              href="/contact#inquiry"
              className="px-5 py-2.5 rounded-full text-xs font-bold bg-[#064E3B] text-white hover:bg-emerald-800 transition-colors whitespace-nowrap shadow-xs"
            >
              Contact PTA Coordinator →
            </Link>
          </div>
        </div>
      </section>

      {/* Management Committee & Former Principals / Headmasters */}
      {governance.length > 0 && (
        <section className="py-16 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            {governance.filter((g) => g.category === "Management Committee").length > 0 && (
              <div>
                <div className="mb-8">
                  <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 uppercase tracking-wider">
                    Nediyiruppu MEA
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
                    School Management Committee
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {governance
                    .filter((g) => g.category === "Management Committee")
                    .map((m, idx) => (
                      <div
                        key={m._id || idx}
                        className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-[#047835]/40 shadow-xs hover:shadow-md transition-all flex flex-col items-center text-center"
                      >
                        <div className="relative w-20 h-20 rounded-full overflow-hidden bg-emerald-100 border-2 border-amber-400/60 flex items-center justify-center text-sm font-bold text-[#064E3B] mb-3">
                          {m.image ? (
                            <Image src={m.image} alt={m.name} fill sizes="80px" className="object-cover object-top" />
                          ) : (
                            <span>{m.name.slice(0, 2).toUpperCase()}</span>
                          )}
                        </div>
                        <h3 className="text-sm font-bold text-slate-900">{m.name}</h3>
                        <p className="text-xs font-semibold text-[#064E3B] mt-0.5">{m.role}</p>
                        {m.tenure && (
                          <p className="text-[11px] text-slate-500 mt-1">{m.tenure}</p>
                        )}
                      </div>
                    ))}
                </div>
              </div>
            )}

            {governance.filter((g) => g.category !== "Management Committee").length > 0 && (
              <div>
                <div className="mb-8">
                  <span className="text-xs font-bold text-amber-800 bg-amber-50 px-3 py-1 rounded-full border border-amber-200 uppercase tracking-wider">
                    Honor Roll of Service
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
                    Former Principals &amp; Headmasters
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {governance
                    .filter((g) => g.category !== "Management Committee")
                    .map((m, idx) => (
                      <div
                        key={m._id || idx}
                        className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-[#047835]/40 shadow-xs hover:shadow-md transition-all flex flex-col items-center text-center"
                      >
                        <div className="relative w-20 h-20 rounded-full overflow-hidden bg-slate-100 border-2 border-emerald-700/30 flex items-center justify-center text-sm font-bold text-[#064E3B] mb-3">
                          {m.image ? (
                            <Image src={m.image} alt={m.name} fill sizes="80px" className="object-cover object-top" />
                          ) : (
                            <span>{m.name.slice(0, 2).toUpperCase()}</span>
                          )}
                        </div>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 mb-1.5">
                          {m.category}
                        </span>
                        <h3 className="text-sm font-bold text-slate-900">{m.name}</h3>
                        <p className="text-xs font-semibold text-[#064E3B] mt-0.5">{m.role}</p>
                        {m.tenure && (
                          <p className="text-[11px] font-mono text-slate-500 mt-1">{m.tenure}</p>
                        )}
                        {m.qualificationOrNote && (
                          <p className="text-[11px] text-slate-500 mt-1">{m.qualificationOrNote}</p>
                        )}
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}

