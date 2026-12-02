"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Award, Sparkles } from "lucide-react";
import AccentDivider from "@/components/ui/AccentDivider";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { fetchPublicCollection } from "@/lib/api";

const DEFAULT_LEGACY = {
  legacyHeading: "Our 50-Year Heritage",
  legacySubheading: "A Half-Century of Illuminating Minds & Nurturing Values.",
  legacyParagraph1:
    "In 1976, the visionaries of the Nediyiruppu Muslim Educational Association established P.P.M.H.S.S. Kottukkara with a clear purpose: providing quality, value-based education accessible to all children of the community.",
  legacyParagraph2:
    "From an initial enrollment of 112 students in three classrooms, our campus has flourished into one of Malappuram district’s premier institutions, today welcoming over 4,500 students annually across High School and Higher Secondary Science, Computer Science, Commerce, and Humanities.",
  legacyImage:
    "https://ppmhsskottukkara.com/wp-content/uploads/2018/06/WhatsApp-Image-2018-06-09-at-5.02.13-PM-768x363.jpeg",
  legacyAlumniCount: "45,000+",
  legacyBannerTitle: "71+ Digitally Enabled Classrooms & Modern Laboratories",
  schoolCode: "18083",
};

export default function LegacySnapshot() {
  const [data, setData] = useState(DEFAULT_LEGACY);

  useEffect(() => {
    fetchPublicCollection<Partial<typeof DEFAULT_LEGACY>>("/settings", DEFAULT_LEGACY).then(
      (res) => {
        if (res) setData((prev) => ({ ...prev, ...res }));
      }
    );
  }, []);

  const highlights = [
    "Over 4,500 scholars across 71+ digital smart divisions",
    "Over 50% female student enrollment fostering empowerment",
    `Recognized under Kerala State KBPE & DHSE (School Code: ${data.schoolCode || "18083"})`,
  ];

  return (
    <section className="py-20 bg-slate-50/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Visual Composition with Glassmorphic Badges */}
          <div className="lg:col-span-7 relative">
            <ScrollReveal yOffset={28} duration={0.65}>
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                {/* Primary Campus Image */}
                <div className="relative h-80 sm:h-96 md:h-[420px] rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                  <Image
                    src={data.legacyImage || DEFAULT_LEGACY.legacyImage}
                    alt="Students in modern classroom at PPMHSS Kottukkara"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white p-3.5 rounded-2xl bg-slate-900/65 backdrop-blur-xl border border-white/20">
                    <p className="text-xs font-semibold text-amber-300">
                      Smart Learning Ecosystem
                    </p>
                    <p className="text-sm font-bold">
                      {data.legacyBannerTitle}
                    </p>
                  </div>
                </div>

                {/* Golden Jubilee Floating Badge with Frosted Glassmorphism */}
                <div className="absolute top-3 left-3 sm:-top-6 sm:-left-6 p-3 sm:p-4 rounded-2xl bg-white/90 backdrop-blur-xl border border-white/80 shadow-[0_15px_35px_rgba(0,0,0,0.12)] flex items-center gap-3 max-w-xs ring-1 ring-black/5">
                  <div className="w-12 h-12 rounded-xl bg-[#064E3B] flex items-center justify-center text-white shadow-sm flex-shrink-0">
                    <Sparkles className="w-6 h-6 text-amber-300" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Golden Jubilee
                    </p>
                    <p className="text-base font-extrabold text-[#064E3B] leading-tight">
                      1976 – 2026
                    </p>
                    <p className="text-[11px] text-slate-500">
                      50 Years of Eminence
                    </p>
                  </div>
                </div>

                {/* Secondary Floating Card with Emerald Glassmorphism */}
                <div className="absolute -bottom-6 -right-4 sm:-right-6 p-4 rounded-2xl bg-[#064E3B]/90 backdrop-blur-xl text-white shadow-[0_15px_35px_rgba(6,78,59,0.3)] border border-white/20 hidden sm:flex items-center gap-3.5 max-w-xs">
                  <div className="w-11 h-11 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6 text-amber-300" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-emerald-200">
                      Alumni Worldwide
                    </p>
                    <p className="text-lg font-black leading-tight">
                      {data.legacyAlumniCount}
                    </p>
                    <p className="text-[11px] text-emerald-200/80">
                      Healthcare, Tech & Civil Leaders
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Editorial Legacy Narrative with Scroll Reveal */}
          <div className="lg:col-span-5 space-y-5">
            <ScrollReveal yOffset={24} duration={0.6} delay={0.1}>
              <div>
                <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                  {data.legacyHeading}
                </h2>
                <AccentDivider />
                <p className="text-base font-bold text-slate-800 mt-2">
                  {data.legacySubheading}
                </p>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mt-4">
                {data.legacyParagraph1}
              </p>

              <p className="text-sm text-slate-600 leading-relaxed">
                {data.legacyParagraph2}
              </p>

              {/* Key Bullet Highlights */}
              <div className="space-y-2 pt-3">
                {highlights.map((point) => (
                  <div key={point} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              {/* CTA in Rounded Full Pill */}
              <div className="pt-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-bold text-sm bg-[#064E3B] hover:bg-[#047857] text-white shadow-sm hover:shadow-md transition-all hover:scale-102"
                >
                  <span>Read Our Full Story</span>
                  <ArrowRight className="w-4 h-4 text-amber-300" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
