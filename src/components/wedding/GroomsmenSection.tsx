import { SectionTitle } from "./SectionTitle";
import { Reveal } from "./Reveal";
import { BotanicalCrest } from "./Ornaments";
import { groomsmen } from "@/data/groomsmen";

export function GroomsmenSection() {
  return (
    <section
      id="padrinhos"
      className="relative py-14 sm:py-24 md:py-32 bg-gradient-to-b from-background via-champagne/45 to-background overflow-hidden"
    >
      <div className="pointer-events-none absolute top-20 right-[-10%] h-80 w-80 rounded-full bg-blush/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionTitle
          eyebrow="No Altar Conosco"
          title="Quem escolhemos para caminhar ao nosso lado"
          subtitle="Familiares e amigos que iluminam nossas vidas e serão testemunhas do nosso SIM!"
        />

        {groomsmen.length === 0 ? (
          <Reveal variant="scale">
            <div className="relative mx-auto max-w-lg rounded-[2rem] border border-border/80 bg-card/85 backdrop-blur-sm p-2 sm:p-3 shadow-elegant">
              <div className="rounded-[1.5rem] border border-dashed border-gold/45 bg-gradient-blush/55 px-4 py-7 sm:px-6 sm:py-12 text-center">
                <BotanicalCrest className="hidden sm:block mx-auto mb-4 h-5 w-10 text-gold" />
                <div className="mx-auto mb-3 sm:mb-5 flex justify-center gap-2" aria-hidden>
                  <span className="h-2.5 w-2.5 rounded-full bg-sun animate-pulse" />
                  <span
                    className="h-2.5 w-2.5 rounded-full bg-coral animate-pulse"
                    style={{ animationDelay: "200ms" }}
                  />
                  <span
                    className="h-2.5 w-2.5 rounded-full bg-poppy animate-pulse"
                    style={{ animationDelay: "400ms" }}
                  />
                  <span
                    className="h-2.5 w-2.5 rounded-full bg-rose animate-pulse"
                    style={{ animationDelay: "600ms" }}
                  />
                </div>
                <p className="font-display text-xl sm:text-2xl text-balance text-foreground">
                  Implementação em andamento
                </p>
                <p className="mt-2 text-[11px] sm:text-xs text-balance uppercase tracking-[0.14em] sm:tracking-[0.26em] text-muted-foreground">
                  Em breve, cada rosto especial por aqui
                </p>
              </div>
            </div>
          </Reveal>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-5 sm:gap-6 md:gap-8">
            {groomsmen.map((person, idx) => (
              <Reveal key={person.name} delay={idx * 100}>
                <div className="group">
                  <div className="relative overflow-hidden rounded-3xl border border-border/70 shadow-card aspect-square bg-blush transition-all duration-500 group-hover:shadow-elegant group-hover:-translate-y-1">
                    {person.fit === "contain" ? (
                      <div className="relative w-full h-full overflow-hidden">
                        <img
                          src={person.image}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 w-full h-full object-cover scale-125 blur-2xl opacity-25"
                        />

                        <img
                          src={person.image}
                          alt={person.name}
                          loading="lazy"
                          width={600}
                          height={800}
                          className="relative z-10 w-full h-full object-contain transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      </div>
                    ) : (
                      <img
                        src={person.image}
                        alt={person.name}
                        loading="lazy"
                        width={600}
                        height={800}
                        style={{ objectPosition: person.position ?? "50% 50%" }}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    )}
                    <div className="pointer-events-none absolute inset-2.5 rounded-2xl border border-white/25 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  <div className="mt-3 sm:mt-5 text-center">
                    <h3 className="font-display text-base sm:text-lg md:text-xl text-balance text-foreground">
                      {person.name}
                    </h3>
                    <div className="mt-2 hidden sm:inline-flex items-center gap-1.5">
                      <span className="inline-block w-5 h-px bg-gold/60" />
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary/50" />
                      <span className="inline-block w-5 h-px bg-gold/60" />
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
