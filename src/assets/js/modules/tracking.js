// Eventos de conversão para o GTM/GA4. No GA4, marque "agendamento_whatsapp"
// e "contato_email" como eventos-chave (conversões).
export function track(event, params = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
  window.clarity?.("event", event);
}

const EVENTS = {
  whatsapp: "agendamento_whatsapp",
  telefone: "clique_telefone",
  maps: "clique_rota_maps",
  email: "clique_email",
};

export function initTracking() {
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-track]");
    if (!el) return;
    const event = EVENTS[el.dataset.track] ?? el.dataset.track;
    track(event, { local: el.dataset.trackLabel || "", page_path: location.pathname });
  });
}
