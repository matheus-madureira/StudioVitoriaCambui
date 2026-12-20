# Melhorias 03: backlog

| # | Item | Status |
|---|------|--------|
| 1 | Pôster do vídeo no quadro de 20,9 s | feito |
| 2 | Card "Sua rota" com tempo e distância (via /api/rotas) | feito, depende da chave do Google |
| 3 | Mapa embutido com cidade na origem curta | feito |
| 4 | Rodapé: "Cursos no YouTube" e sublinhado nos links de Contato | feito |
| 5 | Contato: ícone de @ e ícone do WhatsApp no botão | feito |
| 6 | Cabeçalhos de cache | feito |

## QA

| Data | Onde | Tela | Resultado |
|------|------|------|-----------|
| 2026-12-20 | prévia `deploy-preview-5` | 1440×813, `/localizacao/` | Aprovado com rotas de exemplo (commit temporário, já revertido): Tempo e Distância ao lado do resumo; trocar para transporte público troca os números sem nova busca; mapa com "Rua Graciliano Ramos, 50" agora acha a rua em Guarulhos |
| 2026-12-20 | prévia `deploy-preview-5` | 500×900, `/localizacao/` | Aprovado: card empilhado, números legíveis |
| 2026-12-20 | prévia `deploy-preview-5` | 1440×813, `/contato/` | Aprovado: ícone de @ do mesmo tamanho do WhatsApp; ícone do WhatsApp visível no botão; sublinhado no hover dos links de Contato do rodapé |
| 2026-12-20 | prévia `deploy-preview-5` | 500×900, `/sobre/` | Aprovado: pôster do vídeo é o quadro da maca e da parede de esmaltes |
