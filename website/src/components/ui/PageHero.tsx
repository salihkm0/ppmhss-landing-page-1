"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { fetchPublicCollection } from "@/lib/api";
import { type GalleryItem } from "@/data/schoolData";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  title: string;
  highlightedText?: string;
  subtitle: string;
  badge?: string;
  breadcrumbs: BreadcrumbItem[];
  bgImage?: string;
  folder?: string;
  totalFrames?: number;
}

type HeroVariant =
  | "centered-editorial"
  | "banner"
  | "academic-feature"
  | "split-clean"
  | "utility-header";

function getHeroConfig(
  pathname: string,
  bgImage?: string,
  customFolder?: string
): {
  variant: HeroVariant;
  slides: string[];
  galleryCategories: string[];
} {
  if (bgImage) {
    return { variant: "banner", slides: [bgImage], galleryCategories: [] };
  }
  if (customFolder) {
    return {
      variant: "banner",
      slides: [
        `${customFolder}/frame_001.jpg`,
        `${customFolder}/frame_030.jpg`,
        `${customFolder}/frame_055.jpg`,
      ],
      galleryCategories: ["Campus"],
    };
  }

  // 1. Utility & Downloads Pages -> Clean Soft-Mint Architectural Header
  if (
    pathname.startsWith("/resources") ||
    pathname.startsWith("/academics/calendar") ||
    pathname.startsWith("/academics/curriculum") ||
    pathname.startsWith("/academics/scholarships") ||
    pathname.startsWith("/contact") ||
    pathname.startsWith("/portals")
  ) {
    return {
      variant: "utility-header",
      slides: ["/frames-library/frame_015.jpg"],
      galleryCategories: [],
    };
  }

  // 2. News, Alumni, Admissions -> Clean Editorial Split Header with Framed Visual
  if (
    pathname.startsWith("/news-events") ||
    pathname.startsWith("/alumni") ||
    pathname.startsWith("/admissions")
  ) {
    const startFrame = pathname.startsWith("/alumni")
      ? "/frames-about/frame_075.jpg"
      : pathname.startsWith("/admissions")
      ? "/frames/frame_030.jpg"
      : "/frames/frame_050.jpg";
    return {
      variant: "split-clean",
      slides: [startFrame, "/frames/frame_065.jpg"],
      galleryCategories: ["Events & Celebrations", "Campus"],
    };
  }

  // 3. About & Institute & Philosophy -> Centered Prestigious Editorial Hero
  if (
    pathname.startsWith("/about") ||
    pathname.startsWith("/institute") ||
    pathname.startsWith("/academics/vision") ||
    pathname.startsWith("/academics/mission") ||
    pathname.startsWith("/academics/about")
  ) {
    return {
      variant: "centered-editorial",
      slides: [
        "/frames-about/frame_015.jpg",
        "/frames-about/frame_060.jpg",
      ],
      galleryCategories: ["Campus"],
    };
  }

  // 4. Academics Wings & Faculties -> Asymmetric Academic Feature Header
  if (pathname.startsWith("/academics")) {
    const offset = pathname.includes("high-school") ? 35 : 10;
    return {
      variant: "academic-feature",
      slides: [
        `/frames-labs/frame_${String(offset).padStart(3, "0")}.jpg`,
        `/frames-labs/frame_${String(offset + 15).padStart(3, "0")}.jpg`,
      ],
      galleryCategories: ["Academics"],
    };
  }

  // 5. Campus Life, Gallery, Awards -> Dark-Emerald Photo Slider Banner
  const first = pathname.includes("awards")
    ? "/frames/frame_075.jpg"
    : pathname.includes("gallery")
    ? "/frames/frame_040.jpg"
    : "/frames/frame_060.jpg";
  return {
    variant: "banner",
    slides: [first, "/frames/frame_085.jpg", "/frames/frame_015.jpg"],
    galleryCategories: ["Sports", "Arts & Culture", "Events & Celebrations"],
  };
}

