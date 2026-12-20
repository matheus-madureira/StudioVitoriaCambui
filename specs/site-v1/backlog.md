# Backlog de implementação e QA — site v1

As tarefas ficam organizadas por dependência. Atualize o estado e registre a evidência de QA quando o trabalho correspondente estiver concluído.

## P0 — publicar uma experiência real e correta

- [ ] **Confirmar dados locais com a proprietária.** Validar horários, pino e URL do Perfil da Empresa, bairros atendidos, e-mail para parcerias e alegações comerciais. Não publicar valores provisórios.
- [x] **Fechar o inventário de páginas e templates.** As páginas de início, serviços, Sobre, Localização, Contato, privacidade e erro estão no build; verificar precisão do conteúdo após confirmação dos dados.
- [x] **Conferir a origem dos assets da marca.** O build valida os assets locais usados em páginas, metadados e logo; os arquivos de identidade foram regenerados com a assinatura Lash, Nail & Brow Designer.
- [x] **Implementar o fluxo visual de agendamento mobile.** Há CTA fixo e links WhatsApp por serviço. Interação real e navegação continuam pendentes de validação.
- [ ] **Ativar e confirmar o recebimento de contato por e-mail.** O formulário Netlify está no HTML estático; habilitar detecção de formulários, configurar notificação para o endereço aprovado pelo estúdio e validar a confirmação de destino.
- [ ] **Confirmar conteúdo local antes de publicar.** Revisar textos de serviços, bairros, horários, mapa e informações comerciais com a proprietária.
- [x] **Gerar artefatos básicos de busca.** O build produz canonical, sitemap, robots, JSON-LD e Open Graph; confirmar os dados locais e verificação de propriedade antes de publicar.

## P1 — fidelidade visual e qualidade responsiva

- [x] **Aplicar o sistema visual da marca.** Instrument Serif e General Sans locais, cores do guia, logo adequado ao fundo e fotografia real estão no preview.
- [x] **Adaptar a inspiração editorial.** Usar `078a97814356b6d5f322a63ea48710e5.webp` para hierarquia/ritmo de nail studio e as referências de catálogo para apresentar serviços em blocos visuais; não importar a identidade de joalheria.
- [x] **Revisar larguras mobile.** QA local registrou 360×800, 390×844 e 430×932 sem overflow; screenshot do draft atual revisado em 390×844. Refinamento visual pendente: antecipar um pouco a foto no primeiro viewport.
- [x] **Revisar tablet e desktop.** Screenshots do draft atual revisados em 768×1024 e 1440×900; composição, legibilidade e navegação visualmente coerentes.
- [ ] **Revisar acessibilidade e interação.** Teclado, foco, nomes acessíveis, alt text, contraste, movimento reduzido, links externos e estados do menu.

## P2 — monitoramento e acabamento

- [x] Validar build e link checker: 16 arquivos produzidos e 10 páginas verificadas, sem erros nem avisos.
- [ ] Validar destinos WhatsApp/e-mail/Maps, submissão do formulário, recebimento de notificação, schema e sitemap com a proprietária.
- [ ] Confirmar imagens sociais, favicon, nome e descrição exibidos ao compartilhar a URL.
- [ ] Após publicação aprovada, revisar Search Console, indexação e links do Perfil da Empresa.
- [ ] Guardar capturas de browser por viewport com data, URL e notas de aceite/regressão.

## Estado inicial de QA — 2026-12-19

- **Publicado:** `https://studiovitoriacambui.com.br` responde, mas a captura mobile 390×844 mostra somente “My First Heading” e “My first paragraph.”. Não é uma página final de negócio.
- **Repositório:** há um novo projeto Eleventy/Tailwind e dados centralizados sob `src/`; as páginas de conteúdo ainda não estão presentes no snapshot revisado.
- **Dados a corrigir antes de publicar:** `src/_data/site.js` marca os horários como vindos de exemplo e as coordenadas como ajuste pendente. Não tratar esses valores como confirmados.
- **Evidência de template:** capturas de `templates-sites-inspirations/` foram revisadas em uma prancha visual. A referência de nail studio oferece composição editorial; as referências de joias oferecem apenas ideias de hierarquia e apresentação de catálogo.

## Revisão do preview — 2026-12-19

Preview de QA anterior: `https://6b2722862cc026e69deafb05--studiovitoriacambui.netlify.app/` (deploy `6b2722862cc026e69deafb05`). O domínio principal não foi publicado.

