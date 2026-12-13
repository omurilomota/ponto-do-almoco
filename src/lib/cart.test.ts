import { describe, expect, it } from "vitest";
import { adicionarItem, ajustarQuantidade, montarMensagemWhatsApp, totalCentavos, totalItens } from "./cart";

const precos: Record<string, number> = { a: 1000, b: 500 };

describe("sacola", () => {
  it("adiciona, incrementa e remove ao zerar", () => {
    let itens = adicionarItem([], "a");
    itens = adicionarItem(itens, "a");
    itens = adicionarItem(itens, "b");
    expect(itens).toEqual([
      { id: "a", quantidade: 2 },
      { id: "b", quantidade: 1 },
    ]);
    expect(totalItens(itens)).toBe(3);
    expect(totalCentavos(itens, (id) => precos[id])).toBe(2500);
    itens = ajustarQuantidade(itens, "a", -2);
    expect(itens).toEqual([{ id: "b", quantidade: 1 }]);
  });

  it("mensagem de WhatsApp traz itens, taxa só na entrega e total", () => {
    const msg = montarMensagemWhatsApp(
      [{ nome: "Marmita econômica", quantidade: 2, precoCentavos: 1490 }],
      true,
      490,
    ).replaceAll(" ", " ");
    expect(msg).toContain("2x Marmita econômica — R$ 29,80");
    expect(msg).toContain("Entrega: R$ 4,90");
    expect(msg).toContain("Total: R$ 34,70");
    const retirada = montarMensagemWhatsApp(
      [{ nome: "Suco natural 500 ml", quantidade: 1, precoCentavos: 800 }],
      false,
      490,
    ).replaceAll(" ", " ");
    expect(retirada).toContain("Retirada no balcão: sem taxa");
    expect(retirada).toContain("Total: R$ 8,00");
  });
});
