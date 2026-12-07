import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/** Minimalist 4-petal botanical blossom used as an editorial crest across sections. */
export function BotanicalCrest({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 20"
      fill="none"
      aria-hidden="true"
      className={cn("h-4 w-8 text-gold/80", className)}
    >
      <path
        d="M2 10h9M25 10h9"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.65"
      />
      <path
        d="M18 3.5c1.5 2.4 1.5 4.2 0 6.5-1.5-2.3-1.5-4.1 0-6.5Zm0 13c1.5-2.4 1.5-4.2 0-6.5-1.5 2.3-1.5 4.1 0 6.5ZM11.5 10c2.4-1.5 4.2-1.5 6.5 0-2.3 1.5-4.1 1.5-6.5 0Zm13 0c-2.4-1.5-4.2-1.5-6.5 0 2.3 1.5 4.1 1.5 6.5 0Z"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="10" r="1.4" fill="currentColor" />
    </svg>
  );
}

interface MoteSpec {
  left: string;
  top: string;
  size: number;
  duration: string;
  delay: string;
}

const DEFAULT_MOTES: MoteSpec[] = [
  { left: "12%", top: "24%", size: 5, duration: "6.5s", delay: "0s" },
  { left: "26%", top: "68%", size: 4, duration: "8.2s", delay: "1.1s" },
  { left: "42%", top: "18%", size: 6, duration: "7.4s", delay: "2.3s" },
  { left: "61%", top: "74%", size: 4, duration: "6.8s", delay: "0.7s" },
  { left: "78%", top: "26%", size: 5, duration: "9s", delay: "1.8s" },
  { left: "88%", top: "58%", size: 4, duration: "7.1s", delay: "2.9s" },
];

/** Soft floating sunlight bokeh motes for atmospheric hero/venue cards. */
export function SunMotes({
  className,
  tone = "sun",
}: {
  className?: string;
  tone?: "sun" | "warm";
}) {
  const colorCls =
    tone === "sun"
      ? "bg-sun/65 shadow-[0_0_14px_rgba(255,214,102,0.75)]"
      : "bg-amber-200/60 shadow-[0_0_12px_rgba(253,224,142,0.7)]";

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {DEFAULT_MOTES.map((m, i) => (
        <span
          key={i}
          className={cn("animate-float-mote absolute rounded-full blur-[0.5px]", colorCls)}
          style={
            {
              left: m.left,
              top: m.top,
              width: `${m.size}px`,
              height: `${m.size}px`,
              "--mote-duration": m.duration,
              "--mote-delay": m.delay,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
