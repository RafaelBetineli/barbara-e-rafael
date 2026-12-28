export const faqTitle = "Antes do Grande Dia";
export const faqSubtitle =
  "Reunimos algumas informações para que você possa aproveitar cada momento da nossa celebração com tranquilidade.";

type FaqItem = {
  q: string;
  a: string;
  rsvp?: boolean;
};

// Ativar a orientação de envio quando o RSVP puder registrar confirmações.
const rsvpAvailable = false;

const questions: FaqItem[] = [
  // Local e estrutura
  {
    q: "Onde será realizado o casamento?",
    a: "Nossa celebração acontecerá na Villa Vezzane, localizada na Rua Benedito Fontana, 510, Parque Suíço, em Mairiporã – SP.",
  },
  {
    q: "A cerimônia e a festa serão no mesmo local?",
    a: "Sim! Todos os momentos da nossa celebração acontecerão na Villa Vezzane, para que vocês possam aproveitar o dia sem precisar se deslocar.",
  },
  {
    q: "O local possui estacionamento?",
    a: "Sim! O espaço conta com estacionamento próprio, gratuito e com orientador para auxiliar na chegada dos convidados.",
  },
  {
    q: "Com quanto tempo de antecedência devo chegar?",
    a: "Recomendamos que cheguem com antecedência para aproveitar a recepção de boas-vindas e acompanhar todos os momentos da cerimônia.",
  },
  {
    q: "E se chover no dia do casamento?",
    a: "Não se preocupe! A Villa Vezzane possui uma estrutura coberta, o Garden Verona, preparada para a realização da cerimônia.",
  },
  {
    q: "O espaço possui acessibilidade?",
    a: "Sim! O local conta com recursos de acessibilidade. Caso necessite de alguma assistência específica, pedimos que entre em contato conosco antecipadamente.",
  },
  {
    q: "O local possui espaço infantil?",
    a: "Sim! A Villa Vezzane dispõe de um espaço infantil com brinquedos, câmera e monitora. Crianças menores de cinco anos deverão estar acompanhadas por um adulto responsável.",
  },
  // Gastronomia
  {
    q: "O que será servido durante a festa?",
    a: "Preparamos uma experiência gastronômica especial, com coquetéis, rodízio de pizzas salgadas e doces, sobremesas e bebidas ao longo da celebração.",
  },
  {
    q: "Haverá bebidas alcoólicas?",
    a: "Sim! O buffet inclui cerveja à vontade após a cerimônia, opções de bebidas não alcoólicas, além de contar também com um bar de drinks à vontade!",
  },
  {
    q: "Tenho uma restrição alimentar. Como devo proceder?",
    a: "Pedimos que nos informem antecipadamente para que possamos verificar as possibilidades de atendimento junto ao buffet.",
  },
  // Convites e confirmação de presença
  {
    q: "Posso levar um acompanhante?",
    a: "Para que possamos preparar cada detalhe com carinho, pedimos que respeitem os nomes indicados no convite.",
  },
  {
    q: "Como faço para confirmar minha presença?",
    a: "A confirmação poderá ser realizada diretamente na seção de confirmação de presença do nosso site.",
    rsvp: true,
  },
  {
    q: "E se eu confirmar presença e não puder comparecer?",
    a: "Caso aconteça algum imprevisto, pedimos que nos avisem assim que possível, para que possamos reorganizar os preparativos.",
  },
];

// Preencher somente com respostas aprovadas pelos noivos.
const pending: FaqItem[] = [
  { q: "Qual traje devo utilizar?", a: "" },
  { q: "Existe alguma cor que devo evitar?", a: "" },
  { q: "Crianças estão convidadas?", a: "" },
  { q: "Até quando posso confirmar presença?", a: "" },
  { q: "Até que horas será a festa?", a: "" },
  { q: "Posso tirar fotos durante a cerimônia?", a: "" },
  { q: "Onde encontro a lista de presentes?", a: "" },
  { q: "Há opções de hospedagem próximas?", a: "" },
];

export const faqs = [...questions, ...pending].filter(
  (item) => item.a.trim() && (!item.rsvp || rsvpAvailable),
);
