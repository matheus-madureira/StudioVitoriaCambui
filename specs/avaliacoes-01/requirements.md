# avaliacoes-01 — Avaliações recentes (depoimentos reais)

Pedido do Matheus (20/12/2026): publicar os depoimentos reais que as clientes mandaram,
em produção, e tirar os depoimentos de exemplo.

- R1. A seção de depoimentos em /atendimentos/ passa a se chamar "Avaliações recentes".
- R2. Dados em `src/_data/depoimentos.js`: nome (primeiro nome e inicial), serviço e texto,
  como o Matheus enviou (só pontuação e maiúsculas ajustadas, nenhuma palavra acrescentada).
- R3. Um card só aparece quando `nome` e `texto` estão preenchidos. Sem nenhum, vale o convite
  "Enviar meu depoimento".
- R2a. Cada card mostra o bairro da cliente: "Bairro, Guarulhos - SP".
- R4. Sem nota em estrelas nem data: não foram informadas.
- R5. Exemplos fictícios removidos por completo (`depoimentosExemplo.js` e o selo de exemplo).
- R6. llms.txt e llms-full.txt listam as avaliações publicadas.
- Aceite: build ok, `npm run check` 0 erros, sem overflow em 360/390/430/768/1440.
