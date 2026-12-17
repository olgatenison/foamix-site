import Image from "next/image";
import { seasonal } from "../config/seasonal";
import { Snowflake, Snowfall } from "./HeroChristmas";

export default function ContactChristmasDecor() {
  if (!seasonal.christmas) return null;

  return (
    <div className="fc-contact-decor" aria-hidden="true">
      {/* ANIMATED SNOWFALL */}

      <Snowfall />

      {/* DECORATIVE SNOWFLAKES */}

      <Snowflake className="fc-contact-flake fc-contact-flake-1" />

      <Snowflake className="fc-contact-flake fc-contact-flake-2" />

      <Snowflake className="fc-contact-flake fc-contact-flake-3" />

      <Snowflake className="fc-contact-flake fc-contact-flake-4" />

      <Snowflake className="fc-contact-flake fc-contact-flake-5" />

      <Snowflake className="fc-contact-flake fc-contact-flake-6" />

      {/* LEFT CHRISTMAS TREE */}

      <Image
        src="/christmas/snow-tree.webp"
        alt=""
        width={640}
        height={960}
        className="fc-contact-tree fc-contact-tree-left"
      />

      {/* RIGHT CHRISTMAS TREE */}

      <Image
        src="/christmas/snow-tree.webp"
        alt=""
        width={640}
        height={960}
        className="fc-contact-tree fc-contact-tree-right"
      />
    </div>
  );
}
