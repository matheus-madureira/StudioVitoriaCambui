// Pilha de polaroids (spec atendimentos-01): setas, teclado e arrastar no celular.
export function initStacks() {
  document.querySelectorAll("[data-stack]").forEach(setup);
}

function setup(root) {
  const cards = [...root.querySelectorAll("[data-stack-card]")];
  const texts = [...root.querySelectorAll("[data-stack-text]")];
  const dots = [...root.querySelectorAll("[data-stack-dot]")];
  const count = root.querySelector("[data-stack-count]");
  const n = cards.length;
  if (n < 2) {
    root.querySelector("[data-stack-controls]")?.remove();
    return;
  }
  let index = 0;

  const render = () => {
    cards.forEach((card, k) => {
      const pos = (k - index + n) % n;
      card.dataset.pos = String(Math.min(pos, 3));
      card.toggleAttribute("aria-hidden", pos !== 0);
    });
    texts.forEach((text, k) => { text.hidden = k !== index; });
    dots.forEach((dot, k) => dot.toggleAttribute("data-active", k === index));
    if (count) count.textContent = String(index + 1).padStart(2, "0");
  };
  const go = (step) => { index = (index + step + n) % n; render(); };

  root.querySelector("[data-stack-next]")?.addEventListener("click", () => go(1));
  root.querySelector("[data-stack-prev]")?.addEventListener("click", () => go(-1));
  root.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { go(1); e.preventDefault(); }
    if (e.key === "ArrowLeft") { go(-1); e.preventDefault(); }
  });

  // arrastar para o lado na pilha (celular e tablet)
  const area = root.querySelector("[data-stack-area]");
  let startX = null;
  area?.addEventListener("pointerdown", (e) => { startX = e.clientX; });
  area?.addEventListener("pointerup", (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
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
