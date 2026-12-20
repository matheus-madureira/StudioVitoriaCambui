# Formulários seguros e ajustes (20/12/2026): tarefas e QA

## Tarefas

- [x] T1. R1, R2, R3, R9, R10, R11 (textos e cores)
- [x] T2. R4, R5, R6 (validação e cabeçalhos)
- [x] T3. R7 (Netlify Forms ligado)
- [x] T4. R8, R12 (cards de contato, recorte, pilha)
- [ ] T5. R13 (deploy) e conferência no ar

## Registro de QA

| Data | Commit | Viewport/comando | Resultado | Próxima ação |
|---|---|---|---|---|
| 2026-12-20 | — | `npm ci && npm run build && npm run check` | 0 erros, 0 avisos | — |
| 2026-12-20 | — | testes das regras e da edge function (node, 40+ casos: XSS, quebra de linha em cabeçalho, campos extras, honeypot, origem, 16 KB, multipart com arquivo) | todos passaram | — |
| 2026-12-20 | — | capturas do site no ar em 320 px (todas as páginas) antes do deploy | achados: cards de contato, placeholder cortado, pilha encostando na borda | corrigidos |
