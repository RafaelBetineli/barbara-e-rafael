import { ArrowUp, Heart, Instagram, Mail, MapPin } from "lucide-react";
import { BotanicalCrest } from "./Ornaments";
import { ceremony, wedding } from "@/data/wedding";

export function Footer() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ceremony.fullAddress)}`;

  return (
    <footer className="relative bg-foreground text-background/90 pt-24 pb-12 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/65 to-transparent" />
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-64 w-[38rem] rounded-full bg-primary/15 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="text-center">
          <div className="mx-auto mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full border border-gold/35 bg-white/5 font-display text-xl text-sun shadow-card">
            {wedding.initials}
          </div>

          <div className="block">
            <span className="divider-gold">
              <span className="divider-gold-line" />
              {wedding.couple.groom} &amp; {wedding.couple.bride}
              <span className="divider-gold-line" />
            </span>
          </div>

          <h3 className="mt-5 font-display text-3xl md:text-5xl text-background text-balance">
            {wedding.footerQuote}
          </h3>
          <p className="mt-3 text-background/60 text-xs sm:text-sm tracking-[0.34em] uppercase">
            {wedding.dateShort}
          </p>
          <BotanicalCrest className="mx-auto mt-5 text-gold/70" />
        </div>

        <div className="mt-14 grid sm:grid-cols-3 gap-8 text-sm items-center">
          {wedding.email.length > 0 && (
            <div className="flex flex-col items-center sm:items-start gap-2 text-background/70">
              <span className="text-xs uppercase tracking-[0.2em] text-gold">Contato</span>
              {wedding.email.map((email) => (
                <a
                  key={email}
                  href={`mailto:${email}`}
                  className="hover:text-primary transition inline-flex items-center gap-2"
                >
                  <Mail size={14} /> {email}
                </a>
              ))}
            </div>
          )}

          <div className="flex flex-col items-center gap-2.5 text-background/75 sm:col-start-2">
            <span className="text-xs uppercase tracking-[0.2em] text-gold">Local</span>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs sm:text-sm hover:border-sun/45 hover:text-sun transition"
            >
              <MapPin size={14} className="text-sun" />
              {ceremony.venue} · {wedding.city}
            </a>
          </div>

          {wedding.instagram.length > 0 && (
            <div className="flex flex-col items-center sm:items-end gap-2 text-background/70">
              <span className="text-xs uppercase tracking-[0.2em] text-gold">Redes</span>
              <div className="flex flex-col items-center sm:items-end gap-2">
                {wedding.instagram.map((profile) => (
                  <a
                    key={profile.href}
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Instagram ${profile.label}`}
                    className="inline-flex items-center gap-2 hover:text-primary transition"
                  >
                    <Instagram size={14} /> {profile.label}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="mt-14 pt-6 border-t border-background/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-background/55">
          <p>© 2028 Bárbara &amp; Rafael. Todos os direitos reservados.</p>
          <p className="inline-flex items-center gap-1.5">
            Feito com <Heart size={11} className="text-primary fill-primary" /> para celebrar
            Bárbara &amp; Rafael
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-background/65 hover:text-sun transition"
          >
            Voltar ao topo
            <ArrowUp size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
