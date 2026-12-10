import { useEffect, useState } from "react";
import { Heart, MapPin, Sparkles } from "lucide-react";
import { heroImage } from "@/data/gallery";
import { Countdown } from "./Countdown";
import { SunMotes } from "./Ornaments";
import { ceremony, wedding } from "@/data/wedding";

export function Hero() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => setOffset(Math.min(180, window.scrollY * 0.32));
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden">
      {/* Parallax + subtle Ken Burns background */}
      <div
        className="absolute inset-0 will-change-transform"
        style={offset === 0 ? undefined : { transform: `translate3d(0, ${offset}px, 0)` }}
      >
        <img
          src={heroImage}
          alt="Bárbara e Rafael em um campo de girassóis"
          width={1920}
          height={1280}
          loading="eager"
          fetchPriority="high"
          className="animate-ken-burns w-full h-full sm:relative sm:-left-[7%] sm:w-[115%] sm:max-w-none sm:h-[115%] object-cover object-[48%_45%]"
        />
      </div>

      {/* Multi-layered warm editorial overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-[#160f0c]/75" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(16,10,7,0.52)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(255,214,102,0.16),transparent_55%)]" />

      {/* Subtle inner framing & golden-hour motes */}
      <div className="pointer-events-none absolute inset-4 sm:inset-7 rounded-[2rem] border border-white/12" />
      <SunMotes tone="sun" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[100svh] px-5 py-28 text-center text-white">
        <span className="divider-gold text-white/90">
          <span className="divider-gold-line" />
          <span>Reserve essa data</span>
          <span className="divider-gold-line" />
        </span>

        <h1 className="mt-6 font-display text-5xl sm:text-7xl md:text-8xl font-medium leading-[1.03] text-balance drop-shadow-[0_6px_28px_rgba(0,0,0,0.35)]">
          {wedding.couple.groom}{" "}
          <span className="text-sun italic font-normal drop-shadow-[0_0_24px_rgba(255,214,102,0.45)]">
            &amp;
          </span>{" "}
          {wedding.couple.bride}
        </h1>

        <div className="mt-7 inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-white/25 bg-white/10 backdrop-blur-md px-5 py-2 text-xs sm:text-sm tracking-[0.26em] uppercase text-white/95">
          <span>{wedding.dateLabel}</span>
          <span className="h-1 w-1 rounded-full bg-sun" aria-hidden="true" />
          <span className="inline-flex items-center gap-1.5 tracking-[0.2em]">
            <Sparkles size={12} className="text-sun" />
            {ceremony.venue}
          </span>
        </div>

        <p className="mt-5 max-w-md text-white/80 text-sm sm:text-base leading-relaxed">
          {wedding.tagline}
        </p>

        <div className="mt-9 sm:mt-11 w-full max-w-2xl">
          <Countdown variant="light" />
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
          <a
            href="#rsvp"
            className="btn-luminous inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-3.5 text-sm font-medium shadow-elegant hover:scale-[1.03] active:scale-[0.99] transition"
          >
            <Heart size={16} strokeWidth={2} />
            Confirmar Presença
          </a>
          <a
            href="#cerimonia"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/45 bg-white/10 backdrop-blur-md px-7 py-3.5 text-sm font-medium text-white hover:bg-white/20 hover:border-white/70 transition"
          >
            <MapPin size={16} strokeWidth={2} />
            Ver Local
          </a>
        </div>

        {/* Editorial scroll indicator */}
        <a
          href="#padrinhos"
          className="group absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/70 hover:text-white transition"
          aria-label="Rolar para saber mais"
        >
          <span className="text-[10px] uppercase tracking-[0.32em]">Explorar</span>
          <span className="relative h-8 w-px bg-white/25 overflow-hidden">
            <span className="animate-scroll-line absolute inset-0 bg-gradient-to-b from-sun via-white to-transparent" />
          </span>
        </a>
      </div>
    </section>
  );
}
