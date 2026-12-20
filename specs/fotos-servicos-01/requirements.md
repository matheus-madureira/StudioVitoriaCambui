# Spec fotos-servicos-01: fotos dos trabalhos por serviço, com marca d'água

## Objetivo

O Matheus enviou 14 fotos de atendimentos e pediu: separar por serviço (unhas, cílios, sobrancelhas), colocar em todas as seções que usam fotos de serviço e pôr marca d'água em todas as fotos dos trabalhos da Vitória. PR separado. O merge espera o Matheus confirmar que todas as fotos são trabalhos da Vitória.

Este pedido do dono do site prevalece sobre a regra geral do CLAUDE.md de não editar fotos: a única edição é a marca d'água. Nenhuma foto foi recortada, girada ou retocada.

## Separação

- Unhas (5): degradê com dourado, unha antes e depois, pedicure rosa, francesinha rosa, francesinha branca com flor.
- Sobrancelhas (5): design antes e depois, henna em três etapas, laminação, design (duas fotos da cliente deitada).
- Cílios (4): cílios naturais curvados, cílios naturais antes e depois, extensão antes e depois (duas, que já vieram com a marca "Vitória Cambuí · Lash Designer").

## Requisitos

- R1. **Marca d'água.** Logotipo compacto marfim do estúdio (`brand/_build/marca-dagua.png`), a 72% de opacidade com sombra suave, com 28% da largura da foto, centralizado na horizontal e a 78% da altura, para continuar visível nos recortes do site (quadrado, 4:5, 5:4, faixa larga e 9:16). Vale para as 12 fotos novas sem marca e para a foto de extensão de cílios que já estava no site. As duas que já têm a marca da Vitória não ganham outra. Fotos do estúdio (espaço, recepção, cartão, retrato, parede, cartela) ficam sem marca.
- R2. **Geração.** `scripts/fotos-trabalhos.py` aplica a marca e gera 480/800/1200 em AVIF e WebP, no padrão do `optimize-media.sh`, que deixa de gerar a foto de extensão (senão apagaria a marca). Originais em `assets-studio/`.
- R3. **Atendimentos.** As 14 fotos entram em `src/_data/atendimentos.js`, alternando os serviços. Pilha da home: as 5 primeiras; pilha de `/atendimentos/`: as 7 primeiras; galeria: todas, com filtro por serviço. O filtro Sobrancelhas aparece porque agora há fotos dele.
- R4. **Galeria.** A foto larga deixa de ser "a última" e passa a ser marcada com `largo: true`: a foto horizontal de sobrancelhas e a parede.
- R5. **Serviços.** A foto de cada serviço (cards da home, página do serviço e imagem de compartilhamento) passa a ser um trabalho do serviço: unhas = francesinha branca com flor; cílios = cílios naturais curvados; sobrancelhas = laminação.
- R6. **Home, galeria "Um pouco do que acontece aqui".** Ganha três trabalhos: francesinha rosa, laminação e cílios naturais curvados.
- R7. Textos e alt só descrevem o que a foto mostra. Nenhum serviço novo é anunciado: as fotos de cílios naturais curvados não usam o nome "lash lifting", que não está na lista de serviços.

## Critérios de aceite

1. Build e `npm run check` sem erros; sem rolagem lateral em 360, 390, 768, 1024 e 1440 px na home, em `/atendimentos/` e nas três páginas de serviço.
2. Marca visível nos recortes da galeria, dos cards e das páginas de serviço.
