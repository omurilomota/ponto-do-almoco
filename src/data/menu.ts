export type MenuItem = {
  id: string;
  nome: string;
  categoria: string;
  descricao: string;
  precoCentavos: number;
  detalhe?: string;
};

export const CATEGORIAS = ["Almoços", "Marmitas", "Espetinhos", "Bebidas"] as const;

export const CARDAPIO: MenuItem[] = [
  {
    id: "prato-frango",
    nome: "Prato do dia — frango grelhado",
    categoria: "Almoços",
    descricao: "Arroz, feijão carioca, frango grelhado, couve refogada e salada do dia.",
    precoCentavos: 1890,
    detalhe: "Serve 1 pessoa",
  },
  {
    id: "feijoada",
    nome: "Feijoada completa",
    categoria: "Almoços",
    descricao: "Feijoada com couve, laranja, farofa e torresmo. Só aos sábados.",
    precoCentavos: 2490,
    detalhe: "Serve 1 pessoa",
  },
  {
    id: "porco-tacho",
    nome: "Porco no tacho com couve",
    categoria: "Almoços",
    descricao: "Carne de porco confitada com arroz branco e couve al dente.",
    precoCentavos: 2290,
  },
  {
    id: "marmita-economica",
    nome: "Marmita econômica",
    categoria: "Marmitas",
    descricao: "Arroz, feijão, frango ensopado e legumes cozidos.",
    precoCentavos: 1490,
    detalhe: "Embalagem para viagem",
  },
  {
    id: "marmita-tradicional",
    nome: "Marmita tradicional completa",
    categoria: "Marmitas",
    descricao: "Arroz, feijão, bife acebolado, ovo frito e salada separada.",
    precoCentavos: 1790,
  },
  {
    id: "marmita-fit",
    nome: "Marmita fit de frango",
    categoria: "Marmitas",
    descricao: "Frango grelhado, batata-doce, brócolis e arroz integral.",
    precoCentavos: 1690,
    detalhe: "Opção leve",
  },
  {
    id: "espetinho-carne",
    nome: "Espetinho de carne",
    categoria: "Espetinhos",
    descricao: "Alcatra temperada na brasa, acompanhada de vinagrete.",
    precoCentavos: 1200,
    detalhe: "Unidade generosa",
  },
  {
    id: "espetinho-frango",
    nome: "Espetinho de frango",
    categoria: "Espetinhos",
    descricao: "Cubos de frango marinados, grelhados na hora.",
    precoCentavos: 1000,
  },
  {
    id: "espetinho-linguica",
    nome: "Espetinho de linguiça artesanal",
    categoria: "Espetinhos",
    descricao: "Linguiça de fabricação própria, ponto crocante por fora.",
    precoCentavos: 1100,
  },
  {
    id: "suco-natural",
    nome: "Suco natural 500 ml",
    categoria: "Bebidas",
    descricao: "Laranja ou maracujá, batido na hora, sem açúcar ao pedir.",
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
  subtitulo: "Marmitas e espetinhos",
  endereco: "Rua Bahia, 318 — Centro, Junqueirópolis/SP",
  horario: "Segunda a sábado · 10h30 às 14h30",
  whatsapp: "5518999990140",
  whatsappExibido: "(18) 99999-0140",
  entregaTaxaCentavos: 490,
};
