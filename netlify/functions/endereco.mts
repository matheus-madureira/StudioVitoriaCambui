// POST /api/endereco — transforma a localização do aparelho (lat, lng) num endereço
// legível ("Rua X, 123 - Bairro, Guarulhos - SP") para preencher o campo de partida
// da página Localização, onde a pessoa pode corrigir o número ou a rua
// (spec rodape-luxo-01, R3; spec ajustes-01, R1).
// 1) Com GOOGLE_MAPS_API_KEY no Netlify (escopo: Functions) e a Geocoding API ativada,
//    usa o Google, que acerta melhor o número da casa.
// 2) Sem a chave, ou se o Google falhar, usa o Nominatim do OpenStreetMap (sem chave;
//    política de uso: identificar o site no User-Agent e no máximo 1 consulta por segundo,
//    o que o rateLimit abaixo e o uso real do site respeitam). A resposta traz
//    fonte: "osm" para a página mostrar o crédito ao OpenStreetMap.
// Nada é guardado aqui: a função só repassa as coordenadas e devolve o texto.
import type { Config } from "@netlify/functions";

const GOOGLE = "https://maps.googleapis.com/maps/api/geocode/json";
const OSM = "https://nominatim.openstreetmap.org/reverse";
const USER_AGENT = "StudioVitoriaCambui-site/1.0 (+https://studiovitoriacambui.com.br)";

export default async (req: Request) => {
  if (!sameSite(req)) return json({ error: "origem_invalida" }, 403);
  // corpo pequeno e em JSON: um endereço ou duas coordenadas não passam de 4 KB
  if (Number(req.headers.get("content-length") || 0) > 4096) return json({ error: "requisicao_grande" }, 413);
  if (!(req.headers.get("content-type") || "").includes("application/json")) return json({ error: "formato_invalido" }, 415);

  let body: { lat?: unknown; lng?: unknown };
  try {
    body = await req.json();
  } catch {
    return json({ error: "requisicao_invalida" }, 400);
  }
  const lat = Number(body.lat);
  const lng = Number(body.lng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
    return json({ error: "coordenadas_invalidas" }, 422);
  }

  const key = Netlify.env.get("GOOGLE_MAPS_API_KEY");
  if (key) {
    const endereco = await fromGoogle(lat, lng, key);
    if (endereco) return json({ endereco, fonte: "google" });
  }
  const endereco = await fromOsm(lat, lng);
  if (endereco) return json({ endereco, fonte: "osm" });
  return json({ error: "sem_endereco" }, 404);
};

async function fromGoogle(lat: number, lng: number, key: string) {
  const url = new URL(GOOGLE);
  url.search = new URLSearchParams({
    latlng: `${lat.toFixed(5)},${lng.toFixed(5)}`,
    language: "pt-BR",
    region: "br",
    result_type: "street_address|premise|route",
    key,
  }).toString();
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(6000) });
    const data = await res.json();
    const result = data.results?.[0];
    if (data.status !== "OK" || !result) {
      console.log(`endereco: Google respondeu ${data.status}`);
      return "";
    }
    return format(result.address_components ?? []) || result.formatted_address || "";
  } catch {
    console.log("endereco: falha ao consultar o Google");
    return "";
  }
}

type OsmAddress = Record<string, string | undefined>;

async function fromOsm(lat: number, lng: number, fetcher: typeof fetch = fetch) {
  const url = new URL(OSM);
  url.search = new URLSearchParams({
    format: "jsonv2",
    lat: lat.toFixed(5),
    lon: lng.toFixed(5),
    zoom: "18",
    addressdetails: "1",
    "accept-language": "pt-BR",
  }).toString();
  try {
    const res = await fetcher(url, {
      headers: { "User-Agent": USER_AGENT, Referer: "https://studiovitoriacambui.com.br/localizacao/" },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) {
      console.log(`endereco: OpenStreetMap respondeu ${res.status}`);
      return "";
    }
    const data = await res.json();
    return formatOsm(data?.address ?? {});
  } catch {
    console.log("endereco: falha ao consultar o OpenStreetMap");
    return "";
  }
}

// mesmo formato do Google: "Rua X, 123 - Bairro, Cidade - UF"
function formatOsm(a: OsmAddress) {
  const rua = a.road || a.pedestrian || a.footway || a.residential || "";
  if (!rua) return "";
  const numero = (a.house_number || "").split(/[;,]/)[0].trim();
  const bairro = a.suburb || a.neighbourhood || a.quarter || a.city_district || "";
  const cidade = a.city || a.town || a.municipality || a.village || "";
  const uf = (a["ISO3166-2-lvl4"] || "").split("-")[1] || "";
  const linha = [numero ? `${rua}, ${numero}` : rua, bairro].filter(Boolean).join(" - ");
  const local = [cidade, uf].filter(Boolean).join(" - ");
  return local ? `${linha}, ${local}` : linha;
}

type Component = { long_name: string; short_name: string; types: string[] };

// "Rua X, 123 - Bairro, Cidade - UF", no formato que a pessoa costuma digitar
function format(components: Component[]) {
  const get = (type: string, short = false) => {
    const c = components.find((item) => item.types.includes(type));
    return c ? (short ? c.short_name : c.long_name) : "";
  };
  const rua = get("route");
  if (!rua) return "";
  const numero = get("street_number");
  const bairro = get("sublocality_level_1") || get("sublocality") || get("neighborhood");
  const cidade = get("administrative_area_level_2") || get("locality");
  const uf = get("administrative_area_level_1", true);
  const linha = [numero ? `${rua}, ${numero}` : rua, bairro].filter(Boolean).join(" - ");
  const local = [cidade, uf].filter(Boolean).join(" - ");
  return local ? `${linha}, ${local}` : linha;
}

export const config: Config = {
  path: "/api/endereco",
  method: "POST",
  rateLimit: { windowLimit: 15, windowSize: 60, aggregateBy: ["ip", "domain"] },
};

function json(data: unknown, status = 200) {
  return Response.json(data, {
    status,
    headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
  });
}

function sameSite(req: Request) {
  const from = req.headers.get("origin") || req.headers.get("referer");
  if (!from) return false;
  try {
    const host = new URL(from).hostname;
    return (
      host === "studiovitoriacambui.com.br" ||
      host === "www.studiovitoriacambui.com.br" ||
      host.endsWith("--studiovitoriacambui.netlify.app") ||
      host === "studiovitoriacambui.netlify.app" ||
      host === "localhost"
    );
  } catch {
    return false;
  }
}
