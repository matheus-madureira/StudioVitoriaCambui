# Melhorias 02: segunda rodada do Matheus e revisão de SEO

> Status: em implementação · Supervisor: Codex · Data: 2026-12-20

## Objetivo

Aplicar a segunda rodada de ajustes do Matheus (2026-12-20) e revisar o que buscadores e IAs leem do site. Inclui a barra fixa do tablet do PR #2.

## Contexto

Base: `master` em `bb8527e` (melhorias-01) + commit `78f6103` do PR #2. A revisão do Codex do PR #1 (commit local `0e2a6df`, com as specs de melhorias-01) não está no GitHub; esta spec não altera `specs/melhorias-01/` para não conflitar com ela.

## Requisitos

- R1. **Rodapé.** "YouTube" vira "Lives no YouTube"; o copyright vira "Vitória Cambuí · Beauty Studio © <ano> - Todos os direitos reservados.".
- R2. **Acordeão na página Sobre.** Unhas, Cílios e Sobrancelhas abrem uma descrição do atendimento, com link para a página do serviço. Texto próprio do estúdio, escrito a partir de pesquisa em sites do setor (ex.: tokyolash.com.br), sem copiar trechos. Unhas = manicure e pedicure.
- R3. **Cards com link: moldura com canto recortado.** No canto superior direito, um recorte na cor do fundo da seção com um botão redondo preto e seta ↗ no rosa estúdio (`#C93C7C`). Vale para os cards de serviço da home, os cards "Veja também" das páginas de serviço e os cartões de WhatsApp e e-mail do Contato.
- R4. **Sobre com canto recortado, sem botão.** A foto principal e o vídeo da página Sobre ganham o mesmo recorte, vazio.
- R5. **"Três cuidados, um só lugar."** Sem os selos 01, 02 e 03; ordem Unhas, Sobrancelhas, Cílios.
- R6. **Contato.** O "W" do cartão do WhatsApp vira o ícone do WhatsApp.
- R7. **SEO e IAs.** Revisar meta tags, Open Graph, dados estruturados, sitemap, robots, `llms.txt`, `llms-full.txt` e IndexNow; corrigir o que estiver errado ou desatualizado.
- R8. **Barra fixa no tablet (PR #2).** De 640 a 1023 px, dois botões da mesma largura com espaço entre eles; o de localização com ícone e "Localização do Studio".

## Dados que dependem de confirmação da proprietária

- [ ] Esmaltação em gel e alongamento em fibra continuam listados em `services.js`, no FAQ e no letreiro. O Matheus disse que unhas são manicure e pedicure: confirmar se os dois itens saem.

## Critérios de aceite

1. Rodapé com "Lives no YouTube" e o novo copyright, com o ano do build.
2. `/sobre/` tem três `<details>` (Unhas, Cílios, Sobrancelhas), fechados por padrão, cada um com 2 parágrafos e link para `/servicos/<slug>/`; o de unhas fala só de manicure e pedicure.
3. Os cards listados em R3 mostram o recorte no canto superior direito e o botão preto com seta rosa; ao passar o mouse no card, o botão fica rosa com seta branca.
4. A foto e o vídeo de `/sobre/` têm o recorte, sem botão.
5. Home: cards na ordem Unhas, Sobrancelhas, Cílios, sem 01/02/03.
6. `/contato/`: ícone do WhatsApp no lugar do "W".
7. `og:image` é sempre a arte 1200×630; Twitter com título, descrição e imagem; sitemap com imagem nas páginas de serviço; JSON-LD com `ReserveAction` para o WhatsApp; textos de rota atualizados no FAQ, na meta description da Localização e nos `llms*.txt`.
8. Barra fixa conforme R8.
9. `npm run build` e `npm run check` sem erros.
