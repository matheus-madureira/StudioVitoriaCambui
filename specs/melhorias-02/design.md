# Melhorias 02: design

> Requisitos: [requirements.md](requirements.md)

## Abordagem

- **R3/R4 (moldura).** Componentes `.notch-frame`, `.notch`, `.notch-btn` e `.notch-empty` em `main.css`. O `.notch` fica no canto superior direito do card, com fundo `--notch-bg` (padrão marfim) e `rounded-bl`; os pseudo-elementos `::before` (à esquerda) e `::after` (abaixo) desenham as duas curvas côncavas com `radial-gradient`, o que dá o efeito de borda cortada sem `clip-path` nem SVG. Quando o card inteiro é link, o botão é um `span` decorativo (`aria-hidden`); na home ele é o próprio link para a página do serviço, com `aria-label`. A seta é o partial `notch-arrow.njk` (`currentColor` = rosa estúdio).
- **R2 (acordeão).** `<details>/<summary>` com o mesmo visual do FAQ (sinal de + que gira). O texto vem do novo campo `about` de cada serviço em `services.js`, que também entra no `llms-full.txt`.
- **R5.** O laço da home percorre `["unhas", "sobrancelhas", "cilios"]` com o filtro `find`, sem mudar a ordem de `services.js` (usada no menu, no schema e nas outras páginas).
- **R7 (SEO).** Ver o resumo da revisão abaixo.

## Revisão de SEO e IAs (2026-12-20)

| Item | Antes | Depois |
|---|---|---|
| `og:image` | na página Sobre usava a foto vertical 757×1344 com `width=1200 height=630` declarados | sempre a arte 1200×630; a foto continua no schema e no sitemap |
| Twitter/X | só `twitter:card` | `twitter:title`, `twitter:description` e `twitter:image` |
| Sitemap | imagem só na home e na Sobre | também nas três páginas de serviço (foto 1200 px) |
| JSON-LD | sem ação de agendamento | `ReserveAction` com o link do WhatsApp |
| Textos de rota | FAQ, meta da Localização e `llms*.txt` ainda falavam em "ver ônibus, metrô, trem" no site | descrevem a rota aberta no Google Maps |
| `llms.txt` / `llms-full.txt` | sem YouTube; sem a descrição dos atendimentos | link das lives e o texto do acordeão |
| robots, security.txt, IndexNow, canonical, `noindex` de 404 e obrigado | conferidos | sem mudança necessária |

Fora do código, o que mais pesa continua em `docs/configuracao.md`: Perfil da Empresa no Google, Search Console e Bing.

## Decisões e alternativas descartadas

- **`clip-path` para o recorte:** descartado; cortaria também a sombra do card e exigiria um polígono por tamanho.
- **Copiar descrições de outros estúdios:** descartado; o texto é próprio e só usa informações já presentes em `services.js` e no FAQ.
