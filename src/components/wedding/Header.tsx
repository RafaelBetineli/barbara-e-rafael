import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { reception, story, wedding } from "@/data/wedding";
import { galleryImages, monogramImage } from "@/data/gallery";
import { gifts } from "@/data/gifts";

const NAV = [
  ...(story.length > 0 ? [{ href: "#historia", label: "História" }] : []),
  { href: "#padrinhos", label: "Padrinhos" },
  { href: "#cerimonia", label: "Cerimônia" },
  ...(reception.length > 0 ? [{ href: "#recepcao", label: "Recepção" }] : []),
  ...(galleryImages.length > 0 ? [{ href: "#galeria", label: "Galeria" }] : []),
  ...(gifts.length > 0 ? [{ href: "#presentes", label: "Presentes" }] : []),
  { href: "#faq", label: "Dúvidas" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeHref, setActiveHref] = useState<string>("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV.map((n) => n.href.slice(1));
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (els.length === 0) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveHref(`#${visible.target.id}`);
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.1, 0.4] },
    );

    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled ? "px-3 sm:px-6 pt-3" : "px-0 pt-0",
      )}
    >
      {/* Scroll progress hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 z-[60] h-[2px] bg-gradient-to-r from-sun via-primary to-rose transition-[width] duration-150"
        style={{ width: `${progress}%` }}
      />

      <div
        className={cn(
          "mx-auto flex items-center justify-between transition-all duration-500",
          scrolled
            ? "max-w-6xl h-13 sm:h-14 md:h-16 px-3 sm:px-5 md:px-7 rounded-full bg-background/85 backdrop-blur-xl border border-border/70 shadow-elegant"
            : "max-w-7xl h-16 md:h-20 px-4 sm:px-5 md:px-8 bg-transparent",
        )}
      >
        <a
          href="#top"
          onClick={() => setOpen(false)}
          aria-label={`${wedding.couple.groom} & ${wedding.couple.bride} — voltar ao topo`}
          className="group relative inline-flex size-11 shrink-0 items-center justify-center rounded-full md:size-14 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
        >
          {/* Ambient golden glow */}
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute -inset-2 rounded-full blur-md transition-all duration-500",
              scrolled
                ? "bg-[radial-gradient(circle,rgba(235,140,95,0.22)_0%,transparent_72%)] opacity-40 group-hover:opacity-95 group-hover:scale-125"
                : "bg-[radial-gradient(circle,rgba(255,222,155,0.45)_0%,transparent_72%)] opacity-55 group-hover:opacity-100 group-hover:scale-125",
            )}
          />

          {/* Rotating delicate halo ring on hover */}
          <span
            aria-hidden="true"
            className={cn(
              "animate-spin-slow pointer-events-none absolute -inset-1.5 rounded-full border border-dashed opacity-0 scale-75 transition-all duration-500 group-hover:opacity-100 group-hover:scale-110",
              scrolled ? "border-gold/65" : "border-sun/70",
            )}
          />

          <img
            src={monogramImage}
            width={40}
            height={34}
            alt={`Monograma ${wedding.initials}`}
            className={cn(
              "relative z-10 h-auto w-10 object-contain select-none transition-all duration-300 group-hover:scale-105 group-active:scale-95",
              scrolled
                ? "md:w-12 drop-shadow-[0_2px_6px_rgba(90,45,25,0.18)]"
                : "md:w-14 drop-shadow-[0_2px_4px_rgba(0,0,0,0.55)]",
            )}
          />
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-4 lg:gap-7"
        >
          {NAV.map((n) => {
            const isActive = scrolled && activeHref === n.href;
            return (
              <a
                key={n.href}
                href={n.href}
                className={cn(
                  "relative py-1 text-sm font-medium transition-colors",
                  isActive
                    ? "text-primary"
                    : scrolled
                      ? "text-foreground/75 hover:text-primary"
                      : "text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)] hover:text-sun",
                )}
              >
                {n.label}
                <span
                  className={cn(
                    "absolute inset-x-0 -bottom-0.5 h-px origin-center transition-transform duration-300",
                    scrolled ? "bg-primary" : "bg-sun",
                    isActive ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </a>
            );
          })}
        </nav>

        <a
          href="#rsvp"
          className="btn-luminous hidden md:inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium shadow-soft hover:scale-[1.02] transition"
        >
          Confirmar Presença
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "md:hidden inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors",
            scrolled
              ? "border-border text-foreground bg-background/60"
              : "border-white/50 text-white bg-black/35 backdrop-blur-sm",
          )}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
          {open ? "Fechar" : "Menu"}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        inert={!open}
        className={cn(
          "md:hidden overflow-y-auto overscroll-contain transition-[max-height,opacity,margin] duration-300 bg-background/95 backdrop-blur-xl border border-border/80 shadow-elegant",
          scrolled ? "mx-1 mt-2 rounded-3xl" : "border-x-0",
          open ? "max-h-[calc(100dvh-5.5rem)] opacity-100" : "max-h-0 opacity-0 border-transparent",
        )}
      >
        <nav className="flex flex-col px-5 py-3 sm:px-6 sm:py-6 sm:gap-1">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="py-3 text-foreground/85 border-b border-border/60 last:border-0 text-sm font-medium hover:text-primary transition-colors"
            >
              {n.label}
            </a>
          ))}
          <a
            href="#rsvp"
            onClick={() => setOpen(false)}
            className="btn-luminous mt-4 inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground px-5 py-3 text-sm font-medium"
          >
            Confirmar Presença
          </a>
        </nav>
      </div>
    </header>
  );
}
