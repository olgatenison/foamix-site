import { seasonal } from "../config/seasonal";
import type { ReactNode } from "react";

type ContactButtonProps = {
  children: ReactNode;
  href?: string;
  className?: string;
};

function Snowflake() {
  return (
    <svg
      viewBox="-50 -50 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="fc-button-icon"
      aria-hidden="true"
    >
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path d="M0 0V-44 M-10 -34L0 -24L10 -34 M-7 -19L0 -12L7 -19" />
        </g>
      ))}
    </svg>
  );
}

export default function ContactButton({
  children,
  href = "#contact",
  className = "",
}: ContactButtonProps) {
  const buttonClass = seasonal.christmas
    ? "fc-button fc-button-inline"
    : "inline-flex items-center justify-center bg-(--blue) px-5 py-4 text-sm font-semibold text-white shadow-sm hover:bg-(--hover-blue) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--blue) uppercase rounded-full";

  return (
    <a href={href} className={`${buttonClass} ${className}`}>
      <span>{children}</span>

      {seasonal.christmas && <Snowflake />}
    </a>
  );
}
