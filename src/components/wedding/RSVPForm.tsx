import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Check, Feather, Mail, MailOpen, Pencil, Send, Sparkles } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { Reveal } from "./Reveal";
import { BotanicalCrest, SunMotes } from "./Ornaments";
import { wedding } from "@/data/wedding";
import { monogramImage } from "@/data/gallery";
import { submitRSVP } from "@/lib/backend";
import { cn } from "@/lib/utils";

interface RSVPData {
  fullName: string;
  phone: string;
  email: string;
  guests: number;
  message: string;
  publishMessage: boolean;
}

type EnvelopeStage =
  "sealed" | "opening" | "open" | "closing" | "folding" | "confirming" | "sending" | "sent";

const INITIAL: RSVPData = {
  fullName: "",
  phone: "",
  email: "",
  guests: 1,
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
  const [flapOpen, setFlapOpen] = useState(false);
  const [flapBehind, setFlapBehind] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const timersRef = useRef<number[]>([]);

  const clearTransitions = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  };

  const after = (delayMs: number, fn: () => void) => {
    const wait = prefersReducedMotion() ? 0 : delayMs;
    if (wait === 0) {
      fn();
      return;
    }
    const id = window.setTimeout(fn, wait);
    timersRef.current.push(id);
  };

  useEffect(() => clearTransitions, []);

  const update = <K extends keyof RSVPData>(k: K, v: RSVPData[K]) =>
    setData((d) => ({ ...d, [k]: v }));

  const openEnvelope = () => {
    if (stage !== "sealed" && stage !== "confirming") return;
    clearTransitions();
    setSubmitError(null);

    if (prefersReducedMotion()) {
      setFlapOpen(false);
      setFlapBehind(false);
      setStage("open");
      return;
    }

    setStage("opening");
    setFlapOpen(false);
    setFlapBehind(false);

    // 1. Selo se solta; aba começa a abrir logo em seguida
    after(90, () => setFlapOpen(true));
    // 2. Ao passar de 90°, aba vai para trás da carta que emerge
    after(290, () => setFlapBehind(true));
    // 3. Carta sobe completamente e desdobra a carta-resposta
    after(880, () => setStage("open"));
  };

  const closeWithFold = (target: "confirming" | "sealed") => {
    if (stage !== "open") return;
    clearTransitions();
    setSubmitError(null);

    if (prefersReducedMotion()) {
      setFlapOpen(false);
      setFlapBehind(false);
      setStage(target);
      return;
    }

    // 1. Carta se dobra suavemente antes de retornar ao envelope
    setStage("closing");
    after(310, () => {
      // 2. Envelope reaparece aberto recebendo a carta no bolso
      setFlapOpen(true);
      setFlapBehind(true);
      setStage("folding");

      // 3. Aba fecha sobre a carta já acomodada
      after(220, () => setFlapOpen(false));
      // 4. Aba cruza de volta para frente antes do selo carimbar
      after(420, () => setFlapBehind(false));
      // 5. Selo termina de carimbar e entra no estado final
      after(880, () => setStage(target));
    });
  };

  const foldEnvelope = (e?: React.FormEvent) => {
    e?.preventDefault();
    closeWithFold("confirming");
  };

  const collapseToSealed = () => {
    closeWithFold("sealed");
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
        dietary_restrictions: null,
        message: data.message.trim() || null,
        message_public: Boolean(data.message.trim()) && data.publishMessage,
      });
      clearTransitions();
      setStage("sending");
      after(880, () => setStage("sent"));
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
    clearTransitions();
    setData(INITIAL);
    setSubmitError(null);
    setSubmitting(false);
    setFlapOpen(false);
    setFlapBehind(false);
    setStage("sealed");
  };

  return (
    <section id="rsvp" className="relative py-14 sm:py-24 md:py-32 bg-background overflow-x-clip">
      <div className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 h-80 w-[40rem] rounded-full bg-blush/50 blur-3xl" />

      <div className="relative mx-auto max-w-3xl px-5 md:px-8">
        <SectionTitle
          eyebrow="Lista de Convidados"
          title="Vem celebrar com a gente?"
          subtitle={
            wedding.rsvpDeadline
              ? `Abra o envelope e responda sua carta até ${wedding.rsvpDeadline}.`
              : "Abra o envelope abaixo para assinar sua carta-resposta e confirmar presença."
          }
        />

        <Reveal variant="scale">
          {stage === "open" || stage === "closing" ? (
            <LetterCard
              data={data}
              update={update}
              isClosing={stage === "closing"}
              onSubmit={foldEnvelope}
              onCollapse={collapseToSealed}
            />
          ) : stage === "sent" ? (
            <SentCard data={data} onReset={resetAll} />
          ) : (
            <EnvelopeStageView
              stage={stage}
              flapOpen={flapOpen}
              flapBehind={flapBehind}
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

interface EnvelopeTilt {
  rx: number;
  ry: number;
  gx: number;
  gy: number;
  active: boolean;
}

const NEUTRAL_TILT: EnvelopeTilt = { rx: 0, ry: 0, gx: 50, gy: 50, active: false };

function EnvelopeStageView({
  stage,
  flapOpen,
  flapBehind,
  data,
  submitting,
  submitError,
  onOpen,
  onConfirmSend,
}: {
  stage: Exclude<EnvelopeStage, "open" | "closing" | "sent">;
  flapOpen: boolean;
  flapBehind: boolean;
  data: RSVPData;
  submitting: boolean;
  submitError: string | null;
  onOpen: () => void;
  onConfirmSend: () => void;
}) {
  const envelopeRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState<EnvelopeTilt>(NEUTRAL_TILT);

  const isSealed = stage === "sealed";
  const isOpening = stage === "opening";
  const isFolding = stage === "folding";
  const isConfirming = stage === "confirming";
  const isSending = stage === "sending";
  const showLetterSheet = isOpening || isFolding;
  const canOpenByClick = isSealed;
  const guestFirstName = data.fullName.trim().split(" ")[0];
  const addressedName = data.fullName.trim();

  useEffect(() => {
    if (!canOpenByClick) setTilt(NEUTRAL_TILT);
  }, [canOpenByClick]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canOpenByClick || e.pointerType !== "mouse" || prefersReducedMotion()) return;
    const el = envelopeRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    setTilt({
      rx: (0.5 - py) * 6,
      ry: (px - 0.5) * 7,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  return (
    <div className="relative mx-auto max-w-xl pt-3 pb-2 sm:pt-10 sm:pb-4">
      {/* Warm ambient aura & floating sunlit motes */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-10 top-10 bottom-8 rounded-full blur-3xl transition-opacity duration-700",
          isSending ? "bg-sun/40 opacity-100" : "bg-primary/14 opacity-80",
        )}
      />
      <SunMotes tone="warm" className="opacity-65" />

      <div
        className={cn(
          "relative transition-all duration-500",
          isSealed && "animate-envelope-float",
          isOpening && "animate-envelope-settle",
          isFolding && "animate-envelope-cushion",
          isSending && "animate-envelope-dispatch pointer-events-none",
        )}
      >
        <div
          ref={envelopeRef}
          onClick={canOpenByClick ? onOpen : undefined}
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setTilt(NEUTRAL_TILT)}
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
          aria-label={canOpenByClick ? "Abrir envelope para assinar carta-resposta" : undefined}
          style={{
            transform:
              canOpenByClick && tilt.active
                ? `perspective(1400px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateY(-5px)`
                : undefined,
          }}
          className={cn(
            "group relative mx-auto aspect-[1.48/1] min-h-56 w-full select-none rounded-[1.75rem] border border-gold/40 bg-gradient-to-br from-[#eddac4] via-[#f6e8d7] to-[#e9d4bc] shadow-elegant transition-all",
            tilt.active ? "duration-150" : "duration-500",
            "[perspective:1400px]",
            canOpenByClick &&
              "cursor-pointer hover:border-primary/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
          )}
        >
          {/* Recessed envelope interior back wall (z-0) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[1.75rem]"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-[#dfc8ae]/70 via-[#efe0ce]/60 to-[#f7ecdf]" />
            <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#bfa082]/25 to-transparent" />
          </div>

          {/* Rising/tucking letter sheet inside pocket (z-10) */}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-x-5 sm:inset-x-7 top-4 bottom-4 z-10 rounded-2xl border border-gold/30 bg-gradient-to-b from-[#fffefb] via-[#fffcf6] to-[#faf3e8] shadow-[0_14px_34px_-12px_rgba(90,45,25,0.22)]",
              isOpening && "animate-letter-emerge",
              isFolding && "animate-letter-insert",
              !showLetterSheet && "translate-y-4 opacity-0",
            )}
          >
            <div className="relative flex h-full flex-col items-center justify-start px-6 pt-5 sm:pt-7 text-center overflow-hidden rounded-2xl">
              <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-gold/20" />
              <BotanicalCrest className="h-3.5 w-7 opacity-80" />
              <p className="mt-2 font-display italic text-sm sm:text-base text-foreground/85">
                Queridos {wedding.couple.groom} &amp; {wedding.couple.bride},
              </p>
              {addressedName && (
                <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-primary/80">
                  {addressedName}
                </p>
              )}
              <div className="mt-3.5 h-px w-24 bg-gold/35" />
              <div className="mt-4 w-full max-w-[14rem] space-y-2 opacity-45">
                <div className="h-1.5 w-full rounded-full bg-gold/30" />
                <div className="mx-auto h-1.5 w-4/5 rounded-full bg-gold/25" />
                <div className="mx-auto h-1.5 w-3/5 rounded-full bg-gold/20" />
              </div>
            </div>
          </div>

          {/* Front pocket folds + front address label (z-20) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[1.75rem]"
          >
            <div className="absolute -right-16 -bottom-16 h-48 w-48 rounded-full bg-primary/10 blur-2xl" />
            <div className="absolute -left-12 -top-12 h-40 w-40 rounded-full bg-sun/15 blur-2xl" />

            {/* Left & right fold triangles */}
            <div
              className="absolute inset-0 bg-gradient-to-tr from-[#f1e1ce] via-[#f8ede0] to-[#fffaf3]/95"
              style={{ clipPath: "polygon(0 0, 52% 54%, 0 100%)" }}
            />
            <div
              className="absolute inset-0 bg-gradient-to-tl from-[#ebd7c1] via-[#f5e8d8] to-[#fff8ef]/95"
              style={{ clipPath: "polygon(100% 0, 48% 54%, 100% 100%)" }}
            />
            {/* Bottom fold triangle */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#f2e3d0] via-[#faf0e4] to-[#fffaf3] drop-shadow-[0_-4px_14px_rgba(90,45,25,0.08)]"
              style={{ clipPath: "polygon(0 100%, 50% 42%, 100% 100%)" }}
            />

            {/* Diagonal seam highlights */}
            <div
              className="absolute inset-0 border-t border-gold/25 opacity-60"
              style={{ clipPath: "polygon(0 100%, 50% 42%, 100% 100%)" }}
            />

            {/* Delicate inner hairline frame */}
            <div className="absolute inset-3 sm:inset-4 rounded-[1.25rem] border border-gold/25" />

            {/* Cursor sunlit sheen on front stationery */}
            <div
              className={cn(
                "absolute inset-0 transition-opacity duration-300",
                canOpenByClick && tilt.active ? "opacity-100" : "opacity-0",
              )}
              style={{
                background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255, 224, 158, 0.28), transparent 54%)`,
              }}
            />

            {/* Bottom front-pocket label */}
            <div className="absolute inset-x-6 bottom-5 sm:inset-x-10 sm:bottom-7 flex flex-col items-center text-center">
              {isConfirming || isSending ? (
                <div className="space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                    Carta assinada e selada
                  </p>
                  <p className="font-display text-base sm:text-lg text-foreground">
                    {addressedName || "Convidado"} ·{" "}
                    <span className="text-primary">
                      {data.guests} {data.guests === 1 ? "pessoa" : "pessoas"}
                    </span>
                  </p>
                </div>
              ) : (
                <div
                  className={cn(
                    "space-y-0.5 sm:space-y-1.5 transition-all duration-300",
                    showLetterSheet ? "opacity-35 translate-y-1" : "opacity-100 translate-y-0",
                  )}
                >
                  <p className="font-display text-base sm:text-xl text-foreground">
                    Para {wedding.couple.groom} &amp; {wedding.couple.bride}
                  </p>
                  <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-primary">
                    <MailOpen
                      size={15}
                      className="transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                    />
                    <span>{isOpening ? "Abrindo sua carta..." : "Toque para abrir a carta"}</span>
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Top triangular 3D hinged flap (z-30 when front, z-[5] behind letter when open) */}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-x-0 top-0 h-[58%] origin-top transition-transform duration-500 ease-[cubic-bezier(0.22,1.12,0.36,1)] [transform-style:preserve-3d]",
              flapBehind ? "z-[5]" : "z-30",
              flapOpen
                ? "[transform:rotateX(176deg)]"
                : canOpenByClick
                  ? "[transform:rotateX(0deg)] group-hover:[transform:rotateX(15deg)]"
                  : "[transform:rotateX(0deg)]",
            )}
          >
            {/* Outer face of flap */}
            <div
              className="h-full w-full rounded-t-[1.75rem] bg-gradient-to-b from-[#fffaf2] via-[#faefe1] to-[#f1e1ce] drop-shadow-[0_10px_18px_rgba(85,42,24,0.13)] [backface-visibility:hidden]"
              style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
            >
              <div
                className="h-full w-full border-b border-gold/30"
                style={{ clipPath: "polygon(2% 0, 98% 0, 50% 95%)" }}
              />
            </div>

            {/* Inner liner visible when flap flips open */}
            <div
              className="absolute inset-0 h-full w-full rounded-t-[1.75rem] bg-gradient-to-t from-[#f2e2cf] via-[#f8ede0] to-[#fff9f0] [transform:rotateX(180deg)] [backface-visibility:hidden]"
              style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
            />
          </div>

          {/* Top corner metadata on envelope */}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-x-6 top-5 sm:inset-x-10 sm:top-7 z-30 flex items-center justify-between text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.26em] text-gold font-medium transition-opacity duration-300",
              showLetterSheet ? "opacity-0" : "opacity-100",
            )}
          >
            <span>{wedding.dateShort}</span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles size={11} className="text-primary" />
              {isConfirming || isSending ? "Carta pronta" : "Convite Especial"}
            </span>
          </div>

          {/* Wax Seal sitting at flap tip (z-40) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 z-40 flex items-center justify-center"
          >
            {/* Golden burst halo when unsealing or stamping */}
            {(isOpening || isFolding) && (
              <span
                className={cn(
                  "absolute h-20 w-20 rounded-full border-2 border-sun/80",
                  isOpening ? "animate-seal-burst" : "animate-seal-burst-delayed",
                )}
              />
            )}

            <div
              className={cn(
                "relative flex size-14 sm:size-20 items-center justify-center rounded-full border-2 border-amber-200/75 bg-gradient-to-br from-[#df7258] via-primary to-[#9e3322] text-white transition-transform duration-300",
                isSealed &&
                  "animate-seal-pulse group-hover:scale-110 group-hover:-translate-y-1 group-hover:rotate-6",
                isOpening && "animate-seal-unseal",
                isFolding && "animate-seal-stamp",
                (isConfirming || isSending) && "scale-100 shadow-elegant",
              )}
            >
              <span className="pointer-events-none absolute inset-1.5 rounded-full border border-white/30" />
              <img
                src={monogramImage}
                alt={`Selo ${wedding.initials}`}
                className="h-9 w-9 sm:h-11 sm:w-11 object-contain brightness-0 invert drop-shadow-sm"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation prompt once the letter folds back into the envelope */}
      {isConfirming && (
        <div className="mt-6 rounded-3xl border border-gold/30 bg-card p-4 sm:p-7 shadow-card text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="inline-flex items-center gap-2 rounded-full bg-blush px-3.5 py-1 text-[11px] uppercase tracking-[0.22em] text-primary font-medium">
            <Mail size={13} />
            Carta dobrada e selada
          </div>

          <h3 className="mt-3 font-display text-2xl sm:text-3xl text-foreground">
            Tudo pronto para o envio?
          </h3>
          <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
            {guestFirstName ? `${guestFirstName}, ` : ""}sua carta-resposta para{" "}
            <strong className="font-medium text-foreground">
              {data.guests} {data.guests === 1 ? "convidado" : "convidados"}
            </strong>{" "}
            está selada no envelope ({data.phone}).
            {data.message.trim() ? " Seu bilhete no verso também foi guardado." : ""}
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

const inlineInputCls =
  "inline-block max-w-full bg-transparent border-b-2 border-dashed border-gold/60 px-2 py-0.5 text-base sm:text-[17px] font-medium text-primary placeholder:font-normal placeholder:text-muted-foreground/55 focus:outline-none focus:border-solid focus:border-primary focus:bg-blush/35 rounded-t-md transition-colors";

function LetterCard({
  data,
  update,
  isClosing,
  onSubmit,
  onCollapse,
}: {
  data: RSVPData;
  update: <K extends keyof RSVPData>(k: K, v: RSVPData[K]) => void;
  isClosing: boolean;
  onSubmit: (e: React.FormEvent) => void;
  onCollapse: () => void;
}) {
  const stagger = (ms: number): CSSProperties => ({ "--field-delay": `${ms}ms` }) as CSSProperties;
  const signatureName = data.fullName.trim();

  return (
    <div
      className={cn(
        "relative rounded-[2rem] bg-gradient-to-b from-[#fffefb] via-[#fffcf6] to-[#faf2e6] border border-gold/35 shadow-elegant p-1.5 sm:p-4",
        isClosing ? "animate-letter-tuck pointer-events-none" : "animate-letter-unfold",
      )}
    >
      <div className="relative rounded-[1.5rem] border border-gold/25 bg-[#fffdf9]/90 px-4 py-5 sm:p-9 md:p-11 overflow-hidden">
        {/* Soft stationery corner glows + subtle monogram watermark */}
        <div className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-primary/8 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-sun/14 blur-3xl" />
        <img
          src={monogramImage}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-6 top-16 h-24 w-24 object-contain opacity-[0.045] select-none"
        />

        <form onSubmit={onSubmit} className="relative space-y-4 sm:space-y-6">
          {/* Stationery letterhead bar */}
          <div className="flex flex-wrap items-center justify-between gap-1 sm:gap-3 pb-2 sm:pb-4 border-b border-gold/25 animate-field-rise">
            <div className="flex items-center gap-2.5">
              <BotanicalCrest className="hidden sm:block h-3.5 w-7 opacity-85" />
              <span className="text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.26em] text-gold font-medium">
                Carta-Resposta · {wedding.dateShort}
              </span>
            </div>
            <button
              type="button"
              onClick={onCollapse}
              className="min-h-10 sm:min-h-0 text-xs font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              Fechar envelope
            </button>
          </div>

          {/* Postmark & Salutation */}
          <div
            className="flex flex-wrap items-baseline justify-between gap-2 animate-field-rise"
            style={stagger(40)}
          >
            <p className="font-display italic text-xl sm:text-3xl text-foreground text-balance">
              Queridos {wedding.couple.groom} &amp; {wedding.couple.bride},
            </p>
            <span className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
              Mairiporã · Villa Vezzane
            </span>
          </div>

          {/* Paragraph 1: Name + Guest count inline in the letter prose */}
          <div
            className="animate-field-rise text-base sm:text-[17px] leading-[1.9] sm:leading-[2.3] text-foreground/90"
            style={stagger(80)}
          >
            <span>Eu, </span>
            <span className="relative inline-flex items-baseline max-w-[calc(100%-2rem)] sm:max-w-full">
              <input
                required
                minLength={2}
                maxLength={120}
                aria-label="Seu nome completo"
                value={data.fullName}
                onChange={(e) => update("fullName", e.target.value)}
                placeholder="seu nome completo *"
                className={cn(inlineInputCls, "w-56 sm:w-64 font-display")}
              />
            </span>
            <span>, recebi o convite com muita alegria e estarei presente com </span>
            <span
              className="inline-flex items-center gap-1 rounded-full border border-gold/40 bg-champagne/80 px-1.5 py-1 align-middle shadow-card"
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
                      "size-10 sm:size-7 rounded-full text-sm sm:text-xs font-semibold transition-all",
                      active
                        ? "bg-primary text-primary-foreground shadow-soft scale-105"
                        : "text-foreground/75 hover:bg-blush hover:text-foreground",
                    )}
                  >
                    {n}
                  </button>
                );
              })}
            </span>
            <span>
              {" "}
              {data.guests === 1 ? "pessoa" : "pessoas"} para brindar esse fim de tarde com vocês.
            </span>
          </div>

          {/* Paragraph 2: Phone & optional email inline */}
          <div
            className="animate-field-rise text-base sm:text-[17px] leading-[1.9] sm:leading-[2.3] text-foreground/90"
            style={stagger(120)}
          >
            <span>Para combinarmos qualquer detalhe até lá, meu telefone é </span>
            <input
              required
              type="tel"
              minLength={8}
              maxLength={30}
              aria-label="Telefone ou WhatsApp"
              value={data.phone}
              onChange={(e) => update("phone", e.target.value)}
              placeholder="(00) 00000-0000 *"
              className={cn(inlineInputCls, "w-44 sm:w-48")}
            />
            <span> e meu e-mail é </span>
            <input
              type="email"
              maxLength={254}
              aria-label="E-mail (opcional)"
              value={data.email}
              onChange={(e) => update("email", e.target.value)}
              placeholder="voce@email.com (opcional)"
              className={cn(inlineInputCls, "w-56 sm:w-64")}
            />
            <span>.</span>
          </div>

          {/* P.S. Lined stationery note */}
          <div className="animate-field-rise space-y-3" style={stagger(160)}>
            <div className="flex items-center gap-2 text-[11px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.22em] text-gold font-medium">
              <Feather size={13} className="text-primary" />
              <span>P.S. · Bilhete para os noivos</span>
            </div>

            <textarea
              rows={3}
              value={data.message}
              maxLength={2000}
              aria-label="Mensagem para os noivos"
              onChange={(e) => {
                update("message", e.target.value);
                if (!e.target.value.trim()) update("publishMessage", false);
              }}
              placeholder="Escreva aqui um recado, desejo ou conselho para guardarmos..."
              className="w-full resize-none rounded-xl border border-gold/25 bg-[linear-gradient(transparent_calc(1.95rem_-_1px),oklch(0.72_0.13_78_/_0.18)_calc(1.95rem))] bg-[length:100%_1.95rem] px-4 py-1 text-base leading-[1.95rem] text-foreground placeholder:text-muted-foreground/55 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition"
            />

            <label
              className={cn(
                "flex items-start gap-3 rounded-xl border border-gold/25 bg-champagne/45 px-4 py-2.5 text-sm leading-relaxed transition",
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
                className="mt-1 h-4 w-4 shrink-0 accent-primary"
              />
              Autorizo que meu nome e este bilhete apareçam no mural público do site.
            </label>
          </div>

          {/* Live handwritten signature + Fold & Seal CTA */}
          <div
            className="animate-field-rise pt-3 border-t border-gold/20 flex flex-col sm:flex-row sm:items-end justify-between gap-5"
            style={stagger(200)}
          >
            <div className="text-left sm:text-left">
              <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                Com carinho,
              </p>
              <p
                className={cn(
                  "mt-1 wrap-anywhere font-display italic text-xl sm:text-3xl transition-colors",
                  signatureName ? "text-primary" : "text-muted-foreground/45",
                )}
              >
                {signatureName || "Sua assinatura"}
              </p>
            </div>

            <button
              type="submit"
              className="btn-luminous inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-3 py-3 sm:px-7 sm:py-4 text-sm font-medium shadow-soft hover:scale-[1.02] active:scale-[0.99] transition shrink-0"
            >
              <Mail size={15} />
              Dobrar e selar resposta
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function SentCard({ data, onReset }: { data: RSVPData; onReset: () => void }) {
  const firstName = data.fullName.trim().split(" ")[0] || "convidado";

  return (
    <div className="relative rounded-[2rem] bg-card border border-gold/30 shadow-elegant p-2.5 sm:p-3.5 animate-sent-bloom">
      <div className="relative rounded-[1.5rem] border border-gold/25 bg-card px-4 py-5 sm:p-9 md:p-11 overflow-hidden">
        <SunMotes tone="sun" className="opacity-45" />
        <div className="relative text-center py-6">
          <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-5 ring-4 ring-blush">
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full border-2 border-sun/70 animate-seal-burst"
            />
            <Check size={28} />
          </div>
          <h3 className="font-display text-2xl md:text-3xl">Sua carta chegou até nós!</h3>
          <p className="mt-3 text-muted-foreground max-w-md mx-auto leading-relaxed">
            Que alegria contar com você, {firstName}. Nos encontramos em {wedding.dateFriendly} para
            celebrar esse dia lindo.
          </p>

          {/* Keepsake summary stamp */}
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-gold/35 bg-champagne/65 px-5 py-2 text-xs font-medium text-foreground/85">
            <span>{data.fullName.trim() || firstName}</span>
            <span className="h-1 w-1 rounded-full bg-primary" aria-hidden="true" />
            <span>
              {data.guests} {data.guests === 1 ? "convidado" : "convidados"}
            </span>
            <span className="h-1 w-1 rounded-full bg-primary" aria-hidden="true" />
            <span>{wedding.dateShort}</span>
          </div>

          <div className="mt-7">
            <button
              type="button"
              onClick={onReset}
              className="text-sm font-medium text-primary hover:underline"
            >
              Enviar nova confirmação
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
