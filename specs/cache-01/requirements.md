# Cache (20/12/2026): requisitos

Pedido do Matheus em 20/12/2026: depois de publicar, ele ainda via coisas antigas. Gerar uma versão nova do site em produção e garantir que nenhum arquivo antigo fique preso no cache.

1. Cada deploy de produção gera uma versão nova; o CDN do Netlify troca tudo no deploy.
2. HTML: o navegador confere a cada visita (padrão do Netlify, `max-age=0, must-revalidate`).
3. CSS e `main.js`: endereço com `?v=buildId`, que muda a cada build (já existia, spec melhorias-03).
4. Fotos, vídeo, capa do vídeo e logos: endereço com `?v=<hash do conteúdo>`. Arquivo trocado = endereço novo na hora; arquivo igual continua no cache. Antes, uma foto trocada com o mesmo nome podia aparecer antiga por até 8 horas.
5. Não há service worker.