- **Build:** `npm run build` aprovado; Eleventy gera 16 arquivos/páginas e Tailwind conclui a folha CSS.
- **Links:** `npm run check` aprovado; 10 páginas, sem erros ou avisos no verificador local.
- **Mobile 390×844, primeiro viewport:** aprovado para leitura do título e CTA; a imagem do espaço começa perto do limite inferior. Melhorar a ordem/altura da composição para antecipar um pouco a foto sem tirar o WhatsApp do primeiro viewport.
- **Tablet 768×1024, primeiro viewport:** título, CTAs, indicadores e imagem aparecem; a barra fixa permanece abaixo do conteúdo visível.
- **Desktop 1440×900, primeiro viewport:** composição editorial equilibrada, foto real do estúdio e paleta consistente com o guia da marca.
- **Fallback de animação:** corrigido para só marcar `js` quando o módulo principal carrega. Sem JavaScript, a regra `.no-js .reveal` mantém o conteúdo visível.
- **Rotas:** `/servicos/unhas/`, `/servicos/cilios/`, `/servicos/sobrancelhas/`, `/contato/`, `/localizacao/` e `/sobre/` retornam HTTP 200 e têm conteúdo específico.
- **WhatsApp:** links incluem telefone e mensagens iniciais específicas por grupo de serviço.
- **E-mail:** existe um formulário Netlify para dúvidas, eventos e parcerias. Envio real não foi feito; detecção de formulários e notificação para o e-mail do estúdio ainda precisam de configuração/validação no painel Netlify.
- **Interações não verificadas:** a ferramenta de browser expirou ao tentar abrir o menu e percorrer o formulário; não registrar menu, submissão ou recebimento de formulário como aprovados.

## Revisão do preview com dados confirmados — 2026-12-19

- **Draft atual:** `https://6b2722862cc026e69deafb05--studiovitoriacambui.netlify.app/` (`6b2722862cc026e69deafb05`); a prévia anterior continua sem efeito no domínio principal.
- **Mobile 390×844:** primeiro viewport novamente revisado; título, WhatsApp, serviço/localização e visual do estúdio aparecem sem horários ou coordenadas provisórios. A QA local posterior cobriu também 360×800 e 430×932.
- **Contato:** a página expõe `contato@studiovitoriacambui.com.br` com `mailto:` e mantém o formulário Netlify; o recebimento do formulário continua pendente de configuração e teste no painel.
- **Dados locais:** o build usa endereço para mapa e omite coordenadas e opening hours do schema enquanto não forem confirmados. A área atendida foi reduzida para Guarulhos; bairros adicionais aguardam confirmação.
- **Fidelidade:** conferido na foto real dos cartões; a cada nove atendimentos do mesmo serviço, o décimo é grátis para unhas, cílios e sobrancelhas.

## Revisão visual do HEAD — 2026-12-19

- **Draft atual:** `https://6b27234ba3f457623de16326--studiovitoriacambui.netlify.app/` (deploy `6b27234ba3f457623de16326`, gerado do `HEAD` `ae580b7`). Sem publicação em produção.
- **Mobile 390×844:** browser confirma identidade, título, CTAs e indicadores; a foto começa no limite inferior e a barra fixa toca a área da imagem. Manter o ajuste de altura/ordem do hero no backlog.
- **Tablet 768×1024:** hierarquia cabe sem overflow, título e CTAs estão claros, foto ocupa boa parte da dobra; CTA fixo permanece acessível.
- **Desktop 1440×900:** navegação horizontal, hero editorial em duas colunas, foto e cartão de localização bem equilibrados.
- **Conteúdo/recursos:** HTTP 200, título e meta description locais, imagens carregadas e JSON-LD presente. O browser automatizado expôs a árvore acessível e carregou o mapa.

## Registro de QA

