// Botão "voltar ao topo" no celular (src/_includes/partials/back-to-top.njk).
// Um listener de rolagem passivo, com no máximo uma conta por quadro (rAF):
// leve para celulares antigos.
const MOBILE = "(max-width: 767.98px)";
const TELAS_MINIMAS = 4; // página precisa ter mais que isso para valer a pena
const MOSTRAR_DEPOIS = 1.5; // telas rolando para baixo antes de poder aparecer
const FOLGA = 12; // px: ignora tremidas pequenas do dedo

export function initToTop() {
  const button = document.querySelector("[data-to-top]");
  if (!button) return;
  const mobile = window.matchMedia(MOBILE);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  button.hidden = false;

  let ultimoY = window.scrollY;
  let agendado = false;

  const mostrar = (visivel) => {
    button.toggleAttribute("data-visible", visivel);
    // escondido: fora da ordem do Tab e do leitor de tela
    button.tabIndex = visivel ? 0 : -1;
    button.setAttribute("aria-hidden", String(!visivel));
  };

  const atualizar = () => {
    agendado = false;
    const y = window.scrollY;
    const tela = window.innerHeight;
    const longa = document.documentElement.scrollHeight > tela * TELAS_MINIMAS;
    if (!mobile.matches || !longa || y < tela * MOSTRAR_DEPOIS) {
      mostrar(false);
    } else {
      const noFim = y + tela >= document.documentElement.scrollHeight - tela * 0.5;
      if (noFim || y < ultimoY - FOLGA) mostrar(true); // chegou ao fim ou rolou para cima
      else if (y > ultimoY + FOLGA) mostrar(false); // voltou a descer: sai da frente
    }
    if (Math.abs(y - ultimoY) > FOLGA) ultimoY = y;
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

  mostrar(false);
}
