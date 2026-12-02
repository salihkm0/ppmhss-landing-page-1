"use client";

import React from "react";
import Link from "next/link";
import { Phone, Mail, Award, Lock, Sparkles, ArrowRight } from "lucide-react";
import { SCHOOL_INFO } from "@/data/schoolData";

export default function TopUtilityBar() {
  return (
    <div className="bg-[#021812] text-slate-300 text-xs py-2 border-b border-white/10 hidden md:block select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Left: Affiliation & School Code */}
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-amber-300 font-semibold border border-white/15 text-[11px]">
            <Award className="w-3.5 h-3.5 text-amber-300" />
            School Code: {SCHOOL_INFO.schoolCode}
          </span>
          <span className="text-slate-400 text-[11px]">
            Affiliated to KBPE & DHSE Kerala • Celebrating 50 Years (1976–2026)
          </span>
        </div>

        {/* Right: Phone, Email & Portal links */}
        <div className="flex items-center gap-5 text-[11px]">
          <div className="flex items-center gap-4 text-slate-300">
            <a
              href={`tel:${SCHOOL_INFO.contact.phoneHS.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              title="High School Office"
            >
              <Phone className="w-3 h-3 text-emerald-400" />
              <span>HS: {SCHOOL_INFO.contact.phoneHS}</span>
            </a>
            <span className="text-slate-600">•</span>
            <a
              href={`tel:${SCHOOL_INFO.contact.phoneHSE.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              title="Higher Secondary Office"
            >
              <Phone className="w-3 h-3 text-emerald-400" />
              <span>HSE: {SCHOOL_INFO.contact.phoneHSE}</span>
            </a>
            <span className="text-slate-600">•</span>
            <a
              href={`mailto:${SCHOOL_INFO.contact.email}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3 h-3 text-emerald-400" />
              <span>{SCHOOL_INFO.contact.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-2 pl-3 border-l border-white/15">
            <Link
              href="/contact?tab=portal#portals"
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/10 hover:bg-white/20 text-slate-200 transition-colors"
            >
              <Lock className="w-3 h-3 text-amber-300" />
              <span>Parents Login</span>
            </Link>
            <Link
              href="/contact?tab=portal#portals"
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 transition-colors"
            >
              <Sparkles className="w-3 h-3 text-emerald-300" />
              <span>Students Corner</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
