"use client";

import { MinusSmallIcon, PlusSmallIcon } from "@heroicons/react/24/outline";
import { useState } from "react";

type Faq = {
  question: string;
  answer: string;
};

type FAQProps = {
  description: string;
  faqs: Faq[];
};

function FaqItem({
  faq,
  index,
  openIndex,
  toggleItem,
}: {
  faq: Faq;
  index: number;
  openIndex: number | null;
  toggleItem: (index: number) => void;
}) {
  const isOpen = openIndex === index;

  return (
    <div className="rounded-3xl bg-white/80 p-6 shadow-sm ring-1 ring-black/5">
      <button
        type="button"
        onClick={() => toggleItem(index)}
        aria-expanded={isOpen}
        className="flex w-full items-start justify-between gap-6 text-left text-gray-900"
      >
        <span className="text-base/7 font-semibold">{faq.question}</span>

        <span className="mt-1 flex h-7 shrink-0 items-center text-[#00a0e3]">
          {isOpen ? (
            <MinusSmallIcon aria-hidden="true" className="size-6" />
          ) : (
            <PlusSmallIcon aria-hidden="true" className="size-6" />
          )}
        </span>
      </button>

      <div
        className={`grid overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen
            ? "mt-3 grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="pr-12 text-base/7 text-gray-600">{faq.answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ({ description, faqs }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const leftCol = faqs.filter((_, i) => i % 2 === 0);
  const rightCol = faqs.filter((_, i) => i % 2 !== 0);

  return (
    <section className="lg:mx-8 bg-blue-50 lg:rounded-[90px]">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <h2 className="text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
          Поширені запитання
        </h2>

        <p className="mt-4 max-w-2xl text-base/7 text-gray-600">
          {description}
        </p>

        {/* DESKTOP */}
        <div className="mt-16 hidden gap-6 lg:flex">
          <div className="flex flex-1 flex-col gap-6 items-start *:w-full">
            {leftCol.map((faq) => {
              const index = faqs.indexOf(faq);

              return (
                <FaqItem
                  key={faq.question}
                  faq={faq}
                  index={index}
                  openIndex={openIndex}
                  toggleItem={toggleItem}
                />
              );
            })}
          </div>

          <div className="flex flex-1 flex-col gap-6 items-start *:w-full">
            {rightCol.map((faq) => {
              const index = faqs.indexOf(faq);

              return (
                <FaqItem
                  key={faq.question}
                  faq={faq}
                  index={index}
                  openIndex={openIndex}
                  toggleItem={toggleItem}
                />
              );
            })}
          </div>
        </div>

        {/* MOBILE */}
        <div className="mt-16 flex flex-col gap-6 lg:hidden">
          {faqs.map((faq, index) => (
            <FaqItem
              key={faq.question}
              faq={faq}
              index={index}
              openIndex={openIndex}
              toggleItem={toggleItem}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
