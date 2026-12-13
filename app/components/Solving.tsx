import Image from "next/image";
import type { ReactNode } from "react";

type Post = {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  date: string;
};

type SolvingProps = {
  posts: Post[];
  description: string;
  ctaTitle: ReactNode;
  ctaDescription: string;
  buttonText: string;
};

function ProblemCard({
  post,
  priority = false,
}: {
  post: Post;
  priority?: boolean;
}) {
  return (
    <article className="group relative flex h-full flex-col border-b border-gray-300 pb-2">
      <div className="relative w-full overflow-visible">
        <div className="absolute left-4 -top-4 z-10 rounded-full bg-(--blue) px-4 py-2 text-sm font-medium text-white shadow-md">
          {post.date}
        </div>

        <div className="overflow-hidden rounded-2xl bg-gray-100">
          <Image
            width={800}
            height={450}
            src={post.imageUrl}
            alt={post.date}
            className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            priority={priority}
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-gray-900/10"
        />
      </div>

      <div className="mt-6 flex flex-1 flex-col">
        <h3 className="text-lg font-semibold leading-6 text-gray-900">
          {post.title}
        </h3>

        <p className="mt-auto pb-5 pt-4 text-base leading-6 text-gray-500">
          <span className="font-semibold text-(--blue)">Рішення:</span>{" "}
          {post.description}
        </p>
      </div>
    </article>
  );
}

// ==========================================
// CTA
// ==========================================

function SolvingCTA({
  title,
  description,
  buttonText,
}: {
  title: ReactNode;
  description: string;
  buttonText: string;
}) {
  return (
    <article className="relative flex h-full flex-col items-end justify-end px-2 py-6 text-right lg:px-8 lg:py-12">
      <p className="text-2xl font-semibold tracking-tight text-gray-900">
        {title}
      </p>

      <a
        href="#contact"
        className="mt-6 inline-flex items-center justify-center rounded-full bg-(--blue) px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
      >
        {buttonText}
      </a>

      <p className="mt-6 max-w-full text-base leading-6 text-gray-500 md:max-w-sm">
        {description}
      </p>
    </article>
  );
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function Solving({
  posts,
  description,
  ctaTitle,
  ctaDescription,
  buttonText,
}: SolvingProps) {
  const [featured, ...rest] = posts;

  if (!featured) return null;

  return (
    <section className="py-10 md:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* SECTION TITLE */}

        <div className="mx-auto max-w-2xl text-center">
          <h2 className="max-w-2xl text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl lg:pl-8 lg:text-6xl">
            Які проблеми вирішує утеплення пінополіуретаном
          </h2>

          <p className="mt-2 text-lg/8 text-gray-600">{description}</p>
        </div>

        {/* MOBILE */}

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:hidden">
          <ProblemCard post={featured} priority />

          {rest.map((post) => (
            <ProblemCard key={post.id} post={post} />
          ))}

          <SolvingCTA
            title={ctaTitle}
            description={ctaDescription}
            buttonText={buttonText}
          />
        </div>

        {/* DESKTOP */}

        <div className="hidden lg:block">
          {/* FEATURED CARD */}

          <article className="mt-16">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-24">
              <div className="order-1 lg:order-2">
                <div className="relative w-full overflow-visible">
                  <div className="absolute left-4 -top-4 z-10 rounded-full bg-(--blue) px-4 py-2 text-sm font-medium text-white shadow-md lg:hidden">
                    {featured.date}
                  </div>

                  <div className="overflow-hidden rounded-2xl bg-gray-100">
                    <Image
                      width={1200}
                      height={700}
                      src={featured.imageUrl}
                      alt={featured.date}
                      className="aspect-video w-full object-cover"
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      priority
                    />
                  </div>

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-gray-900/10"
                  />
                </div>
              </div>

              <div className="order-2 lg:order-1">
                <div className="mt-6 hidden rounded-full bg-(--blue) px-4 py-2 text-sm font-medium text-white lg:inline-flex">
                  {featured.date}
                </div>

                <h3 className="border-b border-gray-300 pb-12 pt-8 text-3xl font-semibold text-gray-900">
                  {featured.title}
                </h3>

                <p className="mt-auto pb-5 pt-4 text-base leading-6 text-gray-500">
                  <span className="font-semibold text-(--blue)">Рішення:</span>{" "}
                  {featured.description}
                </p>
              </div>
            </div>
          </article>

          {/* OTHER CARDS + CTA */}

          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            {rest.map((post) => (
              <ProblemCard key={post.id} post={post} />
            ))}

            <SolvingCTA
              title={ctaTitle}
              description={ctaDescription}
              buttonText={buttonText}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
