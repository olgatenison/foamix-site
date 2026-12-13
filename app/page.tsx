import type { Metadata } from "next";

import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Features from "./components/Features";
import PpuTypes from "./components/PpuTypes";
import HowToChoosePpu from "./components/HowToChoosePpu";
import InsulationComparison from "./components/InsulationComparison";
import HowWeWork from "./components/HowWeWork";
import StatsSection from "./components/Stats";
import Solving from "./components/Solving";
import Approach from "./components/Approach";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";

import {
  residentialMarquee,
  residentialHero,
  residentialFeaturesTitle,
  residentialFeatures,
  residentialHowToChoosePpu,
  residentialInsulationComparison,
  residentialHowWeWork,
  residentialStats,
  residentialApproach,
  residentialFAQ,
  residentialSolving,
} from "./data/residential";

// ==========================================
// SEO — B2C
// ==========================================

export const metadata: Metadata = {
  title: "Утеплення будинків пінополіуретаном по всій Україні",

  description:
    "Професійне утеплення будинків, дахів, мансард, стін та перекриттів пінополіуретаном по всій Україні. Ціна від 400 грн/м². Безкоштовна консультація та прорахунок.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    url: "/",
    siteName: "Foamix",
    locale: "uk_UA",

    title: "Утеплення будинків пінополіуретаном | Foamix",

    description:
      "Енергоефективне утеплення будинків, дахів та мансард ППУ по всій Україні. Ціна від 400 грн/м².",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Foamix — утеплення будинків пінополіуретаном",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Утеплення будинків пінополіуретаном | Foamix",

    description:
      "Професійне утеплення житлових будинків пінополіуретаном. Ціна від 400 грн/м².",

    images: ["/og-image.png"],
  },
};

// ==========================================
// STRUCTURED DATA — JSON-LD
// ==========================================

const jsonLd = {
  "@context": "https://schema.org",

  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://foamix.com.ua/#organization",
      name: "Foamix",
      url: "https://foamix.com.ua",
      logo: "https://foamix.com.ua/favicon/favicon-96x96.png",
      telephone: "+380770120077",
      email: "Foamix2025@gmail.com",

      sameAs: [
        "https://www.facebook.com/foamix.ua",
        "https://www.instagram.com/foamix.ua/",
      ],
    },

    {
      "@type": "WebSite",
      "@id": "https://foamix.com.ua/#website",
      url: "https://foamix.com.ua",
      name: "Foamix",

      publisher: {
        "@id": "https://foamix.com.ua/#organization",
      },

      inLanguage: "uk-UA",
    },

    {
      "@type": "WebPage",
      "@id": "https://foamix.com.ua/#webpage",
      url: "https://foamix.com.ua/",

      name: "Утеплення будинків пінополіуретаном | Foamix",

      description: metadata.description,

      isPartOf: {
        "@id": "https://foamix.com.ua/#website",
      },

      about: {
        "@id": "https://foamix.com.ua/#service",
      },

      inLanguage: "uk-UA",
    },

    {
      "@type": "Service",
      "@id": "https://foamix.com.ua/#service",

      name: "Утеплення житлових будинків пінополіуретаном",

      serviceType: "Утеплення пінополіуретаном (ППУ)",

      description:
        "Професійне утеплення будинків, дахів, мансард, стін та перекриттів пінополіуретаном.",

      url: "https://foamix.com.ua/",

      provider: {
        "@id": "https://foamix.com.ua/#organization",
      },

      areaServed: {
        "@type": "Country",
        name: "Україна",
      },
    },

    {
      "@type": "FAQPage",
      "@id": "https://foamix.com.ua/#faq",

      isPartOf: {
        "@id": "https://foamix.com.ua/#webpage",
      },

      inLanguage: "uk-UA",

      mainEntity: residentialFAQ.faqs.map((faq) => ({
        "@type": "Question",

        name: faq.question,

        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

// ==========================================
// HOME PAGE — B2C
// ==========================================

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div>
        <Marquee items={residentialMarquee} />

        <Hero {...residentialHero} />

        <Features
          title={residentialFeaturesTitle}
          features={residentialFeatures}
        />

        <PpuTypes />

        <HowToChoosePpu {...residentialHowToChoosePpu} />

        <InsulationComparison {...residentialInsulationComparison} />

        <HowWeWork {...residentialHowWeWork} />

        <StatsSection stats={residentialStats} />

        <Solving {...residentialSolving} />

        <Approach {...residentialApproach} />

        <FAQ {...residentialFAQ} />

        <Contact />
      </div>
    </>
  );
}
