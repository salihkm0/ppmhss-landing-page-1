"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import {
  Maximize2,
  ChevronLeft,
  ChevronRight,
  X,
  Calendar,
  Layers,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/schoolData";
import { fetchPublicCollection } from "@/lib/api";

const CATEGORIES = [
  "All",
  "Campus",
  "Academics",
  "Sports",
  "Arts & Culture",
  "Events & Celebrations",
] as const;

type Category = (typeof CATEGORIES)[number];

function getEmbedVideoUrl(rawUrl?: string): string | null {
  if (!rawUrl) return null;
  const ytMatch = rawUrl.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
  );
  if (ytMatch?.[1]) return `https://www.youtube.com/embed/${ytMatch[1]}`;
  const vimeoMatch = rawUrl.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch?.[1]) return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
  return null;
}

function isVideoEntry(rawUrl?: string): boolean {
  if (!rawUrl) return false;
  const lower = rawUrl.toLowerCase();
  return (
    lower.endsWith(".mp4") ||
    lower.endsWith(".webm") ||
    lower.endsWith(".mov") ||
    Boolean(getEmbedVideoUrl(rawUrl))
  );
}

export default function GalleryPage() {
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(GALLERY_ITEMS);
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const [showAllMobile, setShowAllMobile] = useState(false);

  useEffect(() => {
    fetchPublicCollection<GalleryItem[]>("/gallery", GALLERY_ITEMS).then(
      (data) => setGalleryItems(data)
    );
  }, []);

  const filteredItems =
    selectedCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  const activePhoto =
    activePhotoIndex !== null ? filteredItems[activePhotoIndex] : null;

  const handlePrev = useCallback(() => {
    if (activePhotoIndex === null) return;
    setActivePhotoIndex((prev) =>
      prev !== null
        ? prev === 0
          ? filteredItems.length - 1
          : prev - 1
        : null
    );
  }, [activePhotoIndex, filteredItems.length]);

  const handleNext = useCallback(() => {
    if (activePhotoIndex === null) return;
    setActivePhotoIndex((prev) =>
      prev !== null
        ? prev === filteredItems.length - 1
          ? 0
          : prev + 1
        : null
    );
  }, [activePhotoIndex, filteredItems.length]);

  const handleClose = useCallback(() => {
    setActivePhotoIndex(null);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activePhotoIndex === null) return;
      if (e.key === "Escape") handleClose();
      else if (e.key === "ArrowLeft") handlePrev();
      else if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activePhotoIndex, handleClose, handlePrev, handleNext]);

  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <PageHero
        title="Life at P.P.M.H.S.S."
        highlightedText="Kottukkara"
        subtitle="Explore our campus grounds, science laboratories, athletic meets, and Golden Jubilee commemorations."
        badge="Visual Archive"
        breadcrumbs={[{ label: "Campus Gallery" }]}
      />

      {/* Sticky Minimal Pill Filter Bar */}
      <div className="sticky top-[68px] sm:top-[76px] z-30 bg-white/90 backdrop-blur-xl border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between gap-4 overflow-x-auto scrollbar-none">
            <div className="flex items-center gap-1.5 sm:gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setActivePhotoIndex(null);
                    setShowAllMobile(false);
                  }}
                  className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-[#064E3B] text-white shadow-xs"
                      : "bg-slate-100/90 hover:bg-slate-200 text-slate-700"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-1.5 text-xs text-slate-500 font-semibold whitespace-nowrap">
              <Layers className="w-4 h-4 text-emerald-700" />
              <span>{filteredItems.length} Photos</span>
            </div>
          </div>
        </div>
      </div>

      {/* Modern Photography-First Natural Masonry Grid (Zero Cropping for Portrait & Landscape) */}
      <section className="py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-5 space-y-4 sm:space-y-5">
            {filteredItems.map((item, idx) => {
              const hideOnMobile = !showAllMobile && idx >= 4;

              return (
                <div
                  key={item.id || `${item.title}-${idx}`}
                  onClick={() => setActivePhotoIndex(idx)}
                  className={`group relative break-inside-avoid rounded-2xl overflow-hidden bg-slate-200 cursor-pointer shadow-xs hover:shadow-2xl transition-all duration-300 ${
                    hideOnMobile ? "hidden sm:block" : "block"
                  }`}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      setActivePhotoIndex(idx);
                    }
                  }}
                  aria-label={`Open photo: ${item.title}`}
                >
                  {/* Natural Aspect Ratio Image so portrait & landscape photos never crop */}
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-auto block object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  />

                  {/* Subtle Clean Scrim (No heavy box!) */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Top-Right Minimal Expand Button */}
                  <div className="absolute top-3.5 right-3.5 z-10 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-slate-900 shadow-sm">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Clean Editorial Caption (Translates up smoothly on hover) */}
                  <div className="absolute bottom-0 left-0 right-0 z-10 p-4 sm:p-5 text-white sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 transition-all duration-300">
                    <div className="flex items-center gap-2 text-[11px] font-semibold text-emerald-300 mb-1">
                      <span>{item.category}</span>
                      <span className="text-white/40">•</span>
                      <span className="text-amber-300">{item.date}</span>
                    </div>
                    <h3 className="text-sm sm:text-base font-bold leading-snug line-clamp-1">
                      {item.title}
                    </h3>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile Show All Button */}
          {!showAllMobile && filteredItems.length > 4 && (
            <div className="mt-6 text-center sm:hidden">
              <button
                type="button"
                onClick={() => setShowAllMobile(true)}
                className="px-6 py-2.5 rounded-full text-xs font-bold bg-[#064E3B] text-white shadow-sm"
              >
                Show All {filteredItems.length} Photos
              </button>
            </div>
          )}

          {/* Optional Video Gallery Section */}
          <div className="mt-16 pt-12 border-t border-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                  Video Archive
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
                  Campus Video Gallery
                </h2>
              </div>
              <p className="text-xs text-slate-500">
                Highlights from Golden Jubilee celebrations, campus life &amp; student events.
              </p>
            </div>

            {galleryItems.filter((v) => isVideoEntry(v.image)).length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {galleryItems
                  .filter((v) => isVideoEntry(v.image))
                  .map((vid, idx) => {
                    const embedUrl = getEmbedVideoUrl(vid.image);
                    return (
                      <div
                        key={vid.id || idx}
                        className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs"
                      >
                        {embedUrl ? (
                          <iframe
                            src={embedUrl}
                            title={vid.title || "Campus Video"}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="w-full h-64 bg-slate-950 border-0"
                          />
                        ) : (
                          <video
                            src={vid.image}
                            controls
                            playsInline
                            preload="metadata"
                            className="w-full h-64 object-cover bg-slate-950"
                          />
                        )}
                        <div className="p-4">
                          <p className="text-[11px] font-bold text-emerald-700">
                            {vid.category} • {vid.date}
                          </p>
                          <h3 className="text-sm font-bold text-slate-900 mt-0.5">
                            {vid.title}
                          </h3>
                        </div>
                      </div>
                    );
                  })}
              </div>
            ) : (
              <div className="p-6 rounded-2xl bg-white border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Experience P.P.M.H.S.S. Campus in Motion
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Upload `.mp4` videos under Gallery in the CMS Admin Panel to display them here automatically.
                  </p>
                </div>
                <a
                  href="/#campus-video"
                  className="px-4 py-2 rounded-full text-xs font-bold bg-[#064E3B] text-white hover:bg-emerald-800 transition-colors whitespace-nowrap"
                >
                  Watch Campus Showcase →
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto && activePhotoIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/95 backdrop-blur-xl animate-in fade-in duration-200"
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
        >
          {/* Top Bar */}
          <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
            <div className="pointer-events-auto px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-white">
              <span>{activePhotoIndex + 1}</span>
              <span className="text-slate-400 mx-1.5">/</span>
              <span>{filteredItems.length}</span>
            </div>

            <button
              type="button"
              onClick={handleClose}
              autoFocus
              aria-label="Close photo viewer (Escape)"
              className="pointer-events-auto p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 transition-colors shadow-lg cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Left Arrow */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="Previous photo"
            className="absolute left-3 sm:left-6 z-20 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Next photo"
            className="absolute right-3 sm:right-6 z-20 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-all cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Image & Caption */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full flex flex-col items-center justify-center"
          >
            <div className="relative w-full h-[65vh] sm:h-[75vh] rounded-2xl overflow-hidden bg-slate-900">
              <Image
                src={activePhoto.image}
                alt={activePhoto.title}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <div className="mt-4 text-center max-w-2xl px-4">
              <div className="inline-flex items-center gap-2 text-xs text-emerald-300 font-semibold mb-1">
                <span>{activePhoto.category}</span>
                <span className="text-white/40">•</span>
                <span className="inline-flex items-center gap-1 text-amber-300">
                  <Calendar className="w-3.5 h-3.5" />
                  {activePhoto.date}
                </span>
              </div>
              <h3 className="text-base sm:text-xl font-bold text-white">
                {activePhoto.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                {activePhoto.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
