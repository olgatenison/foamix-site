import Image from "next/image";
import type { ReactNode } from "react";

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

export default function Hero({
  subtitle,
  title,
  description,
  buttonText,
  imageSrc,
  imageAlt,
  imagePosition = "object-top-right",
  badge,
}: HeroProps) {
  return (
    <div className="bg-blue-50 lg:mx-8 lg:rounded-b-[90px]">
      <div className="mx-auto max-w-7xl px-6 pb-10 md:pb-18 pt-10 lg:flex lg:items-center lg:gap-6 lg:justify-between">
        {/* LEFT */}
        <div className="mx-auto lg:max-w-xl shrink-0">
          <div className="inline-flex items-center gap-4 pb-10">
            <Image
              src="/avatar.webp"
              alt="Логотип foamix"
              width={24}
              height={24}
              className="h-6 w-6 rounded-md object-cover"
              priority
            />
            <span className="text-pretty text-lg font-medium text-gray-500">
              {subtitle}
            </span>
          </div>

          <h1 className="text-2xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-gray-900 text-balance">
            {title}
          </h1>

          <p className="mt-8 sm:mt-12 text-balance text-lg font-medium text-gray-500">
            {description}
          </p>

          <div className="mt-10 flex items-center gap-x-6">
            <a
              href="#contact"
              className="bg-(--blue) px-5 py-4 text-sm font-semibold text-white shadow-sm hover:bg-(--hover-blue) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--blue) uppercase rounded-full"
            >
              {buttonText}
            </a>
          </div>
        </div>

        {/* RIGHT */}
        <div className="mt-12 lg:mt-0 w-full">
          <div className="relative mx-auto w-full lg:max-w-130 lg:ml-auto">
            <Image
              alt={imageAlt}
              src={imageSrc}
              width={1500}
              height={1500}
              className={`w-full h-70 sm:h-90 lg:h-130 object-cover ${imagePosition} rounded-2xl sm:rounded-4xl lg:rounded-[56px] bg-gray-50 shadow-sm`}
              priority
            />

            {/* BADGE */}
            <div
              className="
                absolute
                top-70 sm:top-0 lg:top-1/2
                left-1/2 sm:left-120 lg:left-auto
                right-auto lg:right-10
                -translate-x-1/2 lg:translate-x-1/2
                -translate-y-1/2
                z-12
                text-center px-4
                bg-(--blue)
                rounded-full h-40 w-40
                text-white
                flex flex-col justify-center items-center
                shadow-lg
              "
            >
              {badge}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
