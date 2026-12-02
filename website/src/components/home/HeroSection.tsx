"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  Award,
  Users,
  GraduationCap,
  School,
  ChevronDown,
} from "lucide-react";
import { KEY_STATS } from "@/data/schoolData";
import { fetchPublicCollection } from "@/lib/api";

const DEFAULT_HERO_SETTINGS = {
  heroTitleLine1: "Inspiring Minds.",
  heroTitleLine2: "Shaping Tomorrow’s Leaders.",
  heroSubtitle:
    "P.P.M.H.S.S. Kottukkara — Inclusive, value-grounded education for Classes 8 to 12.",
  heroStage2Title1: "71+ Smart Classrooms.",
  heroStage2Title2: "One Vibrant Community.",
  schoolCode: "18083",
  statYearsValue: "50+",
  statYearsLabel: "Years of Heritage",
  statStudentsValue: "4,500+",
  statStudentsLabel: "Scholars Enrolled",
  statFacultyValue: "160+",
  statFacultyLabel: "Faculty & Mentors",
  statDivisionsValue: "71+",
  statDivisionsLabel: "Class Divisions",
};

const TOTAL_FRAMES = 90;

function getFramePath(index: number): string {
  const frameNumber = String(index + 1).padStart(3, "0");
  return `/frames/frame_${frameNumber}.jpg`;
}

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(TOTAL_FRAMES).fill(null)
  );
  const currentFrameRef = useRef(0);

  const [heroSettings, setHeroSettings] = useState(DEFAULT_HERO_SETTINGS);

  useEffect(() => {
    fetchPublicCollection<Partial<typeof DEFAULT_HERO_SETTINGS>>(
      "/settings",
      DEFAULT_HERO_SETTINGS
    ).then((res) => {
      if (res) setHeroSettings((prev) => ({ ...prev, ...res }));
    });
  }, []);

  const dynamicStats = [
    {
      value: heroSettings.statYearsValue || KEY_STATS[0].value,
      label: heroSettings.statYearsLabel || KEY_STATS[0].label,
      iconName: KEY_STATS[0].iconName,
    },
    {
      value: heroSettings.statStudentsValue || KEY_STATS[1].value,
      label: heroSettings.statStudentsLabel || KEY_STATS[1].label,
      iconName: KEY_STATS[1].iconName,
    },
    {
      value: heroSettings.statFacultyValue || KEY_STATS[2].value,
      label: heroSettings.statFacultyLabel || KEY_STATS[2].label,
      iconName: KEY_STATS[2].iconName,
    },
    {
      value: heroSettings.statDivisionsValue || KEY_STATS[3].value,
      label: heroSettings.statDivisionsLabel || KEY_STATS[3].label,
      iconName: KEY_STATS[3].iconName,
    },
  ];

  const statIcons: Record<string, React.ReactNode> = {
    Award: <Award className="w-4 h-4 sm:w-5 sm:h-5 text-amber-300" />,
    Users: <Users className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-300" />,
    GraduationCap: (
      <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-300" />
    ),
    School: <School className="w-4 h-4 sm:w-5 sm:h-5 text-amber-300" />,
  };

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Hero intro content fades out smoothly mid-scroll to spotlight the campus frames
  const heroIntroOpacity = useTransform(scrollYProgress, [0, 0.42, 0.62], [1, 1, 0]);
  const heroIntroY = useTransform(scrollYProgress, [0, 0.62], [0, -40]);

  // Mid-to-end campus highlight overlay fades in as user scrubs through frames
  const campusHighlightOpacity = useTransform(
    scrollYProgress,
    [0.58, 0.72, 1],
    [0, 1, 1]
  );
  const campusHighlightY = useTransform(scrollYProgress, [0.58, 0.72], [30, 0]);

  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let img = imagesRef.current[frameIndex];
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const prev = imagesRef.current[frameIndex - offset];
        if (prev && prev.complete && prev.naturalWidth > 0) {
          img = prev;
          break;
        }
        const next = imagesRef.current[frameIndex + offset];
        if (next && next.complete && next.naturalWidth > 0) {
          img = next;
          break;
        }
      }
    }
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    const scale = Math.max(cw / iw, ch / ih);
    const drawW = iw * scale;
    const drawH = ih * scale;
    const offsetX = (cw - drawW) / 2;
    const offsetY = (ch - drawH) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      drawFrame(currentFrameRef.current);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [drawFrame]);

  useEffect(() => {
    let isCancelled = false;

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new window.Image();
      img.src = getFramePath(i);
      img.onload = () => {
        if (isCancelled) return;
        imagesRef.current[i] = img;
        if (i === 0 || i === currentFrameRef.current) {
          requestAnimationFrame(() => drawFrame(currentFrameRef.current));
        }
      };
    }

    return () => {
      isCancelled = true;
    };
  }, [drawFrame]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const targetIndex = Math.min(
      TOTAL_FRAMES - 1,
      Math.max(0, Math.floor(latest * (TOTAL_FRAMES - 1)))
    );

    if (targetIndex !== currentFrameRef.current) {
      currentFrameRef.current = targetIndex;
      requestAnimationFrame(() => drawFrame(targetIndex));
    }
  });

  return (
    <section
      ref={containerRef}
      className="relative h-[220vh] sm:h-[280vh] bg-slate-950 text-white"
    >
      {/* Sticky Full-Viewport Hero Canvas Stage */}
      <div className="sticky top-0 h-dvh w-full flex flex-col justify-between overflow-hidden">
        {/* Scroll-Scrubbed Canvas Background */}
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#021812] via-[#043324] to-[#01140e]">
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Deep forest emerald institutional overlay for brand cohesion & contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#02140e]/95 via-[#03261a]/65 to-[#02140e]/75" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#02140e]/80 via-[#02140e]/25 to-transparent" />
        </div>

        {/* Stage 1: Main Hero Content (0% - 62% scroll) */}
        <motion.div
          style={{ opacity: heroIntroOpacity, y: heroIntroY }}
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 lg:pt-32 pb-4 w-full flex-1 flex flex-col justify-center"
        >
          <div className="max-w-3xl space-y-5 sm:space-y-6">
            {/* Institutional Eyebrow */}
            <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium tracking-wide text-emerald-100 border-l-2 border-amber-400 pl-3.5">
              <span className="uppercase tracking-[0.16em] text-amber-300 font-semibold">
                Golden Jubilee • 1976–2026
              </span>
              <span className="text-emerald-400/40 hidden sm:inline">|</span>
              <span className="inline-flex items-center gap-2 text-emerald-100">
                <span className="font-arabic text-sm text-white" dir="rtl">
                  العلم نور
                </span>
                <span className="text-emerald-200/85">Knowledge is Light</span>
              </span>
            </div>

            {/* Concise 2-Line Main Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight text-white leading-[1.12]">
              {heroSettings.heroTitleLine1}
              <br />
              <span className="text-emerald-300 font-semibold">
                {heroSettings.heroTitleLine2}
              </span>
            </h1>

            {/* Minimal Subtitle */}
            <p className="text-sm sm:text-base lg:text-[17px] text-slate-200/95 max-w-xl font-normal leading-relaxed">
              {heroSettings.heroSubtitle}
            </p>

            {/* Dual CTAs & Accreditation */}
            <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4">
              <Link
                href="/academics/about"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm bg-[#047835] hover:bg-[#059648] text-white shadow-lg shadow-[#02140e]/60 border border-emerald-400/25 transition-colors"
              >
                <span>Explore Academics</span>
                <ArrowRight className="w-4 h-4 text-emerald-200" />
              </Link>

              <Link
                href="/gallery"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium text-sm bg-white/[0.08] hover:bg-white/[0.15] text-white backdrop-blur-md border border-white/20 transition-colors"
              >
                <span>Campus Gallery</span>
              </Link>

              <div className="flex items-center justify-center sm:justify-start gap-2 sm:pl-4 text-xs font-medium text-emerald-100/85 sm:border-l border-emerald-400/25">
                <ShieldCheck className="w-4 h-4 text-amber-300" />
                <span>School Code: {heroSettings.schoolCode || "18083"}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stage 2: Scroll-Revealed Campus Milestone Overlay (58% - 100% scroll) */}
        <motion.div
          style={{ opacity: campusHighlightOpacity, y: campusHighlightY }}
          className="absolute inset-0 z-10 flex items-center justify-center px-5 sm:px-6 text-center pointer-events-none"
        >
          <div className="max-w-3xl space-y-4">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-amber-300">
              P.P.M.H.S.S. Kottukkara • Campus Overview
            </p>
            <h2 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-white leading-[1.14]">
              {heroSettings.heroStage2Title1}{" "}
              <span className="text-emerald-300 font-semibold block sm:inline">
                {heroSettings.heroStage2Title2}
              </span>
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-slate-200/95 max-w-xl mx-auto leading-relaxed">
              Classes 8 to 12 under KBPE &amp; DHSE Kerala — blending modern
              digital classrooms with timeless moral values.
            </p>
            <div className="pt-3 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-emerald-100/85">
              <span>Continue to Our Story</span>
              <ChevronDown className="w-4 h-4 text-amber-300" />
            </div>
          </div>
        </motion.div>

        {/* Institutional Stats Bar */}
        <motion.div
          style={{ opacity: heroIntroOpacity }}
          className="relative z-20 w-full pb-6 sm:pb-8"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-xl bg-[#02140e]/85 backdrop-blur-xl border border-emerald-500/20 shadow-[0_20px_50px_rgba(0,0,0,0.55)]">
              <div className="px-4 py-3.5 sm:px-6 sm:py-5 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:divide-x divide-emerald-500/15">
                {dynamicStats.map((stat, idx) => (
                  <div
                    key={stat.label}
                    className={`flex items-center gap-3.5 p-2 sm:p-0 rounded-lg sm:rounded-none bg-white/[0.03] sm:bg-transparent ${
                      idx !== 0 ? "lg:pl-6" : ""
                    }`}
                  >
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-[#064E3B]/50 border border-emerald-400/20 flex items-center justify-center flex-shrink-0">
                      {statIcons[stat.iconName] || (
                        <Award className="w-5 h-5 text-amber-300" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xl sm:text-2xl font-bold tabular-nums text-white tracking-tight leading-none">
                        {stat.value}
                      </p>
                      <p className="text-[11px] sm:text-xs font-medium text-emerald-100/80 mt-1.5 truncate">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Subtle Bottom Scroll Progress Line */}
        <div className="absolute bottom-0 left-0 right-0 z-30 pointer-events-none">
          <div className="h-[2px] w-full bg-white/10">
            <motion.div
              style={{ width: progressWidth }}
              className="h-full bg-gradient-to-r from-emerald-400 to-amber-300"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
