import React from "react";
import Link from "next/link";
import {
  GraduationCap,
  Users,
  CalendarCheck,
  ArrowRight,
  Phone,
  Mail,
  Sparkles,
  ShieldCheck
} from "lucide-react";
import { SCHOOL_INFO } from "@/data/schoolData";
import { StaggerContainer, StaggerItem, ScrollReveal } from "@/components/ui/ScrollReveal";

export default function QuickPortalBanner() {
  const portals = [
    {
      title: "Students Corner",
      subtitle: "Exam Timetables, Hall Tickets & Clubs",
      description: "Access learning materials, previous year question banks, and activity notices for NCC, NSS, and SPC.",
      icon: GraduationCap,
      href: "/portals",
      buttonText: "Enter Student Portal",
      badge: "Student Access",
    },
    {
      title: "Parents Login",
      subtitle: "Attendance, Reports & Communication",
      description: "Track your ward's attendance records, term evaluation marks, and communicate directly with educators.",
      icon: Users,
      href: "/portals",
      buttonText: "Parent Portal Access",
      badge: "Secure Portal",
    },
    {
      title: "Admissions & Campus Visit",
      subtitle: "Join the Golden Jubilee Batch",
      description: "Direct guidance for Standard 8–10 (High School) and Standard 11 (Higher Secondary Science, CS, Commerce, Humanities).",
      icon: CalendarCheck,
      href: "/admissions#inquiry",
      buttonText: "Inquire for Admissions",
      badge: "2026–27 Open",
    },
  ];

  return (
    <section className="py-20 bg-[#021812] text-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.18),transparent_65%)]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Banner Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-white/10 text-amber-300 border border-white/15">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            Digital Gateways
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Connected School Community
          </h2>
          <p className="text-sm sm:text-base text-slate-200">
            Dedicated digital portals designed for our students, guardians, and prospective admission applicants.
          </p>
        </div>

        {/* 3 Portal Cards with Frosted Glassmorphism & Staggered Scroll Animation */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6" stagger={0.1}>
          {portals.map((portal) => {
            const Icon = portal.icon;

            return (
              <StaggerItem key={portal.title}>
                <div
                  className="rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 p-7 flex flex-col justify-between hover:bg-white/15 hover:border-white/35 transition-all duration-300 shadow-xl group hover:-translate-y-1.5 h-full"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-amber-300 group-hover:scale-105 transition-transform shadow-xs">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/10 backdrop-blur-md text-slate-200 border border-white/20">
                        {portal.badge}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-1">
                      {portal.title}
                    </h3>
                    <p className="text-xs font-medium text-amber-300 mb-3">
                      {portal.subtitle}
                    </p>
                    <p className="text-xs text-slate-300 leading-relaxed mb-6">
                      {portal.description}
                    </p>
                  </div>

                  <Link
                    href={portal.href}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm bg-white text-[#064E3B] hover:bg-emerald-50 hover:shadow-md transition-all text-center"
                  >
                    <span>{portal.buttonText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Quick Help Strip */}
        <div className="mt-12 p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-amber-300" />
            <span>Need assistance with portals or admission documentation?</span>
          </div>
          <div className="flex items-center gap-4 font-semibold text-white">
            <a
              href={`tel:${SCHOOL_INFO.contact.phoneHS.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 hover:text-amber-300 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-slate-300" />
              <span>HS: {SCHOOL_INFO.contact.phoneHS}</span>
            </a>
            <span className="text-slate-500">|</span>
            <a
              href={`mailto:${SCHOOL_INFO.contact.email}`}
              className="inline-flex items-center gap-1.5 hover:text-amber-300 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-slate-300" />
              <span>{SCHOOL_INFO.contact.email}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
