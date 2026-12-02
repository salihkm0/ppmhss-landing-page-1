import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  Compass,
  Sparkles,
  Award,
  Users,
  Globe2,
  TrendingUp,
  Lightbulb,
  CheckCircle2,
  ChevronRight,
  ArrowRight
} from "lucide-react";
import AcademicsSubnav from "@/components/ui/AcademicsSubnav";
import { SCHOOL_INFO } from "@/data/schoolData";

export const metadata: Metadata = {
  title: "Our Vision & 2030 Horizons | P.P.M.H.S.S. Kottukkara",
  description:
    "Explore the official vision statement of P.P.M.H.S.S. Kottukkara: Providing quality education par excellence for everyone and holding high standards for the community.",
};

export default function VisionPage() {
  const visionPillars = [
    {
      title: "Democratizing Academic Excellence",
      subtitle: "Benchmark Quality Without Barriers",
      description: "Delivering high-standard secondary education to every household in Kottukkara and Kondotty.",
      icon: Award,
      metrics: "Equal Access Across All Tiers",
    },
    {
      title: "Regional Female Empowerment",
      subtitle: "Educating Generations of Families",
      description: "Over 50% of our 4,500+ student body are young women. Educating a girl transforms an entire family and uplifts societal literacy for generations.",
      icon: Users,
      metrics: "50%+ Female Enrollment",
    },
    {
      title: "Future-Ready STEM & Digital Literacy",
      subtitle: "Preparing for 21st-Century Higher Education",
      description: "Modernizing science laboratories, high-speed IT workstations, coding societies, and problem-solving workshops for tomorrow’s opportunities.",
      icon: Lightbulb,
      metrics: "100+ Networked Workstations",
    },
    {
      title: "Global Citizenship with Local Character",
      subtitle: "Rooted in Ethics, Soaring Globally",
      description: "Shaping responsible citizens anchored in moral integrity, environmental stewardship, cultural heritage, and universal respect.",
      icon: Globe2,
      metrics: "45,000+ Alumni Worldwide",
    },
  ];

  return (
    <div className="bg-[#F8FAFC]">
      {/* Header Banner with Cinematic Campus Photo Background */}
      <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=2000&q=85"
            alt="P.P.M.H.S.S. Vision"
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
            <span className="text-slate-400">Academics</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-amber-300 font-semibold">Our Vision</span>
          </nav>

          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-white/10 text-amber-300 border border-white/15">
              <Compass className="w-3.5 h-3.5" />
              Strategic Horizons
            </span>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight">
              Our Vision for the Next 50 Years
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              Elevating community standards, democratizing quality pedagogy, and molding responsible, ethical citizens.
            </p>
          </div>
        </div>
      </section>

      {/* Shared Academics Navigation Bar */}
      <AcademicsSubnav />

      {/* Main Vision Statement Card */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-white border border-slate-200 shadow-md relative overflow-hidden">
            <div className="max-w-4xl space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-800 border border-slate-200">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                The P.P.M.H.S.S. Vision Statement
              </span>

              <blockquote className="text-2xl sm:text-3xl font-extrabold text-[#064E3B] leading-snug">
                &ldquo;{SCHOOL_INFO.vision}&rdquo;
              </blockquote>

              <p className="text-sm text-slate-600 leading-relaxed">
                We believe that quality education is not a luxury, but a fundamental foundation that belongs to every child in our community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Vision Imperatives */}
      <section className="py-12 pb-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-200 text-slate-800 border border-slate-300">
              <TrendingUp className="w-3.5 h-3.5 text-[#064E3B]" />
              Strategic Horizons
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#064E3B] tracking-tight">
              Vision Imperatives & Community Impact
            </h2>
            <p className="text-sm text-slate-600">
              Our roadmap for building a competitive, socially conscious institution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {visionPillars.map((pillar) => {
              const Icon = pillar.icon;

              return (
                <div
                  key={pillar.title}
                  className="rounded-3xl bg-white border border-slate-200 p-7 sm:p-8 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center">
                        <Icon className="w-7 h-7 text-[#064E3B]" />
                      </div>
                      <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-[#064E3B] border border-slate-200">
                        {pillar.metrics}
                      </span>
                    </div>

                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {pillar.subtitle}
                    </span>
                    <h3 className="text-2xl font-black text-[#064E3B] mt-1 mb-3">
                      {pillar.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed mb-6">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-medium text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-[#064E3B] flex-shrink-0" />
                    <span>2026–2030 Golden Jubilee Priority</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Community Impact Stats Strip */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div className="p-4">
              <p className="text-3xl sm:text-4xl font-black text-[#064E3B]">50+</p>
              <p className="text-xs sm:text-sm font-semibold text-slate-700 mt-1">Years of Service</p>
              <p className="text-[11px] text-slate-400">Founded in 1976</p>
            </div>
            <div className="p-4">
              <p className="text-3xl sm:text-4xl font-black text-[#064E3B]">4,500+</p>
              <p className="text-xs sm:text-sm font-semibold text-slate-700 mt-1">Enrolled Scholars</p>
              <p className="text-[11px] text-slate-400">Across 71+ Divisions</p>
            </div>
            <div className="p-4">
              <p className="text-3xl sm:text-4xl font-black text-[#064E3B]">50%+</p>
              <p className="text-xs sm:text-sm font-semibold text-slate-700 mt-1">Girls Enrollment</p>
              <p className="text-[11px] text-slate-400">Regional Progress</p>
            </div>
            <div className="p-4">
              <p className="text-3xl sm:text-4xl font-black text-[#064E3B]">100%</p>
              <p className="text-xs sm:text-sm font-semibold text-slate-700 mt-1">Smart Classrooms</p>
              <p className="text-[11px] text-slate-400">Digital Interactive Panels</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-14 bg-[#064E3B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1">
            <h3 className="text-2xl font-black">
              Join Our Academic Community
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Inquire today for High School and Higher Secondary admissions.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/academics/about"
              className="px-6 py-3 rounded-xl text-sm font-bold bg-white text-[#064E3B] hover:bg-slate-100 transition-colors shadow-sm"
            >
              View Streams & Combinations
            </Link>
            <Link
              href="/contact#inquiry"
              className="px-6 py-3 rounded-xl text-sm font-bold bg-amber-400 hover:bg-amber-300 text-slate-950 transition-colors shadow-sm"
            >
              Contact Admissions Desk
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
