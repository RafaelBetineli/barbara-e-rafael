import spices from "@/assets/gifts/spice-rack.webp";
import pot from "@/assets/gifts/silver-pot-with-glass-cap.webp";
import microwave from "@/assets/gifts/microwave-oven.webp";
import board from "@/assets/gifts/chopping-board.webp";
import mixer from "@/assets/gifts/hand-blender.webp";
import wok from "@/assets/gifts/carbon-steel-wok.webp";

export interface Gift {
  id: string;
  title: string;
  image: string;
  priceInCents: number;
  demo?: boolean;
}

// Os três primeiros presentes também aparecem na página inicial.
const catalog: Gift[] = [];
export const demoMode = import.meta.env.DEV && catalog.length === 0;

// Fotos de exemplo do catálogo de cozinha do DummyJSON.
export const gifts: Gift[] = demoMode
  ? [
      { id: "temperos", title: "Porta-temperos", image: spices, priceInCents: 8990 },
      { id: "panela", title: "Panela de inox", image: pot, priceInCents: 18990 },
      { id: "micro-ondas", title: "Micro-ondas", image: microwave, priceInCents: 64900 },
      { id: "tabua", title: "Tábua de corte", image: board, priceInCents: 6900 },
      { id: "mixer", title: "Mixer de mão", image: mixer, priceInCents: 14990 },
      { id: "wok", title: "Frigideira wok", image: wok, priceInCents: 21900 },
    ].map((gift) => ({ ...gift, demo: true }))
  : catalog;

const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function giftPrice(gift: Gift) {
  return currency.format(gift.priceInCents / 100);
}
