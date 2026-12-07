import { createStaticPixPayload } from "@/lib/pix";

// Preencher com os dados reais de Pix. Os presentes ficam ocultos enquanto não houver chave.
export const pix = {
  key: "",
  merchantName: "",
  merchantCity: "",
  description: "Presente casamento",
} as const;

export const pixCopyPaste = pix.key ? createStaticPixPayload(pix) : "";
