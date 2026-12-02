import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  Building,
  Sparkles,
  Trophy,
  Image as ImageIcon,
  ArrowRight,
  ShieldCheck,
  HeartHandshake
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Campus Life & Vibrant Student Culture | P.P.M.H.S.S. Kottukkara",
  description:
    "Experience life at P.P.M.H.S.S. Kottukkara: 4.5-acre green campus, modern sports arenas, dynamic cultural arts, active youth wings (NSS, SPC), and student achievements.",
};

export default function CampusLifeHubPage() {
  const sections = [
    {
      title: "Campus Facilities & Infrastructure",
      subtitle: "6.1 Physical & Digital Spaces",
      description: "Explore our 71+ smart classrooms, centralized multi-subject laboratories, computer suites, 15,000-book library, sports complex, and school transport fleet.",
      href: "/campus-life/facilities",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80",
      badge: "Infrastructure"
    },
    {
      title: "Co-Curriculars, Arts & Clubs",
      subtitle: "6.2 Cultural & Leadership Growth",
      description: "Vibrant cultural arts (Oppana, Daffmuttu, Drama), active clubs (Science, Eco, Literary), and athletic coaching in Football, Athletics, and Badminton.",
      href: "/campus-life/co-curriculars",
      image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
      badge: "Arts & Sports"
    },
    {
      title: "Student Achievements & Hall of Fame",
      subtitle: "6.3 Toppers & Awards",
      description: "Celebrating SSLC & Plus Two 100% Full A+ state toppers, district athletic champions, and institutional awards honoring our educators and scholars.",
      href: "/campus-life/achievements",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
      badge: "Excellence"
    },
    {
      title: "Photo & Video Gallery",
      subtitle: "6.4 Visual Chronicle",
      description: "Browse high-definition photographic albums capturing 50 years of annual days, athletic meets, science fairs, Kalolsavam recitals, and campus milestones.",
      href: "/gallery",
      image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=800&q=80",
      badge: "Media Gallery"
    }
  ];

  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        title="Vibrant Campus Life &"
        highlightedText="Student Culture"
        subtitle="At P.P.M.H.S.S. Kottukkara, education extends far beyond the four walls of the classroom. Discover our world of athletic rigor, artistic brilliance, civic responsibility, and lifelong camaraderie."
        breadcrumbs={[{ label: "Campus Life" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 uppercase tracking-wider">
              Campus Dimensions
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3">
              Holistic Student Experience
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Explore the four core pillars of campus life at Kottukkara.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sections.map((sec, idx) => (
              <Link
                key={idx}
                href={sec.href}
                className="group rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-xs hover:border-emerald-300 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative w-full h-56 sm:h-64 overflow-hidden bg-slate-100">
                    <Image
                      src={sec.image}
                      alt={sec.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-950/80 text-white backdrop-blur-md border border-white/20">
                        {sec.badge}
                      </span>
                    </div>
                  </div>
                  <div className="p-7">
                    <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider">
                      {sec.subtitle}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 mt-1 group-hover:text-[#064E3B] transition-colors">
                      {sec.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                      {sec.description}
                    </p>
                  </div>
                </div>

                <div className="p-7 pt-0 flex items-center justify-between text-xs font-bold text-[#064E3B]">
                  <span>Explore Section</span>
                  <div className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>View More</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

