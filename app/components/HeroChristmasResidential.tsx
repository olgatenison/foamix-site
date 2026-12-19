// app\components\HeroChristmasResidential.tsx
import Image from "next/image";
import type { ReactNode } from "react";

import ContactButton from "./ContactButton";
import HeroProblemSlider from "./HeroProblemSlider";
import { Snowfall } from "./HeroChristmas";

type Problem = {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  date: string;
};

type HeroChristmasResidentialProps = {
  subtitle: string;
  title: string;
  description: ReactNode;
  buttonText: string;
  imageSrc: string;
  imageAlt: string;
  imagePosition?: string;
  posts: Problem[];
};

export default function HeroChristmasResidential({
  subtitle,
  title,
  description,
  buttonText,
  imageSrc,
  imageAlt,
  imagePosition = "object-center",
  posts,
}: HeroChristmasResidentialProps) {
  return (
    <section className="fc-residential-hero">
      {/* BACKGROUND PHOTO */}

      <div className="fc-residential-background">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="100vw"
          className={`object-cover ${imagePosition}`}
          priority
        />

        <div className="fc-residential-overlay" aria-hidden="true" />
      </div>

      {/* ANIMATED SNOWFALL */}

      <Snowfall />

      {/* MAIN CONTENT */}

      <div className="fc-residential-layout">
        {/* LEFT COLUMN */}

        <div className="fc-residential-copy">
          <div className="fc-residential-subtitle">
            <Image src="/avatar.webp" alt="" width={24} height={24} />

            <span>{subtitle}</span>
          </div>

          <h1 className="fc-residential-title">{title}</h1>

          <div className="fc-residential-description">{description}</div>

          <div className="mt-8">
            <ContactButton>{buttonText}</ContactButton>
          </div>
        </div>

        {/* RIGHT COLUMN — DESKTOP SLIDER */}

        <div className="fc-residential-problems">
          <HeroProblemSlider posts={posts} />
        </div>
      </div>
    </section>
  );
}
