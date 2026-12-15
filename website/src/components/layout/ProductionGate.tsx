"use client";

import React from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";

interface ProductionGateProps {
  enabled: boolean;
  children: React.ReactNode;
}

export default function ProductionGate({
  enabled,
  children,
}: ProductionGateProps) {
  const pathname = usePathname();

  // Only show the Launching Soon screen when enabled, and always keep /admin accessible
  if (!enabled || pathname?.startsWith("/admin")) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      {/* Minimal Institutional Header */}
      <header className="w-full pt-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-full border border-slate-200/80 bg-white/95 shadow-[0_8px_30px_rgb(0,0,0,0.05)] px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full p-0.5 bg-slate-100 border border-slate-300/80 flex-shrink-0">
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
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm sm:text-lg font-black tracking-tight text-[#064E3B] leading-none truncate">
                    P.P.M.H.S.S.
                  </span>
                  <span className="hidden sm:inline-flex text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                    Estd. 1976
                  </span>
                </div>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider truncate">
                  Kottukkara
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#064E3B] text-[11px] sm:text-xs font-bold whitespace-nowrap">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#047835] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#047835]" />
              </span>
              <span>Launching Soon</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content — Matching Home Editorial & Hero Theme */}
      <main className="flex-1 py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          {/* Contained Hero Banner */}
          <div className="relative w-full h-[320px] sm:h-[400px] lg:h-[440px] rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-900 shadow-lg">
            <Image
              src="https://d3bhuj7cikhbqd.cloudfront.net/school-website-media/settings/1797356607834-0fe1818c415e.webp"
              alt="P.P.M.H.S.S. Kottukkara Campus"
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-slate-950/25 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-10 lg:p-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="max-w-2xl space-y-2.5 sm:space-y-3">
                <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
                  Golden Jubilee 1976–2026 • Official Digital Campus
                </p>
                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.14]">
                  Our New Website
                  <br />
                  Is Launching Soon.
                </h1>
              </div>

              <div className="inline-flex items-center gap-2 self-start sm:self-end px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-xs font-semibold">
                <Clock className="w-3.5 h-3.5 text-emerald-300" />
                <span>Awaiting Official Inauguration</span>
              </div>
            </div>
          </div>

          {/* Editorial Notice */}
          <div className="max-w-3xl">
            <h2 className="text-xl sm:text-3xl font-bold tracking-tight text-slate-900 leading-snug">
              <span className="text-[#047835]">
                Preparing our new digital experience for students, parents, and alumni.
              </span>
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Panakkad Pookoyathangal Memorial Higher Secondary School, Kottukkara is
              finalizing its new official web portal ahead of the formal inauguration
              ceremony. Thank you for your patience.
            </p>
          </div>

          {/* Contact & Campus Strip (Matches Home Announcements Container) */}
          <div className="rounded-2xl bg-[#f1f8f5] border border-emerald-900/10 p-5 sm:p-7 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-emerald-900/10">
              <p className="text-xs font-bold uppercase tracking-wider text-[#064E3B]">
                For Admissions &amp; Official Inquiries
              </p>
              <span className="text-xs font-medium text-slate-500">
                School Code: 18083 • KBPE &amp; DHSE Kerala
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-xl bg-white border border-slate-200/80 p-4 space-y-1.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#047835]" />
                  School Office
                </p>
                <p className="text-sm font-bold text-slate-900">
                  HS: +91 483 2711374
                </p>
                <p className="text-sm font-bold text-slate-900">
                  HSE: +91 483 2714174
                </p>
              </div>

              <div className="rounded-xl bg-white border border-slate-200/80 p-4 space-y-1.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#047835]" />
                  Email &amp; WhatsApp
                </p>
                <p className="text-sm font-bold text-slate-900">
                  <a
                    href="mailto:ppmhss@gmail.com"
                    className="hover:text-[#047835] transition-colors"
                  >
                    ppmhss@gmail.com
                  </a>
                </p>
                <a
                  href="https://wa.me/914832711374"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#047835] hover:underline"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Message on WhatsApp →</span>
                </a>
              </div>

              <div className="rounded-xl bg-white border border-slate-200/80 p-4 space-y-1.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#047835]" />
                  Campus Address
                </p>
                <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed">
                  Kottukkara, Kondotty, Malappuram District, Kerala – 673638, India
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Solid Green Bottom Bar — Matches Footer */}
      <footer className="bg-[#047835] text-white py-3.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <p>© {new Date().getFullYear()} P.P.M.H.S.S. Kottukkara. All rights reserved.</p>
          <p className="text-emerald-100 font-medium">
            Nediyiruppu Muslim Educational Association
          </p>
        </div>
      </footer>
    </div>
  );
}
