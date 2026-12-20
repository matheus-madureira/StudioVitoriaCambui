// Pilha de polaroids (spec atendimentos-01): setas, teclado e arrastar no celular.
// Passa sozinha a cada 3 segundos (spec ajustes-01, R3, pedido do Matheus), com pausa
// enquanto o mouse ou o foco do teclado estão na pilha, fora da tela, com a aba
// escondida e para quem pede menos movimento no sistema.
const AUTOPLAY_MS = 3000;
const LEAVE_MS = 650; // tempo da foto que sai pela esquerda antes de ir para o fundo
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

export function initStacks() {
  document.querySelectorAll("[data-stack]").forEach(setup);
}

function setup(root) {
  const cards = [...root.querySelectorAll("[data-stack-card]")];
  const texts = [...root.querySelectorAll("[data-stack-text]")];
  const dots = [...root.querySelectorAll("[data-stack-dot]")];
  const count = root.querySelector("[data-stack-count]");
  const live = root.querySelector("[data-stack-live]");
  const n = cards.length;
  if (n < 2) {
    root.querySelector("[data-stack-controls]")?.remove();
    return;
  }
  let index = 0;

  const render = (leaving = null) => {
    cards.forEach((card, k) => {
      const pos = (k - index + n) % n;
      card.dataset.pos = card === leaving ? "out" : String(Math.min(pos, 3));
      card.toggleAttribute("aria-hidden", pos !== 0);
    });
    texts.forEach((text, k) => { text.hidden = k !== index; });
    dots.forEach((dot, k) => dot.toggleAttribute("data-active", k === index));
    if (count) count.textContent = String(index + 1).padStart(2, "0");
  };

  // para a frente, a foto da frente sai pela esquerda e depois volta ao fundo da pilha
  let leaveTimer;
  const go = (step) => {
    const leaving = step > 0 && !reducedMotion.matches ? cards[index] : null;
    index = (index + step + n) % n;
    clearTimeout(leaveTimer);
    render(leaving);
    if (leaving) leaveTimer = setTimeout(() => render(), LEAVE_MS);
  };

  // ---------------------------------------------------------------- troca automática
  const paused = { hover: false, focus: false, offscreen: true, hiddenTab: document.hidden };
  let timer;
  const canPlay = () => !reducedMotion.matches && !Object.values(paused).some(Boolean);
  const schedule = () => {
    clearTimeout(timer);
    // leitor de tela: sem anúncio a cada troca automática, só quando a pessoa troca
    live?.setAttribute("aria-live", canPlay() ? "off" : "polite");
    if (canPlay()) timer = setTimeout(() => { go(1); schedule(); }, AUTOPLAY_MS);
  };
  const pause = (reason, value) => { paused[reason] = value; schedule(); };
  // troca manual: mostra a foto escolhida e recomeça a contagem
  const step = (delta) => { go(delta); schedule(); };

  root.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") pause("hover", true); });
  root.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") pause("hover", false); });
  root.addEventListener("focusin", () => pause("focus", true));
  root.addEventListener("focusout", (e) => { if (!root.contains(e.relatedTarget)) pause("focus", false); });
  document.addEventListener("visibilitychange", () => pause("hiddenTab", document.hidden));
  reducedMotion.addEventListener("change", schedule);
  new IntersectionObserver(([entry]) => pause("offscreen", !entry.isIntersecting), { threshold: 0.35 }).observe(root);

  // ---------------------------------------------------------------- controles
  root.querySelector("[data-stack-next]")?.addEventListener("click", () => step(1));
  root.querySelector("[data-stack-prev]")?.addEventListener("click", () => step(-1));
  root.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { step(1); e.preventDefault(); }
    if (e.key === "ArrowLeft") { step(-1); e.preventDefault(); }
  });

  // arrastar para o lado na pilha (celular e tablet)
  const area = root.querySelector("[data-stack-area]");
  let startX = null;
  area?.addEventListener("pointerdown", (e) => { startX = e.clientX; });
  area?.addEventListener("pointerup", (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
  });
  area?.addEventListener("pointercancel", () => { startX = null; });
  // no mouse, o arrasto nativo da imagem cancelava o gesto (pointercancel)
  area?.addEventListener("dragstart", (e) => e.preventDefault());
  if (area) area.style.touchAction = "pan-y";

  render();
}

// Filtros da galeria em /atendimentos/
export function initFilters() {
  const bar = document.querySelector("[data-filters]");
  if (!bar) return;
  const items = [...document.querySelectorAll("[data-servico]")];
  const status = document.querySelector("[data-filter-status]");
  bar.addEventListener("click", (e) => {
    const button = e.target.closest("button[data-filter]");
    if (!button) return;
    const value = button.dataset.filter;
    bar.querySelectorAll("button[data-filter]").forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    let shown = 0;
    items.forEach((item) => {
      const match = value === "todos" || item.dataset.servico === value;
      item.hidden = !match;
      if (match) shown += 1;
    });
    if (status) status.textContent = `${shown} ${shown === 1 ? "item" : "itens"} na galeria.`;
  });
}
