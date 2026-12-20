# Localização 01: backlog

| # | Item | Status |
|---|------|--------|
| 1 | Mapa na metade direita, de ponta a ponta (md+) | feito |
| 2 | Card de endereço e horários sobre o mapa | feito |
| 3 | Botão de agendar abaixo do formulário (md+) | feito |
| 4 | Placeholder "CEP ou endereço completo" | feito |
| 6 | Correção: o card "Sua rota" aparecia vazio do tablet para cima antes de qualquer busca (o `sm:flex` vencia o `hidden`, desde melhorias-03); o `hidden` foi para um invólucro | feito |
| 7 | Home: foto do cartão fidelidade em tela cheia à esquerda (md+) | feito |
| 8 | Sobre: topo com fundo verde, textos brancos e nome em rosa | feito |
| 9 | Sobre: nome em rosa-claro (peach) | feito |
| 10 | Home: mapa do "Onde estamos" em tela cheia à direita (md+) | feito |
| 11 | Atendimentos: galeria em cards no estilo Airbnb e descrição do vídeo | feito |
| 12 | Atendimentos: galeria em bento grid (md+), uma coluna no celular | feito |
| 5 | Rodapé: direitos em maiúsculas, no estilo de Privacidade e Cookies | feito |

## QA

| Data | Onde | Tela | Resultado |
|------|------|------|-----------|
| 2026-12-20 | prévia `deploy-preview-6` | 1440×900, `/localizacao/` | Aprovado: mapa de ponta a ponta à direita, card de endereço e horários por cima, formulário e botão à esquerda, sem card "Sua rota" vazio |
| 2026-12-20 | prévia `deploy-preview-6` | 1024 e 768 px, `/localizacao/` | Aprovado após ajuste: botões de modo e card do mapa em uma coluna até 1280 px |
| 2026-12-20 | prévia `deploy-preview-6` | 1440 e 768 px, home | Aprovado: foto do cartão fidelidade em toda a metade esquerda, texto à direita |
| 2026-12-20 | prévia `deploy-preview-6` | 500 px, home e `/localizacao/` | Aprovado: celular igual à produção; rodapé com direitos em maiúsculas, como Privacidade e Cookies |
| 2026-12-20 | prévia `deploy-preview-6` | 1440×813, `/sobre/` | Aprovado: topo verde, breadcrumb, eyebrow, título e texto em ivory, "Vitória Cambuí" em rosa; resto da página igual |
| 2026-12-20 | prévia `deploy-preview-6` | 1440 px, `/atendimentos/` e home | Aprovado: galeria em 4 colunas com foto quadrada, título e serviço alinhados e descrição embaixo; vídeo com descrição; mapa do "Onde estamos" de ponta a ponta à direita |
| 2026-12-20 | prévia `deploy-preview-6` | 1440 e 768 px, `/atendimentos/` | Aprovado: bento grid sem buracos (vídeo 2×2, fotos quadradas, última foto em duas colunas); foto da parede enquadrada em 40% da altura para mostrar o nome do logo |
