// Monta o JSON-LD (schema.org) de cada página a partir dos dados centralizados.
// O nó BeautySalon é o mesmo em todo o site (@id fixo), o que ajuda o Google
// a ligar o site ao Perfil da Empresa / Google Maps.

const DAY = (d) => `https://schema.org/${d}`;

export function buildSchema(ctx) {
  const { site, services, page } = ctx;
  const base = site.url.replace(/\/$/, "");
  const abs = (path) => new URL(path, base + "/").href;
  const url = abs(page.url);
  const bizId = `${base}/#negocio`;
  const a = site.address;

  const sameAs = [site.social.youtube, site.social.instagram, site.social.googleBusiness].filter(Boolean);

  const business = {
    "@type": ["BeautySalon", "NailSalon"],
    "@id": bizId,
    name: site.name,
    alternateName: [site.shortName, site.legalName, "Studio Vitória Cambuí"],
    description: site.description,
    slogan: site.slogan,
    url: `${base}/`,
    logo: { "@type": "ImageObject", url: abs("/icon-512.png"), width: 512, height: 512 },
    image: [
      abs("/assets/img/estudio/estudio-de-beleza-guarulhos-800.webp"),
      abs("/assets/img/estudio/vitoria-cambui-lash-nail-designer-800.webp"),
      abs("/og-image.jpg"),
    ],
    telephone: site.phone.e164,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: a.street,
      addressLocality: a.city,
      addressRegion: a.state,
      postalCode: a.postalCode,
      addressCountry: a.country,
    },
    ...(site.geo && { geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng } }),
    hasMap: site.maps.place,
    areaServed: site.areaServed.map((name) => ({ "@type": "Place", name })),
    ...(site.hours.length && {
      openingHoursSpecification: site.hours.map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.days.map(DAY),
        opens: h.opens,
        closes: h.closes,
      })),
    }),
    currenciesAccepted: "BRL",
    knowsLanguage: "pt-BR",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "reservations",
      telephone: site.phone.e164,
      url: site.whatsapp.url,
      availableLanguage: "pt-BR",
    },
    founder: { "@type": "Person", name: site.owner, jobTitle: "Lash, nail & brow designer" },
    // agendamento é pelo WhatsApp (spec melhorias-02, R7)
    potentialAction: {
      "@type": "ReserveAction",
      name: "Agendar pelo WhatsApp",
      target: { "@type": "EntryPoint", urlTemplate: site.whatsapp.url, inLanguage: site.lang },
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Serviços de beleza",
      itemListElement: services.map((cat) => ({
        "@type": "OfferCatalog",
        name: cat.name,
        url: abs(`/servicos/${cat.slug}/`),
        itemListElement: cat.items.map((item) => offer(item, cat)),
      })),
    },
    sameAs: sameAs.length ? sameAs : undefined,
  };

  const graph = [
    business,
    {
      "@type": "WebSite",
      "@id": `${base}/#site`,
      url: `${base}/`,
      name: site.name,
      inLanguage: site.lang,
      publisher: { "@id": bizId },
    },
    {
      "@type": ctx.pageType || "WebPage",
      "@id": `${url}#pagina`,
      url,
      name: ctx.title,
      description: ctx.description,
      inLanguage: site.lang,
      isPartOf: { "@id": `${base}/#site` },
      about: { "@id": bizId },
      primaryImageOfPage: ctx.image ? abs(ctx.image) : abs("/og-image.jpg"),
      breadcrumb: ctx.breadcrumbs ? { "@id": `${url}#trilha` } : undefined,
      dateModified: site.buildDate.toISOString(),
    },
  ];

  if (ctx.breadcrumbs) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#trilha`,
      itemListElement: [{ name: "Início", url: "/" }, ...ctx.breadcrumbs].map((b, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: b.name,
        item: abs(b.url),
      })),
    });
  }

  // página de serviço
  if (ctx.service) {
    const cat = ctx.service;
    graph.push({
      "@type": "Service",
      "@id": `${url}#servico`,
      name: cat.title,
      serviceType: cat.name,
      description: cat.metaDescription,
      provider: { "@id": bizId },
      areaServed: { "@type": "City", name: site.address.city },
      url,
      image: abs(`/assets/img/estudio/${cat.photo}-800.webp`),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: cat.name,
        itemListElement: cat.items.map((item) => offer(item, cat)),
      },
    });
  }

  // página de atendimentos: galeria de fotos e o vídeo do tour (spec atendimentos-01)
  if (ctx.gallery && ctx.atendimentos?.length) {
    graph.push({
      "@type": "ItemList",
      "@id": `${url}#galeria`,
      name: "Atendimentos e bastidores do Vitória Cambuí beauty studio",
      itemListElement: ctx.atendimentos.map((it, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "ImageObject",
          contentUrl: abs(`/assets/img/estudio/${it.foto}-1200.webp`),
          name: it.titulo,
          caption: it.texto,
          creator: { "@id": bizId },
        },
      })),
    });
    graph.push({
      "@type": "VideoObject",
      "@id": `${url}#tour`,
      name: "Tour pelo Vitória Cambuí beauty studio",
      description: "Um minuto pelo estúdio em Guarulhos: a bancada de unhas, a maca dos cílios e os detalhes do espaço.",
      thumbnailUrl: abs("/assets/video/tour-estudio-poster.webp"),
      contentUrl: abs("/assets/video/tour-estudio.mp4"),
      uploadDate: "2026-12-19",
      inLanguage: site.lang,
      publisher: { "@id": bizId },
    });
  }

  const faqs = ctx.faqs || (ctx.faqSource && ctx[ctx.faqSource]) || ctx.service?.faq;
  if (faqs?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#perguntas`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 0)
    .replace(/</g, "\\u003c");
}

function offer(item, cat) {
  const o = {
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: item.name, description: item.description, category: cat.name },
  };
  if (item.price != null) {
    o.priceSpecification = {
      "@type": "PriceSpecification",
      price: item.price.toFixed(2),
      priceCurrency: "BRL",
      minPrice: item.price.toFixed(2),
    };
  }
  return o;
}
