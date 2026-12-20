// Perguntas frequentes gerais (página inicial). Viram FAQPage no schema.org
// e entram no llms-full.txt — buscadores e IAs usam isso para responder.
import site from "./site.js";

const a = site.address;
const fmt = (t) => t.replace(":00", "h").replace(/^0/, "");
const hours = site.hours
  .map((h) => `${h.label.toLowerCase()}, das ${fmt(h.opens)} às ${fmt(h.closes)}`)
  .join(", e ");
const hoursAnswer = site.hours.length
  ? `De ${hours}, sempre com hora marcada.${site.closedLabel ? ` ${site.closedLabel}.` : ""}`
  : site.hoursNote;

export default [
  {
    q: "Onde fica o Vitória Cambuí beauty studio?",
    a: `Na ${a.street}, no bairro ${a.neighborhood}, em ${a.city} (${a.state}), CEP ${a.postalCode}. Na página Localização você digita o seu endereço e abre a rota de transporte público ou de carro no Google Maps.`,
  },
  {
    q: "Como faço para agendar?",
    a: `Pelo WhatsApp ${site.phone.display}. Diga o serviço e o melhor dia e período para você que a gente confirma o horário. O atendimento é sempre com hora marcada.`,
  },
  {
    q: "Quais serviços o estúdio oferece?",
    a: "Unhas (manicure, pedicure, esmaltação em gel e alongamento em fibra), cílios (extensão fio a fio, volume brasileiro, volume russo, manutenção e lash lifting) e sobrancelhas (design com pinça ou linha, henna e laminação).",
  },
  {
    q: "Como funciona o cartão fidelidade?",
    a: `${site.loyalty} São cartões separados para cada serviço, carimbados a cada visita.`,
  },
  {
    q: "Qual o horário de atendimento?",
    a: hoursAnswer,
  },
];
