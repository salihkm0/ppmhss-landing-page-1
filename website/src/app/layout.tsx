import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import ProductionGate from "@/components/layout/ProductionGate";

export const viewport: Viewport = {
  themeColor: "#064E3B",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const DEFAULT_SEO = {
  seoSiteTitle:
    "P.P.M.H.S.S. Kottukkara | 50 Years of Educational Excellence (Estd. 1976)",
  seoSiteDescription:
    "Panakkad Pookoyathangal Memorial Higher Secondary School (P.P.M.H.S.S. Kottukkara), Malappuram, Kerala. Celebrating 50 golden years of educational service under Nediyiruppu MEA. High School & Higher Secondary streams (Science, Computer Science, Commerce, Humanities).",
  seoKeywords:
    "PPMHSS Kottukkara, Panakkad Pookoyathangal Memorial Higher Secondary School, Kottukkara school, Kondotty schools, Malappuram higher secondary school, Nediyiruppu MEA, School code 18083, DHSE Kerala, KBPE Kerala, Golden Jubilee 1976-2026",
  seoOgImage:
    "https://d3bhuj7cikhbqd.cloudfront.net/school-website-media/settings/1797238051080-2caba5199312.webp",
  seoSiteUrl:
    process.env.NEXT_PUBLIC_SITE_URL || "https://ppmhsskottukkara.com",
  seoGoogleVerification: "Mc-HQi3R-QVfFB7SJDfDcssVKOhn2x1bbwsH86T6Uck",
};

async function fetchSeoSettings() {
  const apiBase =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api";
  try {
    const res = await fetch(`${apiBase}/settings`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return DEFAULT_SEO;
    const data = await res.json();
    return { ...DEFAULT_SEO, ...(data || {}) };
  } catch {
    return DEFAULT_SEO;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const seo = await fetchSeoSettings();
  const siteUrl = seo.seoSiteUrl || DEFAULT_SEO.seoSiteUrl;
  const title = seo.seoSiteTitle || DEFAULT_SEO.seoSiteTitle;
  const description = seo.seoSiteDescription || DEFAULT_SEO.seoSiteDescription;
  const ogImage = seo.seoOgImage || DEFAULT_SEO.seoOgImage;
  const keywords = (seo.seoKeywords || DEFAULT_SEO.seoKeywords)
    .split(",")
    .map((k: string) => k.trim())
    .filter(Boolean);

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: "%s | P.P.M.H.S.S. Kottukkara",
    },
    description,
    alternates: {
      canonical: "./",
    },
    category: "Education",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    verification: {
      google: seo.seoGoogleVerification || DEFAULT_SEO.seoGoogleVerification,
    },
    keywords,
    authors: [{ name: "P.P.M.H.S.S. Kottukkara" }],
    openGraph: {
      title,
      description,
      url: siteUrl,
      siteName: "P.P.M.H.S.S. Kottukkara",
      images: [
        {
          url: ogImage,
          width: 800,
          height: 800,
          alt: "P.P.M.H.S.S. Kottukkara Official Crest",
        },
      ],
      locale: "en_IN",
      type: "website",
    },
    icons: {
      icon: "https://d3bhuj7cikhbqd.cloudfront.net/school-website-media/settings/1797238051080-2caba5199312.webp",
      shortcut:
        "https://d3bhuj7cikhbqd.cloudfront.net/school-website-media/settings/1797238051080-2caba5199312.webp",
      apple:
        "https://d3bhuj7cikhbqd.cloudfront.net/school-website-media/settings/1797238051080-2caba5199312.webp",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth overflow-x-clip">
      <head>
        {/* Preconnect & Google Fonts: Plus Jakarta Sans, Inter & Amiri for authentic motto */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400;1,700&family=Inter:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-slate-800 antialiased overflow-x-clip selection:bg-emerald-600 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "HighSchool",
                  "@id": "https://ppmhsskottukkara.com/#school",
                  name: "Panakkad Pookoyathangal Memorial Higher Secondary School",
                  alternateName: "P.P.M.H.S.S. Kottukkara",
                  url: "https://ppmhsskottukkara.com",
                  logo: "https://d3bhuj7cikhbqd.cloudfront.net/school-website-media/settings/1797238051080-2caba5199312.webp",
                  image: "https://d3bhuj7cikhbqd.cloudfront.net/school-website-media/settings/1797238051080-2caba5199312.webp",
                  foundingDate: "1976",
                  email: "ppmhss@gmail.com",
                  telephone: "+91-483-2711374",
                  address: {
                    "@type": "PostalAddress",
                    streetAddress: "Kottukkara, Kondotty",
                    addressLocality: "Malappuram",
                    addressRegion: "Kerala",
                    postalCode: "673638",
                    addressCountry: "IN",
                  },
                  parentOrganization: {
                    "@type": "Organization",
                    name: "Nediyiruppu Muslim Educational Association",
                  },
                },
                {
                  "@type": "WebSite",
                  "@id": "https://ppmhsskottukkara.com/#website",
                  url: "https://ppmhsskottukkara.com",
                  name: "P.P.M.H.S.S. Kottukkara",
                  publisher: { "@id": "https://ppmhsskottukkara.com/#school" },
                },
              ],
            }),
          }}
        />
        <ProductionGate
          enabled={process.env.NEXT_PUBLIC_UNDER_DEVELOPMENT === "true"}
        >
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
        </ProductionGate>
      </body>
    </html>
  );
}
