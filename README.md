# Ponto do Almoço — demonstração

Demonstração pública de padaria/confeitaria/cafeteria: cardápio por categoria, sacola e **pedido em 2 toques pelo WhatsApp** (adicionar → enviar), sem login para o cliente, com encomendas confirmadas na conversa. Painel do dono guarda os pedidos localmente (só neste navegador) para avaliar o fluxo.

> Empresa, endereço e telefone fictícios. Nenhum pedido ou mensagem vai para um canal real. Não indexar (meta robots no HTML).
> Base de perfil: Panificadora Via Sabor (Adamantina/SP), conforme ficha pública conferida em 14/12/2026 — horários e canais publicados na fonte (seg–sex 6h–19h, sáb 6h–16h, dom 6h–11h; WhatsApp e Instagram públicos); preço por item NÃO publicado na fonte, por isso os preços da demo são fictícios de referência. Nome, endereço e telefone continuam fictícios; não é a Via Sabor nem qualquer negócio real.

## Stack e comandos

React 19 · Vite 7 · TypeScript · Vitest. Sem banco e sem dependência nova.

```bash
npm ci
npm run dev
npm run typecheck
npm test
npm run build
```

## Estrutura

| Caminho | Responsabilidade |
|---|---|
| `src/data/menu.ts` | Cardápio fictício, categorias e dados da loja |
| `src/lib/cart.ts` | Sacola, totais e montagem da mensagem de WhatsApp (com testes) |
| `src/App.tsx` | Vitrine, sacola, envio e painel do dono (demonstração) |

Aceite de produto: ação principal (pedir) em 2 toques no celular, sem cadastro; painel mostra o pedido organizado como o dono receberia no WhatsApp.
