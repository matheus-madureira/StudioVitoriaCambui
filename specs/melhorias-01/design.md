# Melhorias 01: design

> Requisitos: [requirements.md](requirements.md)

## Abordagem

- **R1.** Sai o cartão "Ligar" (`tel:`) da coluna de canais em `contato.njk`. O telefone continua no JSON-LD (`telephone`), que é dado do negócio e não aparece como segundo número na tela.
- **R2.** `whatsappText` em `site.js` passa a "Olá! Vim pelo site e gostaria de realizar um agendamento."; o redirect `/agendar` em `netlify.toml` recebe o mesmo final. As mensagens por serviço ("gostaria de agendar unhas.") e a do formulário ficam como estão, porque já dizem o serviço.
- **R3 a R5.** O formulário da Localização vira um `GET` para `https://www.google.com/maps/dir/` com `target="_blank"`, campos `api=1`, `origin`, `destination` e dois botões de envio com `name="travelmode"` (`transit` e `driving`). Sem JavaScript isso já abre a rota certa em outra aba. Com JavaScript, `routes.js`:
  - grava `?de=<origem>&modo=<modo>` com `history.replaceState` antes de abrir a aba;
  - atualiza o mapa embutido com a rota (`dirflg=r` ou `d`), marca o botão escolhido e mostra o bloco "Sua rota" com link para reabrir;
  - ao carregar a página com `de` e `modo`, restaura campo, mapa, botão e bloco;
  - com "Usar minha localização", guarda as coordenadas só no navegador, mostra "Minha localização atual" no campo e abre o link montado por `window.open` (o envio do formulário mandaria o texto do campo);
  - continua chamando `/api/rotas` em segundo plano e mostra o resumo do Google só quando a função responde 200 (sem chave, nada aparece e não há mensagem de erro).
- **R6.** Rodapé: grade de 4 colunas a partir de 1024 px com proporção `1.2fr 1fr 1fr 1.3fr` e `gap-x-8`; o e-mail quebra só antes do `@` (`<wbr>`) em vez de `break-all`. `.eyebrow` passa a declarar `font-sans`, porque os títulos `h2` do rodapé herdavam a serifada da regra de base.
- **R7.** `tour-estudio-poster.webp` regerado do quadro em 4 s (o anterior era o de 2 s e repetia a foto "O espaço"). `optimize-media.sh` usa o mesmo tempo. A URL da capa ganha `?v={{ site.buildId }}`, porque `/assets/video/*` tem cache de 30 dias.
- **R8.** Lista `gallery` reordenada em `index.njk`.
- **R9.** `.btn` = pílula, `min-h-12`, `px-4`, 16 px/600, `tracking-normal`, sem sombra, transição de 200 ms e `scale(.95)` ao pressionar (só com movimento permitido). Novo `.btn-lg` = `min-h-14`, `px-6`, usado nos CTAs de seção; cabeçalho, cartões de serviço, rodapé, banner de cookies e barra fixa usam o compacto. Medidas lidas nos tokens do design system Cozy do QuintoAndar (`component-button`: raio 100 px, padding 12/16 e 16/24, 48 e 56 px de altura, `body-strong` 1rem/600).
- **R10.** Tokens `--text-xs/sm/base/lg` sobrescritos no `@theme` (13/15/17/19 px) e corpo de 17 para 18 px; tamanhos arbitrários pequenos (`0.72rem`, `0.8rem`, `0.95rem`) sobem 1 px. `text-2xl` em diante não muda.
- **R11.** Classe `.btn-hero` com variantes `max-sm:` aplicada só ao botão do primeiro bloco: `bg-ink` + `text-peach` (`#F3CCBE`, chamado de "Rosa (principal)" em `brand/README.md`). O rosa estúdio `#C93C7C` sobre o preto teria contraste 3,4:1, abaixo do mínimo de 4,5:1 para texto de 16 px.
- **R12.** Hero em grade de três filhos (texto, foto, indicadores). No mobile a ordem é texto → foto → indicadores, o que adianta a foto em ~110 px; no desktop a foto ocupa a coluna da direita nas duas linhas e o layout fica igual ao atual. Acessibilidade: textos pequenos em `text-gray` sobre fundo claro (2,6:1) passam a `text-ink-soft`; números decorativos do menu mobile ganham `aria-hidden`.

## Arquivos tocados

| Arquivo | Mudança |
|---|---|
| `src/_data/site.js`, `netlify.toml` | mensagem do WhatsApp |
| `src/contato.njk` | sem cartão "Ligar"; e-mail com `<wbr>`; "(opcional)" com contraste |
| `src/localizacao.njk`, `src/assets/js/modules/routes.js` | duas opções, Google Maps em nova aba, estado na URL |
| `src/_includes/partials/footer.njk` | grade e e-mail |
| `src/index.njk`, `src/sobre.njk` | hero, galeria, capa do vídeo, botões |
| `src/assets/video/tour-estudio-poster.webp`, `scripts/optimize-media.sh` | capa em 4 s |
| `src/assets/css/main.css` | botões, tipografia, `.eyebrow` |
| demais templates com `.btn` | `.btn-lg` nos CTAs de seção, sem `!min-h-11`/`!px-5` |

## Decisões e alternativas descartadas

- **Botões quadrados ou com raio de 8 px:** descartado. O QuintoAndar também usa pílula; o que muda é altura, padding, peso do texto e a ausência de sombra.
- **Rosa estúdio no texto do botão preto:** descartado pelo contraste (3,4:1). Se o Matheus preferir o tom mais forte, dá para usar o rosa estúdio com texto maior (18,66 px em negrito, que vale como texto grande).
- **Abrir o Google Maps por `window.open` em todos os casos:** descartado; o envio nativo do formulário funciona sem JavaScript e não é bloqueado como pop-up.
- **Guardar a origem em `localStorage`:** descartado; a URL é o estado pedido, funciona ao recarregar e ao compartilhar, e não fica guardada além do histórico do navegador.

## Riscos

- **Coordenadas na URL** quando a pessoa usa a localização do aparelho. Ficam só no histórico do navegador dela; o texto da página avisa isso.
- **Cache do CSS:** o CSS já usa `?v=buildId`; a capa do vídeo também passa a usar.
