# Ajustes de 20/12/2026: design

## R1
- `netlify/functions/endereco.mts`: tenta o Google (com chave); se faltar a chave ou o Google não devolver endereço, consulta `nominatim.openstreetmap.org/reverse` (jsonv2, zoom 18, pt-BR) com User-Agent do site e timeout de 6 s. Mesmo formato de texto nos dois casos. Responde `{ endereco, fonte: "google" | "osm" }`. O `rateLimit` de 15 por minuto por IP segue, dentro da política de uso do Nominatim para o volume do site.
- `origem.js`: guarda a `fonte` junto com o endereço; `getFonte()` diz se precisa do crédito.
- `routes.js`: mensagens novas (crédito do OpenStreetMap e falha sem endereço). Com o endereço no campo, a rota usa o texto do campo, que a pessoa pode ter corrigido.
- Descartado: chamar o Nominatim direto do navegador (expõe o IP do visitante a mais um serviço e foge da política de origem do site).

## R2
- `src/index.njk`: `bg-peach` e `text-ink` no card (utilitários vencem o `.card` da camada components), `bg-ink text-peach` no círculo, `group` + `group-hover:underline decoration-gold underline-offset-4` no "Ver como chegar →".

## R3
- `stack.js`: `setTimeout` encadeado de 3 s; estado de pausa por motivo (hover, foco, fora da tela via IntersectionObserver, aba escondida); `prefers-reduced-motion` desliga.
- `main.css`: `data-pos="out"` para a foto que sai; animação `stack-text-in` no texto.
- `polaroid-stack.njk`: `data-stack-live` na região do texto para alternar o `aria-live`.
