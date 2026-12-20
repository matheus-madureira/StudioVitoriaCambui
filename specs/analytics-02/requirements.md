# analytics-02 — Tag do Google detectável

O painel do Tag Manager informou "Sua tag do Google não foi detectada". O contêiner
GTM-5Q7NSDFH já carregava, mas o `<script>` do gtm.js era criado por JavaScript e ficava
no fim do `<head>`.

- R1. A tag fica logo depois de charset e viewport, no topo do `<head>`.
- R2. O snippet que o Google entregou, igual, logo depois do bloco de Consent Mode:
  `<script async src="…gtm.js?id=GTM-…">` e `gtag('js', new Date())`. Único carregador do gtm.js.
- R3. Consent Mode v2 continua: padrão negado, antes do gtm.js; o banner atualiza para concedido.
- R4. O `<noscript>` com o iframe do GTM segue logo após `<body>`.
- Aceite: HTML servido em produção contém a URL do gtm.js no topo do `<head>`; no navegador,
  o gtm.js carrega e o evento gtm.js entra no dataLayer.
