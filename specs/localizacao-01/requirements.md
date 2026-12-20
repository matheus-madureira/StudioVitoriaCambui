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
- R8. **Sobre, topo.** Só o bloco "Sobre / Prazer, Vitória Cambuí." ganha o fundo verde do estúdio (`#2F4234`, o mesmo da seção de atendimentos); textos escuros viram brancos (ivory) e "Vitória Cambuí" continua rosa. O resto da página não muda. Observação: o rosa `#C93C7C` sobre esse verde tem contraste de ~2,3:1, abaixo do mínimo de 3:1 para títulos grandes; mantido por pedido do Matheus.
- R8a. **Sobre, nome.** "Vitória Cambuí" no topo verde passa para o rosa-claro da marca (`#F3CCBE`, peach), a pedido do Matheus, para ter contraste no verde.
- R9. **Home, "Onde estamos".** O mesmo arranjo da Localização: do tablet para cima, o mapa ocupa toda a metade direita da seção, de ponta a ponta; texto e botões à esquerda. No celular, nada muda.
- R10. **Atendimentos, galeria.** Cards no estilo de anúncio do Airbnb: foto quadrada com cantos arredondados (sem moldura de polaroid), título à esquerda e serviço à direita na mesma linha, descrição curta embaixo, em grade de 1 a 4 colunas. O vídeo ganha uma descrição curta e "Vídeo · 1 min".
- R11. **Atendimentos, bento grid.** Com o exemplo de card do Airbnb enviado pelo Matheus: no celular, uma coluna de cards; do tablet para cima, bento grid, com o vídeo como quadrado grande (2×2), fotos quadradas ao lado e a última foto em duas colunas, sem buracos (3 colunas no tablet, 4 no desktop).
- R5. No celular (abaixo de 768 px), a ordem e o visual continuam os de hoje.

## Critérios de aceite

1. Em 1440 e 1024 px, mapa de ponta a ponta à direita, card por cima, formulário à esquerda.
2. Em 768 px, o mesmo arranjo, com os botões de modo um embaixo do outro e o card de endereço em uma coluna.
3. Em 500 px, igual à produção atual.
4. Sem rolagem horizontal; `npm run build` e `npm run check` sem erros.
