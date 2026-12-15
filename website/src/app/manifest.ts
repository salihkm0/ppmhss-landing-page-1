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
        src: "/images/school-logo.jpg",
        sizes: "192x192",
        type: "image/jpeg",
      },
      {
        src: "/images/school-logo.jpg",
        sizes: "512x512",
        type: "image/jpeg",
      },
    ],
  };
}
