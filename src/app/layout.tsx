import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import BottomNav from "@/components/BottomNav";
import Navigation from "@/components/Navigation";
import BackToTop from "@/components/BackToTop";
import { ToastProvider } from "@/components/Toast";
import { CartProvider } from "@/components/CartContext";
import { WishlistProvider } from "@/components/WishlistContext";
import PageTransition from "@/components/PageTransition";
import AnnouncementBanner from "@/components/AnnouncementBanner";
import CookieConsent from "@/components/CookieConsent";
import ErrorBoundary from "@/components/ErrorBoundary";
import {
  generateOrganizationStructuredData,
  generateWebSiteStructuredData,
} from "@/lib/structuredData";
import { siteConfig } from "@/lib/config";

const instrumentSans = localFont({
  src: "./fonts/instrument-sans-400.woff2",
  variable: "--font-instrument-sans",
  weight: "400 600",
  display: "swap",
});

const newsreader = localFont({
  src: "./fonts/newsreader-400.woff2",
  variable: "--font-newsreader",
  weight: "400 500",
  display: "swap",
});

const ibmPlexMono = localFont({
  src: [
    { path: "./fonts/ibm-plex-mono-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ibm-plex-mono-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SS Furniture | Handcrafted Furniture in Vijayawada",
    template: "%s | SS Furniture",
  },
  description:
    "Explore handcrafted sofas, dining tables, seating, bedroom pieces, and lighting from the SS Furniture showroom in Vijayawada.",
  keywords: [
    "furniture",
    "modern furniture",
    "sofas",
    "tables",
    "chairs",
    "bedroom furniture",
    "lighting",
    "Vijayawada furniture",
  ],
  authors: [{ name: "SS Furniture" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "SS Furniture | Handcrafted Furniture in Vijayawada",
    description:
      "Explore handcrafted sofas, dining tables, seating, bedroom pieces, and lighting from the SS Furniture showroom in Vijayawada.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&h=630&fit=crop",
        width: 1200,
        height: 630,
        alt: "SS Furniture Showroom",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SS Furniture | Handcrafted Furniture in Vijayawada",
    description:
      "Handcrafted sofas, tables, chairs, bedroom pieces, and lighting.",
    images: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&h=630&fit=crop",
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: { url: "/favicon.svg", type: "image/svg+xml" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationData = generateOrganizationStructuredData();
  const websiteData = generateWebSiteStructuredData();

  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${newsreader.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([organizationData, websiteData]),
          }}
        />
      </head>
      <body className="min-h-screen bg-[var(--bg)] text-[var(--ink)] antialiased">
        <ErrorBoundary>
          <CartProvider>
            <WishlistProvider>
              <ToastProvider>
                <a
                  href="#main-content"
                  className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[var(--ink)] focus:text-[var(--surface)] focus:rounded-lg focus:font-medium"
                >
                  Skip to main content
                </a>

                <AnnouncementBanner />
                <Navigation />

                <PageTransition>
                  <main id="main-content" className="pb-20 md:pb-0" tabIndex={-1}>
                    {children}
                  </main>
                </PageTransition>

                <BottomNav />
                <BackToTop />
                <CookieConsent />
              </ToastProvider>
            </WishlistProvider>
          </CartProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
