# Spec rodape-luxo-01: rodapé com fundo de luxo e endereço da localização (prévia)

Pedido do Matheus em 2026-12-20. Prévia separada; não mesclar sem o ok dele.

## Requisitos

- R1. **Fundo de luxo no rodapé.** Mesmo preto da marca, com detalhes discretos: brilho dourado bem suave no canto superior direito e peach no inferior esquerdo, linhas finas douradas em diagonal que somem aos poucos, grão leve (ruído SVG, 7%) e o monograma marfim ao fundo, grande e quase transparente (4,5%). Fio dourado fino no topo. Nada disso afeta o contraste dos textos.
- R2. **Links do rodapé.** Todos dourados, com sublinhado só no hover, sem virar branco: Como chegar, contatos, a coluna Serviços e, embaixo, Privacidade e Cookies.
- R3. **Endereço no campo de Localização.** Quando a pessoa permite a localização (no convite da entrada ou no botão da página Localização), o campo de partida mostra o endereço legível ("Rua X, 123 - Bairro, Cidade - SP"), que ela pode corrigir. A função `/api/endereco` consulta a Geocoding API do Google com a mesma chave da `/api/rotas` (`GOOGLE_MAPS_API_KEY`) e não guarda nada. O endereço fica salvo junto com a localização, só no aparelho. Sem a chave, o campo continua com "Minha localização atual", que já funciona no Google Maps. Um endereço que a pessoa editou não é sobrescrito.
- R4. **Privacidade.** O item "Sua localização" explica que as coordenadas passam uma vez pelo site até o Google para virar endereço, e que nada fica guardado no site.

- R5. **Pedido de localização do próprio navegador.** A pedido do Matheus, sai o convite do site ("Usar sua localização…"), para não somar dois componentes embaixo com o aviso de cookies. Na primeira visita, logo depois de a página carregar, o site chama o pedido padrão do navegador. Pergunta uma vez só (fica marcado no aparelho) e não insiste se o navegador já tiver negado. O resto do fluxo (salvar no aparelho, endereço no campo, apagar no painel de cookies) não muda.

## Pendência para funcionar no ar

Criar a chave `GOOGLE_MAPS_API_KEY` no Google Cloud com a **Geocoding API** e a **Routes API** ativadas, e gravá-la no Netlify (escopo Functions). Sem ela, R3 fica no modo "Minha localização atual".
