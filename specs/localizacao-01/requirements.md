# Localização 01: mapa em tela cheia no tablet e no desktop

> Status: em implementação · Supervisor: Codex · Data: 2026-12-20

## Objetivo

Pedido do Matheus (2026-12-20): na página Localização, do tablet para cima, o mapa ocupa toda a metade direita da seção, sem cantos arredondados, com o card de Endereço e Horários por cima dele; o formulário fica à esquerda. No celular, nada muda.

## Requisitos

- R1. A partir de 768 px (`md`), o mapa cobre a metade direita da seção inteira, de cima a baixo e até a borda da tela, sem arredondamento.
- R2. O card de Endereço e Horários fica por cima do mapa, no canto inferior direito.
- R3. O formulário "Monte sua rota" fica na metade esquerda; o botão "Já sabe como chegar? Agende seu horário" passa para baixo do formulário, para não tapar mais o mapa.
- R4. O campo de origem mostra "CEP ou endereço completo".
- R6. **Rodapé.** O texto "Vitória Cambuí · Beauty Studio © <ano> - Todos os direitos reservados." fica em maiúsculas, com o mesmo tamanho, peso e espaçamento de "Privacidade" e "Cookies", à direita na mesma linha.
- R7. **Home, Cartão fidelidade.** O mesmo arranjo do mapa: do tablet para cima, a foto dos cartões ocupa toda a metade esquerda da seção, de cima a baixo e até a borda, sem arredondamento; o texto fica à direita. No celular, nada muda.
- R8. **Sobre, topo.** Só o bloco "Sobre / Prazer, Vitória Cambuí." ganha o fundo verde do estúdio (`#2F4234`, o mesmo da seção de atendimentos); textos escuros viram brancos (ivory) e "Vitória Cambuí" fica no rosa-claro da marca (`#F3CCBE`, peach). O resto da página não muda. Aceite: título, eyebrow, lead e breadcrumb em ivory; nome em `text-peach`; nenhuma ocorrência de `#C93C7C` nesse bloco.
- R8a. **Histórico da cor do nome.** A primeira versão manteve o rosa principal (`#C93C7C`), mas ele tem contraste de ~2,3:1 sobre o verde, abaixo do mínimo de 3:1 para títulos grandes. O Matheus pediu o rosa-claro da marca, que substitui o rosa principal em R8.
- R9. **Home, "Onde estamos".** O mesmo arranjo da Localização: do tablet para cima, o mapa ocupa toda a metade direita da seção, de ponta a ponta; texto e botões à esquerda. No celular, nada muda.
- R10. **Atendimentos, galeria.** Cards no estilo de anúncio do Airbnb: foto quadrada com cantos arredondados (sem moldura de polaroid), título à esquerda e serviço à direita na mesma linha, descrição curta embaixo, em grade de 1 a 4 colunas. O vídeo ganha uma descrição curta e "Vídeo · 1 min".
- R11. **Atendimentos, bento grid.** Com o exemplo de card do Airbnb enviado pelo Matheus: no celular, uma coluna de cards; do tablet para cima, bento grid, com o vídeo como quadrado grande (2×2), fotos quadradas ao lado e a última foto em duas colunas, sem buracos (3 colunas no tablet, 4 no desktop).
- R12. **Contato sem rolagem lateral (QA do Codex).** Em 360, 390 e 430 px a página `/contato/` chegava a 435 px de largura: a grade de uma coluna usava a largura mínima do e-mail longo no card de contato. A grade passa a `grid-cols-1` (`minmax(0, 1fr)`), e o e-mail quebra antes de `@` e de `.com`, com fonte de 15 px e respiro menor no celular para não cortar.
- R13. **Pilha de fotos: arrastar com o mouse (QA do Codex).** No desktop, arrastar a foto com o mouse não passava a foto, porque o arrasto nativo da imagem cancelava o gesto. O `dragstart` da área da pilha é bloqueado; setas, teclado, toque, filtros, contador e a página sem JavaScript seguem como antes.
- R14. **Sem "pequeno" no site.** O Matheus pediu para tirar as frases que chamam o estúdio ou o espaço de pequeno, porque afastam clientes. Home: "Um espaço pensado para o seu cuidado." Sobre: "Um estúdio pensado para que cada cliente tenha o tempo e a atenção que merece." Nenhum tamanho em m² foi publicado. A frase "É ela quem faz cada atendimento" fica: o Matheus confirmou que a Vitória atende sozinha. Detalhes de agenda não vão para o site.
- R15. **Cartão fidelidade invertido.** No tablet e desktop, texto à esquerda e foto em altura total à direita (antes era o contrário). No celular, nada muda: texto em cima, foto embaixo.
- R5. No celular (abaixo de 768 px), a ordem e o visual continuam os de hoje.

## Critérios de aceite

1. Em 1440 e 1024 px, mapa de ponta a ponta à direita, card por cima, formulário à esquerda.
2. Em 768 px, o mesmo arranjo, com os botões de modo um embaixo do outro e o card de endereço em uma coluna.
3. Em 500 px, igual à produção atual.
4. Sem rolagem horizontal; `npm run build` e `npm run check` sem erros.
5. `/contato/` e as outras quatro páginas sem rolagem lateral em 360, 390, 430, 640, 768, 1023, 1024, 1279, 1280 e 1440 px (`scrollWidth` igual a `clientWidth`).
