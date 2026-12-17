import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingVoiceOrb } from "@/components/FloatingVoiceOrb";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://yatra-sahak.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Yatra Sahak (Yatra Sahayak) — India's Sacred Temple Travel Companion",
    template: "%s | Yatra Sahak — Sacred Temple Companion",
  },
  description:
    "Yatra Sahak (Yatra Sahayak) guides every pilgrim across India's most famous temples with real satellite maps, Shastra & Hindu Dharma must-visit nearby sacred places, TempleLens photo recognition, and multilingual voice AI in 10 Indian languages.",
  keywords: [
    "Yatra Sahak",
    "Yatra Sahayak",
    "Yetra Sahak",
    "Indian temples guide",
    "Tirumala darshan guide",
    "Kashi Vishwanath Shastra guide",
    "temple photo recognition",
    "satellite temple map India",
    "Hindu pilgrimage companion",
    "Annaprasadam free darshan temples India",
  ],
  authors: [{ name: "Yatra Sahak Team" }],
  creator: "Yatra Sahak",
  publisher: "Yatra Sahak",
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/logo.svg", type: "image/svg+xml" },
    ],
    apple: "/logo.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Yatra Sahak",
    title: "Yatra Sahak — Every Sacred Indian Temple Journey, Guided",
    description:
      "Discover India's famous temples with real satellite routes, Shastra must-visit circuits, photo TempleLens, and voice AI in 10 Indian languages.",
    images: [
      {
        url: "/images/temples/tirumala.jpg",
        width: 1280,
        height: 720,
        alt: "Yatra Sahak — India's Sacred Temple Travel Companion",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yatra Sahak — India's Sacred Temple Travel Companion",
    description:
      "Real satellite maps, Shastra must-visit places, photo temple recognition & multilingual voice AI for every pilgrim.",
    images: ["/images/temples/tirumala.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#070a14" },
    { media: "(prefers-color-scheme: light)", color: "#fcf8f0" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Yatra Sahak",
        alternateName: ["Yatra Sahayak", "Yetra Sahak"],
        description:
          "India's Sacred Temple Travel Companion featuring real satellite maps, Shastra must-visit sacred circuits, TempleLens photo recognition, and multilingual voice AI.",
        potentialAction: {
          "@type": "SearchAction",
          target: `${SITE_URL}/explore?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "WebApplication",
        name: "Yatra Sahak",
        url: SITE_URL,
        applicationCategory: "TravelApplication",
        operatingSystem: "All",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "INR",
        },
      },
    ],
  };

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700;800&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
          crossOrigin=""
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased sacred-backdrop selection:bg-amber-500/30 selection:text-amber-200">
        <AppProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <FloatingVoiceOrb />
        </AppProvider>
      </body>
    </html>
  );
}
