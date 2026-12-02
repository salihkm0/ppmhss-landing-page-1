"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ChevronDown,
  GraduationCap,
  Target,
  Compass,
  ArrowRight,
  BookOpen,
  Lock,
  Sparkles,
  School,
  Building,
  Users,
  FileText,
  HelpCircle,
  Calendar,
  Download,
  Trophy,
  Image as ImageIcon,
  Bell,
  HeartHandshake,
  Award,
  Search
} from "lucide-react";
import GlobalSearchModal from "./GlobalSearchModal";

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Active Dropdown state with safe timer buffer
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const navContainerRef = useRef<HTMLDivElement>(null);

  // Mobile Accordion state
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        navContainerRef.current &&
        !navContainerRef.current.contains(event.target as Node)
      ) {
        if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close when pathname changes
  useEffect(() => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  // Robust hover handlers with 200ms grace buffer
  const handleMouseEnter = (menuKey: string) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setActiveDropdown(menuKey);
  };

  const handleMouseLeave = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 200);
  };

  const handleToggleClick = (menuKey: string) => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setActiveDropdown(activeDropdown === menuKey ? null : menuKey);
  };

  // Nav Groups data
  const aboutLinks = [
    {
      title: "Our 50-Year Heritage",
      subtitle: "Founding Story (1976), Nediyiruppu MEA & Key Stats",
      href: "/about",
      icon: School,
      badge: "Estd. 1976"
    },
    {
      title: "Vision, Mission & 4 Pillars",
      subtitle: "Moral Character, Aptitude Discovery & Inclusivity",
      href: "/institute/vision-mission",
      icon: Compass,
      badge: "Philosophy"
    },
    {
      title: "Administration & PTA",
      subtitle: "Manager, Principal, HM & PTA Committee Roster",
      href: "/institute/administration",
      icon: Users,
      badge: "Leadership"
    }
  ];

  const academicsLinks = [
    {
      title: "High School (Classes 8–10)",
      href: "/academics/high-school",
      icon: School,
      badge: "Classes 8–10",
      subItems: [
        { title: "Facilities", href: "/academics/high-school/facilities", icon: Building },
        { title: "Faculties", href: "/academics/high-school/faculties", icon: Users },
      ],
    },
    {
      title: "Higher Secondary (Classes 11–12)",
      href: "/academics/higher-secondary",
      icon: GraduationCap,
      badge: "DHSE Kerala",
      subItems: [
        { title: "Facilities", href: "/academics/higher-secondary/facilities", icon: Building },
        { title: "Faculties", href: "/academics/higher-secondary/faculties", icon: Users },
      ],
    },
    {
      title: "Academic Calendars",
      subtitle: "2025–26 Handbook, Working Days & Term Exam Dates",
      href: "/academics/calendar",
      icon: Calendar,
      badge: "PDF Handbook"
    },
    {
      title: "Curriculum & Syllabus",
      subtitle: "Class-wise SCERT / DHSE Learning Outcomes & PDFs",
      href: "/academics/curriculum",
      icon: BookOpen,
      badge: "Downloads"
    },
    {
      title: "Scholarships & Financial Aid",
      subtitle: "State / Central Grants & Alumni Endowment Schemes",
      href: "/academics/scholarships",
      icon: Award,
      badge: "Welfare"
    }
  ];

  const campusLinks = [
    {
      title: "Campus Facilities",
      subtitle: "71+ Smart Classes, Modern Labs, Library & Buses",
      href: "/campus-life/facilities",
      icon: Building,
      badge: "4.5 Acres"
    },
    {
      title: "Co-Curriculars, Arts & Clubs",
      subtitle: "Kalolsavam Arts, NSS, SPC, Eco & Sports Squads",
      href: "/campus-life/co-curriculars",
      icon: HeartHandshake,
      badge: "Activities"
    },
    {
      title: "Achievements & Hall of Fame",
      subtitle: "100% Full A+ Board Toppers & School Trophies",
      href: "/campus-life/achievements",
      icon: Trophy,
      badge: "Honors"
    },
    {
      title: "Photo & Video Gallery",
      subtitle: "Event Albums, Sports Meets & Campus Memories",
      href: "/gallery",
      icon: ImageIcon,
      badge: "Gallery"
    }
  ];

  const resourcesLinks = [
    {
      title: "Previous Question Papers",
      subtitle: "SSLC & Plus Two Board Exam Papers (2022–2025)",
      href: "/resources/previous-papers",
      icon: FileText,
      badge: "Archives"
    },
    {
      title: "Question Bank & Practice Sets",
      subtitle: "SCERT Orukkam Modules & Focus Problem Sets",
      href: "/resources/question-bank",
      icon: HelpCircle,
      badge: "Practice"
    },
    {
      title: "Holiday Worksheets",
      subtitle: "Summer, Onam & Christmas Vacation Learning",
      href: "/resources/holiday-worksheets",
      icon: Calendar,
      badge: "Vacation"
    },
    {
      title: "Downloads & Common Forms",
      subtitle: "Official Circulars, Timetables, Leave & TC Forms",
      href: "/resources/downloads",
      icon: Download,
      badge: "Circulars"
    }
  ];

  const isAboutActive = pathname === "/about" || pathname.startsWith("/institute");
  const isAcademicsActive = pathname.startsWith("/academics");
  const isCampusActive = pathname.startsWith("/campus-life") || pathname === "/gallery";
  const isResourcesActive = pathname.startsWith("/resources");

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <>
      {/* Floating Island Navigation Container */}
      <header className="fixed top-0 inset-x-0 z-50 w-full pt-3 sm:pt-4 px-3 sm:px-6 lg:px-8 pointer-events-none">
        <div className="max-w-7xl mx-auto pointer-events-auto" ref={navContainerRef}>
          <nav
            className={`transition-all duration-300 rounded-full border px-3 sm:px-4 lg:px-5 py-2 sm:py-2.5 flex items-center justify-between gap-2 ${
              isScrolled
                ? "bg-white/95 backdrop-blur-xl border-slate-200/90 shadow-[0_12px_40px_-8px_rgba(6,78,59,0.12)]"
                : "bg-white/92 backdrop-blur-lg border-slate-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.06)]"
            }`}
            aria-label="Main Navigation"
          >
            {/* School Crest & Identity */}
            <Link
              href="/"
              className="flex items-center gap-2.5 group text-left min-w-0 select-none flex-shrink-0"
              aria-label="PPMHSS Kottukkara - Home"
            >
              <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full p-0.5 bg-slate-100 border border-slate-300/80 shadow-2xs flex-shrink-0 group-hover:scale-105 transition-transform duration-200">
                <div className="w-full h-full rounded-full overflow-hidden bg-white flex items-center justify-center">
                  <Image
                    src="/images/school-logo.jpg"
                    alt="P.P.M.H.S.S. Kottukkara Crest"
                    width={40}
                    height={40}
                    priority
                    className="object-contain w-full h-full rounded-full"
                  />
                </div>
              </div>

              <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-base sm:text-lg font-black tracking-tight text-[#064E3B] leading-none">
                    P.P.M.H.S.S.
                  </span>
                  <span className="hidden xl:inline-flex text-[9px] font-bold px-1.5 py-0.2 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                    Estd. 1976
                  </span>
                </div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider truncate">
                  Kottukkara
                </span>
              </div>
            </Link>

            {/* Desktop Center Navigation Bar - Clean, spacious, NO line wrapping */}
            <div className="hidden lg:flex items-center gap-0.5 bg-slate-100/80 p-1 rounded-full border border-slate-200/70">
              {/* Home */}
              <Link
                href="/"
                className={`px-2.5 xl:px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 ${
                  pathname === "/"
                    ? "bg-[#064E3B] text-white shadow-xs"
                    : "text-slate-700 hover:text-slate-950 hover:bg-white/80"
                }`}
              >
                Home
              </Link>

              {/* 1. About Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter("about")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  onClick={() => handleToggleClick("about")}
                  aria-expanded={activeDropdown === "about"}
                  className={`flex items-center gap-1 px-2.5 xl:px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    isAboutActive
                      ? "bg-[#064E3B] text-white shadow-xs"
                      : "text-slate-700 hover:text-slate-950 hover:bg-white/80"
                  }`}
                >
                  <span>About</span>
                  <ChevronDown
                    className={`w-3 h-3 transition-transform duration-200 ${
                      activeDropdown === "about" ? "rotate-180" : "opacity-70"
                    }`}
                  />
                </button>

                {/* Dropdown Container with pt-2.5 padding bridge */}
                {activeDropdown === "about" && (
                  <div
                    className="absolute top-full left-0 pt-2.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150"
                    onMouseEnter={() => handleMouseEnter("about")}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="w-64 rounded-2xl bg-white/98 backdrop-blur-2xl border border-slate-200/90 shadow-[0_20px_50px_rgba(0,0,0,0.12),0_0_0_1px_rgba(0,0,0,0.03)] p-2">
                      <div className="px-3 py-1.5 border-b border-slate-100 mb-1 flex items-center justify-between">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                          About P.P.M.H.S.S.
                        </span>
                      </div>
                      <div className="space-y-0.5">
                        {aboutLinks.map((item) => {
                          const Icon = item.icon;
                          const active = pathname === item.href;
                          return (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setActiveDropdown(null)}
                              className={`flex items-center gap-2.5 p-2 rounded-xl transition-all group ${
                                active
                                  ? "bg-emerald-50 text-[#064E3B] font-semibold"
                                  : "hover:bg-emerald-50/70 text-slate-800"
                              }`}
                            >
                              <div className="w-7 h-7 rounded-lg bg-emerald-50 text-[#064E3B] border border-emerald-200/60 flex items-center justify-center flex-shrink-0 group-hover:bg-[#064E3B] group-hover:text-white transition-colors">
                                <Icon className="w-3.5 h-3.5" />
                              </div>
                              <p className="text-xs font-bold text-slate-900 group-hover:text-[#064E3B] transition-colors truncate">
                                {item.title}
                              </p>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* 2. Academics Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter("academics")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  onClick={() => handleToggleClick("academics")}
                  aria-expanded={activeDropdown === "academics"}
                  className={`flex items-center gap-1 px-2.5 xl:px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    isAcademicsActive
                      ? "bg-[#064E3B] text-white shadow-xs"
                      : "text-slate-700 hover:text-slate-950 hover:bg-white/80"
                  }`}
                >
                  <span>Academics</span>
                  <ChevronDown
                    className={`w-3 h-3 transition-transform duration-200 ${
                      activeDropdown === "academics" ? "rotate-180" : "opacity-70"
                    }`}
                  />
                </button>

                {activeDropdown === "academics" && (
                  <div
                    className="absolute top-full left-0 pt-2.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150"
                    onMouseEnter={() => handleMouseEnter("academics")}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="w-72 rounded-2xl bg-white/98 backdrop-blur-2xl border border-slate-200/90 shadow-[0_20px_50px_rgba(0,0,0,0.12),0_0_0_1px_rgba(0,0,0,0.03)] p-2">
                      <div className="px-3 py-1.5 border-b border-slate-100 mb-1 flex items-center justify-between">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                          Curricular Wings
                        </span>
                      </div>
                      <div className="space-y-0.5">
                        {academicsLinks.map((item) => {
                          const Icon = item.icon;
                          const active = pathname === item.href;
                          const hasSub = "subItems" in item && Array.isArray(item.subItems);
                          return (
                            <div key={item.href} className="relative group/sub">
                              <Link
                                href={item.href}
                                onClick={() => setActiveDropdown(null)}
                                className={`flex items-center justify-between gap-2.5 p-2 rounded-xl transition-all group ${
                                  active
                                    ? "bg-emerald-50 text-[#064E3B] font-semibold"
                                    : "hover:bg-emerald-50/70 text-slate-800"
                                }`}
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <div className="w-7 h-7 rounded-lg bg-emerald-50 text-[#064E3B] border border-emerald-200/60 flex items-center justify-center flex-shrink-0 group-hover:bg-[#064E3B] group-hover:text-white transition-colors">
                                    <Icon className="w-3.5 h-3.5" />
                                  </div>
                                  <p className="text-xs font-bold text-slate-900 group-hover:text-[#064E3B] transition-colors truncate">
                                    {item.title}
                                  </p>
                                </div>
                                {hasSub && (
                                  <ChevronDown className="w-3.5 h-3.5 -rotate-90 text-slate-400 group-hover/sub:text-[#064E3B] flex-shrink-0" />
                                )}
                              </Link>

                              {/* Nested Flyout Submenu for High School & Higher Secondary */}
                              {hasSub && (
                                <div className="hidden group-hover/sub:block absolute left-full top-0 pl-2 z-50">
                                  <div className="w-44 rounded-2xl bg-white/98 backdrop-blur-2xl border border-slate-200/90 shadow-xl p-1.5 space-y-0.5">
                                    {item.subItems!.map((sub) => {
                                      const SubIcon = sub.icon;
                                      return (
                                        <Link
                                          key={sub.href}
                                          href={sub.href}
                                          onClick={() => setActiveDropdown(null)}
                                          className="flex items-center gap-2 p-2 rounded-xl text-xs font-bold text-slate-800 hover:bg-emerald-50 hover:text-[#064E3B] transition-colors"
                                        >
                                          <SubIcon className="w-3.5 h-3.5 text-emerald-700" />
                                          <span>{sub.title}</span>
                                        </Link>
                                      );
                                    })}
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* 3. Campus Life Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter("campus")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  onClick={() => handleToggleClick("campus")}
                  aria-expanded={activeDropdown === "campus"}
                  className={`flex items-center gap-1 px-2.5 xl:px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    isCampusActive
                      ? "bg-[#064E3B] text-white shadow-xs"
                      : "text-slate-700 hover:text-slate-950 hover:bg-white/80"
                  }`}
                >
                  <span>Campus Life</span>
                  <ChevronDown
                    className={`w-3 h-3 transition-transform duration-200 ${
                      activeDropdown === "campus" ? "rotate-180" : "opacity-70"
                    }`}
                  />
                </button>

                {activeDropdown === "campus" && (
                  <div
                    className="absolute top-full left-0 pt-2.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150"
                    onMouseEnter={() => handleMouseEnter("campus")}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="w-64 rounded-2xl bg-white/98 backdrop-blur-2xl border border-slate-200/90 shadow-[0_20px_50px_rgba(0,0,0,0.12),0_0_0_1px_rgba(0,0,0,0.03)] p-2">
                      <div className="px-3 py-1.5 border-b border-slate-100 mb-1 flex items-center justify-between">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                          Student Life &amp; Culture
                        </span>
                      </div>
                      <div className="space-y-0.5">
                        {campusLinks.map((item) => {
                          const Icon = item.icon;
                          const active = pathname === item.href;
                          return (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setActiveDropdown(null)}
                              className={`flex items-center gap-2.5 p-2 rounded-xl transition-all group ${
                                active
                                  ? "bg-emerald-50 text-[#064E3B] font-semibold"
                                  : "hover:bg-emerald-50/70 text-slate-800"
                              }`}
                            >
                              <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-800 border border-amber-200/60 flex items-center justify-center flex-shrink-0 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                                <Icon className="w-3.5 h-3.5" />
                              </div>
                              <p className="text-xs font-bold text-slate-900 group-hover:text-[#064E3B] transition-colors truncate">
                                {item.title}
                              </p>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* 4. Resources Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter("resources")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  onClick={() => handleToggleClick("resources")}
                  aria-expanded={activeDropdown === "resources"}
                  className={`flex items-center gap-1 px-2.5 xl:px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    isResourcesActive
                      ? "bg-[#064E3B] text-white shadow-xs"
                      : "text-slate-700 hover:text-slate-950 hover:bg-white/80"
                  }`}
                >
                  <span>Resources</span>
                  <ChevronDown
                    className={`w-3 h-3 transition-transform duration-200 ${
                      activeDropdown === "resources" ? "rotate-180" : "opacity-70"
                    }`}
                  />
                </button>

                {activeDropdown === "resources" && (
                  <div
                    className="absolute top-full left-0 pt-2.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150"
                    onMouseEnter={() => handleMouseEnter("resources")}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="w-64 rounded-2xl bg-white/98 backdrop-blur-2xl border border-slate-200/90 shadow-[0_20px_50px_rgba(0,0,0,0.12),0_0_0_1px_rgba(0,0,0,0.03)] p-2">
                      <div className="px-3 py-1.5 border-b border-slate-100 mb-1 flex items-center justify-between">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                          Digital Learning Materials
                        </span>
                      </div>
                      <div className="space-y-0.5">
                        {resourcesLinks.map((item) => {
                          const Icon = item.icon;
                          const active = pathname === item.href;
                          return (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setActiveDropdown(null)}
                              className={`flex items-center gap-2.5 p-2 rounded-xl transition-all group ${
                                active
                                  ? "bg-emerald-50 text-[#064E3B] font-semibold"
                                  : "hover:bg-emerald-50/70 text-slate-800"
                              }`}
                            >
                              <div className="w-7 h-7 rounded-lg bg-teal-50 text-teal-800 border border-teal-200/60 flex items-center justify-center flex-shrink-0 group-hover:bg-teal-700 group-hover:text-white transition-colors">
                                <Icon className="w-3.5 h-3.5" />
                              </div>
                              <p className="text-xs font-bold text-slate-900 group-hover:text-[#064E3B] transition-colors truncate">
                                {item.title}
                              </p>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* 5. News & Events Direct Link */}
              <Link
                href="/news-events"
                className={`px-2.5 xl:px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 ${
                  pathname === "/news-events"
                    ? "bg-[#064E3B] text-white shadow-xs"
                    : "text-slate-700 hover:text-slate-950 hover:bg-white/80"
                }`}
              >
                News & Events
              </Link>

              {/* 6. Contact */}
              <Link
                href="/contact"
                className={`px-2.5 xl:px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 ${
                  pathname === "/contact"
                    ? "bg-[#064E3B] text-white shadow-xs"
                    : "text-slate-700 hover:text-slate-950 hover:bg-white/80"
                }`}
              >
                Contact
              </Link>
            </div>

            {/* Desktop Right Action Area: Alumni, Portals & Admissions */}
            <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
              {/* Alumni */}
              <Link
                href="/alumni"
                className={`hidden 2xl:inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
                  pathname === "/alumni"
                    ? "bg-emerald-50 text-[#064E3B] border border-emerald-200"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                Alumni
              </Link>

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                title="Search Site (Ctrl+K)"
                aria-label="Search Site"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer flex-shrink-0"
              >
                <Search className="w-3.5 h-3.5 text-[#064E3B]" />
              </button>

              {/* Portals Button */}
              <Link
                href="/portals"
                className={`hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
                  pathname === "/portals"
                    ? "bg-[#064E3B] text-white shadow-xs"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-800"
                }`}
                title="Staff, Students & Parents Portal Gate"
              >
                <Lock className="w-3 h-3 text-slate-600" />
                <span>Portals</span>
              </Link>

              {/* Admissions Primary Button */}
              <Link
                href="/admissions"
                className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full font-bold text-xs bg-[#064E3B] hover:bg-emerald-700 text-white shadow-xs hover:shadow-md transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap group"
              >
                <span>Admissions 2026</span>
                <ArrowRight className="w-3 h-3 text-amber-300 group-hover:translate-x-0.5 transition-transform" />
              </Link>

              {/* Mobile Menu Hamburger */}
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMobileMenuOpen}
                className="lg:hidden p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors cursor-pointer"
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5 text-slate-900" />
                ) : (
                  <Menu className="w-5 h-5 text-slate-900" />
                )}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Slide-over Drawer */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-slate-950/60 backdrop-blur-sm transition-opacity"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="fixed inset-y-0 right-0 w-full max-w-sm bg-white shadow-2xl p-6 flex flex-col justify-between overflow-y-auto"
            aria-label="Mobile Navigation"
          >
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-200 p-0.5 bg-white">
                    <Image
                      src="/images/school-logo.jpg"
                      alt="P.P.M.H.S.S. Crest"
                      width={40}
                      height={40}
                      className="object-contain rounded-full"
                    />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#064E3B]">
                      P.P.M.H.S.S.
                    </h3>
                    <p className="text-[11px] text-slate-500 font-medium">
                      Kottukkara • Estd. 1976
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Accordion Nav Links */}
              <nav className="mt-5 space-y-1.5 text-sm">
                <Link
                  href="/"
                  className={`block px-4 py-2.5 rounded-xl font-semibold transition-colors ${
                    pathname === "/" ? "bg-[#064E3B] text-white" : "text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  Home
                </Link>

                {/* About Accordion */}
                <div className="rounded-xl border border-slate-200 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setMobileExpanded(mobileExpanded === "about" ? null : "about")}
                    className="w-full flex items-center justify-between px-4 py-2.5 bg-slate-50 text-slate-800 font-semibold text-left cursor-pointer"
                  >
                    <span>About (Heritage, Vision, PTA)</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileExpanded === "about" ? "rotate-180 text-emerald-600" : ""
                      }`}
                    />
                  </button>
                  {mobileExpanded === "about" && (
                    <div className="p-2 space-y-1 bg-white border-t border-slate-100">
                      {aboutLinks.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="block px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-50"
                        >
                          {item.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Academics Accordion */}
                <div className="rounded-xl border border-slate-200 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setMobileExpanded(mobileExpanded === "academics" ? null : "academics")}
                    className="w-full flex items-center justify-between px-4 py-2.5 bg-slate-50 text-slate-800 font-semibold text-left cursor-pointer"
                  >
                    <span>Academics (High School, HSE, Calendars)</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileExpanded === "academics" ? "rotate-180 text-emerald-600" : ""
                      }`}
                    />
                  </button>
                  {mobileExpanded === "academics" && (
                    <div className="p-2 space-y-1 bg-white border-t border-slate-100">
                      {academicsLinks.map((item) => (
                        <div key={item.href}>
                          <Link
                            href={item.href}
                            className="block px-3 py-2 rounded-lg text-xs font-semibold text-slate-800 hover:bg-slate-50"
                          >
                            {item.title}
                          </Link>
                          {"subItems" in item && Array.isArray(item.subItems) && (
                            <div className="pl-5 space-y-0.5 pb-1">
                              {item.subItems.map((sub) => (
                                <Link
                                  key={sub.href}
                                  href={sub.href}
                                  className="block px-3 py-1.5 rounded-lg text-[11px] font-medium text-emerald-800 hover:bg-emerald-50"
                                >
                                  ↳ {sub.title}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Campus Life Accordion */}
                <div className="rounded-xl border border-slate-200 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setMobileExpanded(mobileExpanded === "campus" ? null : "campus")}
                    className="w-full flex items-center justify-between px-4 py-2.5 bg-slate-50 text-slate-800 font-semibold text-left cursor-pointer"
                  >
                    <span>Campus Life (Facilities, Clubs, Toppers)</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileExpanded === "campus" ? "rotate-180 text-emerald-600" : ""
                      }`}
                    />
                  </button>
                  {mobileExpanded === "campus" && (
                    <div className="p-2 space-y-1 bg-white border-t border-slate-100">
                      {campusLinks.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="block px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-50"
                        >
                          {item.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Resources Accordion */}
                <div className="rounded-xl border border-slate-200 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setMobileExpanded(mobileExpanded === "resources" ? null : "resources")}
                    className="w-full flex items-center justify-between px-4 py-2.5 bg-slate-50 text-slate-800 font-semibold text-left cursor-pointer"
                  >
                    <span>Resources (Papers, Banks, Forms)</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileExpanded === "resources" ? "rotate-180 text-emerald-600" : ""
                      }`}
                    />
                  </button>
                  {mobileExpanded === "resources" && (
                    <div className="p-2 space-y-1 bg-white border-t border-slate-100">
                      {resourcesLinks.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="block px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-50"
                        >
                          {item.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* News & Events */}
                <Link
                  href="/news-events"
                  className={`block px-4 py-2.5 rounded-xl font-semibold transition-colors ${
                    pathname === "/news-events" ? "bg-[#064E3B] text-white" : "text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  News & Events
                </Link>

                {/* Alumni */}
                <Link
                  href="/alumni"
                  className={`block px-4 py-2.5 rounded-xl font-semibold transition-colors ${
                    pathname === "/alumni" ? "bg-[#064E3B] text-white" : "text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  Alumni Network
                </Link>

                {/* Portals */}
                <Link
                  href="/portals"
                  className={`block px-4 py-2.5 rounded-xl font-semibold transition-colors ${
                    pathname === "/portals" ? "bg-[#064E3B] text-white" : "text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  Logins & Portals Hub
                </Link>

                {/* Contact */}
                <Link
                  href="/contact"
                  className={`block px-4 py-2.5 rounded-xl font-semibold transition-colors ${
                    pathname === "/contact" ? "bg-[#064E3B] text-white" : "text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  Contact Us
                </Link>
              </nav>
            </div>

            {/* Mobile Footer CTAs */}
            <div className="pt-6 border-t border-slate-200 space-y-2">
              <Link
                href="/admissions"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-full font-bold text-xs bg-[#064E3B] hover:bg-emerald-700 text-white shadow-md text-center transition-colors"
              >
                <span>Apply for Admission 2026</span>
                <ArrowRight className="w-3.5 h-3.5 text-amber-300" />
              </Link>
            </div>
          </div>
        </div>
      )}

      <GlobalSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </>
  );
}
