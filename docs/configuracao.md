# Configuração: Google, Analytics, Clarity e Netlify

Passo a passo para colocar o site no ar e fazê-lo aparecer no Google, principalmente no **Google Maps**. Siga na ordem: cada etapa depende da anterior.

> Nenhum ID ou chave fica no código. Tudo entra como **variável de ambiente no Netlify** (Project configuration → Environment variables) e passa a valer no deploy seguinte. A lista completa está em [`.env.example`](../.env.example).

---

## 0. Antes de tudo: dados a confirmar com a Vitória

O site só publica informação confirmada ([specs/site-v1/requirements.md](../specs/site-v1/requirements.md)). Para preencher depois, edite [`src/_data/site.js`](../src/_data/site.js):

| Dado | Campo | Como fica hoje |
|---|---|---|
| Horários por dia | `hours` | vazio: o site mostra "Atendimento com hora marcada…" |
| Pino exato do mapa | `geo` | `null`: sem coordenadas no schema; o mapa usa o endereço |
| Bairros atendidos | `areaServed` | Guarulhos; não há bairros adicionais confirmados |
| Cartão fidelidade | `loyalty` | texto conferido na foto do cartão (unhas, cílios e sobrancelhas) |
| Serviços e descrições | [`src/_data/services.js`](../src/_data/services.js) | confirmar quais são feitos hoje |

Os horários precisam ser **iguais** no site, no Perfil da Empresa e no WhatsApp Business. Divergência entre essas fontes derruba a confiança do Google.

---

## 1. Perfil da Empresa no Google

O projeto tem um link compartilhado do Google Maps, mas isso não confirma se a ficha está reivindicada, verificada ou se o link corresponde ao perfil correto. **Não crie outra ficha antes de conferir a existente** com a conta Google do estúdio: procure o nome e a cidade no Google Maps ou use <https://business.google.com>. O Google permite reivindicar uma ficha não verificada que já aparece no Maps. Se nenhuma ficha existente corresponder ao estúdio, siga o fluxo oficial para adicionar uma.

1. Confirme o nome usado na fachada e nos materiais do negócio. Use o nome real, sem acrescentar serviços ou palavras-chave ao nome.
2. Escolha a categoria principal mais específica que estiver disponível no fluxo atual do Google e categorias secundárias somente quando representarem serviços reais oferecidos.
3. Confirme com a Vitória se clientes podem visitar o endereço físico e se ele deve ficar público. Se o atendimento for em residência ou apenas em área de serviço, revise as opções de endereço/área de atendimento nas regras atuais do Google antes de publicar.
4. Depois de reivindicar e verificar a ficha, confira telefone, site, link de agendamento, serviços, horários e descrição. Mantenha esses dados iguais aos aprovados para o site e o WhatsApp Business.
5. Copie o link público do perfil e o link de avaliações apenas depois de confirmar que apontam para a ficha certa; configure-os nas variáveis `GOOGLE_BUSINESS_URL` e `GOOGLE_REVIEWS_URL`.
6. Copie as coordenadas do pino exato no Maps e só então preencha `geo` em `src/_data/site.js`.
7. Use fotos reais do espaço, dos serviços e da profissional. Mantenha o perfil completo e atualizado e responda às avaliações. O Google informa que o posicionamento local depende principalmente de relevância, distância e popularidade; não há quantidade de fotos ou rotina de posts que garanta posição.

