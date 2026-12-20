# Melhorias 03: design

## R1. Capa do vídeo
Quadro achado comparando a captura enviada com os quadros do vídeo (correlação em escala de cinza, 10 quadros/s): melhor resultado em ~20,9 s. `tour-estudio-poster.webp` regerado com ffmpeg (libwebp, q75) e `scripts/optimize-media.sh` passa a usar `-ss 20.9`. O endereço do pôster já tem `?v={{ site.buildId }}`.

## R2. Card "Sua rota"
- `localizacao.njk`: o card vira flex a partir de `sm`; à direita, `[data-route-stats]` (oculto por padrão) com um `<dl>` de dois blocos (Tempo, Distância) em `bg-ivory`, números em serifada `text-2xl`, e uma nota curta da fonte ("Estimativa do Google Maps com o trânsito de agora." / "…para sair agora, com a caminhada.").
- `routes.js`: guarda a última resposta da `/api/rotas` por origem; `stats()` escolhe `drive` ou `transit[0]` conforme o modo e preenche o card. Trocar de modo usa o cache, sem nova chamada.
- O mapa embutido recebe a origem com ", Guarulhos - SP" quando o endereço não tem cidade nem CEP (mesmo critério da função), porque "Rua X, 50" sozinho mostrava o mapa-múndi.
- Hoje a variável `GOOGLE_MAPS_API_KEY` não está configurada no Netlify (produção e prévia não devolvem rotas). Para os números aparecerem: conta no Google Cloud com faturamento, Routes API ativa, chave restrita à Routes API, e a variável no Netlify (escopo Functions).

## R6. Cache
Ver comentário em `netlify.toml`. Regras sem sobreposição de `Cache-Control`.
