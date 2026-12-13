export type MenuItem = {
  id: string;
  nome: string;
  categoria: string;
  descricao: string;
  precoCentavos: number;
  detalhe?: string;
};

export const CATEGORIAS = ["Padaria", "Lanches & Porções", "Pizzas", "Bebidas"] as const;

/** Menu por período de funcionamento — a cara do negócio real que inspirou a demo:
 * padaria durante o dia; lanches, porções e pizzas à noite. */
export const PERIODOS: Record<"dia" | "noite", string[]> = {
  dia: ["Padaria", "Bebidas"],
  noite: ["Lanches & Porções", "Pizzas", "Bebidas"],
};

export const CARDAPIO: MenuItem[] = [
  {
    id: "pao-frances",
    nome: "Pão francês",
    categoria: "Padaria",
    descricao: "Crocante por fora, macio por dentro. Sai do forno ao longo da manhã.",
    precoCentavos: 90,
    detalhe: "Unidade",
  },
  {
    id: "pao-de-queijo",
    nome: "Pão de queijo da casa",
    categoria: "Padaria",
    descricao: "Receita da casa, queijo curado e fornada ao longo do dia.",
    precoCentavos: 550,
    detalhe: "Unidade",
  },
  {
    id: "bolo-cenoura",
    nome: "Bolo de cenoura (fatia)",
    categoria: "Padaria",
    descricao: "Fatia generosa com cobertura de chocolate. Encomenda de bolo inteiro no WhatsApp.",
    precoCentavos: 750,
  },
  {
    id: "cafe-coado",
    nome: "Café coado",
    categoria: "Padaria",
    descricao: "Passado na hora, servido com ou sem açúcar ao pedir.",
    precoCentavos: 450,
    detalhe: "Xícara",
  },
  {
    id: "misto-quente",
    nome: "Misto quente da casa",
    categoria: "Lanches & Porções",
    descricao: "Presunto, queijo mussarela e tomate no pão de forma tostado.",
    precoCentavos: 1290,
  },
  {
    id: "x-burguer",
    nome: "X-burguer da casa",
    categoria: "Lanches & Porções",
    descricao: "Hambúrguer 75 g, queijo prato, alface, tomate e molho da casa.",
    precoCentavos: 1990,
  },
  {
    id: "porcao-batata",
    nome: "Porção de batata frita",
    categoria: "Lanches & Porções",
    descricao: "Batata crocante com sal e tempero da casa. Serve para dividir.",
    precoCentavos: 1800,
    detalhe: "Serve 2 a 3 pessoas",
  },
  {
    id: "frango-passarinho",
    nome: "Frango a passarinho",
    categoria: "Lanches & Porções",
    descricao: "Pedaços temperados e fritos, com limão e vinagrete.",
    precoCentavos: 2490,
    detalhe: "Serve 2 a 3 pessoas",
  },
  {
    id: "pizza-mussarela",
    nome: "Pizza mussarela (média)",
    categoria: "Pizzas",
    descricao: "Molho de tomate fresco, mussarela e orégano.",
    precoCentavos: 3490,
    detalhe: "6 pedaços",
  },
  {
    id: "pizza-calabresa",
    nome: "Pizza calabresa (média)",
    categoria: "Pizzas",
    descricao: "Calabresa fatiada, cebola e mussarela.",
    precoCentavos: 3890,
    detalhe: "6 pedaços",
  },
  {
    id: "pizza-portuguesa",
    nome: "Pizza portuguesa (média)",
    categoria: "Pizzas",
    descricao: "Presunto, ovo, ervilha, cebola e mussarela.",
    precoCentavos: 4190,
    detalhe: "6 pedaços",
  },
  {
    id: "suco-natural",
    nome: "Suco natural 500 ml",
    categoria: "Bebidas",
    descricao: "Laranja ou maracujá, batido na hora.",
    precoCentavos: 800,
  },
  {
    id: "refrigerante",
    nome: "Refrigerante lata",
    categoria: "Bebidas",
    descricao: "Lata 350 ml gelada. Consulte sabores ao pedir.",
    precoCentavos: 600,
  },
  {
    id: "agua-mineral",
    nome: "Água mineral 500 ml",
    categoria: "Bebidas",
    descricao: "Garrafa 500 ml com ou sem gás.",
    precoCentavos: 300,
  },
];

export const LOJA = {
  nome: "Ponto do Almoço",
  subtitulo: "Padaria · Pizzas e porções à noite",
  endereco: "Rua das Palmeiras, 420 — Centro, Panorama/SP",
  horario: "Padaria: seg a sáb · 6h às 19h — Noite: 18h às 22h",
  whatsapp: "5518999990140",
  whatsappExibido: "(18) 99999-0140",
  entregaTaxaCentavos: 490,
};
