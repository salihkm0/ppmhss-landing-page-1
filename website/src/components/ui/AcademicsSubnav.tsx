"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GraduationCap, Target, Compass, BookOpen } from "lucide-react";

export default function AcademicsSubnav() {
  const pathname = usePathname();

  const tabs = [
    {
      name: "About Academics & Streams",
      shortName: "Curricula & Streams",
      href: "/academics/about",
      icon: GraduationCap,
    },
    {
      name: "Our Mission (4 Pillars)",
      shortName: "Mission & Pillars",
      href: "/academics/mission",
      icon: Target,
    },
    {
      name: "Our Vision & Horizons",
      shortName: "Vision & Goals",
      href: "/academics/vision",
      icon: Compass,
    },
  ];

  return (
    <div className="w-full bg-white border-b border-slate-200 sticky top-[72px] sm:top-[76px] z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-2.5 overflow-x-auto scrollbar-none">
          <div className="flex items-center gap-1.5 sm:gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = pathname === tab.href;

              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                    isActive
                      ? "bg-[#064E3B] text-white shadow-sm"
                      : "text-slate-700 hover:text-[#064E3B] hover:bg-slate-100"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-amber-300" : "text-slate-500"}`} />
                  <span className="hidden md:inline">{tab.name}</span>
                  <span className="md:hidden">{tab.shortName}</span>
                </Link>
              );
            })}
          </div>

          <div className="hidden lg:flex items-center gap-2 text-xs font-semibold text-slate-500 pl-4 border-l border-slate-200">
            <BookOpen className="w-3.5 h-3.5 text-slate-400" />
            <span>Kerala State Syllabi (KBPE & DHSE)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
