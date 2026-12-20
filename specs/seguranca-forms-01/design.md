# Formulários seguros e ajustes (20/12/2026): design

- `src/assets/js/modules/validacao.js`: regras puras (sem DOM), usadas no navegador e no servidor.
- `src/assets/js/modules/forms.js`: erros por campo (`[data-erro]`), revalida ao editar depois da primeira tentativa, envia os valores já limpos; mostra o erro do servidor (422) no campo.
- `netlify/edge-functions/validar-contato.ts`: roda em POST para `/` e `/contato/obrigado/`, antes do Netlify Forms; recusa com 403/413/415/422 (JSON para o fetch, página curta para quem está sem JavaScript); válido segue com o corpo intacto. O Netlify Forms não tem gancho de validação no servidor; a edge function é o ponto antes da gravação.
- `netlify.toml`: CSP (`form-action 'self' https://www.google.com; base-uri 'self'; object-src 'none'; frame-ancestors 'self'`); build `npm ci && npm run build` (dependências instaladas do zero a cada build).
- `package-lock.json`: removidos pacotes "extraneous" (fsevents etc.) que faziam o `npm ci` falhar no Linux.
- Recorte (`.notch`): passa 1px para fora da moldura, e as molduras deixam de cortar com `overflow-hidden` (o corte foi para a foto, onde precisa). A borda suavizada do card não aparece mais como linha.
- Cards de contato: no celular, ícone em cima e texto na largura toda; e-mail quebra só antes do "@"; "Parcerias e contato profissional" virou linha própria.
- `.prose-link` e o "Ver como chegar" da página inicial: verde. Rótulos de categoria da galeria: verde.
- Pilha de polaroids: largura máxima limitada a `100vw - 5.5rem` em telas estreitas (em 320 px a foto de trás encostava na borda).
- E-mails (R7): o Netlify Forms estava desligado no projeto (nenhum formulário detectado), então todo envio falhava. Ligado pelo painel/API em 20/12; falta a notificação por e-mail, que só se configura no painel (docs/configuracao.md, seção 2.3).
