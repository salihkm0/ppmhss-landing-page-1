"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Award,
  ExternalLink,
  ChevronRight,
  Shield,
  Heart
} from "lucide-react";
import { SCHOOL_INFO } from "@/data/schoolData";

export default function Footer() {
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="bg-[#021812] text-slate-300 pt-16 pb-10 border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main 4-column footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: School Identity & Heritage (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden p-0.5 bg-slate-200 border border-slate-300 flex-shrink-0 shadow-md">
                <div className="w-full h-full rounded-full overflow-hidden bg-white flex items-center justify-center">
                  <Image
                    src="/images/school-logo.jpg"
                    alt="P.P.M.H.S.S. Crest"
                    width={48}
                    height={48}
                    className="object-contain"
                  />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-black text-white tracking-tight">
                  P.P.M.H.S.S. Kottukkara
                </h3>
                <p className="text-xs font-semibold text-amber-300">
                  Estd. 1976 • Golden Jubilee 1976–2026
                </p>
                <p className="text-[11px] text-slate-400 truncate max-w-xs">
                  {SCHOOL_INFO.fullName}
                </p>
              </div>
            </div>

            {/* Arabic Motto Banner */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/15">
              <span className="font-arabic text-xl text-amber-300 font-bold" dir="rtl">
                العلم نور
              </span>
              <span className="text-xs text-slate-300 font-medium border-l border-white/20 pl-2.5">
                {SCHOOL_INFO.mottoEnglish}
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Managed by the <strong>Nediyiruppu Muslim Educational Association</strong> ({SCHOOL_INFO.managementReg}).
              For over half a century, P.P.M.H.S.S. has served as a center of learning, moral character, and community development for over 4,500 students each year in Malappuram, Kerala.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/10 text-slate-200 border border-white/15">
                <Award className="w-3 h-3 text-amber-300" />
                School Code: {SCHOOL_INFO.schoolCode}
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/10 text-slate-200 border border-white/15">
                <Shield className="w-3 h-3 text-amber-300" />
                DHSE & KBPE Approved
              </span>
            </div>
          </div>

          {/* Column 2: Institute & Academics (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider border-b border-white/15 pb-2">
              Institute & Academics
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <Link href="/about" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-slate-500" />
                  <span>About Our 50-Year Heritage</span>
                </Link>
              </li>
              <li>
                <Link href="/institute/vision-mission" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-slate-500" />
                  <span>Vision, Mission & 4 Pillars</span>
                </Link>
              </li>
              <li>
                <Link href="/institute/administration" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-slate-500" />
                  <span>Administration & PTA Committee</span>
                </Link>
              </li>
              <li>
                <Link href="/academics/high-school" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-slate-500" />
                  <span>High School (Classes 8–10)</span>
                </Link>
              </li>
              <li>
                <Link href="/academics/higher-secondary" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-slate-500" />
                  <span>Higher Secondary Streams (DHSE)</span>
                </Link>
              </li>
              <li>
                <Link href="/academics/calendar" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-slate-500" />
                  <span>Academic Calendar 2025–26</span>
                </Link>
              </li>
              <li>
                <Link href="/academics/curriculum" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-slate-500" />
                  <span>Curriculum & Syllabus Downloads</span>
                </Link>
              </li>
              <li>
                <Link href="/academics/scholarships" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-slate-500" />
                  <span>Student Scholarships & Aid</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Resources & Campus Life (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider border-b border-white/15 pb-2">
              Resources & Life
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <Link href="/resources/previous-papers" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-slate-500" />
                  <span>Previous Question Papers</span>
                </Link>
              </li>
              <li>
                <Link href="/resources/question-bank" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-slate-500" />
                  <span>Practice Question Bank</span>
                </Link>
              </li>
              <li>
                <Link href="/resources/holiday-worksheets" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-slate-500" />
                  <span>Holiday Vacation Worksheets</span>
                </Link>
              </li>
              <li>
                <Link href="/resources/downloads" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-slate-500" />
                  <span>Circulars, Timetables & Forms</span>
                </Link>
              </li>
              <li>
                <Link href="/campus-life/facilities" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-slate-500" />
                  <span>Campus Facilities (4.5 Acres)</span>
                </Link>
              </li>
              <li>
                <Link href="/campus-life/co-curriculars" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-slate-500" />
                  <span>Arts, Clubs & Sports</span>
                </Link>
              </li>
              <li>
                <Link href="/campus-life/achievements" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-slate-500" />
                  <span>Achievements & Toppers</span>
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-slate-500" />
                  <span>Photo & Video Gallery</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Portals (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider border-b border-white/15 pb-2">
              Admissions & Contact
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-300 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-300 text-[11px] leading-relaxed block">
                    {SCHOOL_INFO.contact.address}
                  </span>
                  <a
                    href="https://maps.google.com/?q=PPMHSS+Kottukkara"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-300 hover:underline mt-0.5"
                  >
                    <span>View on Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <div className="mt-2 rounded-lg overflow-hidden border border-white/15 h-24 w-full bg-slate-900">
                    <iframe
                      title="P.P.M.H.S.S. Kottukkara Campus Map"
                      src="https://maps.google.com/maps?q=PPMHSS%20Kottukkara%20Kondotty%20Malappuram&t=&z=14&ie=UTF8&iwloc=&output=embed"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-full border-0 opacity-90 hover:opacity-100 transition-opacity"
                    />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                <span className="text-slate-400">HS: {SCHOOL_INFO.contact.phoneHS}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                <span className="text-slate-400">HSE: {SCHOOL_INFO.contact.phoneHSE}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                <a href={`mailto:${SCHOOL_INFO.contact.email}`} className="text-emerald-400 hover:underline">
                  {SCHOOL_INFO.contact.email}
                </a>
              </div>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <Link
                href="/admissions"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-700 hover:bg-emerald-600 text-white transition-colors"
              >
                <span>Admissions 2026–27 Guide</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
              <div className="flex items-center gap-2">
                <Link
                  href="/portals"
                  className="flex-1 text-center py-1.5 px-3 rounded-lg text-[11px] font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors"
                >
                  Portals Hub
                </Link>
                <Link
                  href="/alumni"
                  className="flex-1 text-center py-1.5 px-3 rounded-lg text-[11px] font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors"
                >
                  Alumni OSA
                </Link>
              </div>
              <div className="pt-1 flex items-center gap-2 text-[11px]">
                <span className="text-slate-400">Follow:</span>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2 py-1 rounded bg-white/10 hover:bg-white/20 text-slate-200 font-semibold transition-colors"
                >
                  Facebook
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2 py-1 rounded bg-white/10 hover:bg-white/20 text-slate-200 font-semibold transition-colors"
                >
                  Instagram
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2 py-1 rounded bg-white/10 hover:bg-white/20 text-slate-200 font-semibold transition-colors"
                >
                  YouTube
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {currentYear} P.P.M.H.S.S. Kottukkara. All Rights Reserved. Managed by Nediyiruppu Muslim Educational Association.
          </p>
          <div className="flex items-center gap-3">
            <span className="text-amber-300 font-semibold">
              Golden Jubilee 1976–2026 (50 Years)
            </span>
            <span>•</span>
            <Link href="/contact" className="hover:text-white transition-colors">
              Admissions Policy
            </Link>
            <span>•</span>
            <Link href="/portals" className="hover:text-white transition-colors">
              Staff & Student Gate
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
