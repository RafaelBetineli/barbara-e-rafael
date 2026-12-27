import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, Pause, Play, X } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { SectionTitle } from "./SectionTitle";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";
import { galleryImages as IMAGES } from "@/data/gallery";

export function Gallery() {
  const [idx, setIdx] = useState<number | null>(null);
  const [hovered, setHovered] = useState(false);
  const [autoplay, setAutoplay] = useState(true);
  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState<number[]>([]);

  const [emblaRef, embla] = useEmblaCarousel({
    loop: true,
    align: "center",
    containScroll: false,
    duration: 45,
  });

  const onSelect = useCallback(() => {
    if (!embla) return;
    setSelected(embla.selectedScrollSnap());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    setSnaps(embla.scrollSnapList());
    onSelect();
    embla.on("select", onSelect);
    embla.on("reInit", onSelect);
    return () => {
      embla.off("select", onSelect);
      embla.off("reInit", onSelect);
    };
  }, [embla, onSelect]);

  // Autoplay suave, pausado no hover / lightbox / toggle manual
  useEffect(() => {
    if (!embla || !autoplay || hovered || idx !== null) return;
    const id = setInterval(() => embla.scrollNext(), 5000);
    return () => clearInterval(id);
  }, [embla, autoplay, hovered, idx]);

  useEffect(() => {
    if (idx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIdx(null);
      if (e.key === "ArrowRight") setIdx((i) => (i === null ? null : (i + 1) % IMAGES.length));
      if (e.key === "ArrowLeft") {
        setIdx((i) => (i === null ? null : (i - 1 + IMAGES.length) % IMAGES.length));
      }
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [idx]);

  return (
    <section
      id="galeria"
      className="relative py-14 sm:py-24 md:py-32 bg-gradient-to-b from-background via-champagne/35 to-background overflow-hidden"
    >
      <div className="pointer-events-none absolute -bottom-24 left-[-8%] h-80 w-80 rounded-full bg-blush/55 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionTitle
          eyebrow="Nosso Ensaio"
          title="Retratos entre girassóis e sorrisos"
          subtitle="Um pouco da nossa sintonia, da nossa leveza e da alegria que queremos dividir com você."
        />

        <Reveal>
          <div
            className="relative"
            onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
            onPointerLeave={() => setHovered(false)}
            onTouchStart={() => setHovered(true)}
            onTouchEnd={() => setHovered(false)}
            onTouchCancel={() => setHovered(false)}
          >
            <div className="overflow-hidden py-1 sm:py-4" ref={emblaRef}>
              <div className="flex -ml-3 md:-ml-5">
                {IMAGES.map((src, i) => (
                  <div
                    key={src}
                    className="pl-3 md:pl-5 shrink-0 grow-0 basis-[83%] sm:basis-1/2 lg:basis-1/3"
                  >
                    <GalleryCard
                      src={src}
                      index={i}
                      isActive={i === selected}
                      onOpen={() => setIdx(i)}
                    />
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => embla?.scrollPrev()}
              aria-label="Foto anterior"
              className="absolute -left-2 sm:left-2 md:-left-5 top-[calc(50%-1.625rem)] sm:top-1/2 -translate-y-1/2 z-10 h-11 w-11 rounded-full bg-background/90 backdrop-blur-md border border-border text-foreground/75 hover:text-primary hover:scale-105 shadow-elegant flex items-center justify-center transition"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => embla?.scrollNext()}
              aria-label="Próxima foto"
              className="absolute -right-2 sm:right-2 md:-right-5 top-[calc(50%-1.625rem)] sm:top-1/2 -translate-y-1/2 z-10 h-11 w-11 rounded-full bg-background/90 backdrop-blur-md border border-border text-foreground/75 hover:text-primary hover:scale-105 shadow-elegant flex items-center justify-center transition"
            >
              <ChevronRight size={20} />
            </button>

            {snaps.length > 1 && (
              <div className="mt-2 sm:mt-7 flex flex-wrap items-center justify-center gap-3">
                <div className="flex items-center sm:gap-2">
                  {snaps.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => embla?.scrollTo(i)}
                      aria-label={`Ir para o slide ${i + 1}`}
                      aria-current={i === selected ? "true" : undefined}
                      className="grid h-11 w-7 place-items-center sm:size-auto"
                    >
                      <span
                        className={cn(
                          "h-1.5 rounded-full transition-all duration-500",
                          i === selected
                            ? "w-5 sm:w-7 bg-primary"
                            : "w-1.5 bg-border hover:bg-gold/70",
                        )}
                      />
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setAutoplay((v) => !v)}
                  aria-label={
                    autoplay ? "Pausar apresentação automática" : "Retomar apresentação automática"
                  }
                  className="inline-flex min-h-10 sm:min-h-0 items-center gap-1.5 rounded-full border border-border/80 bg-card/80 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-muted-foreground hover:border-primary/40 hover:text-primary transition"
                >
                  {autoplay ? <Pause size={11} /> : <Play size={11} />}
                  <span>{autoplay ? "Pausar" : "Girar"}</span>
                </button>
              </div>
            )}
          </div>
        </Reveal>
      </div>

      {/* Lightbox */}
      {idx !== null && (
        <div
          className="fixed inset-0 z-[60] bg-black/92 backdrop-blur-md flex flex-col items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setIdx(null)}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-96 w-96 rounded-full bg-primary/15 blur-3xl"
          />

          <div
            className="absolute z-10 top-4 inset-x-4 sm:top-5 sm:inset-x-5 flex items-center justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs tracking-[0.25em] text-white/85 tabular-nums">
              {String(idx + 1).padStart(2, "0")} / {String(IMAGES.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => setIdx(null)}
              className="inline-flex size-11 sm:size-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white/90 hover:bg-white/20 transition"
              aria-label="Fechar"
            >
              <X size={20} />
            </button>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIdx((i) => (i === null ? null : (i - 1 + IMAGES.length) % IMAGES.length));
            }}
            className="absolute left-3 md:left-8 z-10 text-white/80 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 transition"
            aria-label="Anterior"
          >
            <ChevronLeft size={24} />
          </button>

          <img
            key={idx}
            src={IMAGES[idx]}
            alt={`Foto ${idx + 1} de Bárbara e Rafael`}
            className="relative max-h-[min(76dvh,calc(100dvh-10rem))] max-w-[92vw] sm:max-w-[88vw] object-contain rounded-2xl shadow-2xl ring-1 ring-white/15 animate-in fade-in zoom-in-95 duration-300"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIdx((i) => (i === null ? null : (i + 1) % IMAGES.length));
            }}
            className="absolute right-3 md:right-8 z-10 text-white/80 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 transition"
            aria-label="Próxima"
          >
            <ChevronRight size={24} />
          </button>

          {/* Thumbnail strip */}
          <div
            className="mt-4 sm:mt-5 flex items-center gap-1.5 sm:gap-2 overflow-x-auto max-w-full px-2 py-1"
            onClick={(e) => e.stopPropagation()}
          >
            {IMAGES.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setIdx(i)}
                aria-label={`Ver foto ${i + 1}`}
                className={cn(
                  "size-11 sm:size-12 shrink-0 overflow-hidden rounded-xl border-2 transition-all",
                  i === idx
                    ? "border-sun scale-105 opacity-100"
                    : "border-transparent opacity-50 hover:opacity-85",
                )}
              >
                <img src={src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

interface CardTilt {
  rx: number;
  ry: number;
  gx: number;
  gy: number;
  active: boolean;
}

const NEUTRAL_TILT: CardTilt = { rx: 0, ry: 0, gx: 50, gy: 50, active: false };

function GalleryCard({
  src,
  index,
  isActive,
  onOpen,
}: {
  src: string;
  index: number;
  isActive: boolean;
  onOpen: () => void;
}) {
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const [tilt, setTilt] = useState<CardTilt>(NEUTRAL_TILT);

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    setTilt({
      rx: (0.5 - py) * 9,
      ry: (px - 0.5) * 9,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const resetTilt = () => setTilt(NEUTRAL_TILT);

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={onOpen}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      aria-label={`Abrir foto ${index + 1}`}
      style={{
        transform: tilt.active
          ? `perspective(900px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateY(-4px)`
          : undefined,
      }}
      className={cn(
        "group relative block w-full overflow-hidden rounded-2xl sm:rounded-3xl border bg-blush aspect-[4/5] sm:aspect-[3/4] transition-all duration-500 will-change-transform",
        isActive
          ? "border-gold/45 shadow-elegant scale-100 opacity-100"
          : "border-border/70 shadow-card sm:scale-[0.94] sm:opacity-80 hover:opacity-100",
        tilt.active && "duration-150",
      )}
    >
      <img
        src={src}
        alt={`Foto ${index + 1}`}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
      />

      {/* Dynamic warm sunlit sheen following cursor */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 transition-opacity duration-300",
          tilt.active ? "opacity-100" : "opacity-0",
        )}
        style={{
          background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255, 224, 158, 0.28), transparent 56%)`,
        }}
      />

      <span className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <span className="pointer-events-none absolute inset-3 rounded-2xl border border-white/25 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <span className="absolute bottom-4 left-4 rounded-full bg-black/35 backdrop-blur-md border border-white/20 px-3 py-1 text-[11px] font-medium tracking-[0.2em] text-white/90">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="absolute bottom-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
        <Expand size={15} />
      </span>
    </button>
  );
}
