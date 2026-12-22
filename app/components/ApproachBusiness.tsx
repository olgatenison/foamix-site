"use client";

import { useId, useState } from "react";

import { CheckIcon, PlusIcon, MinusIcon } from "@heroicons/react/24/outline";

import ContactButton from "./ContactButton";

// ==========================================
// TYPES
// ==========================================

type ApproachStep = {
  title: string;
  bullets: string[];
};

type ApproachBusinessProps = {
  description: string;
  steps: ApproachStep[];
};

// ==========================================
// INTERACTIVE CARDS ROW
// ==========================================

function ApproachRow({ steps }: { steps: ApproachStep[] }) {
  const [active, setActive] = useState<number | null>(0);

  const rowId = useId();

  return (
    <div className="fc-business-approach-row">
      {steps.map((step, index) => {
        const isOpen = active === index;

        const buttonId = `${rowId}-button-${index}`;
        const panelId = `${rowId}-panel-${index}`;

        return (
          <article
            key={step.title}
            className={`fc-business-approach-card ${isOpen ? "is-active" : ""}`}
            onPointerEnter={(event) => {
              if (
                event.pointerType === "mouse" &&
                window.matchMedia("(min-width: 1024px) and (hover: hover)")
                  .matches
              ) {
                setActive(index);
              }
            }}
          >
            {/* CARD HEADER */}

            <h3 className="fc-business-approach-heading">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() =>
                  setActive((previous) => (previous === index ? null : index))
                }
              >
                <span>{step.title}</span>

                <span className="fc-business-approach-icon" aria-hidden="true">
                  {isOpen ? <MinusIcon /> : <PlusIcon />}
                </span>
              </button>
            </h3>

            {/* EXPANDABLE CONTENT */}

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className="fc-business-approach-panel"
            >
              <div>
                <ul>
                  {step.bullets.map((bullet) => (
                    <li key={bullet}>
                      <CheckIcon aria-hidden="true" />

                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

// ==========================================
// BUSINESS APPROACH SECTION
// ==========================================

export default function ApproachBusiness({
  description,
  steps,
}: ApproachBusinessProps) {
  const rows = Array.from({ length: Math.ceil(steps.length / 3) }, (_, index) =>
    steps.slice(index * 3, index * 3 + 3),
  );

  return (
    <section
      id="approach"
      className="fc-business-approach"
      aria-labelledby="business-approach-title"
    >
      <div className="fc-business-approach-container">
        {/* TITLE */}

        <header className="fc-business-approach-header">
          <h2 id="business-approach-title">Наш підхід до роботи</h2>
        </header>

        {/* INTERACTIVE CARDS */}

        <div className="fc-business-approach-grid">
          {rows.map((row, index) => (
            <ApproachRow key={index} steps={row} />
          ))}
        </div>

        {/* DESCRIPTION & CTA */}

        <div className="fc-business-approach-footer">
          <p>{description}</p>

          <div className="fc-business-approach-cta">
            <ContactButton>Отримати безкоштовну консультацію</ContactButton>
          </div>
        </div>
      </div>
    </section>
  );
}
