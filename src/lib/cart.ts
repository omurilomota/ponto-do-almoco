export type CartLine = { id: string; quantidade: number };

export function adicionarItem(itens: CartLine[], id: string): CartLine[] {
  const existente = itens.find((i) => i.id === id);
  if (existente) {
    return itens.map((i) => (i.id === id ? { ...i, quantidade: i.quantidade + 1 } : i));
  }
  return [...itens, { id, quantidade: 1 }];
}

export function ajustarQuantidade(itens: CartLine[], id: string, delta: number): CartLine[] {
  return itens
    .map((i) => (i.id === id ? { ...i, quantidade: i.quantidade + delta } : i))
    .filter((i) => i.quantidade > 0);
}

export function totalItens(itens: CartLine[]): number {
  return itens.reduce((soma, i) => soma + i.quantidade, 0);
}

export function totalCentavos(itens: CartLine[], precoDe: (id: string) => number): number {
  return itens.reduce((soma, i) => soma + precoDe(i.id) * i.quantidade, 0);
}

export function formatarBRL(centavos: number): string {
  return (centavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export type LinhaPedido = { nome: string; quantidade: number; precoCentavos: number };

export function montarMensagemWhatsApp(linhas: LinhaPedido[], entrega: boolean, taxaCentavos: number): string {
  const partes = ["Olá! Quero pedir no Ponto do Almoço:", ""];
  let subtotal = 0;
  for (const linha of linhas) {
    subtotal += linha.precoCentavos * linha.quantidade;
    partes.push(`• ${linha.quantidade}x ${linha.nome} — ${formatarBRL(linha.precoCentavos * linha.quantidade)}`);
  }
  const taxa = entrega ? taxaCentavos : 0;
  partes.push("", `Subtotal: ${formatarBRL(subtotal)}`);
  partes.push(entrega ? `Entrega: ${formatarBRL(taxa)}` : "Retirada no balcão: sem taxa");
  partes.push(`Total: ${formatarBRL(subtotal + taxa)}`);
  return partes.join("\n");
}
