"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Camera, ArrowRight, Maximize2 } from "lucide-react";
import AccentDivider from "@/components/ui/AccentDivider";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/schoolData";
import { fetchPublicCollection } from "@/lib/api";
import { StaggerContainer, StaggerItem } from "@/components/ui/ScrollReveal";

export default function GalleryPreview() {
  const [items, setItems] = useState<GalleryItem[]>(GALLERY_ITEMS);

  useEffect(() => {
    fetchPublicCollection<GalleryItem[]>("/gallery", GALLERY_ITEMS).then(
      (data) => setItems(data)
    );
  }, []);

  const previewItems = items.slice(0, 6);

  return (
    <section className="py-16 sm:py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-[#064E3B] border border-emerald-200 text-xs font-bold uppercase tracking-wider mb-2">
              <Camera className="w-3.5 h-3.5 text-emerald-600" />
              Visual Archive
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Campus Gallery
            </h2>
            <AccentDivider />
            <p className="text-xs sm:text-sm text-slate-600 max-w-xl mt-1">
              Moments from our smart classrooms, science labs, sports arenas, and Golden Jubilee celebrations.
            </p>
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-[#064E3B] hover:bg-emerald-700 text-white shadow-xs transition-all self-start md:self-auto group whitespace-nowrap"
          >
            <span>Open Full Gallery</span>
            <ArrowRight className="w-4 h-4 text-amber-300 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Clean Photography-First Bento Grid (3 on mobile, 6 in 3x2 grid on desktop) */}
        <StaggerContainer
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
          stagger={0.07}
        >
          {previewItems.map((item, idx) => (
            <StaggerItem
              key={item.id || `${item.title}-${idx}`}
              className={idx >= 3 ? "hidden md:block" : ""}
            >
              <Link
                href="/gallery"
                className="group relative rounded-2xl overflow-hidden bg-slate-100 shadow-xs hover:shadow-2xl transition-all duration-300 block aspect-[4/3]"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-[50%_25%] group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="absolute top-3.5 right-3.5 z-10 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                    <div className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-slate-900 shadow-xs">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 z-10 p-4 text-white sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 transition-all duration-300">
                    <p className="text-[11px] font-semibold text-emerald-300 mb-0.5">
                      {item.category} • {item.date}
                    </p>
                    <h3 className="text-sm font-bold leading-snug line-clamp-1">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
