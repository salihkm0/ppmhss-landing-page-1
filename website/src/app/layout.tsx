import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const viewport: Viewport = {
  themeColor: "#064E3B",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://ppmhsskottukkara.com"),
  title: "P.P.M.H.S.S. Kottukkara | 50 Years of Educational Excellence (Estd. 1976)",
  description:
    "Panakkad Pookoyathangal Memorial Higher Secondary School (P.P.M.H.S.S. Kottukkara), Malappuram, Kerala. Celebrating 50 golden years of educational service under Nediyiruppu MEA. High School & Higher Secondary streams (Science, Computer Science, Commerce, Humanities).",
  keywords: [
    "PPMHSS Kottukkara",
    "Panakkad Pookoyathangal Memorial Higher Secondary School",
    "Kottukkara school",
    "Kondotty schools",
    "Malappuram higher secondary school",
    "Nediyiruppu MEA",
    "School code 18083",
    "DHSE Kerala",
    "KBPE Kerala",
    "Golden Jubilee 1976-2026",
    "Science Computer Science Commerce Humanities"
  ],
  authors: [{ name: "P.P.M.H.S.S. Kottukkara" }],
  openGraph: {
    title: "P.P.M.H.S.S. Kottukkara | Golden Jubilee (1976–2026)",
    description:
      "Panakkad Pookoyathangal Memorial Higher Secondary School, Kottukkara, Kondotty. Knowledge is Light — العلم نور. 4,500+ students, 160+ faculty, 50 years of legacy.",
    url: "https://ppmhsskottukkara.com",
    siteName: "P.P.M.H.S.S. Kottukkara",
    images: [
      {
        url: "/images/school-logo.jpg",
        width: 800,
        height: 800,
        alt: "P.P.M.H.S.S. Kottukkara Official Crest",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  icons: {
    icon: "/images/school-logo.jpg",
    shortcut: "/images/school-logo.jpg",
    apple: "/images/school-logo.jpg",
  },
};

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
      <body className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-800 antialiased overflow-x-clip selection:bg-emerald-600 selection:text-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
