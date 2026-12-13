import React from "react";
import HeroSection from "@/components/home/HeroSection";
import NewsEventsSection from "@/components/home/NewsEventsSection";
import LegacySnapshot from "@/components/home/LegacySnapshot";
import LeadershipSection from "@/components/home/LeadershipSection";
import AwardsSection from "@/components/home/AwardsSection";
import GalleryPreview from "@/components/home/GalleryPreview";

export default function HomePage() {
  return (
    <div className="bg-white">
      <HeroSection />
      <NewsEventsSection />
      <LegacySnapshot />
      <LeadershipSection />
      <AwardsSection />
      <GalleryPreview />
    </div>
  );
}
