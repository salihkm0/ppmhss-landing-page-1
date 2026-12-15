import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "P.P.M.H.S.S. Kottukkara",
    short_name: "PPMHSS",
    description:
      "Panakkad Pookoyathangal Memorial Higher Secondary School, Kottukkara, Kondotty — Established 1976.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#064E3B",
    icons: [
      {
        src: "https://d3bhuj7cikhbqd.cloudfront.net/school-website-media/settings/1797238051080-2caba5199312.webp",
        sizes: "192x192",
        type: "image/webp",
      },
      {
        src: "https://d3bhuj7cikhbqd.cloudfront.net/school-website-media/settings/1797238051080-2caba5199312.webp",
        sizes: "512x512",
        type: "image/webp",
      },
    ],
  };
}
