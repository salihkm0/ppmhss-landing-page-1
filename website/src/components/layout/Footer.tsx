"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Left Identity Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full overflow-hidden border border-slate-200 bg-white flex-shrink-0">
                <Image
                  src="/images/school-logo.jpg"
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
          <div className="lg:col-span-2 space-y-3">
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
          <div className="lg:col-span-2 space-y-3">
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
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Get in Touch
            </h4>
            <div className="space-y-2 text-xs text-slate-600">
              <p className="leading-relaxed">
                {settings.address || SCHOOL_INFO.contact.address}
              </p>
              <p>
                <a
                  href={`mailto:${settings.contactEmail || SCHOOL_INFO.contact.email}`}
                  className="hover:text-[#047835] transition-colors"
                >
                  {settings.contactEmail || SCHOOL_INFO.contact.email}
                </a>
              </p>
              <p>HS: {settings.contactPhoneHS || SCHOOL_INFO.contact.phoneHS}</p>
              <p>HSE: {settings.contactPhoneHSE || SCHOOL_INFO.contact.phoneHSE}</p>
            </div>

            <div className="pt-1 rounded-lg overflow-hidden border border-slate-200 h-24 w-full bg-slate-100">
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
          <p className="text-emerald-100 font-medium">P.P.M.H.S.S. Kottukkara</p>
        </div>
      </div>
    </footer>
  );
}
