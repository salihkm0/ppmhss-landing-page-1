"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { fetchPublicCollection } from "@/lib/api";

const CAMPUS_HIGHLIGHTS = [
  {
    title: "Arts & Culture",
    description:
      "Celebrating creativity, literary expression, and state Kalolsavam cultural traditions.",
  },
  {
    title: "Sports & Physical Education",
    description:
      "Encouraging teamwork, athletics participation, and a healthy competitive spirit.",
  },
  {
    title: "Clubs & Activities",
    description:
      "Creating opportunities through NSS, SPC, Science, IT, and Eco clubs to develop skills.",
  },
  {
    title: "Community Participation",
    description:
      "Learning the importance of empathy, civic cooperation, and social responsibility.",
  },
];

const PROGRESS_LINKS = [
  { num: "01", label: "SSLC Results", href: "/campus-life/achievements" },
  { num: "02", label: "Higher Secondary Results", href: "/campus-life/achievements" },
  { num: "03", label: "Academic Excellence", href: "/awards" },
  { num: "04", label: "Arts & Sports Achievements", href: "/campus-life/co-curriculars" },
  { num: "05", label: "Scholarships & Recognitions", href: "/academics/scholarships" },
];

const DEFAULT_SECTION_SETTINGS = {
  campusHighlightImage: "/frames/frame_045.jpg",
  beyondClassroomSubtitle:
    "Some of the most meaningful lessons happen outside textbooks. Through participation, collaboration, and shared experiences, students discover new interests and grow with others.",
  progressSubtitle:
    "Behind every milestone are students who work hard, teachers who guide them, and families who support their journey. We celebrate the academic accomplishments, talents, and contributions that make our school community proud.",
};

export default function AwardsSection() {
  const [settings, setSettings] = useState(DEFAULT_SECTION_SETTINGS);

  useEffect(() => {
    fetchPublicCollection<Partial<typeof DEFAULT_SECTION_SETTINGS>>(
      "/settings",
      DEFAULT_SECTION_SETTINGS
    ).then((res) => {
      if (res) setSettings((prev) => ({ ...prev, ...res }));
    });
  }, []);

  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 sm:space-y-20 lg:space-y-24">
        {/* Beyond the Classroom Split */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                Beyond the classroom
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1.5">
                Learning{" "}
                <span className="text-[#047835]">happens everywhere.</span>
              </h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                {settings.beyondClassroomSubtitle ||
                  DEFAULT_SECTION_SETTINGS.beyondClassroomSubtitle}
              </p>
            </div>

            <Link
              href="/campus-life"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-[#047835] hover:bg-[#059648] text-white transition-colors self-start sm:self-auto whitespace-nowrap"
            >
              <span>Explore Campus Life</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="relative h-56 sm:h-72 lg:h-96 w-full rounded-2xl overflow-hidden bg-slate-100 shadow-sm">
                <Image
                  src={settings.campusHighlightImage || "/frames/frame_045.jpg"}
                  alt="Co-curricular and campus life at P.P.M.H.S.S. Kottukkara"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 divide-y divide-slate-200">
              {CAMPUS_HIGHLIGHTS.map((item) => (
                <div key={item.title} className="py-4 first:pt-0 last:pb-0">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Our Progress Numbered Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start pt-4 border-t border-slate-100">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Our progress
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 leading-snug">
              Every achievement tells{" "}
              <span className="text-[#047835]">a story of effort.</span>
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {settings.progressSubtitle ||
                DEFAULT_SECTION_SETTINGS.progressSubtitle}
            </p>
            <div className="pt-2">
              <Link
                href="/campus-life/achievements"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-[#047835] hover:bg-[#059648] text-white transition-colors"
              >
                <span>Explore Our Achievements</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-slate-200">
            {PROGRESS_LINKS.map((item) => (
              <Link
                key={item.num}
                href={item.href}
                className="py-4 first:pt-1 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-5">
                  <span className="text-xs font-semibold text-[#047835] tabular-nums">
                    {item.num}
                  </span>
                  <span className="text-sm sm:text-base font-semibold text-slate-900 group-hover:text-[#047835] transition-colors">
                    {item.label}
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#047835] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
