# Atendimentos 01: tarefas e QA

## Tarefas

- [x] T1. Dados e filtro `autorizados` (R4).
- [x] T2. Pilha de polaroids (R3).
- [x] T3. Página `/atendimentos/` (R1).
- [x] T4. Seção na home (R2).
- [x] T5. Menu e rodapé (R5).
- [x] T6. Sitemap, JSON-LD e `llms*.txt` (R6).
- [ ] T7. QA na prévia em celular, tablet e desktop (R7).

## Registro de QA

| Data | Commit | Viewport/comando | Resultado | Próxima ação |
|---|---|---|---|---|
| 2026-12-20 | local | `npm run build` · `npm run check` | Aprovado: 17 arquivos, 11 páginas, 0 erros e 0 avisos. | — |
| 2026-12-20 | local | depoimento temporário com `autorizado: true` | Aprovado: aparece na home, na página e no `llms-full.txt`; item revertido. | — |
