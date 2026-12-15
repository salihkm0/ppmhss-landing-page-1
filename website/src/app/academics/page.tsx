"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { fetchPublicCollection } from "@/lib/api";

interface StreamRecord {
  _id?: string;
  id?: string;
  slug?: string;
  name: string;
  code?: string;
  level?: string;
  description: string;
  image: string;
}

const HIGH_SCHOOL_PILLARS = [
  "Knowledge across essential subjects",
  "Confidence in learning",
  "Preparation for Higher Secondary",
];

export default function AcademicsHubPage() {
  const [streams, setStreams] = useState<StreamRecord[]>([]);
  const [pageHero, setPageHero] = useState<{
    title?: string;
    subtitle?: string;
    heroImages?: string[];
  } | null>(null);

  useEffect(() => {
    fetchPublicCollection<StreamRecord[]>(
      "/streams?level=Higher%20Secondary",
      []
    ).then((data) => {
      setStreams(Array.isArray(data) ? data : []);
    });
    fetchPublicCollection<{ title?: string; subtitle?: string; heroImages?: string[] }[]>(
      "/pages?slug=/academics",
      []
    ).then((res) => {
      if (Array.isArray(res) && res.length > 0) setPageHero(res[0]);
    });
  }, []);

  return (
    <div className="bg-white pt-24 sm:pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Contained Rounded Dark-Emerald Hero Banner */}
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-[#062317] text-white min-h-[340px] sm:min-h-[380px] flex items-center shadow-lg">
          <Image
            src={pageHero?.heroImages?.[0] || "/frames-labs/frame_001.jpg"}
            alt="Academic Programmes at P.P.M.H.S.S. Kottukkara"
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#062317] via-[#062317]/80 to-transparent" />

          <div className="relative z-10 p-7 sm:p-12 max-w-2xl space-y-4">
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
              {pageHero?.title || "Academic programmes"}
            </h1>
            <p className="text-sm sm:text-base font-medium text-emerald-200">
              Strong foundations. Meaningful futures.
            </p>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {pageHero?.subtitle ||
                "We believe education should prepare students not only for examinations, but also for the opportunities and challenges ahead. Explore the pathways that help students build knowledge, strengthen their abilities, and learn with confidence."}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/academics/high-school"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#047835] hover:bg-[#059648] text-white transition-colors"
              >
                <span>High School</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/academics/higher-secondary"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-white text-slate-900 hover:bg-slate-100 transition-colors"
              >
                <span>Higher Secondary</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* High School Split Section */}
        <div className="space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            The foundation years
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="relative h-72 sm:h-80 rounded-2xl overflow-hidden bg-slate-100 shadow-sm">
                <Image
                  src="/frames/frame_015.jpg"
                  alt="High School Section Classes 8 to 10"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                  High School
                </h2>
                <p className="text-sm font-medium text-[#047835] mt-1">
                  Building strong foundations for tomorrow.
                </p>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed max-w-xl">
                A strong foundation across essential subjects and disciplines.
                Students are encouraged to develop their knowledge, strengthen
                their abilities, and approach learning with confidence.
              </p>

              <div className="pt-2">
                <p className="text-xs font-bold text-slate-900 mb-2">
                  A foundation for the next step
                </p>
                <ul className="divide-y divide-slate-200 border-t border-slate-200">
                  {HIGH_SCHOOL_PILLARS.map((item) => (
                    <li key={item} className="py-3 text-xs sm:text-sm text-slate-700">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Higher Secondary Streams Grid (Live from MongoDB) */}
        <div className="space-y-8 pt-6 border-t border-slate-100">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              The next chapter
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1">
              Higher Secondary.
              <br />
              <span className="text-[#047835]">More possibilities ahead.</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
              Explore the school&apos;s published Science, Commerce, and
              Humanities offerings managed in the CMS.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {streams.map((stream, idx) => (
              <Link
                key={stream._id || stream.id || idx}
                href="/academics/higher-secondary"
                className="group rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-xs hover:shadow-lg hover:border-[#047835]/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
                    {stream.image && (
                      <Image
                        src={stream.image}
                        alt={stream.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/95 text-[#064E3B] shadow-xs">
                        {stream.code || "DHSE"}
                      </span>
                      <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-md bg-slate-950/70 text-white backdrop-blur-xs">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 space-y-2">
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#047835] transition-colors leading-snug">
                      {stream.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {stream.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-3.5 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#047835]">
                  <span>Explore Stream</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            ))}

            {/* Solid Green CTA Card */}
            <div className="rounded-2xl bg-gradient-to-br from-[#064E3B] to-[#047835] text-white p-7 flex flex-col justify-between min-h-[320px] shadow-sm">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-200">
                Admissions Guidance
              </span>
              <div className="space-y-4">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold leading-snug">
                    Find the pathway that&apos;s right for you.
                  </h3>
                  <p className="text-xs text-emerald-100 leading-relaxed">
                    Speak with the school for current programme details and
                    admission enquiries.
                  </p>
                </div>
                <div>
                  <Link
                    href="/admissions"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold bg-white text-slate-900 hover:bg-emerald-50 transition-colors shadow-xs"
                  >
                    <span>Enquire about programmes</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
