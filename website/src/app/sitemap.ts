import type { MetadataRoute } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://ppmhsskottukkara.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const routes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "/", changeFrequency: "weekly", priority: 1.0 },
    { path: "/admissions", changeFrequency: "weekly", priority: 0.95 },
    { path: "/academics", changeFrequency: "weekly", priority: 0.9 },
    { path: "/news-events", changeFrequency: "daily", priority: 0.9 },
    { path: "/about", changeFrequency: "monthly", priority: 0.85 },
    { path: "/institute/administration", changeFrequency: "monthly", priority: 0.8 },
    { path: "/institute/vision-mission", changeFrequency: "monthly", priority: 0.8 },
    { path: "/academics/high-school", changeFrequency: "monthly", priority: 0.85 },
    { path: "/academics/high-school/facilities", changeFrequency: "monthly", priority: 0.75 },
    { path: "/academics/high-school/faculties", changeFrequency: "monthly", priority: 0.8 },
    { path: "/academics/higher-secondary", changeFrequency: "monthly", priority: 0.85 },
    { path: "/academics/higher-secondary/facilities", changeFrequency: "monthly", priority: 0.75 },
    { path: "/academics/higher-secondary/faculties", changeFrequency: "monthly", priority: 0.8 },
    { path: "/academics/about", changeFrequency: "monthly", priority: 0.75 },
    { path: "/academics/calendar", changeFrequency: "monthly", priority: 0.8 },
    { path: "/academics/curriculum", changeFrequency: "monthly", priority: 0.8 },
    { path: "/academics/scholarships", changeFrequency: "monthly", priority: 0.8 },
    { path: "/academics/vision", changeFrequency: "monthly", priority: 0.7 },
    { path: "/academics/mission", changeFrequency: "monthly", priority: 0.7 },
    { path: "/campus-life", changeFrequency: "monthly", priority: 0.8 },
    { path: "/campus-life/facilities", changeFrequency: "monthly", priority: 0.8 },
    { path: "/campus-life/co-curriculars", changeFrequency: "monthly", priority: 0.75 },
    { path: "/campus-life/achievements", changeFrequency: "monthly", priority: 0.8 },
    { path: "/awards", changeFrequency: "monthly", priority: 0.8 },
    { path: "/gallery", changeFrequency: "weekly", priority: 0.8 },
    { path: "/resources", changeFrequency: "weekly", priority: 0.8 },
    { path: "/resources/previous-papers", changeFrequency: "weekly", priority: 0.8 },
    { path: "/resources/question-bank", changeFrequency: "weekly", priority: 0.8 },
    { path: "/resources/holiday-worksheets", changeFrequency: "monthly", priority: 0.75 },
    { path: "/resources/downloads", changeFrequency: "weekly", priority: 0.8 },
    { path: "/alumni", changeFrequency: "monthly", priority: 0.75 },
    { path: "/portals", changeFrequency: "monthly", priority: 0.7 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.85 },
  ];

  return routes.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
