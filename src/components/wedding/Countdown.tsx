import { useEffect, useState } from "react";
import { wedding } from "@/data/wedding";
import { cn } from "@/lib/utils";

const WEDDING_DATE = new Date(wedding.dateISO).getTime();

function calc() {
  const diff = Math.max(0, WEDDING_DATE - Date.now());
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff / 3600000) % 24);
  const m = Math.floor((diff / 60000) % 60);
  const s = Math.floor((diff / 1000) % 60);
  return { d, h, m, s };
}

interface CountdownProps {
  variant?: "light" | "dark";
}

export function Countdown({ variant = "light" }: CountdownProps) {
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    setT(calc());
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, []);

  const items = [
    { v: t.d, l: "Dias" },
    { v: t.h, l: "Horas" },
    { v: t.m, l: "Min" },
    { v: t.s, l: "Seg" },
  ];

  const isLight = variant === "light";

  return (
    <div className="grid grid-cols-4 divide-x divide-current/25 hero-wide:divide-x-0 hero-wide:flex hero-wide:flex-wrap items-center justify-center hero-wide:gap-4">
      {items.map((i, idx) => (
        <div key={i.l} className="flex items-center justify-center hero-wide:gap-4">
          <div
            className={cn(
              "relative overflow-hidden hero-wide:rounded-2xl hero-wide:backdrop-blur-xl hero-wide:border hero-wide:px-6 hero-wide:py-4 hero-wide:min-w-[98px] text-center transition-all duration-300 hover:-translate-y-0.5",
              isLight
                ? "hero-wide:bg-white/12 hero-wide:border-white/25 text-white hero-wide:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.45)] hero-wide:hover:bg-white/18"
                : "hero-wide:bg-white hero-wide:border-border text-foreground hero-wide:shadow-card",
            )}
          >
            {/* Subtle top glass sheen */}
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute hidden hero-wide:block inset-x-3 top-0 h-px",
                isLight
                  ? "bg-gradient-to-r from-transparent via-white/55 to-transparent"
                  : "bg-gradient-to-r from-transparent via-gold/40 to-transparent",
              )}
            />
            <div className="font-display text-2xl hero-wide:text-4xl leading-none tabular-nums">
              {String(i.v).padStart(2, "0")}
            </div>
            <div
              className={cn(
                "mt-1 hero-wide:mt-2 text-[10px] hero-wide:text-xs uppercase tracking-[0.15em] hero-wide:tracking-[0.25em]",
                isLight ? "text-white/75" : "text-muted-foreground",
              )}
            >
              {i.l}
            </div>
          </div>
          {idx < items.length - 1 && (
            <span
              aria-hidden="true"
              className={cn(
                "hidden hero-wide:inline-block h-1.5 w-1.5 rounded-full",
                isLight ? "bg-sun/70" : "bg-gold/50",
              )}
            />
          )}
        </div>
      ))}
    </div>
  );
}
