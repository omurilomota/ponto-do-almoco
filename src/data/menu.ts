export type MenuItem = {
  id: string;
  nome: string;
  categoria: string;
  descricao: string;
  precoCentavos: number;
  detalhe?: string;
  imagem?: string;
};

export const CATEGORIAS = ["Padaria", "Salgados & Doces", "Cafeteria", "Encomendas"] as const;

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
    precoCentavos: 475,
    detalhe: "Unidade",
  },
  {
    id: "pao-doce",
    nome: "Pão doce",
    categoria: "Padaria",
    descricao: "Massa macia e levemente adocicada, boa para acompanhar o café.",
    precoCentavos: 640,
    detalhe: "Unidade",
  },
  {
    id: "bolo-cenoura",
    nome: "Bolo de cenoura (fatia)",
    categoria: "Padaria",
    descricao: "Fatia generosa com cobertura de chocolate.",
    precoCentavos: 690,
  },
  {
    id: "coxinha",
    nome: "Coxinha",
    categoria: "Salgados & Doces",
    descricao: "Massa de batata, recheio de frango temperado e farinha crocante.",
    imagem: "/images/coxinha.jpg",
    precoCentavos: 520,
    detalhe: "Unidade",
  },
  {
    id: "empada-frango",
    nome: "Empada de frango",
    categoria: "Salgados & Doces",
    descricao: "Massa amanteigada e recheio de frango bem temperado.",
    precoCentavos: 720,
    detalhe: "Unidade",
  },
  {
    id: "enroladinho-salsicha",
    nome: "Enroladinho de salsicha",
    categoria: "Salgados & Doces",
    descricao: "Salsicha enrolada na massa da casa, assado até dourar.",
    imagem: "/images/salgados.jpg",
    precoCentavos: 560,
    detalhe: "Unidade",
  },
  {
    id: "sonho",
    nome: "Sonho",
    categoria: "Salgados & Doces",
    descricao: "Massa fofinha, polvilhada com açúcar e recheio cremoso.",
    precoCentavos: 615,
    detalhe: "Unidade",
  },
  {
    id: "cafe-coado",
    nome: "Café coado",
    categoria: "Cafeteria",
    descricao: "Passado na hora, servido com ou sem açúcar ao pedir.",
    precoCentavos: 400,
    detalhe: "Xícara",
  },
  {
    id: "cappuccino",
    nome: "Cappuccino",
    categoria: "Cafeteria",
    descricao: "Espresso, leite vaporizado e espuma cremosa, polvilhado com canela.",
    precoCentavos: 950,
    detalhe: "Xícara 120 ml",
  },
  {
    id: "suco-natural",
    nome: "Suco natural 500 ml",
    categoria: "Cafeteria",
    descricao: "Laranja ou maracujá, batido na hora.",
    precoCentavos: 850,
  },
  {
    id: "bolo-festa-encomenda",
    nome: "Bolo de festa sob encomenda",
    categoria: "Encomendas",
    descricao: "Bolo para aniversário e comemorações, montado conforme o pedido.",
    precoCentavos: 18900,
    detalhe: "Encomenda: confirmar data e detalhes no WhatsApp",
  },
  {
    id: "salgados-festa-cento",
    nome: "Salgados para festa",
    categoria: "Encomendas",
    descricao: "Salgados sortidos para festa, preparados para a data combinada.",
    precoCentavos: 11500,
    detalhe: "O cento · Encomenda: confirmar data e detalhes no WhatsApp",
  },
  {
    id: "torta-doce-encomenda",
    nome: "Torta doce sob encomenda",
    categoria: "Encomendas",
    descricao: "Torta doce para compartilhar, encomendada com antecedência.",
    precoCentavos: 13990,
    detalhe: "Encomenda: confirmar data e detalhes no WhatsApp",
  },
];

export const LOJA = {
  nome: "Ponto do Almoço",
  subtitulo: "Padaria e encomendas",
  endereco: "Rua das Palmeiras, 420 — Centro, Adamantina/SP",
  horario: "Segunda a sexta · 6h às 19h · Sábado 6h às 16h · Domingo 6h às 11h",
  whatsapp: "5518999990140",
  whatsappExibido: "(18) 99999-0140",
  entregaTaxaCentavos: 490,
};
