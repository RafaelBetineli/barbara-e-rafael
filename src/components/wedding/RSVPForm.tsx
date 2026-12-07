import { useEffect, useRef, useState } from "react";
import { Check, Mail, MailOpen, Pencil, Send, Sparkles, Users } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { Reveal } from "./Reveal";
import { BotanicalCrest } from "./Ornaments";
import { wedding } from "@/data/wedding";
import { monogramImage } from "@/data/gallery";
import { submitRSVP } from "@/lib/backend";
import { cn } from "@/lib/utils";

interface RSVPData {
  fullName: string;
  phone: string;
  email: string;
  guests: number;
  diet: string;
  message: string;
  publishMessage: boolean;
}

type EnvelopeStage = "sealed" | "opening" | "open" | "folding" | "confirming" | "sending" | "sent";

const INITIAL: RSVPData = {
  fullName: "",
  phone: "",
  email: "",
  guests: 1,
  diet: "",
  message: "",
  publishMessage: false,
};

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function RSVPForm() {
  const [data, setData] = useState<RSVPData>(INITIAL);
  const [stage, setStage] = useState<EnvelopeStage>("sealed");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const clearTransition = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => clearTransition, []);

  const update = <K extends keyof RSVPData>(k: K, v: RSVPData[K]) =>
    setData((d) => ({ ...d, [k]: v }));

  const scheduleStage = (next: EnvelopeStage, delayMs: number) => {
    clearTransition();
    const wait = prefersReducedMotion() ? 0 : delayMs;
    if (wait === 0) {
      setStage(next);
      return;
    }
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setStage(next);
    }, wait);
  };

  const openEnvelope = () => {
    if (stage !== "sealed" && stage !== "confirming") return;
    setSubmitError(null);
    setStage("opening");
    scheduleStage("open", 580);
  };

  const foldEnvelope = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (stage !== "open") return;
    setSubmitError(null);
    setStage("folding");
    scheduleStage("confirming", 480);
  };

  const collapseToSealed = () => {
    if (stage !== "open") return;
    setSubmitError(null);
    setStage("folding");
    scheduleStage("sealed", 420);
  };

  async function confirmAndSend() {
    if (submitting || stage !== "confirming") return;

    setSubmitting(true);
    setSubmitError(null);

    try {
      await submitRSVP({
        full_name: data.fullName.trim().replace(/\s+/g, " "),
        phone: data.phone.trim(),
        email: data.email.trim() || null,
        guest_count: data.guests,
        dietary_restrictions: data.diet.trim() || null,
        message: data.message.trim() || null,
        message_public: Boolean(data.message.trim()) && data.publishMessage,
      });
      setStage("sending");
      scheduleStage("sent", 820);
    } catch (error) {
      console.error("Não foi possível enviar a confirmação de presença.", error);
      setSubmitError(
        "Não foi possível enviar sua confirmação agora. Tente novamente em alguns instantes.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  const resetAll = () => {
    clearTransition();
    setData(INITIAL);
    setSubmitError(null);
    setSubmitting(false);
    setStage("sealed");
  };

  return (
    <section id="rsvp" className="relative py-24 md:py-32 bg-background overflow-hidden">
      <div className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 h-80 w-[40rem] rounded-full bg-blush/50 blur-3xl" />

      <div className="relative mx-auto max-w-3xl px-5 md:px-8">
        <SectionTitle
          eyebrow="RSVP · Convite"
          title="Confirme sua presença"
          subtitle={
            wedding.rsvpDeadline
              ? `Abra o envelope para preencher sua carta até ${wedding.rsvpDeadline}.`
              : "Toque no envelope para abrir a carta e confirmar sua presença."
          }
        />

        <Reveal variant="scale">
          {stage === "open" ? (
            <LetterCard
              data={data}
              update={update}
              onSubmit={foldEnvelope}
              onCollapse={collapseToSealed}
            />
          ) : stage === "sent" ? (
            <SentCard guestName={data.fullName} onReset={resetAll} />
          ) : (
            <EnvelopeStageView
              stage={stage}
              data={data}
              submitting={submitting}
              submitError={submitError}
              onOpen={openEnvelope}
              onConfirmSend={confirmAndSend}
            />
          )}
        </Reveal>
      </div>
    </section>
  );
}

function EnvelopeStageView({
  stage,
  data,
  submitting,
  submitError,
  onOpen,
  onConfirmSend,
}: {
  stage: Exclude<EnvelopeStage, "open" | "sent">;
  data: RSVPData;
  submitting: boolean;
  submitError: string | null;
  onOpen: () => void;
  onConfirmSend: () => void;
}) {
  const isOpening = stage === "opening";
  const isConfirming = stage === "confirming";
  const isSending = stage === "sending";
  const flapOpen = isOpening || stage === "folding";
  const canOpenByClick = stage === "sealed";
  const guestFirstName = data.fullName.trim().split(" ")[0];
  const addressedName = data.fullName.trim();

  return (
    <div className="relative mx-auto max-w-xl py-4">
      {/* Subtle aura behind envelope */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-10 top-8 bottom-8 rounded-full blur-3xl transition-opacity duration-700",
          isSending ? "bg-sun/35 opacity-100" : "bg-primary/14 opacity-80",
        )}
      />

      <div
        className={cn(
          "relative transition-all duration-700",
          stage === "sealed" && "animate-envelope-float",
          isSending && "animate-envelope-dispatch pointer-events-none",
        )}
      >
        <div
          onClick={canOpenByClick ? onOpen : undefined}
          onKeyDown={
            canOpenByClick
              ? (e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onOpen();
                  }
                }
              : undefined
          }
          role={canOpenByClick ? "button" : undefined}
          tabIndex={canOpenByClick ? 0 : undefined}
          aria-label={canOpenByClick ? "Abrir envelope para preencher confirmação" : undefined}
          className={cn(
            "group relative mx-auto aspect-[1.48/1] w-full select-none rounded-[1.75rem] border border-gold/35 bg-gradient-to-br from-[#fffcf7] via-champagne to-[#f6eadc] shadow-elegant transition-all duration-500",
            "[perspective:1400px]",
            canOpenByClick &&
              "cursor-pointer hover:-translate-y-1.5 hover:border-primary/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
          )}
        >
          {/* Inner letter peeking out during opening/folding */}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-x-6 top-5 bottom-6 rounded-2xl border border-gold/25 bg-white shadow-card transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
              isOpening
                ? "-translate-y-12 sm:-translate-y-16 opacity-100"
                : stage === "folding"
                  ? "translate-y-1 opacity-95"
                  : "translate-y-2 opacity-0",
            )}
          >
            <div className="flex h-full flex-col items-center justify-start px-6 pt-5 text-center">
              <BotanicalCrest className="h-3.5 w-7 opacity-75" />
              <p className="mt-2 font-display text-sm sm:text-base text-foreground/80">
                Cartão de Confirmação
              </p>
              <div className="mt-3 h-px w-24 bg-border/80" />
            </div>
          </div>

          {/* Envelope inner pocket & diagonal paper seams */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[1.75rem]"
          >
            {/* Subtle paper grain + corner glow */}
            <div className="absolute -right-16 -bottom-16 h-48 w-48 rounded-full bg-primary/8 blur-2xl" />
            <div className="absolute -left-12 -top-12 h-40 w-40 rounded-full bg-sun/15 blur-2xl" />

            {/* Left & right fold triangles */}
            <div
              className="absolute inset-0 bg-gradient-to-tr from-[#efe0ce]/55 via-transparent to-transparent"
              style={{ clipPath: "polygon(0 0, 52% 54%, 0 100%)" }}
            />
            <div
              className="absolute inset-0 bg-gradient-to-tl from-[#ead8c3]/60 via-transparent to-transparent"
              style={{ clipPath: "polygon(100% 0, 48% 54%, 100% 100%)" }}
            />
            {/* Bottom fold triangle */}
            <div
              className="absolute inset-0 border-t border-gold/20 bg-gradient-to-t from-[#f2e4d3]/85 via-[#faf1e6]/75 to-transparent"
              style={{ clipPath: "polygon(0 100%, 50% 44%, 100% 100%)" }}
            />

            {/* Delicate inner hairline frame */}
            <div className="absolute inset-3 sm:inset-4 rounded-[1.25rem] border border-gold/25" />
          </div>

          {/* Top triangular flap (3D hinged) */}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-x-0 top-0 h-[58%] origin-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
              flapOpen ? "z-0 [transform:rotateX(175deg)]" : "z-20 [transform:rotateX(0deg)]",
            )}
          >
            <div
              className="h-full w-full rounded-t-[1.75rem] bg-gradient-to-b from-[#fffaf2] via-[#faefe1] to-[#f1e1ce] drop-shadow-[0_10px_18px_rgba(85,42,24,0.12)]"
              style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
            >
              <div
                className="h-full w-full border-b border-gold/30"
                style={{ clipPath: "polygon(2% 0, 98% 0, 50% 95%)" }}
              />
            </div>
          </div>

          {/* Wax seal & envelope address content */}
          <div className="relative z-30 flex h-full flex-col items-center justify-between px-6 py-6 sm:px-10 sm:py-8 text-center">
            <div className="flex w-full items-center justify-between text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-gold font-medium">
              <span>{wedding.dateShort}</span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles size={11} className="text-primary" />
                {isConfirming || isSending ? "Carta pronta" : "Convite RSVP"}
              </span>
            </div>

            {/* Wax Seal */}
            <div className="relative flex flex-col items-center">
              <div
                className={cn(
                  "relative flex h-18 w-18 sm:h-20 sm:w-20 items-center justify-center rounded-full border-2 border-amber-200/70 bg-gradient-to-br from-[#df7258] via-primary to-[#9e3322] text-white transition-all duration-500",
                  stage === "sealed" &&
                    "animate-seal-pulse group-hover:scale-110 group-hover:rotate-6",
                  isOpening && "scale-75 opacity-0 -translate-y-4",
                  (isConfirming || isSending) && "scale-100 shadow-elegant",
                )}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-1.5 rounded-full border border-white/30"
                />
                <img
                  src={monogramImage}
                  alt={`Selo ${wedding.initials}`}
                  className="h-10 w-10 sm:h-11 sm:w-11 object-contain brightness-0 invert drop-shadow-sm"
                />
              </div>
            </div>

            {/* Bottom label on the envelope */}
            {isConfirming || isSending ? (
              <div className="space-y-1">
                <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                  Remetente selado
                </p>
                <p className="font-display text-base sm:text-lg text-foreground">
                  {addressedName || "Convidado"} ·{" "}
                  <span className="text-primary">
                    {data.guests} {data.guests === 1 ? "pessoa" : "pessoas"}
                  </span>
                </p>
              </div>
            ) : (
              <div className="space-y-1.5">
                <p className="font-display text-lg sm:text-xl text-foreground">
                  Para {wedding.couple.groom} &amp; {wedding.couple.bride}
                </p>
                <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-primary">
                  <MailOpen size={15} className="transition-transform group-hover:scale-110" />
                  <span>{isOpening ? "Abrindo sua carta..." : "Toque para abrir a carta"}</span>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Confirmation prompt once the letter folds back into the envelope */}
      {isConfirming && (
        <div className="mt-6 rounded-3xl border border-gold/30 bg-card p-6 sm:p-7 shadow-card text-center animate-in fade-in slide-in-from-bottom-4 duration-400">
          <div className="inline-flex items-center gap-2 rounded-full bg-blush px-3.5 py-1 text-[11px] uppercase tracking-[0.22em] text-primary font-medium">
            <Mail size={13} />
            Carta fechada e selada
          </div>

          <h3 className="mt-3 font-display text-2xl sm:text-3xl text-foreground">
            Deseja enviar sua confirmação?
          </h3>
          <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
            {guestFirstName ? `${guestFirstName}, ` : ""}sua carta para{" "}
            <strong className="font-medium text-foreground">
              {data.guests} {data.guests === 1 ? "convidado" : "convidados"}
            </strong>{" "}
            está pronta dentro do envelope ({data.phone}).
            {data.message.trim() ? " Sua mensagem carinhosa também foi incluída." : ""}
          </p>

          {submitError && (
            <p
              role="alert"
              className="mt-4 rounded-xl border border-destructive/25 bg-destructive/5 px-4 py-3 text-sm text-destructive text-left"
            >
              {submitError}
            </p>
          )}

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              disabled={submitting}
              aria-busy={submitting}
              onClick={onConfirmSend}
              className="btn-luminous w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-3.5 text-sm font-medium shadow-soft hover:scale-[1.02] active:scale-[0.99] transition disabled:opacity-60"
            >
              <Send size={15} />
              {submitting ? "Enviando envelope..." : "Sim, enviar envelope"}
            </button>
            <button
              type="button"
              disabled={submitting}
              onClick={onOpen}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background px-6 py-3.5 text-sm font-medium text-foreground/85 hover:border-primary/40 hover:text-primary transition disabled:opacity-50"
            >
              <Pencil size={14} />
              Editar carta
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function LetterCard({
  data,
  update,
  onSubmit,
  onCollapse,
}: {
  data: RSVPData;
  update: <K extends keyof RSVPData>(k: K, v: RSVPData[K]) => void;
  onSubmit: (e: React.FormEvent) => void;
  onCollapse: () => void;
}) {
  return (
    <div className="relative rounded-[2rem] bg-card border border-border/90 shadow-elegant p-2.5 sm:p-3.5 animate-in fade-in slide-in-from-bottom-6 zoom-in-95 duration-500">
      <div className="relative rounded-[1.5rem] border border-gold/25 bg-card p-6 sm:p-8 md:p-10 overflow-hidden">
        <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-primary/8 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-sun/12 blur-3xl pointer-events-none" />

        <form onSubmit={onSubmit} className="grid gap-5 relative">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-border/70">
            <div className="flex items-center gap-2.5">
              <BotanicalCrest className="h-3.5 w-7 opacity-80" />
              <span className="text-xs uppercase tracking-[0.24em] text-gold font-medium">
                Carta de Confirmação
              </span>
            </div>
            <button
              type="button"
              onClick={onCollapse}
              className="text-xs font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              Fechar envelope
            </button>
          </div>

          <Field label="Nome completo" required>
            <input
              required
              minLength={2}
              maxLength={120}
              value={data.fullName}
              onChange={(e) => update("fullName", e.target.value)}
              className={inputCls}
              placeholder="Seu nome"
            />
          </Field>

          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Telefone" required>
              <input
                required
                type="tel"
                minLength={8}
                maxLength={30}
                value={data.phone}
                onChange={(e) => update("phone", e.target.value)}
                className={inputCls}
                placeholder="(00) 00000-0000"
              />
            </Field>
            <Field label="E-mail">
              <input
                type="email"
                maxLength={254}
                value={data.email}
                onChange={(e) => update("email", e.target.value)}
                className={inputCls}
                placeholder="voce@email.com"
              />
            </Field>
          </div>

          <div className="grid sm:grid-cols-2 gap-5 items-start">
            <div>
              <span className="flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                <Users size={13} className="text-primary" />
                Convidados <span className="text-primary">*</span>
              </span>
              <div
                className="grid grid-cols-5 gap-1.5 rounded-xl border border-border bg-background/80 p-1.5"
                role="radiogroup"
                aria-label="Quantidade de convidados"
              >
                {[1, 2, 3, 4, 5].map((n) => {
                  const active = data.guests === n;
                  return (
                    <button
                      key={n}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => update("guests", n)}
                      className={cn(
                        "rounded-lg py-2 text-sm font-medium transition-all",
                        active
                          ? "bg-primary text-primary-foreground shadow-soft"
                          : "text-foreground/75 hover:bg-blush/70 hover:text-foreground",
                      )}
                    >
                      {n}
                    </button>
                  );
                })}
              </div>
            </div>

            <Field label="Restrições alimentares">
              <input
                value={data.diet}
                maxLength={500}
                onChange={(e) => update("diet", e.target.value)}
                className={inputCls}
                placeholder="Vegetariano, alergias..."
              />
            </Field>
          </div>

          <Field label="Mensagem para os noivos">
            <textarea
              rows={4}
              value={data.message}
              maxLength={2000}
              onChange={(e) => {
                update("message", e.target.value);
                if (!e.target.value.trim()) update("publishMessage", false);
              }}
              className={`${inputCls} resize-none`}
              placeholder="Deixe um recadinho carinhoso..."
            />
          </Field>

          <label
            className={cn(
              "flex items-start gap-3 rounded-xl border border-border bg-champagne/45 px-4 py-3 text-sm leading-relaxed transition",
              data.message.trim()
                ? "cursor-pointer text-foreground/85 hover:border-primary/40"
                : "cursor-not-allowed text-muted-foreground/60",
            )}
          >
            <input
              type="checkbox"
              checked={data.publishMessage}
              disabled={!data.message.trim()}
              onChange={(e) => update("publishMessage", e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
            />
            Autorizo que meu nome e minha mensagem apareçam no mural público do site.
          </label>

          <button
            type="submit"
            className="btn-luminous mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-4 text-sm font-medium shadow-soft hover:scale-[1.01] active:scale-[0.99] transition"
          >
            <Mail size={15} />
            Fechar carta e revisar envio
          </button>
        </form>
      </div>
    </div>
  );
}

function SentCard({ guestName, onReset }: { guestName: string; onReset: () => void }) {
  return (
    <div className="relative rounded-[2rem] bg-card border border-border/90 shadow-elegant p-2.5 sm:p-3.5">
      <div className="relative rounded-[1.5rem] border border-gold/25 bg-card p-6 sm:p-8 md:p-10 overflow-hidden">
        <div className="relative text-center py-10 animate-in fade-in zoom-in-95 duration-500">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-5 ring-4 ring-blush">
            <Check size={28} />
          </div>
          <h3 className="font-display text-2xl md:text-3xl">Envelope enviado!</h3>
          <p className="mt-3 text-muted-foreground max-w-md mx-auto">
            Obrigado, {guestName.trim().split(" ")[0] || "convidado"}. Mal podemos esperar para
            celebrar com você em {wedding.dateFriendly}.
          </p>
          <button
            type="button"
            onClick={onReset}
            className="mt-7 text-sm font-medium text-primary hover:underline"
          >
            Enviar nova confirmação
          </button>
        </div>
      </div>
    </div>
  );
}

const inputCls =
  "w-full rounded-xl border border-border bg-background/85 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/35 focus:border-primary focus:bg-background transition";

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
        {label} {required && <span className="text-primary">*</span>}
      </span>
      {children}
    </label>
  );
}
