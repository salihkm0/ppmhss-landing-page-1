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

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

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
              className="flex items-center gap-2 sm:gap-2.5 group text-left min-w-0 select-none"
              aria-label="PPMHSS Kottukkara - Home"
            >
              <div className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-full p-0.5 bg-slate-100 border border-slate-300/80 shadow-2xs flex-shrink-0 group-hover:scale-105 transition-transform duration-200">
                <div className="w-full h-full rounded-full overflow-hidden bg-white flex items-center justify-center">
                  <Image
                    src="https://d3bhuj7cikhbqd.cloudfront.net/school-website-media/settings/1797238051080-2caba5199312.webp"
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
                  <span className="text-sm sm:text-lg font-black tracking-tight text-[#064E3B] leading-none truncate">
                    P.P.M.H.S.S.
                  </span>
                  <span className="hidden xl:inline-flex text-[9px] font-bold px-1.5 py-0.2 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                    Estd. 1976
                  </span>
                </div>
                <span className="text-[9px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-wider truncate">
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
                className={`hidden xl:inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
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
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-bold text-xs bg-[#064E3B] hover:bg-emerald-700 text-white shadow-xs hover:shadow-md transition-all duration-200 whitespace-nowrap group"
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
                className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors cursor-pointer flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40"
              >
                {isMobileMenuOpen ? (
                  <X className="w-4 h-4 text-slate-900" />
                ) : (
                  <Menu className="w-4 h-4 text-slate-900" />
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
            className="fixed inset-y-0 right-0 w-[88vw] max-w-sm bg-white shadow-2xl flex flex-col justify-between overflow-hidden"
            aria-label="Mobile Navigation"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-white flex-shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full overflow-hidden border border-slate-200 p-0.5 bg-white flex-shrink-0">
                  <Image
                    src="https://d3bhuj7cikhbqd.cloudfront.net/school-website-media/settings/1797238051080-2caba5199312.webp"
                    alt="P.P.M.H.S.S. Crest"
                    width={36}
                    height={36}
                    className="object-contain rounded-full"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-black text-[#064E3B] leading-tight truncate">
                    P.P.M.H.S.S.
                  </h3>
                  <p className="text-[11px] text-slate-500 font-semibold truncate">
                    Kottukkara • Estd. 1976
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close menu"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Drawer Body */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
              {/* Quick Search Trigger */}
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setSearchOpen(true);
                }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/80 text-slate-500 text-xs font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40"
              >
                <Search className="w-3.5 h-3.5 text-[#064E3B] flex-shrink-0" />
                <span>Search pages, faculty, news...</span>
              </button>

              {/* Mobile Accordion Nav Links */}
              <nav className="space-y-1.5 text-sm">
                <Link
                  href="/"
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-bold text-[13px] transition-colors ${
                    pathname === "/"
                      ? "bg-[#064E3B] text-white shadow-xs"
                      : "text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  <School className={`w-4 h-4 flex-shrink-0 ${pathname === "/" ? "text-emerald-200" : "text-slate-400"}`} />
                  <span>Home</span>
                </Link>

                {/* About Accordion */}
                <div className={`rounded-xl border transition-colors ${
                  mobileExpanded === "about" || isAboutActive
                    ? "border-emerald-200 bg-emerald-50/20"
                    : "border-slate-200/80 bg-white"
                }`}>
                  <button
                    type="button"
                    onClick={() => setMobileExpanded(mobileExpanded === "about" ? null : "about")}
                    className="w-full flex items-center justify-between px-3.5 py-2.5 text-[13px] font-bold text-slate-800 text-left cursor-pointer rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40"
                  >
                    <span className="flex items-center gap-3">
                      <Compass className={`w-4 h-4 flex-shrink-0 ${isAboutActive ? "text-[#064E3B]" : "text-slate-400"}`} />
                      <span className={isAboutActive ? "text-[#064E3B]" : ""}>About</span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                        mobileExpanded === "about" ? "rotate-180 text-[#064E3B]" : ""
                      }`}
                    />
                  </button>
                  {mobileExpanded === "about" && (
                    <div className="px-2 pb-2 pt-1 space-y-0.5 border-t border-slate-100 bg-white rounded-b-xl">
                      {aboutLinks.map((item) => {
                        const Icon = item.icon;
                        const active = pathname === item.href;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                              active
                                ? "bg-emerald-50 text-[#064E3B] font-bold"
                                : "text-slate-700 hover:bg-slate-50"
                            }`}
                          >
                            <Icon className={`w-3.5 h-3.5 flex-shrink-0 ${active ? "text-[#064E3B]" : "text-slate-400"}`} />
                            <span className="truncate">{item.title}</span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Academics Accordion */}
                <div className={`rounded-xl border transition-colors ${
                  mobileExpanded === "academics" || isAcademicsActive
                    ? "border-emerald-200 bg-emerald-50/20"
                    : "border-slate-200/80 bg-white"
                }`}>
                  <button
                    type="button"
                    onClick={() => setMobileExpanded(mobileExpanded === "academics" ? null : "academics")}
                    className="w-full flex items-center justify-between px-3.5 py-2.5 text-[13px] font-bold text-slate-800 text-left cursor-pointer rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40"
                  >
                    <span className="flex items-center gap-3">
                      <GraduationCap className={`w-4 h-4 flex-shrink-0 ${isAcademicsActive ? "text-[#064E3B]" : "text-slate-400"}`} />
                      <span className={isAcademicsActive ? "text-[#064E3B]" : ""}>Academics</span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                        mobileExpanded === "academics" ? "rotate-180 text-[#064E3B]" : ""
                      }`}
                    />
                  </button>
                  {mobileExpanded === "academics" && (
                    <div className="px-2 pb-2 pt-1 space-y-1 border-t border-slate-100 bg-white rounded-b-xl">
                      {academicsLinks.map((item) => {
                        const Icon = item.icon;
                        const active = pathname === item.href;
                        return (
                          <div key={item.href}>
                            <Link
                              href={item.href}
                              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                                active
                                  ? "bg-emerald-50 text-[#064E3B] font-bold"
                                  : "text-slate-800 hover:bg-slate-50"
                              }`}
                            >
                              <Icon className={`w-3.5 h-3.5 flex-shrink-0 ${active ? "text-[#064E3B]" : "text-slate-400"}`} />
                              <span className="truncate">{item.title}</span>
                            </Link>
                            {"subItems" in item && Array.isArray(item.subItems) && (
                              <div className="ml-5 pl-3 border-l-2 border-emerald-100 space-y-0.5 my-1">
                                {item.subItems.map((sub) => {
                                  const SubIcon = sub.icon;
                                  const subActive = pathname === sub.href;
                                  return (
                                    <Link
                                      key={sub.href}
                                      href={sub.href}
                                      className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                                        subActive
                                          ? "bg-emerald-50 text-[#064E3B] font-bold"
                                          : "text-slate-600 hover:text-[#064E3B] hover:bg-emerald-50/50"
                                      }`}
                                    >
                                      <SubIcon className={`w-3 h-3 flex-shrink-0 ${subActive ? "text-[#064E3B]" : "text-emerald-600/70"}`} />
                                      <span>{sub.title}</span>
                                    </Link>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Campus Life Accordion */}
                <div className={`rounded-xl border transition-colors ${
                  mobileExpanded === "campus" || isCampusActive
                    ? "border-emerald-200 bg-emerald-50/20"
                    : "border-slate-200/80 bg-white"
                }`}>
                  <button
                    type="button"
                    onClick={() => setMobileExpanded(mobileExpanded === "campus" ? null : "campus")}
                    className="w-full flex items-center justify-between px-3.5 py-2.5 text-[13px] font-bold text-slate-800 text-left cursor-pointer rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40"
                  >
                    <span className="flex items-center gap-3">
                      <Building className={`w-4 h-4 flex-shrink-0 ${isCampusActive ? "text-[#064E3B]" : "text-slate-400"}`} />
                      <span className={isCampusActive ? "text-[#064E3B]" : ""}>Campus Life</span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                        mobileExpanded === "campus" ? "rotate-180 text-[#064E3B]" : ""
                      }`}
                    />
                  </button>
                  {mobileExpanded === "campus" && (
                    <div className="px-2 pb-2 pt-1 space-y-0.5 border-t border-slate-100 bg-white rounded-b-xl">
                      {campusLinks.map((item) => {
                        const Icon = item.icon;
                        const active = pathname === item.href;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                              active
                                ? "bg-emerald-50 text-[#064E3B] font-bold"
                                : "text-slate-700 hover:bg-slate-50"
                            }`}
                          >
                            <Icon className={`w-3.5 h-3.5 flex-shrink-0 ${active ? "text-[#064E3B]" : "text-slate-400"}`} />
                            <span className="truncate">{item.title}</span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Resources Accordion */}
                <div className={`rounded-xl border transition-colors ${
                  mobileExpanded === "resources" || isResourcesActive
                    ? "border-emerald-200 bg-emerald-50/20"
                    : "border-slate-200/80 bg-white"
                }`}>
                  <button
                    type="button"
                    onClick={() => setMobileExpanded(mobileExpanded === "resources" ? null : "resources")}
                    className="w-full flex items-center justify-between px-3.5 py-2.5 text-[13px] font-bold text-slate-800 text-left cursor-pointer rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40"
                  >
                    <span className="flex items-center gap-3">
                      <BookOpen className={`w-4 h-4 flex-shrink-0 ${isResourcesActive ? "text-[#064E3B]" : "text-slate-400"}`} />
                      <span className={isResourcesActive ? "text-[#064E3B]" : ""}>Resources</span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                        mobileExpanded === "resources" ? "rotate-180 text-[#064E3B]" : ""
                      }`}
                    />
                  </button>
                  {mobileExpanded === "resources" && (
                    <div className="px-2 pb-2 pt-1 space-y-0.5 border-t border-slate-100 bg-white rounded-b-xl">
                      {resourcesLinks.map((item) => {
                        const Icon = item.icon;
                        const active = pathname === item.href;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                              active
                                ? "bg-emerald-50 text-[#064E3B] font-bold"
                                : "text-slate-700 hover:bg-slate-50"
                            }`}
                          >
                            <Icon className={`w-3.5 h-3.5 flex-shrink-0 ${active ? "text-[#064E3B]" : "text-slate-400"}`} />
                            <span className="truncate">{item.title}</span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* News & Events */}
                <Link
                  href="/news-events"
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-bold text-[13px] transition-colors ${
                    pathname === "/news-events" ? "bg-[#064E3B] text-white shadow-xs" : "text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  <Bell className={`w-4 h-4 flex-shrink-0 ${pathname === "/news-events" ? "text-emerald-200" : "text-slate-400"}`} />
                  <span>News & Events</span>
                </Link>

                {/* Alumni */}
                <Link
                  href="/alumni"
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-bold text-[13px] transition-colors ${
                    pathname === "/alumni" ? "bg-[#064E3B] text-white shadow-xs" : "text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  <Sparkles className={`w-4 h-4 flex-shrink-0 ${pathname === "/alumni" ? "text-emerald-200" : "text-slate-400"}`} />
                  <span>Alumni Network</span>
                </Link>

                {/* Contact */}
                <Link
                  href="/contact"
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-bold text-[13px] transition-colors ${
                    pathname === "/contact" ? "bg-[#064E3B] text-white shadow-xs" : "text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  <Target className={`w-4 h-4 flex-shrink-0 ${pathname === "/contact" ? "text-emerald-200" : "text-slate-400"}`} />
                  <span>Contact Us</span>
                </Link>
              </nav>
            </div>

            {/* Mobile Footer CTAs */}
            <div className="px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] border-t border-slate-100 bg-slate-50/70 space-y-2 flex-shrink-0">
              <Link
                href="/portals"
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-bold text-xs bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 transition-colors"
              >
                <Lock className="w-3.5 h-3.5 text-[#064E3B]" />
                <span>Logins & Portals Hub</span>
              </Link>
              <Link
                href="/admissions"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-xs bg-[#064E3B] hover:bg-emerald-700 text-white shadow-md text-center transition-colors"
              >
                <span>Admissions 2026</span>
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
