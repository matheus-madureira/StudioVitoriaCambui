// Consentimento de cookies (LGPD) + Google Consent Mode v2.
// GA4 roda via GTM em modo sem cookies até o aceite; o Clarity só carrega após o aceite.
// Aviso em pílula ao entrar e painel de preferências que sobe de baixo (spec melhorias-05),
// aberto pelo link Cookies do rodapé, pelo "Preferências" do aviso e pela política de privacidade.
import { getOrigem, clearOrigem, requestOrigem } from "./origem.js";

const KEY = "vc-consent";
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const write = (value) => { try { localStorage.setItem(KEY, value); } catch { /* modo privado */ } };

export function initConsent() {
  const banner = document.querySelector("[data-consent]");
  const drawer = document.querySelector("[data-cookie-drawer]");
  const toggle = drawer?.querySelector("[data-consent-toggle]");
  const clarityId = document.body.dataset.clarityId;

  const apply = (choice) => {
    window.gtag?.("consent", "update", { analytics_storage: choice });
    if (choice === "granted" && clarityId) loadClarity(clarityId);
  };

  const choose = (choice) => {
    write(choice);
    apply(choice);
    if (banner) banner.hidden = true;
    closeDrawer();
    document.dispatchEvent(new CustomEvent("consent:done"));
  };

  const saved = read();
  if (saved) apply(saved);
  else if (banner) banner.hidden = false;

  document.addEventListener("click", (e) => {
    const choice = e.target.closest("[data-consent-choice]");
    if (choice) return choose(choice.dataset.consentChoice);
    if (e.target.closest("[data-consent-save]")) return choose(toggle?.checked ? "granted" : "denied");
    if (e.target.closest("[data-consent-open]")) openDrawer();
  });

  // ------- painel
  function syncDrawer() {
    if (toggle) toggle.checked = read() === "granted";
    const origem = getOrigem();
    const text = drawer.querySelector("[data-origem-text]");
    if (text) text.textContent = origem
      ? "Salva só neste aparelho, para preencher o ponto de partida das rotas."
      : "Nenhuma localização salva.";
    drawer.querySelector("[data-origem-clear]").hidden = !origem;
    drawer.querySelector("[data-origem-use]").hidden = Boolean(origem) || !navigator.geolocation;
  }

  function openDrawer() {
    if (!drawer) return;
    syncDrawer();
    drawer.classList.remove("is-closing");
    drawer.style.removeProperty("--drag");
    if (!drawer.open) drawer.showModal();
  }

  function closeDrawer() {
    if (!drawer?.open) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    drawer.classList.add("is-closing");
    setTimeout(() => {
      drawer.close();
      drawer.classList.remove("is-closing");
      drawer.style.removeProperty("--drag");
    }, reduce ? 0 : 220);
  }

  if (drawer) {
    drawer.addEventListener("click", (e) => {
      if (e.target === drawer) return closeDrawer(); // toque no fundo escurecido
      if (e.target.closest("[data-drawer-close]")) closeDrawer();
    });
    drawer.addEventListener("cancel", (e) => { e.preventDefault(); closeDrawer(); }); // Esc

    drawer.querySelector("[data-origem-clear]")?.addEventListener("click", () => { clearOrigem(); syncDrawer(); });
    drawer.querySelector("[data-origem-use]")?.addEventListener("click", async (e) => {
      const button = e.currentTarget;
      button.textContent = "Buscando…";
      try { await requestOrigem(); } catch { /* negado no navegador */ }
      button.textContent = "Usar localização";
      syncDrawer();
    });

    // arrastar a alça para baixo fecha o painel, como um drawer de celular
    const handle = drawer.querySelector("[data-drawer-handle]");
    let startY = null;
    handle?.addEventListener("pointerdown", (e) => {
      startY = e.clientY;
      handle.setPointerCapture(e.pointerId);
      drawer.classList.add("is-dragging");
    });
    handle?.addEventListener("pointermove", (e) => {
      if (startY === null) return;
      drawer.style.setProperty("--drag", `${Math.max(0, e.clientY - startY)}px`);
    });
    const end = (e) => {
      if (startY === null) return;
      const dy = e.clientY - startY;
      startY = null;
      drawer.classList.remove("is-dragging");
      if (dy > 80) closeDrawer();
      else drawer.style.removeProperty("--drag");
    };
    handle?.addEventListener("pointerup", end);
    handle?.addEventListener("pointercancel", end);
  }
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
