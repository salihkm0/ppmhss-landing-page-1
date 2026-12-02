import React from "react";
import HeroSection from "@/components/home/HeroSection";
import LegacySnapshot from "@/components/home/LegacySnapshot";
import AwardsSection from "@/components/home/AwardsSection";
import LeadershipSection from "@/components/home/LeadershipSection";
import NewsEventsSection from "@/components/home/NewsEventsSection";
import GalleryPreview from "@/components/home/GalleryPreview";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <LegacySnapshot />
      <AwardsSection />
      <LeadershipSection />
      <NewsEventsSection />
      <GalleryPreview />
    </>
  );
}
