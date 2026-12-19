"use client";

import Image from "next/image";
import { useState } from "react";
import { CheckIcon } from "@heroicons/react/24/outline";
import type { PpuRow } from "./PpuTypes";

type PpuTypesChristmasProps = {
  rows: PpuRow[];
};

// ==========================================
// TABS
// ==========================================

const tabs = [
  {
    label: "Відкритопористий",
    image: "/christmas/ppu-open-cell.webp",
  },
  {
    label: "Закритопористий",
    image: "/christmas/ppu-closed-cell.webp",
  },
  {
    label: "Ливарний",
    image: "/christmas/ppu-pour.webp",
  },
];

// ==========================================
// CHRISTMAS PPU TYPES
// ==========================================

export default function PpuTypesChristmas({ rows }: PpuTypesChristmasProps) {
  const [active, setActive] = useState(0);

  const row = rows[active];

  if (!row) return null;

  return (
    <section className="overflow-hidden bg-blue-50 lg:mx-6 lg:rounded-t-[90px]">
      <div className="fc-ppu-section">
        {/* ==========================================
            HEADER
        ========================================== */}

        <div className="fc-ppu-header">
          <h2>Види пінополіуретану</h2>

          <div
            className="fc-ppu-tabs"
            role="group"
            aria-label="Види пінополіуретану"
          >
            {tabs.map((tab, index) => (
              <button
                key={tab.label}
                type="button"
                onClick={() => setActive(index)}
                aria-pressed={active === index}
                className={active === index ? "is-active" : ""}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* ==========================================
            SLIDE
        ========================================== */}

        <div className="fc-ppu-slide" key={active}>
          {/* BACKGROUND PHOTO */}

          <div className="fc-ppu-photo">
            <Image
              src={tabs[active].image}
              alt={row.type}
              fill
              sizes="(min-width: 1024px) 90vw, 100vw"
              className="object-cover"
            />
          </div>

          {/* IMAGE OVERLAY */}

          <div className="fc-ppu-overlay" aria-hidden="true" />

          {/* ==========================================
              LEFT TEXT
          ========================================== */}

          <div className="fc-ppu-copy">
            <h3>{row.type}</h3>

            <p>Щільність: {row.density}</p>
          </div>

          {/* ==========================================
              INFORMATION CARD
          ========================================== */}

          <article className="fc-ppu-card">
            {/* USAGE */}

            <h4>Застосовується</h4>

            <ul>
              {row.usage.map((item) => (
                <li key={item}>
                  <CheckIcon aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* BENEFITS */}

            <h4>Переваги</h4>

            <ul>
              {row.benefits.map((item) => (
                <li key={item}>
                  <CheckIcon aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* NOTE */}

            {row.note && <p className="fc-ppu-note">{row.note}</p>}
          </article>
        </div>

        {/* ==========================================
            DISCLAIMER
        ========================================== */}

        <p className="fc-ppu-disclaimer">
          * Щільність вказана орієнтовно і може відрізнятися залежно від системи
          та умов нанесення.
        </p>
      </div>
    </section>
  );
}
