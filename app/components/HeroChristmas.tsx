import Image from "next/image";
import { GiftIcon } from "@heroicons/react/24/outline";
import type { CSSProperties, ReactNode } from "react";
import ContactButton from "./ContactButton";

type HeroProps = {
  subtitle: string;
  title: string;
  description: ReactNode;
  buttonText: string;
  imageSrc: string;
  imageAlt: string;
  imagePosition?: string;
  badge: ReactNode;
};

// ==========================================
// SNOWFLAKE ICON
// ==========================================

export function Snowflake({ className }: { className?: string }) {
  return (
    <svg
      viewBox="-50 -50 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path d="M0 0V-44 M-10 -34L0 -24L10 -34 M-7 -19L0 -12L7 -19" />
        </g>
      ))}
    </svg>
  );
}

// ==========================================
// ANIMATED SNOWFALL
// ==========================================

export function Snowfall() {
  return (
    <div className="fc-snowfall" aria-hidden="true">
      {Array.from({ length: 48 }, (_, i) => {
        const isFlake = i % 4 === 0;
        const duration = 12 + (i % 7) * 2;

        const size = isFlake ? 12 + (i % 5) * 3 : 3 + (i % 4) * 2;

        return (
          <span
            key={i}
            className={isFlake ? "fc-flake" : "fc-flake fc-dot"}
            style={
              {
                left: `${(i * 37 + 3) % 100}%`,
                width: size,
                height: size,
                opacity: 0.35 + (i % 5) * 0.12,

                "--duration": `${duration}s`,
                "--delay": `-${(i * 2.71) % duration}s`,
                "--drift": `${((i % 5) - 2) * 24}px`,
                "--rest": `${(i * 31 + 9) % 100}%`,
              } as CSSProperties
            }
          >
            {isFlake && <Snowflake />}
          </span>
        );
      })}
    </div>
  );
}

// ==========================================
// CHRISTMAS HERO
// ==========================================

export default function HeroChristmas({
  subtitle,
  title,
  description,
  buttonText,
  imageSrc,
  imageAlt,
  imagePosition = "object-center",
  badge,
}: HeroProps) {
  return (
    <section className="foamix-christmas-hero">
      {/* ANIMATED SNOWFALL */}

      <Snowfall />

      {/* LARGE DECORATIVE SNOWFLAKES */}

      <Snowflake className="fc-large-flake fc-large-flake-left" />

      <Snowflake className="fc-large-flake fc-large-flake-right" />

      {/* LEFT CHRISTMAS TREE */}

      <Image
        src="/christmas/snow-tree.webp"
        alt=""
        width={640}
        height={960}
        className="fc-tree fc-tree-left"
      />

      {/* RIGHT CHRISTMAS TREE */}

      <Image
        src="/christmas/snow-tree.webp"
        alt=""
        width={640}
        height={960}
        className="fc-tree fc-tree-right"
      />

      {/* MAIN LAYOUT */}

      <div className="fc-layout">
        {/* ==============================
            LEFT COLUMN
        ============================== */}

        <div className="fc-copy">
          {/* SUBTITLE */}

          <div className="fc-subtitle">
            <Image
              src="/avatar.webp"
              alt="Логотип Foamix"
              width={24}
              height={24}
            />

            <span>{subtitle}</span>
          </div>

          {/* TITLE */}

          <h1>{title}</h1>

          {/* DESCRIPTION */}

          <div className="fc-description">{description}</div>

          {/* CTA BUTTON */}

          <div className="mt-8">
            <ContactButton>{buttonText}</ContactButton>
          </div>
        </div>

        {/* ==============================
            RIGHT COLUMN
        ============================== */}

        <div className="fc-visual">
          {/* MAIN PHOTO */}

          <div className="fc-photo">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className={`object-cover ${imagePosition}`}
              priority
            />
          </div>

          {/* FROZEN CHRISTMAS BADGE */}

          <div className="fc-badge">
            <div className="fc-badge-content">
              <GiftIcon aria-hidden="true" className="fc-gift" />

              <div className="fc-badge-text">{badge}</div>
            </div>
          </div>
        </div>
      </div>

      {/* SNOWDRIFTS */}

      <div className="fc-drifts" aria-hidden="true">
        <div className="fc-drift-back" />

        <div className="fc-drift-front" />
      </div>
    </section>
  );
}
