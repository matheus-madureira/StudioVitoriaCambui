# Ajustes de 20/12/2026: tarefas e QA

## Tarefas

- [x] T1. Função /api/endereco com Google e OpenStreetMap (R1, 1 a 3)
- [x] T2. Mensagens e crédito na página Localização; privacidade (R1, 3 a 6)
- [x] T3. Cores e sublinhado do card da página inicial (R2)
- [x] T4. Troca automática da pilha de polaroids (R3)

## Registro de QA

| Data | Commit | Viewport/comando | Resultado | Próxima ação |
|---|---|---|---|---|
| 2026-12-20 | — | `npm run build && npm run check` | 0 erros, 0 avisos | — |
| 2026-12-20 | — | teste da função com respostas reais do Nominatim (Guarulhos e Av. Paulista), Google negado, Nominatim fora do ar, 429, origem inválida, coordenadas inválidas | 200 com endereço nos casos reais; 404/403/422 nos demais | conferir no site publicado |
