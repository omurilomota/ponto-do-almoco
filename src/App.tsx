import { useEffect, useMemo, useState } from "react";
import { CARDAPIO, CATEGORIAS, LOJA, type MenuItem } from "@/data/menu";
import {
  adicionarItem,
  ajustarQuantidade,
  formatarBRL,
  montarMensagemWhatsApp,
  totalCentavos,
  totalItens,
  type CartLine,
} from "@/lib/cart";

const CHAVE_CARRINHO = "ponto-cart";
const CHAVE_PEDIDOS = "ponto-pedidos";

type Pedido = {
  numero: number;
  itens: { nome: string; quantidade: number }[];
  totalCentavos: number;
  entrega: boolean;
  status: "Novo" | "Preparando" | "Entregue";
  criadoEm: string;
};

const CORES_CATEGORIA: Record<string, string> = {
  Padaria: "#a8642c",
  "Salgados & Doces": "#b34a24",
  Cafeteria: "#3f6b4f",
  Encomendas: "#94351f",
};

function carregarCarrinho(): CartLine[] {
  try {
    const bruto = localStorage.getItem(CHAVE_CARRINHO);
    if (bruto) return JSON.parse(bruto) as CartLine[];
  } catch {
    /* ignora */
  }
  return [];
}

function carregarPedidos(): Pedido[] {
  try {
    const bruto = localStorage.getItem(CHAVE_PEDIDOS);
    if (bruto) return JSON.parse(bruto) as Pedido[];
  } catch {
    /* ignora */
  }
  return [];
}

function iniciais(nome: string): string {
  const partes = nome.replace(/[—–]/g, " ").split(/\s+/).filter(Boolean);
  const primeira = partes[0]?.[0] ?? "?";
  const segunda = partes[1]?.[0] ?? "";
  return (primeira + segunda).toUpperCase();
}

