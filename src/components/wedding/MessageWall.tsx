import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Feather, MessageCircleHeart, PenLine, Quote, Send, X } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { Reveal } from "./Reveal";
import { loadPublicMessages, submitMessage } from "@/lib/backend";

const messagesKey = ["public-messages"];

export function MessageWall() {
  const query = useQuery({
    queryKey: messagesKey,
    queryFn: loadPublicMessages,
    staleTime: 60_000,
  });
  const messages = query.data ?? [];

  return (
    <section
      id="recados"
      className="relative py-14 sm:py-24 md:py-32 bg-gradient-blush overflow-hidden"
    >
      <div className="pointer-events-none absolute -top-24 right-[-8%] h-72 w-72 rounded-full bg-sun/15 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <SectionTitle
          eyebrow="Recados para Nós"
          title="Carinho em forma de palavras"
          subtitle="Um cantinho para guardar os desejos, conselhos e abraços escritos por quem torce por nós."
        />

        {!query.isLoading && <MessageForm empty={query.isSuccess && messages.length === 0} />}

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
        ) : messages.length === 0 ? null : (
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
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

function MessageForm({ empty }: { empty: boolean }) {
  const client = useQueryClient();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [publish, setPublish] = useState(false);
  const submission = useMutation({
    mutationFn: submitMessage,
    onSuccess: (_, payload) => {
      setName("");
      setMessage("");
      setPublish(false);
      if (payload.message_public) {
        void client.invalidateQueries({ queryKey: messagesKey });
      }
    },
  });

  if (!open) {
    return (
      <Reveal variant="scale" className="text-center">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group mx-auto block max-w-xl rounded-[2rem] focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-4"
        >
          <span
            className={
              empty
                ? "block rounded-[2rem] border border-border/80 bg-card/70 p-2 shadow-card sm:p-3"
                : ""
            }
          >
            <span
              className={
                empty
                  ? "block rounded-[1.5rem] border border-dashed border-gold/45 bg-background/60 px-6 py-7 sm:px-14 sm:py-12"
                  : ""
              }
            >
              {empty && (
                <>
                  <span className="mx-auto flex size-11 items-center justify-center rounded-2xl bg-blush text-primary shadow-card sm:size-14">
                    <MessageCircleHeart aria-hidden="true" className="size-5 sm:size-7" />
                  </span>
                  <span className="mt-4 block font-display text-xl text-balance sm:text-2xl">
                    O mural espera o primeiro recado
                  </span>
                  <span className="mx-auto mt-2 block max-w-sm text-sm leading-relaxed text-muted-foreground">
                    Deixe um bilhete para nós. Se quiser, compartilhe suas palavras no mural.
                  </span>
                </>
              )}
              <span
                className={`inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-5 py-2.5 text-sm font-medium text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground ${empty ? "mt-5" : ""}`}
              >
                <PenLine size={14} aria-hidden="true" />
                {message || name ? "Continuar recado" : "Escrever recado"}
              </span>
            </span>
          </span>
        </button>
      </Reveal>
    );
  }

  return (
    <Reveal variant="scale">
      <form
        className="mx-auto max-w-xl rounded-[1.75rem] border border-gold/30 bg-card/95 px-5 py-6 shadow-card sm:p-9"
        onChange={() => {
          if (submission.isSuccess || submission.isError) submission.reset();
        }}
        onSubmit={(event) => {
          event.preventDefault();
          if (submission.isPending || !name.trim() || !message.trim()) return;
          submission.mutate({
            name: name.trim(),
            message: message.trim(),
            message_public: publish,
          });
        }}
      >
        <fieldset disabled={submission.isPending} className="min-w-0">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="guest-message"
              className="flex items-center gap-2 font-display text-xl italic sm:text-2xl"
            >
              <Feather size={18} className="text-primary" aria-hidden="true" />
              Um bilhete para os noivos
            </label>
            <button
              type="button"
              aria-label="Fechar bilhete"
              onClick={() => setOpen(false)}
              className="flex size-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-blush hover:text-primary"
            >
              <X size={18} />
            </button>
          </div>
          <textarea
            id="guest-message"
            autoFocus
            required
            rows={4}
            maxLength={2000}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Escreva aqui sua mensagem…"
            className="mt-4 block w-full resize-y rounded-md bg-[linear-gradient(transparent_calc(2rem_-_1px),var(--border)_calc(2rem_-_1px))] bg-[length:100%_2rem] px-1 text-base leading-8 placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-primary/40"
          />
          <label className="mt-5 flex flex-wrap items-baseline gap-x-2 gap-y-1 font-display text-lg italic">
            Com carinho,
            <input
              required
              autoComplete="name"
              aria-label="Seu nome no bilhete"
              maxLength={120}
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Seu nome"
              className="min-w-0 flex-1 border-b border-gold/40 bg-transparent px-1 py-1 text-primary placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
          </label>
          <label className="mt-6 flex cursor-pointer items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
            <input
              type="checkbox"
              checked={publish}
              onChange={(event) => setPublish(event.target.checked)}
              className="mt-0.5 size-4 shrink-0 accent-primary"
            />
            Autorizo a publicação do meu nome e recado no mural.
          </label>
          <button
            type="submit"
            disabled={!name.trim() || !message.trim()}
            className="btn-luminous mx-auto mt-6 flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-soft transition hover:enabled:scale-[1.02] disabled:opacity-60"
          >
            <Send size={15} aria-hidden="true" />
            {submission.isPending ? "Enviando…" : "Enviar recado"}
          </button>
        </fieldset>
        {submission.isError && (
          <p role="alert" className="mt-4 text-center text-sm text-destructive">
            O envio está indisponível no momento. Seu bilhete continua aqui para você copiar.
          </p>
        )}
        {submission.isSuccess && (
          <p role="status" className="mt-4 text-center font-display italic">
            Recebemos seu bilhete. Obrigado pelo carinho!
          </p>
        )}
      </form>
    </Reveal>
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
