"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  FileText,
} from "lucide-react";
import { type NewsEventItem, type GalleryItem } from "@/data/schoolData";
import { fetchPublicCollection } from "@/lib/api";

const DEFAULT_HERO_SETTINGS = {
  heroTitleLine1: "A joyful place to learn,",
  heroTitleLine2: "grow and find your way.",
  heroSubtitle:
    "P.P.M.H.S.S. Kottukkara — Inclusive, value-grounded education for Classes 8 to 12 under KBPE & DHSE Kerala.",
  heroStoryTitle: "Every student has a story. Let's help them shape it.",
  heroStorySubtitle:
    "A place where learning goes beyond classrooms, where curiosity is encouraged, values are nurtured, and every student gets the opportunity to discover their potential.",
  heroSliderImages: [] as string[],
  schoolCode: "18083",
};

interface HeroSlide {
  image: string;
  caption?: string;
}

const FALLBACK_SLIDES: HeroSlide[] = [
  {
    image: "/frames/frame_001.jpg",
    caption: "P.P.M.H.S.S. Kottukkara Main Campus",
  },
  {
    image: "/frames/frame_035.jpg",
    caption: "71+ Digitally Enabled Classrooms",
  },
  {
    image: "/frames/frame_070.jpg",
    caption: "Celebrating 50 Years of Educational Excellence",
  },
];

export default function HeroSection() {
  const [heroSettings, setHeroSettings] = useState(DEFAULT_HERO_SETTINGS);
  const [slides, setSlides] = useState<HeroSlide[]>(FALLBACK_SLIDES);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [circulars, setCirculars] = useState<NewsEventItem[]>([]);

  useEffect(() => {
    fetchPublicCollection<Partial<typeof DEFAULT_HERO_SETTINGS>>(
      "/settings",
      DEFAULT_HERO_SETTINGS
    ).then((res) => {
      if (res) {
        setHeroSettings((prev) => ({ ...prev, ...res }));
        if (Array.isArray(res.heroSliderImages) && res.heroSliderImages.length > 0) {
          setSlides(
            res.heroSliderImages.map((img, i) => ({
              image: img,
              caption: `P.P.M.H.S.S. Kottukkara Campus Slide ${i + 1}`,
            }))
          );
          return;
        }
      }
      fetchPublicCollection<GalleryItem[]>("/gallery", []).then((items) => {
        const photoSlides = (items || [])
          .filter(
            (g) =>
              g.image &&
              !g.image.toLowerCase().endsWith(".mp4") &&
              !g.image.includes("youtube.com") &&
              !g.image.includes("vimeo.com")
          )
          .slice(0, 5)
          .map((g) => ({ image: g.image, caption: g.title }));
        if (photoSlides.length >= 2) {
          setSlides(photoSlides);
        }
      });
    });

    fetchPublicCollection<{ _id?: string; title: string; date: string; body: string; isUrgent?: boolean; isArchived?: boolean }[]>(
      "/notices",
      []
    ).then((items) => {
      const active = (items || []).filter((n) => !n.isArchived);
      if (active.length > 0) {
        setCirculars(
          active.slice(0, 2).map((n) => ({
            id: n._id || n.title,
            title: n.title,
            date: n.date,
            category: "Notice" as const,
            summary: n.body,
            content: n.body,
            image: "",
            isUrgent: n.isUrgent,
          }))
        );
      } else {
        setCirculars([]);
      }
    });
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    const timer = setInterval(nextSlide, 5500);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide, slides.length]);

  return (
    <section className="bg-white pt-20 sm:pt-26 lg:pt-28 pb-8 sm:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        {/* Contained Hero Image Slider */}
        <div
          className="relative w-full h-[380px] sm:h-[480px] lg:h-[560px] rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-900 shadow-lg"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {slides.map((slide, idx) => (
            <div
              key={`${slide.image}-${idx}`}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                idx === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.caption || "P.P.M.H.S.S. Kottukkara Campus"}
                fill
                priority={idx === 0}
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/60 via-transparent to-transparent" />
            </div>
          ))}

          {/* Bottom-Left Editorial Content */}
          <div className="absolute inset-x-0 bottom-0 z-20 p-5 sm:p-9 lg:p-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6">
            <div className="max-w-2xl space-y-2.5 sm:space-y-4">
              <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
                P.P.M.H.S.S. Kottukkara • Est. 1976
              </p>
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.14]">
                {heroSettings.heroTitleLine1}
                <br />
                {heroSettings.heroTitleLine2}
              </h1>
              <div className="pt-1 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-[#047835] hover:bg-[#059648] text-white transition-colors shadow-sm"
                >
                  <span>Admissions Open</span>
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium bg-white/15 hover:bg-white/25 text-white backdrop-blur-md border border-white/30 transition-colors"
                >
                  <span>Explore Our School</span>
                </Link>
              </div>
            </div>

            {/* Slider Controls & Dots */}
            {slides.length > 1 && (
              <div className="flex items-center gap-3 self-end">
                <div className="flex items-center gap-1.5">
                  {slides.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCurrentSlide(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === currentSlide
                          ? "w-6 bg-white"
                          : "w-2 bg-white/45 hover:bg-white/75"
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous slide"
                    className="w-8 h-8 rounded-full bg-black/35 hover:bg-black/55 text-white border border-white/20 flex items-center justify-center backdrop-blur-sm transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next slide"
                    className="w-8 h-8 rounded-full bg-black/35 hover:bg-black/55 text-white border border-white/20 flex items-center justify-center backdrop-blur-sm transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Clean Editorial Intro (Quick Access buttons intentionally omitted) */}
        <div className="max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 leading-snug">
            <span className="text-[#047835]">
              {heroSettings.heroStoryTitle || DEFAULT_HERO_SETTINGS.heroStoryTitle}
            </span>
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            {heroSettings.heroSubtitle}{" "}
            {heroSettings.heroStorySubtitle || DEFAULT_HERO_SETTINGS.heroStorySubtitle}
          </p>
        </div>

        {/* Latest Circulars & Announcements Bar */}
        <div className="rounded-2xl bg-[#f1f8f5] border border-emerald-900/10 p-5 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-emerald-900/10">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <FileText className="w-3.5 h-3.5 text-[#047835]" />
              <span>Latest Circulars &amp; Announcements</span>
            </div>
            <Link
              href="/news-events"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#047835] hover:text-[#064E3B] transition-colors"
            >
              <span>All Circulars</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-emerald-900/10">
            {circulars.map((item, idx) => (
              <div
                key={item.id || idx}
                className="py-3.5 first:pt-4 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-sm font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-slate-900 text-white">
                      {item.category || "Notice"}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-1">
                    {item.summary}
                  </p>
                </div>
                <span className="text-[11px] font-medium text-slate-500 whitespace-nowrap">
                  {item.date}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
