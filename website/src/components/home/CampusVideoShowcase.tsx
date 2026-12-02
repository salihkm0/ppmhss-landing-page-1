"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Play, Pause, Volume2, VolumeX, Film, Sparkles } from "lucide-react";
import AccentDivider from "@/components/ui/AccentDivider";

interface VideoFrame {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  videoUrl: string;
  posterUrl: string;
}

const CAMPUS_VIDEOS: VideoFrame[] = [
  {
    id: "campus-classrooms",
    tag: "01 • Campus Life",
    title: "Smart Classrooms & Learning Spaces",
    subtitle: "71+ digitally equipped divisions fostering interactive learning.",
    videoUrl: "https://assets.mixkit.co/videos/35954/35954-720.mp4",
    posterUrl: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "science-labs",
    tag: "02 • Innovation",
    title: "Modern Science & Research Labs",
    subtitle: "Dedicated Physics, Chemistry & Biology wings for hands-on discovery.",
    videoUrl: "https://assets.mixkit.co/videos/46747/46747-720.mp4",
    posterUrl: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "central-library",
    tag: "03 • Knowledge Hub",
    title: "Central Library & Reading Hall",
    subtitle: "Over 15,000 volumes supporting academic excellence and inquiry.",
    videoUrl: "https://assets.mixkit.co/videos/48574/48574-720.mp4",
    posterUrl: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function CampusVideoShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isInView, setIsInView] = useState(false);

  const activeVideo = CAMPUS_VIDEOS[activeIndex];

  // Scroll-driven cinematic scale & border-radius animation
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const frameScale = useTransform(scrollYProgress, [0, 0.85, 1], [0.88, 0.99, 1]);
  const frameRadius = useTransform(scrollYProgress, [0, 1], [36, 24]);
  const frameY = useTransform(scrollYProgress, [0, 1], [40, 0]);
  const frameOpacity = useTransform(scrollYProgress, [0, 0.3, 1], [0.65, 1, 1]);

  // Auto-play when scrolled into view, pause when scrolled away
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isInView && isPlaying) {
      video.play().catch(() => {
        // Ignore autoplay restriction errors if browser blocks unmuted playback
      });
    } else {
      video.pause();
    }
  }, [isInView, isPlaying, activeIndex]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleSelectVideo = (idx: number) => {
    setActiveIndex(idx);
    setIsPlaying(true);
  };

  return (
    <section
      ref={sectionRef}
      className="py-20 sm:py-24 bg-slate-950 text-white relative overflow-hidden"
    >
      {/* Ambient Emerald Glow */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.16),transparent_65%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-3">
              <Film className="w-3.5 h-3.5" />
              Campus in Motion
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              Experience Our Campus
            </h2>
            <AccentDivider />
          </div>
          <p className="text-xs sm:text-sm text-slate-300 max-w-md leading-relaxed">
            Scroll through our living campus — smart classrooms, research laboratories, and vibrant student spaces.
          </p>
        </div>

        {/* Scroll-Driven Expanding Main Video Frame */}
        <motion.div
          style={{
            scale: frameScale,
            borderRadius: frameRadius,
            y: frameY,
            opacity: frameOpacity,
          }}
          className="relative w-full aspect-[16/9] max-h-[580px] overflow-hidden border border-white/15 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.7)] bg-slate-900 will-change-transform group"
        >
          <video
            ref={videoRef}
            key={activeVideo.videoUrl}
            src={activeVideo.videoUrl}
            poster={activeVideo.posterUrl}
            muted={isMuted}
            loop
            playsInline
            preload="metadata"
            className="w-full h-full object-cover"
          />

          {/* Cinematic Gradient Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-slate-950/30 pointer-events-none" />

          {/* Top Floating Status Pill */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/70 backdrop-blur-md border border-white/15 text-xs font-semibold text-emerald-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {activeVideo.tag}
            </span>

            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white/90">
              <Sparkles className="w-3 h-3 text-amber-300" />
              Auto-plays on scroll
            </span>
          </div>

          {/* Bottom Info & Controls */}
          <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-xl">
              <h3 className="text-lg sm:text-2xl font-extrabold text-white tracking-tight">
                {activeVideo.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 mt-1">
                {activeVideo.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-2.5 self-start sm:self-auto">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause video" : "Play video"}
                className="w-10 h-10 rounded-full bg-white/15 hover:bg-emerald-600 backdrop-blur-md border border-white/25 text-white flex items-center justify-center transition-all cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4 ml-0.5" />
                )}
              </button>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute video" : "Mute video"}
                className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 text-white flex items-center justify-center transition-all cursor-pointer"
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Selectable Campus Video Frames Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          {CAMPUS_VIDEOS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectVideo(idx)}
                className={`group text-left p-3.5 rounded-2xl border transition-all duration-300 flex items-center gap-3.5 cursor-pointer ${
                  isActive
                    ? "bg-emerald-950/70 border-emerald-400/70 shadow-lg shadow-emerald-950/50"
                    : "bg-white/5 hover:bg-white/10 border-white/10 hover:border-white/25"
                }`}
              >
                <div className="relative w-20 h-14 rounded-xl overflow-hidden bg-slate-900 flex-shrink-0 border border-white/10">
                  <video
                    src={item.videoUrl}
                    poster={item.posterUrl}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-950/30">
                    <Play
                      className={`w-4 h-4 ${
                        isActive ? "text-emerald-300" : "text-white/90"
                      }`}
                    />
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider block ${
                      isActive ? "text-emerald-300" : "text-slate-400"
                    }`}
                  >
                    {item.tag}
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-white truncate mt-0.5">
                    {item.title}
                  </h4>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

