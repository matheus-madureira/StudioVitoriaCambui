# Melhorias 02: tarefas e QA

## Tarefas

- [x] T1. Rodapé (R1).
- [x] T2. Acordeão da Sobre e campo `about` (R2).
- [x] T3. Moldura com canto recortado nos cards com link (R3).
- [x] T4. Recorte sem botão na Sobre (R4).
- [x] T5. Ordem e selos da home (R5).
- [x] T6. Ícone do WhatsApp no Contato (R6).
- [x] T7. Revisão de SEO e IAs (R7).
- [x] T8. Barra fixa do tablet, do PR #2 (R8).
- [x] T9. QA na prévia.

## Registro de QA

| Data | Commit | Viewport/comando | Resultado | Próxima ação |
|---|---|---|---|---|
| 2026-12-20 | `b64b1d2` | `npm run build` · `npm run check` | Aprovado: 16 arquivos, 10 páginas, 0 erros e 0 avisos. | — |
| 2026-12-20 | prévia `deploy-preview-3` | 1280×800, home | Aprovado: cards Unhas, Sobrancelhas, Cílios, sem selos; recorte no canto com botão preto e seta rosa. | — |
| 2026-12-20 | prévia `deploy-preview-3` | 1280×800, `/sobre/` | Aprovado: recorte vazio na foto; acordeão de Unhas abre com os dois parágrafos e o link; rodapé com "Lives no YouTube" e o novo copyright. | Supervisor: conferir 360 a 430 px. |
