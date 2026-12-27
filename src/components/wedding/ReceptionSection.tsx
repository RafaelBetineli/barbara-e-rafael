import { Sparkles, Shirt, Car, Info, type LucideIcon } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { Reveal } from "./Reveal";
import { reception } from "@/data/wedding";

const ICONS: Record<string, LucideIcon> = { Sparkles, Shirt, Car, Info };

export function ReceptionSection() {
  return (
    <section id="recepcao" className="py-14 sm:py-24 md:py-32 bg-secondary">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionTitle
          eyebrow="Depois do Sim"
          title="Música, brindes e pista aberta"
          subtitle="Alguns detalhes práticos para você chegar tranquilo e aproveitar a festa do começo ao fim."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
          {reception.map((it, i) => {
            const Icon = ICONS[it.icon] ?? Info;
            return (
              <Reveal key={it.title} delay={i * 80}>
                <div className="group relative h-full rounded-3xl bg-card border border-border p-5 sm:p-7 shadow-card hover:shadow-elegant hover:-translate-y-1.5 transition-all duration-500 overflow-hidden">
                  <div className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="inline-flex items-center justify-center size-10 sm:size-12 rounded-2xl bg-blush border border-primary/10 text-primary mb-3 sm:mb-5 group-hover:scale-110 transition-transform">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-display text-xl text-foreground">{it.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{it.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
