import Image from "next/image";
import { CheckIcon } from "@heroicons/react/24/outline";
import ContactButton from "./ContactButton";

type ApproachStep = {
  title: string;
  bullets: string[];
};

type ApproachChristmasProps = {
  description: string;
  imageSrc: string;
  imageAlt: string;
  steps: ApproachStep[];
};

export default function ApproachChristmas({
  description,
  imageSrc,
  imageAlt,
  steps,
}: ApproachChristmasProps) {
  return (
    <section id="approach" className="fc-approach-section">
      <div className="fc-approach-container">
        {/* HEADER */}

        <div className="fc-approach-header">
          <h2>Наш підхід до роботи</h2>
        </div>

        {/* MAIN LAYOUT */}

        <div className="fc-approach-layout">
          {/* CHRISTMAS PHOTO */}

          <div className="fc-approach-photo">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>

          {/* RIGHT COLUMN */}

          <div className="fc-approach-content">
            <ol className="fc-approach-steps">
              {steps.map((step, index) => (
                <li key={step.title} className="fc-approach-card">
                  <span className="fc-approach-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3>{step.title}</h3>

                  <ul className="fc-approach-bullets">
                    {step.bullets.map((bullet) => (
                      <li key={bullet}>
                        <CheckIcon aria-hidden="true" />

                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* ==========================================
            DESCRIPTION + CTA
        ========================================== */}

        <div className="fc-approach-footer">
          <p>{description}</p>

          <div className="fc-approach-cta">
            <ContactButton className="w-fit text-center">
              Отримати безкоштовну консультацію
            </ContactButton>
          </div>
        </div>
      </div>
    </section>
  );
}
