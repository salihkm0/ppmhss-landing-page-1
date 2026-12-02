"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { X, ArrowRight, Sparkles } from "lucide-react";
import AccentDivider from "@/components/ui/AccentDivider";
import { LEADERSHIP_MESSAGES, LeadershipMessage } from "@/data/schoolData";
import { fetchPublicCollection } from "@/lib/api";
import { StaggerContainer, StaggerItem, ScrollReveal } from "@/components/ui/ScrollReveal";

export default function LeadershipSection() {
  const [activeLeader, setActiveLeader] = useState<LeadershipMessage | null>(null);
  const [leaders, setLeaders] = useState<LeadershipMessage[]>(LEADERSHIP_MESSAGES);

  useEffect(() => {
    fetchPublicCollection<LeadershipMessage[]>("/leadership", LEADERSHIP_MESSAGES).then(
      (data) => setLeaders(data)
    );
  }, []);

  return (
    <section className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-[#064E3B] border border-emerald-200 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            Governance &amp; Guidance
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Leadership &amp; Testimonials
          </h2>
          <AccentDivider />
          <p className="text-base sm:text-lg font-semibold text-slate-800 mt-2">
            Steering 50 Years of Character, Academic Rigor &amp; Community Light.
          </p>
          <p className="text-sm text-slate-600 max-w-3xl mt-1 leading-relaxed">
            From our founding visionary elders under the Nediyiruppu Muslim Educational Association to our teachers and administrators today, our leadership ensures every child receives an uplifting, value-based education.
          </p>
        </div>

        {/* 2x2 Editorial Leadership Grid */}
        <StaggerContainer className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7" stagger={0.1}>
          {leaders.map((leader, idx) => (
            <StaggerItem key={leader.id || `${leader.name}-${idx}`} className={idx >= 2 ? "hidden md:block" : ""}>
              <div className="group relative rounded-3xl bg-[#FAF9F5]/90 border border-slate-200/90 hover:border-emerald-700/40 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
                <div className="h-1 w-full bg-gradient-to-r from-[#064E3B] via-emerald-600 to-amber-500" />
                <div className="p-6 sm:p-8 flex flex-col sm:flex-row items-start gap-5 sm:gap-6 flex-1">
                  {/* Circular Avatar on Left */}
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden flex-shrink-0 shadow-md ring-2 ring-amber-400/60 ring-offset-2 ring-offset-[#FAF9F5]">
                    <Image
                      src={leader.image}
                      alt={leader.name}
                      fill
                      className="object-cover object-top"
                    />
                  </div>

                  {/* Quote & Author Info on Right */}
                  <div className="flex-1 flex flex-col justify-between h-full space-y-3">
                    <blockquote className="text-sm sm:text-base text-slate-700 leading-relaxed italic">
                      &ldquo;{leader.shortQuote}&rdquo;
                    </blockquote>

                    <div>
                      <h3 className="text-base font-extrabold text-slate-900">
                        {leader.name}
                      </h3>
                      <p className="text-xs text-slate-500 font-medium mt-0.5">
                        {leader.designationNote} •{" "}
                        <span className="font-semibold text-[#064E3B]">
                          {leader.role}
                        </span>
                      </p>

                      <button
                        type="button"
                        onClick={() => setActiveLeader(leader)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#064E3B] hover:text-emerald-700 transition-colors mt-2.5 cursor-pointer group/btn"
                      >
                        <span>Read Full Message</span>
                        <ArrowRight className="w-3.5 h-3.5 text-amber-600 group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      {/* Leadership Message Dialog */}
      {activeLeader && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setActiveLeader(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-slate-200 p-6 sm:p-8 animate-in zoom-in-95 duration-200"
            role="dialog"
            aria-modal="true"
            aria-labelledby="leader-dialog-title"
          >
            <div className="flex items-start justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-[#064E3B] shadow-sm flex-shrink-0">
                  <Image
                    src={activeLeader.image}
                    alt={activeLeader.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    {activeLeader.role}
                  </span>
                  <h3
                    id="leader-dialog-title"
                    className="text-xl font-extrabold text-[#064E3B]"
                  >
                    {activeLeader.name}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {activeLeader.designationNote}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveLeader(null)}
                autoFocus
                aria-label="Close dialog"
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="my-5 p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <p className="text-sm font-semibold text-slate-800 italic">
                &ldquo;{activeLeader.shortQuote}&rdquo;
              </p>
            </div>

            <div className="space-y-3.5 text-sm sm:text-base text-slate-700 leading-relaxed">
              {activeLeader.fullMessage.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>P.P.M.H.S.S. Golden Jubilee 1976–2026</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveLeader(null)}
                className="px-5 py-2 rounded-xl text-xs font-bold bg-[#064E3B] text-white hover:bg-[#047857] transition-colors cursor-pointer"
              >
                Close Message
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
