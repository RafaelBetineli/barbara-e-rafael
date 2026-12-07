import { Instagram, Mail, MapPin, Heart } from "lucide-react";
import { wedding } from "@/data/wedding";

export function Footer() {
  return (
    <footer className="relative bg-foreground text-background/90 pt-20 pb-10 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="text-center">
          <span className="divider-gold">
            <span className="divider-gold-line" />
            {wedding.couple.groom} & {wedding.couple.bride}
            <span className="divider-gold-line" />
          </span>
          <h3 className="mt-5 font-display text-3xl md:text-4xl text-background">
            {wedding.footerQuote}
          </h3>
          <p className="mt-3 text-background/60 text-sm tracking-[0.3em] uppercase">
            {wedding.dateShort}
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-3 gap-8 text-sm">
          {wedding.email.length > 0 && <div className="flex flex-col items-center sm:items-start gap-2 text-background/70">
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
          </div>}
          <div className="flex flex-col items-center gap-2 text-background/70 sm:col-start-2">
            <span className="text-xs uppercase tracking-[0.2em] text-gold">Local</span>
            <span className="inline-flex items-center gap-2">
              <MapPin size={14} /> Villa Vezzane · {wedding.city}
            </span>
          </div>
          {wedding.instagram.length > 0 && <div className="flex flex-col items-center sm:items-end gap-2 text-background/70">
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
          </div>}
        </div>

        <div className="mt-14 pt-6 border-t border-background/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-background/50">
          <p>© 2028 Bárbara & Rafael. Todos os direitos reservados.</p>
          <p className="inline-flex items-center gap-1.5">
            Feito com <Heart size={11} className="text-primary fill-primary" /> para o nosso grande
            dia
          </p>
        </div>
      </div>
    </footer>
  );
}
