# Tablet (20/12/2026): tarefas e QA

## Tarefas

- [x] T1. Painel de cookies compacto de 768 px para cima (R1)
- [x] T2. Rodapé em 2/3/4 colunas e espaço da barra fixa no rodapé (R2)
- [x] T3. Início, serviços e sobre no tablet (R3)
- [x] T4. Faixa de agendamento na Localização (R4)

## Registro de QA

| Data | Commit | Viewport/comando | Resultado | Próxima ação |
|---|---|---|---|---|
| 2026-12-20 | — | `npm run build && npm run check` | 0 erros, 0 avisos | — |
| 2026-12-20 | prévia #14 | painel de cookies em 1180 × 640 e 768 × 700 | cabe inteiro, sem barra de rolagem (antes rolava em 1180 × 640) | — |
| 2026-12-20 | prévia #14 | rodapé em 500, 768, 820, 1024 e 1440 px | 1 / 2 / 2 / 3 / 4 colunas; sem faixa clara acima da barra fixa; e-mail e endereço sem quebra em 1024 | — |
| 2026-12-20 | prévia #14 | início, serviços (unhas, cílios), sobre, atendimentos, localização, contato, privacidade em 820 e 1024 px | sem overflow horizontal; fotos do topo em 3:2 no tablet; terceiro serviço na horizontal; "O estúdio" e "Sobre" em duas colunas; faixa de agendamento na Localização | conferir no site publicado |
| 2026-12-20 | e736632 (produção) | studiovitoriacambui.com.br: Localização em 820 px e painel de cookies em 1180 × 640 | faixa de agendamento acima do rodapé, rodapé em 2 colunas, painel sem rolagem | — |