| Data | URL/commit | Viewport | Resultado | Próxima ação |
|---|---|---:|---|---|
| 2026-12-19 | `https://studiovitoriacambui.com.br` | 390×844 | Reprovado: página provisória sem conteúdo do estúdio ou CTA. | Substituir a página provisória e revisar novamente antes do deploy. |
| 2026-12-19 | Draft `6b272015959a5ddf093dd7dc` | 390×844 | Primeiro viewport aprovado após corrigir o fallback de animação; CTA aparece, foto começa abaixo do texto. | Antecipar levemente a foto e validar menu/formulário em interação. |
| 2026-12-19 | Draft `6b272015959a5ddf093dd7dc` | 768×1024 | Primeiro viewport aprovado; hierarquia legível e imagem presente. | Fazer passada completa de rolagem e interações. |
| 2026-12-19 | Draft `6b272015959a5ddf093dd7dc` | 1440×900 | Primeiro viewport aprovado; sistema de marca e proporções editoriais coerentes. | Fazer passada completa de rolagem e interações. |
| 2026-12-19 | Draft `6b2722862cc026e69deafb05` | 390×844 | Primeiro viewport aprovado após ocultar horário e coordenada provisórios; e-mail direto visível na rota de contato. | Confirmar dados do negócio; verificar formulário/notificações e interações em browser. |
| 2026-12-19 | Draft `6b27234ba3f457623de16326` | 390×844 · 768×1024 · 1440×900 | Capturas revisadas: identidade consistente, responsividade visual aprovada; foto começa no limite inferior em mobile. | Refinar dobra mobile; seguir pendências de dados e formulário. |

## Entrega Claude Code: alinhamento à spec — 2026-12-19

Build local (`dist/` servido em `127.0.0.1`), Chrome headless via DevTools Protocol. Design documentado em [design.md](design.md).

- **Dados não confirmados removidos (critérios 4 e 5):** horários (`site.hours = []`) e coordenadas (`site.geo = null`) saíram do conteúdo, do JSON-LD e das meta tags; o site mostra "Atendimento com hora marcada. Os horários livres são combinados pelo WhatsApp." Saíram também: alegação de esterilização (FAQ e unhas), "um cliente por vez"/"atendimento individual", "preço justo", bairros Parque Primavera e Vila União. O cartão fidelidade mantém o texto conferido nos cartões físicos: unhas, cílios e sobrancelhas.
- **E-mail sem JavaScript (critério 3):** `mailto:contato@studiovitoriacambui.com.br` renderizado no HTML (contato, rodapé, privacidade) e no JSON-LD (`email`); formulário Netlify `contato` com `data-netlify`, honeypot e todos os campos rotulados.
- **Overflow (critério 8):** 0 ocorrências em 360×800, 390×844, 430×932, 768×1024 e 1440×900 nas 9 páginas, depois de corrigir a Localização em 360 px (botão com `nowrap` estourava 19 px).
- **Menu mobile:** **bug corrigido.** O painel `fixed` ficava invisível porque o `backdrop-blur` do `<header>` virava seu containing block; agora fica fora do header. Verificado: abre com Enter (`aria-expanded=true`), cobre o CTA fixo e fecha com Esc, devolvendo o foco ao botão. Captura de 390×844 conferida.
- **Formulário WhatsApp:** envio vazio é barrado pela validação nativa; preenchido, gera `wa.me/5511973901212` com nome, serviços, período e observação, e dispara `agendamento_whatsapp` no `dataLayer`.
- **Função de rotas:** teste com a Google API simulada: 200 com resumo de transporte e carro, 403 para outra origem, 422 para endereço curto, 200 para geolocalização, 503 com `fallback` sem chave.
- **Alvos de toque:** "Saiba mais" passou a ≥ 44 px e o checkbox LGPD a 24 px. Resta só o link "política de privacidade" dentro da frase (exceção de texto inline da WCAG 2.5.8).
- **`npm run check`:** 10 páginas, 0 erros e 0 avisos (H1 único, JSON-LD válido, títulos ≤ 65 caracteres, descrições de 70 a 165, `alt` em todas as imagens, links internos existentes).
- **Não verificado:** envio real do formulário de e-mail e notificação (dependem do painel Netlify), rotas com a chave real e o compartilhamento social.

| Data | URL/commit | Viewport | Resultado | Próxima ação |
|---|---|---:|---|---|
| 2026-12-19 | build local (commit v1) | 360×800 · 390×844 · 430×932 | Aprovado: sem overflow, menu e formulário WhatsApp funcionando, CTA fixo sem cobrir conteúdo. | Supervisor: revisar e liberar o deploy após confirmação dos dados. |
| 2026-12-19 | build local (commit v1) | 768×1024 · 1440×900 | Aprovado: sem overflow; botões da rota empilhados no cartão estreito do desktop. | — |
