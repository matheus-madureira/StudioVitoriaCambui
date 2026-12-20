export function initHeader() {
  const header = document.querySelector("[data-header]");
  if (!header) return;

  const onScroll = () => header.toggleAttribute("data-stuck", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const button = header.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-menu]");
  if (!button || !menu) return;

  const setOpen = (open) => {
    menu.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
    button.querySelector(".sr-only").textContent = open ? "Fechar menu" : "Abrir menu";
    button.querySelector('[data-menu-icon="open"]').classList.toggle("hidden", open);
    button.querySelector('[data-menu-icon="close"]').classList.toggle("hidden", !open);
    document.documentElement.style.overflow = open ? "hidden" : "";
  };

  button.addEventListener("click", () => setOpen(menu.hidden));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !menu.hidden) { setOpen(false); button.focus(); }
  });
  matchMedia("(min-width: 1024px)").addEventListener("change", (e) => e.matches && setOpen(false));
}
