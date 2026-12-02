import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Higher Secondary Facilities & Labs | P.P.M.H.S.S. Kottukkara",
  description:
    "Explore DHSE Higher Secondary laboratories and research infrastructure at P.P.M.H.S.S. Kottukkara: Physics, Chemistry, Biology, Computer Science, Commerce, and Humanities wings.",
};

export default function HigherSecondaryFacilitiesPage() {
  const hseLabs = [
    {
      title: "Advanced Physics Laboratory",
      stream: "Science / PCMB & PCMC",
      description:
        "Equipped with precision optical benches, spectrometers, travelling microscopes, resonance columns, and electronic circuit boards.",
      image:
        "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Chemistry Research & Volumetric Lab",
      stream: "Science / PCMB & PCMC",
      description:
        "State-of-the-art laboratory with acid-resistant ceramic tops, fume exhaust chambers, sensitive digital balances, and distillation apparatus.",
      image:
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Botany & Zoology Biology Lab",
      stream: "Science / PCMB",
      description:
        "Binocular research microscopes, extensive anatomical museum specimens, permanent histopathology slides, and micro-dissection tools.",
      image:
        "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "High-Tech Computer Science Lab",
      stream: "Computer Science / PCMC",
      description:
        "Networked high-speed core workstations running Ubuntu Linux and Windows with dedicated Python, C++, MySQL, and Web Technologies stacks.",
      image:
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Computerized Accounting & Commerce Lab",
      stream: "Commerce with CA",
      description:
        "Practical accounting workspace running certified business software (TallyPrime, GNU Khata) for GST filing, invoicing, and balance sheet preparation.",
      image:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Social Research & Humanities Reference Wing",
      stream: "Humanities & Sociology",
      description:
        "Dedicated archival library housing historical maps, gazetteers, constitution volumes, and audio-visual archives for model parliament simulation.",
      image:
        "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        title="Higher Secondary"
        highlightedText="Facilities & Labs"
        subtitle="Specialized DHSE Kerala laboratories and research centers designed for Science, Computer Science, Commerce, and Humanities streams."
        breadcrumbs={[
          { label: "Academics", href: "/academics" },
          { label: "Higher Secondary", href: "/academics/higher-secondary" },
          { label: "Facilities" },
        ]}
      />

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 uppercase tracking-wider">
                Specialized Infrastructure
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3">
                Stream-Specific Labs &amp; Research Centers
              </h2>
            </div>
            <Link
              href="/academics/higher-secondary/faculties"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-[#064E3B] text-white hover:bg-emerald-700 transition-colors self-start sm:self-auto"
            >
              <span>View Higher Secondary Faculties</span>
              <ArrowRight className="w-4 h-4 text-amber-300" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hseLabs.map((lab, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white border border-slate-200 overflow-hidden hover:border-emerald-300 hover:shadow-md transition-all flex flex-col"
              >
                <div className="relative w-full h-48 overflow-hidden bg-slate-200">
                  <Image
                    src={lab.image}
                    alt={lab.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute top-2.5 left-2.5">
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-slate-900/80 text-white backdrop-blur-md">
                      {lab.stream}
                    </span>
                  </div>
                </div>
                <div className="p-5 flex-1">
                  <h3 className="text-base font-bold text-slate-900">
                    {lab.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    {lab.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

