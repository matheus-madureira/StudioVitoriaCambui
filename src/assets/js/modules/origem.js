// Localização da cliente (spec melhorias-05): fica só neste aparelho (localStorage).
// Nada é enviado a lugar nenhum ao salvar. A localização só sai do aparelho quando a
// própria pessoa pede uma rota (Google Maps), como já acontecia com o botão
// "Usar minha localização".
const KEY = "vc-origem";
const ASKED = "vc-origem-perguntado";
export const COORDS = /^-?\d{1,2}\.\d+,-?\d{1,3}\.\d+$/;
const DESTINATION = "Rua Fluorita, 368 - Invernada, Guarulhos - SP, 07145-270";

const read = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
const write = (key, value) => { try { localStorage.setItem(key, value); } catch { /* modo privado */ } };
const remove = (key) => { try { localStorage.removeItem(key); } catch { /* modo privado */ } };

const load = () => { try { return JSON.parse(read(KEY) || "{}"); } catch { return {}; } };

// "lat,lng" salvo, ou ""
export function getOrigem() {
  const { coords } = load();
  return COORDS.test(coords || "") ? coords : "";
}

// endereço legível da localização salva ("Rua X, 123 - Bairro, Cidade - SP"), ou ""
export function getEndereco() {
  const { coords, endereco } = load();
  return COORDS.test(coords || "") && typeof endereco === "string" ? endereco.slice(0, 200) : "";
}

export function saveOrigem(coords, endereco = "") {
  if (!COORDS.test(coords)) return;
  const data = { coords, salvoEm: new Date().toISOString().slice(0, 10) };
  if (endereco) data.endereco = endereco;
  write(KEY, JSON.stringify(data));
  document.dispatchEvent(new CustomEvent("origem:change"));
}

// Coordenadas → endereço pela /api/endereco (Geocoding do Google). Sem a chave no
// Netlify a função responde 503 e fica só "Minha localização atual" (spec rodape-luxo-01).
const pending = new Map(); // evita duas consultas iguais ao mesmo tempo
export function resolveEndereco(coords) {
  if (!COORDS.test(coords)) return Promise.resolve("");
  if (!pending.has(coords)) pending.set(coords, lookup(coords).finally(() => pending.delete(coords)));
  return pending.get(coords);
}

async function lookup(coords) {
  const [lat, lng] = coords.split(",").map(Number);
  try {
    const res = await fetch("/api/endereco", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lat, lng }),
    });
    if (!res.ok) return "";
    const { endereco } = await res.json();
    if (typeof endereco !== "string" || !endereco.trim()) return "";
    if (getOrigem() === coords) saveOrigem(coords, endereco.trim());
    return endereco.trim();
  } catch {
    return "";
  }
}

export function clearOrigem() {
  remove(KEY);
  document.dispatchEvent(new CustomEvent("origem:change"));
}

// pede a posição ao navegador; resolve com "lat,lng"
export function requestOrigem() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) return reject(new Error("sem geolocalização"));
    navigator.geolocation.getCurrentPosition(
      ({ coords: c }) => {
        const coords = `${c.latitude.toFixed(5)},${c.longitude.toFixed(5)}`;
        saveOrigem(coords);
        resolve(coords);
        resolveEndereco(coords); // em segundo plano: quando chegar, o campo de Localização se atualiza
      },
      reject,
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    );
  });
}

// Links "Abrir no Google Maps" do site: com a localização salva, viram rota até o estúdio.
// Só o link muda; nada é enviado até a pessoa clicar.
function updateMapLinks() {
  const origem = getOrigem();
  document.querySelectorAll("a[data-maps-link]").forEach((a) => {
    a.dataset.mapsSearch ||= a.href;
    a.href = origem
      ? `https://www.google.com/maps/dir/?${new URLSearchParams({ api: "1", origin: origem, destination: DESTINATION })}`
      : a.dataset.mapsSearch;
  });
}

// Convite discreto, na primeira visita, depois do aviso de cookies (nunca os dois juntos).
// O pedido do navegador só aparece quando a pessoa toca em "Usar localização".
export function initOrigem() {
  updateMapLinks();
  document.addEventListener("origem:change", updateMapLinks);

  const prompt = document.querySelector("[data-geo-prompt]");
  if (!prompt || !navigator.geolocation || getOrigem() || read(ASKED)) return;

  const close = () => {
    write(ASKED, "1");
    prompt.hidden = true;
  };
  const status = prompt.querySelector("[data-geo-status]");

  const show = async () => {
    if (navigator.permissions) {
      try {
        const state = (await navigator.permissions.query({ name: "geolocation" })).state;
        if (state === "denied") return; // já negou no navegador: não insiste
      } catch { /* navegador sem a API de permissões */ }
    }
    if (!document.querySelector("[data-consent]:not([hidden])")) prompt.hidden = false;
  };

  prompt.querySelector("[data-geo-later]")?.addEventListener("click", close);
  document.addEventListener("origem:change", () => { if (getOrigem()) close(); });
  prompt.querySelector("[data-geo-allow]")?.addEventListener("click", async () => {
    if (status) status.textContent = "Buscando sua localização…";
    try {
      await requestOrigem();
      close();
    } catch {
      if (status) status.textContent = "Não foi possível usar sua localização. Você pode digitar o endereço na página Localização.";
      write(ASKED, "1");
      setTimeout(() => { prompt.hidden = true; }, 3500);
    }
  });

  // aparece depois que a pessoa responde ao aviso de cookies, ou logo, se ele não estiver na tela
  document.addEventListener("consent:done", () => setTimeout(show, 600), { once: true });
  setTimeout(show, 1500);
}
