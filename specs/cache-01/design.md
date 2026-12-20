# Cache (20/12/2026): design

- `eleventy.config.js`: função `versioned(url)` (md5 do arquivo em `src/assets/` ou `brand/web/img/`, 10 caracteres, com memória por build); usada no shortcode `foto` (src e srcset) e no filtro `v`.
- Templates: `| v` nas logos (cabeçalho e rodapé), no vídeo do tour e na capa (antes `?v=buildId`, que forçava baixar de novo a cada deploy mesmo sem mudança).
- JSON-LD, sitemap e Open Graph continuam com o endereço sem versão: são para buscadores e redes sociais.
- `netlify.toml` não muda.
