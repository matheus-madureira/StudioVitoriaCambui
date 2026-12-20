# CLAUDE.md

Site do **Vitória Cambuí beauty studio** (unhas, cílios e sobrancelhas em Guarulhos, SP). O site tem dois objetivos: agendamentos pelo WhatsApp e ser encontrado no Google, no Google Maps e nas IAs.
O conteúdo do site e a comunicação com o usuário são em **português do Brasil**.

## Antes de começar

1. Leia `README.md` (stack e estrutura), `specs/README.md` (fluxo de trabalho) e a spec ativa em `specs/` (`requirements.md`, `design.md`, `backlog.md`).
2. Releia o `backlog.md` sempre que for agir: o Codex o atualiza em paralelo.

## Fluxo de trabalho (Spec-Driven Development)

- Toda melhoria começa por uma spec em `specs/<nome>/`, copiada de `specs/_template/`: requisitos → design → tarefas → QA com evidência.
- O **Codex é o supervisor**: roda em loop, escreve e revisa as specs e pode editar arquivos enquanto você trabalha. Não sobrescreva o que ele escreveu; acrescente seções de entrega e linhas na tabela de QA.
- **Faça commit ao fim de cada entrega**, com mensagem que cite a spec (ex.: `spec melhorias-01: …`).

## Regras do negócio

- **Nunca publique dado não confirmado pela proprietária**: horário, preço, coordenada, avaliação, promoção, alegação técnica (esterilização etc.). Isso vale para o conteúdo visível, o JSON-LD e o `llms.txt`.
- A fonte de verdade dos dados é uma só: `src/_data/site.js` (negócio), `src/_data/services.js` (serviços) e `src/_data/faq.js`. Não repita valores nos templates.
- `site.hours = []` e `site.geo = null` ficam assim até a confirmação. Preenchidos, o site e o schema passam a exibi-los sozinhos.
- O WhatsApp é o canal principal e vem primeiro; o e-mail (contato@studiovitoriacambui.com.br) vem depois.
- IDs e chaves só em variáveis de ambiente do Netlify (veja `.env.example`); nunca no código.
- Links: verde `#2F4234` em fundo claro e ouro `#C3A063` só em fundo escuro (rodapé). Exceção pedida pelo Matheus: na barra fixa do celular/tablet, Agendar é verde com texto dourado (`#C6A367`, para passar no AA) e Localização é dourada. Paleta e logos em `brand/` (guia: `brand/guia-da-marca.html`). Não edite nem gere fotos do estúdio.

## Comandos

```bash
npm run dev      # desenvolvimento
npm run build    # gera dist/
npm run check    # depois do build: links, JSON-LD, H1, títulos, alt; precisa dar 0 erros
```

QA mínima de cada entrega: build sem erro, `npm run check` sem erros e sem overflow horizontal em 360, 390, 430, 768 e 1440 px. Para capturas e testes de interação, use o Chrome headless (`google-chrome-stable`; não existe o binário `chromium`) e limpe o perfil entre os testes, porque o cache engana.

## Não mexer

- `.netlify/`: link e deploy são do Codex. Nada de `netlify link` nem deploy de produção sem pedido explícito.
- `.agents/` e `.codex/`: ferramentas do Codex; ficam fora dos commits.

## Pendências atuais (2026-12-19)

- Confirmar com a proprietária: horários, pino do mapa, bairros atendidos, serviços ativos (volume russo, laminação, design com linha), cuidados pós-procedimento.
- **Cartão fidelidade:** o site cobre unhas e alongamento de cílios (`site.loyaltyServices`); o Codex registrou que também vale para sobrancelhas. Confirmar e, se for o caso, atualizar `site.loyalty` e `site.loyaltyServices`.
- Configuração externa (passo a passo em `docs/configuracao.md`): Perfil da Empresa no Google (ainda não existe; é o que mais pesa para o Maps), detecção de formulários e notificação no Netlify, `GOOGLE_MAPS_API_KEY`, GTM/GA4, Clarity, Search Console.
