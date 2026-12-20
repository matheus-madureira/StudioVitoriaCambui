# Atendimentos 01: design

> Requisitos: [requirements.md](requirements.md)

- **Dados:** `src/_data/atendimentos.js` é a fonte única (foto, serviço, título, texto, alt e o depoimento opcional). O filtro `autorizados` (Eleventy) devolve só itens com `depoimento.autorizado === true`.
- **Pilha:** partial `polaroid-stack.njk` + `stack.js`. Todas as polaroids ficam na mesma célula da grade (`grid-area: 1/1`), e `data-pos` (0 a 3) define rotação, deslocamento e camada; trocar de foto só muda `data-pos`, com transição de 0,7 s (desligada com movimento reduzido). Região com `aria-roledescription="carrossel"`, texto em `aria-live="polite"` e polaroids de trás com `aria-hidden`.
- **Galeria:** colunas CSS (`columns-2`/`lg:columns-3`) com polaroids brancas; filtros são botões com `aria-pressed` e um status para leitor de tela. Chips sem fotos (hoje, Sobrancelhas) não aparecem.
- **Cores:** fundo verde da marca, texto marfim, destaques em `#F3CCBE`. O ouro continua só em links, como pede o guia.
- **Menu:** com o item novo, os 5 links não cabem à esquerda do logo. A partir de 1280 px ficam 3 à esquerda (Serviços, Atendimentos, Sobre) e 2 à direita (Localização, Contato) antes do botão de agendar; de 1024 a 1279 px o menu passa para o botão, como no tablet.
- **SEO:** `CollectionPage` + `ItemList` de `ImageObject` + `VideoObject` (data de envio 2026-12-19, a do arquivo original). Sem marcação de avaliações: o Google não mostra estrelas de avaliações publicadas pelo próprio negócio, e ainda não há depoimentos.

## Alternativas descartadas

- **Biblioteca de carrossel:** descartada; o comportamento cabe em ~60 linhas de JavaScript sem dependências.
- **Depoimentos de exemplo para "preencher":** descartado; texto de cliente inventado não pode ir ao ar.
