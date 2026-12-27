import { useState } from "react";
import { Plus } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";
import { faqs as FAQS } from "@/data/faq";

export function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-14 sm:py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <SectionTitle
          eyebrow="Dúvidas Comuns"
          title="Para organizar sua vinda"
          subtitle="Respostas rápidas sobre o dia, o local e a confirmação."
        />

        <Reveal>
          <ul className="space-y-2.5 sm:space-y-3.5">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <li
                  key={f.q}
                  className={cn(
                    "relative overflow-hidden rounded-2xl border bg-card transition-all duration-300",
                    isOpen
                      ? "border-primary/40 shadow-soft"
                      : "border-border shadow-card hover:border-primary/25",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute left-0 top-3 bottom-3 w-1 rounded-r-full bg-gradient-to-b from-sun via-primary to-rose transition-opacity duration-300",
                      isOpen ? "opacity-100" : "opacity-0",
                    )}
                  />
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-3 sm:gap-4 text-left px-4 py-4 sm:px-6 sm:py-5"
                  >
                    <span className="flex items-baseline gap-3.5">
                      <span className="hidden sm:inline font-display text-xs tracking-[0.2em] text-gold tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-base md:text-lg text-foreground">
                        {f.q}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                        isOpen
                          ? "border-primary/30 bg-blush text-primary rotate-45"
                          : "border-border text-primary",
                      )}
                    >
                      <Plus size={16} />
                    </span>
                  </button>
                  <div
                    className={cn(
                      "grid transition-all duration-500 ease-out",
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-4 pb-4 sm:pl-14 sm:pr-6 sm:pb-6 text-sm md:text-base text-muted-foreground leading-relaxed">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
