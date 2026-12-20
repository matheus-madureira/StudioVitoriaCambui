# Spec botoes-fonte-linear: fonte dos botões no estilo do Linear (prévia)

## Objetivo

O Matheus quer avaliar, numa prévia separada do PR #6, os botões com a mesma tipografia da citação de clientes da home do Linear ("You have a choice between moving fast and moving with care..."). Só a tipografia muda; cores, bordas, alturas e tamanho de 16 px ficam como estão. Não mesclar sem o ok dele.

## O que o Linear usa (lido do CSS da home em 2026-12-20)

- Classe `Ey56KW_quote`: `font-size: var(--title-3-size)` (24 px), `line-height: var(--title-3-line-height)` (1.33), `letter-spacing: var(--title-3-letter-spacing)` (-0.012em), `text-wrap: pretty`; sem `font-weight` próprio, então herda 400.
- Família: `--font-regular: "Inter Variable", "SF Pro Display", -apple-system, ...` (Inter 4.1, arquivo `InterVariable.woff2?v=4.1`).
- No `html, body`: `font-feature-settings: "cv01", "ss03"`, `font-variation-settings: "opsz" auto`, `-webkit-font-smoothing: antialiased`.

## Requisitos

- R1. Os botões `.btn` (rosa `btn-primary`, preto `btn-dark`, contorno `btn-ghost` e `btn-light`) usam Inter Variable a 400, entrelinha 1.33, espaçamento -0.012em e os recursos `cv01` e `ss03`. Links de texto não mudam.
- R2. Tamanho dos botões continua 16 px. Para manter o desenho das letras da citação, o tamanho óptico fica fixo em 24 (`"opsz" 24`), o mesmo que o Linear usa no texto de 24 px.
- R3. A fonte é a Inter 4.1, livre (SIL Open Font License), servida pelo próprio site: subconjunto latino do pacote `inter-ui` 4.1.1 (`InterVariable-latin.woff2`, ~100 KB, com acentos do português), licença em `src/assets/fonts/OFL-Inter.txt`.

## Critérios de aceite

1. Estilo calculado do `.btn`: família Inter Variable carregada, peso 400, 16 px, entrelinha 21,28 px, espaçamento -0,192 px, `"cv01", "ss03"`, `"opsz" 24`.
2. Build e `npm run check` sem erros; sem rolagem lateral.
