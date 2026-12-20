# Site v1: design

> Requisitos: [requirements.md](requirements.md) · Tarefas e QA: [backlog.md](backlog.md)
> Documento retroativo da v1, escrito junto com a entrega para servir de base às próximas specs.

## Arquitetura

- **Eleventy 3 + Nunjucks** gera HTML estático em `dist/`; **Tailwind 4** (CLI) gera um único CSS com os tokens da marca em `@theme` (`src/assets/css/main.css`).
- **Uma fonte de verdade:** `src/_data/site.js` (negócio), `services.js` (serviços, cuidados, FAQ por serviço) e `faq.js` (FAQ geral). Páginas, JSON-LD, `llms.txt`, rodapé e sitemap leem dali.
- **JavaScript progressivo** em módulos ES (`src/assets/js/modules/`). Cada módulo só age se encontrar seu elemento. Sem JS, todo o conteúdo, os links de WhatsApp, o `mailto:` e o formulário de e-mail (POST nativo do Netlify) continuam funcionando.
- **Netlify:** Forms (formulário `contato`), Functions (`/api/rotas` e `deploy-succeeded`), redirects curtos (`/agendar`, `/mapa`) e headers de segurança no `netlify.toml`.

## Como cada requisito é atendido

| Requisito | Solução |
|---|---|
| WhatsApp como caminho principal | CTA no hero, CTA fixo no mobile (`partials/mobile-cta.njk`, com área segura), botões por serviço com mensagem contextual e formulário que monta a mensagem (`forms.js`) |
| E-mail para parcerias | `mailto:` renderizado no HTML (cartão em /contato/, rodapé e privacidade) e formulário Netlify `contato` com honeypot, consentimento LGPD e página de obrigado `noindex` |
| Dados não confirmados fora do ar | `site.hours = []` e `site.geo = null`: o partial `hours.njk` mostra `site.hoursNote`; `schema.js` omite `openingHoursSpecification` e `geo`; `base.njk` omite as meta `geo.position`/`ICBM`. Alegações sobre esterilização, "um cliente por vez" e "preço justo" foram removidas. Para publicar, basta preencher os campos em `site.js` |
| Cartão fidelidade | o texto em `site.loyalty` reproduz o cartão físico (foto `cartao-fidelidade`): unhas e alongamento de cílios. `site.loyaltyServices` controla onde aparece |
| SEO local | títulos ≤ 65 caracteres e descrições únicas; canonical; JSON-LD `@graph` (BeautySalon + NailSalon com `@id` fixo, WebSite, WebPage/AboutPage/ContactPage, BreadcrumbList, Service com OfferCatalog sem preço, FAQPage) |
| Descoberta por IA | `llms.txt`, `llms-full.txt` e `robots.txt` liberando os robôs de busca com IA |
| Rotas (ônibus, metrô, carro) | `netlify/functions/rotas.mts`: Routes API (TRANSIT + DRIVE), chave só no servidor, rate limit de 15/min por IP, checagem de origem, timeout de 9 s, resposta 503 com `fallback` sem chave. Na página, `routes.js` renderiza as opções e sempre oferece os links do Google Maps |
| Identidade visual | Instrument Serif + General Sans locais; paleta do guia; ouro só em links; logo do kit `brand/web/img` |
| Responsivo e acessível | mobile-first; botões quebram linha (sem `nowrap`) para não estourar em 360 px; menu mobile fora do `<header>` (o `backdrop-filter` criava um containing block para o painel `fixed`); Esc fecha o menu e devolve o foco; `prefers-reduced-motion`; `.no-js .reveal` mantém o conteúdo visível |
| Privacidade e LGPD | Consent Mode v2 com tudo negado por padrão; GTM e Clarity só existem com variável de ambiente; Clarity só carrega após o aceite |
| Nada de segredo no código | IDs e chaves em variáveis do Netlify (`.env.example`); links que mudam (WhatsApp, Maps) também têm atalhos no `netlify.toml` |

## Decisões e alternativas descartadas

- **Static Site Generator em vez de HTML puro (como no LetraPixel):** com 9 páginas e dados repetidos em schema, llms e rodapé, um SSG evita divergência de NAP, o que é crítico para o SEO local.
- **Routes API em Function, não o Maps JavaScript API no navegador:** a chave fica escondida, não há custo de carregamento do mapa JS, e o iframe de embed (sem chave) resolve a visualização.
- **Sem preços:** omitidos até a confirmação; o schema usa `OfferCatalog` sem `price`.
- **E-mail em `mailto:` visível** em vez de montado por JS: a spec exige funcionamento sem JavaScript. O risco de spam é mitigado pelo filtro do provedor.

## Riscos conhecidos

- A Routes API exige faturamento ativo no Google Cloud: cota diária e alerta de orçamento estão em `docs/configuracao.md`.
- O plano gratuito de Netlify Forms aceita 100 envios por mês.
- Sem Perfil da Empresa no Google, o site não aparece no Maps. Essa é a ação de maior impacto fora do código.
