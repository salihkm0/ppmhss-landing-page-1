"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Code2, Phone, MessageCircle, X } from "lucide-react";
import { SCHOOL_INFO } from "@/data/schoolData";
import { fetchPublicCollection } from "@/lib/api";

const DEFAULT_FOOTER_SETTINGS = {
  schoolCode: SCHOOL_INFO.schoolCode,
  address: SCHOOL_INFO.contact.address,
  contactEmail: SCHOOL_INFO.contact.email,
  contactPhoneHS: SCHOOL_INFO.contact.phoneHS,
  contactPhoneHSE: SCHOOL_INFO.contact.phoneHSE,
  footerTagline: "Learning with purpose. Growing together. Since 1976.",
  footerAbout:
    "P.P.M.H.S.S. Kottukkara is an educational institution established in 1976 under Nediyiruppu Muslim Educational Association. We remain committed to quality education, inclusive learning, and the development of responsible individuals.",
};

export default function Footer() {
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();
  const [settings, setSettings] = useState(DEFAULT_FOOTER_SETTINGS);
  const [devModalOpen, setDevModalOpen] = useState(false);

  useEffect(() => {
    fetchPublicCollection<Partial<typeof DEFAULT_FOOTER_SETTINGS>>(
      "/settings",
      DEFAULT_FOOTER_SETTINGS
    ).then((res) => {
      if (res) setSettings((prev) => ({ ...prev, ...res }));
    });
  }, []);

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="bg-white text-slate-600 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-8 sm:gap-10">
          {/* Left Identity Column */}
          <div className="col-span-2 lg:col-span-3 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full overflow-hidden border border-slate-200 bg-white flex-shrink-0">
                <Image
                  src="https://d3bhuj7cikhbqd.cloudfront.net/school-website-media/settings/1797238051080-2caba5199312.webp"
                  alt="P.P.M.H.S.S. Kottukkara Crest"
                  width={44}
                  height={44}
                  className="object-contain w-full h-full"
                />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 tracking-tight">
                  P.P.M.H.S.S. Kottukkara
                </h3>
                <p className="text-[11px] font-medium text-slate-500">
                  Estd. 1976 • School Code: {settings.schoolCode || SCHOOL_INFO.schoolCode}
                </p>
              </div>
            </div>

            <h4 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight leading-snug max-w-sm">
              {settings.footerTagline || DEFAULT_FOOTER_SETTINGS.footerTagline}
            </h4>

            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              {settings.footerAbout || DEFAULT_FOOTER_SETTINGS.footerAbout}
            </p>
          </div>

          {/* Explore Column */}
          <div className="col-span-1 lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Explore
            </h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li>
                <Link href="/about" className="hover:text-[#047835] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/academics" className="hover:text-[#047835] transition-colors">
                  Academics
                </Link>
              </li>
              <li>
                <Link href="/admissions" className="hover:text-[#047835] transition-colors">
                  Admissions
                </Link>
              </li>
              <li>
                <Link href="/campus-life" className="hover:text-[#047835] transition-colors">
                  Campus Life
                </Link>
              </li>
              <li>
                <Link href="/news-events" className="hover:text-[#047835] transition-colors">
                  News &amp; Events
                </Link>
              </li>
              <li>
                <Link href="/campus-life/achievements" className="hover:text-[#047835] transition-colors">
                  Achievements
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources & Institute Column */}
          <div className="col-span-1 lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Resources
            </h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li>
                <Link href="/institute/administration" className="hover:text-[#047835] transition-colors">
                  Administration &amp; PTA
                </Link>
              </li>
              <li>
                <Link href="/academics/calendar" className="hover:text-[#047835] transition-colors">
                  Academic Calendar
                </Link>
              </li>
              <li>
                <Link href="/resources/previous-papers" className="hover:text-[#047835] transition-colors">
                  Previous Papers
                </Link>
              </li>
              <li>
                <Link href="/resources/downloads" className="hover:text-[#047835] transition-colors">
                  Circulars &amp; Forms
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#047835] transition-colors">
                  Photo &amp; Video Gallery
                </Link>
              </li>
              <li>
                <Link href="/alumni" className="hover:text-[#047835] transition-colors">
                  Alumni Association
                </Link>
              </li>
            </ul>
          </div>

          {/* Get in Touch Column */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Get in Touch
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-1 gap-4 sm:gap-2 text-xs text-slate-600">
              <div className="space-y-2">
                <p className="leading-relaxed">
                  {settings.address || SCHOOL_INFO.contact.address}
                </p>
                <p className="break-all sm:break-normal">
                  <a
                    href={`mailto:${settings.contactEmail || SCHOOL_INFO.contact.email}`}
                    className="hover:text-[#047835] transition-colors"
                  >
                    {settings.contactEmail || SCHOOL_INFO.contact.email}
                  </a>
                </p>
              </div>
              <div className="space-y-1.5">
                <p>HS: {settings.contactPhoneHS || SCHOOL_INFO.contact.phoneHS}</p>
                <p>HSE: {settings.contactPhoneHSE || SCHOOL_INFO.contact.phoneHSE}</p>
              </div>
            </div>
          </div>

          {/* Right-Aligned Campus Map Column */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-3 flex flex-col space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Campus Location
              </h4>
              <a
                href="https://maps.google.com/?q=PPMHSS+Kottukkara+Kondotty+Malappuram"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-semibold text-[#047835] hover:underline"
              >
                Open in Maps →
              </a>
            </div>
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-xs h-52 sm:h-56 lg:h-full lg:min-h-[210px] w-full bg-slate-100">
              <iframe
                title="P.P.M.H.S.S. Kottukkara Campus Map"
                src="https://maps.google.com/maps?q=PPMHSS%20Kottukkara%20Kondotty%20Malappuram&t=&z=14&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Solid Green Bottom Bar */}
      <div className="bg-[#047835] text-white py-3.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <p>© {currentYear} P.P.M.H.S.S. Kottukkara. All rights reserved.</p>
          <button
            type="button"
            onClick={() => setDevModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 text-white font-medium transition-colors cursor-pointer"
          >
            <Code2 className="w-3.5 h-3.5 text-emerald-200" />
            <span>Meet the Developer</span>
          </button>
        </div>
      </div>

      {/* Meet the Developer Modal */}
      {devModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setDevModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Meet the Developer"
          >
            <div className="bg-gradient-to-br from-[#064E3B] to-[#047835] px-5 py-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
                  <Code2 className="w-5 h-5 text-emerald-200" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-emerald-200 font-semibold">
                    Meet the Developer
                  </p>
                  <h3 className="text-sm font-bold leading-tight">
                    Muhammed Salih Km
                  </h3>
                  <p className="text-[11px] text-emerald-100">
                    Software Engineer
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDevModalOpen(false)}
                aria-label="Close"
                className="p-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <p className="text-xs text-slate-600 leading-relaxed">
                Need website updates, technical support, or a custom web solution? Reach out directly using the options below.
              </p>

              <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2.5 flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Phone / WhatsApp
                </span>
                <span className="text-sm font-bold text-slate-900">
                  +91 81570 24638
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href="tel:+918157024638"
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#064E3B]" />
                  <span>Call Now</span>
                </a>
                <a
                  href={`https://wa.me/918157024638?text=${encodeURIComponent(
                    "Hello! I visited the P.P.M.H.S.S. Kottukkara website and would like to connect with the developer."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-bold shadow-xs transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