Referências oficiais: [adicionar ou reivindicar uma ficha](https://support.google.com/business/answer/2911778) e [melhorar a classificação local](https://support.google.com/business/answer/7091).

---

## 2. Netlify

> O Codex está ajustando a configuração de link do projeto (`.netlify/`). Faça os passos abaixo **depois** que o projeto estiver ligado ao repositório.

1. **Build**: já definido em `netlify.toml` (`npm run build`, publica `dist`, Node 22). Não precisa configurar nada no painel.
2. **Domínio**: em *Domain management*, adicione `studiovitoriacambui.com.br` e `www.studiovitoriacambui.com.br`, com o domínio sem `www` como principal. Ative o HTTPS (Let's Encrypt é automático).
3. **Formulário de e-mail**:
   - Em *Forms*, habilite **form detection** e faça um novo deploy; confirme que o formulário `contato` aparece em *Active forms*.
   - Em *Forms → Submission notifications → Add notification*, configure uma notificação de e-mail para o endereço que a proprietária confirmar. Se for um endereço fora da equipe, confirme a mensagem de verificação enviada pelo Netlify; até isso acontecer, as notificações não são entregues.
   - Teste o formulário em uma prévia antes do site principal e confira a notificação recebida. O uso/cobrança de Forms depende do tipo e da idade do plano; confira a página *Forms → Usage* da equipe e a [documentação atual de uso e cobrança](https://docs.netlify.com/manage/forms/usage-and-billing/). O honeypot `empresa` já está no formulário.

Referências oficiais: [detecção de formulários](https://docs.netlify.com/manage/forms/setup/) e [notificações](https://docs.netlify.com/manage/forms/notifications/).
4. **Variáveis de ambiente**: cadastre as que já tiver (todas são opcionais):

   | Variável | Escopo | Para quê |
   |---|---|---|
   | `GOOGLE_MAPS_API_KEY` | **Functions** (segredo) | rotas de ônibus, metrô e carro na página Localização |
   | `GTM_ID` | Builds | Google Tag Manager (o GA4 vai dentro dele). Sem a variável, o site usa o contêiner GTM-5Q7NSDFH |
   | `MICROSOFT_CLARITY_PROJECT_ID` | Builds | Microsoft Clarity (o nome antigo `CLARITY_ID` também funciona) |
   | `GOOGLE_SITE_VERIFICATION` | Builds | só se verificar o Search Console por meta tag |
   | `BING_SITE_VERIFICATION` | Builds | só se verificar o Bing por meta tag |
   | `GOOGLE_BUSINESS_URL`, `GOOGLE_REVIEWS_URL`, `INSTAGRAM_URL` | Builds | links no rodapé e no schema |

5. **IndexNow** (Bing, Yandex e outros): automático. A função `deploy-succeeded` avisa os buscadores a cada deploy de produção. Nada a configurar.

---

## 3. Chave da Google Routes API (rotas na página Localização)

Sem a chave, a página continua funcionando: mostra o mapa e os botões que abrem o Google Maps com a rota pronta. A chave só habilita as sugestões de ônibus, metrô e carro dentro do próprio site.

1. Em <https://console.cloud.google.com>, crie o projeto `studiovitoriacambui-site`.
2. *APIs e serviços → Biblioteca*: ative a **Routes API**.
3. *Faturamento*: vincule uma conta. O Google cobra por uso, e o volume de um estúdio fica dentro da cota gratuita mensal; confira os valores atuais em <https://developers.google.com/maps/billing-and-pricing/pricing>.
4. *Credenciais → Criar credencial → Chave de API*. Em seguida, restrinja a chave:
   - **Restrições de API**: só *Routes API*.
   - **Restrições de aplicativo**: *Nenhuma*. A chave é usada no servidor (Netlify Function) e nunca chega ao navegador; restringir por referenciador quebraria a chamada.
5. *Cotas*: em *Routes API → Cotas*, limite `ComputeRoutes` a **500 requisições por dia**.
6. *Faturamento → Orçamentos e alertas*: crie um orçamento de R$ 10 com alertas em 50%, 90% e 100%.
7. Grave a chave em `GOOGLE_MAPS_API_KEY` no Netlify, com escopo **Functions**, e faça um novo deploy.

A função também tem limite próprio: 15 consultas por minuto por visitante, e só aceita pedidos vindos do próprio site.

---

## 4. Google Search Console

1. Em <https://search.google.com/search-console>, clique em **Adicionar propriedade → Domínio** e informe `studiovitoriacambui.com.br`.
2. Copie o registro **TXT** e adicione-o no DNS do domínio, no painel do registro.br ou no Netlify DNS, se o DNS estiver lá. A verificação por DNS cobre `www`, http e https de uma vez.
   - Se preferir meta tag: escolha *Prefixo de URL*, copie só o código de `content="…"` e grave em `GOOGLE_SITE_VERIFICATION`.
3. Em *Sitemaps*, envie `https://studiovitoriacambui.com.br/sitemap.xml`.
4. Em *Inspeção de URL*, inspecione a home e as páginas de serviço e clique em **Solicitar indexação**.
5. Uma semana depois, confira em *Páginas* se as 8 URLs do sitemap estão indexadas, e em *Melhorias* se aparecem "Perguntas frequentes" e "Trilha de navegação" sem erros.

---

## 5. Google Tag Manager + Google Analytics 4

O site já carrega o **Consent Mode v2** (LGPD): nada é medido antes do aceite no banner de cookies. Sem `GTM_ID`, o banner nem aparece.

1. Crie a propriedade GA4 em <https://analytics.google.com>: *Admin → Criar propriedade*, fuso de São Paulo, moeda BRL. Em *Fluxo de dados → Web*, informe a URL do site e copie o **ID de medição** (`G-…`).
2. Em <https://tagmanager.google.com>, crie a conta e um contêiner **Web**. Copie o ID `GTM-…`.
3. No GTM:
   - **Tag do Google** com o ID `G-…`, acionada em *Initialization – All Pages*. O consentimento já é tratado pelo site.
   - Crie um **acionador do tipo Evento personalizado** para cada evento que o site envia:

     | Evento (`event`) | Quando acontece |
     |---|---|
     | `agendamento_whatsapp` | clique em qualquer botão de WhatsApp ou envio do formulário de agendamento |
     | `contato_email` | envio do formulário de e-mail com sucesso |
     | `clique_email` | clique no endereço de e-mail |
     | `clique_telefone` | clique para ligar |
     | `clique_rota_maps` | clique para abrir a rota no Google Maps |
     | `busca_rota` | busca de rota na página Localização |

   - Para cada um, crie uma tag **Evento do Google Analytics** com o mesmo nome e o parâmetro `local` = variável de camada de dados `local`.
4. Publique o contêiner e grave `GTM_ID` no Netlify.
5. No GA4, em *Admin → Eventos*, marque `agendamento_whatsapp` e `contato_email` como **eventos-chave**.
6. Para conferir, abra o site, aceite os cookies e veja os eventos em *Relatórios → Tempo real*.

---

## 6. Microsoft Clarity (mapas de calor e gravações)

1. Em <https://clarity.microsoft.com>, crie um projeto com a URL do site e copie o **ID do projeto**, que aparece em *Settings → Overview*.
2. Grave o ID em `MICROSOFT_CLARITY_PROJECT_ID` no Netlify. O site só carrega o Clarity depois do aceite de cookies.
3. Em *Settings → Masking*, deixe **Strict**: os campos de formulário nunca são gravados.
4. Opcional: em *Settings → Setup → Google Analytics integration*, conecte ao GA4.

---

## 7. Bing Webmaster Tools (e o Copilot)

1. Em <https://www.bing.com/webmasters>, clique em **Importar do Google Search Console**: as propriedades e o sitemap vêm prontos.
2. Se preferir verificar à mão, use a meta tag e grave o código em `BING_SITE_VERIFICATION`.
3. O IndexNow já avisa o Bing a cada deploy; em *IndexNow*, confira se as URLs estão chegando.

---

## 8. Apple Business Connect (Apple Maps e Siri)

1. Em <https://businessconnect.apple.com>, procure o endereço e reivindique o local, ou crie um novo.
2. Use os mesmos nome, categoria, telefone, site e horários do Perfil da Empresa no Google.
3. Adicione fotos e o link de agendamento `https://studiovitoriacambui.com.br/agendar`.

---

## 9. IAs e buscadores de resposta

Já está pronto, sem nada a configurar:

- `https://studiovitoriacambui.com.br/llms.txt` e `/llms-full.txt`: resumo e conteúdo completo em texto, para ChatGPT, Claude, Perplexity e Gemini.
- `robots.txt` libera os robôs de busca e de IA (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended…).
- Dados estruturados (`BeautySalon`/`NailSalon`, `Service`, `FAQPage`, `BreadcrumbList`) em todas as páginas.

O que mais ajuda daqui para frente é **consistência**: o mesmo nome, endereço e telefone no site, no Google, na Apple, no Instagram e no WhatsApp Business.

---

## Checklist depois do primeiro deploy

- [ ] `https://studiovitoriacambui.com.br/` abre com HTTPS, e `www` redireciona para o domínio sem `www`.
- [ ] `/agendar` abre o WhatsApp com a mensagem pronta.
- [ ] O formulário de e-mail chega em contato@ (envie um teste).
- [ ] Com a chave configurada, a Localização mostra rotas para um endereço de teste.
- [ ] [Teste de pesquisa aprimorada](https://search.google.com/test/rich-results) sem erros na home e em `/servicos/cilios/`.
- [ ] [PageSpeed Insights](https://pagespeed.web.dev/) no celular, com a home acima de 90.
- [ ] Sitemap enviado no Search Console e no Bing.
