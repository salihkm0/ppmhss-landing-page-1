"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  History,
  Sparkles,
  Users,
  Building,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  School
} from "lucide-react";
import {
  SCHOOL_INFO,
  TIMELINE_MILESTONES,
  CAMPUS_FACILITIES
} from "@/data/schoolData";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/ScrollReveal";
import PageHero from "@/components/ui/PageHero";
import { fetchPublicCollection } from "@/lib/api";

const DEFAULT_ABOUT_SETTINGS = {
  aboutOriginHeading: "From 112 Students to a Regional Educational Center",
  aboutOriginBody:
    "In 1976, rural Kottukkara lacked secondary school facilities for local children. Families often had to travel long distances or discontinue schooling early, affecting young girls and underprivileged students.\n\nMoved by this need, community elders established the Nediyiruppu Muslim Educational Association in tribute to the venerable Panakkad Pookoyathangal. The school commenced operations with three classrooms and 112 students.\n\nThrough persistent community support and dedicated faculty, the institution expanded steadily. In 2000, it attained Higher Secondary status, adding Science, Computer Science, Commerce, and Sociology streams to empower local youth.",
  aboutOriginImage:
    "https://ppmhsskottukkara.com/wp-content/uploads/2018/08/1-768x363.jpg",
  associationName: "Nediyiruppu Muslim Educational Association",
  associationDescription: `Registered under the Societies Registration Act 1860 (${SCHOOL_INFO.managementReg}), the Association has guided P.P.M.H.S.S. Kottukkara with transparency, community accountability, and dedication to educational progress.`,
  associationPillar1Title: "Inclusive Community Access",
  associationPillar1Desc:
    "Welcoming students of all communities, social strata, and backgrounds into a harmonious atmosphere.",
  associationPillar2Title: "Continuous Reinvestment",
  associationPillar2Desc:
    "Resources consistently directed toward modern laboratories, digital classrooms, and student welfare.",
  legacyAlumniCount: "45,000+",
};

