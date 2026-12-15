"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { fetchPublicCollection } from "@/lib/api";

const DEFAULT_LEGACY = {
  legacyHeading: "Five decades of learning, growth and community.",
  legacyParagraph1:
    "Founded under the Nediyiruppu Muslim Educational Association in 1976, P.P.M.H.S.S. Kottukkara provides quality, government-aided education to over 4,500 students across High School and Higher Secondary sections.",
  legacyImage: "https://d3bhuj7cikhbqd.cloudfront.net/school-website-media/settings/1797356607834-0fe1818c415e.webp",
  statYearsValue: "50+",
  statYearsLabel: "Years of Heritage",
  statStudentsValue: "4,500+",
  statStudentsLabel: "Students",
  statFacultyValue: "160+",
  statFacultyLabel: "Faculty",
  statDivisionsValue: "4.5Ac",
  statDivisionsLabel: "Campus",
  visionSummary:
    "To provide quality education for everyone and uphold high standards of learning, creating opportunities for individuals and communities to progress.",
  visionImage: "https://d3bhuj7cikhbqd.cloudfront.net/school-website-media/settings/1797356631067-f8e79f982504.webp",
  missionSummary:
    "To provide value-based education that helps students discover their aptitudes, recognize their potential, and develop confidence and creative thinking skills.",
  missionImage: "https://d3bhuj7cikhbqd.cloudfront.net/school-website-media/settings/1797356596061-b9bca1f269c3.webp",
  coreValuesList: "Knowledge, Confidence, Creativity, Inclusivity, Integrity",
};

export default function LegacySnapshot() {
  const [data, setData] = useState(DEFAULT_LEGACY);

  useEffect(() => {
    fetchPublicCollection<Partial<typeof DEFAULT_LEGACY>>(
      "/settings",
      DEFAULT_LEGACY
    ).then((res) => {
      if (res) {
        const sanitized = { ...res };
        if (
          !sanitized.legacyImage ||
          sanitized.legacyImage.includes("ppmhsskottukkara.com/wp-content")
        ) {
          delete sanitized.legacyImage;
        }
        if (!sanitized.visionImage) delete sanitized.visionImage;
        if (!sanitized.missionImage) delete sanitized.missionImage;
        setData((prev) => ({ ...prev, ...sanitized }));
      }
    });
  }, []);

  const stats = [
    { value: data.statYearsValue || "50+", label: data.statYearsLabel || "Years of Heritage" },
    { value: data.statStudentsValue || "4,500+", label: data.statStudentsLabel || "Students" },
    { value: data.statFacultyValue || "160+", label: data.statFacultyLabel || "Faculty" },
    { value: "4.5 Ac", label: "Campus" },
  ];

  const coreValues = (data.coreValuesList || DEFAULT_LEGACY.coreValuesList)
    .split(",")
    .map((v) => v.trim())
    .filter(Boolean);

  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 sm:space-y-20">
        {/* Centered Heritage Block */}
        <div className="space-y-8">
          <div className="max-w-2xl mx-auto text-center space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Since 1976
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
              <span className="text-[#047835]">Five decades</span> of learning,
              <br className="hidden sm:inline" /> growth and community.
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {data.legacyParagraph1}
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-[#047835] hover:bg-[#059648] text-white transition-colors shadow-xs"
              >
                <span>Discover our story</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Wide Rounded Campus Photo */}
          <div className="relative w-full h-52 sm:h-72 md:h-80 lg:h-[420px] rounded-2xl overflow-hidden bg-slate-100 shadow-sm">
            <Image
              src={data.legacyImage || DEFAULT_LEGACY.legacyImage}
              alt="P.P.M.H.S.S. Kottukkara Campus"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
              onError={() =>
                setData((prev) => ({
                  ...prev,
                  legacyImage: DEFAULT_LEGACY.legacyImage,
                }))
              }
            />
          </div>

          {/* 4 Minimal Clean Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-2 text-center">
            {stats.map((s) => (
              <div key={s.label} className="space-y-1">
                <p className="text-2xl sm:text-4xl font-bold text-[#047835] tracking-tight tabular-nums">
                  {s.value}
                </p>
                <p className="text-xs font-medium text-slate-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Vision, Mission & Values 3-Column Grid */}
        <div className="space-y-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              What guides us
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1.5 leading-snug">
              Education that{" "}
              <span className="text-[#047835]">
                creates opportunities and builds character.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Vision Card */}
            <Link
              href="/institute/vision-mission"
              className="relative h-80 rounded-2xl overflow-hidden bg-slate-900 border border-slate-200/80 group shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <Image
                src={data.visionImage || DEFAULT_LEGACY.visionImage}
                alt="Our Vision at P.P.M.H.S.S. Kottukkara"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                onError={() =>
                  setData((prev) => ({
                    ...prev,
                    visionImage: DEFAULT_LEGACY.visionImage,
                  }))
                }
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#021812]/95 via-[#021812]/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
                    01 • Vision
                  </span>
                  <ArrowRight className="w-4 h-4 text-emerald-300 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                </div>
                <h3 className="text-lg font-bold tracking-tight">Our Vision</h3>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {data.visionSummary || DEFAULT_LEGACY.visionSummary}
                </p>
              </div>
            </Link>

            {/* Mission Card */}
            <Link
              href="/institute/vision-mission"
              className="relative h-80 rounded-2xl overflow-hidden bg-slate-900 border border-slate-200/80 group shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <Image
                src={data.missionImage || DEFAULT_LEGACY.missionImage}
                alt="Our Mission at P.P.M.H.S.S. Kottukkara"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                onError={() =>
                  setData((prev) => ({
                    ...prev,
                    missionImage: DEFAULT_LEGACY.missionImage,
                  }))
                }
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#021812]/95 via-[#021812]/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
                    02 • Mission
                  </span>
                  <ArrowRight className="w-4 h-4 text-emerald-300 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                </div>
                <h3 className="text-lg font-bold tracking-tight">Our Mission</h3>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {data.missionSummary || DEFAULT_LEGACY.missionSummary}
                </p>
              </div>
            </Link>

            {/* Our Values Architectural Emerald Card */}
            <div className="h-80 rounded-2xl bg-gradient-to-br from-[#064E3B] to-[#047835] p-6 sm:p-7 text-white flex flex-col justify-between shadow-sm border border-emerald-900/20">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-200">
                  03 • Core Values
                </span>
                <span className="text-[11px] font-medium text-emerald-200/80">
                  Est. 1976
                </span>
              </div>
              <ul className="divide-y divide-white/15">
                {coreValues.map((val, i) => (
                  <li
                    key={val}
                    className="py-2 first:pt-0 last:pb-0 flex items-center justify-between text-base sm:text-lg font-semibold tracking-tight"
                  >
                    <span>{val}</span>
                    <span className="text-[11px] font-mono text-emerald-200/75">
                      0{i + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
