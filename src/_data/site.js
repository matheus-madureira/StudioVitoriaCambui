// Fonte única dos dados do estúdio. Alterou telefone, endereço ou horário?
// Mude aqui: páginas, schema.org, llms.txt e sitemap são regenerados no build.
//
// IDs de serviços externos NÃO ficam no código: são lidos das variáveis de
// ambiente do Netlify (Site configuration → Environment variables). Sem a
// variável, a tag correspondente simplesmente não é incluída.

const env = (name, fallback = "") => process.env[name]?.trim() || fallback;

const phoneDigits = "5511973901212";
const whatsappText = "Olá! Vim pelo site e gostaria de realizar um agendamento.";
// botão verde do rodapé (pedido do Matheus, 2026-12-20)
const whatsappInfoText = "Vim pelo site e gostaria de mais informações.";

export default {
  url: env("SITE_URL", "https://studiovitoriacambui.com.br"),
  name: "Vitória Cambuí · beauty studio",
  shortName: "Vitória Cambuí",
  legalName: "Studio Vitória Cambuí",
  owner: "Vitória Cambuí",
  slogan: "Beleza criada nos detalhes.",
  description:
    "Studio de beleza em Guarulhos (SP) especializado em unhas, extensão de cílios e design de sobrancelhas. Atendimento com hora marcada e cartão fidelidade.",
  locale: "pt_BR",
  lang: "pt-BR",

  phone: {
    display: "(11) 97390-1212",
    e164: `+${phoneDigits}`,
    digits: phoneDigits,
  },
  whatsapp: {
    number: phoneDigits,
    text: whatsappText,
    url: `https://wa.me/${phoneDigits}?text=${encodeURIComponent(whatsappText)}`,
    infoUrl: `https://wa.me/${phoneDigits}?text=${encodeURIComponent(whatsappInfoText)}`,
  },
  // e-mail público de contato e parcerias (link mailto visível sem JavaScript)
  email: "contato@studiovitoriacambui.com.br",
  // links de e-mail do site já abrem com o assunto (pedido do Matheus, 2026-12-20)
  emailSubject: "Gostaria de mais informações dos atendimentos",
  get emailUrl() {
    return `mailto:${this.email}?subject=${encodeURIComponent(this.emailSubject)}`;
  },

  address: {
    street: "Rua Fluorita, 368",
    neighborhood: "Invernada",
    city: "Guarulhos",
    state: "SP",
    postalCode: "07145-270",
    country: "BR",
    full: "Rua Fluorita, 368 - Invernada, Guarulhos - SP, 07145-270",
  },
  // Coordenadas: preencher SOMENTE com o pino do Perfil da Empresa no Google.
  // Enquanto for null, não entram no schema nem nas meta tags (specs/site-v1).
  // Formato: { lat: -23.40..., lng: -46.48... }
  geo: null,
  areaServed: ["Guarulhos"],

  // Horários: preencher SOMENTE depois da confirmação da proprietária.
  // Enquanto a lista estiver vazia, o site mostra hoursNote e o schema omite
  // openingHoursSpecification. Formato de cada item:
  //   { days: ["Monday", "Tuesday"], label: "Segunda e terça", opens: "09:00", closes: "19:00" }
  hours: [],
  closedLabel: "",
  hoursNote: "Atendimento com hora marcada. Os horários livres são combinados pelo WhatsApp.",

  social: {
    youtube: "https://www.youtube.com/@Vit%C3%B3riaCambuii",
    instagram: env("INSTAGRAM_URL"),
    googleBusiness: env("GOOGLE_BUSINESS_URL"),
    googleReviews: env("GOOGLE_REVIEWS_URL"),
  },

  maps: {
    // links públicos do Google Maps: funcionam sem chave de API
    place: "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent("Rua Fluorita, 368 - Invernada, Guarulhos - SP, 07145-270"),
    embed: "https://www.google.com/maps?output=embed&q=" +
      encodeURIComponent("Rua Fluorita, 368, Guarulhos - SP, 07145-270"),
  },

  analytics: {
    // Google Tag Manager (o GA4 é configurado dentro do contêiner). O ID do contêiner é
    // público (aparece no HTML); a variável GTM_ID no Netlify, se existir, tem prioridade.
    gtmId: env("GTM_ID", "GTM-5Q7NSDFH"),
    // Microsoft Clarity: carrega só depois do aceite de cookies (consent.js)
    clarityId: env("MICROSOFT_CLARITY_PROJECT_ID", env("CLARITY_ID")),
  },
  verification: {
    google: env("GOOGLE_SITE_VERIFICATION"),
    bing: env("BING_SITE_VERIFICATION"),
  },

  // texto dos cartões físicos do estúdio (foto cartao-fidelidade)
  loyalty: "A cada 9 atendimentos do mesmo serviço — unhas, cílios ou sobrancelhas — o 10º sai de graça.",
  loyaltyServices: ["unhas", "cilios", "sobrancelhas"],
  buildDate: new Date(),
  buildId: Date.now().toString(36), // versão dos arquivos CSS/JS (cache busting)
};
