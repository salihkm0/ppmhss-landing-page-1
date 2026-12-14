"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { HIGHER_SECONDARY_FACULTY, type FacultyMember } from "@/data/schoolExtendedData";
import { fetchPublicCollection } from "@/lib/api";

export default function HigherSecondaryFacultiesPage() {
  const [faculty, setFaculty] = useState<FacultyMember[]>([]);

  useEffect(() => {
    fetchPublicCollection<FacultyMember[]>(
      "/faculty?wing=Higher%20Secondary",
      HIGHER_SECONDARY_FACULTY
    ).then((data) => setFaculty(data));
  }, []);

  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        title="Higher Secondary"
        highlightedText="Faculties"
        subtitle="Qualified Higher Secondary School Teachers (HSST) with Master's degrees, Ph.D.s, and SET/NET credentials."
        breadcrumbs={[
          { label: "Academics", href: "/academics" },
          { label: "Higher Secondary", href: "/academics/higher-secondary" },
          { label: "Faculties" },
        ]}
      />

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 uppercase tracking-wider">
                Post-Graduate Mentors
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3">
                Higher Secondary Faculty Roster
              </h2>
            </div>
            <Link
              href="/academics/higher-secondary/facilities"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-[#064E3B] text-white hover:bg-emerald-700 transition-colors self-start sm:self-auto"
            >
              <span>Explore Higher Secondary Facilities</span>
              <ArrowRight className="w-4 h-4 text-amber-300" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {faculty
              .filter((f) => !(f as unknown as { isFormer?: boolean }).isFormer)
              .map((f, idx) => (
              <div
                key={f.id || `${f.name}-${idx}`}
                className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-emerald-300 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative w-full h-44 rounded-xl overflow-hidden bg-slate-200 mb-4">
                    <Image
                      src={f.image}
                      alt={f.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-[#064E3B]">
                    {f.department}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mt-2 leading-snug">
                    {f.name}
                  </h3>
                  <p className="text-xs font-medium text-emerald-800 mt-0.5">
                    {f.designation}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1">
                    {f.qualification}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 space-y-1 text-[11px] text-slate-500">
                  <p className="text-[10px] text-slate-400 font-mono">
                    {f.experienceYears}+ Years HSE Teaching Experience
                  </p>
                  {Boolean((f as unknown as { email?: string }).email) && (
                    <p className="truncate">
                      <a
                        href={`mailto:${(f as unknown as { email?: string }).email}`}
                        className="text-[#047835] hover:underline"
                      >
                        {(f as unknown as { email?: string }).email}
                      </a>
                    </p>
                  )}
                  {Boolean((f as unknown as { phone?: string }).phone) && (
                    <p className="font-mono text-slate-600">
                      <a
                        href={`tel:${(f as unknown as { phone?: string }).phone}`}
                        className="hover:text-[#047835]"
                      >
                        {(f as unknown as { phone?: string }).phone}
                      </a>
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {faculty.some((f) => (f as unknown as { isFormer?: boolean }).isFormer) && (
            <div className="mt-16 pt-12 border-t border-slate-200">
              <div className="mb-8">
                <span className="text-xs font-bold text-amber-800 bg-amber-50 px-3 py-1 rounded-full border border-amber-200 uppercase tracking-wider">
                  Retired &amp; Former Educators
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
                  Former Higher Secondary Faculty
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {faculty
                  .filter((f) => (f as unknown as { isFormer?: boolean }).isFormer)
                  .map((f, idx) => {
                    const tenure = (f as unknown as { tenure?: string }).tenure;
                    return (
                      <div
                        key={f.id || `former-${f.name}-${idx}`}
                        className="p-5 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between"
                      >
                        <div>
                          <div className="relative w-full h-44 rounded-xl overflow-hidden bg-slate-200 mb-4">
                            <Image
                              src={f.image}
                              alt={f.name}
                              fill
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                              className="object-cover object-top"
                            />
                          </div>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                            {f.department}
                          </span>
                          <h3 className="text-base font-bold text-slate-900 mt-2 leading-snug">
                            {f.name}
                          </h3>
                          <p className="text-xs font-medium text-emerald-800 mt-0.5">
                            {f.designation}
                          </p>
                          <p className="text-[11px] text-slate-500 mt-1">
                            {f.qualification}
                          </p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-slate-100 text-[10px] text-slate-500 font-mono">
                          {tenure ? `Service: ${tenure}` : `${f.experienceYears}+ Years Service`}
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