interface PageContentRecord {
  slug: string;
  pageName: string;
  badge?: string;
  title?: string;
  highlightedText?: string;
  subtitle?: string;
  heroImages?: string[];
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
}

export default function PageHero({
  title,
  highlightedText,
  subtitle,
  badge = "Golden Jubilee 1976–2026",
  breadcrumbs,
  bgImage,
  folder: customFolder,
}: PageHeroProps) {
  const pathname = usePathname();
  const config = getHeroConfig(pathname, bgImage, customFolder);
  const [slides, setSlides] = useState<string[]>(config.slides);
  const [activeSlide, setActiveSlide] = useState(0);
  const [cmsOverride, setCmsOverride] = useState<PageContentRecord | null>(null);

  const effectiveTitle = cmsOverride?.title || title;
  const effectiveHighlight =
    cmsOverride?.highlightedText !== undefined
      ? cmsOverride.highlightedText
      : highlightedText;
  const effectiveSubtitle = cmsOverride?.subtitle || subtitle;
  const effectiveBadge = cmsOverride?.badge || badge;

  useEffect(() => {
    setActiveSlide(0);
    setSlides(config.slides);
    setCmsOverride(null);

    fetchPublicCollection<PageContentRecord[]>(
      `/pages?slug=${encodeURIComponent(pathname)}`,
      []
    ).then((pageRes) => {
      const rec = Array.isArray(pageRes) && pageRes.length > 0 ? pageRes[0] : null;
      if (rec) {
        setCmsOverride(rec);
        if (typeof document !== "undefined") {
          if (rec.metaTitle) document.title = rec.metaTitle;
          if (rec.metaDescription) {
            let metaDesc = document.querySelector('meta[name="description"]');
            if (metaDesc) metaDesc.setAttribute("content", rec.metaDescription);
          }
          if (rec.metaKeywords) {
            let metaKw = document.querySelector('meta[name="keywords"]');
            if (metaKw) metaKw.setAttribute("content", rec.metaKeywords);
          }
        }
        if (Array.isArray(rec.heroImages) && rec.heroImages.length > 0) {
          setSlides(rec.heroImages);
          return;
        }
      }

      if (bgImage || config.galleryCategories.length === 0) return;

      fetchPublicCollection<GalleryItem[]>("/gallery", []).then((items) => {
        const photos = (items || [])
          .filter(
            (g) =>
              g.image &&
              !g.image.toLowerCase().endsWith(".mp4") &&
              !g.image.includes("youtube.com") &&
              !g.image.includes("vimeo.com") &&
              config.galleryCategories.includes(g.category)
          )
          .map((g) => g.image)
          .slice(0, 3);

        if (photos.length > 0) {
          setSlides(photos);
        }
      });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, bgImage, customFolder]);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const prevHeroSlide = () => {
    if (slides.length <= 1) return;
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextHeroSlide = () => {
    if (slides.length <= 1) return;
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const HeroSlideArrows = () =>
    slides.length > 1 ? (
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={prevHeroSlide}
          aria-label="Previous slide"
          className="w-8 h-8 rounded-full bg-black/35 hover:bg-black/55 text-white border border-white/20 flex items-center justify-center backdrop-blur-sm transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={nextHeroSlide}
          aria-label="Next slide"
          className="w-8 h-8 rounded-full bg-black/35 hover:bg-black/55 text-white border border-white/20 flex items-center justify-center backdrop-blur-sm transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    ) : null;

  const BreadcrumbNav = ({
    dark = false,
    centered = false,
  }: {
    dark?: boolean;
    centered?: boolean;
  }) => (
    <nav
      className={`flex items-center flex-wrap gap-1.5 text-xs ${
        centered ? "justify-center" : ""
      } ${dark ? "text-slate-300" : "text-slate-500"}`}
    >
      <Link
        href="/"
        className={
          dark
            ? "hover:text-white transition-colors"
            : "hover:text-[#047835] transition-colors"
        }
      >
        Home
      </Link>
      {breadcrumbs.map((crumb, idx) => (
        <React.Fragment key={idx}>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          {crumb.href ? (
            <Link
              href={crumb.href}
              className={
                dark
                  ? "hover:text-white transition-colors"
                  : "hover:text-[#047835] transition-colors"
              }
            >
              {crumb.label}
            </Link>
          ) : (
            <span
              className={`font-semibold ${
                dark ? "text-emerald-300" : "text-[#047835]"
              }`}
            >
              {crumb.label}
            </span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );

  // Variant 1: Centered Prestigious Editorial Hero (About, Institute, Vision/Mission)
  if (config.variant === "centered-editorial") {
    return (
      <section className="bg-white pt-20 sm:pt-28 pb-4 sm:pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
          <div className="max-w-3xl mx-auto text-center space-y-3 pt-2">
            <BreadcrumbNav centered />
            {effectiveBadge && (
              <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-[#047835]">
                {effectiveBadge}
              </p>
            )}
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-[1.14]">
              {effectiveTitle}{" "}
              {effectiveHighlight && (
                <span className="text-[#047835]">{effectiveHighlight}</span>
              )}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
              {effectiveSubtitle}
            </p>
          </div>

          <div className="relative h-48 sm:h-72 lg:h-80 w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-sm">
            {slides.map((src, idx) => (
              <div
                key={`${src}-${idx}`}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  idx === activeSlide ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
              >
                <Image
                  src={src}
                  alt={title}
                  fill
                  priority={idx === 0}
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  className="object-cover"
                />
              </div>
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />
            {slides.length > 1 && (
              <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-10 flex items-center gap-2.5">
                <div className="flex items-center gap-1">
                  {slides.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`Slide ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === activeSlide ? "w-4 bg-white" : "w-1.5 bg-white/50"
                      }`}
                    />
                  ))}
                </div>
                <HeroSlideArrows />
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  // Variant 3: Asymmetric Academic Feature Hero (High School, Higher Secondary, Faculties)
  if (config.variant === "academic-feature") {
    return (
      <section className="bg-white pt-20 sm:pt-28 pb-4 sm:pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl sm:rounded-3xl bg-slate-50 border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-xs">
            <div className="lg:col-span-7 p-5 sm:p-8 lg:p-11 flex flex-col justify-center space-y-3 border-l-4 border-[#047835]">
              <BreadcrumbNav />
              {effectiveBadge && (
                <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#047835]">
                  {effectiveBadge}
                </p>
              )}
              <h1 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-slate-900 leading-[1.14]">
                {effectiveTitle}{" "}
                {effectiveHighlight && (
                  <span className="text-[#047835]">{effectiveHighlight}</span>
                )}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
                {effectiveSubtitle}
              </p>
            </div>

            <div className="lg:col-span-5 relative min-h-[220px] sm:min-h-[280px] bg-slate-200">
              {slides.map((src, idx) => (
                <div
                  key={`${src}-${idx}`}
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    idx === activeSlide ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                >
                  <Image
                    src={src}
                    alt={title}
                    fill
                    priority={idx === 0}
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover"
                  />
                </div>
              ))}
              {slides.length > 1 && (
                <div className="absolute bottom-3 right-3 z-10 flex items-center gap-2">
                  <HeroSlideArrows />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Variant 4: Split Clean Editorial Hero (News, Alumni, Admissions)
  if (config.variant === "split-clean") {
    return (
      <section className="bg-white pt-20 sm:pt-28 pb-4 sm:pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center py-3 sm:py-6 border-b border-slate-200/80">
            <div className="lg:col-span-7 space-y-3">
              <BreadcrumbNav />
              {effectiveBadge && (
                <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#047835]">
                  {effectiveBadge}
                </p>
              )}
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-[1.14]">
                {effectiveTitle}{" "}
                {effectiveHighlight && (
                  <span className="text-[#047835]">{effectiveHighlight}</span>
                )}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
                {effectiveSubtitle}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative h-56 sm:h-64 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-sm">
                {slides.map((src, idx) => (
                  <div
                    key={`${src}-${idx}`}
                    className={`absolute inset-0 transition-opacity duration-700 ${
                      idx === activeSlide ? "opacity-100" : "opacity-0 pointer-events-none"
                    }`}
                  >
                    <Image
                      src={src}
                      alt={title}
                      fill
                      priority={idx === 0}
                      sizes="(max-width: 1024px) 100vw, 450px"
                      className="object-cover"
                    />
                  </div>
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                  <span className="text-[11px] font-semibold tracking-wide text-emerald-200">
                    P.P.M.H.S.S. Kottukkara
                  </span>
                  {slides.length > 1 && (
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        {slides.map((_, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setActiveSlide(idx)}
                            aria-label={`Slide ${idx + 1}`}
                            className={`h-1.5 rounded-full transition-all cursor-pointer ${
                              idx === activeSlide ? "w-4 bg-white" : "w-1.5 bg-white/50"
                            }`}
                          />
                        ))}
                      </div>
                      <HeroSlideArrows />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Variant 5: Minimal Clean Soft-Mint Architectural Header (Resources, Calendar, Curriculum, Contact, Portals)
  if (config.variant === "utility-header") {
    return (
      <section className="bg-white pt-20 sm:pt-28 pb-4 sm:pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl sm:rounded-3xl bg-[#f3f9f6] border border-emerald-900/10 p-5 sm:p-8 lg:p-11 space-y-3">
            <BreadcrumbNav />
            {effectiveBadge && (
              <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#047835]">
                {effectiveBadge}
              </p>
            )}
            <h1 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-slate-900 leading-[1.14] max-w-3xl">
              {effectiveTitle}{" "}
              {effectiveHighlight && (
                <span className="text-[#047835]">{effectiveHighlight}</span>
              )}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              {effectiveSubtitle}
            </p>
          </div>
        </div>
      </section>
    );
  }

  // Variant 2: Contained Dark-Emerald Photo Slider Banner (Campus Life, Gallery, Awards)
  return (
    <section className="bg-white pt-20 sm:pt-28 pb-4 sm:pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-[#062317] text-white min-h-[260px] sm:min-h-[340px] lg:min-h-[360px] flex items-end sm:items-center shadow-lg">
          {slides.map((src, idx) => (
            <div
              key={`${src}-${idx}`}
              className={`absolute inset-0 transition-opacity duration-700 ${
                idx === activeSlide ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <Image
                src={src}
                alt={title}
                fill
                priority={idx === 0}
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover"
              />
            </div>
          ))}

          <div className="absolute inset-0 bg-gradient-to-r from-[#062317] via-[#062317]/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

          <div className="relative z-10 w-full p-5 sm:p-9 lg:p-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6">
            <div className="max-w-2xl space-y-2.5 sm:space-y-3">
              <BreadcrumbNav dark />

              {effectiveBadge && (
                <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-300">
                  {effectiveBadge}
                </p>
              )}

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.14]">
                {effectiveTitle}{" "}
                {effectiveHighlight && (
                  <span className="text-emerald-300 font-semibold">
                    {effectiveHighlight}
                  </span>
                )}
              </h1>

              <p className="text-sm sm:text-base text-slate-200 max-w-xl leading-relaxed">
                {effectiveSubtitle}
              </p>
            </div>

            {slides.length > 1 && (
              <div className="flex items-center gap-2.5 self-end">
                <div className="flex items-center gap-1.5">
                  {slides.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`Hero slide ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === activeSlide
                          ? "w-5 bg-white"
                          : "w-1.5 bg-white/45 hover:bg-white/75"
                      }`}
                    />
                  ))}
                </div>
                <HeroSlideArrows />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
