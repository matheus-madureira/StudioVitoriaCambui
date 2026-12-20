# Backlog rodape-luxo-01

| # | Item | Status |
|---|------|--------|
| 1 | Fundo de luxo no rodapé | feito (prévia) |
| 2 | Links do rodapé dourados com sublinhado no hover | feito (prévia) |
| 3 | Endereço da localização no campo de partida | feito; depende da chave GOOGLE_MAPS_API_KEY com Geocoding API |
| 4 | Trocar o convite do site pelo pedido padrão do navegador | feito (prévia) |
| 5 | Ok do Matheus para publicar | aguardando |

## QA

| Data | Onde | Tela | Resultado |
|------|------|------|-----------|
| 2026-12-20 | build local (Chromium headless) | 1440 e 390 px | Rodapé conferido; com a função simulada respondendo um endereço, o campo mostra o endereço após o convite e após o botão da página, e uma edição não é sobrescrita; sem a chave (503), o campo mostra "Minha localização atual"; sem erros de JavaScript; 12 de 12 combinações sem rolagem lateral |
| 2026-12-20 | build local (Chromium headless) | 390 px | Com permissão: o navegador pede uma vez ao abrir a home, a localização e o endereço ficam salvos, o campo de Localização vem preenchido e não há novo pedido na segunda página; nenhum componente de localização na tela; sem erros |
