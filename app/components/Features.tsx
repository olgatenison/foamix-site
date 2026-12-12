import type { ReactNode } from "react";
import type { CurrencyDollarIcon } from "@heroicons/react/24/outline";

type Feature = {
  name: string;
  description: string;
  icon: typeof CurrencyDollarIcon;
};

type FeaturesProps = {
  title: ReactNode;
  features: Feature[];
};

export default function Features({ title, features }: FeaturesProps) {
  return (
    <section className="bg-white mx-auto max-w-7xl">
      <div className="px-6 lg:mx-8 py-20">
        <h2 className="lg:text-6xl font-semibold tracking-tight text-gray-900 text-balance text-center max-w-2xl lg:max-w-4xl mx-auto text-3xl">
          {title}
        </h2>

        <div className="mx-auto mt-16 max-w-2xl lg:mx-0 lg:max-w-none">
          <div className="grid grid-cols-1 gap-x-10 gap-y-10 text-base/7 text-gray-600 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-12">
            {features.map((feature) => (
              <div key={feature.name} className="flex items-start gap-x-4">
                <div className="shrink-0 size-10 rounded-full bg-(--blue) flex items-center justify-center">
                  <feature.icon
                    aria-hidden="true"
                    className="size-5 text-white"
                  />
                </div>

                <div>
                  <div className="font-semibold text-gray-900 pb-2">
                    {feature.name}
                  </div>

                  <div className="text-gray-500 text-base border-t pt-2 border-gray-300">
                    {feature.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
