"use client";

import React from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Phone, Mail, MapPin, Sparkles, Clock } from "lucide-react";

interface ProductionGateProps {
  isProduction: boolean;
  children: React.ReactNode;
}

export default function ProductionGate({
  isProduction,
  children,
}: ProductionGateProps) {
  const pathname = usePathname();

  // Always allow normal site in development, and always keep /admin accessible
  if (!isProduction || pathname?.startsWith("/admin")) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#022c22] via-[#064E3B] to-[#047835] text-white flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Subtle ambient background glow */}
      <div className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-emerald-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-amber-400/10 blur-3xl" />

      <div className="relative z-10 w-full max-w-2xl">
        <div className="rounded-3xl bg-white/95 backdrop-blur-xl text-slate-800 shadow-[0_30px_80px_rgba(0,0,0,0.35)] border border-white/40 p-6 sm:p-10 text-center space-y-6">
          {/* School Crest */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full p-1 bg-emerald-50 border-2 border-emerald-200 shadow-md">
              <div className="w-full h-full rounded-full overflow-hidden bg-white flex items-center justify-center">
                <Image
                  src="/images/school-logo.jpg"
                  alt="P.P.M.H.S.S. Kottukkara Crest"
                  width={96}
                  height={96}
                  priority
                  className="object-contain w-full h-full rounded-full"
                />
              </div>
            </div>

            <div>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-[#064E3B]">
                P.P.M.H.S.S. Kottukkara
              </h1>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mt-0.5">
                Estd. 1976 • Golden Jubilee (1976–2026)
              </p>
            </div>
          </div>

          {/* Status Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold tracking-wide uppercase">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-600" />
            </span>
            <span>Website Under Development</span>
          </div>

          {/* Main Message */}
          <div className="space-y-3 max-w-lg mx-auto">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Launching Soon Ahead of{" "}
              <span className="text-[#047835]">Official Inauguration</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We are crafting the new official digital portal for Panakkad
              Pookoyathangal Memorial Higher Secondary School. Our full website
              will be live shortly following the inauguration ceremony.
            </p>
          </div>

          {/* Milestone Strip */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs font-semibold text-emerald-900">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-100">
              <Sparkles className="w-3.5 h-3.5 text-[#047835]" />
              50 Years of Excellence
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-100">
              <Clock className="w-3.5 h-3.5 text-[#047835]" />
              Inauguration Preview Pending
            </span>
          </div>

          {/* School Contact Info */}
          <div className="pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left text-xs">
            <div className="rounded-2xl bg-slate-50 border border-slate-200/70 p-3.5 space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#047835]" />
                School Office
              </p>
              <p className="font-semibold text-slate-800">
                HS: +91 483 2711374
              </p>
              <p className="font-semibold text-slate-800">
                HSE: +91 483 2714174
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 border border-slate-200/70 p-3.5 space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#047835]" />
                Official Contact
              </p>
              <p className="font-semibold text-slate-800">ppmhss@gmail.com</p>
              <p className="text-slate-600 flex items-start gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0 mt-0.5" />
                <span>Kottukkara, Kondotty, Malappuram – 673638</span>
              </p>
            </div>
          </div>
        </div>

        <p className="text-center text-[11px] text-emerald-100/80 font-medium mt-5">
          © {new Date().getFullYear()} P.P.M.H.S.S. Kottukkara • Nediyiruppu
          Muslim Educational Association
        </p>
      </div>
    </div>
  );
}
