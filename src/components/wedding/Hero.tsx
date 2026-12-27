import { useEffect, useState } from "react";
import { Heart, MapPin, Sparkles } from "lucide-react";
import { heroImage } from "@/data/gallery";
import { Countdown } from "./Countdown";
import { SunMotes } from "./Ornaments";
import { ceremony, wedding } from "@/data/wedding";

export function Hero() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const parallax = window.matchMedia(
      "(min-width: 40rem) and (min-height: 32rem) and (prefers-reduced-motion: no-preference)",
    );
    const onScroll = () => setOffset(parallax.matches ? Math.min(180, window.scrollY * 0.32) : 0);
    parallax.addEventListener("change", onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      parallax.removeEventListener("change", onScroll);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden bg-foreground">
      {/* Parallax + subtle Ken Burns background */}
      <div
        className="hero-photo absolute inset-0 hero-wide:will-change-transform"
        style={offset === 0 ? undefined : { transform: `translate3d(0, ${offset}px, 0)` }}
      >
        <img
          src={heroImage}
          alt="Bárbara e Rafael em um campo de girassóis"
          width={1920}
          height={1280}
          loading="eager"
          fetchPriority="high"
          className="animate-ken-burns w-full h-full hero-wide:relative hero-wide:-left-[7%] hero-wide:w-[115%] hero-wide:max-w-none hero-wide:h-[115%] object-cover object-[45%_45%] hero-wide:object-[48%_45%]"
        />
      </div>

      {/* Multi-layered warm editorial overlay */}
      <div className="hero-shade absolute inset-0 bg-[linear-gradient(180deg,rgba(18,12,8,0.4),transparent_23%,transparent_40%,rgba(22,12,6,0.68)_68%,rgba(22,12,6,0.9))] hero-wide:bg-gradient-to-b from-black/55 via-black/25 to-[#160f0c]/75" />
      <div className="absolute inset-0 hidden hero-wide:block bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(16,10,7,0.52)_100%)]" />
      <div className="absolute inset-0 hidden hero-wide:block bg-[radial-gradient(circle_at_50%_28%,rgba(255,214,102,0.16),transparent_55%)]" />

      {/* Subtle inner framing & golden-hour motes */}
      <div className="pointer-events-none absolute hidden hero-wide:block hero-wide:inset-7 rounded-[2rem] border border-white/12" />
      <SunMotes tone="sun" className="hidden hero-wide:block" />

      {/* Content */}
      <div className="hero-content relative z-10 flex flex-col items-center justify-end hero-wide:justify-center min-h-[100svh] px-4 hero-wide:px-5 pt-[53svh] pb-[clamp(1.5rem,6svh,4rem)] hero-wide:py-28 text-center text-white">
        <span className="divider-gold hidden hero-wide:inline-flex text-white/90">
          <span className="divider-gold-line" />
          <span>Reserve essa data</span>
          <span className="divider-gold-line" />
        </span>

        <h1 className="hero-wide:mt-6 font-display text-[clamp(1.875rem,9.6vw,3rem)] hero-wide:text-7xl hero-wide:md:text-8xl font-medium leading-[1.03] text-balance drop-shadow-[0_6px_28px_rgba(0,0,0,0.35)]">
          {wedding.couple.groom}{" "}
          <span className="text-sun italic font-normal drop-shadow-[0_0_24px_rgba(255,214,102,0.45)]">
            &amp;
          </span>{" "}
          {wedding.couple.bride}
        </h1>

        <div className="mt-3 hero-wide:mt-7 inline-flex flex-wrap items-center justify-center gap-2 hero-wide:gap-2.5 hero-wide:rounded-full hero-wide:border hero-wide:border-white/25 hero-wide:bg-white/10 hero-wide:backdrop-blur-md hero-wide:px-5 hero-wide:py-2 text-[11px] hero-wide:text-sm tracking-[0.09em] hero-wide:tracking-[0.26em] uppercase text-white/95">
          <span>{wedding.dateLabel}</span>
          <span className="h-1 w-1 rounded-full bg-sun" aria-hidden="true" />
          <span className="inline-flex items-center gap-1.5 hero-wide:tracking-[0.2em]">
            <Sparkles size={12} className="hidden hero-wide:block text-sun" />
            {ceremony.venue}
          </span>
        </div>

        <p className="mt-3 hero-wide:mt-5 max-w-[19rem] hero-wide:max-w-md text-white/90 hero-wide:text-white/80 text-sm hero-wide:text-base leading-relaxed text-balance hidden [@media(min-height:42rem)]:block hero-wide:block">
          {wedding.tagline}
        </p>

        <div className="mt-6 hero-wide:mt-11 w-full max-w-[17rem] hero-wide:max-w-2xl">
          <Countdown variant="light" />
        </div>

        <div className="mt-6 hero-wide:mt-10 flex flex-wrap items-center justify-center gap-2 hero-wide:gap-4">
          <a
            href="#rsvp"
            className="btn-luminous inline-flex items-center justify-center gap-1.5 hero-wide:gap-2 rounded-full bg-primary text-primary-foreground px-4 hero-wide:px-7 py-3 hero-wide:py-3.5 text-[13px] hero-wide:text-sm font-medium shadow-elegant hover:scale-[1.03] active:scale-[0.99] transition"
          >
            <Heart size={16} strokeWidth={2} className="size-3.5 hero-wide:size-4" />
            Confirmar Presença
          </a>
          <a
            href="#cerimonia"
            className="inline-flex items-center justify-center gap-1.5 hero-wide:gap-2 rounded-full border border-white/45 hero-wide:bg-white/10 hero-wide:backdrop-blur-md px-3 hero-wide:px-7 py-3 hero-wide:py-3.5 text-[13px] hero-wide:text-sm font-medium text-white hover:bg-white/20 hover:border-white/70 transition"
          >
            <MapPin size={16} strokeWidth={2} className="size-3.5 hero-wide:size-4" />
            Ver Local
          </a>
        </div>

        {/* Editorial scroll indicator */}
        <a
          href="#padrinhos"
          className="group absolute bottom-6 left-1/2 -translate-x-1/2 hidden hero-wide:flex flex-col items-center gap-2 text-white/70 hover:text-white transition"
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