export default function AboutPage() {
  const [aboutSettings, setAboutSettings] = useState(DEFAULT_ABOUT_SETTINGS);
  const [milestones, setMilestones] = useState<typeof TIMELINE_MILESTONES>([]);

  useEffect(() => {
    fetchPublicCollection<Partial<typeof DEFAULT_ABOUT_SETTINGS>>(
      "/settings",
      DEFAULT_ABOUT_SETTINGS
    ).then((res) => {
      if (res) setAboutSettings((prev) => ({ ...prev, ...res }));
    });
    fetchPublicCollection<typeof TIMELINE_MILESTONES>(
      "/milestones",
      TIMELINE_MILESTONES
    ).then((data) => {
      if (Array.isArray(data) && data.length > 0) setMilestones(data);
    });
  }, []);

  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        title="Five Decades of Illuminating Minds &"
        highlightedText="Empowering Society"
        subtitle="Panakkad Pookoyathangal Memorial Higher Secondary School (P.P.M.H.S.S. Kottukkara) has stood as a bastion of inclusive, value-grounded education in Malappuram district for half a century."
        breadcrumbs={[{ label: "About Our Heritage" }]}
        folder="/frames-about"
        totalFrames={120}
      />

      {/* Heritage Overview Snapshot Cards - Clean Minimal Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 sm:-mt-12 relative z-20">
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-5" stagger={0.12}>
          {/* Card 1: Founded */}
          <StaggerItem>
            <div className="h-full p-5 sm:p-6 rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200/80 shadow-md hover:border-emerald-300 hover:shadow-lg transition-all duration-300 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#064E3B] border border-emerald-100 flex items-center justify-center flex-shrink-0">
                <School className="w-6 h-6" />
              </div>
              <div>
                <span className="text-2xl font-black text-[#064E3B] tracking-tight">1976</span>
                <h3 className="text-sm font-bold text-slate-800 leading-snug">
                  Founded by Nediyiruppu MEA
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Reg. No. S. 22/75 (Act 1860)
                </p>
              </div>
            </div>
          </StaggerItem>

          {/* Card 2: Campus Strength */}
          <StaggerItem>
            <div className="h-full p-5 sm:p-6 rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200/80 shadow-md hover:border-emerald-300 hover:shadow-lg transition-all duration-300 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#064E3B] border border-emerald-100 flex items-center justify-center flex-shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <span className="text-2xl font-black text-[#064E3B] tracking-tight">4,500+</span>
                <h3 className="text-sm font-bold text-slate-800 leading-snug">
                  Scholars Enrolled
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Classes 8 to 12 • 71+ Divisions
                </p>
              </div>
            </div>
          </StaggerItem>

          {/* Card 3: Recognitions */}
          <StaggerItem>
            <div className="h-full p-5 sm:p-6 rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200/80 shadow-md hover:border-emerald-300 hover:shadow-lg transition-all duration-300 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#064E3B] border border-emerald-100 flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <span className="text-2xl font-black text-[#064E3B] tracking-tight">Code: 18083</span>
                <h3 className="text-sm font-bold text-slate-800 leading-snug">
                  KBPE & DHSE Kerala
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Science, CS, Commerce, Humanities
                </p>
              </div>
            </div>
          </StaggerItem>
        </StaggerContainer>
      </section>

      {/* Detailed Founding Story Section with Dummy Photo */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-800 border border-slate-200">
                <History className="w-3.5 h-3.5 text-[#064E3B]" />
                Origin Story
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#064E3B] tracking-tight">
                {aboutSettings.aboutOriginHeading}
              </h2>

              {(aboutSettings.aboutOriginBody || "")
                .split(/\n\s*\n/)
                .filter(Boolean)
                .map((para, i) => (
                  <p
                    key={i}
                    className="text-sm sm:text-base text-slate-600 leading-relaxed"
                  >
                    {para}
                  </p>
                ))}

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                <div className="font-arabic text-2xl text-[#064E3B] font-bold" dir="rtl">
                  العلم نور
                </div>
                <div className="text-xs text-slate-700 border-l border-slate-200 pl-3">
                  <p className="font-bold text-[#064E3B]">Al-Ilmu Noor — Knowledge is Light</p>
                  <p className="text-slate-500">The founding motto remains our guiding standard in every endeavor.</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-slate-100">
                <div className="relative h-96 sm:h-[460px]">
                  <Image
                    src={aboutSettings.aboutOriginImage || DEFAULT_ABOUT_SETTINGS.aboutOriginImage}
                    alt="PPMHSS Kottukkara Campus Overview"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white p-4 rounded-2xl bg-slate-900/60 backdrop-blur-md border border-white/20">
                    <p className="text-xs font-bold text-amber-300">
                      Celebration of Service
                    </p>
                    <h3 className="text-base font-extrabold">
                      Golden Jubilee Era (1976–2026)
                    </h3>
                    <p className="text-xs text-slate-300 mt-0.5">
                      Over {aboutSettings.legacyAlumniCount} alumni across healthcare, technology, civil administration, and commerce.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chronicles of Growth Timeline (Milestones in Our Educational Journey) */}
      <section className="py-20 sm:py-28 bg-[#FAF9F5] border-t border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20 space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              CHRONICLES OF GROWTH
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
              Milestones in <span className="text-emerald-700">Our Educational Journey</span>
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl mx-auto">
              From a modest three-room secondary school in 1976 to a modern digital educational complex educating thousands.
            </p>
          </div>

          {/* Alternating Zig-Zag Timeline */}
          <div className="relative">
            {/* Desktop Central Spine Line */}
            <div className="hidden md:block absolute left-1/2 top-6 bottom-6 -translate-x-1/2 w-[2px] bg-slate-200/90" />

            {/* Mobile Left Spine Line */}
            <div className="md:hidden absolute left-5 top-6 bottom-6 w-[2px] bg-slate-200/90" />

            <div className="space-y-8 md:space-y-12">
              {milestones.map((milestone, idx) => {
                // In reference image:
                // 1976 (idx 0): Right
                // 1988 (idx 1): Left
                // 2000 (idx 2): Right
                // 2010 (idx 3): Left
                // 2020 (idx 4): Right
                // 2026 (idx 5): Left
                const isRight = idx % 2 === 0;

                return (
                  <div key={milestone.year} className="relative flex flex-col md:flex-row items-center">
                    {/* Desktop Left Slot */}
                    <div className="hidden md:flex md:w-1/2 justify-end pr-10">
                      {!isRight ? (
                        <ScrollReveal yOffset={24} duration={0.6} className="w-full max-w-md">
                          <div className="w-full bg-white/85 backdrop-blur-xl rounded-3xl p-6 sm:p-7 border border-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-xl hover:border-emerald-200/80 hover:-translate-y-1 transition-all duration-300">
                            <div className="flex items-center justify-between gap-3 mb-2">
                              <span className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                                {milestone.year}
                              </span>
                              <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-emerald-50/90 backdrop-blur-md text-emerald-800 border border-emerald-200/80">
                                {milestone.tag}
                              </span>
                            </div>
                            <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2 leading-snug">
                              {milestone.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                              {milestone.description}
                            </p>
                          </div>
                        </ScrollReveal>
                      ) : null}
                    </div>

                    {/* Central Node */}
                    {/* Desktop Node */}
                    <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-7 z-10 w-6 h-6 rounded-full bg-[#064E3B] items-center justify-center ring-4 ring-[#FAF9F5] shadow-sm">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    </div>

                    {/* Mobile Node */}
                    <div className="md:hidden absolute left-5 -translate-x-1/2 top-7 z-10 w-6 h-6 rounded-full bg-[#064E3B] flex items-center justify-center ring-4 ring-[#FAF9F5] shadow-sm">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    </div>

                    {/* Desktop Right Slot */}
                    <div className="hidden md:flex md:w-1/2 justify-start pl-10">
                      {isRight ? (
                        <ScrollReveal yOffset={24} duration={0.6} className="w-full max-w-md">
                          <div className="w-full bg-white/85 backdrop-blur-xl rounded-3xl p-6 sm:p-7 border border-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-xl hover:border-emerald-200/80 hover:-translate-y-1 transition-all duration-300">
                            <div className="flex items-center justify-between gap-3 mb-2">
                              <span className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                                {milestone.year}
                              </span>
                              <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-emerald-50/90 backdrop-blur-md text-emerald-800 border border-emerald-200/80">
                                {milestone.tag}
                              </span>
                            </div>
                            <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2 leading-snug">
                              {milestone.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                              {milestone.description}
                            </p>
                          </div>
                        </ScrollReveal>
                      ) : null}
                    </div>

                    {/* Mobile Card (Always on right of mobile spine) */}
                    <div className="md:hidden w-full pl-12 sm:pl-14">
                      <ScrollReveal yOffset={20} duration={0.55} className="w-full">
                        <div className="w-full bg-white/85 backdrop-blur-xl rounded-3xl p-6 border border-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-lg transition-shadow">
                          <div className="flex items-center justify-between gap-3 mb-2">
                            <span className="text-2xl font-black text-slate-900 tracking-tight">
                              {milestone.year}
                            </span>
                            <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-emerald-50/90 backdrop-blur-md text-emerald-800 border border-emerald-200/80">
                              {milestone.tag}
                            </span>
                          </div>
                          <h3 className="text-base font-bold text-slate-900 mb-2 leading-snug">
                            {milestone.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                            {milestone.description}
                          </p>
                        </div>
                      </ScrollReveal>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Management Section (Nediyiruppu MEA) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#064E3B] p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
            <div className="relative z-10 max-w-3xl space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-white/10 text-amber-300 border border-white/15">
                <Building className="w-3.5 h-3.5 text-amber-300" />
                Educational Governance
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                {aboutSettings.associationName}
              </h2>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                {aboutSettings.associationDescription}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-white/10 border border-white/15">
                  <h4 className="text-base font-bold text-amber-300 mb-1">
                    {aboutSettings.associationPillar1Title}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {aboutSettings.associationPillar1Desc}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white/10 border border-white/15">
                  <h4 className="text-base font-bold text-slate-100 mb-1">
                    {aboutSettings.associationPillar2Title}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {aboutSettings.associationPillar2Desc}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Campus & Facilities Grid with Dummy Images */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-200 text-slate-800 border border-slate-300">
              <Building className="w-3.5 h-3.5 text-[#064E3B]" />
              Campus Infrastructure
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#064E3B] tracking-tight">
              Campus Facilities & Infrastructure
            </h2>
            <p className="text-sm text-slate-600">
              Designed to support scientific, intellectual, athletic, and artistic discovery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CAMPUS_FACILITIES.map((facility) => (
              <div
                key={facility.id}
                className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-100">
                    <Image
                      src={facility.image}
                      alt={facility.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-white/95 backdrop-blur-md text-[#064E3B] shadow-xs">
                        {facility.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-lg font-bold text-[#064E3B] mb-2">
                      {facility.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                      {facility.description}
                    </p>

                    <div className="space-y-1.5">
                      {facility.features.map((feat) => (
                        <div key={feat} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#064E3B] flex-shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                    <span>Modern Infrastructure</span>
                    <span className="font-semibold text-slate-700">Open to all students</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Strip */}
      <section className="py-14 bg-[#064E3B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1">
            <h3 className="text-2xl font-extrabold">
              Be Part of Our Next 50 Years of Learning
            </h3>
            <p className="text-sm text-slate-300">
              Inquire today for Higher Secondary & High School admissions.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/academics/about"
              className="px-6 py-3 rounded-xl text-sm font-bold bg-white text-[#064E3B] hover:bg-slate-100 transition-colors shadow-sm"
            >
              Explore Academic Streams
            </Link>
            <Link
              href="/contact#inquiry"
              className="px-6 py-3 rounded-xl text-sm font-bold bg-amber-400 text-slate-950 hover:bg-amber-300 transition-colors shadow-sm"
            >
              Contact Admissions Desk
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
