// Gera o site estático em dist/ a partir de src/.
// Dados do estúdio (telefone, endereço, horários, IDs de analytics) ficam
// centralizados em src/_data/ — mude lá e todo o site acompanha.

import { buildSchema } from "./src/_lib/schema.js";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

// Versão de cada foto, vídeo e logo pelo conteúdo do arquivo (spec cache-01): o endereço
// ganha ?v=<hash> e muda só quando o arquivo muda. Assim o navegador nunca mostra uma
// imagem antiga depois de um deploy, e as que não mudaram continuam no cache.
const assetSources = [
  ["/assets/logo/", "brand/web/img/"],
  ["/assets/", "src/assets/"],
];
const assetHashes = new Map();
function versioned(url) {
  if (!assetHashes.has(url)) {
    const [prefix, dir] = assetSources.find(([prefix]) => url.startsWith(prefix)) ?? [];
    let hash = "";
    try {
      if (prefix) hash = createHash("md5").update(readFileSync(dir + url.slice(prefix.length))).digest("hex").slice(0, 10);
    } catch {
      // arquivo fora de src/ ou brand/: fica sem versão
    }
    assetHashes.set(url, hash ? `${url}?v=${hash}` : url);
  }
  return assetHashes.get(url);
}

export default function (eleventyConfig) {
  // Ícones, manifest e imagem de compartilhamento vêm direto do kit da marca
  eleventyConfig.addPassthroughCopy({
    "brand/web/favicon.ico": "favicon.ico",
    "brand/web/favicon.svg": "favicon.svg",
    "brand/web/favicon-32x32.png": "favicon-32x32.png",
    "brand/web/apple-touch-icon.png": "apple-touch-icon.png",
    "brand/web/icon-192.png": "icon-192.png",
    "brand/web/icon-512.png": "icon-512.png",
    "brand/web/icon-maskable-192.png": "icon-maskable-192.png",
    "brand/web/icon-maskable-512.png": "icon-maskable-512.png",
    "brand/web/site.webmanifest": "site.webmanifest",
    "brand/web/og-image.jpg": "og-image.jpg",
    "brand/web/img": "assets/logo",
  });
  eleventyConfig.addPassthroughCopy({ "src/assets/fonts/*.woff2": "assets/fonts" });
  eleventyConfig.addPassthroughCopy("src/assets/img");
  eleventyConfig.addPassthroughCopy("src/assets/video");
  eleventyConfig.addPassthroughCopy("src/assets/js");
  eleventyConfig.addPassthroughCopy({ "src/static": "/" });

  eleventyConfig.addWatchTarget("src/assets/css/");

  // ----- filtros
  // "/assets/logo/x.svg" → "/assets/logo/x.svg?v=<hash do conteúdo>"
  eleventyConfig.addFilter("v", versioned);
  eleventyConfig.addFilter("absUrl", (path, base) => new URL(path, base).href);
  eleventyConfig.addFilter("json", (value) => JSON.stringify(value));
  eleventyConfig.addFilter("map", (items, key) => items.map((item) => item[key]));
  eleventyConfig.addFilter("isoDate", (date) => new Date(date).toISOString().slice(0, 10));
  eleventyConfig.addFilter("encode", (text) => encodeURIComponent(text));
  eleventyConfig.addFilter("year", () => new Date().getFullYear());
  // "09:00" → "9h", "19:30" → "19h30"
  eleventyConfig.addFilter("hora", (t) => t.replace(/^0/, "").replace(":00", "h").replace(":", "h"));
  eleventyConfig.addFilter("find", (list, key, value) => list.find((item) => item[key] === value));
  // depoimentos que a cliente autorizou publicar (src/_data/atendimentos.js)
  eleventyConfig.addFilter("autorizados", (list) => list.filter((item) => item.depoimento?.autorizado === true));

  // <picture> responsivo AVIF + WebP para as fotos do estúdio
  eleventyConfig.addShortcode("foto", (name, alt, sizes = "100vw", cls = "", eager = false) => {
    const widths = [480, 800, 1200];
    const set = (ext) => widths.map((w) => `${versioned(`/assets/img/estudio/${name}-${w}.${ext}`)} ${w}w`).join(", ");
    const loading = eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';
    return `<picture>
      <source type="image/avif" srcset="${set("avif")}" sizes="${sizes}">
      <img src="${versioned(`/assets/img/estudio/${name}-800.webp`)}" srcset="${set("webp")}" sizes="${sizes}"
           alt="${alt}" class="${cls}" ${loading} decoding="async" width="800" height="1400">
    </picture>`;
  });

  // JSON-LD da página atual (usa os dados do contexto do template)
  eleventyConfig.addShortcode("schema", function () {
    return buildSchema(this.ctx);
  });

  // .txt (robots, llms, security) é texto puro: desfaz o escape de HTML
  eleventyConfig.addTransform("txt-plain", function (content) {
    if (!this.page.outputPath?.endsWith(".txt")) return content;
    return content
      .replace(/&quot;/g, '"').replace(/&#39;/g, "'")
      .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
  });

  // Páginas que entram no sitemap (todas, exceto as marcadas com sitemap: false)
  eleventyConfig.addCollection("sitemap", (api) =>
    api
      .getAll()
      .filter((p) => p.url && p.data.sitemap !== false && p.outputPath?.endsWith(".html"))
      .sort((a, b) => a.url.localeCompare(b.url)),
  );

  return {
    dir: { input: "src", output: "dist", includes: "_includes", data: "_data" },
    templateFormats: ["njk", "md", "html"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
}
