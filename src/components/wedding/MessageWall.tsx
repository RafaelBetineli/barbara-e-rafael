import { useQuery } from "@tanstack/react-query";
import { MessageCircleHeart, PenLine, Quote } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { Reveal } from "./Reveal";
import { loadPublicMessages } from "@/lib/backend";

export function MessageWall() {
  const query = useQuery({
    queryKey: ["public-rsvp-messages"],
    queryFn: loadPublicMessages,
    staleTime: 60_000,
  });
  const messages = query.data ?? [];

  return (
    <section className="relative py-14 sm:py-24 md:py-32 bg-gradient-blush overflow-hidden">
      <div className="pointer-events-none absolute -top-24 right-[-8%] h-72 w-72 rounded-full bg-sun/15 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <SectionTitle
          eyebrow="Recados para Nós"
          title="Carinho em forma de palavras"
          subtitle="Um cantinho para guardar os desejos, conselhos e abraços escritos por quem torce por nós."
        />

        {query.isLoading ? (
          <MessageSkeleton />
        ) : query.isError ? (
          <div className="rounded-3xl border border-border bg-card/75 backdrop-blur-sm px-4 py-6 sm:px-6 sm:py-10 text-center shadow-card">
            <p className="text-sm text-muted-foreground">
              Não foi possível carregar as mensagens agora.
            </p>
            <button
              type="button"
              onClick={() => void query.refetch()}
              className="mt-2 min-h-11 sm:min-h-0 sm:mt-3 text-sm font-medium text-primary hover:underline"
            >
              Tentar novamente
            </button>
          </div>
        ) : messages.length === 0 ? (
          <Reveal variant="scale">
            <div className="mx-auto max-w-xl rounded-[2rem] border border-border/80 bg-card/70 backdrop-blur-md p-2 sm:p-3 shadow-card">
              <div className="rounded-[1.5rem] border border-dashed border-gold/45 bg-background/60 px-4 py-6 sm:px-6 sm:py-12 text-center">
                <div className="mx-auto inline-flex size-11 sm:size-14 items-center justify-center rounded-2xl bg-blush text-primary shadow-card">
                  <MessageCircleHeart className="size-5 sm:size-7" />
                </div>
                <p className="mt-3 sm:mt-5 font-display text-xl sm:text-2xl text-balance text-foreground">
                  O mural espera o primeiro recado
                </p>
                <p className="mt-2 text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed">
                  Ao confirmar sua presença, marque a opção para publicar sua mensagem e inaugurar
                  este espaço.
                </p>
                <a
                  href="#rsvp"
                  className="mt-4 sm:mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-5 py-2.5 text-sm font-medium text-primary hover:bg-primary hover:text-primary-foreground transition-all"
                >
                  <PenLine size={14} />
                  Escrever recado
                </a>
              </div>
            </div>
          </Reveal>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {messages.map((item, index) => (
              <Reveal key={item.id} delay={(index % 3) * 80}>
                <article className="group h-full flex flex-col justify-between rounded-3xl bg-card/85 backdrop-blur-md border border-border p-5 sm:p-7 wrap-anywhere shadow-card hover:shadow-elegant hover:-translate-y-1 transition-all duration-500">
                  <div>
                    <Quote
                      className="text-primary/35 mb-3 transition-transform duration-500 group-hover:scale-110"
                      size={28}
                    />
                    <p className="whitespace-pre-wrap text-foreground/85 leading-relaxed italic">
                      “{item.message}”
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-border/60 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-blush border border-primary/15 flex items-center justify-center text-primary font-display text-sm shrink-0">
                      {item.name.charAt(0)}
                    </div>
                    <span className="text-sm font-medium text-foreground">{item.name}</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function MessageSkeleton() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-label="Carregando mensagens">
      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          className="h-52 animate-pulse rounded-3xl border border-border bg-card/60"
        />
      ))}
    </div>
  );
}
