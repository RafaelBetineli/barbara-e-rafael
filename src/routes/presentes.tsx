import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { monogramImage } from "@/data/gallery";
import { demoMode, gifts } from "@/data/gifts";
import { GiftDialog } from "@/components/wedding/GiftDialog";

export const Route = createFileRoute("/presentes")({
  head: () => ({ meta: [{ title: "Lista de presentes · Bárbara & Rafael" }] }),
  component: GiftCatalog,
});

function GiftCatalog() {
  return (
    <main className="min-h-screen bg-gradient-romantic text-foreground">
      <div className="mx-auto max-w-6xl px-5 py-6 sm:px-8 sm:pb-24">
        <Link
          to="/"
          hash={gifts.length ? "presentes" : ""}
          className="inline-flex min-h-11 items-center gap-2 text-sm hover:text-primary"
        >
          <ArrowLeft size={16} /> Voltar ao convite
        </Link>
        <div className="mx-auto mb-10 mt-6 max-w-xl text-center">
          <img src={monogramImage} alt="Bárbara e Rafael" className="mx-auto mb-6 h-16 w-auto" />
          <h1 className="font-display text-4xl sm:text-5xl">Lista de presentes</h1>
          <p className="mt-4 text-balance leading-relaxed text-muted-foreground">
            {demoMode
              ? "Demonstração com produtos e preços de exemplo. Escolha um presente para testar o Pix sem movimentar dinheiro."
              : gifts.length
                ? "Os presentes são simbólicos. Ao escolher um deles, você nos presenteia com o valor indicado via Pix."
                : "Estamos preparando a lista com carinho. Volte em breve!"}
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {gifts.map((gift) => (
            <GiftDialog key={gift.id} gift={gift} />
          ))}
        </div>
      </div>
    </main>
  );
}
