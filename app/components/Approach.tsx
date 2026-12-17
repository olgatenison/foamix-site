import Image from "next/image";
import type { SVGProps } from "react";
import { seasonal } from "../config/seasonal";

type ApproachStep = {
  title: string;
  bullets: string[];
};

type ApproachProps = {
  description: string;
  imageSrc: string;
  imageAlt: string;
  steps: ApproachStep[];
};

function CheckIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M20 7L9 18l-5-5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Approach({
  description,
  imageSrc,
  imageAlt,
  steps,
}: ApproachProps) {
  return (
    <section id="approach" className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          {/* LEFT COLUMN */}

          <div>
            <div className="max-w-xl">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-gray-900 max-w-2xl text-balance">
                Наш підхід до роботи
              </h2>

              <p className="mt-4 text-base leading-7 text-slate-600">
                {description}
              </p>
            </div>

            {/* IMAGE */}

            <div className="relative mt-8">
              <div className="relative overflow-hidden rounded-3xl bg-slate-100 shadow-sm ring-1 ring-black/5">
                <div className="relative aspect-3/4 w-full">
                  <Image
                    src={imageSrc}
                    alt={imageAlt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 520px, 100vw"
                  />
                </div>

                <div className="absolute inset-0 bg-linear-to-t from-black/25 via-black/0 to-black/0" />
              </div>

              {/* FLOATING BADGE */}

              <div className="pointer-events-none absolute -right-3 top-8 sm:-right-6 sm:top-10">
                {seasonal.christmas ? (
                  /* CHRISTMAS BADGE */

                  <div className="fc-approach-badge">
                    <div className="fc-approach-badge-content">
                      Безкоштовна
                      <br />
                      консультація
                    </div>
                  </div>
                ) : (
                  /* STANDARD BADGE */

                  <div className="grid h-32 w-32 place-items-center rounded-full bg-(--blue) text-center shadow-lg ring-1 ring-black/10 sm:h-36 sm:w-36">
                    <div className="px-4 text-sm font-semibold leading-tight text-white">
                      Безкоштовна
                      <br />
                      консультація
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}

          <div>
            <ol className="space-y-3">
              {steps.map((s, idx) => {
                const number = String(idx + 1).padStart(2, "0");

                return (
                  <li key={s.title} className="bg-white p-5">
                    <div className="flex items-start gap-4">
                      {/* STEP NUMBER */}

                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-(--blue) text-sm font-semibold text-white">
                        {number}
                      </div>

                      {/* STEP CONTENT */}

                      <div className="min-w-0">
                        <div className="text-base font-semibold text-slate-900 pb-3">
                          {s.title}
                        </div>

                        <ul className="pt-2 space-y-1 border-gray-300 border-t">
                          {s.bullets.map((b) => (
                            <li key={b} className="flex items-start gap-2">
                              <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-(--blue)" />

                              <span className="text-sm leading-6 text-slate-600">
                                {b}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
