type GiftOption = {
  id: string;
  type: "pix" | "external";
  icon: "QrCode" | "Gift";
  title: string;
  text: string;
  cta: string;
  tag?: string;
  href?: string;
};

// Preencher com Pix e/ou lista de presentes. A seção fica oculta enquanto vazia.
export const gifts: GiftOption[] = [];
