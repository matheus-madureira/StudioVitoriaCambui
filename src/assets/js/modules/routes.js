import { track } from "./tracking.js";
import { getOrigem, getEndereco, getFonte, requestOrigem, resolveEndereco } from "./origem.js";
import { formatarCep, validarOrigem } from "./validacao.js";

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

// Dados que vêm do Google entram no HTML só como número ou cor no formato #rgb/#rrggbb
const num = (n) => (Number.isFinite(Number(n)) ? Math.round(Number(n)) : 0);
const cor = (c, padrao) => (/^#[0-9a-f]{3,8}$/i.test(String(c || "")) ? c : padrao);

// Modos oferecidos na página (spec melhorias-01, R3): o valor é o "travelmode" do Google Maps.
const MODES = {
  transit: { label: "transporte público", dirflg: "r", track: "rota-transporte" },
  driving: { label: "carro", dirflg: "d", track: "rota-carro" },
};
const COORDS = /^-?\d{1,2}\.\d+,-?\d{1,3}\.\d+$/;
const HERE = "Minha localização atual";

// mesmo critério da função /api/rotas: endereço curto ("Rua X, 10") ganha a cidade,
// senão o mapa embutido não acha a origem e mostra o mundo inteiro
const withRegion = (origin) =>
  COORDS.test(origin) || /guarulhos|s[aã]o paulo|\bsp\b|\d{5}-?\d{3}/i.test(origin) ? origin : `${origin}, Guarulhos - SP`;

export const mapsUrl = (origin, mode) =>
  `https://www.google.com/maps/dir/?${new URLSearchParams({ api: "1", origin, destination: DESTINATION, travelmode: mode })}`;

export function initRoutes() {
  const form = document.querySelector("[data-route-form]");
  if (!form) return;
  const input = form.elements.origin;
  const status = document.querySelector("[data-route-status]");
  const results = document.querySelector("[data-route-results]");
  const last = document.querySelector("[data-route-last]");
  const map = document.querySelector("[data-route-map]");
  let coords = ""; // "lat,lng" quando a pessoa usa a localização do aparelho
  let currentMode = "";
  let shownOrigin = "";
  let cache = { origin: "", data: null }; // última resposta da /api/rotas, para trocar de modo sem refazer a busca

  const say = (text) => {
    status.textContent = text;
    status.classList.toggle("hidden", !text);
  };

  // origem que vai para o Google Maps e para a URL
  const currentOrigin = () => (coords && input.value === HERE ? coords : input.value.trim());

  // mostra a rota escolhida: mapa, resumo com link e botão marcado
  function show(origin, mode) {
    const info = MODES[mode];
    if (!info) return;
    if (map) {
      map.src = `https://www.google.com/maps?output=embed&saddr=${encodeURIComponent(withRegion(origin))}&daddr=${encodeURIComponent(DESTINATION)}&dirflg=${info.dirflg}`;
    }
    form.querySelectorAll("button[data-mode]").forEach((button) => {
      const active = button.dataset.mode === mode;
      button.classList.toggle("btn-dark", active);
      button.classList.toggle("btn-ghost", !active);
    });
    last.querySelector("[data-route-last-text]").textContent =
      `De ${COORDS.test(origin) ? "sua localização" : origin}, de ${info.label}.`;
    last.querySelector("[data-route-last-link]").href = mapsUrl(origin, mode);
    last.classList.remove("hidden");
    currentMode = mode;
    shownOrigin = origin;
    stats();
  }

  // tempo e distância do modo escolhido, ao lado do resumo (spec melhorias-03, R2)
  function stats() {
    const box = last.querySelector("[data-route-stats]");
    if (!box) return;
    const data = cache.origin === shownOrigin ? cache.data : null;
    const pick = currentMode === "driving" ? data?.drive : data?.transit?.[0];
    if (!pick?.duration) {
      box.classList.add("hidden");
      return;
    }
    box.querySelector("[data-route-time]").textContent = pick.duration;
    box.querySelector("[data-route-km]").textContent = pick.distance || "—";
    box.querySelector("[data-route-note]").textContent = currentMode === "driving"
      ? "Estimativa do Google Maps com o trânsito de agora."
      : "Estimativa do Google Maps para sair agora, com a caminhada.";
    box.classList.remove("hidden");
  }

  // estado na URL (?de=…&modo=…): sobrevive à troca de aba, ao recarregar e ao compartilhar (R5)
  function save(origin, mode) {
    const url = new URL(location.href);
    url.searchParams.set("de", origin);
    url.searchParams.set("modo", mode);
    history.replaceState(null, "", url);
  }

  async function summarize(origin) {
    if (cache.origin === origin && cache.data) {
      render(cache.data);
      stats();
      return;
    }
    results.innerHTML = "";
    const payload = COORDS.test(origin)
      ? { lat: Number(origin.split(",")[0]), lng: Number(origin.split(",")[1]) }
      : { origem: origin };
    try {
      const res = await fetch("/api/rotas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) return; // sem chave da Routes API ou sem rota: o Google Maps já resolve
      cache = { origin, data: await res.json() };
      render(cache.data);
      stats();
    } catch { /* rede instável: o link do Google Maps continua valendo */ }
  }

  function render({ transit = [], drive }) {
    const cards = [];
    transit.forEach((route, i) => {
      const steps = route.steps.map((s) => s.type === "walk"
        ? `<li class="flex items-center gap-3 text-sm text-ink-soft"><span class="grid size-9 shrink-0 place-items-center rounded-full bg-sand">${icon("walk")}</span>Caminhe ${num(s.minutes)} min${num(s.meters) ? ` (${num(s.meters) >= 1000 ? (num(s.meters) / 1000).toFixed(1).replace(".", ",") + " km" : num(s.meters) + " m"})` : ""}</li>`
        : `<li class="flex items-start gap-3">
             <span class="grid size-9 shrink-0 place-items-center rounded-full" style="background:${cor(s.color, "#241F21")};color:${cor(s.textColor, "#fff")}">${icon(s.vehicle)}</span>
             <span class="text-sm"><strong class="font-semibold">${esc(s.vehicleName)} ${esc(s.line || "")}</strong>${s.headsign ? ` · sentido ${esc(s.headsign)}` : ""}<br>
             <span class="text-ink-soft">Embarque: ${esc(s.from || "")}${s.departure ? ` (${esc(s.departure)})` : ""}<br>Desça em: ${esc(s.to || "")}${num(s.stops) ? ` · ${num(s.stops)} paradas` : ""}</span></span>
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
    const mode = event.submitter?.dataset.mode || "transit";
    // CEP ou endereço digitado: confere antes de abrir a rota (spec seguranca-forms-01, R16)
    if (!(coords && input.value === HERE)) {
      const { valor, erro } = validarOrigem(input.value);
      if (erro) {
        event.preventDefault();
        input.setAttribute("aria-invalid", "true");
        say(erro);
        input.focus();
        return;
      }
      input.value = valor;
    }
    input.removeAttribute("aria-invalid");
    const origin = currentOrigin();
    say("");
    save(origin, mode);
    show(origin, mode);
    track("clique_rota_maps", { local: MODES[mode].track, page_path: location.pathname });
    track("busca_rota", { tipo: COORDS.test(origin) ? "geolocalizacao" : "endereco", modo: mode });
    summarize(origin);
    // com a localização do aparelho, a origem são coordenadas: abre o link montado aqui
    if (origin !== input.value.trim()) {
      event.preventDefault();
      const aba = window.open(mapsUrl(origin, mode), "_blank");
      if (aba) aba.opener = null;
      else location.href = mapsUrl(origin, mode);
    }
    // senão, o próprio formulário abre o Google Maps em outra aba (target=_blank)
  });

  input.addEventListener("input", () => {
    coords = "";
    input.removeAttribute("aria-invalid");
    // começou com número: é CEP, então ganha a máscara 00000-000
    const formatado = formatarCep(input.value);
    if (formatado !== input.value) input.value = formatado;
  });

  // "Usar minha localização": a posição também fica salva neste aparelho (spec melhorias-05).
  // O campo recebe o endereço dessa posição (rua, número, bairro), que a pessoa pode corrigir
  // (spec ajustes-01, R1). Se o endereço não vier, a rota sai das coordenadas ("Minha localização atual").
  form.querySelector("[data-route-geo]")?.addEventListener("click", async () => {
    if (!navigator.geolocation) return say("Seu navegador não permite usar a localização. Digite o endereço.");
    say("Buscando sua localização…");
    try {
      const found = await requestOrigem();
      const endereco = getEndereco() || (await resolveEndereco(found));
      if (endereco) {
        coords = "";
        input.value = endereco;
        const credito = getFonte() === "osm" ? " Endereço aproximado, dados © colaboradores do OpenStreetMap." : "";
        say(`Confira o endereço e corrija a rua ou o número, se precisar. Depois escolha transporte público ou carro.${credito}`);
      } else {
        coords = found;
        input.value = HERE;
        say("Não encontramos o nome da rua, mas a rota sai da sua localização. Se preferir, digite o endereço. Depois escolha transporte público ou carro.");
      }
    } catch {
      say("Não conseguimos acessar sua localização. Digite o endereço de partida.");
    }
  });

  // localização salva neste aparelho: já vem preenchida como ponto de partida, de preferência
  // como endereço editável. Só preenche se a pessoa ainda não digitou outra coisa.
  let filled = "";
  const prefill = () => {
    const saved = getOrigem();
    const endereco = getEndereco();
    const untouched = !input.value.trim() || input.value === HERE || input.value === filled;
    if (saved && untouched) {
      if (endereco) {
        coords = "";
        input.value = filled = endereco;
      } else {
        coords = saved;
        input.value = filled = HERE;
        resolveEndereco(saved); // tenta o endereço; se vier, o evento origem:change preenche de novo
      }
    } else if (!saved && untouched && filled) {
      coords = "";
      input.value = filled = "";
    }
  };
  document.addEventListener("origem:change", prefill);

  // restaura a última rota a partir da URL
  const params = new URLSearchParams(location.search);
  const savedOrigin = (params.get("de") || "").trim().slice(0, 200);
  const savedMode = params.get("modo");
  if (savedOrigin.length >= 4 && MODES[savedMode]) {
    if (COORDS.test(savedOrigin)) {
      coords = savedOrigin;
      input.value = HERE;
    } else {
      input.value = savedOrigin;
    }
    show(savedOrigin, savedMode);
    summarize(savedOrigin);
  } else {
    prefill();
  }
}
