# Atendimentos 01: página e seção de atendimentos realizados

> Status: em implementação · Supervisor: Codex · Data: 2026-12-20

## Objetivo

Mostrar o trabalho do estúdio com fotos e vídeos reais, numa seção da home e numa página própria, e abrir espaço para depoimentos de clientes. Pedido do Matheus em 2026-12-20, com uma referência de fotos empilhadas estilo polaroid ao lado de um depoimento, adaptada à marca (sem copiar a referência).

## Requisitos

- R1. **Página `/atendimentos/`.** Destaques em pilha de polaroids, galeria com filtro por serviço (fotos e o vídeo do tour) e bloco de depoimentos.
- R2. **Seção na home** com a mesma pilha (5 primeiros itens) e link para a página.
- R3. **Pilha de polaroids:** fotos em moldura marfim, levemente giradas, com o serviço e o número; texto do item (ou o depoimento) ao lado; setas, contador "01 / 07", barra de progresso, teclado e arrastar no celular. Fundo verde da marca (`#2F4234`), destaque no rosa principal (`#F3CCBE`).
- R4. **Sem conteúdo inventado.** Só fotos e vídeos que já estão no repositório; nenhum depoimento ou nome de cliente criado. Depoimentos só aparecem com `autorizado: true` em `src/_data/atendimentos.js`; sem nenhum, a página convida a cliente a enviar o dela pelo WhatsApp.
- R5. **Navegação.** "Atendimentos" no menu, no menu do celular e no rodapé.
- R6. **SEO e IAs.** A página entra no sitemap (com imagem), tem breadcrumb, `CollectionPage` com `ItemList` de imagens e `VideoObject` do tour, e aparece no `llms.txt` e no `llms-full.txt`.
- R7. **Mobile first**, depois tablet e desktop; movimento reduzido respeitado; funciona sem JavaScript (primeira foto e galeria completa visíveis).

## Material que depende do Matheus e da Vitória

- [ ] Fotos de atendimentos reais (unhas, cílios, sobrancelhas), de preferência antes e depois.
- [ ] Vídeos curtos de atendimentos.
- [ ] Depoimentos com autorização escrita da cliente (texto, primeiro nome e inicial, serviço).

## Critérios de aceite

1. `/atendimentos/` com H1, pilha, galeria filtrável e bloco de depoimentos; `npm run check` sem erros.
2. A home mostra a seção com 5 fotos e o link "Ver todos os atendimentos".
3. Setas, teclado (← →) e arrastar trocam a foto; contador e barra acompanham.
4. Sem JavaScript, a primeira foto e a galeria completa aparecem; os controles e os filtros ficam ocultos.
5. Depoimento só aparece com `autorizado: true` (testado com um item temporário e revertido).
6. Menu: 5 itens divididos dos dois lados do logo a partir de 1280 px; abaixo disso, menu no botão.
7. Sitemap, JSON-LD e `llms*.txt` incluem a página.
