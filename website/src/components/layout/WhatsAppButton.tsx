"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api";
const DEFAULT_WHATSAPP_NUMBER = "914832711374";

function formatWhatsappDigits(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return DEFAULT_WHATSAPP_NUMBER;
  // Prepend India country code 91 if a 10-digit local mobile number is entered
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export default function WhatsAppButton() {
  const pathname = usePathname();
  const [phoneDigits, setPhoneDigits] = useState(DEFAULT_WHATSAPP_NUMBER);

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE}/settings`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        const candidate = data.whatsappNumber || data.contactPhoneHS || "";
        if (candidate) {
          setPhoneDigits(formatWhatsappDigits(String(candidate)));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const href = `https://wa.me/${phoneDigits}?text=${encodeURIComponent(
    "Hello P.P.M.H.S.S. Kottukkara! I would like to inquire about..."
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with P.P.M.H.S.S. Kottukkara on WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 group flex items-center gap-2.5 focus:outline-none"
    >
      <span className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-full bg-slate-900/90 text-white text-xs font-semibold shadow-lg opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap">
        Chat on WhatsApp
      </span>

      <span className="relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-[0_8px_24px_rgba(37,211,102,0.4)] hover:shadow-[0_12px_28px_rgba(37,211,102,0.55)] hover:scale-105 active:scale-95 transition-all duration-200 ring-4 ring-white/90">
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          className="w-6 h-6 sm:w-7 sm:h-7"
          aria-hidden="true"
        >
          <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.352.616 4.647 1.787 6.672L2.667 29.333l6.827-1.76A13.28 13.28 0 0 0 16.004 29.333C23.368 29.333 29.34 23.36 29.34 16S23.368 2.667 16.004 2.667zm7.779 18.893c-.325.915-1.912 1.749-2.648 1.856-.672.099-1.525.141-2.464-.157-.568-.181-1.296-.421-2.232-.824-3.925-1.693-6.488-5.645-6.685-5.907-.197-.261-1.595-2.123-1.595-4.048 0-1.925 1.008-2.872 1.365-3.264.357-.392.781-.491 1.043-.491.261 0 .523.003.752.013.24.011.563-.091.88.672.325.784 1.109 2.709 1.205 2.904.096.197.16.427.032.688-.128.261-.192.424-.389.653-.197.229-.413.512-.592.688-.197.195-.403.408-.173.803.229.392 1.019 1.683 2.189 2.725 1.504 1.341 2.771 1.757 3.165 1.955.392.197.621.163.851-.099.229-.261.981-1.144 1.243-1.536.261-.392.523-.328.88-.197.357.131 2.277 1.075 2.669 1.269.392.197.653.293.749.456.096.163.096.944-.229 1.859z" />
        </svg>
      </span>
    </a>
  );
}
