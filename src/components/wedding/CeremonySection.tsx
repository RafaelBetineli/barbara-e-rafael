import { CalendarPlus, Church, Clock, ExternalLink, MapPin } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { Reveal } from "./Reveal";
import { BotanicalCrest, SunMotes } from "./Ornaments";
import { ceremony, wedding } from "@/data/wedding";
import { ceremonyImage } from "@/data/gallery";

function formatIcsUtc(date: Date) {
  return date
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");
}

function downloadWeddingIcs() {
  const start = new Date(wedding.dateISO);
  const end = new Date(start.getTime() + 6 * 60 * 60 * 1000);
  const summary = `Casamento ${wedding.couple.groom} & ${wedding.couple.bride}`;
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Barbara e Rafael//Wedding//PT-BR",
    "BEGIN:VEVENT",
    `UID:casamento-barbara-rafael@villavezzane`,
    `DTSTAMP:${formatIcsUtc(new Date())}`,
    `DTSTART:${formatIcsUtc(start)}`,
    `DTEND:${formatIcsUtc(end)}`,
    `SUMMARY:${summary}`,
    `LOCATION:${ceremony.fullAddress}`,
    `DESCRIPTION:${wedding.tagline}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "casamento-barbara-e-rafael.ics";
  a.click();
  URL.revokeObjectURL(url);
}

export function CeremonySection() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ceremony.fullAddress)}`;

  return (
    <section id="cerimonia" className="relative py-24 md:py-32 bg-background overflow-hidden">
      <div className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 h-72 w-[42rem] rounded-full bg-blush/60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionTitle
          eyebrow="Onde Diremos Sim"
          title="Cerimônia ao pôr do sol"
          subtitle="Em meio ao verde de Mairiporã, vamos trocar votos no fim de tarde e começar nossa festa com o coração aberto."
        />

        <Reveal variant="scale">
          <div className="group relative min-h-[540px] md:min-h-[600px] lg:min-h-[640px] flex items-end lg:items-center overflow-hidden rounded-[2rem] border border-border/80 shadow-elegant">
            {/* Full-bleed venue background */}
            <img
              src={ceremonyImage}
              alt={`${ceremony.venue} — espaço da cerimônia`}
              loading="lazy"
              className="animate-ken-burns absolute inset-0 h-full w-full object-cover object-[50%_58%] transition-transform duration-[1400ms] ease-out group-hover:scale-105"
            />

            {/* Editorial multi-layered scrim for legibility and golden-hour warmth */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#1a110c]/90 via-[#1a110c]/58 to-[#1a110c]/42" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1a110c]/88 via-[#1a110c]/20 to-[#1a110c]/35" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_22%,rgba(255,214,122,0.20),transparent_55%)]" />

            {/* Subtle inner framing border & floating light motes */}
            <div className="pointer-events-none absolute inset-3 sm:inset-5 rounded-[1.5rem] border border-white/15" />
            <SunMotes tone="warm" />

            <div className="relative z-10 w-full p-7 sm:p-10 md:p-14 lg:p-16 grid lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-12 items-end lg:items-center">
              {/* Left side: poetic venue intro */}
              <div className="text-white">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur-md px-4 py-1.5 text-xs uppercase tracking-[0.22em] text-white/90">
                  <Church size={14} className="text-sun" />
                  {wedding.city}
                </span>

                <h3 className="mt-6 font-display text-4xl sm:text-5xl md:text-6xl font-medium leading-[1.06] text-white text-balance">
                  {ceremony.venue}
                </h3>

                <div className="mt-5 flex items-center gap-3">
                  <span className="h-px w-10 bg-sun/70" />
                  <BotanicalCrest className="text-sun/85 h-3.5 w-7" />
                </div>

                <p className="mt-5 max-w-lg text-base md:text-lg text-white/85 leading-relaxed">
                  Às 16h30, entre flores, natureza e a luz dourada de fevereiro, queremos viver esse
                  instante olhando nos olhos de quem faz parte da nossa vida.
                </p>
              </div>

              {/* Right side: frosted glass details card */}
              <div className="rounded-3xl bg-[#19110d]/55 backdrop-blur-xl border border-white/20 p-6 sm:p-8 text-white shadow-2xl transition-all duration-500 group-hover:border-white/30 group-hover:bg-[#19110d]/65">
                <div className="space-y-5">
                  <Info icon={<MapPin size={18} />} label="Local" value={ceremony.venue} />
                  <div className="h-px bg-white/12" />
                  <Info icon={<Clock size={18} />} label="Horário" value={ceremony.time} />
                  {ceremony.address && (
                    <>
                      <div className="h-px bg-white/12" />
                      <Info icon={<MapPin size={18} />} label="Endereço" value={ceremony.address} />
                    </>
                  )}
                </div>

                <div className="mt-7 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-luminous inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3.5 text-sm font-medium shadow-soft hover:scale-[1.02] active:scale-[0.99] transition"
                  >
                    Abrir no Google Maps
                    <ExternalLink size={14} />
                  </a>

                  <button
                    type="button"
                    onClick={downloadWeddingIcs}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-md px-5 py-3.5 text-sm font-medium text-white hover:bg-white/20 transition"
                  >
                    <CalendarPlus size={15} />
                    Salvar data
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Info({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3.5">
      <div className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/12 text-sun border border-white/15">
        {icon}
      </div>
      <div className="min-w-0">
        <div className="text-[11px] uppercase tracking-[0.22em] text-white/65">{label}</div>
        <div className="mt-0.5 font-display text-lg text-white leading-snug">{value}</div>
      </div>
    </div>
  );
}
