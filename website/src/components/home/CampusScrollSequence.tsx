"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import { ArrowRight, Sparkles, ChevronDown } from "lucide-react";

export interface ScrollStage {
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  subtitle: string;
}

export interface CampusScrollSequenceProps {
  folder?: string;
  totalFrames?: number;
  heightClass?: string;
  topLabel?: string;
  stages?: [ScrollStage, ScrollStage, ScrollStage];
  ctaText?: string;
  ctaHref?: string;
}

const DEFAULT_STAGES: [ScrollStage, ScrollStage, ScrollStage] = [
  {
    badge: "Golden Jubilee • 1976–2026",
    titlePrefix: "Step Inside ",
    titleHighlight: "P.P.M.H.S.S.",
    subtitle: "Scroll down to scrub through our living campus sequence frame by frame.",
  },
  {
    badge: "71+ Smart Classrooms",
    titlePrefix: "Built for ",
    titleHighlight: "Active Discovery",
    subtitle: "Interactive digital panels, modern science laboratories, and collaborative learning spaces.",
  },
  {
    badge: "4,500+ Scholars • Classes 8 to 12",
    titlePrefix: "Shaping ",
    titleHighlight: "Tomorrow's Leaders",
    subtitle: "Join one of Malappuram's premier educational institutions for 2026–27.",
  },
];

function getFramePath(folder: string, index: number): string {
  const frameNumber = String(index + 1).padStart(3, "0");
  return `${folder}/frame_${frameNumber}.jpg`;
}

export default function CampusScrollSequence({
  folder = "/frames",
  totalFrames = 90,
  heightClass = "h-[240vh] sm:h-[340vh]",
  topLabel = "Interactive Campus Tour",
  stages = DEFAULT_STAGES,
  ctaText = "Explore Admissions 2026",
  ctaHref = "/admissions",
}: CampusScrollSequenceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const currentFrameRef = useRef(0);

  const [loadedCount, setLoadedCount] = useState(0);
  const [activeFrameDisplay, setActiveFrameDisplay] = useState(1);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Scroll-linked story text animations
  const stage1Opacity = useTransform(scrollYProgress, [0, 0.18, 0.28], [1, 1, 0]);
  const stage1Y = useTransform(scrollYProgress, [0, 0.28], [0, -30]);

  const stage2Opacity = useTransform(
    scrollYProgress,
    [0.28, 0.38, 0.58, 0.68],
    [0, 1, 1, 0]
  );
  const stage2Y = useTransform(scrollYProgress, [0.28, 0.38, 0.68], [30, 0, -30]);

  const stage3Opacity = useTransform(scrollYProgress, [0.68, 0.78, 1], [0, 1, 1]);
  const stage3Y = useTransform(scrollYProgress, [0.68, 0.78], [30, 0]);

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
    setLoadedCount(0);
    setActiveFrameDisplay(1);

    for (let i = 0; i < totalFrames; i++) {
      const img = new window.Image();
      img.src = getFramePath(folder, i);
      img.onload = () => {
        if (isCancelled) return;
        imagesRef.current[i] = img;
        setLoadedCount((prev) => prev + 1);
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

  const loadPercent = Math.min(100, Math.round((loadedCount / totalFrames) * 100));

  return (
    <section
      ref={containerRef}
      className={`relative ${heightClass} bg-slate-950 text-white`}
    >
      {/* Sticky Full-Viewport Canvas Stage */}
      <div className="sticky top-0 h-dvh w-full overflow-hidden flex items-center justify-center">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Deep Emerald & Slate Cinematic Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-[#031d16]/45 to-slate-950/75 pointer-events-none" />

        {/* Top Bar Indicator */}
        <div className="absolute top-20 sm:top-24 left-4 right-4 sm:left-8 sm:right-8 z-20 flex items-center justify-between gap-2 pointer-events-none">
          <span className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-slate-950/70 backdrop-blur-md border border-emerald-400/30 text-emerald-300 text-[10px] sm:text-xs font-bold uppercase tracking-wider truncate">
            <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-300 flex-shrink-0" />
            <span className="truncate">{topLabel}</span>
          </span>
        </div>

        {/* Stage 1 Overlay */}
        <motion.div
          style={{ opacity: stage1Opacity, y: stage1Y }}
          className="relative z-10 max-w-3xl mx-auto px-5 sm:px-6 text-center pointer-events-none"
        >
          <span className="inline-block px-3 py-1 sm:px-3.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] sm:text-xs font-bold uppercase tracking-widest mb-3 sm:mb-4 backdrop-blur-md">
            {stages[0].badge}
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white drop-shadow-lg leading-tight">
            {stages[0].titlePrefix}
            <span className="text-emerald-400">{stages[0].titleHighlight}</span>
          </h2>
          <p className="text-xs sm:text-base md:text-lg text-slate-200 mt-2.5 sm:mt-3 max-w-xl mx-auto leading-relaxed">
            {stages[0].subtitle}
          </p>
          <div className="mt-5 sm:mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 animate-bounce">
            <span>Keep Scrolling</span>
            <ChevronDown className="w-4 h-4" />
          </div>
        </motion.div>

        {/* Stage 2 Overlay */}
        <motion.div
          style={{ opacity: stage2Opacity, y: stage2Y }}
          className="absolute z-10 max-w-3xl mx-auto px-5 sm:px-6 text-center pointer-events-none"
        >
          <span className="inline-block px-3 py-1 sm:px-3.5 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-300 text-[11px] sm:text-xs font-bold uppercase tracking-widest mb-3 sm:mb-4 backdrop-blur-md">
            {stages[1].badge}
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white drop-shadow-lg leading-tight">
            {stages[1].titlePrefix}
            <span className="text-emerald-400">{stages[1].titleHighlight}</span>
          </h2>
          <p className="text-xs sm:text-base md:text-lg text-slate-200 mt-2.5 sm:mt-3 max-w-xl mx-auto leading-relaxed">
            {stages[1].subtitle}
          </p>
        </motion.div>

        {/* Stage 3 Overlay */}
        <motion.div
          style={{ opacity: stage3Opacity, y: stage3Y }}
          className="absolute z-10 max-w-3xl mx-auto px-5 sm:px-6 text-center"
        >
          <span className="inline-block px-3 py-1 sm:px-3.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] sm:text-xs font-bold uppercase tracking-widest mb-3 sm:mb-4 backdrop-blur-md">
            {stages[2].badge}
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white drop-shadow-lg leading-tight">
            {stages[2].titlePrefix}
            <span className="text-emerald-400">{stages[2].titleHighlight}</span>
          </h2>
          <p className="text-xs sm:text-base md:text-lg text-slate-200 mt-2.5 sm:mt-3 max-w-xl mx-auto leading-relaxed">
            {stages[2].subtitle}
          </p>
          <div className="mt-5 sm:mt-6">
            <Link
              href={ctaHref}
              className="inline-flex items-center gap-2 px-6 py-3 sm:px-7 sm:py-3.5 rounded-full text-xs sm:text-sm font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl shadow-emerald-950/60 border border-emerald-400/40 transition-all hover:scale-105"
            >
              <span>{ctaText}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

        {/* Bottom Scroll Scrub Progress Bar */}
        <div className="absolute bottom-6 left-6 right-6 sm:left-12 sm:right-12 z-20 pointer-events-none">
          <div className="h-1.5 w-full bg-white/15 rounded-full overflow-hidden backdrop-blur-md">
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
