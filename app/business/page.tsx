import type { Metadata } from "next";

import Marquee from "../components/Marquee";
import Features from "../components/Features";
import PpuTypesBusiness from "../components/PpuTypesBusiness";
import HowToChoosePpu from "../components/HowToChoosePpu";
import InsulationComparison from "../components/InsulationComparison";
import HowWeWork from "../components/HowWeWork";
// import StatsSection from "../components/Stats";
import Solving from "../components/Solving";
import ApproachBusiness from "../components/ApproachBusiness";
import FAQ from "../components/FAQ";
import ContactBusiness from "../components/ContactBusiness";
import ContactChristmasDecor from "../components/ContactChristmasDecor";
import Hero from "../components/Hero";
import HeroChristmas from "../components/HeroChristmas";
import { seasonal } from "../config/seasonal";

import {
  businessMarquee,
  businessHero,
  businessFeatures,
  businessFeaturesTitle,
  businessHowToChoosePpu,
  businessInsulationComparison,
  businessHowWeWork,
  // businessStats,
  businessSolving,
  businessApproach,
  businessFAQ,
} from "../data/business";

// ==========================================
// SEO — B2B
// ==========================================

export const metadata: Metadata = {
  title: "Утеплення ангарів і складів пінополіуретаном",

  description:
    "Професійне утеплення ангарів, складів, виробничих та комерційних приміщень пінополіуретаном по всій Україні. Індивідуальний прорахунок, договір та гарантія.",

  alternates: {
    canonical: "/business",
  },

  openGraph: {
    type: "website",
    url: "/business",
    siteName: "Foamix",
    locale: "uk_UA",

    title: "Утеплення ангарів і складів пінополіуретаном | Foamix",

    description:
      "Професійне утеплення промислових та комерційних об'єктів ППУ. Спеціальні умови для великих площ, індивідуальний прорахунок, договір та гарантія.",

    images: [
      {
        url: "/og-business.png",
        width: 1200,
        height: 630,
        alt: "Foamix — утеплення промислових об'єктів пінополіуретаном",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Утеплення ангарів і складів пінополіуретаном | Foamix",

    description:
      "Професійне утеплення промислових об'єктів ППУ по всій Україні. Індивідуальний прорахунок, договір та гарантія.",

    images: ["/og-business.png"],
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
      "@id": "https://foamix.com.ua/business#webpage",

      url: "https://foamix.com.ua/business",

      name: "Утеплення ангарів і складів пінополіуретаном | Foamix",

      description: metadata.description,

      isPartOf: {
        "@id": "https://foamix.com.ua/#website",
      },

      about: {
        "@id": "https://foamix.com.ua/business#service",
      },

      inLanguage: "uk-UA",
    },

    {
      "@type": "Service",
      "@id": "https://foamix.com.ua/business#service",

      name: "Утеплення промислових та комерційних об'єктів пінополіуретаном",

      serviceType: "Промислове утеплення пінополіуретаном (ППУ)",

      description:
        "Професійне утеплення ангарів, складів, виробничих цехів та комерційних приміщень пінополіуретаном. Індивідуальний розрахунок вартості, узгоджені терміни виконання робіт, договір та гарантія.",

      url: "https://foamix.com.ua/business",

      provider: {
        "@id": "https://foamix.com.ua/#organization",
      },

      areaServed: {
        "@type": "Country",
        name: "Україна",
      },

      audience: {
        "@type": "BusinessAudience",
        audienceType: "Власники промислових та комерційних об'єктів",
      },
    },

    {
      "@type": "FAQPage",
      "@id": "https://foamix.com.ua/business#faq",

      isPartOf: {
        "@id": "https://foamix.com.ua/business#webpage",
      },

      inLanguage: "uk-UA",

      mainEntity: businessFAQ.faqs.map((faq) => ({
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
// BUSINESS PAGE — B2B
// ==========================================

export default function Business() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div>
        <Marquee items={businessMarquee} />
        {seasonal.christmas ? (
          <HeroChristmas
            {...businessHero}
            imageSrc="/christmas/business-hero-1200.webp"
            imageAlt="Промисловий склад взимку"
            imagePosition="object-center"
          />
        ) : (
          <Hero {...businessHero} />
        )}

        <Features title={businessFeaturesTitle} features={businessFeatures} />

        <PpuTypesBusiness />

        <HowToChoosePpu {...businessHowToChoosePpu} />

        <InsulationComparison {...businessInsulationComparison} />

        <HowWeWork {...businessHowWeWork} />

        {/* <StatsSection stats={businessStats} /> */}

        <Solving {...businessSolving} />

        {/* <Approach
          {...businessApproach}
          imageSrc={
            seasonal.christmas
              ? "/christmas/business-approach-christmas.webp"
              : businessApproach.imageSrc
          }
        /> */}
        <ApproachBusiness
          description={businessApproach.description}
          steps={businessApproach.steps}
        />

        <FAQ {...businessFAQ} />

        <div className={seasonal.christmas ? "fc-contact-christmas" : ""}>
          {seasonal.christmas && <ContactChristmasDecor />}

          <ContactBusiness />
        </div>
      </div>
    </>
  );
}
