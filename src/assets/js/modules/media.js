export function initGallery() {
  const track = document.querySelector("[data-gallery]");
  if (!track) return;
  const step = () => Math.min(420, track.clientWidth * 0.8);
  document.querySelector("[data-gallery-next]")?.addEventListener("click", () => track.scrollBy({ left: step() }));
  document.querySelector("[data-gallery-prev]")?.addEventListener("click", () => track.scrollBy({ left: -step() }));
}

// vídeo só carrega e toca quando a pessoa toca no play (economiza dados móveis)
export function initVideos() {
  document.querySelectorAll("[data-video]").forEach((figure) => {
    const video = figure.querySelector("video");
    const button = figure.querySelector("button");
    button.addEventListener("click", async () => {
      if (video.paused) {
        try {
          await video.play();
          figure.setAttribute("data-playing", "");
          button.setAttribute("aria-label", "Pausar o tour do estúdio");
        } catch { /* autoplay bloqueado: ignora */ }
      } else {
        video.pause();
        figure.removeAttribute("data-playing");
        button.setAttribute("aria-label", "Reproduzir o tour do estúdio");
      }
    });
  });
}
