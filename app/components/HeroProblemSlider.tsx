"use client";

import Image from "next/image";
import { useState } from "react";

import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ArrowDownRightIcon,
} from "@heroicons/react/24/outline";

type Problem = {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  date: string;
};

type HeroProblemSliderProps = {
  posts: Problem[];
};

const ITEMS_PER_PAGE = 2;

export default function HeroProblemSlider({ posts }: HeroProblemSliderProps) {
  const [page, setPage] = useState(0);

  const totalPages = Math.ceil(posts.length / ITEMS_PER_PAGE);

  if (!posts.length) return null;

  const start = page * ITEMS_PER_PAGE;

  const visiblePosts = posts.slice(start, start + ITEMS_PER_PAGE);

  const nextPage = () => {
    setPage((prev) => (prev + 1) % totalPages);
  };

  const previousPage = () => {
    setPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  return (
    <div
      className="fc-problem-slider"
      aria-label="Проблеми, які вирішує утеплення"
    >
      {/* SLIDER NAVIGATION */}

      <div className="fc-problem-navigation">
        <span>Які проблеми вирішує ППУ?</span>

        {totalPages > 1 && (
          <div className="fc-problem-arrows">
            <button
              type="button"
              onClick={previousPage}
              aria-label="Попередні картки"
            >
              <ChevronLeftIcon className="size-3" />
            </button>

            <button
              type="button"
              onClick={nextPage}
              aria-label="Наступні картки"
            >
              <ChevronRightIcon className="size-3" />
            </button>
          </div>
        )}
      </div>

      {/* PROBLEM CARDS */}

      <div className="fc-problem-cards">
        {visiblePosts.map((post) => (
          <a key={post.id} href="#solving" className="fc-problem-card">
            <div className="fc-problem-image">
              <Image
                src={post.imageUrl}
                alt=""
                fill
                sizes="300px"
                className="object-cover"
              />
            </div>

            <div className="fc-problem-content">
              <h3>{post.date}</h3>

              <span className="fc-problem-link">
                Дізнатися про рішення
                <ArrowDownRightIcon aria-hidden="true" className="size-4" />
              </span>
            </div>
          </a>
        ))}
      </div>

      {/* PAGINATION */}

      {totalPages > 1 && (
        <div className="fc-problem-pagination">
          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setPage(index)}
              aria-label={`Сторінка ${index + 1}`}
              aria-current={page === index ? "true" : undefined}
              className={page === index ? "is-active" : ""}
            />
          ))}
        </div>
      )}
    </div>
  );
}
