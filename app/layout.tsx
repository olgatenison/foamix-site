import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";

import "./globals.css";
import "./styles/christmas.css";
import "./styles/hero-christmas.css";
import "./styles/hero-residential-christmas.css";
import "./styles/ppu-christmas.css";
import "./styles/approach-christmas.css";
import "./styles/approach-business.css";
import { seasonal } from "./config/seasonal";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Cookies from "./components/Cookies";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://foamix.com.ua";
const BRAND = "Foamix";

// ==========================================
// GLOBAL METADATA
// ==========================================

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: `${BRAND} — утеплення пінополіуретаном по всій Україні`,
    template: `%s | ${BRAND}`,
  },

  description:
    "Foamix — професійне утеплення житлових, комерційних та промислових об'єктів пінополіуретаном по всій Україні.",

  applicationName: BRAND,
  category: "construction",
  generator: "Next.js",

  authors: [{ name: BRAND }],
  creator: BRAND,
  publisher: BRAND,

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

  icons: {
    icon: [
      {
        url: "/favicon/favicon.ico",
      },
      {
        url: "/favicon/favicon-96x96.png",
        sizes: "96x96",
        type: "image/png",
      },
      {
        url: "/favicon/favicon.svg",
        type: "image/svg+xml",
      },
    ],

    apple: [
      {
        url: "/favicon/apple-touch-icon.png",
        sizes: "180x180",
      },
    ],
  },

  manifest: "/favicon/site.webmanifest",
};

// ==========================================
// VIEWPORT
// ==========================================

export const viewport: Viewport = {
  themeColor: "#0d87c4",
  colorScheme: "light",
};

// ==========================================
// ROOT LAYOUT
// ==========================================

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk" className="scroll-smooth">
      <body
        className={`
    ${geistSans.variable}
    ${geistMono.variable}
    antialiased
    ${seasonal.christmas ? "christmas-theme" : ""}
  `}
      >
        <Header />

        <main>{children}</main>

        <Footer />

        <Cookies />

        <GoogleTagManager gtmId="GTM-MHVG38B3" />
      </body>
    </html>
  );
}
