"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { type GalleryItem } from "@/data/schoolData";
import { fetchPublicCollection } from "@/lib/api";

const CATEGORIES = [
  "All",
  "Campus",
  "Academics",
  "Sports",
  "Arts & Culture",
  "Events & Celebrations",
];

export default function GalleryPreview() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    fetchPublicCollection<GalleryItem[]>("/gallery", []).then((data) => {
      setItems(Array.isArray(data) ? data : []);
    });
  }, []);

  const photoItems = items.filter(
    (g) =>
      g.image &&
      !g.image.toLowerCase().endsWith(".mp4") &&
      !g.image.includes("youtube.com") &&
      !g.image.includes("vimeo.com")
  );

  const filtered =
    activeCategory === "All"
      ? photoItems
      : photoItems.filter((i) => i.category === activeCategory);

  const displayItems = (filtered.length > 0 ? filtered : photoItems).slice(0, 3);

  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Moments at PPMHSS
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1.5">
              A school year{" "}
              <span className="text-[#047835]">full of memories.</span>
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              From everyday classroom moments to special celebrations, take a
              look at the experiences, friendships, and achievements that make
              life at PPMHSS memorable.
            </p>
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#047835] hover:text-[#064E3B] transition-colors self-start sm:self-auto whitespace-nowrap"
          >
            <span>Open Full Gallery</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Category Filter Pills (horizontal scroll on mobile, wrap on tablet+) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-2 sm:py-1.5 rounded-full text-xs font-medium border whitespace-nowrap flex-shrink-0 transition-colors cursor-pointer ${
                activeCategory === cat
                  ? "bg-[#047835] text-white border-[#047835]"
                  : "bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 3-Column Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {displayItems.map((item, idx) => (
            <Link
              key={item.id || `${item.title}-${idx}`}
              href="/gallery"
              className="group relative h-64 sm:h-72 rounded-2xl overflow-hidden bg-slate-100 shadow-xs"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-[11px] font-semibold text-emerald-300">
                  {item.category}
                </p>
                <p className="text-sm font-bold truncate">{item.title}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 text-xs text-slate-500">
          <span className="font-semibold text-slate-800">
            {activeCategory === "All" ? "Campus & Golden Jubilee Archive" : activeCategory}
          </span>
          <span>
            A collection of memories celebrating the school&apos;s journey, its
            people, and the generations who have been part of it.
          </span>
        </div>
      </div>
    </section>
  );
}
