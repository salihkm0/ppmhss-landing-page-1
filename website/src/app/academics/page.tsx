import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Academic Programmes | P.P.M.H.S.S. Kottukkara",
  description:
    "Explore academic programmes at P.P.M.H.S.S. Kottukkara: High School (Classes 8–10) and Higher Secondary streams (Biology, Computer Science, Commerce, Humanities, Sociology).",
};

const HIGH_SCHOOL_PILLARS = [
  "Knowledge across essential subjects",
  "Confidence in learning",
  "Preparation for Higher Secondary",
];

const STREAM_CARDS = [
  {
    num: "01",
    badge: "Science",
    title: "Biology",
    description:
      "Explore scientific concepts and develop an understanding of the living world with Physics, Chemistry, Biology & Mathematics.",
    href: "/academics/higher-secondary",
    image: "/frames/frame_025.jpg",
    headerBg: "bg-[#b4532a] text-white",
    badgeBg: "bg-white/20 text-white",
  },
  {
    num: "02",
    badge: "Science",
    title: "Computer Science",
    description:
      "Explore computing concepts while developing analytical, programming, and mathematical problem-solving skills.",
    href: "/academics/higher-secondary",
    image: "/frames/frame_045.jpg",
    headerBg: "bg-[#c5c2e6] text-slate-900",
    badgeBg: "bg-slate-900/10 text-slate-800",
  },
  {
    num: "03",
    badge: "Commerce",
    title: "Commerce (Computer Application)",
    description:
      "An introduction to business, accountancy, commerce, and financial understanding alongside computer applications.",
    href: "/academics/higher-secondary",
    image: "/frames/frame_055.jpg",
    headerBg: "bg-[#d6e4d8] text-slate-900",
    badgeBg: "bg-slate-900/10 text-slate-800",
  },
  {
    num: "04",
    badge: "Humanities",
    title: "Humanities (Statistics)",
    description:
      "Explore society, history, economics, and people with a published pathway that includes Statistics and Political Science.",
    href: "/academics/higher-secondary",
    image: "/frames/frame_070.jpg",
    headerBg: "bg-[#c5c2e6] text-slate-900",
    badgeBg: "bg-slate-900/10 text-slate-800",
  },
  {
    num: "05",
    badge: "Humanities",
    title: "Sociology",
    description:
      "Explore society, culture, and the social institutions that shape communities and the world around us.",
    href: "/academics/higher-secondary",
    image: "/frames/frame_080.jpg",
    headerBg: "bg-[#d6e4d8] text-slate-900",
    badgeBg: "bg-slate-900/10 text-slate-800",
  },
];

export default function AcademicsHubPage() {
  return (
    <div className="bg-white pt-24 sm:pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Contained Rounded Dark-Emerald Hero Banner */}
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-[#03261a] text-white min-h-[340px] sm:min-h-[380px] flex items-center shadow-lg">
          <Image
            src="/frames/frame_001.jpg"
            alt="Academic Programmes at P.P.M.H.S.S. Kottukkara"
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#021812]/95 via-[#03261a]/75 to-transparent" />

          <div className="relative z-10 p-7 sm:p-12 max-w-2xl space-y-4">
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
              Academic programmes
            </h1>
            <p className="text-sm sm:text-base font-medium text-emerald-200">
              Strong foundations. Meaningful futures.
            </p>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              We believe education should prepare students not only for
              examinations, but also for the opportunities and challenges ahead.
              Explore the pathways that help students build knowledge,
              strengthen their abilities, and learn with confidence.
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

        {/* Higher Secondary Streams Grid */}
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
              Humanities offerings. Each pathway provides a structured way to
              develop knowledge, interests, and abilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STREAM_CARDS.map((card) => (
              <Link
                key={card.num}
                href={card.href}
                className="group rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-xs hover:shadow-md transition-shadow flex flex-col"
              >
                <div className={`p-6 space-y-2.5 flex-1 ${card.headerBg}`}>
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${card.badgeBg}`}
                    >
                      {card.badge}
                    </span>
                    <span className="text-xs font-semibold opacity-75 tabular-nums">
                      {card.num}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold leading-snug">{card.title}</h3>
                  <p className="text-xs opacity-90 leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="relative h-44 w-full bg-slate-100">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute bottom-3 left-3 w-8 h-8 rounded-full bg-white text-slate-900 flex items-center justify-center shadow-sm">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}

            {/* Solid Green CTA Card */}
            <div className="rounded-2xl bg-[#047835] text-white p-7 flex flex-col justify-end space-y-4 min-h-[320px]">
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
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-white text-slate-900 hover:bg-emerald-50 transition-colors"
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
  );
}
