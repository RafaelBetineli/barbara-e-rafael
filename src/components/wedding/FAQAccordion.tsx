import { useState } from "react";
import { Plus } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";
import { faqs, faqSubtitle, faqTitle } from "@/data/faq";

export function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-14 sm:py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <SectionTitle eyebrow="Dúvidas Comuns" title={faqTitle} subtitle={faqSubtitle} />

        <ul className="divide-y divide-gold/25 border-y border-gold/25">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal as="li" key={f.q} className="relative">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${i}`}
                  className="w-full flex items-center justify-between gap-3 sm:gap-4 text-left px-1 py-4 sm:px-3 sm:py-5 rounded-lg focus-visible:outline-2 focus-visible:outline-primary hover:text-primary aria-expanded:text-primary"
                >
                  <span className="font-display text-base md:text-lg">{f.q}</span>
                  <span
                    className={cn(
                      "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border motion-safe:transition-all motion-safe:duration-300",
                      isOpen
                        ? "border-primary/30 bg-blush text-primary rotate-45"
                        : "border-border text-primary",
                    )}
                  >
                    <Plus size={16} aria-hidden="true" />
                  </span>
                </button>
                <div
                  id={`faq-answer-${i}`}
                  inert={!isOpen}
                  aria-hidden={!isOpen}
                  className={cn(
                    "grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-300 ease-out",
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-1 pb-5 sm:pl-3 sm:pr-14 sm:pb-6 text-sm md:text-base text-muted-foreground leading-relaxed">
                      {f.a}
                      {f.rsvp && (
                        <a
                          href="#rsvp"
                          className="mt-2 flex min-h-11 w-fit items-center font-medium text-primary hover:underline"
                        >
                          Confirmar presença
                        </a>
                      )}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
