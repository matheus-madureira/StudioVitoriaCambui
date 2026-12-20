# Vitória Cambuí · beauty studio

Site do **Vitória Cambuí beauty studio**, estúdio de unhas, extensão de cílios e design de sobrancelhas em Guarulhos (SP).
O site existe para duas coisas: **gerar agendamentos pelo WhatsApp** e **ser encontrado** no Google, no Google Maps e nas IAs.

🌐 <https://studiovitoriacambui.com.br>

---

## Stack

| Camada | Ferramenta | Por quê |
|---|---|---|
| Páginas | [Eleventy 3](https://www.11ty.dev/) + Nunjucks | HTML estático, semântico, sem JavaScript obrigatório |
| Estilo | [Tailwind CSS 4](https://tailwindcss.com/) (CLI) | tokens da marca em `@theme`, só as classes usadas entram no CSS final |
| Interação | JavaScript moderno em módulos (sem framework) | só onde precisa: menu, formulários, rotas, consentimento |
| Hospedagem | Netlify (plano gratuito) | CDN, Forms, Functions, redirects e headers |
| Rotas | Netlify Function + Google Routes API | ônibus, metrô, trem e carro até o estúdio, com a chave escondida no servidor |

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:8080 (Eleventy + Tailwind em modo watch)
npm run build    # gera dist/
npm run check    # depois do build: links internos, JSON-LD, H1, títulos, alt
```

Para testar a função de rotas localmente, use `netlify dev` com um `.env` copiado de [`.env.example`](.env.example).

## Estrutura

```
src/
  _data/        site.js (nome, endereço, telefone, horários…), services.js, faq.js
  _lib/         schema.js: JSON-LD (BeautySalon, Service, FAQPage, Breadcrumb)
  _includes/    layout base e partials (header, footer, CTA mobile, consentimento)
  index.njk     página inicial
  servicos/     uma página por serviço, gerada de services.js
  sobre.njk · contato.njk · localizacao.njk · privacidade.njk · 404.njk
  seo/          robots.txt, sitemap.xml, llms.txt, llms-full.txt, security.txt, IndexNow
  assets/       CSS (Tailwind), JS (módulos), fontes, fotos AVIF/WebP, vídeo
netlify/functions/
  rotas.mts             POST /api/rotas: Routes API com rate limit e checagem de origem
  deploy-succeeded.mts  avisa o IndexNow a cada deploy de produção
brand/          kit da marca: logos, ícones iOS/Android/web, guia (brand/README.md)
specs/          especificações (Spec-Driven Development)
docs/           guias de configuração
scripts/        otimização de mídia e verificação do build
```

**Dados do negócio ficam num lugar só:** [`src/_data/site.js`](src/_data/site.js). Telefone, endereço, horários e textos de SEO saem dali para as páginas, o schema, o `llms.txt` e o rodapé.

## Configuração (Google, Analytics, Clarity, Netlify)

Veja **[docs/configuracao.md](docs/configuracao.md)**: Perfil da Empresa no Google, Search Console, GTM + GA4, Clarity, Bing, Apple Business Connect, chave da Routes API, formulário e variáveis de ambiente.

Nenhum ID, chave ou segredo fica no código: tudo é **variável de ambiente no Netlify**, e cada recurso fica desligado enquanto a variável não existe.

## Links curtos

Definidos em [`netlify.toml`](netlify.toml), servem para a bio do Instagram, cartões e QR codes. Se o número mudar, troca só ali:

| Link | Destino |
|---|---|
| `/agendar` | WhatsApp com mensagem pronta |
| `/mapa` | endereço no Google Maps |
| `/como-chegar` | página de localização |

## Como evoluímos o site (Spec-Driven Development)

Toda mudança começa por uma spec em [`specs/`](specs/README.md): requisitos → design → tarefas → QA com evidência. O Codex atua como supervisor e revisa cada spec e cada entrega.

## Mídia

- Fotos originais em `assets-studio/` (não são publicadas). As versões web são geradas com `scripts/optimize-media.sh` (AVIF + WebP em 480/800/1200 px).
- Fontes: Instrument Serif (OFL) e General Sans (Fontshare FFL), hospedadas no próprio site.
