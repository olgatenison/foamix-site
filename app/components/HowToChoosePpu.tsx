import Image from "next/image";

type HowToChoosePpuProps = {
  title: string;
  introText: string;
  items: string[];
  imageSrc: string;
  imageAlt: string;
  buttonText: string;
  helperText: string;
};

export default function HowToChoosePpu({
  title,
  introText,
  items,
  imageSrc,
  imageAlt,
  buttonText,
  helperText,
}: HowToChoosePpuProps) {
  return (
    <section className="relative mx-0 lg:mx-6 bg-white pb-5">
      <div className="absolute inset-x-0 top-0 h-1/3 bg-blue-50 rounded-b-0 lg:rounded-b-[90px]" />

      <div className="relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 max-w-7xl mx-auto px-6 gap-12 lg:gap-16">
          {/* LEFT */}
          <div className="relative mx-auto w-full max-w-140 lg:ml-auto lg:max-w-150">
            <Image
              width={600}
              height={600}
              src={imageSrc}
              alt={imageAlt}
              className="w-full h-70 sm:h-90 lg:h-130 object-cover md:rounded-4xl rounded-2xl lg:rounded-[56px] bg-gray-50 shadow-sm"
            />
          </div>

          {/* RIGHT */}
          <div className="p-3 mx-auto w-full max-w-140">
            <h2 className="lg:text-5xl font-semibold tracking-tight text-gray-900 text-balance max-w-lg hyphens-auto text-3xl">
              {title}
            </h2>

            <p className="mt-2 md:mt-8 text-base text-gray-700 max-w-xl">
              {introText}
            </p>

            <ul className="mt-12 space-y-4 text-gray-900">
              {items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Image
                    src="/avatar.webp"
                    alt="Логотип"
                    width={24}
                    height={24}
                    className="h-6 w-6 rounded-md object-cover"
                    priority
                  />
                  <span className="text-base text-gray-800">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex gap-3 items-center flex-wrap">
              <div className="flex items-center">
                <a
                  href="#contact"
                  className="bg-(--blue) px-5 py-4 text-sm font-semibold text-white shadow-sm hover:bg-(--hover-blue) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--blue) uppercase rounded-full shrink-0"
                >
                  {buttonText}
                </a>
              </div>

              <p className="text-sm text-gray-700 max-w-[320px]">
                {helperText}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
