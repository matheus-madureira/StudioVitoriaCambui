// Consentimento de cookies (LGPD) + Google Consent Mode v2.
// GA4 roda via GTM em modo sem cookies até o aceite; o Clarity só carrega após o aceite.
const KEY = "vc-consent";

export function initConsent() {
  const banner = document.querySelector("[data-consent]");
  const clarityId = document.body.dataset.clarityId;

  const apply = (choice) => {
    window.gtag?.("consent", "update", { analytics_storage: choice });
    if (choice === "granted" && clarityId) loadClarity(clarityId);
  };

  const saved = localStorage.getItem(KEY);
  if (saved) apply(saved);
  else if (banner) banner.hidden = false;

  banner?.addEventListener("click", (e) => {
    const button = e.target.closest("[data-consent-choice]");
    if (!button) return;
    const choice = button.dataset.consentChoice;
    localStorage.setItem(KEY, choice);
    banner.hidden = true;
    apply(choice);
  });

  document.querySelectorAll("[data-consent-open]").forEach((el) =>
    el.addEventListener("click", () => { if (banner) banner.hidden = false; }),
  );
}

function loadClarity(id) {
  if (window.clarity) return window.clarity("consent");
  window.clarity = function (...args) { (window.clarity.q ||= []).push(args); };
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.clarity.ms/tag/${encodeURIComponent(id)}`;
  document.head.append(script);
  window.clarity("consent");
}
