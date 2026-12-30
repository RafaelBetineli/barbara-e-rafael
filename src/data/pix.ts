import { createStaticPixPayload } from "@/lib/pix";

// Dados públicos do QR Code. Prefira uma chave aleatória.
export const pix = {
  key: "",
  merchantName: "",
  merchantCity: "",
};

export function giftPix(priceInCents: number) {
  if (!pix.key.trim() || !pix.merchantName.trim() || !pix.merchantCity.trim()) return null;
  return createStaticPixPayload({ ...pix, priceInCents });
}
