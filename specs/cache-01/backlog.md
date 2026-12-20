# Cache (20/12/2026): tarefas e QA

## Tarefas

- [x] T1. Versão por conteúdo nas fotos, vídeo e logos (R4)
- [x] T2. Deploy de produção novo e conferência no site (R1)

## Registro de QA

| Data | Commit | Viewport/comando | Resultado | Próxima ação |
|---|---|---|---|---|
| 2026-12-20 | — | `npm run build && npm run check`; páginas sem endereço de foto, vídeo ou logo sem `?v=` (fora JSON-LD/OG) | 0 erros, 0 avisos | conferir no site publicado |
| 2026-12-20 | d31a46b (produção) | studiovitoriacambui.com.br/sobre/ | logos, fotos e vídeo servidos com `?v=<hash>`; versão nova no ar | — |
