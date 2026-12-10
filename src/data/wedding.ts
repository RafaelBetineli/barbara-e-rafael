export const wedding = {
  couple: { groom: "Bárbara", bride: "Rafael" },
  initials: "B & R",
  dateISO: "2028-02-25T16:30:00-03:00",
  dateLabel: "25 · Fevereiro · 2028",
  dateShort: "25 · 02 · 2028",
  dateFriendly: "25 de fevereiro",
  city: "Mairiporã - São Paulo",
  email: [] as string[],
  instagram: [] as { label: string; href: string }[],
  tagline:
    "Um fim de tarde de verão para celebrar o nosso sim, cercados de carinho e boas risadas.",
  rsvpDeadline: "",
  footerQuote: "Contando os dias para brindar com você",
};

type StoryItem = { date: string; title: string; text: string };
// Preencher com a história do casal. A seção fica oculta enquanto vazia.
export const story: StoryItem[] = [];

export const ceremony = {
  venue: "Villa Vezzane",
  time: "16h30 · sexta-feira",
  address: "",
  fullAddress: "Villa Vezzane, Mairiporã - SP",
};

type ReceptionItem = { icon: "Sparkles" | "Shirt" | "Car" | "Info"; title: string; text: string };
// Preencher com festa, traje, estacionamento etc. A seção fica oculta enquanto vazia.
export const reception: ReceptionItem[] = [];
