// Dados calculados das páginas de serviço (uma por categoria de services.js).
export default {
  eleventyComputed: {
    title: (d) => `${d.service.title} | Vitória Cambuí`,
    description: (d) => d.service.metaDescription,
    image: (d) => `/assets/img/estudio/${d.service.photo}-800.webp`,
    heroEyebrow: (d) => `${d.service.eyebrow} · ${d.site.address.city}`,
    breadcrumbs: (d) => [
      { name: "Serviços", url: "/#servicos" },
      { name: d.service.name, url: `/servicos/${d.service.slug}/` },
    ],
  },
};
