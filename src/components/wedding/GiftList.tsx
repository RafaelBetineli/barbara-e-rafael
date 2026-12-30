import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { demoMode, gifts, giftPrice, type Gift } from "@/data/gifts";
import { SectionTitle } from "./SectionTitle";

export function GiftCard({ gift }: { gift: Gift }) {
  return (
    <span className="block overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-shadow hover:shadow-elegant">
      <img
        src={gift.image}
        alt=""
        loading="lazy"
        className="aspect-[4/3] w-full bg-white object-contain p-4 sm:p-6"
      />
      <span className="block p-4 text-center sm:p-6">
        <span className="block font-display text-xl text-balance">{gift.title}</span>
        <span className="mt-2 block text-sm font-medium text-primary">{giftPrice(gift)}</span>
      </span>
    </span>
  );
}

export function GiftList() {
  return (
    <section id="presentes" className="bg-gradient-romantic py-14 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 text-center md:px-8">
        <SectionTitle
          eyebrow={demoMode ? "Presentes · Demonstração" : "Lista de presentes"}
          title="Para quem quiser nos presentear"
          subtitle="A nossa maior alegria é celebrar com você. Se quiser nos dar um presente, aqui vão algumas ideias."
        />
        <div className="flex flex-wrap justify-center gap-5">
          {gifts.slice(0, 3).map((gift) => (
            <Link
              key={gift.id}
              to="/presentes"
              hash={gift.id}
              className="w-full max-w-xs rounded-2xl sm:w-[30%]"
            >
              <GiftCard gift={gift} />
            </Link>
          ))}
        </div>
        <Link
          to="/presentes"
          className="mt-9 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-soft hover:opacity-90"
        >
          Ver lista completa <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
