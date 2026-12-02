"use client";

import React from "react";
import { usePathname } from "next/navigation";
import CampusScrollSequence, {
  type CampusScrollSequenceProps,
} from "@/components/home/CampusScrollSequence";

function getSequenceConfig(pathname: string): CampusScrollSequenceProps {
  if (pathname.startsWith("/academics")) {
    return {
      folder: "/frames-labs",
      totalFrames: 60,
      heightClass: "h-[190vh] sm:h-[240vh]",
      topLabel: "Academic Innovation",
      ctaText: "Apply for 2026 Admissions",
      ctaHref: "/admissions",
      stages: [
        {
          badge: "DHSE & KBPE Accredited",
          titlePrefix: "Hands-On ",
          titleHighlight: "Scientific Inquiry",
          subtitle: "Modern Physics, Chemistry, Biology, and Computer Science laboratories.",
        },
        {
          badge: "Integrated Coaching",
          titlePrefix: "NEET, JEE & ",
          titleHighlight: "CA Mentorship",
          subtitle: "Dedicated faculty mentoring every scholar toward top national universities.",
        },
        {
          badge: "Classes 8 to 12",
          titlePrefix: "Excellence in ",
          titleHighlight: "Every Stream",
          subtitle: "Science, Computer Science, Commerce & Humanities under one roof.",
        },
      ],
    };
  }

  if (pathname.startsWith("/resources") || pathname.startsWith("/about") || pathname.startsWith("/institute")) {
    return {
      folder: "/frames-library",
      totalFrames: 60,
      heightClass: "h-[190vh] sm:h-[240vh]",
      topLabel: "Knowledge & Heritage",
      ctaText: "Explore Study Downloads",
      ctaHref: "/resources/downloads",
      stages: [
        {
          badge: "15,000+ Volumes",
          titlePrefix: "Central Library & ",
          titleHighlight: "Archives",
          subtitle: "A quiet sanctuary of literature, academic journals, and exam resources.",
        },
        {
          badge: "Golden Jubilee 1976–2026",
          titlePrefix: "50 Years of ",
          titleHighlight: "Al-Ilmu Noor",
          subtitle: "Empowering generations in Malappuram with value-grounded education.",
        },
        {
          badge: "Open Academic Access",
          titlePrefix: "Previous Papers & ",
          titleHighlight: "Question Banks",
          subtitle: "Curated study materials supporting every High School & HSE scholar.",
        },
      ],
    };
  }

  return {
    folder: "/frames",
    totalFrames: 90,
    heightClass: "h-[190vh] sm:h-[240vh]",
    topLabel: "Campus Experience",
    ctaText: "Contact School Office",
    ctaHref: "/contact",
    stages: [
      {
        badge: "4.5-Acre Green Campus",
        titlePrefix: "Life at ",
        titleHighlight: "Kottukkara",
        subtitle: "Scroll through our smart classrooms, auditorium, and vibrant student community.",
      },
      {
        badge: "NCC • NSS • SPC • Kalolsavam",
        titlePrefix: "Culture, Sports & ",
        titleHighlight: "Leadership",
        subtitle: "Holistic growth beyond textbooks with state-level arts and athletic laurels.",
      },
      {
        badge: "P.P.M.H.S.S. Kottukkara",
        titlePrefix: "Be Part of ",
        titleHighlight: "Our Story",
        subtitle: "Over 4,500 scholars learning together in harmony and excellence.",
      },
    ],
  };
}

export default function PageScrollShowcase() {
  const pathname = usePathname();

  // HomePage already renders CampusScrollSequence in its main flow
  if (pathname === "/") {
    return null;
  }

  const config = getSequenceConfig(pathname);
  return <CampusScrollSequence key={config.folder} {...config} />;
}

