# Spec analytics-01: Google Tag Manager e Microsoft Clarity no ar

Pedido do Matheus em 2026-12-20, com publicação autorizada.

- R1. **GTM.** Contêiner `GTM-5Q7NSDFH`, enviado pelo Matheus. O site já tinha a instalação padrão do GTM (camada de dados com `gtm.start`, `gtm.js?id=…` no `<head>` e o `<noscript>` com iframe logo depois do `<body>`); faltava só o ID. Ele fica como padrão em `site.js`, e a variável `GTM_ID` do Netlify, se existir, tem prioridade. O ID de contêiner é público (aparece no HTML de qualquer site com GTM). As linhas `gtag('js', new Date())` do trecho enviado são do gtag.js e não se aplicam ao GTM; o GA4 é configurado dentro do contêiner.
- R2. **Consentimento.** Consent Mode v2 com tudo negado por padrão (análise e anúncios); o aceite no aviso de cookies muda `analytics_storage` para `granted`. Não há outro gtag/GA no site, então não há contagem dupla.
- R3. **Clarity.** ID de `MICROSOFT_CLARITY_PROJECT_ID` (Netlify). O script do Clarity só carrega depois do aceite.