export default function App() {
  const [carrinho, setCarrinho] = useState<CartLine[]>(carregarCarrinho);
  const [pedidos, setPedidos] = useState<Pedido[]>(carregarPedidos);
  const [sacolaAberta, setSacolaAberta] = useState(false);
  const [painelAberto, setPainelAberto] = useState(false);
  const [entrega, setEntrega] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));
    } catch {
      /* ignora */
    }
  }, [carrinho]);

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE_PEDIDOS, JSON.stringify(pedidos));
    } catch {
      /* ignora */
    }
  }, [pedidos]);

  const porId = useMemo(() => new Map(CARDAPIO.map((i) => [i.id, i])), []);
  const precoDe = (id: string) => porId.get(id)?.precoCentavos ?? 0;
  const quantidade = totalItens(carrinho);
  const total = totalCentavos(carrinho, precoDe) + (entrega && quantidade > 0 ? LOJA.entregaTaxaCentavos : 0);

  const linhas = carrinho
    .map((l) => {
      const item = porId.get(l.id);
      return item ? { nome: item.nome, quantidade: l.quantidade, precoCentavos: item.precoCentavos } : null;
    })
    .filter((l): l is NonNullable<typeof l> => l !== null);

  const temEncomenda = carrinho.some((l) => porId.get(l.id)?.categoria === "Encomendas");

  const mensagem = montarMensagemWhatsApp(linhas, entrega, LOJA.entregaTaxaCentavos);
  const linkWhatsApp = `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(mensagem)}`;

  function registrarPedido() {
    if (linhas.length === 0) return;
    const numero = pedidos.length > 0 ? Math.max(...pedidos.map((p) => p.numero)) + 1 : 1041;
    setPedidos((atual) => [
      {
        numero,
        itens: linhas.map((l) => ({ nome: l.nome, quantidade: l.quantidade })),
        totalCentavos: total,
        entrega,
        status: "Novo",
        criadoEm: new Date().toISOString(),
      },
      ...atual,
    ]);
  }

  function mudarStatus(numero: number, status: Pedido["status"]) {
    setPedidos((atual) => atual.map((p) => (p.numero === numero ? { ...p, status } : p)));
  }

  const itemNaSacola = (id: string) => carrinho.find((l) => l.id === id)?.quantidade ?? 0;

  return (
    <div className="shell">
      <header className="topo">
        <div className="container topo-inner">
          <a className="marca" href="#inicio" aria-label={`${LOJA.nome}, início`}>
            <span className="marca-sigla" aria-hidden="true">PA</span>
            <span>
              <strong>{LOJA.nome}</strong>
              <small>{LOJA.subtitulo}</small>
            </span>
          </a>
          <span className="selo-demo">Demonstração</span>
          <button type="button" className="botao-sacola" onClick={() => setSacolaAberta(true)} aria-label={`Abrir sacola, ${quantidade} itens`}>
            Sacola
            {quantidade > 0 ? <span className="sacola-contagem">{quantidade}</span> : null}
          </button>
        </div>
      </header>

      <main id="inicio">
        <section className="hero">
          <div className="container">
            <p className="hero-local">{LOJA.endereco}</p>
            <h1>Pão fresco, café e encomendas — <em>pedido em 2 toques</em>.</h1>
            <p className="hero-sub">
              Pães, salgados, doces e café para o dia a dia no balcão — e bolos e salgados
              sob encomenda para a sua festa. Escolha no cardápio, toque em enviar: o pedido
              chega montado no WhatsApp, sem cadastro e sem baixar aplicativo.
            </p>
            <div className="hero-infos">
              <span>{LOJA.horario}</span>
              <a href={`tel:+55${LOJA.whatsapp.slice(2)}`}>{LOJA.whatsappExibido}</a>
            </div>
            <ol className="como-funciona" aria-label="Como funciona">
              <li><strong>1. Escolha</strong> no cardápio</li>
              <li><strong>2. Adicione</strong> à sacola</li>
              <li><strong>3. Envie</strong> pelo WhatsApp</li>
            </ol>
            <img className="hero-foto" src="/images/hero-buffet.jpg" alt="Balcão de padaria com comidas servidas — foto ilustrativa" />
          </div>
        </section>

        <nav className="categorias" aria-label="Categorias do cardápio">
          <div className="container categorias-lista">
            {CATEGORIAS.map((cat) => (
              <a key={cat} href={`#${cat.toLowerCase().replace(/\s+/g, "-")}`}>{cat}</a>
            ))}
          </div>
        </nav>

        <section className="faixa-encomendas" id="encomendas-destaque" aria-label="Encomendas para festa">
          <div className="container faixa-inner">
            <div>
              <h2>Encomendas para festa</h2>
              <p>
                Bolo sob encomenda, salgados para o cento e torta doce — com pelo menos 48h de
                antecedência (exemplo da demonstração). Você escolhe, envia pelo WhatsApp e
                confirma data, tamanho e detalhes na conversa.
              </p>
            </div>
            <a className="botao-claro" href="#encomendas">Ver encomendas</a>
          </div>
        </section>

        <div className="container">
          {CATEGORIAS.map((categoria) => (
            <section key={categoria} id={categoria.toLowerCase().replace(/\s+/g, "-")} className="secao-cardapio" aria-label={categoria}>
              <h2>{categoria}</h2>
              <div className="grade-itens">
                {CARDAPIO.filter((i) => i.categoria === categoria).map((item: MenuItem) => {
                  const qtd = itemNaSacola(item.id);
                  return (
                    <article key={item.id} className="item-card">
                      {item.imagem ? (
                        <img className="item-foto" src={item.imagem} alt={`Foto ilustrativa de ${item.nome}`} loading="lazy" />
                      ) : (
                        <div className="item-marca" style={{ background: CORES_CATEGORIA[item.categoria] }} aria-hidden="true">
                          {iniciais(item.nome)}
                        </div>
                      )}
                      <div className="item-corpo">
                        <div className="item-topo">
                          <h3>{item.nome}</h3>
                          <strong>{formatarBRL(item.precoCentavos)}</strong>
                        </div>
                        <p>{item.descricao}</p>
                        {item.detalhe ? <small>{item.detalhe}</small> : null}
                        <div className="item-acoes">
                          {qtd === 0 ? (
                            <button type="button" className="botao-add" onClick={() => setCarrinho((c) => adicionarItem(c, item.id))} aria-label={`Adicionar ${item.nome} ao pedido`}>
                              Adicionar · {formatarBRL(item.precoCentavos)}
                            </button>
                          ) : (
                            <div className="stepper" role="group" aria-label={`Quantidade de ${item.nome}`}>
                              <button type="button" onClick={() => setCarrinho((c) => ajustarQuantidade(c, item.id, -1))} aria-label={`Tirar um ${item.nome}`}>−</button>
                              <span>{qtd}</span>
                              <button type="button" onClick={() => setCarrinho((c) => adicionarItem(c, item.id))} aria-label={`Adicionar outro ${item.nome}`}>+</button>
                            </div>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        <section className="visite" aria-label="Visite a padaria">
          <div className="container">
            <h2>Visite a padaria</h2>
            <div className="visite-grid">
              <div className="visite-card">
                <strong>Endereço</strong>
                <p>{LOJA.endereco}</p>
                <a href="https://maps.google.com/?q=Rua+das+Palmeiras+420+Adamantina+SP" target="_blank" rel="noreferrer">Abrir no mapa</a>
              </div>
              <div className="visite-card">
                <strong>Horários</strong>
                <p>{LOJA.horario}</p>
              </div>
              <div className="visite-card">
                <strong>Pedir agora</strong>
                <p>
                  <a href={`tel:+55${LOJA.whatsapp.slice(2)}`}>{LOJA.whatsappExibido}</a>
                </p>
                <p>WhatsApp para pedidos e encomendas.</p>
              </div>
            </div>
          </div>
        </section>

        <footer className="rodape">
          <div className="container rodape-inner">
            <div>
              <strong>{LOJA.nome}</strong>
              <p>{LOJA.endereco}</p>
              <p>{LOJA.horario}</p>
            </div>
            <div>
              <p>
                <a href={`https://wa.me/${LOJA.whatsapp}`} target="_blank" rel="noreferrer">{LOJA.whatsappExibido}</a>
              </p>
              <button type="button" className="link-dono" onClick={() => setPainelAberto(true)}>
                Área do dono (demonstração)
              </button>
            </div>
          </div>
          <p className="rodape-aviso">
            Demonstração pública — empresa, endereço e telefone fictícios. Pedidos ficam salvos só neste navegador.
          </p>
          <p className="rodape-credito">
            <a href="https://wa.me/5518998133524" target="_blank" rel="noreferrer" aria-label="Falar com Murilo Mota no WhatsApp">
              Desenvolvido por Murilo Mota · 55 (18) 99813-3524
            </a>
          </p>
        </footer>
        {quantidade > 0 ? <div className="espaco-barra" /> : null}
      </main>

      {quantidade > 0 && !sacolaAberta ? (
        <div className="barra-fixa">
          <div className="container barra-inner">
            <span aria-live="polite">{quantidade} {quantidade === 1 ? "item" : "itens"} · {formatarBRL(total)}</span>
            <div className="barra-acoes">
              <button type="button" className="botao-secundario" onClick={() => setSacolaAberta(true)}>Ver sacola</button>
              <a
                className="botao-whats"
                href={linkWhatsApp}
                target="_blank"
                rel="noreferrer"
                onClick={registrarPedido}
              >
                Enviar pelo WhatsApp
              </a>
            </div>
          </div>
        </div>
      ) : null}

      {sacolaAberta ? (
        <div className="overlay" role="dialog" aria-modal="true" aria-label="Sua sacola">
          <div className="painel-lateral">
            <div className="painel-cabeca">
              <h2>Sua sacola</h2>
              <button type="button" className="botao-fechar" onClick={() => setSacolaAberta(false)} aria-label="Fechar sacola">×</button>
            </div>
            {linhas.length === 0 ? (
              <p className="vazio">Sua sacola está vazia. Escolha algo no cardápio.</p>
            ) : (
              <>
                <ul className="sacola-lista">
                  {carrinho.map((linha) => {
                    const item = porId.get(linha.id);
                    if (!item) return null;
                    return (
                      <li key={linha.id}>
                        <div>
                          <strong>{item.nome}</strong>
                          <small>{formatarBRL(item.precoCentavos)} cada</small>
                        </div>
                        <div className="stepper">
                          <button type="button" onClick={() => setCarrinho((c) => ajustarQuantidade(c, linha.id, -1))} aria-label={`Tirar um ${item.nome}`}>−</button>
                          <span>{linha.quantidade}</span>
                          <button type="button" onClick={() => setCarrinho((c) => adicionarItem(c, linha.id))} aria-label={`Adicionar outro ${item.nome}`}>+</button>
                        </div>
                        <strong>{formatarBRL(item.precoCentavos * linha.quantidade)}</strong>
                      </li>
                    );
                  })}
                </ul>
                <div className="entrega-toggle" role="group" aria-label="Retirada ou entrega">
                  <button type="button" className={!entrega ? "ativo" : ""} onClick={() => setEntrega(false)}>Retiro no balcão</button>
                  <button type="button" className={entrega ? "ativo" : ""} onClick={() => setEntrega(true)}>Entrega · {formatarBRL(LOJA.entregaTaxaCentavos)}</button>
                </div>
                {temEncomenda ? (
                  <p className="painel-nota">Encomenda: confirme data e detalhes na conversa do WhatsApp.</p>
                ) : null}
                <p className="sacola-total">Total: <strong>{formatarBRL(total)}</strong></p>
                <p className="painel-nota">Pagamento na retirada ou na entrega (demonstração). Preparo de exemplo: 20–30 min após a confirmação no WhatsApp.</p>
                <a className="botao-whats botao-cheio" href={linkWhatsApp} target="_blank" rel="noreferrer" onClick={registrarPedido}>
                  Enviar pedido pelo WhatsApp
                </a>
                <p className="painel-nota">Demonstração: ao enviar, o pedido também fica registrado no painel do dono deste navegador. Nenhum pedido real é feito.</p>
              </>
            )}
          </div>
        </div>
      ) : null}

      {painelAberto ? (
        <div className="overlay" role="dialog" aria-modal="true" aria-label="Painel do dono">
          <div className="painel-lateral painel-largo">
            <div className="painel-cabeca">
              <h2>Pedidos recebidos</h2>
              <button type="button" className="botao-fechar" onClick={() => setPainelAberto(false)} aria-label="Fechar painel">×</button>
            </div>
            <p className="painel-nota">Demonstração — pedidos salvos só neste navegador, para você avaliar o fluxo do dono.</p>
            {pedidos.length === 0 ? (
              <p className="vazio">Nenhum pedido ainda. Faça um pedido pela loja para vê-lo aparecer aqui.</p>
            ) : (
              <ul className="pedidos-lista">
                {pedidos.map((pedido) => (
                  <li key={pedido.numero}>
                    <div className="pedido-topo">
                      <strong>Pedido #{pedido.numero}</strong>
                      <span>{formatarBRL(pedido.totalCentavos)} · {pedido.entrega ? "Entrega" : "Retirada"}</span>
                    </div>
                    <p>{pedido.itens.map((i) => `${i.quantidade}x ${i.nome}`).join(" · ")}</p>
                    <label>
                      Status
                      <select
                        value={pedido.status}
                        onChange={(e) => mudarStatus(pedido.numero, e.target.value as Pedido["status"])}
                        aria-label={`Status do pedido ${pedido.numero}`}
                      >
                        <option>Novo</option>
                        <option>Preparando</option>
                        <option>Entregue</option>
                      </select>
                    </label>
                  </li>
                ))}
              </ul>
            )}
            <button
              type="button"
              className="botao-secundario"
              onClick={() => { setPedidos([]); setCarrinho([]); }}
            >
              Limpar dados da demonstração
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
