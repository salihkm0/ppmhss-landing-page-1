"use client";

import React from "react";
import {
  GraduationCap,
  Users,
  ExternalLink,
  School,
  Clock,
  Info,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";

export default function PortalsPage() {
  const schoolPortals = [
    {
      title: "HS Login",
      subtitle: "High School Management & Academic Portal",
      description:
        "Access the official P.P.M.H.S.S. High School management portal for student, parent, and staff services.",
      icon: School,
      href: "https://manage.ppmhsskottukkara.com/",
      status: "live" as const,
    },
    {
      title: "HSS Login",
      subtitle: "Higher Secondary (DHSE) Academic Portal",
      description:
        "Dedicated portal for Plus One & Plus Two students, teachers, and parents.",
      icon: GraduationCap,
      href: null,
      status: "coming-soon" as const,
    },
    {
      title: "Alumni Login",
      subtitle: "Old Students Association (OSA) Network",
      description:
        "Member login for Golden Jubilee alumni directory, events, and mentorship.",
      icon: Users,
      href: null,
      status: "coming-soon" as const,
    },
  ];

  const externalStatePortals = [
    {
      name: "Sampoorna School Management Portal",
      dept: "KITE / Department of General Education Kerala",
      url: "https://sampoorna.kite.kerala.gov.in",
      description: "State-wide school management software for student academic records, TC generation, and division rosters."
    },
    {
      name: "Sametham Kerala School Data Bank",
      dept: "Government of Kerala",
      url: "https://sametham.kite.kerala.gov.in",
      description: "Public academic repository hosting school infrastructure data, student strength, and accreditation codes."
    },
    {
      name: "HSCAP Single Window Admission Portal",
      dept: "Directorate of Higher Secondary Education",
      url: "https://www.hscap.kerala.gov.in",
      description: "Centralized admission allotment portal for Plus One combinations (School Code: 18083)."
    },
    {
      name: "KITE Victers Educational Broadcast",
      dept: "Kerala Infrastructure and Technology for Education",
      url: "https://victers.kite.kerala.gov.in",
      description: "Digital supplementary classroom lectures and multimedia educational telecasts."
    }
  ];

  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        title="School Login Portals &"
        highlightedText="Digital ERP Hub"
        subtitle="Single sign-on access for students, teachers, and parents. Direct gateways to school management software and Government of Kerala educational databases."
        breadcrumbs={[{ label: "Logins & Portals" }]}
      />

      {/* Main Login Interface */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left 7 Cols: School Login Gateways */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 uppercase tracking-wider">
                  Institutional Portals
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
                  P.P.M.H.S.S. Login Gateways
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Select your wing or community portal below to sign in.
                </p>
              </div>

              <div className="space-y-4">
                {schoolPortals.map((portal) => {
                  const Icon = portal.icon;
                  const isLive = portal.status === "live" && portal.href;

                  return (
                    <div
                      key={portal.title}
                      className={`p-6 rounded-3xl bg-white border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-5 ${
                        isLive
                          ? "border-emerald-300 shadow-sm hover:shadow-lg"
                          : "border-slate-200/90 opacity-90"
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                            isLive
                              ? "bg-[#064E3B] text-white shadow-sm"
                              : "bg-slate-100 text-slate-500 border border-slate-200"
                          }`}
                        >
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-lg font-extrabold text-slate-900">
                              {portal.title}
                            </h3>
                            {isLive ? (
                              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                Live Portal
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
                                <Clock className="w-3 h-3" />
                                Coming Soon
                              </span>
                            )}
                          </div>
                          <p className="text-xs font-semibold text-emerald-800 mt-0.5">
                            {portal.subtitle}
                          </p>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            {portal.description}
                          </p>
                        </div>
                      </div>

                      {isLive ? (
                        <a
                          href={portal.href!}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs font-bold bg-[#064E3B] hover:bg-emerald-700 text-white shadow-sm transition-all whitespace-nowrap"
                        >
                          <span>Open HS Login</span>
                          <ExternalLink className="w-3.5 h-3.5 text-amber-300" />
                        </a>
                      ) : (
                        <span className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-bold bg-slate-100 text-slate-500 border border-slate-200 whitespace-nowrap cursor-not-allowed">
                          <Clock className="w-3.5 h-3.5" />
                          <span>Coming Soon</span>
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center text-xs text-slate-500">
                Facing difficulty signing in? Contact school IT administration at{" "}
                <strong className="text-slate-700">ppmhss@gmail.com</strong>
              </div>
            </div>

            {/* Right 5 Cols: External State Portals List */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 uppercase tracking-wider">
                  State Portals
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mt-2 mb-1">
                  Official Government of Kerala Links
                </h3>
                <p className="text-xs text-slate-600">
                  Direct official external redirects to state educational portals.
                </p>
              </div>

              <div className="space-y-3">
                {externalStatePortals.map((portal, idx) => (
                  <a
                    key={idx}
                    href={portal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block p-4 rounded-2xl bg-white border border-slate-200 hover:border-emerald-300 hover:shadow-xs transition-all"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 group-hover:text-[#064E3B] transition-colors leading-snug">
                          {portal.name}
                        </h4>
                        <span className="text-[10px] text-slate-400 font-mono block mt-0.5">
                          {portal.dept}
                        </span>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          {portal.description}
                        </p>
                      </div>
                      <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-emerald-700 flex-shrink-0 mt-0.5" />
                    </div>
                  </a>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-slate-100 border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
                <Info className="w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5" />
                <p>
                  <strong>Note: </strong>First-time students receive their login credentials during campus orientation. For password resets, parents should visit the school office with their student ID book.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

