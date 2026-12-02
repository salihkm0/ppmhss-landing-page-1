"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import { ChevronRight, Sparkles, ChevronDown } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  title: string;
  highlightedText?: string;
  subtitle: string;
  badge?: string;
  breadcrumbs: BreadcrumbItem[];
  bgImage?: string;
  folder?: string;
  totalFrames?: number;
}

function resolveSequenceForPath(
  pathname: string,
  customFolder?: string,
  customTotal?: number
): { folder: string; totalFrames: number } {
  if (customFolder) {
    return { folder: customFolder, totalFrames: customTotal ?? 60 };
  }
  if (pathname.startsWith("/academics")) {
    return { folder: "/frames-labs", totalFrames: 60 };
  }
  if (
    pathname.startsWith("/resources") ||
    pathname.startsWith("/about") ||
    pathname.startsWith("/institute")
  ) {
    return { folder: "/frames-library", totalFrames: 60 };
  }
  return { folder: "/frames", totalFrames: 90 };
}

function getFramePath(folder: string, index: number): string {
  const frameNumber = String(index + 1).padStart(3, "0");
  return `${folder}/frame_${frameNumber}.jpg`;
}

export default function PageHero({
  title,
  highlightedText,
  subtitle,
  badge = "Golden Jubilee 1976–2026",
  breadcrumbs,
  folder: customFolder,
  totalFrames: customTotal,
}: PageHeroProps) {
  const pathname = usePathname();
  const { folder, totalFrames } = resolveSequenceForPath(
    pathname,
    customFolder,
    customTotal
  );

  const containerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const currentFrameRef = useRef(0);

  const [activeFrameDisplay, setActiveFrameDisplay] = useState(1);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const contentOpacity = useTransform(scrollYProgress, [0, 0.55, 0.8], [1, 1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.8], [0, -30]);
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const drawFrame = useCallback(
    (frameIndex: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      let img = imagesRef.current[frameIndex];
      if (!img || !img.complete || img.naturalWidth === 0) {
        for (let offset = 1; offset < totalFrames; offset++) {
          const prev = imagesRef.current[frameIndex - offset];
          if (prev && prev.complete && prev.naturalWidth > 0) {
            img = prev;
            break;
          }
          const next = imagesRef.current[frameIndex + offset];
          if (next && next.complete && next.naturalWidth > 0) {
            img = next;
            break;
          }
        }
      }
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;

      const scale = Math.max(cw / iw, ch / ih);
      const drawW = iw * scale;
      const drawH = ih * scale;
      const offsetX = (cw - drawW) / 2;
      const offsetY = (ch - drawH) / 2;

      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    },
    [totalFrames]
  );

  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      drawFrame(currentFrameRef.current);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [drawFrame]);

  useEffect(() => {
    let isCancelled = false;
    imagesRef.current = new Array(totalFrames).fill(null);
    currentFrameRef.current = 0;
    setActiveFrameDisplay(1);

    for (let i = 0; i < totalFrames; i++) {
      const img = new window.Image();
      img.src = getFramePath(folder, i);
      img.onload = () => {
        if (isCancelled) return;
        imagesRef.current[i] = img;
        if (i === 0 || i === currentFrameRef.current) {
          requestAnimationFrame(() => drawFrame(currentFrameRef.current));
        }
      };
    }

    return () => {
      isCancelled = true;
    };
  }, [folder, totalFrames, drawFrame]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const targetIndex = Math.min(
      totalFrames - 1,
      Math.max(0, Math.floor(latest * (totalFrames - 1)))
    );

    if (targetIndex !== currentFrameRef.current) {
      currentFrameRef.current = targetIndex;
      setActiveFrameDisplay(targetIndex + 1);
      requestAnimationFrame(() => drawFrame(targetIndex));
    }
  });

  return (
    <section
      ref={containerRef}
      className="relative h-[165vh] sm:h-[200vh] bg-slate-950 text-white"
    >
      {/* Sticky Full-Viewport Canvas Hero Stage */}
      <div className="sticky top-0 h-dvh w-full flex flex-col justify-center overflow-hidden">
        {/* Scroll-Scrubbed Canvas Background */}
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#021812] via-[#043324] to-[#01140e]">
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#021812] via-[#043324]/75 to-[#021812]/70" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.22),transparent_70%)]" />
        </div>

        <motion.div
          style={{ opacity: contentOpacity, y: contentY }}
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-12 sm:pt-16"
        >
          <div className="max-w-3xl space-y-3 sm:space-y-4">
            {/* Breadcrumbs */}
            <nav className="flex items-center flex-wrap gap-2 text-xs text-slate-300 mb-1">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={idx}>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="hover:text-white transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-amber-300 font-semibold">
                      {crumb.label}
                    </span>
                  )}
                </React.Fragment>
              ))}
            </nav>

            {badge && (
              <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 rounded-full bg-white/10 backdrop-blur-md text-amber-300 border border-white/20 text-[11px] sm:text-xs font-semibold shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                {badge}
              </div>
            )}

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              {title}{" "}
              {highlightedText && (
                <span className="text-emerald-400">{highlightedText}</span>
              )}
            </h1>

            <p className="text-sm sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              {subtitle}
            </p>

            <div className="pt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 animate-bounce">
              <span>Scroll to Explore</span>
              <ChevronDown className="w-4 h-4" />
            </div>
          </div>
        </motion.div>

        {/* Bottom Scrub Progress Indicator */}
        <div className="absolute bottom-4 left-4 right-4 sm:left-8 sm:right-8 z-20 pointer-events-none">
          <div className="h-1 w-full bg-white/15 rounded-full overflow-hidden backdrop-blur-md">
            <motion.div
              style={{ width: progressWidth }}
              className="h-full bg-gradient-to-r from-emerald-400 to-amber-300 rounded-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
