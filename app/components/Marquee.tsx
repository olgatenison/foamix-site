import React from "react";

type MarqueeProps = {
  items: string[];
};

function MarqueeItems({ items }: MarqueeProps) {
  return (
    <>
      {items.map((item, index) => (
        <React.Fragment key={index}>
          <span>{item}</span>
          <span>•</span>
        </React.Fragment>
      ))}
    </>
  );
}

export default function Marquee({ items }: MarqueeProps) {
  return (
    <div className="bg-(--blue) text-white uppercase text-sm font-semibold tracking-wide">
      <div className="overflow-hidden py-2">
        <div className="flex flex-row gap-6 whitespace-nowrap animate-marquee-scroll">
          <MarqueeItems items={items} />
          <MarqueeItems items={items} />
          <MarqueeItems items={items} />
          <MarqueeItems items={items} />
        </div>
      </div>
    </div>
  );
}
