# Melhorias 01: ajustes do Matheus e pendências do supervisor

> Status: em implementação · Supervisor: Codex · Data: 2026-12-20

## Objetivo

Corrigir os pontos que o Matheus encontrou navegando no site v1 e fechar as pendências que o Codex deixou em [site-v1/backlog.md](../site-v1/backlog.md), sem mudar a identidade visual. Métrica: cliques em `agendamento_whatsapp` e `clique_rota_maps`.

## Contexto

Site v1 publicado em `https://studiovitoriacambui.com.br` (commit `06ba26f`). O QA visual do Codex está no commit `074a188`. Os pedidos abaixo vieram do Matheus em 2026-12-20.

## Requisitos

- R1. **Contato com um só número.** A página Contato mostra só o WhatsApp; sai o cartão "Ligar" com o mesmo número.
- R2. **Mensagem do WhatsApp mais curta.** A mensagem padrão termina em "gostaria de realizar um agendamento." (sem "no Vitória Cambuí"). Vale para `site.whatsapp` e para o link curto `/agendar`.
- R3. **Localização com duas opções.** A página oferece só **Transporte público** e **Carro**; sai "A pé".
- R4. **Rota abre no Google Maps.** Cada opção abre o "como chegar" do Google Maps em outra aba, já com origem, destino e modo.
- R5. **Estado na URL.** A origem e o modo escolhidos ficam na URL (`?de=…&modo=…`). Ao voltar para a aba, recarregar ou compartilhar o link, o formulário, o mapa e a opção escolhida voltam como estavam.
- R6. **Rodapé em notebook.** Em larguras de 1024 a 1366 px o rodapé não quebra o e-mail no meio, não aperta colunas e os títulos usam a mesma fonte do restante.
- R7. **Capa do vídeo diferente da foto.** A capa do tour usa um quadro de cerca de 2 s do vídeo, para não repetir a foto "O espaço" ao lado.
- R8. **Ordem da galeria.** Depois do vídeo e da foto do estúdio vêm a foto do café e a dos cartões fidelidade.
- R9. **Botões no padrão do QuintoAndar** ("5º andar"), mantendo cores e identidade do estúdio: formato pílula, altura de 48 px (compacto) e 56 px (principal), padding horizontal de 16 px (compacto) e 24 px (principal), texto de 16 px em peso 600 sem espaçamento extra entre letras, sem sombra, leve redução ao pressionar.
- R10. **Textos menores com 1 px a mais.** Corpo, legendas, rótulos, eyebrows e textos pequenos ganham 1 px; títulos ficam como estão.
- R11. **Botão do primeiro bloco no mobile.** Abaixo de 640 px, o "Agendar pelo WhatsApp" do primeiro bloco fica preto com letras no rosa principal da marca (`#F3CCBE`), para não repetir o botão rosa da barra fixa.
- R12. **Pendências do supervisor (site-v1).** Antecipar a foto no primeiro viewport mobile sem tirar o WhatsApp dele; passada de acessibilidade (contraste de textos pequenos, links que abrem em nova aba, foco).

## Fora do escopo

- Dados que dependem da proprietária (horários, pino, bairros, serviços ativos).
- Configuração externa (Forms, chave da Routes API, GTM, Search Console).

## Dados que dependem de confirmação da proprietária

- Nenhum dado novo é publicado nesta spec.

## Critérios de aceite

1. `/contato/` não tem link `tel:` nem o rótulo "Ligar"; o WhatsApp aparece uma vez na coluna de canais.
2. O texto de `site.whatsapp.url` e do redirect `/agendar` termina em "gostaria de realizar um agendamento."
3. `/localizacao/` tem exatamente duas opções de rota (transporte público e carro) e nenhuma "A pé".
4. Cada opção abre `https://www.google.com/maps/dir/?api=1…` em nova aba com `origin`, `destination` e `travelmode`; sem JavaScript, o formulário envia para o mesmo endereço.
5. Depois de escolher uma opção, a URL tem `de` e `modo`; recarregar a página restaura o campo, o mapa com a rota e a opção marcada.
6. Rodapé sem quebra de palavra no e-mail e sem overflow em 1024, 1280 e 1366 px; títulos do rodapé em General Sans.
7. A capa do vídeo é um quadro do próprio vídeo em ~2 s, diferente da foto `estudio-de-beleza-guarulhos`.
8. A galeria segue a ordem: vídeo, O espaço, Detalhes (café), Fidelidade, e depois as demais.
9. `.btn` tem raio de pílula, `min-height` 48 px, padding 0 16 px, 16 px/600, `letter-spacing` normal; `.btn-lg` tem 56 px e padding 0 24 px; nenhum botão tem sombra.
10. `text-xs`, `text-sm`, `text-base`, `text-lg`, o corpo e `.eyebrow` ficam 1 px maiores; tamanhos de títulos (`text-2xl` para cima) não mudam.
11. Em 390 px, o botão do primeiro bloco é `#241F21` com texto `#F3CCBE` (contraste 11:1); a partir de 640 px volta ao rosa estúdio.
12. Em 390×844, o primeiro viewport mostra o título, o botão do WhatsApp e o começo da foto do estúdio.
13. `npm run build` e `npm run check` sem erros; sem overflow horizontal nas larguras da QA mínima.
