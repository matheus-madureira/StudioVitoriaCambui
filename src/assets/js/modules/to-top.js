// Botão "voltar ao topo" no celular (src/_includes/partials/back-to-top.njk).
// Um listener de rolagem passivo, com no máximo uma conta por quadro (rAF):
// leve para celulares antigos.
const MOBILE = "(max-width: 767.98px)";
// aparece depois de uma tela rolada e fica visível enquanto a pessoa estiver abaixo
// disso, subindo ou descendo (pedido do Matheus, 2026-12-20); some perto do topo
const MOSTRAR_DEPOIS = 1;

export function initToTop() {
  const button = document.querySelector("[data-to-top]");
  if (!button) return;
  const mobile = window.matchMedia(MOBILE);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  button.hidden = false;

  let agendado = false;

  const mostrar = (visivel) => {
    button.toggleAttribute("data-visible", visivel);
    // escondido: fora da ordem do Tab e do leitor de tela
    button.tabIndex = visivel ? 0 : -1;
    button.setAttribute("aria-hidden", String(!visivel));
  };

  const atualizar = () => {
    agendado = false;
    mostrar(mobile.matches && window.scrollY > window.innerHeight * MOSTRAR_DEPOIS);
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!agendado) {
        agendado = true;
        requestAnimationFrame(atualizar);
      }
    },
    { passive: true },
  );
  mobile.addEventListener?.("change", atualizar);

  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduce.matches ? "auto" : "smooth" });
    mostrar(false);
    // o foco vai para o começo da página (teclado e leitor de tela)
    // (o link do logo: os links do menu do desktop ficam ocultos no celular)
    document.querySelector('[data-header] a[href="/"]')?.focus({ preventScroll: true });
  });

  atualizar();
}
