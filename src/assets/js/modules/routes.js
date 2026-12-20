import { track } from "./tracking.js";

const DESTINATION = "Rua Fluorita, 368 - Invernada, Guarulhos - SP, 07145-270";
const ICONS = {
  walk: '<path d="M13 4.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM10 22l2-7 2 2v5M8 12l2-4 3 1 2 3 2 1M9 8l-2 5" />',
  BUS: '<rect x="5" y="3" width="14" height="15" rx="3"/><path d="M5 11h14M8 18v3M16 18v3"/><circle cx="8.5" cy="14.5" r=".8"/><circle cx="15.5" cy="14.5" r=".8"/>',
  SUBWAY: '<rect x="6" y="3" width="12" height="14" rx="4"/><path d="M6 11h12M9 21l1.5-4M15 21l-1.5-4"/>',
  car: '<path d="M5 16V11l2-5h10l2 5v5M5 16h14M5 16v2M19 16v2M4 11h16"/><circle cx="8" cy="13.5" r=".8"/><circle cx="16" cy="13.5" r=".8"/>',
};
ICONS.HEAVY_RAIL = ICONS.COMMUTER_TRAIN = ICONS.METRO_RAIL = ICONS.RAIL = ICONS.SUBWAY;

const icon = (name) =>
  `<svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] ?? ICONS.BUS}</svg>`;

const esc = (text = "") =>
  String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export function initRoutes() {
  const form = document.querySelector("[data-route-form]");
  if (!form) return;
  const status = document.querySelector("[data-route-status]");
  const results = document.querySelector("[data-route-results]");
  const links = document.querySelector("[data-route-links]");
  const map = document.querySelector("[data-route-map]");
  const submit = form.querySelector("button[type=submit]");

  const say = (text) => {
    status.textContent = text;
    status.classList.toggle("hidden", !text);
  };

  const updateLinks = (origin) => {
    links.querySelectorAll("a[data-mode]").forEach((a) => {
      const params = new URLSearchParams({ api: "1", destination: DESTINATION, travelmode: a.dataset.mode });
      if (origin) params.set("origin", origin);
      a.href = `https://www.google.com/maps/dir/?${params}`;
    });
    links.classList.remove("hidden");
    if (map && origin) {
      map.src = `https://www.google.com/maps?output=embed&saddr=${encodeURIComponent(origin)}&daddr=${encodeURIComponent(DESTINATION)}&dirflg=r`;
    }
  };

  async function search(payload, originLabel) {
    results.innerHTML = "";
    submit.disabled = true;
    say("Calculando as melhores rotas…");
    updateLinks(originLabel);
    track("busca_rota", { tipo: payload.lat ? "geolocalizacao" : "endereco" });

    try {
      const res = await fetch("/api/rotas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 422 || data.error === "sem_rota") {
        say("Não encontramos esse endereço. Tente incluir o número e o bairro, ou use os botões do Google Maps abaixo.");
        return;
      }
      if (!res.ok) throw new Error(data.error || res.status);
      say("");
      render(data);
      results.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch {
      say("Abra a rota direto no Google Maps pelos botões abaixo: lá você vê ônibus, metrô e carro em tempo real.");
    } finally {
      submit.disabled = false;
    }
  }

  function render({ transit = [], drive }) {
    const cards = [];
    transit.forEach((route, i) => {
      const steps = route.steps.map((s) => s.type === "walk"
        ? `<li class="flex items-center gap-3 text-sm text-ink-soft"><span class="grid size-9 shrink-0 place-items-center rounded-full bg-sand">${icon("walk")}</span>Caminhe ${s.minutes} min${s.meters ? ` (${s.meters >= 1000 ? (s.meters / 1000).toFixed(1).replace(".", ",") + " km" : s.meters + " m"})` : ""}</li>`
        : `<li class="flex items-start gap-3">
             <span class="grid size-9 shrink-0 place-items-center rounded-full" style="background:${esc(s.color || "#241F21")};color:${esc(s.textColor || "#fff")}">${icon(s.vehicle)}</span>
             <span class="text-sm"><strong class="font-semibold">${esc(s.vehicleName)} ${esc(s.line || "")}</strong>${s.headsign ? ` · sentido ${esc(s.headsign)}` : ""}<br>
             <span class="text-ink-soft">Embarque: ${esc(s.from || "")}${s.departure ? ` (${esc(s.departure)})` : ""}<br>Desça em: ${esc(s.to || "")}${s.stops ? ` · ${s.stops} paradas` : ""}</span></span>
           </li>`).join("");
      cards.push(`<article class="card p-5 sm:p-6">
        <header class="flex items-baseline justify-between gap-4">
          <h3 class="font-sans text-base font-semibold tracking-normal">${i === 0 ? "Melhor opção · " : ""}Transporte público</h3>
          <p class="font-serif text-3xl whitespace-nowrap">${esc(route.duration || "")}</p>
        </header>
        <p class="mt-1 text-sm text-ink-soft">${esc(route.summary || "A pé")}${route.departure ? ` · saída ${esc(route.departure)}, chegada ${esc(route.arrival || "")}` : ""}</p>
        <ol class="mt-5 grid gap-3">${steps}</ol>
      </article>`);
    });

    if (drive) {
      cards.push(`<article class="card flex items-center gap-4 p-5 sm:p-6">
        <span class="grid size-12 shrink-0 place-items-center rounded-full bg-peach">${icon("car")}</span>
        <div class="flex-1"><h3 class="font-sans text-base font-semibold tracking-normal">De carro</h3>
        <p class="text-sm text-ink-soft">${esc(drive.distance || "")}${drive.via ? ` · via ${esc(drive.via)}` : ""}</p></div>
        <p class="font-serif text-3xl whitespace-nowrap">${esc(drive.duration || "")}</p>
      </article>`);
    }

    results.innerHTML = cards.length
      ? `<h2 class="eyebrow">Rotas sugeridas pelo Google Maps</h2>${cards.join("")}`
      : "";
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const origin = form.elements.origem.value.trim();
    if (origin.length < 4) {
      say("Digite um endereço, bairro ou estação para calcular a rota.");
      form.elements.origem.focus();
      return;
    }
    search({ origem: origin }, origin);
  });

  form.querySelector("[data-route-geo]")?.addEventListener("click", () => {
    if (!navigator.geolocation) return say("Seu navegador não permite usar a localização. Digite o endereço.");
    say("Buscando sua localização…");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const label = `${coords.latitude.toFixed(5)},${coords.longitude.toFixed(5)}`;
        form.elements.origem.value = "Minha localização atual";
        search({ lat: coords.latitude, lng: coords.longitude }, label);
      },
      () => say("Não conseguimos acessar sua localização. Digite o endereço de partida."),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    );
  });
}
